/* DO NOT OPEN (Kat): Act VI spoilers.
   Persona 3: Equinox · Act VI "the held spring" · PACKET B, "the moon" and "three Solars" (Sat 3/19/2011 → Wed 3/30/2011).
   Written Dec 16 2026 from DO-NOT-OPEN-equinox-act6-bible.md §12 (Packet B), §14 (the walks), §17 (deaths), with the build
   notes' data shapes. Self-contained: written beside Packet A, never edits it.
   Loaded by femc-equinox-game.html (after story-act6-a.js). Act VI operations get no engine stand-in scene, so each
   operation here comes from its own dated event's `{ battle }` line.
   Format: events as assets/femc/game/core.js documents, scene lines as assets/femc/game/scene.js.
   Every event here is gated `flag: 'eqx-s6-begun'` and every date carries its year.

   EVENTS (12 dated), in calendar order:
     eqx-s6-sakura-19      Sat 3/19 after    consumes  Game Panic. Sets eqx-s6-sakura-bday; cosmetic eqx-s6-b-sang / -b-tape.
     eqx-s6-0320           Sun 3/20 evening  consumes  OPERATION 2 (forced), the Still Hour. Sets eqx-s6-moon,
                                                       eqx-s6-hc-remembers; cosmetic eqx-s6-b-looked.
     eqx-s6-first-dark     Sun 3/20 late               the Moon's Hour. Reads dating('haechan'), ifTaken 'haechan'.
                                                       Sets eqx-s6-first-dark; cosmetic eqx-s6-b-dark-stayed.
     eqx-s6-equinox-day    Mon 3/21 early    consumes  the temple cemetery, then the courtyard. Sets eqx-s6-equinox-day and
                                                       whichever of eqx-s6-awake-lounge / -kitchen / -girls / -roof /
                                                       -guesthouse Packet A's 3/13 mingle left unset.
     eqx-s6-mitsuru-desk   Tue 3/22 late               the command room. Sets eqx-s6-mitsuru-seen; one answer of three
                                                       (unmarked) sets eqx-s6-mitsuru-with.
     eqx-s6-garden         Wed 3/23 evening            the Still Hour. Sets eqx-s6-garden.
     eqx-s6-0326           Sat 3/26 evening  consumes  OPERATION 3 (forced), the Still Hour. Sets eqx-s6-gardener,
                                                       eqx-s6-walks-open.
     eqx-s6-mitsuru-0327   Sun 3/27 early              the command room. Branch (unmarked): eqx-s6-mitsuru-visit AND
                                                       (mitsuru rank 9 OR eqx-s6-mitsuru-with) → eqx-s6-mitsuru-woke;
                                                       otherwise → dead.mitsuru. Cosmetic eqx-s6-b-list-kept.
     eqx-s6-hall           Mon 3/28 evening            the Still Hour. Sets eqx-s6-hall. Reads dead.mitsuru. Cosmetic
                                                       eqx-s6-b-files-taken.
     eqx-s6-three-doors    Tue 3/29 late               the Oka house, upstairs. Sets eqx-s6-doors-seen.
     eqx-s6-three-solars   Wed 3/30 evening  consumes  three rooms. Reads eqx-from-strangers / eqx-from-hoax (anything else:
                                                       the default order) and ifRank parents-runners / -strangers / -hoax 9.
                                                       Sets eqx-s6-solars-broken, eqx-s6-solar-first (cosmetic) and one of
                                                       eqx-s6-solar-first-r / -s / -h (cosmetic: which room came first).
     eqx-s6-fourth-chair   Wed 3/30 late               the Oka dining room. Sets nothing.

   THE OPTIONAL VISIT (B6): `window.FEMC_EQX_ACT6_VISITS` below, one entry, eqx-s6-mitsuru-visit (any one day
     3/23/2011–3/26/2011, one free slot, her desk). Kept out of FEMC_GAME_EVENTS so it can never auto-play. Sets
     eqx-s6-mitsuru-visit; cosmetic eqx-s6-b-visit-names.

   THE WALKS (§14): `window.FEMC_EQX_WALKS` below, ten entries { id, flag, title, place, time, cast, needs?, scene }.
     Each scene sets its own eqx-bari-<id> on its last line (the top-level `flag` is for the picker's "done" check).
     Sakai's entry has `needs: ['eqx-bari-ishida', 'eqx-bari-kubo']`: the picker should not offer him before both; if it
     does, his scene plays a short refusal and sets nothing. Bunkichi's walk fails, on purpose, and still sets its flag
     (it means "they went to him"; cosmetic eqx-s6-b-flower-left). Kanda's adds akihiko to the cast. Three walks read
     another walk's flag for one line (kubo → ishida, edogawa → nozomi, sakai → both); kubo reads eqx-s6-solars-broken.
     The three-Solars event is authored as three rooms in three orders, so its data holds each room three times; one
     playthrough reads about 165 of its lines.

   FLAGS READ from the built game: the romance / kiss lists (KISS, dating(), copied from story-act5.js, which keeps them
   local), eqx-from-strangers, eqx-from-hoax (import-echoes.js), dead.mitsuru, the three parents' link ranks, mitsuru's
   link rank; from Packet A: eqx-s6-awake-<room> ×5.

   RULES KEPT (bible §1, §3, §4, Packet B notes): six, not five, and Solar is one of them, the one in the middle, the
   brightest thing on the field; the place they came from has no name and no line gives it one; Haechan remembers on
   3/20 and it changes nothing about how he talks; Jungwon, Jay, Niki and Sunghoon know nothing and nobody remarks on
   where they stand; the parents never learn anything; no room, copy or gift shows anything from a book; "You don't have
   to." is only ever spoken by somebody who took a gift, a half tone off their own voice; gore lands on the stilled and
   the already dead only, and every death gets its aftermath; after 3/27 every mention of Mitsuru sits behind a
   dead.mitsuru guard; the Velvet Room is not in this packet; Hanne has no speaker lines; American spelling.

   // NEEDS (art, data and hooks that don't exist yet; each is also marked at its line):
     BG   eqx-sky-water-40             The Sky ↑40, still black water under the caged moon (stand-in: eqx-well-shaft)
     BG   eqx-sky-garden               The Sky · The West Heaven Garden ↑41–↑60 (stand-in: eqx-well-shaft)
     BG   eqx-sky-hall                 The Sky · The Answering Hall ↑61 (stand-in: eqx-well-shaft)
     BG   eqx-temple-cemetery-spring   the temple cemetery in spring, held light (stand-in: eqx-temple-cemetery-winter)
     BG   eqx-oka-three-doors          the Oka upstairs hall with three doors (stand-in: eqx-oka-upstairs)
     BG   eqx-s6-room-snow             a room with snow on the sill, the snow hanging (stand-in: eqx-oka-upstairs)
     BG   eqx-s6-room-sea              a house by the sea before light (stand-in: eqx-oka-upstairs)
     BG   eqx-s6-room-step             a front step in Seoul with a dog at the glass (stand-in: eqx-oka-upstairs)
     BG   night versions used as built; the "held light" on daytime art is the engine's bone-white grade, not new art
     CG   eqx-s6-first-cover, eqx-s6-garden, eqx-s6-mitsuru-desk (she writes), eqx-s6-mitsuru-desk-salt (she doesn't),
          eqx-s6-three-solars, eqx-s6-fourth-chair
     SUMMON 'dalnim' in his moon look (config.js `art`): black and silver, one gold eclipse ring
     BATTLE op eqx-s6-0320 (The Moon That Doesn't Set, Lv 64, second form; Haechan joins the party when the fight
          opens, Dalnim restored) and op eqx-s6-0326 (The Gardener, Lv 68, second form: the crown of white flowers)
     HOOK the optional visit (FEMC_EQX_ACT6_VISITS: a one-off at a dorm spot in a date window, costs one free slot)
     HOOK the bedtime walks picker (FEMC_EQX_WALKS: 3/26/2011–4/8/2011, not 4/2 or 4/7, one a night, honors `needs`)
     HOOK time labels 'The Still Hour' and "The Moon's Hour" are written directly on scene lines; `{ dark: true }` on
          3/20 is the first real night
     SPEAKERS without portraits (cast names only): attendant, hata, tanabe, nozomi, ishida, kubo, edogawa, ueda,
          bunkichi, mitsuko, florist

   [INVENTED — confirm] (small things this file made up to fill the bible's beats):
     Game Panic "fixed" (every claw closes, the left button doesn't stick), the drum-cabinet boy on one perfect run since
     Tuesday, the roll cake Eunchae sat on, Kazuha's stick of shrine incense as the candle, Solar's blank tape;
     the cage on ↑40 is made of the moon's own light, in bars, and Haechan walks on the water in his socks;
     the length of each night (58 minutes on 3/20, about 25 minutes more each night) and Mitsuru's board line for it;
     Ken's mother's stone is the one stone in the cemetery with nobody beside it, and he checked on the 7th;
     the flower seller at the temple gate and her sister's hand; the station staff's orange cone;
     the barman's name is not given; Akihiko takes his own gym bag to Club Escapade (Kanda-san is in the canvas kit bag, as Packet A wrote it; the bible's "box" is that bag here);
     the garden's tags are paper luggage tags on red thread; Hanne's tag is a strip of music paper;
     the hall's files are one line each and "REFUSED" is not a stamp it owns; Solar's three files are other people's
     prayers with her name on the tab; the copies answer to a parent looking away from them; each mother's mark comes
     back when her copy breaks; Jaesang's notebook page reads the same line down the whole page;
     Sakai is written as built (tall, silent, the best of the three), not as "the youngest" (bible §14 table);
     the three rooms' furniture (a quilt and a desk; a low table, a shelf of cups, seven pins; three concrete steps, a
     porch lamp, a glass panel) and what each copy does for its parents; the copy says only its one line in these rooms
     (and "Goodnight." on 3/29); the black disc as his shade over each room; the linen cupboard left behind; nine places
     laid and the plain wooden chair; the soup made by three women; Mrs. Kim brings the camcorder down and it stays off;
     the visit's one name written into its dent; in the walks: the well is a well again in the dark and the rope goes
     down to the field, each flower stops pulling once it's set in its place, Mr. Hata's frame, Mr. Tanabe's last rice
     ball and seven across, Nozomi's shake in the dorm fridge, "night unit", Kubo's mother at the equinox, Sakai's
     thermos of barley tea, Mr. Edogawa's register, the silent rain in the field, "seconds out", Mitsuko's water glass. */
(() => {
  const E = (window.FEMC_GAME_EVENTS ||= []);
  const N = n => ({ n });
  const T = (s, f, t) => ({ s, f, t });
  const C = (...opts) => ({ choose: opts });
  const O = (t, then, flag) => (flag ? { t, flag, then: then || [] } : { t, then: then || [] });
  // Copied from story-act5.js (local there): "dating" = on the romance route, or any of that person's kiss flags.
  const KISS = {
    haechan: ['eqx-hc-roof-kiss', 'eqx-hc-stayed-night'],
    jungwon: ['eqx-jw-council-kiss', 'eqx-jw-summer-kiss', 'eqx-jw-room-four', 'eqx-jw-both-names', 'eqx-jw-last-train', 'eqx-jw-chosen'],
    jihoon: ['eqx-jihoon-roof', 'eqx-jihoon-booth-kiss', 'eqx-jihoon-canal-kiss', 'eqx-jihoon-dark-kiss', 'eqx-jihoon-room'],
    akihiko: ['eqx-aki-lamp-kiss', 'eqx-aki-gate-kiss', 'eqx-aki-shallows-kiss', 'eqx-aki-room-kiss', 'eqx-aki-woke'],
    minji: ['eqx-minji-kiss'],
    shinjiro: ['eqx-shinji-sink-kiss', 'eqx-shinji-awning-kiss', 'eqx-shinji-stayed-night', 'eqx-shinji-seed-kiss']
  };
  const dating = (id, then, els) => ({ ifRomance: id, then, else: [{ ifCount: { of: KISS[id], min: 1 }, then, else: els || [] }] });
  const GATE = 'eqx-s6-begun';

  /* ── B1 · Sat 3/19/2011 · Sakura's birthday ── */
  E.push({ id: 'eqx-s6-sakura-19', date: '3/19/2011', slot: 'after', flag: GATE, consumes: true, title: 'a bad party',
    place: 'Paulownia Mall · Game Panic', time: 'After School',
    cast: { solar: 'Solar', sakura: 'Sakura', chaewon: 'Chaewon', kazuha: 'Kazuha', eunchae: 'Eunchae', yunjin: 'Yunjin', jihoon: 'Jihoon', attendant: 'Attendant' },
    scene: [
    { place: 'Paulownia Mall · Game Panic', time: 'After School', bg: 'eqx-gamepanic-inside', music: 'joy' },
    N("Game Panic had been fixed. It took the six of them the length of the entrance mat to work out what was wrong with a room where nothing was wrong: the crane machines by the door, the ones that had eaten a year of Eunchae's hundred-yen coins, were paying out. Every claw closed. A boy of nine or ten stood at the nearest one with a plush seal under each arm and a third coming down the chute, and he wasn't smiling about it, he was just standing there, receiving."),
    { n: "The cabinet with the sticking left button didn't stick. The change machine gave change. Somebody had wiped every screen in the place, and the carpet, which had smelled of cola since before any of them came to this town, smelled of nothing.", sfx: 'coins' },
    T('sakura', 'neutral', "And we're live from Game Panic, where conditions are, I want to say perfect, and I want it noted that I'm saying it as a complaint."),
    N("It was Saturday the nineteenth, half past three, and through the mall's glass roof the sun stood where it had stood for thirteen days, straight up, white, patient. It was also Sakura's birthday. She'd told nobody. Chaewon had known since August, because Chaewon had a page for it."),
    T('chaewon', 'neutral', "Here?"),
    N("They answered in a ragged line, the way they'd been answering all week at the foot of the rope. One. One. One. One. Yunjin lifted two fingers off the handle of a convenience-store bag. Solar said it last. The chrome counter clicked under Chaewon's thumb."),
    T('chaewon', 'happy', "Six. Good. Nobody wander off. It's her birthday and I'll be counting every ten minutes, so if you need the bathroom, announce it."),
    N("They'd drifted, standing there, without anyone steering it. Kazuha a step to the left, Eunchae hanging off the back of Yunjin's jacket, Sakura out front with her hands in her hoodie pocket; and Solar found herself in the middle again, with a shoulder on either side of her, like the tall one in a class photograph. Her shadow lay under her on the clean carpet, short and hard-edged. It had come back on Monday with the rest of her. It was the only one in the arcade that looked as though it belonged to somebody."),
    T('sakura', 'neutral', "And the camera's found the center. It always finds the center. It's not her birthday, ladies and gentlemen, the camera does not care."),
    T('yunjin', 'happy', "Stand in front of her, then."),
    T('sakura', 'flustered', "I tried that in January. I got lens flare."),
    N("Then Eunchae said *oh*, small, and they all looked where she was looking."),
    N("The back room. The one behind the curtain that you had to book a month ahead, that Sakura had priced in October and laughed at for a full minute. The curtain was tied open. Somebody had laid it."),
    N("A long table under a white cloth. A cake in three tiers with her name piped across the top, the right characters, the stroke she always had to correct on forms. Candles, lit, the flames standing straight up like teeth, and no wax on the icing. Six chairs with six name cards. A banner. And past the table, where the karaoke screen had been, a desk: two monitors, a mixing board, a headset on a hook, and a broadcast microphone on a sprung arm, black, heavy, the kind she'd stopped in front of in a shop window in Port Island every week since the autumn without once going in."),
    N("On the wall above it, a tournament bracket. Every line of it was filled in. Every match had a winner already."),
    T('sakura', 'neutral', "...That's a good desk."),
    { n: "She said it very evenly. She'd gone to the curtain without seeming to walk there. Her hand was on the rope that tied it back.", sfx: 'cloth' },
    T('sakura', 'neutral', "That's a ninety-thousand-yen microphone. I know the model. I know what the pop filter costs separately."),
    T('attendant', 'happy', "The back room's yours, Miyawaki-san. All afternoon. It's been taken care of. {%You don't have to%} do a thing."),
    N("The attendant had come out from behind the prize counter to say it: a college boy in the red Game Panic vest, friendly, with a lanyard. His voice sat half a tone under itself, like a tape played on tired batteries. He was pale to the collar, a clean even pale, like a plate. He smiled, and went back behind the counter, and stood where he'd been standing, to the inch."),
    N("Kazuha had gone round the table. She came back with one of the name cards and turned it so they could see. *SOLAR.* In Solar's handwriting. The lazy tail on the R. She had never written it."),
    T('kazuha', 'serious', "There are presents under the cloth. One from each of us. Mine's the right size to be the thing I looked at in the shrine office and put back. I haven't opened it. I'm not going to."),
    T('eunchae', 'sad', "The candles aren't getting shorter. I watched one. I counted to sixty. Unnie, {!it's the same candle!}."),
    N("Nobody told Sakura what to do. Solar noticed that, standing behind her: five people who'd spent a week learning what a thing given to you cost, keeping their mouths shut, because telling her would have been one more thing handed over. Sakura looked at the microphone for a long time. Her thumb moved on the curtain rope, back and forth."),
    T('sakura', 'neutral', "Somebody's already written the result on the cake. I hate that. I hate it when the result's in before the match. You can't call that. There's nothing to call."),
    T('sakura', 'happy', "Okay. We're going to walk past it. On purpose. And then we're going to have the worst party this arcade has ever hosted, and I'm going to need everyone's full commitment, because it's a high bar, I had my sixteenth in a parking structure."),
    N("She let go of the rope. The curtain didn't fall shut. It hung open behind them the whole afternoon, with the flames standing in it, and every one of them sat down with her back to it."),
    { place: 'Paulownia Mall · Game Panic', time: 'After School', bg: 'eqx-gamepanic-inside', music: 'joy', soft: true },
    N("The worst spot in Game Panic was the two-person bench between the drum cabinet and the fire door, under the one speaker that buzzed, and it had been fixed too: the buzz was gone, the wobble was gone. So they sat on the floor in front of it instead, six in a ring on the carpet with their knees touching, like kids who'd been told the chairs were for company."),
    { n: "Yunjin unpacked the bag. Two cans of the bad coffee from the harbor machine. Four cartons of strawberry milk. And the cake, which was a convenience-store roll cake in a plastic sleeve, one, for six people, and flat in the middle.", sfx: 'bag' },
    T('eunchae', 'flustered', "I sat on it. On the monorail. Not on purpose. But I've thought about it and I'm saying on purpose now."),
    T('chaewon', 'neutral', "It's fine. Flat cuts straighter."),
    { n: "She cut it with the edge of her cloakroom ticket book, six pieces, and they came out six different sizes, and she looked at them with her lips pressed together and gave Sakura the biggest and herself the heel. Kazuha had brought the candle. It was a stick of incense from the shrine, the plain kind, a hundred yen for a bundle.", sfx: 'slice' },
    T('kazuha', 'flustered', "It was what I had. My grandmother says anything burns down if you ask it nicely. She wasn't talking about birthdays."),
    { n: "They stood it in the roll cake. Yunjin lit it with the lighter she carried for no reason she'd ever given. The smell came up, the temple smell, sandalwood and ash, completely wrong for an arcade, and the smoke wandered off sideways toward the fire door like something looking for the way out.", sfx: 'click' },
    C(O("(Sing. Badly. On purpose.)", [
        N("She started it. Flat, and a third too low, and loud. Yunjin came in under her like gravel going down a chute. Chaewon sang it at the speed of someone reading a list. Kazuha knew the tune and none of the words in this language and made the words up. Sakura did the commentary over the top, which was not singing, and was the loudest part."),
        T('eunchae', 'sad', "I can't. It keeps coming out right. I'm trying. Listen, I'm really trying, it's just in tune."),
        T('yunjin', 'happy', "Try harder, Chae-ya. Think about the cake."),
        N("Eunchae shut her eyes and thought about the cake and cracked on the high note like a boy of thirteen, and the six of them fell about on the carpet, and an old man at the medal pusher turned round and looked at them with mild, unbothered pleasure, and turned back.")
      ], 'eqx-s6-b-sang'),
      O("Happy birthday. It's a terrible party.", [
        T('sakura', 'happy', "It's the worst party I've ever been to. On the record. I want that on the record. The cake's been sat on. The candle is religious. My guests are on the floor."),
        T('sakura', 'neutral', "Nobody wrote any of it down first. That's what I want on the record."),
        N("Yunjin sang anyway, two lines, in a voice like gravel going down a chute, until Chaewon put a piece of roll cake in her mouth.")
      ]),
      O("(Give her the tape.)", [
        N("It was a blank cassette, the short kind, sixty minutes, for the dictaphone. She'd bought it at the stationery place by the station and hadn't wrapped it. She'd written on the label in ballpoint, crooked, and the pen had skipped on the gloss: *3/19. SIDE A.* Nothing else."),
        N("Sakura turned it over. Side B was blank. She looked at that for a second longer than she'd looked at the microphone."),
        T('sakura', 'flustered', "...There's nothing on it."),
        T('solar', 'neutral', "No. You have to do that part."),
        T('sakura', 'neutral', "Yeah. Yeah, that's. That's the correct present. Nobody look at me for a second, I'm on a break.")
      ], 'eqx-s6-b-tape')),
    N("She blew the incense out. It didn't go out, incense doesn't; it glowed harder and dropped a curl of ash onto the cream, and she said that counted, and ate the ash with the cake."),
    { n: "After that it was just a party. A loud one. They played the old fighting cabinet, the one Sakura had called a hundred matches on from the step, and because the left button worked now Yunjin sat beside whoever was on the first-player side and held it down with her thumb at random, so that it stuck the way it was supposed to. Kazuha lost to everyone with perfect posture. Chaewon won twice by doing the same move forty times and didn't see why that was funny.", sfx: 'punch' },
    N("Sakura called all of it into the toy microphone, the pink one, with the dictaphone running on the carpet beside her knee. She called it wrong. She did it deliberately at first: the wrong names, the wrong round, a long confident read on a punish that never came. Then Solar sat down at the stick and somewhere in the second round Sakura stopped doing it deliberately and was just calling it, fast and bright and a half second ahead, the way she did when she forgot anybody was listening."),
    T('sakura', 'happy', "—she's waited, she's waited all round, she's let Yunjin think the button's the problem and it's never been the button, AND THERE IT IS, and that's the set, and the birthday girl would like to remind the room that she predicted none of that."),
    T('yunjin', 'neutral', "I had my thumb on your button the whole time, Sol."),
    T('solar', 'happy', "I know. I liked it better broken."),
    N("It was in the middle of that, in the noise, that she saw the boy at the drum cabinet."),
    N("He'd been there when they came in. Twelve, maybe. School cap on backward. He was playing the hard chart, the one with the red skull on it, and he wasn't missing. The combo counter in the corner of the screen read 41,306 and went up while she watched, steadily, like a meter running. There was no song that long. The sticks came down and came down. His face under the cap was calm and pleased, and his hands, where they came out of his jacket cuffs, were white to the wrist. Not pale. White, and smooth, with no knuckles in them."),
    { n: "Eunchae had seen her looking. She took her phone out and held it up and the flash went, the quick double flash she used on everybody to check their eyes. The boy didn't blink. He didn't turn. On the little screen, when she turned it to show them, his pupils were two flat black dots with no red in them at all.", sfx: 'click' },
    T('eunchae', 'sad', "Nothing. He's been on it since Tuesday. The lady at the crepe stand told me. His mom comes at six and stands behind him and watches and goes home. She told the crepe lady she's never seen him so happy."),
    N("Chaewon's thumb had come up over the counter. It stayed there. She looked at the boy, and at his hands, and Solar watched her not press it; watched her fold her fingers round the thing, hard, as if it might go off by itself."),
    T('chaewon', 'serious', "I don't know which list he's on. I'm not clicking till I know which list."),
    { music: 'tender' },
    N("Jihoon came through at about five. He didn't come to the party. He came in the front with his hands in his jacket pockets, blond head down, went straight to a crane machine as if he had an appointment with it, put in a coin, and stood with his arms folded while the claw went down and closed on a seal and brought it to him. He looked at it lying in the chute for a while. Then he picked it up by one flipper and walked it over and set it on the carpet in the middle of their ring."),
    T('jihoon', 'neutral', "Happy birthday. It's a seal. I didn't win it. It was issued to me."),
    T('sakura', 'happy', "A late entrant! He's brought tribute. Ladies and gentlemen, he's the only person in this building who looks annoyed, and I've never been happier to see anyone."),
    T('jihoon', 'neutral', "This place sucks now. I had forty thousand yen in that machine since September and it never gave me a thing. That was a relationship. Now it just hands them out. To anybody."),
    N("He looked at Solar. A quick look, top to bottom, the one that checked whether she'd eaten. Then at the ring of them on the floor, and the cake with the incense in it, and the way they were sitting."),
    T('jihoon', 'neutral', "Six. Full table. I'm not staying, I've got a thing."),
    N("He didn't have a thing. He went out the way he'd come, and Solar watched him go past the back room with the curtain tied open and the flames standing in it; and he didn't slow down, or turn his head. Everybody else who'd passed it that afternoon had slowed down."),
    N("The incense burned to the cake a little before six. Kazuha had been watching it. She touched Solar's knee and nodded at it: a gray stalk of ash the length of a finger, leaning, still whole, and under it a quarter inch of stick and one orange point."),
    T('kazuha', 'neutral', "{.It got shorter.}."),
    N("It had. It was the only thing in Game Panic that had. The six of them sat and watched the last of it go, with the drum cabinet hammering beside them and the claws closing at the door, and nobody said anything until the point went gray."),
    T('sakura', 'neutral', "...And that's a wrap. Worst party in the building's history. I'd like to thank the cake. I'd like to thank whoever sat on the cake."),
    N("She picked the stub out of the cream, and wiped it on her sleeve, and put it in the pocket where she kept the tapes. Chaewon counted them out at the door. Six. Behind them, in the back room, every candle on the three-tier cake was exactly as tall as it had been at half past three."),
    N("Haechan was on the edge of the fountain outside, where he'd said he'd be, with his hands in his jacket and a can he'd been making last since four. He'd said six was a full table and he'd wait where he could see the door. He stood up when he saw her and looked, as he had every day that week, straight up through the glass roof, at the place where a moon would have been if there had been any dark to see it by."),
    N("Tomorrow was the {!full moon!}. The real one; Fuuka had the almanac open on the command room table with the date circled. Nobody had said out loud what they thought a full moon did in a sky where the sun didn't move."),
    { flag: 'eqx-s6-sakura-bday' }
  ] });

  /* ── B2 · Sun 3/20/2011 · OPERATION 2 · the moon that doesn't set ── */
  E.push({ id: 'eqx-s6-0320', date: '3/20/2011', slot: 'evening', flag: GATE, consumes: true, title: 'not asking',
    place: 'Gekkoukan High · Courtyard', time: 'The Still Hour',
    cast: { solar: 'Solar', haechan: 'Haechan', yunjin: 'Yunjin', chaewon: 'Chaewon', sakura: 'Sakura', kazuha: 'Kazuha', eunchae: 'Eunchae', chenle: 'Chenle', fuuka: 'Fuuka', koromaru: 'Koromaru' },
    scene: [
    { place: 'Gekkoukan High · Courtyard', time: 'The Still Hour', bg: 'eqx-s6-courtyard-rope-night', music: 'tension' }, // art: eqx-s6-courtyard-rope-night (Act VI art, wired Dec 18)
    N("The moon had been full at ten past three that morning. Fuuka had read it out of the almanac at breakfast with her finger under the line: the nearest it had come to the earth in eighteen years, the biggest moon any of them would see until they were old. Nobody in Iwatodai had seen it. At ten past three that morning it had been noon."),
    N("It was noon now, at twenty to seven in the evening, in the courtyard, with the rope going up out of the well into the white seam overhead and Koromaru lying across the foot of it like a draft stopper. He'd lain there since the seventh. He ate there. He hadn't once come in."),
    N("Chenle sat against the well's rim with the laptop on his knees and one side of the headphones off. He had the look he'd had for ten days, of a boy listening to a refrigerator."),
    T('chenle', 'serious', "It's louder. Same note. It's been the same note since I started and tonight it's leaning on it. Forty floors up. Whatever's on forty is the thing holding the key down."),
    T('fuuka', 'neutral', "I still can't hear any of it. It's like trying to listen to a window with the sun in it. I'll stay on the line. I don't think I'll be any use."),
    N("Haechan was already there. That wasn't new; he'd been at the foot of the rope every evening of the held spring, with nothing to summon and nothing to do with his hands, seeing them off and counting them back. What was new was his shoes. They were double-knotted. He had the cuffs of his track pants shoved into his socks."),
    T('yunjin', 'neutral', "No."),
    T('haechan', 'neutral', "I didn't say anything."),
    T('yunjin', 'neutral', "You tucked your pants in. That's saying something. You don't have a Persona."),
    T('haechan', 'smirk', "I've noticed. It's been two weeks. I love that you bring it up every single day, it keeps it fresh."),
    N("He said it lightly, and then he looked up, and the lightness stayed on his mouth and went out of the rest of him. He looked at the seam. He'd been looking at it all week when he thought nobody was watching, with his head on one side, like somebody trying to read a clock across a station."),
    T('haechan', 'serious', "I keep waking up with my shoes in my hand. Every night since Tuesday. Like I'm late for a shift. And every time I look at that I know what time it's supposed to be. Not what it says. What it should be."),
    T('haechan', 'neutral', "It should be ten to seven and getting dark. I don't know how I know that. It's really starting to piss me off. So I'm going up, and I'm going to go look at whatever's on forty, and then I'm going to come down and be normal about it."),
    C(O("You stay behind Kazuha. The whole way.", [
        T('haechan', 'smirk', "Behind Kazuha. Sure. She's got good posture, I'll learn something."),
        T('kazuha', 'serious', "You'll hold my jacket if I say hold it. You'll get down if I say down. I'm not being rude. I'm holding the line and you're inside it.")
      ]),
      O("(Check his knots yourself.)", [
        { n: "She crouched and pulled each bow tight, and tucked the ends under, the way you would for a child before a field trip. He let her. He looked down at the top of her head while she did it and said nothing smart, which was how she knew what it meant to him.", sfx: 'cloth' },
        T('haechan', 'neutral', "...You done? Can I go get killed now?"),
        T('solar', 'neutral', "You're not getting killed. You're getting carried, if it comes to it.")
      ])),
    T('chaewon', 'neutral', "Here?"),
    { n: "One. One. One. One. Two fingers off Yunjin's knee. Solar. The counter clicked. Chaewon looked at the number in its little window, and then at Haechan, for some time.", sfx: 'click' },
    T('chaewon', 'serious', "Six. I'm not counting you."),
    T('haechan', 'neutral', "Rude."),
    T('chaewon', 'neutral', "It isn't rude. I tried. All week, at the rope, I've tried it with you in. The number won't take you. You don't go in the six. You go—"),
    N("She turned the counter over in her hand and looked at its blank chrome back, as though the word might be stamped there."),
    T('chaewon', 'neutral', "—beside it. I don't have a column for beside. I'll draw one."),
    T('haechan', 'smirk', "Story of my life. Draw it wide."),
    N("He stepped over Koromaru to get to the rope. The dog lifted his head. He had let everyone step over him for two weeks without opening an eye. He looked at Haechan, steadily, with his ears forward; and his tail hit the flagstones, once."),
    { place: 'The Sky · The Night Side', time: 'The Still Hour', bg: 'eqx-sky-night', music: 'darkhour', soft: true }, // art: eqx-sky-night (Act VI art, wired Dec 18)
    { n: "He climbed well. That annoyed her obscurely. He climbed like a boy who'd spent his childhood getting onto roofs he'd been told to stay off, all arms and no wasted reach, and he talked the whole way: about the rope, which he said was made of something that had never met a hand; about Sakura's shoes above his face; about how nobody had told him the Sky had stairs in it, he'd assumed it was rope all the way, he'd trained for rope.", sfx: 'creak' },
    N("Above the twentieth landing the white went out. It was the held night up here, the one Mitsuru had drawn on the board on Tuesday with a ruler: black still water for a floor, a thumb deep, stretched between the well-stone walkways; stars over it like the heads of nails; and far up at the end of the climb, growing as they climbed toward it, a moon the size of a building."),
    N("The Granted on these floors were tall white things with nobody in them. A wish, standing up. One of them came round a pillar on the thirty-third with its arms open and went for him, of all of them, unerringly, like water finding the low place."),
    T('kazuha', 'serious', "{^Down.^}"),
    { n: "He got down. Kazuha went over him in one long step with the fan open. Solar was already turning, and she didn't call for anything; since Monday she hadn't had to. The light just came, out of her chest and her hands, Haenim risen and huge behind her with the veil thrown back, and for a second the whole thirty-third floor was noon again, her own, and the white thing came apart in it like tissue held to a bulb.", sfx: 'slice' },
    T('sakura', 'happy', "{^AND THAT'S THE CENTER MARK^}, in one, from a standing start, and may I say the challenger never got a hand on our spectator, who's on the floor, where he was told to be."),
    T('haechan', 'neutral', "...Okay. That's new. That's a lot brighter than it was in February."),
    N("He'd rolled onto his back on the wet stone. He was looking up at her with his arm thrown over his eyes, like a man who'd walked out of a cinema at midday. He wasn't smiling. It was the look he'd had at the foot of the rope, the clock-reading one."),
    T('haechan', 'neutral', "You should see yourself. Actually, you can't. That's the whole problem with you, isn't it. Nobody can."),
    { place: 'The Sky · ↑40', time: 'The Still Hour', bg: 'eqx-s6-still-water', music: 'fullmoon', soft: true }, // art: eqx-s6-still-water (Act VI art, wired Dec 18)
    N("The fortieth floor had no walls. The last stair came up through a ring of well-stone the size of the courtyard's, and past the ring in every direction there was the water, black, flat, lying on nothing, out to a horizon that curved the wrong way. It didn't lap. It didn't reflect the stars. It reflected one thing."),
    N("The moon hung over the middle of it, so low that its bottom edge was nearly in the water, and so large that she had to turn her head to see both sides. It wasn't shining. All its light had been bent back. It stood round it in bars, hundreds, white and close and curved inward, each one a beam the moon had been about to throw and hadn't been let; and inside them, small against that enormous stopped face, something sat with its back to the stair."),
    N("She knew the set of its shoulders. She'd fought beside it from June to the fifth of March."),
    T('haechan', 'neutral', "Oh, you're kidding me."),
    T('chenle', 'surprised', "That's the note. Guys. That's where it's coming from. It's not a note, it's, it's him holding his breath. Something's making him hold it."),
    { n: "On the water, between the ring and the cage, the reflections began to stand up.", sfx: 'glitch' },
    N("There were dozens. Every one was the moon, perfect, round, lying on the black; and one by one they tipped upright off the surface like plates being lifted from a sink, and each had a face on it, which the real one didn't, and each face was turned to the six."),
    T('yunjin', 'serious', "Places. Kazuha, front. Chae-ya, behind me, you shoot through the gaps. Sol."),
    T('yunjin', 'neutral', "Sol, you're where you always are. Haechan. You stay on the stone. I mean it. That water isn't a floor."),
    N("Sakura had the count of them before the first one moved, and she was calling it before it landed. Kazuha took the first across the fan and turned it. Eunchae's shot went through the gap under her arm. Chaewon was saying numbers, steadily. It was a fight, as it had been for six nights, and Solar had her hand up and the light coming into it when she understood that there were five voices round her and that there ought to have been a sixth, complaining."),
    N("He'd sat down on the edge of the ring. He was taking his shoes off."),
    T('haechan', 'neutral', "They're new."),
    { n: "He stood the shoes side by side on the stone with the laces tucked in. Then he stepped off the ring in his socks, onto the water, and the water held him like a floor.", sfx: 'set-down' },
    C(O("(Turn around. Look at who's crossing.)", [
        N("She turned her back on a fight for the first time in her life. Yunjin shouted her name. She heard it and couldn't do anything about it. He was walking out across the black with his hands in his jacket pockets, at the pace he walked to the convenience store, and the reflections were parting for him. They didn't flinch or fall back. They moved aside, the way a crowd on a platform does for someone in a uniform. Not one of them turned its face to follow him. He had right of way."),
        N("And she knew the walk. Not from the dorm, or the harbor, or any street. She knew it from behind her.")
      ], 'eqx-s6-b-looked'),
      O("(Keep your face to the fight. You know who it is.)", [
        N("She didn't turn. She kept her hand up and her face to the work, and the light came, and a reflection went to pieces in it; and all the time she could feel him going by behind her, left to right, unhurried, as plainly as you feel someone walk past the back of your chair. The reflections on that side stopped coming. They'd stepped aside for him."),
        N("She had never once turned round to look. She understood, with her hand still up, that this wasn't the first time she'd stood exactly here, not turning.")
      ])),
    { music: 'tender' },
    N("It came all at once, the way the stage had come on Monday. It wasn't a picture. It was a place her body already knew how to stand in."),
    N("A floor. That was all the shape it would take for her: wide, plain, and marked in six places. She was on the middle mark with her face to the front, as she had always been, and the five were where the five stood. None of them moved. Standing there meant you held your place and kept your face to the work, and the light went out from the middle mark over everything, and everything looked at it, and it never got to stop."),
    N("And behind her, where she'd never been able to look, somebody walked. From one side of the floor to the other. Across every line. He was the only one who was let. As he passed behind her the light fell on his back instead of on the world, and for the length of his crossing nothing anywhere could see her."),
    N("It was the only rest she had ever had. He'd been bringing it to her, on time, since before there was any time to keep."),
    N("Out on the water, Haechan had stopped."),
    N("He was an arm's length from the bars. He'd had his mouth open to say something to the thing inside, something rude, she could see the shape of it; and it had gone out of his face. His head came up. He stood with his weight on one foot in his wet socks, and looked at the cage, and at the moon, and then, over his shoulder, a long way back across the water, at her."),
    T('haechan', 'slight-surprise', "...Huh."),
    N("That was all. He said it as he'd have said it on finding a parking ticket under the wiper. Then he scratched the back of his neck, and turned round again, and put his hand flat on one of the bars. It was light. It should have gone through his palm like a nail. His fingers closed round it as they would round a stair rail."),
    T('haechan', 'neutral', "Hey. Get up. You've been sitting in here two weeks, you look terrible."),
    N("The thing in the cage didn't move. Round the ring the reflections had all stopped, tipped upright on the black, every borrowed face turned now toward the middle of the water; and the note Chenle had been hearing for ten days came down the bars and up through the stone under her feet, level, patient, in no hurry at all. It was the sound of a thing that had been settled already, kindly, on everyone's behalf."),
    T('haechan', 'serious', "Yeah, no."),
    T('haechan', 'serious', "{!Not asking. Telling.!}"),
    { n: "The bars went out. Not all together. One, and the next, and the next, from where his hand was, round and away, like the windows of an office block at closing. The light they'd been holding went back where it belonged. And the moon, which had been a stopped white wall, breathed, and was suddenly and ordinarily bright.", sfx: 'clang' },
    { summon: 'dalnim', name: 'Dalnim', sub: 'Cover her.' }, // NEEDS: SUMMON art for Dalnim's moon look (config.js `art`)
    N("When she could see again he was walking back. Hands in his pockets. The water held him the whole way. Something had settled on him while her eyes were shut, like frost settling on a parked car: he was in black to the throat, with silver at the collar and the cuffs and along the seams. At his shoulder, where a moment ago there had been nothing, a disc hung, the size of a plate, flat black, with one hair-thin rim of gold burning round its edge."),
    N("It was the only gold on him. She knew whose it was. It was the color of her, seen from behind something."),
    T('haechan', 'smirk', "Okay. I'm in. Sorry I'm late. Apparently that's a thing with me."),
    T('sakura', 'surprised', "A SUBSTITUTION. Ladies and gentlemen, there has been a substitution, he's come on from the WATER, he's in his socks—"),
    T('yunjin', 'neutral', "Haechan. Left side. You remember left."),
    T('haechan', 'neutral', "I remember a lot of things as of about a minute ago, Yunjin. Left's the easy one."),
    N("Behind him, out on the black, the reflections were running together. They slid across the water like mercury on a tilted tray, a dozen and then all of them, into one tall white round thing that stood up off its own surface and had no real moon over it to be the reflection of."),
    { battle: { id: 'eqx-s6-0320', op: 'eqx-s6-0320', kind: 'operation', title: "Full Moon · The Moon That Doesn't Set", desc: "A moon caged in its own light over still black water, and its reflections standing up. He's come on in his socks. Dalnim is back.", forced: true } }, // NEEDS: BATTLE op eqx-s6-0320 (Lv 64, second form; Haechan in the party from the first turn)
    { place: 'The Sky · ↑40', time: 'The Still Hour', bg: 'eqx-s6-still-water', music: 'tender', soft: true }, // art: eqx-s6-still-water (Act VI art, wired Dec 18)
    N("The last of it went into the water without a ripple. Then there was the ring of stone, and seven people breathing on it, and the moon, loose, riding a little above the black with its light going wherever it liked."),
    N("Haechan was sitting on the edge putting his shoes back on over his wet socks. He made a face at the feel of it."),
    T('eunchae', 'surprised', "Oppa. Your shoulder. There's a thing on your shoulder."),
    T('haechan', 'neutral', "Yeah. It comes with. Don't touch it, it's not mine."),
    N("He tied the second bow. He stood up. He looked at the moon with the frank dislike of a man looking at a job he'd been putting off, and then past it, up through the roof of the held night, to where the noon still stood: the white coin of the sun, nailed, hers, shining on a town that hadn't had an evening in fourteen days."),
    T('haechan', 'neutral', "Sol. Don't take this the wrong way."),
    T('haechan', 'neutral', "You're kind of a lot. You always were. It's not a complaint. It's just that nobody down there's shut their eyes in two weeks."),
    T('haechan', 'smirk', "Give me a second. I've got exactly one job."),
    // CG: eqx-s6-first-cover — seen from the well-stone ring on the black water: a boy in black and silver with his hand lifted, and overhead the full moon sliding across the white sun, a thin gold ring just closing round a black disc; six girls on the stone with their faces turned up, the one in the middle lit from behind.
    { cg: 'eqx-s6-first-cover' }, // art wired Dec 18
    N("He didn't raise his arms. He didn't say a word of anything. He lifted one hand, lazily, the way you'd wave a car through, and the moon went."),
    N("It crossed the sky in the time it takes to cross a room. The edge of it touched the edge of the white. A bite; a half; a thin hot fingernail. The birds that had hung mid-wing over the Noon Side since the seventh dropped an inch, all together, and caught themselves, and flew. Then the last sliver went under, and where the sun had been there was a black disc with one hair-thin ring of gold burning round it, and it was the thing on his shoulder, exactly, to the width of the rim."),
    { dark: true },
    N("{_It got dark._}"),
    N("It didn't come the way the Dark Hour had, like a lid. It came like evening, late, a little out of breath. The white went gray and the gray went blue, and far below them, through the seam, the first streetlamp in Iwatodai made a ticking sound and came on."),
    { cg: null },
    { place: 'Gekkoukan High · Courtyard', time: "The Moon's Hour", bg: 'eqx-courtyard-well-night', music: 'night', soft: true },
    { n: "They came down the rope into a courtyard none of them had seen in two weeks. It had shadows in it. They were soft ones, lamp shadows, lying long over the flagstones from the one light above the gym door; and over the school roof there were stars, a few, washed out, and among them the black coin with its gold rim, hanging where noon had been.", sfx: 'creak' },
    N("Koromaru got up. He stretched, front and then back, taking his time. He walked off the foot of the rope for the first time since the seventh, across the courtyard, into the dark by the gate, and they heard him having a long drink out of the gutter. Then he came back and leaned his whole weight against Haechan's shin."),
    T('fuuka', 'surprised', "{.I can hear it.}."),
    N("She was on her feet with both hands pressed over the headphones. Her eyes were wet. She was laughing."),
    T('fuuka', 'happy', "I can hear all of it. It isn't one note. There are floors. There are gardens, above where you were, and something above that with paper in it, and there are people, there are so many people still up there. Oh, I'm sorry. I'll write it down. I'd forgotten how loud everything is."),
    T('chenle', 'happy', "It stopped. The note. It's just, there's crickets. Are those crickets? It's March. Whatever. I'm putting it in the file."),
    T('chaewon', 'neutral', "Out. Here?"),
    { n: "They answered. She clicked. Then she took the cloakroom pencil from behind her ear and opened the notebook on her knee and ruled a line down the right-hand side of the page, slowly, against the edge of the counter. It was a wide column. At the head of it she wrote one stroke.", sfx: 'click' },
    T('chaewon', 'happy', "Six. And beside."),
    T('haechan', 'neutral', "I'll take it."),
    { n: "All down the hill, lights were coming on. The dorm's. The strip mall's sign. A window, and another, and somebody's television, blue. Somewhere a long way off a child was crying because it was dark, and a woman was laughing as she told it so.", sfx: 'switch' },
    T('solar', 'neutral', "How long does it hold?"),
    T('fuuka', 'neutral', "It's moving already. Very slowly. I'd say an hour? A little less. Then it will slide off and the, the noon will come back. I'm sorry. I wish it were longer."),
    T('haechan', 'smirk', "An hour. They always give the new guy the short shift."),
    N("He had his hands back in his pockets. He was looking at the town, lit, with his head on one side. It was the look from the foot of the rope, the one that had been reading a clock all week. He'd found it now, and it said what he'd thought it would."),
    { flag: ['eqx-s6-moon', 'eqx-s6-hc-remembers'] },
    { dark: false }
  ] });

  /* ── B3 · Sun 3/20/2011 · the first dark ── */
  E.push({ id: 'eqx-s6-first-dark', date: '3/20/2011', slot: 'late', flag: GATE, consumes: false, title: 'one job',
    place: 'Iwatodai Dorm', time: "The Moon's Hour",
    cast: { solar: 'Solar', haechan: 'Haechan' },
    scene: [
    { place: 'Iwatodai Dorm · Third Floor', time: "The Moon's Hour", bg: 'eqx-iwatodaidorm-hallway', music: 'night' },
    N("The whole dorm was at its windows. She passed them on the stairs: Junpei with his forehead on the landing glass, Fuuka and Ken side by side at the lounge window with the lamp off behind them so as to see better, Akihiko out on the front step in his shirtsleeves with a stopwatch in his hand, timing the night as he'd have timed a round. Nobody was talking much. It was dark, and every one of them was standing in it like people in the first rain after a drought."),
    N("Somebody had already been at the board. Under fourteen days of *SUN: 61° OVER THE BRIDGE. UNCHANGED.* there was a new line, in Mitsuru's ruled capitals, with the time left blank at the end for when it was over. *SUN 3/20/2011. DARK FROM 19:42.*"),
    N("She found him where she'd known he would be."),
    dating('haechan', [
      { place: "Iwatodai Dorm · Haechan's Room", time: "The Moon's Hour", bg: 'eqx-haechan-bedroom', music: 'romance', soft: true },
      N("His door was open a hand's width. He was on the floor with his back against the bed and his knees up, in the dark. The window was open as far as it went. The desk lamp was off, and so was the strip of fairy lights Hanni had put up in November and he'd never taken down. The room had the blue of a room at night with the curtains open, and a night smell coming in on it, cold and a little green."),
      T('haechan', 'neutral', "Don't turn the light on. I made that. I'm not having it ruined by a forty-watt bulb."),
      { n: "She shut the door behind her. She came and sat on the floor beside him, close, with her shoulder against his. He'd changed back at some point on the way down the rope, or it had changed for him; he was in the gray shirt he slept in, soft with washing. Only the disc hadn't gone. It lay on the blanket behind his head, flat black, the size of a plate, with the gold wire of its rim giving just enough light to see his ear by.", sfx: 'door-close' },
      T('haechan', 'neutral', "So. I remembered some stuff."),
      T('solar', 'neutral', "I saw you remember it. You said *huh*."),
      T('haechan', 'smirk', "I stand by *huh*. You want the whole thing? It's short. Apparently I have one job."),
      T('haechan', 'neutral', "There's a floor. That's it, that's the set. You guys got a stage. Kazuha's got a beach, she told me on the rope. I got a floor. I want it noted I was hoping for more."),
      T('haechan', 'neutral', "You're in the middle. Obviously. Six marks, and you're on the one everything's pointed at, and none of you move, that's the gig. And I'm the one guy who gets to walk across. Behind you. So that for however long it takes me to get from one side to the other, nothing can see you."),
      T('haechan', 'neutral', "That's the whole memory. I walk across a floor. I've been walking across it since before there was a since. The girls got there on Monday. I got there on Sunday. Chaewon says that's fast for me."),
      T('solar', 'neutral', "Six days."),
      T('haechan', 'smirk', "Six days is fast. I've been later. She wouldn't say how much later. She just looked at her notebook."),
      N("He said it all to the open window, flatly, the way he'd read her a text from Chenle. Then he turned his head on the edge of the mattress and looked at her, and stopped, and his eyes went over her face slowly, feature by feature, with a kind of unsurprised attention she'd never seen him give anything."),
      T('haechan', 'neutral', "{!You glow.!} Did you know that? Since Monday. It's not a line. I can see my own hand."),
      N("He held it up between them to show her. He could. There was a light on his palm and the insides of his fingers that had no lamp to come from: faint, warm, the color of a room with a candle in the next one. It lay along the long crease in his left palm, the one she'd traced with her thumbnail in February, and it was coming off her."),
      C(O("So cover it.", [
          { n: "His mouth moved, the corner of it. He reached back over his head without looking and got a fistful of the blanket, and pulled; and it came down off the bed over both of them, heavy, smelling of him and of laundry powder, and shut the window and the blue room out.", sfx: 'cloth' },
          T('haechan', 'smirk', "There. Nobody can see you. I'm very good at this, it turns out. It's the only thing I'm good at.")
        ]),
        O("(Put your hand in his. Over the light.)", [
          N("She laid her palm on his palm. The light went out between them. His fingers closed, slowly, one and then the rest, until it was all shut in."),
          T('haechan', 'neutral', "...Yeah. Like that. That's the job."),
          { n: "He pulled the blanket down off the bed with his other hand, over both their heads, like a kid making a tent, and the blue room went away.", sfx: 'cloth' }
        ], 'eqx-s6-b-dark-stayed')),
      N("It was properly dark under there. She hadn't been in the dark, any dark, for fourteen days, and it went through her like warm water. Her shoulders came down. Something behind her eyes that had been clenched against the white since the seventh of March let go, all at once. She made a sound she hadn't meant to. He heard it."),
      T('haechan', 'neutral', "Yeah. I know. {.I've got you.}."),
      N("His mouth found hers without any trouble at all. He'd always kissed her like someone answering back. Not tonight. He took his time over it. He kissed her as if he had the hour and knew to the minute how long an hour was, his hand coming up under her hair to the back of her neck, his thumb against the hinge of her jaw, tilting her face where he wanted it. She got a fist in the soft gray shirt and pulled, and felt him laugh against her mouth, a breath, and come where he was pulled."),
      N("The floor was hard. Neither of them suggested the bed. He had one knee between hers and his weight on his forearm, and her hands were under the shirt, on the long warm plane of his back, and when she dragged her nails down it lightly his forehead dropped to her collarbone and he said her name. He didn't say Sol. He said the whole of it, low, into her skin, as if he were reading it off the inside of her."),
      T('haechan', 'blushing', "You're still doing it. You're glowing through a blanket. That's just showing off."),
      T('solar', 'flustered', "Then you're not covering me properly."),
      N("He lifted his head. Under the blanket she could just see him, by her own light: his hair wrecked, his mouth red, and the look, the secure one, entirely pleased with himself and with her. He reached down and took the hem of her shirt in two fingers."),
      T('haechan', 'smirk', "I've got fifty minutes. Watch me."),
      N("The lamp stayed off. The window stayed open. For the first time in fourteen days Iwatodai was dark, and it was his doing, and every bit of it was hers."),
      { place: "Iwatodai Dorm · Haechan's Room", time: 'Late Night', bg: 'eqx-haechan-bedroom', music: 'tender', soft: true },
      N("The light came back at twenty to nine. It didn't snap on. It came up under the blanket's edge like water under a door, gray and then pearl and then the flat white she knew, and they lay on his floor with the blanket half off them and watched it climb the wall."),
      { n: "Her head was on his arm. His shirt was somewhere. He found his phone by feel, in the wreck of the bedclothes, and held it over his face to look at the time.", sfx: 'beep' },
      T('haechan', 'neutral', "Fifty-eight minutes."),
      T('solar', 'happy', "That's what you're going to say about it."),
      T('haechan', 'smirk', "About the eclipse. I've got notes on the rest, I'll get them to you. Fifty-eight's weak. I'll do better tomorrow."),
      N("He put the phone down on his chest. He turned his face into her hair, in the white light, and she felt him breathe in, and felt him not ask her anything. He never had. It had been the kindest thing about him for a year, and she knew now how long he'd been doing it.")
    ], [
      { place: 'Iwatodai Dorm · Roof', time: "The Moon's Hour", bg: 'eqx-iwatodaidorm-roof-night', music: 'night', soft: true },
      N("He was on the roof, on the upturned crate by the planters, with his elbows on his knees and a can of coffee going cold beside his foot. He'd changed back at some point on the way down the rope, or it had changed for him: jacket, jeans, the same boy. Only the disc hadn't gone. It leaned against the crate beside him like something he'd carried up and didn't know where to put, flat black, the size of a plate, with a gold wire of light round its rim."),
      N("Below the parapet the town was lit. She went and stood at the edge and looked at it. Fourteen days of noon, and she'd forgotten that Iwatodai at night was mostly small yellow squares. They were coming on by the dozen, whole streets, as people worked out that the switch was worth pressing. There were people in the squares. In nearly every one somebody was leaning out on their elbows with their face turned up, a whole hillside of them, not speaking, looking at the dark as they'd have looked at the sea."),
      T('haechan', 'neutral', "Guy across the road came out on his balcony and clapped. Just him. Like a plane landing."),
      T('solar', 'neutral', "What did you do?"),
      T('haechan', 'smirk', "I took a bow. He couldn't see me. I'm on a roof."),
      N("She sat down on the tar beside the crate. Over the bay, among a few washed-out stars, the black coin hung where the sun had been, with its thin gold rim. The one beside his foot was the same, to the width of the wire."),
      T('haechan', 'neutral', "So. I remembered some stuff."),
      T('solar', 'neutral', "I saw you remember it. You said *huh*."),
      T('haechan', 'smirk', "I stand by *huh*. You want the whole thing? It's short. Apparently I have one job."),
      T('haechan', 'neutral', "There's a floor. That's it, that's the set. You guys got a stage. Kazuha's got a beach, she told me on the rope. I got a floor. I want it noted I was hoping for more."),
      T('haechan', 'neutral', "You're in the middle. Obviously. Six marks, and you're on the one everything's pointed at, and none of you move, that's the gig. And I'm the one guy who gets to walk across. Behind you. So that for however long it takes me to get from one side to the other, nothing can see you."),
      T('haechan', 'neutral', "That's the whole memory. I walk across a floor. I've been walking across it since before there was a since. The girls got there on Monday. I got there on Sunday. Chaewon says that's fast for me."),
      T('solar', 'neutral', "Six days."),
      T('haechan', 'smirk', "Six days is fast. I've been later. She wouldn't say how much later. She just looked at her notebook."),
      { n: "He picked the can up, and drank, and made a face at it. He said all of it to the town, in the voice he'd have used to tell her the laundry room was free. It hadn't made him solemn. Nothing ever had. But he was sitting very easily, she noticed, for a boy who hadn't been able to sit still since the seventh; like somebody who had finally been told what the shoes were for.", sfx: 'can' },
      { ifTaken: 'haechan', then: [
        T('haechan', 'smirk', "And before you make the face. I know who you're seeing. It doesn't touch this. He gets you at noon. Everybody gets you at noon. I've got the hour nobody else can work."),
        T('haechan', 'neutral', "I'm not worried about it. I'm literally {!the night!}. Tell him I said hi.")
      ] },
      C(O("You said you were the guy on the roof.", [
          T('haechan', 'neutral', "In February. Yeah. I thought I was being funny."),
          T('haechan', 'smirk', "Turns out I was being accurate. I hate that. I'd rather be funny.")
        ]),
        O("(Hold your hand out. An inch from his.)", [
          N("She put her hand out, palm up, on the tar between them, and didn't close the distance. It was what they'd done in the laundry room in February, when there'd been nothing to say that either of them could afford. He looked at it. He put his own down beside it, open, an inch off. There was light on his palm. It was faint and warm, with no lamp to come from, and it lay along the long crease he'd had there all his life. It was coming off her."),
          T('haechan', 'neutral', "You glow, by the way. Since Monday. I can see my own hand. Nobody's told you because nobody else can look at you long enough."),
          N("He turned his hand over, on top of the light, and shut it in against the roof.")
        ], 'eqx-s6-b-dark-stayed')),
      T('solar', 'neutral', "Does it change anything?"),
      T('haechan', 'neutral', "No. That's the stupid part. I was already doing it. Incheon, Syracuse, here. Turning up. Standing in doorways. I just didn't know it had a job title."),
      N("They sat on the roof until it was over. It wasn't long. At twenty to nine the gold rim over the bay thickened on one side, and a white bead stood out of it, too bright to look at; and all down the hill a groan went up from the leaning people, soft, good-humored, a whole town saying *aw*. The noon came back like a lid being lifted off a pot."),
      { n: "The small yellow squares stayed on a while in the white. Nobody wanted to be the first to switch theirs off.", sfx: 'switch' },
      T('haechan', 'neutral', "Fifty-eight minutes."),
      T('haechan', 'smirk', "Weak. I'll do better tomorrow."),
      N("He stood up and tucked the black disc under his arm like a tray. He didn't ask her anything. He never had. It had been the kindest thing about him for a year, and she knew now how long he'd been doing it.")
    ]),
    { flag: 'eqx-s6-first-dark' }
  ] });

  /* ── B4 · Mon 3/21/2011 · Vernal Equinox Day ── */
  E.push({ id: 'eqx-s6-equinox-day', date: '3/21/2011', slot: 'early', flag: GATE, consumes: true, title: 'the day the door is for',
    place: 'Iwatodai · Temple Cemetery', time: 'Morning',
    cast: { solar: 'Solar', mitsuru: 'Mitsuru', akihiko: 'Akihiko', ken: 'Ken', yukari: 'Yukari', elizabeth: 'Elizabeth', hata: 'Mr. Hata', nozomi: 'Nozomi', florist: 'Flower Seller' },
    scene: [
    { place: 'Iwatodai Dorm · Lounge', time: 'Early Morning', bg: 'eqx-iwatodaidorm-livingroom', music: 'dorm' },
    N("The noon had come back at twenty to nine the night before and it was noon still, at seven in the morning, on the lounge carpet. But the house had slept through fifty-eight minutes of real dark with the curtains open, and it had come down to breakfast different. Not everyone. Enough that she noticed, going through, the way you notice that a clock in a room has started again."),
    { ifFlag: 'eqx-s6-awake-lounge', then: [], else: [
      { n: "Junpei was at the low table with the frog book open and a page out of it balled in his fist. He'd found it two weeks ago reading *made it*, he said, in a hand that wasn't his, and he'd thought that was nice. He'd slept an hour in the dark and woken up and it wasn't nice. He was writing the line in again himself, with his tongue between his teeth. It was coming out worse. Yukari sat on the arm of the sofa and watched him do it and didn't make a single joke.", sfx: 'page' },
      { flag: 'eqx-s6-awake-lounge' }
    ] },
    { ifFlag: 'eqx-s6-awake-kitchen', then: [], else: [
      N("In the kitchen Ken had pushed the rice porridge away. He'd eaten it for two weeks, soft, with a spoon, like a much smaller boy. He looked at the bowl this morning as if somebody had set it in front of him as a joke, and asked, politely, if there was any of the toast that had caught."),
      { flag: 'eqx-s6-awake-kitchen' }
    ] },
    { ifFlag: 'eqx-s6-awake-girls', then: [], else: [
      { n: "From the second-floor bathroom came the sound of a tap running and running, and Hanni's voice over it, steady, saying *there it is, there it is.* When Solar passed the door Hyein was sitting on the edge of the bath with her sleeve shoved up and her arm under the cold water. It had been white to the elbow since the seventh. It was pink to the fingers now, and goose-fleshed, and she had her mouth open, hoarse again, laughing.", sfx: 'drip' },
      { flag: 'eqx-s6-awake-girls' }
    ] },
    { ifFlag: 'eqx-s6-awake-roof', then: [], else: [
      { ifFlag: 'dead.aigis', then: [
        N("Fuuka had gone up to the roof for the dark with the headphones round her neck, not on, and stood through all fifty-eight minutes listening to a town with nothing but her ears. She'd come down and put the headphones on the hook by the door, where the umbrellas went.")
      ], else: [
        N("Aigis had stood on the roof for the whole fifty-eight minutes with her palms turned up to the dark. She'd come down with her hands cold. She was showing them to everybody at breakfast, one person at a time, the way a child shows a lost tooth.")
      ] },
      { flag: 'eqx-s6-awake-roof' }
    ] },
    { ifFlag: 'eqx-s6-awake-guesthouse', then: [], else: [
      { phone: [{ from: 'Minji', t: "[photo: the guesthouse lobby. a row of bags by the door, zipped]" }, { from: 'Minji', t: "everybody's were back under the beds. unpacked. folded. we pulled them all out again after the dark" }, { from: 'Minji', t: "mark carried cherry's down. nobody said anything. just so you know" }] },
      { flag: 'eqx-s6-awake-guesthouse' }
    ] },
    N("It was Vernal Equinox Day. A public holiday; the day you went to your family's stones with a bucket and a brush. Mitsuru had it on the board in ruled capitals with the minute beside it. *EQUINOX 08:21.* She'd underlined it twice, which wasn't like her, and then stood back from it as if it were a train time and she hadn't decided whether to be on the platform."),
    T('mitsuru', 'neutral', "The cemetery first. I'd like to see what a town does with this holiday when the people it's for are standing about. We'll be in the courtyard by eight."),
    { place: 'Iwatodai · Temple Cemetery', time: 'Morning', bg: 'eqx-temple-cemetery-spring', music: 'eerie', soft: true }, // art: eqx-temple-cemetery-spring (Act VI art, wired Dec 18)
    // BG: eqx-temple-cemetery-spring — the hillside cemetery behind the Iwatodai temple in flat white noon light, plum and early cherry out together, families with buckets and ladles in the rows, incense smoke going straight up; here and there a figure standing beside a stone that nobody is praying to, because they're talking to it.
    N("The stall at the temple gate was doing the best trade of its life. Chrysanthemums, white and yellow, in buckets; bundles of anise branches tied with straw; incense in paper bands. Two women ran it, sisters, broad and gray-haired and alike. One was wrapping. The other stood at the front with a bunch of white chrysanthemums held out at the height of a customer's hands."),
    N("She was white. Solar saw it from the road and her feet slowed by themselves. It wasn't pallor. It was white, the white of an unglazed bowl, face and throat and the hand round the stems, even and matte and without a pore in it. She was smiling. She was warm, too; standing in front of her was like standing in front of a kettle."),
    T('florist', 'neutral', "She stood all through the dark. I said, Fumi, sit down, it's night, look, it's night, and she didn't hear me. She had that bunch out for a customer and the customer went to his window to see the stars. When the light came back she was like this."),
    T('florist', 'happy', "She's not cold. Feel her. She's not in any pain, you can see she isn't."),
    { n: "An old man in a funeral suit had come up with his coins ready. He bowed to the white woman as you would to anyone. He took hold of the bunch she was holding out, and drew it toward him.", sfx: 'coins' },
    N("{_Two of her fingers came with it._}"),
    { n: "They went with a sound like a teacup put down too hard. They lay in the chrysanthemum stems, curled, perfect, with the nails on them; and out of the two stumps on her hand, and out of the two broken ends, ran salt. It was fine and dry and very white, and it poured in a thin steady hiss onto the lip of the bucket and into the water, as if out of a torn bag. There was no blood anywhere. She went on smiling. The salt ran until the hand was empty to the wrist, and then you could see into it, through the two holes, and it was hollow, like the inside of a doll.", sfx: 'clink' },
    N("Yukari made a noise and turned her whole body away. Akihiko didn't. He stood looking at the hand, exactly as he'd looked at the gym door nine days ago, with his own hands shut at his sides."),
    T('florist', 'happy', "Oh, {%you don't have to pay for those.%} Take them. Please."),
    N("The sister said it to the old man. Her voice had dropped a half tone under itself on the way out, and Mitsuru's head came round at the sound. Then the woman got down on her knees on the wet stone, in her apron, with a sheet of the paper she wrapped the flowers in, and began to sweep the salt off the pavement into it with the side of her hand. She was careful. She got the grains out of the cracks. She folded the paper over twice and tucked it into her apron pocket, and patted it."),
    T('florist', 'neutral', "She'll want it kept together."),
    N("Nobody in the line behind the old man had stopped talking."),
    T('mitsuru', 'serious', "That's two. Akihiko found the other on his run. Tell her."),
    { s: 'akihiko', f: 'serious', t: "Port Island Station, the east gate. A guy in a suit. He's got his pass on the reader. The gate opened for him at about ten to eight last night, right when it went dark, and he never went through. It opened and shut on him all night. This morning he's the same as her.", sfx: 'beep' },
    T('akihiko', 'neutral', "The station staff have put a cone next to him. An orange one. People are going round. I asked the man at the window what they're going to do, and he said they've been told not to touch anybody. He seemed fine about it."),
    T('mitsuru', 'serious', "The dark was a change. I think that's all it is. Everyone who's been given something has been getting worse at changes for two weeks, at putting one moment down and taking up the next, and last night the whole town was handed a very large one at once. Most got across it. Two were too far gone to try."),
    T('mitsuru', 'neutral', "Which means every night he gives us will find the ones who can't. I'd rather know that than not. I'll put it on the board."),
    { n: "She wrote it in the notebook then and there, standing, with the pen quite steady. Solar thought afterward that it was the last time she'd watched Mitsuru write something down as though it were going to be needed.", sfx: 'scratch' },
    { place: 'Iwatodai · Temple Cemetery', time: 'Morning', bg: 'eqx-temple-cemetery-spring', music: 'mystery', soft: true }, // art: eqx-temple-cemetery-spring (Act VI art, wired Dec 18)
    N("Inside the gate it was a holiday. The plum was out and the first cherry with it, a month early, both at once, like guests who'd got the date wrong. Families went up the rows with buckets. Smoke stood over the stones in straight gray threads. And the dead were there, as she had known they would be, each one standing beside his own stone with the mild, gratified look of a man at his retirement party."),
    N("Mr. Hata had walked up from the ward in his pale blue pajamas with his frame. A daughter and two grandchildren were washing a new gray stone with his name on it. He was holding the ladle for them. Every time the daughter turned for it he put it into her hand, and she poured, and gave it back, and bowed to the stone, and he bowed with her."),
    T('hata', 'happy', "They've spelled it right! Look at that. It's a good stone. I'd never have paid for it, but it's a good stone."),
    N("Three rows up, Nozomi stood with his hands folded over his belly, in front of a stone no taller than his knee. His mother had laid four burgers on the step of it, wrapped, in a square. She was a small woman in a black cardigan. She was telling the stone about his cousin's entrance exams. He was nodding along."),
    T('nozomi', 'happy', "She brought the double. She remembered the double. Mom, tell it about the sauce."),
    N("By the wall a very old woman with a Kochi train ticket pinned to her coat was straightening a young man's tie. He was a round-faced young man in a dark suit, and he'd bent at the knees for her so she could reach. His earpiece had slipped. She pushed it back in for him with one finger, and tutted, and he let her."),
    T('yukari', 'sad', "Nobody here is sad. Look at them. It's a cemetery on grave-visiting day and there isn't one person crying. I keep thinking that's good. And then I think, no, wait."),
    T('yukari', 'neutral', "His mom's telling a rock about entrance exams and he's standing right there. She could turn round. She could just turn round and tell him."),
    T('mitsuru', 'neutral', "She won't. She was given a son who stands still and listens. If she turned round she'd have one who could answer."),
    N("Ken had gone ahead of them. He knew the way. He went up through the new rows without looking at any of it, into the older part under the cedars, where the stones were green at the foot and nobody had put up any smoke."),
    N("It was a plain stone. One name. He'd brought his own bucket from the dorm, the blue one from under the sink, and a brush, and he'd already wet the top. There was nobody beside it. There was the stone, and moss, and a jam jar with last month's flowers gone to straw. It was the only grave on that whole hillside with no one standing next to it looking pleased."),
    T('ken', 'neutral', "I checked. On the seventh. First thing, before anybody was up. I ran here in my pajamas."),
    T('ken', 'neutral', "She's not here. I worked it out. It's only this year's. It only gave back the ones the town was still asking for, and nobody's asking for her but me."),
    { n: "He scrubbed the stone. He did it properly, top to foot, in straight strokes, like a boy who'd been doing it alone for a while. Akihiko had stopped ten steps back, where the path turned. He stood there with his arms folded and his face toward the bay.", sfx: 'scratch' },
    T('ken', 'serious', "{_And I didn't._} I want that written down somewhere. I stood right here on the seventh, and everyone else in town had theirs back, and I didn't ask. I thought about it really hard. I had my mouth open."),
    T('ken', 'sad', "It gave me something anyway. It made it so soft food tasted good. Like when I was six. I didn't ask for that either. I'd rather have the toast."),
    C(O("(Pick up the ladle. Pour for him.)", [
        { n: "She took the ladle out of the blue bucket and poured, slowly, along the top of the stone, and the water ran down over the one name and darkened it. He watched it go. Then he put both palms together and shut his eyes. She did the same, beside him, a step back, where a second would stand.", sfx: 'drip' },
        N("When he opened them he looked at the stone a while longer. It was only a stone. He seemed to be making sure."),
        T('ken', 'neutral', "...Okay. Thank you. She'd have liked you. She liked people who didn't talk during things.")
      ]),
      O("You didn't ask. I'll remember it.", [
        T('ken', 'neutral', "Okay. Good. That's one person."),
        { n: "He poured the last of the bucket along the top of the stone, and the water ran down over the one name and darkened it. He put his palms together. She stood behind him and counted, without meaning to, the stones on that hillside with someone standing next to them, and stopped at ten.", sfx: 'drip' },
        T('ken', 'neutral', "Hers is the only one that's still just a grave. I didn't think I'd be glad about that. I'm really glad.")
      ])),
    { place: 'Gekkoukan High · Courtyard', time: 'Morning', bg: 'eqx-s6-courtyard-rope', music: 'mystery', soft: true }, // art: eqx-s6-courtyard-rope (Act VI art, wired Dec 18)
    N("They were in the courtyard by eight, as she'd said. Mr. Ueda lifted his cup to them from the hut at the gate. The persimmon was in full summer leaf, and under it Elizabeth sat on her folding chair in the borrowed gray cardigan, very straight, with the book shut on her knee and a man's wristwatch laid face-up on top of it."),
    T('elizabeth', 'neutral', "You're in good time. I've been ready since six. I wasn't sure what one wears."),
    N("The rope stood up out of the well into the seam. Koromaru had slept in the dorm for the first time in two weeks and had walked up with Ken, and lay now in the shade with his chin on Ken's shoe. It was white, and still. Somewhere down the hill a temple bell was going, slowly, for the holiday."),
    T('elizabeth', 'neutral', "Eight nineteen. I should explain what I'm hoping for, so that you can be disappointed along with me. Twice a year the day and the night come out the same length. It's the oldest appointment there is. Every door I was ever taught about is hung on it."),
    T('elizabeth', 'neutral', "I had thought that even a door which declined to open or shut might feel that go through. As one feels a lift pass one's floor."),
    N("Mitsuru had her own watch out. Akihiko stood with his hands loose. Yukari had both of hers round the strap of her bag. Solar watched the seam. It ran a little way to either side of the rope, thin and bright, like the join in a paper lantern, as it had every day since the ninth."),
    T('elizabeth', 'serious', "Eight twenty. And thirty seconds."),
    T('elizabeth', 'serious', "{_Now._}"),
    { n: "Nothing happened. The bell down the hill struck and went on. A leaf turned on the persimmon and turned back. The seam was a seam. The sun was exactly where it had been at breakfast and at the cemetery gate and at ten past three on Sunday morning, straight up, sixty-one degrees over the bridge.", sfx: 'bell' },
    N("Elizabeth looked at the watch until the second hand had gone all the way round again. Then she picked it up off the book and wound it, three turns, and held it to her ear."),
    T('elizabeth', 'sad', "It's the day the door is for, {.and it doesn't know.}."),
    T('elizabeth', 'neutral', "I had rather counted on today. I see now that was a want, and I've been so careful about those. No matter. There's another in the autumn. They do come round."),
    { n: "She set the watch back on the book, face up. Mitsuru wrote *08:21. NOTHING.* on the page under the two names from the gate, and capped her pen. On the way out of the courtyard Yukari slowed down beside Solar, and didn't look at her.", sfx: 'scratch' },
    T('yukari', 'neutral', "He did an hour last night. Your guy. The actual sky couldn't do one minute this morning on its own birthday, and he did an hour in his socks. I'm just saying."),
    { flag: 'eqx-s6-equinox-day' }
  ] });

  /* ── B5 · Tue 3/22/2011 · the blank list ── */
  E.push({ id: 'eqx-s6-mitsuru-desk', date: '3/22/2011', slot: 'late', flag: GATE, consumes: false, title: 'the list',
    place: 'Iwatodai Dorm · Command Room', time: "The Moon's Hour",
    cast: { solar: 'Solar', mitsuru: 'Mitsuru', akihiko: 'Akihiko' },
    scene: [
    { place: 'Iwatodai Dorm · Command Room', time: "The Moon's Hour", bg: 'eqx-iwatodaidorm-commandroom', music: 'eerie' },
    N("The third night came at eighteen minutes to eight and he held it an hour and three-quarters. She knew to the minute, because it was on the board; somebody had ruled a new column down the right-hand side, *DARK*, and filled in three lines of it. *0:58. 1:20. 1:45.* It wasn't Mitsuru's hand. It was Akihiko's, square and too hard, the marker squeaking on every downstroke."),
    N("He was in the doorway of the command room when she came up. He hadn't gone in. He had a cup in each hand and they'd both stopped steaming."),
    T('akihiko', 'serious', "She hasn't turned the page."),
    T('akihiko', 'neutral', "I brought her tea at nine. She said thank you. It's on the desk, it's got a skin on it. I came back at ten and she was on the same page, and I thought, fine, she's reading. Then I stood here. She's blinked four times since I started counting."),
    N("Mitsuru sat at her desk at the far end, under the green lamp, with the window black behind her. Her back was as straight as a ruler. The black notebook was open in front of her and the pen was in her hand with its cap off, the nib a finger's width over the paper. She looked like a photograph of herself working."),
    T('akihiko', 'neutral', "You go. She gets formal with me when she's wrong about something."),
    N("Solar went in. The room smelled of marker and cold tea. On the board behind the desk the rule was still up, from the fifteenth, in Mitsuru's capitals: *TAKE NOTHING YOU DID NOT ASK FOR.* And under it, smaller: *THIS INCLUDES TEA.*"),
    N("It took Mitsuru a moment to look up. Her eyes came round slowly, like something heavy turning on a good bearing. Then they found Solar, and warmed, entirely."),
    T('mitsuru', 'happy', "Ah. You're up late. Sit down, I'm glad of the company. I was just going over the list."),
    T('solar', 'neutral', "Which list?"),
    T('mitsuru', 'neutral', "The year's. I keep one, you know. Every name, the date, the manner. I thought it was the least I owed. I've carried it in this book since last April and I've read it every night since December. I'd got so I could say it in my sleep. Akihiko tells me I have done."),
    { n: "She turned the notebook round on the blotter so that Solar could read it, with two fingers, as she'd have turned a contract.", sfx: 'page' },
    N("The page was ruled. It had a heading in her hand, in the blue-black ink she'd used all year: *APRIL 2010 —*. Under the heading there was nothing. Line after line of nothing, to the foot. But the lamp was low and the light came across the paper sideways, and Solar could see the dents. Ten lines of them. The furrows a pen makes when it bears down, the loop of a character, a long stroke where a date had been underlined. Everything was there except the ink."),
    T('mitsuru', 'happy', "{_It's blank._} Isn't that extraordinary? I must have ruled the page and never begun. A whole year. I sat down tonight to read it over, and I couldn't call to mind a single person I'd failed."),
    N("She smiled. Solar had seen her smile perhaps six times, and it had always cost her something. This one hadn't. It was the smile of somebody who has put down a suitcase on a platform and understood that the train isn't coming and never was and they can just go home."),
    T('mitsuru', 'neutral', "I can't tell you what it's like. I keep waiting for it to come back, the weight of it, and it simply doesn't. I've been sitting here letting it not."),
    T('solar', 'neutral', "{!Hata Isamu.!}"),
    T('mitsuru', 'neutral', "...I'm sorry?"),
    T('solar', 'neutral', "April tenth. You said his name first, at the hall in December. You didn't look at the card."),
    T('mitsuru', 'happy', "Did I? I'm sure he's a very good man. You must introduce us."),
    { n: "The phone went in Solar's pocket. Twice, and again, and again, fast, like someone knocking.", sfx: 'beep' },
    { phone: [{ from: 'Chaewon', t: "the barman moved him" }, { from: 'Chaewon', t: "the monk. he wanted to wipe down the bar. he got him under the arms to shift him one stool along" }, { from: 'Chaewon', t: "he broke. solar he came apart at the belt. the top half's on the floor. it's all white inside, it's like the grit they put on the steps when it snows, it's everywhere" }, { from: 'Chaewon', t: "the glass didn't break. it's still on the bar. it's still full" }, { from: 'Chaewon', t: "his wife and the boy are gone from the corner table. the two teas are there. i counted him out. i didn't know what else you do" }, { from: 'Chaewon', t: "the barman keeps saying he only wanted to wipe under him. somebody has to tell us what we do with them. ask mitsuru-sunbae" }] },
    N("She read it standing. She read it again. Akihiko had come in from the door without her hearing; he read it over her shoulder, and she felt him go still against her arm, like a man taking a body shot he had seen coming."),
    T('akihiko', 'sad', "Mutatsu."),
    T('akihiko', 'serious', "Okay. I'll go. I know how it's done."),
    { n: "He said it flatly. He put both cups down on the corner of the desk, square, side by side.", sfx: 'clink' },
    T('akihiko', 'neutral', "I'll take my gym bag. Kanda-san's in his own, on my shelf. You use the sides of your hands, not a brush. A brush drags it into the floor. I watched it done at the gym door. I didn't think I'd need to know it twice."),
    T('akihiko', 'serious', "Mitsuru. There's one stilled in Club Escapade and the barman's just found out what happens when you lift them. By tomorrow the whole strip will know. Somebody's going to try to carry their mother to bed. What do we tell people?"),
    N("Mitsuru had listened to all of it with her head a little on one side. The pen hadn't moved from over the page."),
    T('mitsuru', 'neutral', "I don't see that anything needs deciding tonight. It's late. Akihiko, {%you don't have to go.%}"),
    N("It was her voice. Her vowels, her courtesy. It sat a half tone under where her voice lived. Solar had spent a year learning to hear when Mitsuru was tired and when she was afraid and when she was about to be kind, and all of that had happened at one pitch. This was a little lower than that."),
    N("Akihiko's face did nothing for a full second. Then he looked at the board. *TAKE NOTHING YOU DID NOT ASK FOR.* He looked at it for some time."),
    T('akihiko', 'sad', "She didn't ask. I'd swear to that. She'd never have asked."),
    T('akihiko', 'neutral', "It just stopped hurting, and she let it."),
    C(O("Decide it with us. Not for us. Come downstairs.", [
        T('mitsuru', 'neutral', "With."),
        N("She said the word over, slowly, as if it belonged to a language she'd had at school."),
        T('mitsuru', 'neutral', "That isn't the arrangement. I decide, and then I inform you, and you're cross with me, and it's my name on it. That has been the arrangement since I was fourteen."),
        T('solar', 'neutral', "It was a bad arrangement. I'm asking you to come and be wrong in a room with the rest of us."),
        N("Something went across Mitsuru's face, a long way under the pleasantness, like a fish turning in deep water. Her hand moved. It was the left one, the one without the pen. She put two fingers on the corner of the blank page, and turned it."),
        { n: "The next page was blank too. But she'd turned one. It was the first in an hour and a half.", sfx: 'page' },
        T('mitsuru', 'neutral', "...In the morning. Ask me again in the morning. I think I should like to be asked.")
      ], 'eqx-s6-mitsuru-with'),
      O("You should sleep. It's really dark out, for once.", [
        T('mitsuru', 'happy', "How thoughtful. Yes. I'll go up directly."),
        N("She didn't. She turned her eyes back to the page with the dents in it, and her face settled into the look of someone listening to music in another room. The pen stayed where it was, a finger's width off the paper.")
      ]),
      O("(Take the pen out of her hand.)", [
        N("She reached across the blotter and took it. It came. That was almost worse than the monk's glass; it slid out of Mitsuru's fingers with no resistance at all, and the fingers stayed as they were, curved round the shape of a pen, in the air."),
        T('mitsuru', 'neutral', "Oh. Thank you. I'd forgotten I was holding it."),
        N("She looked at her empty hand with mild interest. Then she held it out, palm up, patiently, as one holds a hand out for change; and after a while Solar couldn't stand it, and gave the pen back.")
      ])),
    { n: "Akihiko went. She heard him on the stairs, and the cupboard under them, and the front door. From the command room window she saw him cross the lit street below with his gym bag over his shoulder, fast, with his head down, and turn toward the mall.", sfx: 'door-close' },
    N("She stayed. She sat in the chair on the other side of the desk until the dark was over. At twenty-seven minutes past nine the window behind Mitsuru's head went gray and then pearl and then white, and the green lamp stopped mattering. Mitsuru didn't turn to look at it."),
    N("On the board, in the morning, there was a fourth line under the rule. Square letters, pressed too hard. *DO NOT LIFT THEM.*"),
    { flag: 'eqx-s6-mitsuru-seen' }
  ] });

  /* ── B7 · Wed 3/23/2011 · the garden ── */
  E.push({ id: 'eqx-s6-garden', date: '3/23/2011', slot: 'evening', flag: GATE, consumes: false, title: "everybody's flower",
    place: 'The Sky · The West Heaven Garden ↑41', time: 'The Still Hour',
    cast: { solar: 'Solar', akihiko: 'Akihiko', fuuka: 'Fuuka', kazuha: 'Kazuha', eunchae: 'Eunchae', haechan: 'Haechan' },
    scene: [
    // BG: eqx-sky-garden — a garden with no walls under a held white sky: long raised beds edged in well-stone running to the horizon, one flower to a stem, a paper luggage tag on red thread tied to each; here and there a bone-white figure kneeling or standing among the beds with a flower growing out of its open mouth.
    { place: 'The Sky · The West Heaven Garden ↑41', time: 'The Still Hour', bg: 'eqx-sky-garden', music: 'mystery' }, // art: eqx-sky-garden (Act VI art, wired Dec 18)
    { n: "Above the water the stair came up into earth. She smelled it before she saw it, real earth, turned and wet. After forty floors of stone and light it was like a hand on the back of the neck.", sfx: 'steps-grass' },
    N("It was a garden. It had no walls and no end. Raised beds ran away from the stairhead in rows, edged in the well's own stone, as far as the white went; and in the beds there were flowers, one to a stem, each stem standing by itself in a hand's width of soil. No two were alike. Each one had a tag on it, a paper luggage tag on a loop of red thread, with a name."),
    T('fuuka', 'happy', "There's one for everybody. I can hear them. Each one's like a breath. There are, oh, I can't count them, it's the whole town, it's further than the town. Please be careful where you put your feet."),
    T('eunchae', 'happy', "Unnie, they're alphabetical. No. They're not. They're by street."),
    N("They were. Kazuha walked the first bed with her hands behind her back, reading, as she'd have read labels in a botanical garden, and found the shrine: the old woman from the amulet stall, a squat orange thing like a marigold; the priest; a row of small tight buds that she said were the children who came for the summer festival. Eunchae found the concourse. She found the woman from the crepe stand and took its picture and showed it to the flower."),
    N("Akihiko had gone the other way. Solar found him four beds over, standing with his arms at his sides. In front of him ran a short row that didn't match the rest. Ten stems. Every flower on them was white. It wasn't the white of a lily or a daisy. It was paper-white, bone-white, with no green in the throat and no shadow between the petals. The tags were new."),
    N("He was looking at the ninth. It was broken. It had snapped a hand above the soil and lay over on its side with its head in the dirt, and it hadn't wilted. *KANDA.* The tag had a thumbprint on it in something that had dried pale."),
    T('akihiko', 'neutral', "That's him. That's the twelfth. That's me putting my hand on his shoulder to turn him toward a chair."),
    T('haechan', 'neutral', "You didn't know."),
    T('akihiko', 'serious', "I know I didn't know. That's not the same as it not being my hand."),
    N("He didn't touch it. He stepped over the row, and that was when they saw the man."),
    { music: 'badfeeling' },
    N("He was kneeling in the next bed, among the stems, with his hands on his thighs. A delivery uniform, green, with a company badge on the pocket. He was as white as the ten flowers, all of him, hair and lashes and the badge. His head was tipped back. His mouth was open as wide as a mouth goes."),
    N("{_A flower was growing out of it._}"),
    N("The stem was as thick as her thumb. It came up out of his throat between his teeth, pushing his tongue down flat, and opened a foot above his face into something broad and red and healthy, turned to the light. It had a tag. The thread was looped round the stem where it left his lips. Lower down, under his jaw, the skin of his neck was ridged, like a glove with fingers in it. His shirt had been forced open by something from inside. In the gap, between two ribs that had been pushed apart like the bars of a railing, a root as white as a tendon came out, and turned, and went down into the soil."),
    T('eunchae', 'sad', "He's got one in his eye. Unnie. There's a little one starting in his eye."),
    T('akihiko', 'serious', "It's choking him."),
    T('kazuha', 'serious', "Akihiko-san, wait—"),
    N("He'd already knelt. He got both hands round the stem under the flower. His hands closed. They'd been closing for two weeks, properly, all the way, for the first time since October, and he'd hated every minute of it. He set his feet, and pulled."),
    { n: "It came. That was the terrible part, how readily it came. Out of the open mouth, hand over hand, a foot of stem and then root: wet, white, forked, as long as an arm, with salt sliding off it in sheets. Something tore, low down, with the sound of a sheet being ripped for bandages. The white man's chest went in like the crust of a pie. The ribs let go one after another with a noise like cups breaking in a sack. His face split from the corner of the mouth to the ear and the whole jaw dropped into his lap and broke there, and what had been inside him ran out over his knees into the bed: salt, a bucket of it, and through it, like veins in a leaf, more root.", sfx: 'slice' },
    N("The root in Akihiko's hands didn't end. It went on down into the soil, taut, and four beds away a dozen flowers jerked on their stems all together, like puppets."),
    T('fuuka', 'surprised', "{^Stop!^} Akihiko-senpai, stop, whatever that is, stop pulling!"),
    T('fuuka', 'sad', "There's a woman on the shopping street. She's just gone down on her knees outside the pharmacy. She's coughing, there's, they're petals, she's bringing up petals. Oh. Oh, no, it's root, it's coming out of her mouth, her daughter's got hold of it. Please stop!"),
    N("He'd frozen. He knelt in the salt with the root across both palms, not breathing, like a man holding a live wire."),
    T('kazuha', 'serious', "Put it down. In the earth. Not in him. Here."),
    { n: "Kazuha was already on her knees beside him. She'd dug a trough with her fingers, fast, like somebody who'd done it before, and she took the root out of his hands herself and laid it in, and drew the soil over, and pressed. She went along it on her knees and pressed. She firmed the earth round each of the stems that had jerked, with the heels of both hands, gently, as you'd settle a child's blanket.", sfx: 'scratch' },
    T('fuuka', 'neutral', "...It's stopped. She's breathing. She's sitting on the curb. Her daughter's telling everyone it was the pollen."),
    T('kazuha', 'neutral', "They're all in the one bed. Do you see? Every root's through every other root. My grandmother's garden was like that, you couldn't lift one iris. You can't take anybody out of this. You'd have to take everybody."),
    N("Akihiko was looking at his hands. They were white to the wrist with salt. They were still shut. He opened them, one finger at a time, and it seemed to take him some effort."),
    T('akihiko', 'sad', "Six months I couldn't make a fist. I wanted them back so badly. First thing I do with them."),
    N("Nobody told him it wasn't his fault. He'd have known they were lying. Eunchae had picked the tag out of the wreck of the man's lap, where the thread had fallen, and wiped it on her skirt."),
    T('eunchae', 'neutral', "Morita Shun. It says Morita Shun."),
    T('akihiko', 'neutral', "Morita Shun."),
    N("He said it carefully, twice, the way Mitsuru would have. Then he took the red flower, which lay unbruised in the salt with a foot of stem on it, and laid it across what was left of the green uniform, and tied the tag back on. Haechan had taken his jacket off. He didn't say anything. He spread it over the man's knees and the broken jaw, and stood up in his shirt."),
    { place: 'The Sky · The West Heaven Garden ↑41', time: 'The Still Hour', bg: 'eqx-sky-garden', music: 'tender', soft: true }, // art: eqx-sky-garden (Act VI art, wired Dec 18)
    N("It was Eunchae who found the other thing. She'd gone on up the bed because she couldn't stand still by the jacket, and they heard her stop, and say *oh*, as she'd said it at Game Panic."),
    N("It stood by itself at the head of the row, in a square of soil with a stone edging of its own. One stem, as thick as a wrist, and green, a strong plain green. At the top it divided. Five heads stood in a ring, each a different flower, none of them a kind she could have named. In the middle of the ring was a sixth."),
    // CG: eqx-s6-garden — a single thick green stem in a small stone-edged bed, dividing at the top into a ring of five different flowers with a sixth in the middle, the middle one too bright to see the shape of; no tag; beside it, rooted a foot away, one dark, nearly black stalk with a closed bud, bent over the bright one like a hand shading a candle; at the four corners of the bed, four low plain green shoots.
    { cg: 'eqx-s6-garden' }, // art wired Dec 18
    N("She couldn't look straight at the sixth. None of them could. It was open, wide, turned straight up, and it was bright, like a window in a dark hall. If she looked to one side of it she could tell that it had petals. If she looked at it, it had none; it was only the place the light in that part of the garden was coming from."),
    T('kazuha', 'neutral', "There's no tag."),
    T('eunchae', 'happy', "It doesn't need one. Look. That's me. I'm the little one, on the left. That's Yunjin-unnie, it's the one with thorns. That's Sakura-unnie, it's got its mouth open."),
    { n: "She had the phone up already. The flash went. She looked at the screen and made the small resigned noise of someone who's been getting the same result for a year.", sfx: 'click' },
    T('eunchae', 'neutral', "You've blown the frame out again. Five flowers and a hole. You do it in every single picture, unnie, I don't know why I check."),
    C(O("(Hold your hand over the middle one.)", [
        N("She put her palm out above it, a hand's width off, as you would over a stove to see if it was on. It was warm. It turned. The whole head of it moved, a quarter inch, until it was facing the middle of her hand."),
        N("The five round it leaned in. They didn't lean toward her hand. They leaned toward the sixth, all together, a very little, like people at a table when the one at the head of it starts to speak.")
      ]),
      O("Take one of the five. Leave me out of it.", [
        T('eunchae', 'neutral', "I can't. I've tried. I tried at the festival and I tried at New Year's. It crops wrong. If you're not in it there's a gap in the middle the exact shape of you, and everybody's looking at the gap."),
        T('eunchae', 'happy', "It's fine. I like it. It's how I know which ones are ours.")
      ])),
    N("Haechan had crouched at the edge of the little bed, in his shirtsleeves, with his arms on his knees. He wasn't looking at the six. He was looking at something a foot to the side of them."),
    N("It grew out of its own patch of soil, apart. A single stalk, dark, nearly black, with a dull sheen on it like wet slate. No leaves to speak of. One bud at the top, shut tight. The whole length of it had grown over sideways, in a long curve, so that the bud hung above the bright flower, between it and the white overhead. The middle of the six stood in a small round shade. It was the only shade in the garden."),
    T('haechan', 'neutral', "That one's ugly."),
    T('kazuha', 'neutral', "It's leaning."),
    T('haechan', 'smirk', "It's not leaning. It's got great posture in one direction."),
    T('eunchae', 'neutral', "It's not in her shade. It's making the shade. Oppa, it's—"),
    T('haechan', 'neutral', "It's a weed with a work ethic. Don't put a tag on it. It'll get ideas."),
    N("He stood up, and dusted his hands. The disc at his shoulder had the same sheen as the stalk. He didn't remark on that either."),
    N("There were four more. She saw them last, because they were so plain: low green shoots, one at each corner of the bed, just where the stone edging turned, like the four pegs that hold down a cloth. They had no flowers. They weren't tagged. Eunchae's flash had caught all four and she scrolled past the picture. Kazuha stepped over the nearest on her way out of the bed, lifting her foot a little higher than she needed to, and didn't look down."),
    { cg: null },
    T('fuuka', 'neutral', "The woman's gone home. She walked. I'll keep listening to her tonight. And Akihiko-senpai, there are stairs behind the white row. They go up a long way. There's something at the top with scissors."),
    N("Akihiko went down the rope last. He stopped at the black water on the fortieth and knelt on the ring of stone and washed his hands in it. He washed them for a long time and thoroughly, between the fingers, the way a doctor does. When he stood, they were open."),
    { flag: 'eqx-s6-garden' }
  ] });

  /* ── B8 · Sat 3/26/2011 · OPERATION 3 · the Gardener ── */
  E.push({ id: 'eqx-s6-0326', date: '3/26/2011', slot: 'evening', flag: GATE, consumes: true, title: 'kept',
    place: 'The Sky · The West Heaven Garden ↑60', time: 'The Still Hour',
    cast: { solar: 'Solar', yunjin: 'Yunjin', chaewon: 'Chaewon', sakura: 'Sakura', kazuha: 'Kazuha', eunchae: 'Eunchae', haechan: 'Haechan', fuuka: 'Fuuka' },
    scene: [
    { place: 'Gekkoukan High · Courtyard', time: 'The Still Hour', bg: 'eqx-s6-courtyard-rope-night', music: 'tension' }, // art: eqx-s6-courtyard-rope-night (Act VI art, wired Dec 18)
    N("By Saturday the town had forty-one of them. Chaewon had the number. She'd walked it, twice, with the counter, and got forty-one both times, which she said was the first time all month a count of anything in Iwatodai had agreed with itself. Forty-one people standing where the dark had found them, white, warm, smiling, with chalk circles round their feet and their names written beside the circles in a dozen different hands."),
    N("That had been the instruction. *DO NOT LIFT THEM. SIT WITH THEM. SAY THEIR NAMES.* It was on a printed sheet now, on every lamp post from the station to the shrine."),
    T('chaewon', 'neutral', "Here?"),
    { n: "One. One. One. One. Two fingers. Solar. The click. Then her pencil, in the wide right-hand column, one stroke.", sfx: 'click' },
    T('chaewon', 'neutral', "Six, and beside. Sixty is the top of the garden. Fuuka says it's been cutting since Wednesday and it doesn't stop to sleep."),
    T('fuuka', 'sad', "I can hear the scissors. I'm sorry, shears. Every time they close, somebody in town doesn't finish something. The woman at the crepe stand was going to shut early today and take the train to her sister's. She had her apron off. She's just hung it back on the hook."),
    T('fuuka', 'sad', "A boy on the monorail was going to say something to the girl beside him. He's sat down again. There are so many. They're so small."),
    T('haechan', 'neutral', "So it's not killing anybody."),
    T('yunjin', 'serious', "No. {_It's keeping them._} That's worse. Up."),
    { place: 'The Sky · The West Heaven Garden ↑60', time: 'The Still Hour', bg: 'eqx-s6-garden-bed', music: 'badfeeling', soft: true }, // art: eqx-s6-garden-bed (Act VI art, wired Dec 18)
    N("The top of the garden was tidy. That was the first wrong thing. Below, on the forties, the beds had been crowded and various, a whole town's worth of stems leaning into each other. Up here every one stood straight, tied to a white cane with white thread, a hand apart, in rows you could have laid a ruler along."),
    N("None of them had a flower. Each stem ended, at the same height, in a clean slanting cut, sealed over with a bead of something white like candle wax. The tags were still on. *MAEDA, HARUKO. 3 WISTERIA LANE.* *OGAWA, T.* A thousand names, each on a neat green stick that was never going to do anything else."),
    { n: "The buds were on the ground. She was walking on them before she understood. They lay ankle-deep over all the paths, green and shut and hard, thousands, tens of thousands, like the floor of an orchard after hail. Each one was something somebody in Iwatodai had been about to do.", sfx: 'steps-grass' },
    T('kazuha', 'sad', "It's taking them before they open. A flower that never opens can't go over. My grandmother did it to the chrysanthemums, for the show. One bud a stem. She'd pinch the rest out with her nails and she'd say sorry to each one."),
    T('kazuha', 'serious', "She said sorry. Whoever did this didn't."),
    N("At the end of the longest row, something was bent over a bed."),
    N("It was tall. It wore a white sunbonnet, the deep kind with a frill that old women garden in, and a white apron to the ground, and inside the bonnet there was nothing that she could see. It had hands. They came out of the white sleeves bare, and they were an old woman's, entirely: the brown spots, the loose skin over the knuckles, the thick ridged nails, a plain ring gone thin with wear. They were the kindest-looking hands she had ever seen. In the right one, held as lightly as a pair of chopsticks, was a set of shears as long as her arm."),
    { n: "It lifted a stem with two fingers of its left hand, under the bud, the way you'd tip up a child's chin to look at a graze. It considered. Then the shears closed, with a small sweet sound like a kiss, and the bud dropped, and the hand smoothed white wax over the cut with its thumb and patted the cane, twice, *there,* and moved on to the next.", sfx: 'slice' },
    T('sakura', 'neutral', "...I don't have a call for that. Give me a second. I've got nothing. I'm on the record as having nothing."),
    T('eunchae', 'sad', "That's the crepe lady. That tag. It just did the crepe lady while we watched."),
    { n: "It had heard them. The bonnet turned. It turned a long way, farther than a neck goes, slowly, and the dark inside the frill went along the seven of them one by one like somebody reading a seed packet. It passed Kazuha. It passed Yunjin and the gravel-colored jacket. It passed Haechan without slowing at all, as if there were nothing on that bit of path to prune.", sfx: 'glitch' },
    N("{_It stopped on her._}"),
    N("She felt the look. It was mild, appraising, and very fond. It was a gardener's look at the best thing in the garden, the tallest, the one that had come on so well that it would have to be taken in hand before it spoiled. The left hand came up off the cane. It reached toward her, palm up, two fingers a little extended, to tip her chin."),
    T('kazuha', 'serious', "No."),
    { n: "The fan was open across the path before the word was done, and Kazuha was behind it, in first position, on a floor of green buds, with her back as straight as one of the canes.", sfx: 'slice' },
    T('kazuha', 'serious', "She isn't finished. None of us are. You don't get to decide which day we looked best."),
    T('yunjin', 'serious', "Places. Sol, middle. You open, the way you're going to, and don't you dare do it small to be polite. Haechan, left. Chae-ya, count the canes it gets to and tell me if the number goes up."),
    T('sakura', 'happy', "{^AND I'VE FOUND IT^}, it's a pruning metaphor and I refuse to do it, we're LIVE from the top of the garden—"),
    { n: "The shears opened. They were very clean. In the bright flat of each blade, as it came round, she saw her own face. It wasn't a reflection. It was a still, the best she had ever looked, held there.", sfx: 'knife' },
    { battle: { id: 'eqx-s6-0326', op: 'eqx-s6-0326', kind: 'operation', title: 'The Still Hour · The Gardener', desc: "A white bonnet with nothing in it, an old woman's hands, and shears as long as an arm, taking every bud in town before it opens. It thinks it's being kind.", forced: true } }, // NEEDS: BATTLE op eqx-s6-0326 (Lv 68; second form: the crown of the dead's white flowers)
    { place: 'The Sky · The West Heaven Garden ↑60', time: 'The Still Hour', bg: 'eqx-s6-garden-bed', music: 'tender', soft: true }, // art: eqx-s6-garden-bed (Act VI art, wired Dec 18)
    { n: "It folded up like washing. The apron went down first, emptying, and then the bonnet settled on top of it with the frill still crisp; and the two old hands lay for a moment on the white cloth, palms up, the plain ring catching the light, before they were only gloves, and then only the shape gloves had left.", sfx: 'cloth' },
    N("The shears stuck upright in the bed where they'd fallen, open, and rusted while she looked at them. A year of rust in the time it took to breathe out."),
    T('fuuka', 'happy', "Oh. The crepe stand. She's taking her apron off again. She's looking at the train times. Solar, the boy on the monorail's stood back up."),
    { n: "All down the rows, on every sealed stem, the bead of white wax had cracked. It was a small thing. A hair of green showed in each one. Kazuha knelt and looked at the nearest for a long time with her hands on her knees, not touching, and when she stood up her eyes were wet and she was almost smiling.", sfx: 'crack' },
    T('kazuha', 'neutral', "They'll come again. Lower down, and late. But they'll come. You can't kill a stem by taking the top."),
    N("The crown had come off when the bonnet fell. It had put it on at the end, when the fight turned: a wreath of white flowers, bone-white, paper-white, pulled up out of the short row on the forty-first with their roots still on and wound round the frill. It lay now in the green buds a little way off, and it had come apart."),
    N("Yunjin had gone to it. She was crouched over the scattered flowers with her forearms on her knees, the way she crouched at the seawall, and she hadn't touched one yet."),
    T('yunjin', 'neutral', "Ten."),
    T('chaewon', 'neutral', "Eleven."),
    T('yunjin', 'neutral', "Ten I can read."),
    N("She read them. The tags were still on their red threads. She read them in a low, rough voice, without any ceremony, like someone checking names against a door list at four in the morning."),
    T('yunjin', 'neutral', "Hata Isamu. Tanabe Koji. Suemitsu Nozomi. Ishida Tetsuo. Kubo Ryota. Sakai Minoru. Edogawa. That's all it says, just Edogawa, somebody's written *sensei* on it after in pencil. Kitamura Bunkichi. Ueda. Kanda."),
    N("The last one was the broken one. It had been snapped on the twelfth and it had gone into the crown in two pieces and come out in two pieces. Both of them were as white and as fresh as the rest."),
    N("The eleventh tag wasn't a luggage tag. It was a strip torn off a sheet of music paper, five ruled lines, with two words on it in pencil in a small upright hand that none of them could read. It wasn't any alphabet that Solar had. She knew whose it was anyway. So did Yunjin, who looked at it a moment longer than at the others."),
    T('yunjin', 'neutral', "Not this one. This one gets asked first."),
    N("She put it inside the gravel-colored jacket, against her chest, flower and all, and did up one button over it. Then she picked up the first of the ten. *HATA.* She held it by the stem between finger and thumb, loosely, as she held a cigarette she wasn't going to light."),
    N("{%It moved.%}"),
    N("It wasn't wind. There was none. The flower turned on its stem in her fingers, the whole head of it, like a compass needle when you set the compass down. It swung past Solar. It swung past the stairhead. It steadied, trembling a little, pointing at the floor."),
    T('yunjin', 'neutral', "...Huh. Yeah. Okay."),
    T('yunjin', 'neutral', "It's got a direction in it. Feel."),
    C(O("(Take it from her.)", [
        N("She took it. It weighed nothing. But there was a pull in it, steady, downward, like the pull of a fishing line with something small on the end. It didn't want the garden. It wanted down: down the stair, down the black water, down the rope, past the courtyard, and on down, to wherever the bottom was now. Her arm knew the way before she did."),
        N("In Yunjin's hand it had only pointed. In hers it tugged.")
      ]),
      O("Where's it pointing?", [
        T('yunjin', 'neutral', "Down. All the way. Past the courtyard. You know where. Where we carried them up from, the ones we could find."),
        N("She held it out and Solar put a finger to the stem. There was a pull in it. Steady, downward, like a fishing line with something small on the end.")
      ])),
    T('yunjin', 'neutral', "Bari's been at me since Monday. I thought it was the arm, I thought I'd slept on it. She walks people. That's the whole of what she's for. She's been standing behind me all week with her hand out and I didn't know what to put in it."),
    T('yunjin', 'serious', "They don't belong up here. And they don't belong in town, standing at windows. Somebody asked for them and they got brought, and nobody asked *them*. There's a field at the bottom of the well with their places still in it. I think they should get to go and lie down."),
    N("She held the flower up, at arm's length, into the white. It went slack. It hung on its stem like any cut flower."),
    T('yunjin', 'neutral', "See that? Nothing. It can't find the way in this. It's too bright, it's like trying to see a candle at noon."),
    N("She brought it down again, and across, into the small round shade the black disc threw from Haechan's shoulder. In the shade it lifted its head and turned and pointed, hard, at the ground."),
    T('haechan', 'neutral', "Oh, come on."),
    T('yunjin', 'neutral', "In the dark, then. Your dark. One a night; I can feel that too, it takes it out of the flower and it takes it out of me. I go in front, because I know the road. Sol carries, because it pulls for her and it only points for me."),
    T('yunjin', 'neutral', "And you walk behind and keep the lights off."),
    T('haechan', 'smirk', "So I'm the flashlight."),
    T('yunjin', 'neutral', "You're the opposite of a flashlight."),
    T('haechan', 'neutral', "I'm the guy you hire when the flashlight's the problem. Fine. A block back. I'm not walking with you two, you'll make it a whole thing."),
    { n: "Chaewon had opened the notebook to a clean page. She ruled it. She wrote the ten names down the left side in her small square hand, the eleventh as a blank line, and drew a box beside each.", sfx: 'scratch' },
    T('chaewon', 'neutral', "Ten boxes. I'm not counting them yet. I'll count them when they're where they're going."),
    N("Yunjin gathered the nine that were left, and the two halves of the tenth, and put them into Solar's hands. All together they made a pull she had to set her feet against, like a dog on a lead that has smelled the sea. They went down the rope like that, Solar with her arms full of white flowers that wouldn't wilt and every one of them straining toward the bottom of a well."),
    { flag: ['eqx-s6-gardener', 'eqx-s6-walks-open'] }
  ] });

  /* ── B9 · Sun 3/27/2011 · her desk ── branch, unmarked */
  E.push({ id: 'eqx-s6-mitsuru-0327', date: '3/27/2011', slot: 'early', flag: GATE, consumes: false, title: 'the date',
    place: 'Iwatodai Dorm · Command Room', time: 'Early Morning',
    cast: { solar: 'Solar', akihiko: 'Akihiko', mitsuru: 'Mitsuru', yukari: 'Yukari' },
    scene: (() => {
      const WOKE = [
        N("The command room door was open and the green lamp was on, uselessly, in a room full of white morning. She heard it before she got to the door. It was a small dry regular sound, and she stood on the landing a second with her hand on the rail, placing it."),
        { n: "A pen. A pen on paper, moving.", sfx: 'scratch' },
        // CG: eqx-s6-mitsuru-desk — the command room in flat white morning light with a green desk lamp still on: Mitsuru at her desk writing in a black notebook, very upright, two fingers of her writing hand bone-white round the pen; Akihiko asleep in a chair by the door; a cup of tea steaming at her elbow.
        { cg: 'eqx-s6-mitsuru-desk-woke' }, // art: S6D9 (wired Dec 18)
        N("Mitsuru was at the desk. She was in yesterday's blouse, with her hair coming down on one side, and she was writing. She didn't look up. The pen went along the line and stopped and went on. In the chair by the door Akihiko was asleep sitting up, with his arms folded and his chin on his chest and the stopwatch still in his hand."),
        T('mitsuru', 'neutral', "Don't wake him. He sat there from one until the light came back. I told him at one not to wait up, and I gather I said it in a voice he didn't care for."),
        N("It was her own voice. It was hoarse, and tired to the bone, and at exactly the pitch where it lived."),
        T('mitsuru', 'neutral', "It came back at about four. In the dark. I'd like to tell you I chose that. I think it would be more accurate to say I stopped refusing."),
        { ifFlag: 'eqx-s6-mitsuru-with', then: [
          T('mitsuru', 'neutral', "You asked me to come and be wrong in a room with the rest of you. I've thought of very little else since Tuesday, in so far as I was thinking. It's an appalling offer. Nobody has ever made it to me.")
        ], else: [
          T('mitsuru', 'neutral', "You came and sat in that chair this week. You'll say it was nothing. It wasn't. I've had nine months of your company on a café terrace, and it seems some part of me had learned to expect you'd come back.")
        ] },
        N("She turned the notebook on the blotter, with two fingers, as she'd turned it on Tuesday. *APRIL 2010 —*. The page under the heading was full."),
        N("The names were in her hand, in the blue-black ink. *Hata Isamu. Tanabe Koji. Suemitsu Nozomi.* She had written them into the dents. Every stroke lay in the furrow a pen had made for it months ago, so that the page looked like something that had been there all the time, under a sheet of tracing paper. Ten. And under the ten, with the ink still wet, more. *Kanda. Mutatsu. Sato Fumi, at the temple gate. A man at Port Island Station, east gate; name to be found. Morita Shun.*"),
        T('mitsuru', 'sad', "{_It hurts precisely as much as it did._} I had forgotten how much that was. I sat here for five days without it and I thought I was resting."),
        N("Her writing hand lay beside the page. The first two fingers were white, from the tip to the middle joint: matte, smooth, with no nail-moon in them. She saw Solar see it, and turned the hand over, and looked at it herself without any great interest."),
        T('mitsuru', 'neutral', "They don't bend. They may come back; they may not. I can hold a pen. I've decided that will do."),
        T('yukari', 'neutral', "Senpai. Tea."),
        { n: "Yukari had come in behind Solar with a cup in both hands. She stopped when she saw the pen moving, and her whole face went loose and young, and she put the cup down on the desk rather harder than she'd meant to.", sfx: 'clink' },
        T('mitsuru', 'neutral', "Thank you, Takeba. For the minutes: I asked for that. At five this morning, through the door. I want it recorded that I asked."),
        T('yukari', 'sad', "You asked. I've got it. I'm going to go and cry in the kitchen now, okay? Don't write that down."),
        { cg: null },
        N("When she'd gone Mitsuru got up, stiffly, with one hand on the desk, and went to the board. Akihiko's fourth line was there under her rule. *DO NOT LIFT THEM.* And under that the two Fuuka had added on Thursday in green, because she could hear what slowed it: *SIT WITH THEM. SAY THEIR NAMES.* Mitsuru read them over twice. She had walked past them every morning for three days. Then she uncapped the marker, holding it between her thumb and her third finger, and set the ruler under the last line."),
        N("*SUN 3/27/2011. SUN: 61°. DARK LAST NIGHT: 3:30.* The capitals were a little worse than they had been. Under them, smaller: *41 STANDING. THE LIST IS BEING KEPT.*"),
        T('mitsuru', 'serious', "There's to be a register. Every one of them, by name, with whoever sits with them. I'm not having anyone in this town go white with nobody to say who they were."),
        N("Behind them, in the chair, Akihiko had woken. He didn't say anything. He looked at the board, and at the back of her head, and at the pen in her two white fingers; and he put the stopwatch in his pocket, and breathed out for a long time."),
        { flag: 'eqx-s6-mitsuru-woke' }
      ];
      const DEAD = [
        N("The command room door was open and the green lamp was on, uselessly, in a room full of white morning. Akihiko was standing in the doorway with his back to her. He was in his running things. He had one hand on the frame, high up, and he was standing like a man standing in the surf."),
        T('akihiko', 'neutral', "She said goodnight to me. At one. I looked in and she said, {%*don't wait up, Akihiko, you don't have to.*%} And I went to bed. I heard the voice she said it in and I went to bed."),
        N("He moved his shoulder. She saw past it."),
        // CG: eqx-s6-mitsuru-desk-salt — the command room in flat white morning light with a green desk lamp still on: Mitsuru at her desk, very upright, bone-white to the ends of her hair and smiling a little, a pen in her hand a finger's width over a blank ruled page; nothing in the room has moved.
        { cg: 'eqx-s6-mitsuru-desk-dead' }, // art: S6D10 (wired Dec 18)
        N("Mitsuru was at the desk. Her back was as straight as a ruler. The notebook was open under the lamp, and the pen was in her hand with the cap off, a finger's width over the page. She was smiling a little, like somebody listening to music in another room."),
        N("{!She was white.!} Her face, her throat, the hand. The blouse had been white already and now there was no telling where it stopped. Her hair had gone last. It was white to the ends, every strand, and it still fell over her eye the way she had trained it to fall."),
        N("Solar's knees did something. She found she had hold of the door frame under Akihiko's hand. The room was warm. It was as warm as a kitchen. That was her, at the desk, giving it off."),
        T('akihiko', 'serious', "I know what the board says. I wrote it."),
        T('akihiko', 'serious', "I'm not leaving her at a desk."),
        N("He went in. He went round the desk. He stood a second beside the chair, looking down at the top of her head, and then he bent, and got one arm behind her shoulders and the other under her knees, as carefully as she had ever seen him do anything, and lifted."),
        N("She came up like nothing. That was what broke his face: not that she broke, but that she didn't weigh. He had braced for a grown woman and he staggered back a step with her against his chest, because what he had in his arms weighed what a blouse and a skirt weigh, and a pen."),
        { n: "Then the salt came. It ran out of both her cuffs at once. It made a soft, steady, hissing sound, like rice being poured, and it fell in two thin streams from the hanging hands onto the open notebook. It filled the dents. For a moment, before it covered them, Solar could read the page: ten lines of writing, in salt, in Mitsuru's hand. Then it was a white heap with a pen-cap in it, and it was spilling off the blotter onto the floor.", sfx: 'fall' },
        N("A line ran up the side of her neck. It went slowly, branching, the way ice goes. Akihiko stood absolutely still with her and let it finish. He didn't shift his grip. When it had stopped he walked, a step at a time, to the long sofa under the board, and knelt, and put her down."),
        N("The pen was still in her hand. He tried, once, with two fingers, to take it. Then he left it."),
        T('yukari', 'neutral', "Senpai, I brought—"),
        N("Yukari was in the door with a cup of tea in both hands. She looked at the desk first, and the empty chair, and the heap on the notebook. Then at the sofa."),
        { n: "She didn't scream. She said *oh*, quite low, as if she had been told something. The cup went over. She slid down the door frame until she was sitting on the landing carpet with her knees up and tea soaking into her sock, and she stayed there, with her mouth open, looking at the white hair.", sfx: 'clink' },
        T('yukari', 'sad', "She made the rule. She wrote the rule. It's on the board, it's right there, she underlined it."),
        T('akihiko', 'sad', "She didn't take anything. It took something off her. She'd carried it every night for a year, and one night she sat down and it wasn't there."),
        T('akihiko', 'sad', "I'd have let it. If I'm honest. If somebody had lifted Shinji off me in October, even for a week. I'd have sat right there."),
        { n: "He'd got her coat from the back of the chair, the long one with the fur at the collar. He laid it over her to the chin. He did it slowly, and tucked it, and it lay very flat.", sfx: 'cloth' },
        C(O("(Write her name on the list.)", [
            N("Solar went to the desk. She cleared the salt off the page with the side of her hand, as he'd said you should, gently, into a pile on the blotter. The dents were there underneath. Ten lines of them. She took the spare pen from the tray."),
            { n: "She wrote on the eleventh line, where there was no furrow to follow. *Kirijo Mitsuru. 3/27/2011. At her desk.* Her handwriting was nothing like Mitsuru's. It was the only ink on the page.", sfx: 'scratch' }
          ], 'eqx-s6-b-list-kept'),
          O("(Turn the lamp off.)", [
            { n: "Solar went to the desk. She reached under the green shade and found the little chain, and pulled it. It made no difference to the room at all. It was white before and white after. She stood with the chain in her fingers until it stopped swinging.", sfx: 'switch' }
          ])),
        { cg: null },
        N("It was a long morning. People came up the stairs one at a time and stood on the landing and went down again. Ken brought the blue bucket and didn't know what it was for, and held it. Koromaru came up and lay down across the command room door with his chin on the sill, as he had lain across the foot of the rope, and looked at nobody."),
        N("Her chair stayed where it was, pushed back from the desk at the angle Akihiko had left it. Nobody straightened it. Nobody ever did. For the rest of that spring people went round it."),
        { n: "At noon by the clocks, Akihiko went to the board. The marker was on the ledge where she kept it. He stood in front of two weeks of ruled lines in her capitals, and the few since that weren't hers. He set the ruler under the last of them, as he had watched her do it for three years, and it slipped, and he set it again.", sfx: 'scratch' },
        N("*SUN 3/27/2011.* The letters were square and pressed too hard. He stopped after the date, for long enough that Solar thought that would be all. Then he went on. *SUN: 61°. DARK LAST NIGHT: 3:30. 42 STANDING.* And under it, smaller: *K.M. — AT HER POST.*"),
        T('akihiko', 'neutral', "Somebody has to write the date. She'd be furious if there was a gap."),
        { flag: 'dead.mitsuru' }
      ];
      return [
        { place: 'Iwatodai Dorm · Second Floor', time: 'Early Morning', bg: 'eqx-iwatodaidorm-hallway', music: 'eerie' },
        N("She woke at six on Sunday with a white flower pulling at the inside of her wrist. There were nine of them now, and two halves, in the tooth glass on her desk, and they'd all turned in the night to face the floor."),
        N("The house was quiet. Last night's dark had run three hours and a half; people had slept in it greedily and were sleeping on into the white. She went down in her socks to put the kettle on. On the second-floor landing she saw that the command room light was on."),
        { ifFlag: 'eqx-s6-mitsuru-visit', then: [
          { ifRank: { mitsuru: 9 }, then: WOKE, else: [
            { ifFlag: 'eqx-s6-mitsuru-with', then: WOKE, else: DEAD }
          ] }
        ], else: DEAD }
      ];
    })()
  });

  /* ── B10 · Mon 3/28/2011 · the Answering Hall ── */
  E.push({ id: 'eqx-s6-hall', date: '3/28/2011', slot: 'evening', flag: GATE, consumes: false, title: 'on file',
    place: 'The Sky · The Answering Hall ↑61', time: 'The Still Hour',
    cast: { solar: 'Solar', sakura: 'Sakura', chaewon: 'Chaewon', junpei: 'Junpei', yukari: 'Yukari', haechan: 'Haechan' },
    scene: [
    // BG: eqx-sky-hall — a court of pale green stone with no ceiling: galleries of identical doors rising out of sight, walls of small brass-handled drawers, sheets of stamped paper drifting down like slow snow; far overhead a great spindle of sky, stopped.
    { place: 'The Sky · The Answering Hall ↑61', time: 'The Still Hour', bg: 'eqx-sky-hall', music: 'mystery' }, // art: eqx-sky-hall (Act VI art, wired Dec 18)
    N("Past the garden the earth stopped and the stone began again, and it was green. A pale, cold, soapy green, polished, with a grain in it like the grain of a river. The stair came up into a court as wide as the school's field. It had no ceiling. Far up, where one should have been, a thing like a great spindle hung in the white with the sky wound on it, and it wasn't turning."),
    { n: "It was snowing paper. Single sheets, coming down slowly out of the height, turning over. They lay on the green floor in a drift to the ankle, and every one had a red square on it.", sfx: 'page' },
    N("Junpei caught one out of the air. He read it, and read it again, with his cap pushed back."),
    T('junpei', 'neutral', "*That the 7:42 come.* And a stamp. GRANTED. Dude. Somebody prayed for a bus."),
    T('yukari', 'neutral', "Everybody prays for the bus."),
    T('junpei', 'neutral', "Yeah, but it's on *file*. There's a guy's name on it. Ogawa T. got his bus and they kept the paperwork."),
    N("The walls were doors. Galleries of them, tier on tier, plain green doors with brass numbers, going up out of sight. Between the doors, from the floor to as high as she could see, were drawers: small, brass-handled, like the drawers in an old pharmacy, each with a card in a slot."),
    N("Some of the doors stood ajar. They passed one and Sakura slowed, and then all of them did. Inside was a kitchen. A whole kitchen, with a calendar on the wall and a dish rack. A woman sat at the table with her hands round a cup, looking across at a man with a newspaper, and her face was soft with relief. He wasn't turning the page. On the card by the door: *That he stay in tonight.*"),
    T('sakura', 'neutral', "There's somebody in every one. I've looked in nine. A kid with a dog. A man asleep with the television on and a woman's coat on the hook. They're not prisoners. I keep wanting to say prisoners. They've each got the one thing, and they're sitting next to it."),
    N("Three doors on, there was a round table in an alcove, under a blue light. Two glasses of oolong tea stood on it, full, and a woman's handbag had been left on a chair. There was nobody at the table. The paper was coming down inside that room too, and it had started to cover the glasses."),
    T('chaewon', 'sad', "That's his. The monk's. I counted him out on Tuesday. I didn't know he had a room to count him out of."),
    { n: "She clicked the counter, once, standing in the door. Then she shut it. She was the only one of them who'd thought to.", sfx: 'click' },
    N("It was Yukari who found the dorm. The drawers were by street, like the garden, and she'd gone along the wall reading the cards under her breath until she stopped, and put her hand flat on the brass."),
    T('yukari', 'neutral', "Iwatodai, the hill road. That's us. That's the whole house. We've each got a drawer."),
    T('junpei', 'neutral', "Okay, nobody open mine. I mean it. I prayed for some stuff in second year that's between me and the ceiling."),
    { n: "He opened it himself. Inside was one sheet of paper, cream, heavy. He read it with his lips moving.", sfx: 'handle' },
    T('junpei', 'sad', "*IORI JUNPEI. That the book come out right, just once.* GRANTED."),
    T('junpei', 'neutral', "I didn't even pray that. I thought it. In the bath. I had my head under."),
    T('yukari', 'neutral', "I don't think it cares where your head was."),
    T('junpei', 'neutral', "It wrote *made it* in my book, Yuka-tan. Under a name. In nicer handwriting than mine. And the thing is, it was right, she did make it. But I didn't call it. So what's the book for?"),
    { n: "He took the pencil from behind Chaewon's ear without asking. He wrote on the heavy cream paper, across the red stamp, in his terrible capitals: *DID IT MYSELF. WORSE.* He put it back and shut the drawer with his hip.", sfx: 'scratch' },
    T('yukari', 'neutral', "*TAKEBA YUKARI. That there be no more assemblies.*"),
    N("She read hers out flat, holding it away from her, like a bill."),
    T('yukari', 'sad', "I said that into a paper towel. In the second-floor bathroom, in July, after they did the one for Suemitsu. I'd sat two rows behind his mom. I said, please, no more of these, I can't sit through another one."),
    T('yukari', 'neutral', "And look. No more assemblies. Nobody's dead. Nobody's anything."),
    T('sakura', 'happy', "*MIYAWAKI SAKURA. That somebody finish the sentence.* GRANTED, and may I say the production values are excellent, that's letterpress—"),
    N("She stopped. She stood with the sheet in her hand, with her mouth a little open, on the breath where the rest of the line should have gone."),
    T('sakura', 'neutral', "It did, though. It's been finishing them for nine days. I start one and the end's just there, like somebody's holding a door. It's better at it than I am. It never reaches."),
    T('sakura', 'neutral', "I'm putting this back. I don't want it. I want to not know how they end."),
    T('chaewon', 'neutral', "*KIM CHAEWON. That the count come out.*"),
    T('chaewon', 'neutral', "It comes out. It's come out every night since the fourteenth. I check it anyway. If I stop checking, then it's only somebody telling me six."),
    N("There was a seventh drawer on that row with no single name on the card. Six names, small, in a column, in a hand that wasn't any of theirs. Sakura pulled it. It was thick: a folder, tied with string. On the first sheet, one line. *That we stay together.* The stamp had come down on it squarely. GRANTED."),
    N("Under the stamp there was nothing. There was no second stamp. They went through every sheet in the folder looking for the fourteenth of March, for a stage in the sky and six girls saying two words one after another, and it wasn't there. The file ended where the answer had been given."),
    T('sakura', 'neutral', "It doesn't own one. Look. There's no stamp for what we did. It's got GRANTED, and it's got a drawer. That's the whole office."),
    { n: "Chaewon took her pencil back from Junpei. She wrote under the red square, small and square: *6. ON PURPOSE.* She dated it. She initialed it, and held the pencil out, and one by one the other four that were there did the same, and then Solar.", sfx: 'scratch' },
    { ifFlag: 'dead.mitsuru', then: [
      N("Yukari had her hand on one more drawer. She'd had it there since she found the row. She opened it a finger's width, and read the card inside without taking it out. *KIRIJO MITSURU. That the list be shorter.*"),
      { n: "She shut it. She kept her palm against the brass. Junpei took his cap off, and held it, and nobody in the green hall said anything for as long as it took a sheet of paper to fall from the height to the floor.", sfx: 'click' }
    ], else: [
      N("Yukari took one more out and didn't read it aloud. She folded it in four and put it in her skirt pocket."),
      T('yukari', 'neutral', "Mitsuru-senpai's. I'm taking it down to her. She'll want to see what it thought she wanted. She'll want to correct the wording.")
    ] },
    { music: 'eerie' },
    N("Solar's was at the end of the row."),
    { n: "Her name was on the card. She pulled the handle, and the drawer came out a long way, farther than the others, and it was heavy. There were three files in it. Three folders, tied each with its own string, lying side by side. Each one had her name on the tab. None of the three was in her writing. One was in small exact figures, like a ledger's. One had been pressed so hard that the pen had gone through the card. One was round and patient, and somebody had started to draw a flower beside it and stopped.", sfx: 'handle' },
    N("She untied the first. One sheet. One line. {!*That she come home.*!}"),
    N("She untied the second. *That she come home.* The third was the same, to the word."),
    N("{_GRANTED. GRANTED. GRANTED._}"),
    N("She went through the drawer to the metal. She felt along the back of it with her fingers, as you feel for a coin in a coat lining. There was no fourth file. There wasn't a sheet with anything on it that she had asked for. In all that hall, with its bus timetables and its husbands and its dogs, she was only there as what other people had wanted."),
    C(O("(Take the three files.)", [
        N("She took them. She put them inside her jacket, flat against her ribs, where they lay as light as three leaves. She didn't know yet what she meant to do with them. She only knew she didn't want them left in a drawer with her name on it.")
      ], 'eqx-s6-b-files-taken'),
      O("(Shut the drawer.)", [
        { n: "She pushed it home. It ran in on its runners, smoothly, a long way, and closed with a small exact click. The card with her name was at eye level. She looked at it until the letters stopped meaning anything.", sfx: 'click' }
      ])),
    T('yukari', 'neutral', "Solar. Where do your parents go at night?"),
    N("Yukari was standing beside her. She had read the line over Solar's arm. She said it carefully, the way you'd ask somebody about a lump."),
    T('yukari', 'neutral', "Because your mom said something to me on Thursday. One of your moms. At the fountain. She said, *she's so much easier, since she's been home.* And I thought she meant the dorm. I said, yeah, she's doing great."),
    T('yukari', 'sad', "{.I don't think she meant the dorm.}."),
    { n: "Down the row, a drawer rattled. Haechan had found his. The card was there, in the slot: his name, in the clerk's hand, quite correct. He'd pulled it right out of the wall and was holding it upside down over the floor and shaking it.", sfx: 'rattle' },
    T('haechan', 'neutral', "Nothing."),
    N("It was empty. It was clean bright metal to the corners. It was the only thing in that hall with no paper in it."),
    T('junpei', 'surprised', "Dude. Never? Not a test? Not a girl? You never once went *please, please, please* about anything?"),
    T('haechan', 'neutral', "I've asked for stuff. I asked Chenle for his charger this morning. I asked her for her fries about four hundred times."),
    T('junpei', 'neutral', "That's not praying."),
    T('haechan', 'smirk', "No. Praying's when you ask somebody you can't see. Everybody I ever wanted anything from, I could see."),
    N("He slid the drawer back into the wall. He looked very pleased with it. He glanced at Solar, once, at the place under her jacket or at the shut drawer with her name on it, and didn't ask."),
    T('sakura', 'happy', "And he's off the books. Ladies and gentlemen, the cleanest drawer in the building. He's never filed a thing."),
    { n: "From far up, among the galleries, came a sound. It was regular, and heavy, and soft, like a fist coming down on a cushion. It came again. It was the sound of something a long way above them going on with its work: sheet, stamp; sheet, stamp.", sfx: 'thud' },
    { flag: 'eqx-s6-hall' }
  ] });

  /* ── B11 · Tue 3/29/2011 · three doors ── */
  E.push({ id: 'eqx-s6-three-doors', date: '3/29/2011', slot: 'late', flag: GATE, consumes: false, title: 'goodnight',
    place: 'The Oka Boarding House', time: "The Moon's Hour",
    cast: { solar: 'Solar', haechan: 'Haechan' },
    scene: [
    { place: 'The Oka Boarding House · Gate', time: "The Moon's Hour", bg: 'eqx-oka-gate', music: 'eerie' },
    N("They went up at ten. She'd known that for three weeks without knowing she knew it. Every evening at ten, her mother would look at the clock in whatever room they were in, and say *well*, and her father would stand; and she'd thought, each time, that they were tired. All six of them. Every night since the seventh."),
    N("Tonight she stood across the lane from the boarding house in the real dark and watched the lamp in the front hall through the glass. Haechan was at the corner. He'd stopped there without being told, by the vending machine, where its light didn't quite reach him."),
    { n: "At ten the dining-room door opened. They came out in pairs. Each mother was carrying something: a cup with a saucer on top to keep it warm; a folded blanket; a plate of cut fruit under a cloth. They went up the stairs like that, two and two and two, slowly, not speaking, with the careful happy faces of people carrying something up to a sick child who is getting better.", sfx: 'door-open' },
    { n: "She crossed the lane. The gate was on the latch. Nobody had locked a door in Iwatodai since the seventh.", sfx: 'latch' },
    { place: 'The Oka Boarding House · Stairs', time: "The Moon's Hour", bg: 'eqx-oka-stairs-night', music: 'eerie', soft: true },
    N("The hall smelled of floor wax and of rice, and underneath, still, faintly, of flour. The apron hung on its hook by the kitchen door. She didn't look at it. She went up the stairs on the outside edge of each tread, where they didn't speak, as she had learned to in this house in the summer when there had been a reason."),
    N("She knew the upstairs landing. She'd stood on it in July with a tray. It was a short passage with a window at the end, and it had two doors: the linen cupboard, and the room where the long-stay boarders slept."),
    // BG: eqx-oka-three-doors — the upstairs landing of an old wooden boarding house at night: a short passage, a dark window at the end, and three identical sliding doors side by side where there should be two; under the first a line of blue-white light, under the second no light at all, under the third a line of yellow.
    { place: 'The Oka Boarding House · Upstairs', time: "The Moon's Hour", bg: 'eqx-oka-three-doors', music: 'badfeeling', soft: true }, // art: eqx-oka-three-doors (Act VI art, wired Dec 18)
    N("{_There were three doors._}"),
    N("They were side by side along the left wall, where the linen cupboard had been. Three plain doors, the same wood, the same brass pull, a hand's width apart. They were so alike that her eye kept trying to make them one door and its two reflections. The floorboards in front of them were worn pale, in three places, by three weeks of slippers."),
    N("There was a line of light under each. Under the first it was blue-white, and cold, like light off snow. Under the second there wasn't any; there was a line of deeper dark, and a smell of salt and wet rope came from it. Under the third it was yellow, like a porch lamp."),
    N("She could hear them through the wood. It was her mother, low; her father, lower. She couldn't make out words, only the tune of it. It was the tune of people saying to somebody what they'd said at that hour every night of her life, in three houses."),
    C(O("(Put your ear to the first door.)", [
        N("The wood was warm. It was warmer than a door. She laid her cheek against it and shut her eyes."),
        { n: "A cup was set down on a saucer. A blanket was shaken out and settled. Her mother said something with a question at the end of it. And then, very clear, quite close on the other side, at about the height of her own mouth, a voice answered.", sfx: 'clink' }
      ]),
      O("(Put your hand on the first handle.)", [
        N("The brass was warm. It was as warm as a hand. Her fingers closed round it and she felt it give, the first eighth of an inch that a handle gives before the latch, and she stopped there, with her arm locked to the shoulder."),
        { n: "A cup was set down on a saucer. Her mother said something with a question at the end of it. And then, very clear, through an inch of wood, at about the height of her own mouth, a voice answered.", sfx: 'clink' }
      ])),
    N("{%*Goodnight.*%}"),
    N("It was hers. It wasn't like hers. It wasn't a half tone off, the way the gifted went. It was her voice exactly, as she had never once heard it: the one other people heard. It was warm, and easy, and a little sleepy. It was the voice of a daughter who had nowhere else to be."),
    N("*Goodnight.* From the second door. The same word, at the same length, on the same breath."),
    N("*Goodnight.* From the third."),
    { n: "She took her hand away. She was across the landing with her back against the far wall and both palms flat on the plaster, and she didn't remember crossing. Her heart was going so hard that she could see the neck of her shirt move.", sfx: 'thud' },
    N("She didn't go in. She stood there and told herself that she was going to, and she looked at the three lines of light, and she thought about the faces they'd had on the stairs, and she did not go in."),
    { n: "The doors opened together. She had time to get into the corner by the window, behind the curtain's edge. They came out in their pairs with their hands empty, and pulled the doors shut behind them softly, with two hands, the way you shut the door on a sleeper. On the landing the three mothers found themselves face to face. They smiled at each other. They had done it every night for three weeks.", sfx: 'door-open' },
    N("*Gone straight off,* one of them whispered. *Mine too.* *Good as gold, lately. I don't know what's come over her.* *She ate everything.* *So did mine.*"),
    N("They were six feet from her. Not one of them heard what the other two had said. They went down the stairs, two and two and two, and her mother's back was as straight as a girl's, and her mother's hand was easy at her side."),
    { place: 'The Oka Boarding House · Gate', time: "The Moon's Hour", bg: 'eqx-oka-gate', music: 'night', soft: true },
    { n: "He was sitting on the curb by the vending machine when she came out. He had two cans. He held one up without turning round.", sfx: 'can' },
    T('haechan', 'neutral', "How many doors?"),
    T('solar', 'neutral', "Three."),
    T('haechan', 'neutral', "Yeah. I figured three."),
    N("She sat down. The can was hot. She held it in both hands and couldn't open it; her fingers wouldn't do the tab. He took it back, and opened it, and put it in her hands again, and didn't remark on it."),
    T('solar', 'sad', "They looked so happy. On the stairs. I've never seen her walk like that."),
    T('haechan', 'neutral', "Sure. That's how you know it's not you in there. No offense. You've never once made anybody that comfortable. You make people sit up."),
    T('haechan', 'neutral', "There's one of you. I've checked. It's sort of the only thing I check."),
    N("He drank. Over the roofs the black coin hung among the stars with its thin gold rim, where it had hung for nearly five hours. He looked at it as a man looks at a pot he has on."),
    T('haechan', 'neutral', "You going back in tomorrow?"),
    T('solar', 'neutral', "Yes."),
    T('haechan', 'smirk', "Then I'm on the landing. Outside the doors. I'm great at outside the doors. Ask anyone."),
    { flag: 'eqx-s6-doors-seen' }
  ] });

  /* ── B12 · Wed 3/30/2011 · three Solars ──
     Three rooms, authored once each and ordered by the imported ending: eqx-from-strangers → sea, step, snow;
     eqx-from-hoax → step, snow, sea; anything else → snow, sea, step. Each room takes its place in the order
     ('first' | 'mid' | 'last'): the last room always carries the hardest beat. No room shows anything from a book. */
  E.push({ id: 'eqx-s6-three-solars', date: '3/30/2011', slot: 'evening', flag: GATE, consumes: true, title: "I'm home",
    place: 'The Oka Boarding House · Upstairs', time: "The Moon's Hour",
    cast: { solar: 'Solar', haechan: 'Haechan', 'jaesang-runners': 'Jaesang', 'solji-runners': 'Solji', 'taesang-strangers': 'Taejoon', 'miyeon-strangers': 'Miseon', 'kim-dad': 'Mr. Kim', 'kim-mom': 'Mrs. Kim' },
    scene: (() => {
      // What every room ends on: her light coming home, and him in the doorway.
      const COVER = first => [
        N("It was her light. She knew it as she'd have known her own handwriting. It came out of the broken thing in a flood, noon-white, and crossed the room, and went into her chest like a breath she'd been holding since the fifth of March."),
        first
          ? N("And then the room was blazing, and it was her doing it, and she couldn't stop. She saw her parents' hands come up in front of their faces. Then it dimmed. Something had come between. He was in the doorway behind her with his back to the room and the black disc held up at his shoulder like a waiter's tray, and its shade lay over everything in there, over her, over the two of them; and in it they lowered their hands, and blinked, and were two people in ordinary lamplight.")
          : N("The room blazed. It was brighter than the last time; she'd known it would be. And the shade came down over it at once, from the doorway, before either of them had got a hand up. He'd been ready for it."),
        first ? T('haechan', 'neutral', "That's me. Don't rush. I've got it.") : T('haechan', 'neutral', "Got it.")
      ];
      // The offer, in whichever room comes last.
      const OFFER = (who, t) => [
        N("And it looked at her."),
        N("It hadn't, in the other rooms. It turned that finished face to her, the one she put on at the top of a staircase before she walked into a party, and it smiled at her as she smiled at people. It said it to her."),
        N("{%*I'm home. I'm staying.*%}"),
        N("Her whole body answered. That was the worst of the night, worse than the salt. It had taken her three rooms to understand that it was an offer. There was a place there. It would move over. She could stay, and be exactly this for them, and never watch either of their faces fall again. She was so tired. She had been leaving people all her life."),
        T(who, 'happy', t),
        N("It was said so kindly. It came a half tone under a voice she'd known all her life, and she didn't know which of the two of them it was meant for."),
        N("She stayed where she was. It was the hardest thing she had done all year, and it looked like nothing. It looked like a girl standing still.")
      ];

      const SNOW = pos => [
        // BG: eqx-s6-room-snow — a plain bedroom in winter lamplight: a single bed with a quilt, a desk, a window with four inches of snow on the outside sill and big flakes hanging motionless in the dark beyond the glass. No posters, no books, nothing that names a place.
        { place: 'A Room · Snow on the Sill', time: 'One Instant', bg: 'eqx-s6-held-syracuse', music: 'eerie', soft: true }, // art: eqx-s6-held-syracuse (Act VI art, wired Dec 18)
        N("It wasn't a room in a boarding house. It was deeper than the landing could have had behind it, and it was cold, the dry clean cold of a house with the heating on and a hard winter outside the glass. A single bed with a quilt. A desk, a lamp. A window, and on the sill outside it, four inches of snow."),
        N("More was coming down. The window was full of it, big soft flakes in the lamplight, and none of them were falling. They hung. Each was where it had been when this door first opened on the seventh, a whole sky of them stopped an inch apart, like a bead curtain."),
        N("She was sitting on the bed."),
        N("It was her. Her hair, as she'd had it at breakfast. Her hands. It was white, as the flower seller's sister was white, face and throat and fingers, matte and even, without a pore; but it didn't look ill. It looked finished. It sat with its feet tucked under it, easy, and it was more graceful sitting on a bed than she had ever been doing anything at all."),
        N("Her mother sat on the edge of the bed with her back to it, and its arms were round her. From behind. Its cheek lay against her mother's spine, between the shoulder blades, on the place nobody had been allowed to touch since the summer. Her mother sat in that hold with her eyes half shut and her whole body gone soft, like a woman in a warm bath."),
        N("Solar hadn't laid a hand on her mother's back since July. She'd learned not to. She knew the distance to the inch."),
        N("Her father had pulled the desk chair up to the bed. The plan notebook was open on his knee, the graph-paper one, and his pen was in his right hand. His left lay over the white hand on her mother's shoulder, covering it, the way you keep a paper from blowing off a table."),
        N("Every line on the page said the same thing. *Home.* *Home.* *Home.* It was dated down the margin in his small exact figures, one line a year, to the foot. It was the only plan of his that she had ever seen with nothing crossed out."),
        T('solji-runners', 'happy', "Have you eaten?"),
        N("*I'm home,* it said. *I'm staying.*"),
        T('solji-runners', 'happy', "Are you sleeping? Really sleeping?"),
        N("*I'm home. I'm staying.*"),
        T('solji-runners', 'happy', "That's all I wanted to know."),
        N("It was all the thing could say. It had said it, and one other word, every night for three weeks. It was the answer to every question her mother had."),
        T('jaesang-runners', 'happy', "It's snowing here."),
        N("Her father said it to the window, contentedly. It had always been her mother's line. Her mother had let go of Solar's elbow at the door, as you let go of a coat once it's on its hook. As far as either of them knew, they had just walked their daughter back to her room, and there she was."),
        { ifRank: { 'parents-runners': 9 }, then: [
          N("Her mother's eyes opened."),
          T('solji-runners', 'neutral', "You didn't ask me."),
          N("She said it to the room, not loudly. She was frowning a little, as she frowned at a hem that wouldn't lie."),
          T('solji-runners', 'neutral', "Every Sunday at ten. I ask if you've eaten, and you say yes, and then you say, *have you, Mom?* You always turn it round on me. You've never once let me get away with only asking."),
          T('solji-runners', 'serious', "Three weeks. She hasn't asked me one thing."),
          T('jaesang-runners', 'neutral', "Solji."),
          T('solji-runners', 'serious', "No. Look at your page. Look at it. You've never in your life written a plan without a second column."),
          N("He looked at the page. It took him a long time. Then both of them, slowly, as if it hurt their necks to do it, turned their heads toward the door.")
        ], else: [
          N("She had always known what a room wanted. She'd walked into them her whole life and known it before the door was shut. This one wanted nothing. It was full. So she gave it the only thing she had that it didn't want."),
          C(O("I haven't eaten. I'm not sleeping.", [
              N("It came out too loud in the cold. It wasn't a graceful thing to say. It was only true, and she hadn't told her mother a true thing about how she was since some time in the autumn."),
              T('solji-runners', 'surprised', "...What?")
            ]),
            O("Mom. Have you eaten?", [
              N("It was the wrong way round. It was the question turned back, the thing she did every Sunday that drove her mother up the wall. The thing on the bed had never asked anybody anything."),
              T('solji-runners', 'surprised', "Have I—")
            ])),
          N("Her mother's head came round toward the voice. Her father's pen stopped.")
        ] },
        ...(pos === 'last' ? OFFER('solji-runners', "You don't have to go anywhere. Either of you.") : []),
        N("Her mother looked at her. She looked properly, with the frown, at the one in the doorway with her hair unbrushed and the whole day on her face."),
        N("The thing on the bed cracked."),
        { n: "It went like a dinner plate. One clean line, from the hairline down through the left eye to the chin, with a sound like a spoon touched to china. Then half the face slid, whole, and dropped into the quilt. There was no bone behind it. There was salt, fine and white and packed tight, and behind the salt, coming through it as it ran, there was light.", sfx: 'smash' },
        N("The arms let go of her mother. They broke at the elbows as they fell. In a few seconds there was nothing on the bed but a heap of salt, some curved white shards as thin as eggshell, and a sweater."),
        ...COVER(pos === 'first'),
        N("Her father was looking at his left hand."),
        N("It was white. It was white to the wrist, clean-edged, like a glove, and the fingers were still curved round the shape of another hand."),
        T('jaesang-runners', 'surprised', "...I can't feel that. Solji. {~I can't feel my hand.~}"),
        N("She was across the room before she'd thought about it. She took it in both of hers. It was warmer than a hand should be, and as smooth as a cup. She held it hard against her own breastbone, where the light had gone in, and she held on."),
        N("It came back slowly. There was a flush at the wrist. A knuckle. One blue vein. Then all at once the fingers closed on hers, hard enough to hurt, and he let his breath go."),
        T('jaesang-runners', 'neutral', "Pins and needles. I must have been sitting on it."),
        N("Outside the window the snow fell. All of it together, the whole hung sky letting go. It came down past the glass, thick and soft and quick, and went on coming."),
        N("Her mother had stood up. She'd done it fast, and turned as she did it, so that her back was to the wall. Her hand had gone behind her, to the place between her shoulder blades, and pressed there, flat. When she brought it round again her face had its old care in it, the held look of a woman carrying a glass that is too full."),
        T('solji-runners', 'neutral', "Sol. When did you come up? I must have dropped off. I was dreaming you were here, and so quiet. You were so quiet."),
        T('solji-runners', 'neutral', "Have you eaten?"),
        T('solar', 'neutral', "No. Have you?"),
        T('solji-runners', 'sad', "...{.There she is.}."),
        N("Her father was brushing at the quilt with the side of his good hand, frowning at what came off on it. The notebook had slid to the floor. It lay open at a page of figures in two columns, with three lines struck through and a question mark."),
        T('jaesang-runners', 'neutral', "Somebody's spilled something up here. I'll speak to the house. Come down, you look as if you haven't had a meal in a month.")
      ];

      const SEA = pos => [
        // BG: eqx-s6-room-sea — a low dark room in a house by the sea in the quarter hour before dawn: a turned-down lamp, a low table, a shelf of cups, a window showing gray-black water and gray-black sky with no line between them. Nothing that names a place.
        { place: 'A House · By the Sea, Before Light', time: 'One Instant', bg: 'eqx-s6-held-incheon', music: 'eerie', soft: true }, // art: eqx-s6-held-incheon (Act VI art, wired Dec 18)
        N("It was dark in there. It wasn't night. It was the quarter of an hour before light, when the window is gray-black and you can tell the sea from the sky only because one of them is moving. Neither of them was moving. The room smelled of salt and wet rope and cold floorboards. There was a low table, a lamp turned down, a shelf of cups."),
        N("She was kneeling behind her mother at the low table, pinning up her hair."),
        N("It was her. It was white, matte and even to the fingertips, and it was beautiful at it. Seven pins lay in a row on the table. The white fingers took them one at a time and set each where it went, without searching, and the hair went up smooth. Then the long one, last, the old one with the worn head. It went in straight, first time. Then the hands drew every pin out again, and laid them in their row, and began again."),
        N("Solar had watched her mother do that herself every morning of this year on the bathhouse bench, by feel, with the long one held in her teeth. She had never once offered. Her mother sat now with her hands open in her lap and her eyes shut, being done for."),
        N("Her father was in the chair by the shelf. He was asleep. He was sitting up, with his chin down and his hands loose on his knees. She had not seen him asleep in a year. The cups on the shelf stood square to the edge, every handle turned the same way. So did the lamp. So did the row of pins. There wasn't a thing left in that room for his hands to put straight."),
        T('miyeon-strangers', 'happy', "He sleeps now. Look at him. Every night since you came home, he sits in that chair and he's gone."),
        N("*I'm home,* it said, with a pin between its fingers. *I'm staying.*"),
        T('miyeon-strangers', 'happy', "I know. I know you are."),
        N("Her mother had let go of her elbow at the door. As far as her mother knew, she had brought her daughter in out of the passage and sat down to have her hair done, and here were the hands."),
        { ifRank: { 'parents-strangers': 9 }, then: [
          N("Her father's eyes opened. He didn't start. He woke the way a watchman wakes, all at once and without moving. He wasn't looking at the table. He was looking at the shelf."),
          T('taesang-strangers', 'neutral', "Who squared the cups?"),
          T('miyeon-strangers', 'happy', "She did. She does everything now. Go back to sleep."),
          T('taesang-strangers', 'serious', "Sol-ah leaves the handles every way. I go round after her. Every night."),
          N("It was the most she'd heard him say at one time since New Year. He stopped, and worked his jaw, and went on."),
          T('taesang-strangers', 'serious', "{.It's how I know she's been in a room.}."),
          N("Her mother's eyes had opened too. Her hand went up, slowly, to her own hair. She felt along the pins. She found the long one, and how straight it sat."),
          T('miyeon-strangers', 'neutral', "...She's never got that one in right. Not once. I do it over when she's gone out."),
          N("They turned to the door, both of them.")
        ], else: [
          N("She had always known what a room wanted. This one wanted nothing. Everything in it had been put straight. So she went in, and put something wrong."),
          C(O("(Take the long pin. Put it in yourself.)", [
              N("She got to it before the white fingers did. It was cold and heavier than it looked. She set it into the knot of her mother's hair, where she thought it went, and pushed. It went in crooked. It caught, and dragged, and sat there at an angle like a chopstick in a bowl."),
              T('miyeon-strangers', 'surprised', "Ya! That's crooked. That's pulling—"),
              N("Her mother's hand flew up to it, and she turned, sharp, to scold.")
            ]),
            O("(Turn one cup on the shelf.)", [
              { n: "She went past the table to the shelf. She took the end cup by its handle and turned it, a quarter turn, out of line. Porcelain scraped on wood. It was a very small sound.", sfx: 'clink' },
              N("Her father's eyes opened at it. He woke the way a watchman wakes. He looked at the cup, and then at whose hand was on it."),
              T('taesang-strangers', 'neutral', "Sol-ah."),
              N("Her mother turned to see what he was looking at.")
            ]))
        ] },
        ...(pos === 'last' ? OFFER('miyeon-strangers', "Leave it, Sol-ah. You don't have to do a thing. It's all done.") : []),
        N("They looked at her. At the one on her feet, with cold hands, who had never in her life put anything in straight."),
        N("The white fingers stopped, with the sixth pin halfway home."),
        { n: "A line ran across the back of the hand. It went up the wrist, the arm, the side of the throat, as quick as a crack crossing a frozen puddle under somebody's heel, and it made the same sound. The face went in three pieces. Salt poured out of the sleeves onto the low table and buried the pins; and through the salt, as it ran, came light.", sfx: 'crack' },
        N("One hand was left. It lay on the floorboards by her mother's knee, whole to the wrist, white, the fingers a little curled, exactly like a glove somebody had dropped."),
        ...COVER(pos === 'first'),
        N("Her mother had seen the hand. She had gone rigid, all down one side, with her breath held, as she went when a man in the street took off his gloves too near her. She didn't know why. Solar watched her not know."),
        { n: "Her father got up. He took out his handkerchief and shook it open and laid it over the thing on the floor. Then he bent and squared the handkerchief with the boards, with two fingers, corner and corner. He didn't know why either.", sfx: 'cloth' },
        N("At the window, the light came. It had been a quarter of an hour off for twenty-three days. A line drew itself between the sea and the sky, pale, and widened, and a gull went across it."),
        N("Her mother's hair had come half down. She gathered it at the back of her head in one hand. She felt on the table among the salt for her pins, and put the long one between her teeth, and did it herself, by feel, quickly, with her eyes on her daughter."),
        T('miyeon-strangers', 'neutral', "Sol-ah. You're up. You look terrible. Your father hasn't slept."),
        N("He hadn't. He was at the shelf, turning the cup back, and then, after a moment, turning it out of line again, a quarter turn, and leaving it."),
        T('taesang-strangers', 'neutral', "Come down. Eat.")
      ];

      const STEP = pos => [
        // BG: eqx-s6-room-step — a front step under a yellow porch lamp on a cold clear city evening: three concrete steps, a front door standing open, a glass panel beside it with a dog up on its hind legs behind the glass, paws on the pane, caught mid-wag and not moving. No house number, no nameplate.
        { place: 'A Front Step · A Dog at the Glass', time: 'One Instant', bg: 'eqx-s6-held-seoul', music: 'eerie', soft: true }, // art: eqx-s6-held-seoul (Act VI art, wired Dec 18)
        N("The door opened outward, onto evening. She was standing in a lane, at the foot of three concrete steps, under a yellow porch lamp, in the thin cold of a big city in winter. A front door stood open at the top. Beside it was a tall glass panel, and behind the glass was a dog."),
        { n: "He was up on his hind legs with both front paws on the pane and his mouth open. His tail was a blur. It was a blur as it would be in a photograph; it had been moving when it was stopped. He didn't bark. He didn't come down. Somewhere beyond the wall a bus had braked, and the squeal of it hung in the air on one note and didn't end.", sfx: 'tap' },
        N("Her parents were in the doorway. Her father had the camcorder up to his eye. Her mother stood beside him with her arms folded and her sleeves pushed to the elbow, and both her wrists were bare and smooth. On a hook inside the door, where Solar had never once seen them hang, were the car keys."),
        N("Somebody came past her up the lane."),
        N("It was her. It had her coat on, and her bag over its shoulder. It was white to the hairline and it walked as she had always wished she walked. It went up the three steps. *I'm home,* it said. *I'm staying.* It stepped out of its shoes and turned them with one hand, without looking: toes out, side by side."),
        T('kim-mom', 'happy', "Rice in the cooker."),
        { s: 'kim-dad', f: 'happy', t: "Solar-ya! Here. Look at the camera. Got it.", sfx: 'beep' },
        N("It went in past them. And then it was coming up the lane again. Its coat, its bag. *I'm home. I'm staying.* The shoes. *Rice in the cooker. Got it.* And again."),
        N("That was the whole of the gift. For a year her mother had written her *don't wait up.* Now she had an hour every night of standing in a lit doorway while somebody came up the step. Nobody was ever late. Nobody ever had to be fetched. In all those arrivals the dog at the glass hadn't moved a hair."),
        { ifRank: { 'parents-hoax': 9 }, then: [
          N("Her father lowered the camcorder. He pushed his glasses up into his hair and put his face close to the little screen, and thumbed it back, and watched."),
          N("She could see it from the lane. The step. The lamp. The glass, and the dog. Nobody came up the steps. He ran it again. Twenty-three evenings, and in every one of them the step was empty, and a pair of shoes turned themselves round."),
          T('kim-dad', 'neutral', "...Cheap camera."),
          N("He said it out of habit. He was looking at the screen as he said it, and his voice went out from under the words."),
          T('kim-mom', 'neutral', "It's not the camera."),
          T('kim-mom', 'serious', "Yeobo. She {!lined her shoes up!}."),
          T('kim-mom', 'serious', "She has never lined her shoes up. Nineteen years. I've gone over them in the dark more times than I've slept through a night. I thought she'd grown out of it. I wanted her to have grown out of it."),
          N("They looked down the steps.")
        ], else: [
          N("She had always known what a doorway wanted. This one had it already, over and over. So she did what it had never once been given."),
          C(O("(Go up the steps. Kick your shoes off anyhow.)", [
              { n: "She went up behind it. She didn't say anything. She toed her shoes off the way she'd done it all her life, with her heels, walking. One landed on its side against the wall. The other came down sole up, across the neat white pair.", sfx: 'thud' },
              T('kim-mom', 'surprised', "Solar-ya! How many times do I have to—"),
              N("Her mother stopped. She was looking at who she was shouting at.")
            ]),
            O("I'm late. I didn't call. I'm sorry.", [
              N("She said it from the foot of the steps. It was what you said at this door. The other one had never needed to."),
              T('kim-mom', 'serious', "You didn't call?"),
              N("It was the old voice, flat and tired, the one that waited up. Her mother turned away from the open door to say the rest of it.")
            ]))
        ] },
        ...(pos === 'last' ? OFFER('kim-dad', "Come in, Solar-ya. Both of you. You don't have to stand out there.") : []),
        N("They looked at her. At the one in the lane with her collar crooked and her breath showing."),
        N("On the top step, with one shoe off, it cracked."),
        { n: "It went like a rice bowl dropped on concrete. There was one bright sound, and a line from the crown of the head to the collar, and the two halves leaned apart. Salt ran down the three steps like sand down a slide, hissing, and through the salt, as it ran, came light. The coat stayed a moment in the shape of a girl. Then it folded.", sfx: 'smash' },
        N("The shoes were left. One pair, toes out, side by side, full to the brim with salt."),
        ...COVER(pos === 'first'),
        N("Behind the glass, the dog came down."),
        { n: "He barked. He barked as if he had been saving it for three weeks. His nails skittered on the pane and his whole back end went, and he ran the length of the glass and back. Beyond the wall the bus let its brake go, and its engine took up, and went away down an ordinary street.", sfx: 'scratch' },
        N("Her mother had pulled her sleeves down. Both, to the wrist, the left one first; she held the cuff shut a moment with her other hand. Then she reached back through the door, without looking, and took the keys off the hook, and closed her fist on them."),
        T('kim-mom', 'neutral', "You're late."),
        T('kim-mom', 'neutral', "...Rice in the cooker."),
        N("She said it the way she had written it all year. Her father had let the camcorder hang from its strap. He was peering down the steps at Solar with his glasses still up in his hair."),
        T('kim-dad', 'happy', "Did I get that? I don't think I got that. Solar-ya, have you grown? Yeobo, look at her. She's taller. Come in, come in, you're letting the heat out.")
      ];

      const HALL_A = [
        { place: 'The Oka Boarding House · Upstairs', time: "The Moon's Hour", bg: 'eqx-oka-three-doors', music: 'night', soft: true }, // art: eqx-oka-three-doors (Act VI art, wired Dec 18)
        { n: "They went down ahead of her. She heard them on the stairs, and then in the kitchen, and a cupboard, and a tap. She stood on the landing with her hand on the wall. Her hand was lit. There was a faint clear brightness in the skin that hadn't been there when she went in.", sfx: 'drip' },
        N("The door she'd come out of was a linen cupboard. It had sheets in it."),
        T('haechan', 'neutral', "One."),
        N("He'd lowered the disc. He was leaning in the next doorway with it tucked under his arm, looking at her as he'd looked at her on the thirty-third floor, with his eyes narrowed, like a man coming out of a cinema."),
        T('haechan', 'smirk', "You're worse. Brighter, I mean. I'm going to need a bigger plate.")
      ];
      const HALL_B = [
        { place: 'The Oka Boarding House · Upstairs', time: "The Moon's Hour", bg: 'eqx-oka-three-doors', music: 'night', soft: true }, // art: eqx-oka-three-doors (Act VI art, wired Dec 18)
        { n: "Two sets of feet on the stairs, going down. Two more voices in the kitchen. She heard one mother say something to another about the stove, and be answered.", sfx: 'steps-wood' },
        N("She was shaking. It had started in her knees in the second room and it was in her hands now. She held them out and watched them. They threw a light on the floorboards, like two lamps being carried."),
        T('haechan', 'neutral', "Two. Last one."),
        T('haechan', 'neutral', "The last one's the worst. Everybody knows that."),
        T('solar', 'neutral', "Who's everybody?"),
        T('haechan', 'smirk', "Me. Just now. You want a minute?"),
        T('solar', 'neutral', "No."),
        N("He nodded. He didn't tell her she could stop. He'd never in his life told her she didn't have to do a thing. He went and stood in the third doorway with his back to the room, and lifted the disc to his shoulder, and waited.")
      ];
      const order = (a, b, c, tag) => [...a('first'), ...HALL_A, ...b('mid'), ...HALL_B, ...c('last'), { flag: 'eqx-s6-solar-first-' + tag }];
      return [
        { place: 'The Oka Boarding House · Upstairs', time: "The Moon's Hour", bg: 'eqx-oka-three-doors', music: 'badfeeling' }, // art: eqx-oka-three-doors (Act VI art, wired Dec 18)
        N("She was on the landing before them. She sat on the sill of the end window with the dark at her back and the three doors in front of her, and waited for ten o'clock. Haechan had the top stair. He sat with his shoulders against the newel post and the black disc across his knees like a tray he'd been told to mind."),
        T('haechan', 'neutral', "I'll be in the door. Whichever one you're in. If it gets too bright in there, that's you. If it goes dark, that's me. Dark means you're done and you can come out."),
        T('solar', 'neutral', "And if I don't come out?"),
        T('haechan', 'neutral', "You'll come out. You've never stayed anywhere in your life. It's your worst quality. Tonight I'm counting on it."),
        { n: "They came up at ten. Two and two and two, with the cup and the blanket and the plate of fruit. Her mother saw her at the window and stopped with one foot on the landing.", sfx: 'steps-wood' },
        T('solji-runners', 'surprised', "Sol? What are you doing out here? You'll catch cold."),
        T('kim-mom', 'neutral', "Solar-ya. Bed."),
        T('miyeon-strangers', 'neutral', "Sol-ah."),
        N("They said it together, the three of them. Three hands came out for her elbow. None of the three seemed to hear the other two or see the other hands. Her fathers stood behind, benign, holding things. Mr. Kim nodded pleasantly at the boy on the top stair, and said the handsome one was up late."),
        { n: "Then each of them turned to her own door, and slid it open.", sfx: 'door-open' },
        // CG: eqx-s6-three-solars — the upstairs landing of the boarding house at night, three doors standing open side by side: through the first a girl on a bed under a window of hanging snow; through the second a girl kneeling in the dark before dawn with pins in her fingers; through the third a girl on a lamplit front step with a dog at the glass. All three are Solar, bone-white and perfect. The real one stands on the landing with her back to us, and she is the only one who isn't white.
        { cg: 'eqx-s6-three-solars' }, // art wired Dec 18
        N("She saw all three at once. There was that much mercy in it: she got it in one look, as you get a fall."),
        N("Three rooms that couldn't have been behind that wall. In the first it was snowing and the snow wasn't falling. In the second it was the gray before morning, and no morning. In the third a lamp burned over a step. And in each one, turning her head toward the door as it opened, with her face ready, there was Solar."),
        N("She was white. All three of her. She was perfect. She was every photograph that had ever come out well. Solar felt her own face trying to do what theirs were doing, from habit, and couldn't make it."),
        { cg: null },
        { ifFlag: 'eqx-from-strangers', then: order(SEA, STEP, SNOW, 's'), else: [
          { ifFlag: 'eqx-from-hoax', then: order(STEP, SNOW, SEA, 'h'), else: order(SNOW, SEA, STEP, 'r') }
        ] },
        { place: 'The Oka Boarding House · Upstairs', time: "The Moon's Hour", bg: 'eqx-oka-upstairs', music: 'tender', soft: true },
        N("When she came out of the third there were two doors on the landing. The linen cupboard, and the room where the long-stay boarders slept. She counted them twice. The boards were worn pale in three places in front of a blank stretch of wall."),
        N("She sat down on the top stair. Her legs did it for her. He sat down next to her, a step lower, so that his shoulder was against her knee, and he held the black disc up over both their heads with one hand, lazily, like a man holding a newspaper over a girl in the rain."),
        T('haechan', 'neutral', "Three for three."),
        N("She couldn't answer. Her chest was full. Everything that had been in those rooms for twenty-three days was in there, crowding, hot, and it was hers, and she hadn't known how much of her had been gone. The stairwell was lit like a stage. In the round shade he was holding, she could see her own hands."),
        { n: "From the kitchen came the sound of three women cooking in a kitchen that belonged to none of them: a lid, a knife on a board, somebody asking where the big spoon was kept. There was the smell of rice.", sfx: 'pot' },
        T('haechan', 'neutral', "They're making you dinner. All three. I heard somebody say you look like you haven't eaten in a month."),
        T('haechan', 'smirk', "I've got two and a half hours of dark left and I'm not spending it in a stairwell. I'll be on the wall across the lane. Go and eat."),
        N("He didn't ask her how it had been. He stood, and handed her down the last step like something he'd been carrying for her, and went out by the front."),
        { flag: ['eqx-s6-solars-broken', 'eqx-s6-solar-first'] }
      ];
    })()
  });

  /* ── B13 · Wed 3/30/2011 · the fourth chair ── */
  E.push({ id: 'eqx-s6-fourth-chair', date: '3/30/2011', slot: 'late', flag: GATE, consumes: false, title: 'the fourth chair',
    place: 'The Oka Boarding House · Dining Room', time: "The Moon's Hour",
    cast: { solar: 'Solar', 'jaesang-runners': 'Jaesang', 'solji-runners': 'Solji', 'taesang-strangers': 'Taejoon', 'miyeon-strangers': 'Miseon', 'kim-dad': 'Mr. Kim', 'kim-mom': 'Mrs. Kim' },
    scene: [
    { place: 'The Oka Boarding House · Dining Room', time: "The Moon's Hour", bg: 'eqx-oka-dining-room', music: 'tender' },
    N("They had laid the long table. It was eleven at night and properly dark outside, and three women who'd had a strange month had gone into a dead landlady's kitchen without discussing it and cooked. There was rice. There was a soup, and a rolled omelet somebody had cut on the slant, and a dish of kimchi from the jar her mother kept on the back step. The lamp over the table hung quite still."),
    N("Nine places. She saw that from the door. Each couple had sat down where they always sat, two and two and two, spread along the length of it, and at each couple's elbow there was a third place laid: a bowl, chopsticks on a rest, a cup turned up. Three places for a daughter, at three points of one table."),
    T('solji-runners', 'neutral', "There you are. Sit here."),
    T('kim-mom', 'neutral', "Solar-ya. Here."),
    T('miyeon-strangers', 'neutral', "Sol-ah. By me."),
    { n: "Three hands patted three cushions. And this time they heard each other.", sfx: 'soft' },
    N("It was the smallest pause. Her mothers looked along the table at one another, with their hands still on the cushions. It was the look of three people who've reached for the same bill. It was the first time in a year that she had seen any of the six notice it."),
    T('kim-mom', 'neutral', "Well. She can't sit in three places."),
    T('kim-dad', 'happy', "She's been trying to all year."),
    N("He meant it as a joke. He laughed at it himself, and reached for the soy sauce and began reading the label aloud, and didn't see what it did to her."),
    N("There was a chair against the wall by the kitchen door. A plain wooden one, the kind a house keeps for when a bulb needs changing. She fetched it. She carried it round to the foot of the table, where there was no place laid at all, and set it down, and sat. From there she could see all six of them, and they could all see her."),
    // CG: eqx-s6-fourth-chair — a long low dining table in an old boarding house under one still lamp, real night at the windows: three couples seated along it, each with an empty laid place at their elbow; at the foot of the table, on a plain wooden chair that doesn't match the cushions, Solar, with six faces turned to her. A camcorder on the table by one bowl, its lens cap on.
    { cg: 'eqx-s6-fourth-chair' }, // art wired Dec 18
    { n: "Nobody said anything about it. Her mother got up and brought her a bowl from the nearest of the three places. Her other mother brought the chopsticks from the second. The cup came down the table from the third, hand to hand, past both her fathers.", sfx: 'plate' },
    N("They were six ordinary people. She looked at them one after another in the lamplight and it went through her like cold water. Not one of them had ever stood on a floor with six marks on it. They'd each had a daughter, in a hospital, on a date they could tell you. They would grow old. They would never know there had been anything to be kept from, and that was the whole point of them. It was what the six marks were for."),
    T('solji-runners', 'neutral', "You were so quiet this month. I kept thinking you were coming down with something. You'd say you were home and go straight up."),
    T('miyeon-strangers', 'neutral', "Mine too. Like a guest. Eat."),
    N("She said *mine*, and none of them heard that either. A piece of omelet arrived on Solar's rice. Then some kimchi, from the other side. Then a spoonful of something from the third direction, and her bowl had been filled by three people who each believed she was the only one doing it."),
    C(O("(Eat everything they put in front of you.)", [
        N("She ate. She hadn't been hungry in three weeks, and she was now, suddenly, as you are after being ill. She ate the omelet and the kimchi and the third thing. Every time the bowl got low somebody leaned along the table and put more in it. Her father watched her, with his pen in his pocket for once, and said to no one that it was a pleasure to see a person eat.")
      ]),
      O("This is good. Who made the soup?", [
        T('solji-runners', 'happy', "I did the stock."),
        T('kim-mom', 'neutral', "I salted it. It had no salt in it."),
        T('miyeon-strangers', 'neutral', "I took half the salt out again."),
        N("They looked at each other down the length of the table, and for a second all three of them were trying not to laugh. It was the best soup she had ever eaten. It had been made by three women who did not agree.")
      ])),
    N("Small things had come back. She saw them because she was looking. Her mother sat with her back to the wall. Her other mother's hand went up now and then to the long pin, and checked it. At the far end a left cuff was buttoned to the wrist, and a set of car keys lay beside the bowl, in reach."),
    N("Her father flexed his left hand over his rice, opening and closing it, and looked at it, and picked up his chopsticks. Her other father had squared every chopstick rest on his side of the table. He'd reached the one at her place, and looked at it, lying crooked, and taken his hand away."),
    { n: "The camcorder was on the table. Mrs. Kim had carried it down herself and set it by her bowl with the lens cap on. Halfway through the meal her husband's hand went out to it, from thirty years' habit.", sfx: 'set-down' },
    T('kim-dad', 'neutral', "Should I—"),
    T('kim-mom', 'neutral', "Leave it off."),
    T('kim-mom', 'neutral', "I don't want to watch this later. {.I want to have been at it.}."),
    N("He took his hand back. It stayed off. It sat by her bowl for the rest of the night, with its one dark eye shut."),
    N("There was a moment near the end. Her mother had begun a sentence. *In April, when—*"),
    N("She stopped. Along the table things stopped with her. A pen was not taken out of a pocket. A hand lay still on a set of keys. A pair of chopsticks stayed over the kimchi dish. The question sat down among them like a seventh guest, the one all six had been asking her since last spring, each couple in its own corner of this town, with their own words for it."),
    N("{_Nobody asked it._}"),
    T('solji-runners', 'neutral', "—when it's warmer, you should get a proper coat. That one's had it."),
    T('taesang-strangers', 'neutral', "The lining's gone."),
    T('kim-mom', 'neutral', "I've been saying since November."),
    N("Her throat had shut. She nodded. She looked at her bowl until she could see it again."),
    N("They didn't remember. They never would. Not the doors, or the rooms, or the white girl who had said two things; a strange spring, a daughter who'd been quiet. They had each been given her, whole, for twenty-three nights, to keep. And tonight, without knowing they'd had her, each of them had looked across a table at the one who couldn't stay and hadn't asked her to."),
    { cg: null },
    { n: "She left at half past midnight. There were seven bowls in the rack when she went. Her mothers had washed them together and somebody had counted. It had come out right, and not one of them remarked on it.", sfx: 'plate' }
  ] });

  /* ── B6 · the optional visit · any one day 3/23/2011–3/26/2011 ──
     NEEDS: HOOK a one-off the player may take at her desk in that window for one free slot (Daytime or Evening).
     Not in FEMC_GAME_EVENTS, so it can never auto-play. The scene line carries no time label on purpose. */
  window.FEMC_EQX_ACT6_VISITS = [
    { id: 'eqx-s6-mitsuru-visit', from: '3/23/2011', to: '3/26/2011', flag: GATE, needs: ['eqx-s6-mitsuru-seen'], sets: 'eqx-s6-mitsuru-visit',
      title: 'sit with her', place: 'Iwatodai Dorm · Command Room', spot: 'Command Room · Her Desk', label: 'Sit with Mitsuru',
      cast: { solar: 'Solar', mitsuru: 'Mitsuru' },
      scene: [
      { place: 'Iwatodai Dorm · Command Room', bg: 'eqx-iwatodaidorm-commandroom', music: 'tender' },
      { n: "Nobody had told her to come. Nobody had told anybody; it wasn't a thing the house had a rota for. She came up on her own, with nothing in her hands, and pulled the chair round from the front of the desk to the side, where a person would sit to be shown something.", sfx: 'steps-wood' },
      N("Mitsuru was as she had been. Upright, the notebook open, the pen a finger's width above the ruled page. The tea at her elbow was somebody's fresh attempt. On the board behind her, under the last of her own ruled lines, there was one in Akihiko's hand. *DO NOT LIFT THEM.*"),
      T('mitsuru', 'happy', "Ah. How nice. I was going over the list. Do sit. There's nothing on it, I'm afraid. It's very restful."),
      N("Solar sat. She didn't say anything for a while. She had learned that from the terrace, in the summer, across nine months of evenings: that you could sit beside Mitsuru Kirijo and not be useful, and that it was the one thing nobody had ever done for her."),
      N("The white light lay on the blotter. In it, slantwise, she could still see the dents in the page."),
      C(O("(Say the names. All ten. Slowly.)", [
          N("She said them. She said them in the order they'd been said in a funeral hall in December, with a breath between, the way Mitsuru had. Hata Isamu. Tanabe Koji. Suemitsu Nozomi. Ishida Tetsuo. Kubo Ryota. Sakai Minoru. Edogawa-sensei. Bunkichi. Ueda. Kanda."),
          N("Mitsuru listened with her head a little on one side, pleasantly, as one listens to a poem in a language one doesn't have. She didn't know any of them. Solar could see her not know them, one after another, ten times."),
          T('mitsuru', 'neutral', "That's a long list. You should write it down. I find it helps to have things written down.")
        ], 'eqx-s6-b-visit-names'),
        O("(Say nothing. Put your finger on the first dent.)", [
          N("She leaned over, and laid the tip of her finger on the page, on the first line under the heading, and moved it along. She could feel it. A stroke, a hook, a long bar. It was like reading the back of a letter that had been written on a pad."),
          T('mitsuru', 'neutral', "What are you doing?"),
          T('solar', 'neutral', "Reading your handwriting."),
          T('mitsuru', 'happy', "There isn't any. How funny you are.")
        ])),
      N("She stayed. The light didn't move, so there was no telling how long. Long enough that the tea grew a skin. Long enough that she stopped waiting for anything to happen and was only there, with her elbow on the corner of the desk, looking at the same page as the person beside her."),
      N("It was the pen that moved. Not Mitsuru. Mitsuru's face didn't change; she was looking toward the window with that easy, emptied smile. But the nib came down the finger's width it had been holding for days, and touched the paper, on the first line, in the first dent."),
      { n: "It wrote one stroke. Then the next. It went slowly, like something being lowered on a rope, each line laid exactly into the furrow that was waiting for it. Blue-black. Wet. *Hata Isamu.*", sfx: 'scratch' },
      N("The pen lifted. It went back to where it had been, a finger's width off the page."),
      T('mitsuru', 'neutral', "...Oh."),
      N("She was looking down at it. Her brows had drawn together, very slightly. It was the first expression Solar had seen on her since Tuesday that had cost her anything."),
      T('mitsuru', 'neutral', "Now, who is that? I know that name. He was in a bed by a window. He told someone the baseball scores."),
      T('mitsuru', 'sad', "I don't care for that. I don't care for how that feels. Would you take it away, please?"),
      T('solar', 'neutral', "{!No.!}"),
      N("Mitsuru's eyes came round to her. For the length of one breath they were Mitsuru's, gray and exact and very frightened. Then the smile came back over them, like a cloth being drawn over a table."),
      T('mitsuru', 'happy', "How strict you are. Very well. It can stay."),
      N("One name, on a ruled page, with nine dents under it. Solar looked at it until the ink dried. She didn't know if it was enough. Nobody could have told her. She put the chair back where it went, and at the door she looked round once: the straight back, the green lamp, the pen in the air."),
      { flag: 'eqx-s6-mitsuru-visit' }
    ] }
  ];

  /* ── Bari's walks (§14) · ten, optional, one a night in the Moon's Hour, 3/26/2011–4/8/2011 (not 4/2, not 4/7) ──
     NEEDS: HOOK the bedtime picker. Each entry: { id, flag (the picker's "done" check), title, place, time, cast, scene };
     the scene sets its own flag on its last line. `needs` = flags the picker should require before offering the entry. */
  const FIELD = { place: 'The Well · The Sorghum Field', time: "The Moon's Hour", bg: 'eq-well-8', music: 'tender', soft: true };
  const WALK = (id, title, place, cast, scene, extra) => Object.assign({ id, flag: 'eqx-bari-' + id, title, place, time: "The Moon's Hour",
    cast: Object.assign({ solar: 'Solar', yunjin: 'Yunjin', haechan: 'Haechan' }, cast), scene }, extra || {});

  window.FEMC_EQX_WALKS = [
    WALK('hata', 'the window', 'Tatsumi · Kirijo Ward', { hata: 'Mr. Hata' }, [
      { place: 'Tatsumi · Kirijo Ward', time: "The Moon's Hour", bg: 'eqx-hospital-outside', music: 'night' },
      N("The ward block was dark except for one window. Fourth floor, third from the end. He was in it, as he had been at noon and at four and at every hour of the held days, with both hands on the sill; and for once there was a night behind his reflection in the glass."),
      N("She had the flower in her two hands. It had begun to pull at the corner of the street. Yunjin walked a pace ahead with her collar up. A block back, under a streetlamp that hadn't been on in three weeks, somebody had stopped with his hands in his pockets to read a bus timetable."),
      N("She held the flower up. That was all it took. In the window Mr. Hata's head turned. He hadn't turned it for a pigeon or a bus or the tall boy's wave. He turned it for that. Then the window was empty."),
      { n: "He came out of the front doors by himself, in his pale blue pajamas, pushing his frame. The night porter held the door for him and went on reading.", sfx: 'door-open' },
      T('hata', 'happy', "Is it time? I thought it might be, when it got dark. I said to the nurse, that's a proper night, somebody'll be along."),
      T('yunjin', 'neutral', "It's time, sir. I'm Yunjin. I know the road. She's got your flower."),
      T('hata', 'neutral', "One thing first. If I may. I've been at that window a long while."),
      { n: "He turned the frame round on the pavement, at the spot where the bus let you off, and looked up at the fourth floor. His own window was lit and there was nobody in it. He studied it. Then he raised his arm, from the shoulder, and waved at the empty glass the way you wave a train out.", sfx: 'rattle' },
      T('hata', 'happy', "I always wondered what they saw from down here. Nobody much! Well. That's about right. That's a relief, to tell you the truth."),
      T('hata', 'neutral', "Tell the tall boy the Swallows took both. He'll want to know."),
      { place: 'Gekkoukan High · Courtyard', time: "The Moon's Hour", bg: 'eqx-courtyard-well-night', music: 'night', soft: true },
      N("In the dark the well was a well. She had half known it would be. The water that showed the sky at noon was gone, and there was only the old throat of stone going down, and the rope, slack now, hanging into it. The flower strained toward it like a dog that has seen the sea."),
      { n: "He left the frame at the rim. He set its brake first. He went over the lip and down the rope hand under hand, an old man in pajamas, as lightly as a boy going down a drainpipe, and he chatted the whole way about a relief pitcher.", sfx: 'click' },
      FIELD,
      N("The field was quiet. The sorghum stood. The rows were there as they'd left them on the fifth, the long trampled lanes where people had been, and the flower took her along one of them and stopped."),
      N("It was the first place in the first row. She knelt and set the stem into the earth. The moment it was in, it stopped pulling. It was only a white flower in the ground."),
      N("He stood beside it. He looked up and down the row, at the empty places, with great interest."),
      T('hata', 'happy', "It's a good spot. You can see who's coming."),
      N("He was still standing there when they started back, with his hands folded and his face turned toward the foot of the rope, as he'd stood at the window. At the well's rim Haechan had folded the walking frame flat and leaned it against the persimmon tree, out of the way, where someone might think it had always been."),
      { flag: 'eqx-bari-hata' }
    ]),

    WALK('tanabe', 'seven across', 'Kirijo Guesthouse · Lobby', { tanabe: 'Mr. Tanabe' }, [
      { place: 'Kirijo Guesthouse · Lobby', time: "The Moon's Hour", bg: 'eqx-kirijo-guesthouse-lobby', music: 'night' },
      N("He was at the counter with the crossword. The lamp was on over it, the brass one with the green shade, and he had the pencil in his teeth. He'd been the night manager of that guesthouse for nineteen years and for most of one more, until a Wednesday in April at his little table. Then for three weeks of noon he had been at the counter again, on nights."),
      N("The crossword was finished. Every square. She saw that as she came up, with the flower dragging at her wrists like a child. He'd never finished one. He used to leave the last two for the morning man, out of courtesy."),
      N("His head came up at the flower before it came up at them. He took the pencil out of his teeth."),
      T('tanabe', 'neutral', "Ah. Good evening. Now, I don't believe you're checking in."),
      T('yunjin', 'neutral', "No, sir. Checking out. I'll walk you."),
      T('tanabe', 'neutral', "One moment, then."),
      { n: "He put the pencil into the spine of the crossword book, and squared the book with the edge of the counter. He reached under and brought out a rice ball in cling film. It was big, and it was still warm; she could see the film fogged. He set it on the blotter where it couldn't be missed.", sfx: 'book-close' },
      T('tanabe', 'neutral', "For the blond boy. He comes down at eight in his socks and pretends it's an accident. He'll do it tomorrow. Somebody should tell him it was the last, or he'll stand there."),
      { n: "He took his overcoat from the hook behind the desk. He didn't put it on. He folded it over his left arm, lining out, the way a man does going into a theater.", sfx: 'cloth' },
      T('tanabe', 'neutral', "Is it far?"),
      T('yunjin', 'neutral', "It's down."),
      T('tanabe', 'neutral', "Then I shan't want it on. My wife always said I overdress for stairs. She never did answer to Tanabe, you know. Forty years. I rather admired it."),
      N("Out on the street somebody was leaning in the doorway of the shut tobacconist's, with his hood up, looking at his phone. He let them get a block ahead before he pushed off the wall."),
      { place: 'Gekkoukan High · Courtyard', time: "The Moon's Hour", bg: 'eqx-courtyard-well-night', music: 'night', soft: true },
      N("He went down the rope with the coat over his arm and didn't crease it. He went down as a man goes down the back stairs of a building he's kept the keys to for twenty years, without looking at his feet."),
      FIELD,
      N("His place was the second in the row. She set the flower. He looked at the trampled earth for a moment, and then he shook the coat out, and folded it again in three, and laid it down at the head of the place, like a man leaving his coat on a seat to show that it's taken."),
      T('tanabe', 'neutral', "Seven across was {!*threshold.*!} I had *doorstep* for a year. It wouldn't fit and I kept writing it in harder."),
      N("He stood beside the coat with his hands behind his back, on duty. Yunjin bowed to him, the short bow you give a man at a desk, and he returned it exactly."),
      { flag: 'eqx-bari-tanabe' }
    ]),

    WALK('nozomi', 'the tray', 'Iwatodai Strip Mall · Wild-duck Burger', { nozomi: 'Nozomi' }, [
      { place: 'Iwatodai Strip Mall · Wild-duck Burger', time: "The Moon's Hour", bg: 'eqx-wilduckburger', music: 'night' },
      N("The place was shut and the lights were on. He was at the corner table by the window, the one with the wobble, with the tray in front of him and his hands folded on its edge. Four burgers, wrapped, in a square. A large fries with every fry standing. The shake, with the paper on the straw."),
      { n: "He saw the flower through the glass. He was up before they had the door open, pink and pleased, in the blazer that was a size too small.", sfx: 'door-open' },
      T('nozomi', 'happy', "The transfer student! And a friend. Is this the thing? I thought there'd be a thing. Nobody tells you, but you get a feeling. Like before a buffet opens."),
      T('yunjin', 'neutral', "This is the thing. You ready to walk?"),
      T('nozomi', 'happy', "Born ready. Let me get my dinner."),
      { n: "He picked up the tray. He lifted it with both hands, level, like something with a flame on it, and came out sideways through the door so as not to tip the fries.", sfx: 'plate' },
      T('yunjin', 'neutral', "You can leave that."),
      T('nozomi', 'neutral', "Oh, no. No, no. The Gourmet King carries his own. I ordered it. It'd be rude to the kitchen."),
      N("He carried it up the hill to the school. He didn't eat. He didn't look at it. He held it out in front of him at the height of his belt and talked over the top of it, about the double, the ratio, the sauce; about everything to do with it except what it tasted like."),
      { place: 'Gekkoukan High · Courtyard', time: "The Moon's Hour", bg: 'eqx-courtyard-well-night', music: 'night', soft: true },
      N("At the well he worked out that he needed a hand for the rope. He stood and considered the shake. The one who'd been a block behind them all the way had caught up, because the road ended there, and was pretending to look at the persimmon tree."),
      T('nozomi', 'happy', "You. Handsome. Hold this a second."),
      T('haechan', 'neutral', "...Sure."),
      N("Haechan took the shake. He stood there with it. The cup had no sweat on it. Nozomi tucked the tray against his chest with one arm, like a waiter in a train, and went down the rope with the other."),
      FIELD,
      { n: "Third in the row. The flower went in and was still. He lowered the tray onto the ground at the head of his place, carefully, and nudged it straight with his foot. Four burgers, in a square, in a field.", sfx: 'set-down' },
      T('nozomi', 'happy', "In case I'm hungry later."),
      N("He wasn't going to be. She thought he knew. He looked down at the tray with enormous fondness, and patted his belly once, from habit, and folded his hands on it."),
      T('nozomi', 'neutral', "I ate at that house every night, you know. The old lady's. I was the first. I always thought, if anything went wrong there, I'd be the one to notice, because I paid such close attention to the food."),
      T('nozomi', 'sad', "I didn't notice a thing. {.It was so good.}."),
      N("When they came up the rope Haechan was sitting on the well's rim with the shake held between his knees, unopened. He held it all the way back to the dorm. He put it in the kitchen fridge, at the back, behind the miso, and wrote on the lid with a marker: *NOT YOURS.*"),
      { flag: 'eqx-bari-nozomi' }
    ]),

    WALK('ishida', 'relieved', 'Moonlight Bridge', { ishida: 'Ishida' }, [
      { place: 'Moonlight Bridge', time: "The Moon's Hour", bg: 'eqx-moonlightbridge-night', music: 'night' },
      N("The bridge had its lamps on. Under them, at the first pylon, he stood facing the island: feet apart, hands folded in front, the wire of the earpiece going down inside his collar. Ishida Tetsuo. Gray at the temples. A face like a shut door, and the kindest eyes of any man who had ever worked for the Kirijo Group."),
      N("He'd stood exactly so on the twenty-third of September. She knew how he had been found at the end of that night. She kept her eyes on his eyes."),
      N("The flower was pulling her arm straight out behind her, back toward the school, like a kite. He looked at it. Then at Yunjin. He didn't unfold his hands."),
      T('ishida', 'neutral', "Evening, miss. I know what that is. I've had a feeling in my feet since it went dark. But I can't leave a post unrelieved. Thirty-one years. I never have."),
      T('ishida', 'neutral', "Who relieves me?"),
      N("Yunjin took her hands out of the pockets of the gravel-colored jacket. She stood in front of him at the distance you stand from someone you're taking over from. She'd never stood a post in her life. She did it as if she had."),
      T('yunjin', 'serious', "I do."),
      T('ishida', 'neutral', "You're with the Group?"),
      T('yunjin', 'neutral', "I'm with the dead. Night unit."),
      N("He looked at her for a long moment out of those eyes. Then he nodded, once, as a man nods when the paperwork is in order."),
      T('ishida', 'neutral', "Then I stand relieved."),
      N("He unfolded his hands. He took the earpiece out, and wound the wire twice round two fingers, and put the little coil in his breast pocket and buttoned the flap. Farther along the walkway, facing the town, the tall one hadn't moved. Ishida stopped beside him on the way off."),
      T('ishida', 'neutral', "You have the bridge."),
      N("{%*I have the bridge,*%} Sakai said. He said it without turning his head. It was the first thing Solar had heard him say in three weeks, and it was said to the right person."),
      N("At the foot of the ramp a figure sat on the rail with his hood up and his heels hooked on the lower bar, looking at the water. Ishida gave him one professional glance as they went by, the glance of a man who has spent his life noticing who is a block behind whom, and seemed satisfied."),
      { place: 'Gekkoukan High · Courtyard', time: "The Moon's Hour", bg: 'eqx-courtyard-well-night', music: 'night', soft: true },
      { n: "He went down the rope first and held it steady at the bottom for the two of them. He would have done it for anybody.", sfx: 'creak' },
      FIELD,
      N("Fourth in the row. She set the flower. He stepped into the place and turned to face the foot of the rope, and his feet went apart, and his hands folded in front of him."),
      T('yunjin', 'neutral', "You can sit, you know. You're off."),
      T('ishida', 'happy', "I'll stand a while, miss. If it's all the same. There's two of mine still to come down."),
      { flag: 'eqx-bari-ishida' }
    ]),

    WALK('kubo', 'her keys', 'Naganaki Shrine · Torii', { kubo: 'Kubo' }, [
      { place: 'Naganaki Shrine · Torii', time: "The Moon's Hour", bg: 'naganaki-shrine-night', music: 'night' },
      N("He'd left the bridge in the second week and come here. Nobody had posted him. He stood under the torii at the top of the shrine steps with his hands folded and his round young face turned to the street, because this was where she came on Wednesdays and Saturdays, and he had been Mrs. Kim's man."),
      { n: "His earpiece had slipped. He pushed it back in as they came up the steps. It was out again before they reached him.", sfx: 'steps-concrete' },
      T('kubo', 'neutral', "Miss. Is that for me? It's been pulling at my shoes since the lamps came on."),
      T('yunjin', 'neutral', "It's for you. I'm walking you. You can stand down."),
      T('kubo', 'neutral', "Yes, miss. Only. May I ask the young lady something first? It's not Group business."),
      N("He turned to Solar. He'd walked ten steps behind her mother through every week of last summer. He had the same look he'd had then, pleasant and forgettable, with an anxious tuck at the corner of the mouth."),
      T('kubo', 'neutral', "Her keys. Does she still carry them in her hand? All the time? I used to think, if she'd only put them in her bag, she'd have a hand free. I never said. It wasn't my place."),
      { ifFlag: 'eqx-s6-solars-broken', then: [
        T('solar', 'neutral', "In her fist. Since Wednesday. She had them by her bowl at dinner."),
        T('kubo', 'neutral', "Oh, good. Good. I'd have worried if she'd let go of them. It's how you know she's thinking about you.")
      ], else: [
        T('solar', 'neutral', "They're on a hook. By a door. She hasn't touched them in three weeks."),
        T('kubo', 'neutral', "...{~That's not right.~} Is it? That's not her. Miss, get her to take them down. I can't, I'm going. But somebody should.")
      ] },
      N("He took the earpiece out altogether. He looked about for somewhere to put it, and in the end he hung it over the edge of the offering box by its wire, like a man leaving his umbrella."),
      T('kubo', 'neutral', "I won't hear anything down there that I need to. My mother came up from Kochi for the equinox. She did my tie. She told my stone about the neighbors' dog for twenty minutes. I let her think I couldn't hear."),
      { n: "Down on the street a boy was buying something from the machine by the shrine steps, and taking a long time choosing. He was still choosing when they'd gone past.", sfx: 'can' },
      { place: 'Gekkoukan High · Courtyard', time: "The Moon's Hour", bg: 'eqx-courtyard-well-night', music: 'night', soft: true },
      { n: "He went down the rope badly. He was the only one of them who did. He kept apologizing to it.", sfx: 'creak' },
      FIELD,
      N("Fifth in the row. She set the flower. He stepped in beside it and looked to his left, along the line, to see who was there."),
      { ifFlag: 'eqx-bari-ishida', then: [
        N("Ishida was. He stood in the fourth place with his feet apart and his hands folded. He didn't turn his head, but something happened at the corner of his shut-door face. Kubo straightened up as if someone had pulled a string in his spine.")
      ], else: [
        N("The fourth place was empty. He looked at it for a while, the trampled earth, and then up the rope, with the anxious tuck at his mouth."),
        T('kubo', 'neutral', "He's not down yet. He'll not like that I came ahead of him.")
      ] },
      { flag: 'eqx-bari-kubo' }
    ]),

    WALK('sakai', 'last man', 'Moonlight Bridge', {}, [
      { place: 'Moonlight Bridge', time: "The Moon's Hour", bg: 'eqx-moonlightbridge-night', music: 'night' },
      N("He was alone on it now. The tall one, at the first pylon, facing the town, with the thermos under his arm. The lamps threw his shadow a long way down the walkway. In three weeks nobody had heard him say more than four words."),
      N("The flower in her hands leaned toward the school. He looked at it. Then he looked past her, along the bridge, to the place facing the island where another man had stood."),
      { ifCount: { of: ['eqx-bari-ishida', 'eqx-bari-kubo'], min: 2 }, then: [
        N("It was empty. So was the place at the torii. He'd known that; she saw him check it anyway. He had been the best of the three. It was the first thing Mitsuru had ever said about him, in a hall, in September. The best of them goes last."),
        N("He stepped off his post. He didn't ask who relieved him. He looked once at the island, and once at the town, and at the water under the bridge, like a man reading three gauges. Then he fell in a pace behind Yunjin's left shoulder."),
        T('yunjin', 'neutral', "The other two are down. They're waiting on you."),
        N("He inclined his head. That was all. They walked the length of the bridge like that, the three of them, in step without meaning to be. And at the town end, a block back, someone in a hood came off the rail and followed, and Sakai's eyes went to him and away again without any change at all."),
        { place: 'Gekkoukan High · Courtyard', time: "The Moon's Hour", bg: 'eqx-courtyard-well-night', music: 'night', soft: true },
        { n: "At the well he did one thing. He took the thermos from under his arm and unscrewed the cup. It had been on that thread since September; there was a line of dust in it. He poured. It was tea, and it steamed in the dark.", sfx: 'metal' },
        N("He held the cup out to Yunjin. She drank. He filled it again, and held it out to Solar; it was barley tea, and scalding, and as good as anything she'd had that year. Then he screwed the cup back on, and set the thermos on the rim of the well, on the side nearest the road. He didn't look at who it was for."),
        FIELD,
        N("Sixth in the row. The fourth and the fifth were filled. Ishida stood in his with his hands folded. Kubo stood in his and was trying not to grin. She set the flower in the sixth, and the tall one stepped in beside it, and turned, and the three of them were in a line facing the foot of the rope with their feet the same distance apart."),
        N("{!*All present,*!} Sakai said."),
        N("Ishida breathed out. It was as if he had been holding that breath since September. He unfolded his hands, and for the first time, slowly, like a man who has been told he may, he sat down."),
        N("When they came up the rope the thermos was gone from the rim. Haechan was a block ahead of them for once, on the hill road, walking home with it under his arm."),
        { flag: 'eqx-bari-sakai' }
      ], else: [
        N("He looked back at her. He shook his head, once. He held up two fingers, and closed his hand."),
        T('yunjin', 'neutral', "Not before them."),
        N("He inclined his head. He turned his face to the town again and settled the thermos under his arm. The flower pulled in her hands all the way home. She put it back in the tooth glass with the others, and in the morning it had turned to face the floor.")
      ] }
    ], { needs: ['eqx-bari-ishida', 'eqx-bari-kubo'] }),

    WALK('edogawa', 'attendance', 'Gekkoukan High · Classroom 3-F', { edogawa: 'Mr. Edogawa' }, [
      { place: 'Gekkoukan High · Classroom 3-F', time: "The Moon's Hour", bg: 'eqx-gekkoukan-classroom-evening', music: 'night' },
      N("The school was unlocked and unlit. He was in 3-F, at the teacher's desk, with the lamp of his own office carried up and plugged in beside the register. He had the tale open in front of him. He'd been reading it since September, to every class he taught; he had been found in December still not at the end of it."),
      N("He looked up over his glasses. His eye went to the flower first, with the old frightened interest, the look of a man who has spent his life reading about a thing and is now being handed one."),
      T('edogawa', 'neutral', "Fascinating. No, don't tell me. It's a psychopomp's token. A guide's flower. There's one in nearly every tradition, they're always white. I've lectured on them. I never thought to ask what they smell of."),
      T('edogawa', 'neutral', "Nothing, apparently. How disappointing. Is it my turn?"),
      T('yunjin', 'neutral', "It's your turn, sensei."),
      { n: "He shut the book. He marked his place first, with a strip of paper, three quarters through. Then he took the register off the desk and tucked it under his arm, and felt in his pocket for a pencil.", sfx: 'book-close' },
      T('edogawa', 'neutral', "I'll take attendance on the way. One ought to know who's present. You'd be surprised how often nobody checks."),
      N("He began in the corridor. He read down the list for 3-F in the dry carrying voice he had used all year, and paused after each name, and marked it. Most he marked without looking up. At one he stopped."),
      T('edogawa', 'neutral', "The transfer student."),
      T('solar', 'neutral', "Here."),
      { n: "He made a tick. He read the next. From a long way behind them, from the dark at the bottom of the stairs, a voice said *here* before he had finished the surname.", sfx: 'scratch' },
      T('edogawa', 'neutral', "Late."),
      T('haechan', 'neutral', "Always."),
      { place: 'Gekkoukan High · Courtyard', time: "The Moon's Hour", bg: 'eqx-courtyard-well-night', music: 'night', soft: true },
      N("They crossed the courtyard under the persimmon tree. He didn't look up into it. He went under the lowest branch with his head a little bent, like a tall man in a doorway. On the far side he stopped and rubbed one ankle with the other shoe, absently, and went on."),
      T('edogawa', 'neutral', "I never did reach the end of that story. I was told it was a long part. How does it come out?"),
      T('solar', 'neutral', "They go up a rope."),
      T('edogawa', 'neutral', "Yes, yes. And then?"),
      T('solar', 'neutral', "We're working on it."),
      FIELD,
      N("Seventh in the row. She set the flower. He stood in his place with the register open on his forearm, and looked along the line to his left, and read from a page that had not been in the book upstairs."),
      T('edogawa', 'neutral', "Suemitsu."),
      { ifFlag: 'eqx-bari-nozomi', then: [
        N("*Here, sensei!* It came from the third place, promptly, round and pleased. Mr. Edogawa made his tick. He looked more satisfied with that one than with all of 3-F.")
      ], else: [
        N("Nobody answered. The third place was trampled earth. He waited the proper interval, with his pencil over the page."),
        T('edogawa', 'neutral', "{_Absent._} For now. I'll leave it open.")
      ] },
      { flag: 'eqx-bari-edogawa' }
    ]),

    WALK('ueda', 'quiet rain', 'Gekkoukan High · Gate', { ueda: 'Mr. Ueda' }, [
      { place: 'Gekkoukan High · Gate', time: "The Moon's Hour", bg: 'eqx-gekkoukanhigh', music: 'rain' },
      { n: "It was raining. It had started at the top of the hill road, the first rain in Iwatodai since the sixth of March; a small, real, cold rain that came down out of the dark and didn't care what the sky was doing by day. She walked through it with the flower held inside her jacket and its pull against her ribs.", sfx: 'drip' },
      N("The hut at the gate had its light on. He sat in it with the kettle and the paper folded to the crossword, long-necked, thin, his lunch box on the sill tied up in the cloth with the white cranes. He'd kept that gate from four to six every afternoon until January. He had been found sitting down."),
      N("Jungwon was at the corner of the gate, under the wall, out of the wet. He had a paper cup of tea in his hand that had stopped steaming hours ago. He'd brought it up at half past four, as he had all year, and for some reason he hadn't gone home. He bowed when they passed. Nobody said anything to him, and he didn't ask."),
      T('ueda', 'neutral', "Now that's rain. Do you hear it? I said to that young man in the autumn, there's something the matter with the rain on that well. Too quiet. Like rain on a drum with a hand laid on the skin."),
      T('ueda', 'neutral', "Hear it on the roof now. Somebody's taken his hand off."),
      N("His eyes had gone to her jacket. He couldn't have seen the flower. He nodded at where it was."),
      T('ueda', 'neutral', "That'll be mine, will it. I thought so. My knees told me at dusk. They've been right about weather for thirty years."),
      T('yunjin', 'neutral', "I'll walk you, grandfather. It's not far. It's wet."),
      T('ueda', 'neutral', "I don't mind wet."),
      { n: "He turned the kettle off at the wall. He untied the crane cloth and looked into the lunch box, which was full, and tied it up again; he put it under his arm. At the corner of the gate he stopped in front of the boy with the cold tea.", sfx: 'click' },
      T('ueda', 'neutral', "It was always too hot, you know. I never said. I'd wait till you'd gone and blow on it."),
      N("Jungwon's mouth opened and nothing came out. He bowed again, lower. He stood with the paper cup in both hands and watched them cross the courtyard. Behind him, where the hill road met the gate, somebody else had stopped under the one streetlamp with his hood up; and for a moment the two of them stood at two corners of the same wall, in the rain, neither one looking at the other."),
      { place: 'Gekkoukan High · Courtyard', time: "The Moon's Hour", bg: 'eqx-courtyard-well-night', music: 'rain', soft: true },
      { n: "The rain was falling into the well. It made the right sound, the sound of rain going a long way down. He stood and listened to it with his head on one side before he took hold of the rope.", sfx: 'drip' },
      FIELD,
      N("It was raining in the field, too. It came down through the sorghum, steadily, onto the rows, and it made no noise at all. Not a tick, not a hiss. She watched it land on the back of her own hand."),
      N("Ninth in the row. She set the flower. He stepped in beside it, and held his palm out flat, and watched the drops come down on it in silence."),
      T('ueda', 'neutral', "{.Quiet rain.}."),
      T('ueda', 'neutral', "I thought that was what was wrong, up top. It isn't wrong down here. It's just quiet. There's a difference, when you get to it."),
      { n: "He set the lunch box down by the flower, in its cloth. He sat down beside it, with his long back straight, the way he'd sat in the hut.", sfx: 'set-down' },
      { flag: 'eqx-bari-ueda' }
    ]),

    WALK('kanda', 'seconds out', 'Port Island · Gym Door', { akihiko: 'Akihiko' }, [
      { place: 'Port Island · Gym Door', time: "The Moon's Hour", bg: 'eqx-gym-door-night', music: 'night' },
      N("There was nobody to walk. She'd known that since the garden. The flower had come down out of the crown in two pieces, and she carried them both, one in each hand, and each of them pulled."),
      N("Akihiko was waiting at the gym door, under the monorail. The shutter was down. He had the canvas kit bag at his feet, the one that had hung on a hook by the office for thirty years. *KANDA*, in marker, gone brown. The cord was pulled tight. It had been on the shelf in his room since the twelfth, beside his gloves."),
      T('akihiko', 'neutral', "I didn't know if he counted. For this. There's nothing to walk."),
      T('yunjin', 'neutral', "He's got a flower. He's got a place down there. He counts."),
      T('yunjin', 'neutral', "Somebody carries him, that's all. I can't. It's got to be someone he'd have let."),
      { n: "Akihiko looked at the bag. Then he bent and picked it up. He didn't take it on his forearms like firewood, as he'd carried it home that Saturday with his fists locked shut. He took it by the strap, in one open hand. He settled it on his shoulder like a man going to training.", sfx: 'bag' },
      T('akihiko', 'neutral', "He hated being carried. Sixty-eight years old and he'd take the stairs with a cracked rib before he'd let you hold the door."),
      N("They went up through Port Island in the dark, the four of them and the bag. The one a block behind kept to the other side of the street. At the station steps Akihiko shifted the strap, and something inside the canvas moved, softly, like sand settling in a sock. He stopped walking until it was still."),
      { place: 'Gekkoukan High · Courtyard', time: "The Moon's Hour", bg: 'eqx-courtyard-well-night', music: 'night', soft: true },
      N("He went down the rope one-handed, with the bag against his back. He wouldn't let Yunjin take it at the top or Solar take it at the bottom."),
      FIELD,
      N("It was the last place in the row. The earth there was trodden in two marks, a shoulder's width apart, one a little ahead of the other. An old man had stood there on the twentieth of January with his weight on his back foot and his fists up, and had not sat down."),
      { n: "Akihiko knelt. He set the bag upright between the two marks, and turned it so that the name faced the foot of the rope. Solar laid the two halves of the flower across the top of it, stem to stem. They stopped pulling. They were only something broken that somebody had put back the way it went.", sfx: 'bag' },
      C(O("(Stand back. Give him the place.)", [
          N("She stepped back, to where Yunjin was. Akihiko stayed on his knees a while. Then he put his hand on the bag. Flat, and easy, a boxer's hand on his trainer, the way he'd put it on a shoulder on the twelfth of March."),
          N("Nothing cracked. It was canvas, and what was in it. He left the hand there.")
        ]),
        O("He'd have told you to get up.", [
          T('akihiko', 'happy', "He'd have told me I was dropping my left. He told me that at the funeral for his own brother."),
          N("He got up. He put his hand on the bag as he did it, flat and easy, a boxer's hand on his trainer. Nothing cracked.")
        ])),
      T('akihiko', 'neutral', "{_Seconds out, old man._}"),
      N("He said it as it was said at the gym, briskly, to clear the ring. He stood a moment longer. Then he opened and closed his hand twice at his side, and found that it did both, and went to the rope."),
      { flag: 'eqx-bari-kanda' }
    ]),

    WALK('bunkichi', 'his sleeve', 'Iwatodai Strip Mall · Bookworms', { bunkichi: 'Bunkichi', mitsuko: 'Mitsuko' }, [
      { place: 'Iwatodai Strip Mall · Bookworms', time: "The Moon's Hour", bg: 'eqx-bookworms-backroom', music: 'tender' },
      { n: "The bell over the door still worked. The heater was on. He was asleep in the big chair with the cushion tied to it, in his temple coat, with his glasses pushed up into what was left of his hair. On the counter the melon bread sat on its saucer with one bite out of it. The sugar on it hadn't dulled.", sfx: 'chime' },
      N("Mitsuko sat on the low stool beside him, very straight, in the cardigan with the pearl buttons. She had his cuff in her fist, on her knee. She'd had it there for three weeks. She'd run the till with the other hand."),
      N("The flower leaned out of Solar's fingers toward the door they had just come in by. The old man's eyes opened."),
      T('bunkichi', 'neutral', "Is it the persimmon? Has somebody come about the tree?"),
      T('yunjin', 'neutral', "No, grandfather. I've come to walk you home. Down. Where you were."),
      T('bunkichi', 'neutral', "Ah. Yes. I thought I'd left something on. I've had that feeling since I sat down."),
      { n: "He got his hands onto the arms of the chair. He rose. He was a small man, and it took him a while, and when he was up Mitsuko was up with him, with her fist still shut on the cuff of the temple coat.", sfx: 'creak' },
      T('mitsuko', 'neutral', "No."),
      N("She said it to Yunjin, quite pleasantly, the way she would have told a salesman that they didn't need any."),
      T('mitsuko', 'neutral', "I know what you are, dear. I know what that is in her hand. I went down that rope myself in January, in my house shoes. I know exactly which way it points."),
      T('mitsuko', 'neutral', "I didn't ask for him. I've told everyone who's come through that door. But I had forty-nine years of him, and then a month of none, and I've had three weeks of him asleep in that chair asking after a tree. Not tonight."),
      T('bunkichi', 'neutral', "Mitsuko. The young ladies have come all this way."),
      T('mitsuko', 'neutral', "Then they can go all the way back. Sit down, you old fool."),
      N("He looked at Yunjin over his wife's head. It was a look of perfect apology, and of a happiness so simple that it was hard to stand in front of. He'd have gone. He would have gone that minute, gladly, like a boy called in from the garden. He sat down."),
      C(O("(Leave the flower with her.)", [
          { n: "There was a water glass on the counter by the saucer. Solar put the stem in it. The flower turned at once, the whole white head of it, and pointed at the floorboards, and stayed.", sfx: 'glass' },
          N("Mitsuko watched it turn. Her free hand came up, and touched one petal, and went back to her lap.")
        ], 'eqx-s6-b-flower-left'),
        O("We'll come back.", [
          T('mitsuko', 'neutral', "I expect you will. You're a good girl. Leave that here, then, so I'm not wondering where it is."),
          { n: "There was a water glass on the counter by the saucer. Solar put the stem in it. The flower turned at once, the whole white head of it, and pointed at the floorboards.", sfx: 'glass' }
        ])),
      T('yunjin', 'neutral', "I only walk the ones who are walking. I'm not going to take him off you."),
      T('mitsuko', 'neutral', "No. I know you're not."),
      T('mitsuko', 'neutral', "When he goes, {_he'll not go by himself_}. That's all I'll say about it tonight. You might bear it in mind."),
      { n: "The bell rang them out. Through the window, as they went, she could see the two of them in the heater's light: the old man asleep again already, and the old woman upright on her stool, and between them a fold of dark cloth in a fist, and on the counter a white flower pointing straight down.", sfx: 'chime' },
      N("Haechan was across the road, on the steps of the shut pharmacy. He looked at the two of them coming out with nobody between them, and at Solar's empty hands. He didn't ask. He got up and fell in a block behind, as he did on the nights when it worked."),
      { flag: 'eqx-bari-bunkichi' }
    ])
  ];
})();
