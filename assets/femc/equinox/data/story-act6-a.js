/* DO NOT OPEN (Kat): Act VI spoilers.
   Persona 3: Equinox · Act VI "the held spring" · PACKET A, "the gifts" (Mon 3/7/2011 → Thu 3/17/2011).
   Written Dec 16 2026 from DO-NOT-OPEN-equinox-act6-bible.md §12 (Packet A) with the build notes' data shapes.
   Loaded by femc-equinox-game.html (the engineer wired it Dec 16; dates with a year work through core.js onDay / keyed). Format: events as assets/femc/game/core.js documents, scene lines as assets/femc/game/scene.js.
   Every event here is gated `flag: 'eqx-s6-begun'` and every date carries its year.

   THE HANDOFF (A0): already placed in endings.js by the engineer (Dec 16). `window.FEMC_EQX_ACT6_HOLD` below is the same
   five lines, kept as the writer's copy (nothing reads it): after card('sun and moon'), inside { ifFlag: 'eqx-spring-open' }. The three narration lines are the bible's fixed wording (§6): don't reword them.
   It sets eqx-s6-begun and ends on the build file's new "don't end" line { end: null }.

   EVENTS (18), in calendar order:
     eqx-s6-fourth-waking   Mon 3/7  early    consumes  act card VI; her room, the lounge at breakfast. Sets eqx-s6-day1;
                                                        cosmetic eqx-s6-b-hands (she held her hand out beside his).
     eqx-s6-gifts-town      Tue 3/8  after    consumes  mingle, pick 3 of 5. Sets eqx-s6-saw-hata / -nozomi / -bridge /
                                                        -books / -hanne for the rooms picked.
     eqx-s6-over            Tue 3/8  evening            the harbor. Sets eqx-s6-over.
     eqx-s6-tea             Tue 3/8  late               the Velvet Room (Solar alone, as always). Sets eqx-s6-theo-tea.
     eqx-s6-fourth-fortune  Wed 3/9  after    consumes  Naganaki Shrine. Reads eqx-kim-r1-fortune. Sets eqx-s6-fortune-read.
     eqx-s6-door            Wed 3/9  evening            the courtyard. Sets eqx-s6-seam.
     eqx-s6-first-climb     Thu 3/10 evening  consumes  the Still Hour; a short scripted fight. Sets eqx-s6-climbed.
     (Fri 3/11: no event, a free day of climbing.)
     eqx-s6-first-stilled   Sat 3/12 after    consumes  the gym door. Sets eqx-s6-stilled-seen.
     eqx-s6-apron           Sat 3/12 evening  consumes  the Oka house. Sets eqx-s6-apron.
     eqx-s6-household       Sun 3/13 after    consumes  mingle, pick 3 of 5. Sets eqx-s6-awake-lounge / -kitchen / -girls /
                                                        -roof / -guesthouse for the rooms picked (the other two: 3/21, Packet B).
     eqx-s6-eve             Sun 3/13 late               the guesthouse roof. Reads dating('haechan'). Sets nothing.
     eqx-s6-white-day       Mon 3/14 after              the lounge. Reads dating() for all six. Sets nothing.
     eqx-s6-0314            Mon 3/14 evening  consumes  OPERATION 1 (forced). Sets eqx-s6-awakened, joined-chaewon, joined-sakura,
                                                        joined-kazuha, joined-eunchae, eqx-s6-sixstrands; the minigame's own
                                                        flags under eqx-s6-mg-dance (read back as eqx-s6-mg-dance-won, cosmetic).
     eqx-s6-roof            Mon 3/14 late               the guesthouse roof. Sets eqx-s6-remember.
     eqx-s6-counting        Tue 3/15 early              the dorm kitchen. Sets eqx-s6-hc-watching.
     eqx-s6-board           Tue 3/15 evening            the command room. Sets eqx-s6-briefed.
     eqx-s6-night-side      Wed 3/16 evening            the Still Hour. Sets eqx-s6-nightside.
     eqx-s6-mutatsu         Thu 3/17 evening            Club Escapade. Sets eqx-s6-mutatsu.

   FLAGS READ from the built game: the romance / kiss lists (KISS, dating(), copied from story-act5.js, which keeps them
   local), eqx-kim-r1-fortune, eqx-kept-hyein (never set on this route; guarded anyway).

   RULES KEPT (bible §1, §3, §4, Packet A notes): six, not five, and Solar is one of them, the one in the middle, the
   brightest thing on the field; the place they came from has no name and no line gives it one; before the 3/14 scene
   nobody knows anything and counting is the only tell; Haechan knows nothing all packet (his 3/15 tell is something he
   noticed about himself and doesn't like); gifts are Personaverse wounds only; the line "You don't have to." is only ever
   spoken by somebody who took a gift, a half tone off their own voice; gore lands on the stilled and the already dead only;
   the Velvet Room is Solar's alone; Hanne has no speaker lines; Mrs. Oka has no portrait and no line; American spelling.

   // NEEDS (art, data and hooks that don't exist yet; each is also marked at its line):
     BG   eqx-station-steps-day        the Iwatodai Station steps by day (stand-in: eqx-station-steps-overhang)
     BG   eqx-gym-door-day             the Port Island gym door by day (stand-in: eqx-gym-door-night)
     BG   eqx-courtyard-seam           the courtyard with the rope going up into a seam in the sky (stand-in: eqx-courtyard-well-day)
     BG   eqx-sky-noon-1               The Sky · The Noon Side ↑1 (stand-in: eqx-well-shaft)
     BG   eqx-sky-stage                The Sky ↑20, the stage (stand-in: eqx-well-shaft)
     BG   eqx-sky-night-21             The Sky · The Night Side ↑21 (stand-in: eqx-well-shaft)
     BG   held-light versions of eqx-harbor and eqx-kirijo-guesthouse-roof-night (midnight, noon); the built ones are used
     CG   eqx-s6-fourth-waking, eqx-s6-fourth-fortune, eqx-s6-salt, eqx-s6-apron, eqx-s6-on-purpose, eqx-s6-six-dance
     SUMMON ids (scene.js { summon } needs art entries in config.js `art`): samseung-halmang, ame-no-uzume, benzaiten,
          gameunjang-agi, bari-returned, haenim-ascendant
     BATTLE eqx-s6-first-climb (kind 'story': three Granted, Lv 56) and op eqx-s6-0314 (The Encore, Lv 60, second form)
     MINIGAME the booth game with Kat's chart for the six's dance (opts.song 'antifragile', Kat Dec 18; chart empty until she records it)
     ENGINE { end: null } (the handoff), "The Still Hour" as a time label, year-aware dates
     SPEAKERS without portraits (cast names only): hata, nozomi, kanda, mutatsu, barman (kubo, ishida, bunkichi, mitsuko exist)
     MUSIC moods used are existing ones; the battle theme's debut on 3/14 is wired (Dec 18: mood 'core', battles 'eqx-core'; the final op plays 'eqx-sky')

   [INVENTED — confirm] (small things this file made up to fill the bible's beats):
     Mitsuru's board line "SUN: 61° OVER THE BRIDGE. UNCHANGED." and her protractor; Junpei's new page "ODDS ON SUNSET";
     Mr. Hata waves with his whole arm and told Shinjiro the baseball scores through the curtain; Nozomi's tray (four burgers, wrapped, in a square);
     Sakai's thermos on the bridge; Bunkichi's melon bread on the counter with one bite out of it; Hanne's case shut;
     the harbor machine's milk coffee; Theodore's seven sugars; the fourth fortune is plain white paper with no number and no shrine stamp;
     Solji lying flat on the shrine bench; Kanda-san's key back on its nail and his phrase "seconds out";
     Ken's tin is the ¥1,480 one with the gold lid and he saved for it since January; the Oka table's sixth cushion is new;
     Hyein hoarse since the rope on 2/18 (if she wasn't kept in January); Aigis measuring her own hand at 36.5 degrees;
     Minji's tape reading 00:00:00:01; the Sky's stage has six marks of blue tape and the audience is seats with coats on them;
     each girl's fragment on 3/14 (a shore, a roof, a room with tape, a stair, a line); Chenle's recording file "one note.wav";
     Mitsuru's rule written as "TAKE NOTHING YOU DID NOT ASK FOR." (and "THIS INCLUDES TEA."); Haechan's sight line from the
     bike shed and his taped receipts; Mitsuru's list of the dead is the cream card from the memorial; the Night Side is black
     water under fixed stars, the moon caged in its own rays, and the Usher's lantern casts light there; the barman's "last one";
     Mutatsu's gift is his wife and son at the corner table, as they were when they left (they're alive, in Osaka; the son is 25).
   A16 also reads this file's own eqx-s6-awake-lounge (Junpei's answer about his page). */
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

  /* ── A0 · the hold ── the insert for endings.js (engineer: place after card('sun and moon'), inside eqx-spring-open).
     The three lines are fixed wording. */
  window.FEMC_EQX_ACT6_HOLD = [
    N("The card stayed up a long time. Long enough to notice the light on it hadn't changed."),
    N("She woke a fourth time."),
    N("In a room at the end of a second-floor hall, with the curtains open, and the sun exactly where it had been."),
    { flag: 'eqx-s6-begun' },
    { end: null } // NEEDS: the build file's "don't end" line
  ];

  /* ── A1 · Mon 3/7/2011 · the fourth waking ── */
  E.push({ id: 'eqx-s6-fourth-waking', date: '3/7/2011', slot: 'early', flag: GATE, consumes: true, title: 'the fourth waking',
    place: 'Iwatodai Dorm · Solar’s Room', time: 'Morning',
    cast: { solar: 'Solar', haechan: 'Haechan', mitsuru: 'Mitsuru', yukari: 'Yukari', junpei: 'Junpei', akihiko: 'Akihiko', fuuka: 'Fuuka', aigis: 'Aigis', ken: 'Ken', shinjiro: 'Shinjiro' },
    scene: [
    { place: 'Iwatodai Dorm · Solar’s Room', time: 'Morning', bg: 'eqx-solar-dormroom-day', music: 'eerie' },
    { act: { numeral: 'VI', title: 'the held spring' } },
    { n: "She opened her eyes and there was snow on a sill, a gray square of it, and a radiator ticking, and she shut them again because it wasn't cold enough to be true.", sfx: 'tick' },
    N("She opened them and it was a ceiling with a water stain shaped like a boot and the sound of the sea being dragged back over stones somewhere below the window, before light, and that wasn't it either. That one she held on to for a second longer than she should have."),
    N("She opened them a third time and got glass, a front door's worth, and a small white dog's breath fogging the bottom of it, and then the dog was gone and the glass was only her own window with the curtains open, and a desk, and a blazer on the back of a chair, and the room stayed."),
    // CG: eqx-s6-fourth-waking — Solar sitting up in her narrow dorm bed in a wash of flat white noon light from the open curtains, one hand in her hair, the blazer on the chair, the alarm clock on the desk reading 6:02; everything in the room has a short hard shadow under it except her. Equinox style, quiet, wrong.
    { cg: 'eqx-s6-fourth-waking' }, // art wired Dec 18
    N("The alarm clock said two minutes past six. The light on the wall said noon. It lay across the desk in a hard white bar with no gold in it at all, the kind of light that belonged to the top of a day, to lunch, to the hour when the courtyard had no shade and everybody ate standing up; and it was on her wall at six in the morning as if it had been there all night, which, she understood slowly, sitting up, it had."),
    N("She'd gone to sleep with it there. She remembered that now. She remembered thinking she ought to get up and close the curtains and not doing it, because Saturday had taken everything she had and there'd been nothing left over for curtains."),
    N("Saturday. The field. The rope. Two lights going up it past everything, hers and his, and then the long way back with her hands empty and every person she loved alive at the top of a well. She waited for the rest of it. The door. The goodbyes at the gate, forty people and three directions, the part where she'd woken somewhere else."),
    N("It didn't come. There was the field, and then there was a card with two words on it held up in front of her for a very long time, and then there was this."),
    { cg: null },
    { n: "Her bag was by the door where she'd packed it on the first. Somebody was running a tap down the hall. Somebody else, further off, was laughing at something in the particular helpless way that meant Junpei had done it on purpose. The whole house smelled of rice and of Shinjiro's miso, the dark one, the one he only made when he was in a good mood and would deny being in.", sfx: 'drip' },
    N("Nobody had gone. That was the first thing."),
    N("The second, which took her the length of the stairs to get to, was that nobody down there sounded like they thought they should have."),
    { place: 'Iwatodai Dorm · Lounge', time: 'Morning', bg: 'eqx-iwatodaidorm-livingroom', music: 'tender', soft: true },
    N("Every chair was full. They'd pushed the two tables together the way they had for the last supper on Thursday and never pulled them apart, and there was somebody in every seat and three people on the arm of the sofa and Ken on the floor with his back against Koromaru's empty cushion, and the noise of it hit her at the bottom step like opening an oven."),
    T('junpei', 'happy', "{^She LIVES.^} Somebody tell the kitchen. Somebody tell the kitchen she lives and she looks like she slept in a hedge."),
    T('yukari', 'happy', "Ignore him. Sit. There's a bowl with your name on it, literally, Fuuka did labels, I don't know why."),
    T('fuuka', 'flustered', "It seemed organized."),
    N("There was a bowl with her name on it. There was a place between Yukari and the window, kept, with a cushion somebody had put there for her. She sat down in it. Shinjiro came through from the kitchen with the pot in both hands and a dish towel over his shoulder and put it on the table without looking at anybody, and Akihiko, without being asked, started passing bowls up the line to him, one after another, like a man who'd done it a thousand mornings and intended to do it a thousand more."),
    T('shinjiro', 'neutral', "Eat it hot. I'm not doing it twice."),
    N("It was the best miso she'd ever had. She noticed that the way you notice a stair that isn't there. He was a good cook. He'd always been a good cook. This was something else: every piece of tofu the same size, the scallion cut so fine it floated, the salt exactly where her tongue wanted it before she'd known she wanted it. Shinjiro tasted his own, standing, and looked at the spoon for a moment afterward as if it had said something to him."),
    { n: "By the far wall Mitsuru was at the whiteboard. She had the board from the command room down here, the old one, VISITORS down one side and ARRIVALS down the other and a year of dates beside the names like flights; and across the top of it, above everything, she was writing a new line in her square hand with a ruler held under the letters.", sfx: 'scratch' },
    N("*MON 3/7/2011. SUN: 61° OVER THE BRIDGE. UNCHANGED.*"),
    N("She had a protractor. A real one, a clear plastic half-moon from somebody's pencil case, and she held it up to the window at arm's length with one eye shut, the way you'd sight down a rifle, and wrote the same number she'd evidently written yesterday, because the smear of yesterday's was still there under the fresh ink."),
    T('mitsuru', 'serious', "Forty-two hours. It has not moved a degree in forty-two hours. I checked at midnight. It was noon at midnight."),
    T('akihiko', 'neutral', "I ran at five. Full sun. I've got a tan line from a morning run in March."),
    T('junpei', 'happy', "Which is why, ladies and gentlemen, the book is OPEN."),
    { n: "The frog book came out of his back pocket and down onto the table between the pickles and the rice. A fresh page. He'd ruled it himself, badly. *ODDS ON SUNSET*, it said across the top, and under it the days of the week, and beside each of them a number, and beside Monday a small drawing of the sun wearing sunglasses.", sfx: 'set-down' },
    T('junpei', 'happy', "Tonight's four to one. Tuesday's three. If it goes down on Wednesday I clean up, because nobody's taking Wednesday, because Wednesday's a coward's day. Senpai. You in? Hundred yen."),
    T('mitsuru', 'neutral', "I don't gamble on celestial mechanics, Iori."),
    T('junpei', 'happy', "That's a yes on Thursday. Putting you down for Thursday."),
    N("People laughed. It was a good laugh, a full table of it, and Solar laughed too, a beat late, with her spoon halfway up. Nobody was frightened. She kept looking round the table for the person who was and finding only people who'd slept well."),
    T('solar', 'neutral', "Is nobody going to say it?"),
    T('yukari', 'neutral', "Say what?"),
    T('solar', 'neutral', "We were going home. Saturday. Everybody packed."),
    N("It didn't land the way she'd thought it would. Yukari tipped her head. Fuuka looked at Aigis, and Aigis looked back at her, pleasantly. At the end of the table Ken said *oh, the door*, in the voice of somebody remembering a dentist's appointment."),
    T('yukari', 'happy', "The door's being weird. Elizabeth's up at the school with it. She said give it a day. Honestly? I'm not mad about a day. I slept nine hours. When did any of us last sleep nine hours?"),
    T('aigis', 'happy', "I have been in standby for nine hours and eleven minutes. It was very restful. I did not know standby could be restful."),
    T('fuuka', 'happy', "It's so quiet. I keep noticing how quiet it is. I think I'd forgotten what my own head sounded like."),
    N("They finished. It took a long time, and nobody hurried it, and the light on the table never moved off the soy sauce. When the bowls were empty Solar stood and started stacking them, because it was her morning on Hanni's rota and had been every Monday since April, and her hands knew where the big tray lived without asking her."),
    { n: "Yukari's hand came down on the top bowl. Lightly. She was smiling.", sfx: 'plate' },
    T('yukari', 'happy', "{%You don't have to.%}"),
    N("It was Yukari's voice. It was almost Yukari's voice. It came out of her mouth a half tone under where she lived, level, with none of the breath she put in front of everything, the way a recording of a person is that person and not; and the hair went up on Solar's arms before she'd worked out why."),
    N("Then Yukari blinked, and took her hand back, and looked at it."),
    T('yukari', 'surprised', "...Sorry. What did I say? I was going to say it's your turn and I'm not covering for you. Go on. Go. I've got nail polish on."),
    C(O("(Wash them. All of them. Yourself.)", [
        { n: "She washed them. Every bowl. The water ran hot the second she turned the tap, without the usual thirty seconds of groaning from the pipes, and the dish soap was full that had been down to a rind on Thursday, and she scrubbed each one until it squeaked, harder than it needed, because her hands wanted something to push against and the morning wasn't giving them anything.", sfx: 'drip' },
        N("When she set the last one in the rack she looked for her own shape on the tiles behind the sink, out of habit, the gray one that always leaned there while she did this. There was the rack's. There was the tap's. She dried her hands and didn't look again.")
      ]),
      O("What do you mean, I don't have to?", [
        T('yukari', 'neutral', "I don't know. I didn't mean anything. It just came out. Like when you say thank you to a vending machine."),
        N("She laughed at herself. She went back to her tea. Solar took the bowls through, and the kitchen tap ran hot the second she touched it, and the soap was full, and she washed every one of them by hand with the dishwasher standing open and empty beside her.")
      ])),
    N("He was in the kitchen doorway when she turned round. He'd been at the table the whole time, at the far end by the parents' side, eating like he was being paid for it; she'd seen the top of his head and nothing else. Black hoodie. Bare feet. A can of coffee from the machine in the hall, and a second one, which he held out."),
    T('haechan', 'neutral', "Okay, so. Stupid question."),
    T('haechan', 'neutral', "Is it bright in here? To you. Like, wrong bright. Dentist bright."),
    N("Something in her chest that had been held very tight since the top of the stairs let go a quarter of an inch."),
    T('solar', 'neutral', "It's noon."),
    T('haechan', 'smirk', "It's six-forty. I looked. I looked at four different clocks, I've been up since three looking at clocks like a guy in a movie. Everybody keeps telling me it's nice out."),
    T('haechan', 'neutral', "It's jet lag. That's what I'm going with. I've got jet lag. I didn't fly anywhere. I haven't been on a plane in either of my lives since I was nine, so it's jet lag from some third guy. Some guy who travels for work. His body clock's all over the place and he's put it on my tab."),
    N("He drank some of his coffee. He looked at the bar of light on the kitchen floor and then, without making anything of it, he moved his foot out of it."),
    T('haechan', 'neutral', "Also. Don't laugh. I tried, this morning. On the roof. I did the whole thing, I stood there like an idiot, I said his name."),
    T('haechan', 'neutral', "Nothing. Not even the feeling you get before nothing. You?"),
    N("She hadn't tried. She tried now, standing by the sink with a wet dish towel in her hand: reached inward for the place where a veiled woman had stood for two years with her bells not ringing, the warm weight at the back of everything."),
    N("There was a room there. It was clean, and swept, and {_nobody was in it_}."),
    C(O("(Hold your hand out, palm up, next to his.)", [
        { n: "She put the dish towel down and held her hand out, flat, in the bar of light. After a second he put his beside it. His left, with the line across the palm. Two hands, open, on a Monday, with nothing in either of them, and the light so white on both that she could see the small scar at the base of his thumb from the time he'd tried to open a can of peaches with a key.", sfx: 'cloth' },
        T('haechan', 'smirk', "Yup. That's a hand. That's two hands. I don't know what I thought we'd find."),
        N("He didn't take his away first. Neither did she. It was the only thing all morning that had cost anybody anything, and she stood in it.")
      ], 'eqx-s6-b-hands'),
      O("Nothing. She's just gone.", [
        T('haechan', 'neutral', "Yeah. Him too. I mean, that was the deal. We knew that was the deal. They went up, we came down, everybody lives."),
        T('haechan', 'neutral', "I just thought it'd feel more like something got taken and less like I left the stove on.")
      ])),
    T('haechan', 'neutral', "Anyway. I'm sure it's fine. Forty people think it's fine and one guy with imaginary jet lag doesn't, I know how that math goes."),
    { s: 'haechan', f: 'smirk', t: "Drink that. It's cold. I got it from the machine and it came out before I put the money in, so technically it's stolen, so technically you're an accessory.", sfx: 'can' },
    N("He went back to the table. She heard Junpei put him down for Tuesday. She stood a while longer with a can of coffee she hadn't paid for sweating in her hand, in a kitchen with no morning in it, and through the window over the sink the sun sat above the bridge exactly where Mitsuru had ruled it, white as a plate, and did not come one hair closer to the roofs."),
    { flag: 'eqx-s6-day1' }
  ] });

  /* ── A2 · Tue 3/8/2011 · the dead, in town ── mingle, pick 3 of 5 */
  E.push({ id: 'eqx-s6-gifts-town', date: '3/8/2011', slot: 'after', flag: GATE, consumes: true, title: 'nice out',
    place: 'Iwatodai', time: 'Daytime',
    cast: { solar: 'Solar', haechan: 'Haechan', akihiko: 'Akihiko', mitsuru: 'Mitsuru', yukari: 'Yukari', fuuka: 'Fuuka', junpei: 'Junpei', hata: 'Mr. Hata', nozomi: 'Nozomi', kubo: 'Kubo', ishida: 'Ishida', bunkichi: 'Bunkichi', mitsuko: 'Mitsuko' },
    scene: [
    { place: 'Iwatodai Dorm · Lounge', time: 'Daytime', bg: 'eqx-iwatodaidorm-livingroom', music: 'eerie' },
    { n: "Akihiko came back from his run at eleven and didn't take his shoes off. He stood on the step inside the front door with his hand on the frame, not out of breath, and looked at the lounge as though he'd come in to say something and found the room too full to say it in.", sfx: 'steps-wood' },
    T('akihiko', 'serious', "The gym's open."),
    N("Nobody looked up but her and Mitsuru. Junpei was asleep on the sofa with the frog book on his face."),
    T('akihiko', 'serious', "The shutter's up. The lights are on. I ran past it and I kept running, because I thought, somebody's bought the lease, good, and then I got as far as the bridge."),
    T('akihiko', 'neutral', "You should come and look at the town. I'm not going to describe it. I'd like somebody else to look at it and tell me what it is."),
    { n: "So they went, in the end, in ones and twos, the ones who'd put their cups down when he spoke: Mitsuru with her notebook, Yukari because Mitsuru was going, Haechan because he'd been standing in the hall with his shoes already on. The street outside was full of people. That was all, at first. A Tuesday's worth of people in a white noon, walking slowly, the way a town walks on the first warm day; a woman watering a box of pansies that had come up a month early; two old men on the bench by the bus stop with their faces turned up into the light like cats.", sfx: 'clink' },
    N("It took her a block to see that she knew some of them. And another, colder, to remember from where."),
    ...(() => {
      const ROWS = [
        { t: "(The hospital, with Akihiko. The fourth floor windows.)", flag: 'eqx-s6-saw-hata', then: [
          { place: 'Tatsumi · Kirijo Ward', time: 'Daytime', bg: 'eqx-hospital-outside', music: 'eerie', soft: true },
          { n: "Akihiko stopped on the far pavement, across from the ward block, at the place where the bus let you off. He'd stood on this spot all last winter with a bag of oranges. He didn't point. He just stopped, and looked up, and waited for her to find it.", sfx: 'steps-concrete' },
          N("Fourth floor. Third window from the end. The one beside the bed that had been Shinjiro's. There was a man in it in pale blue hospital pajamas, small, bald, with his walking frame parked beside him and both hands on the sill, looking down at the street with enormous interest."),
          N("He saw them. His whole face opened. He waved: not with his hand, with his arm, from the shoulder, the way you wave a train out."),
          T('akihiko', 'sad', "Mr. Hata. Next bed. He used to tell Shinji the baseball scores through the curtain when he was under. Every night. Three months of baseball scores to a guy in a coma."),
          T('akihiko', 'sad', "April tenth. They made the bed up while we were at school."),
          { n: "The window came up. It stuck, and he fought it, cheerfully, and got it a hand's width open, and put his mouth to the gap.", sfx: 'creak' },
          T('hata', 'happy', "The tall boy! Is he eating? {^Tell him the Swallows took both!^} Tell him I said!"),
          N("His voice carried down four floors as if he were across a table. Akihiko's arm came up. It came up on its own, she watched it happen, and he waved back, from the shoulder, and his mouth was doing something that was most of a smile."),
          T('akihiko', 'neutral', "...He looks well. Doesn't he? He looks really well."),
          C(O("He looks like he did in April.", [
              T('akihiko', 'serious', "Yeah. Exactly like. {.That's the part.}."),
              N("Up in the window Mr. Hata had gone back to watching the street. He didn't shift his weight. He didn't scratch his nose. He stood with both hands on the sill and his face tipped down, delighted, and a pigeon walked the whole length of the ledge in front of him and he never turned his head to follow it.")
            ]),
            O("(Wave back.)", [
              N("She waved. He saw it and waved again, twice as hard, and called down something about bringing the tall boy at visiting hours, there was jelly on Tuesdays. Then he settled his hands back on the sill in the same two places, to the inch, and went on looking at the street; and a pigeon walked the whole length of the ledge in front of him and he never turned his head to follow it.")
            ])),
          N("They stood there until the bus came and went. He was still at the window when they left. He would be at the window, she thought, at four, and at nine, and at whatever this town was going to call midnight, with the same white noon on his scalp, perfectly happy.")
        ] },
        { t: "(Wild-duck Burger, with Yukari.)", flag: 'eqx-s6-saw-nozomi', then: [
          { place: 'Iwatodai Strip Mall · Wild-duck Burger', time: 'Daytime', bg: 'eqx-wilduckburger', music: 'eerie', soft: true },
          N("The lunch rush was in, and loud, and the fryer smell came out to the stairs to meet them. Yukari was three steps ahead and talking about nothing, about whether they'd get a booth, and then she wasn't."),
          N("The corner table. The one by the window with the wobble that nobody took. A boy sat at it in a Gekkoukan blazer a size too small across the shoulders, round, pink, his hair combed flat with water, with a tray in front of him and his hands folded on the edge of it like somebody waiting for grace."),
          N("Four burgers. Wrapped. In a square. A large fries, upright, every fry in it standing. A shake with the paper still on the straw."),
          T('yukari', 'surprised', "That's—"),
          T('yukari', 'sad', "No. That's not. He was in our year. They did an assembly. I sat through the assembly, Solar, I was two rows behind his mother."),
          N("Nozomi looked up. He recognized them, or the two girls he'd last passed in a corridor in July; he beamed, and lifted one hand off the tray, and set it back."),
          T('nozomi', 'happy', "Takeba-san! And the transfer student! Sit, sit, I'm buying, the Gourmet King is in a generous mood. Have you tried the new one? They've brought back the double. It's exactly how I remember."),
          T('yukari', 'neutral', "...You haven't opened it."),
          T('nozomi', 'happy', "No. Isn't that funny? I ordered everything. I always order everything. And then I sat down and I just thought, well. I'm not hungry."),
          N("He said it with wonder. He said it the way another person would say *I can see* or *it doesn't hurt anymore*; and he smiled down at the four wrapped burgers with real tenderness, like a man looking at photographs of people who used to give him trouble."),
          T('nozomi', 'happy', "I've never not been hungry. Not once. Not when I was full. Do you know what that's like? I sat down at eleven and I've just been sitting here. It's so nice. It's so nice just to sit."),
          C(O("Nozomi. Eat one. For me.", [
              T('nozomi', 'happy', "{%Oh, you don't have to worry about me.%}"),
              N("A half tone flat. Yukari's hand found Solar's sleeve under the table edge and closed on it."),
              { n: "He didn't pick one up. He patted the nearest wrapper, fondly, and folded his hands again. The fries stood in their carton. Not one had wilted. The shake, when Solar looked, had no sweat on the cup at all.", sfx: 'page' }
            ]),
            O("(Sit down across from him.)", [
              N("She sat. Yukari sat, on the edge, as if the seat were hot. He told them about the double for a while, the sauce, the ratio, everything about it but the taste. The fries stood in their carton and not one of them wilted. The shake had no sweat on the cup at all. He never once touched any of it, and he never once looked as though he minded.")
            ])),
          T('yukari', 'sad', "I burned a box, you know. In February. A white one. It smelled like this. Like something that was being nice to you."),
          N("She said it on the stairs, going down, quietly, and then she said she was fine and that they should get a booth somewhere else, and they didn't get a booth anywhere.")
        ] },
        { t: "(Moonlight Bridge, with Mitsuru.)", flag: 'eqx-s6-saw-bridge', then: [
          { place: 'Moonlight Bridge', time: 'Daytime', bg: 'eqx-moonlightbridge', music: 'eerie', soft: true },
          { n: "Mitsuru saw them from the foot of the ramp and her stride didn't change. It was the way her stride didn't change that told Solar how hard it had hit.", sfx: 'steps-concrete' },
          N("Three men in dark suits stood at the first pylon, where the walkway widened. One facing the island, one facing the town, one in the middle with a thermos under his arm and an earpiece wire down his collar. Feet apart. Hands folded in front. They'd stood exactly so on the twenty-third of September, at the start of that night; she'd seen how they were at the end of it too, and had spent five months being careful not to."),
          T('mitsuru', 'serious', "{.Ishida. Kubo. Sakai.}."),
          N("She said it under her breath, in the order she'd read it out in a funeral hall in December. Then she walked up to them, because she was Mitsuru, and stopped at the distance an employer stops at."),
          T('kubo', 'neutral', "Kirijo-sama. All quiet. Nothing on the bridge since we came on."),
          T('mitsuru', 'neutral', "And when did you come on?"),
          N("Kubo considered it. He had a broad, pleasant, forgettable face, and thinking moved across it slowly and left no mark."),
          T('kubo', 'neutral', "This morning, I'd say. It's been a long one. Good weather for it."),
          T('ishida', 'happy', "Best post I've ever stood, ma'am. Nobody's come at us. Nobody's even come up and asked the way."),
          N("The third man, Sakai, didn't speak. He was looking at the town side with a small, satisfied frown, a man with nothing to report. The thermos under his arm had a cup for a lid. The cup had never been unscrewed. There was a line of dust in the thread."),
          T('mitsuru', 'sad', "You were under my family's protection. All three of you. That was supposed to run the other way and it did not."),
          T('kubo', 'neutral', "Ma'am?"),
          T('mitsuru', 'neutral', "...Nothing. You've done well. You may stand down whenever you wish."),
          T('kubo', 'neutral', "Oh, we don't have to, ma'am. {%We're all right here.%}"),
          N("It was a courteous voice, and it sat a shade under the one he'd started with. He inclined his head. He turned his face back to the island. None of the three had shifted a foot the whole time she'd stood in front of them, and the short hard shadows under their shoes lay exactly where they'd lain when she walked up."),
          C(O("Mitsuru. Come away.", [
              T('mitsuru', 'serious', "In a moment."),
              { n: "She took out the notebook. She wrote the three names, and the date, and a line under them. Her pen was steady. She stood a moment longer than a moment, with her hair blowing across her face in a wind that didn't move one thread of their jackets, and then she came away.", sfx: 'scratch' }
            ]),
            O("(Stand beside her. Say nothing.)", [
              { n: "She stood at Mitsuru's shoulder, an inch back, where a second would stand. Mitsuru took out the notebook and wrote the three names, and the date, and a line under them, and her pen was steady. The wind off the water put her hair across her face. It didn't move one thread of the three men's jackets.", sfx: 'scratch' }
            ])),
          T('mitsuru', 'serious', "I had their names on a list. I'm certain I did. I keep a list. I'll check it when we're home.")
        ] },
        { t: "(Bookworms, with Haechan.)", flag: 'eqx-s6-saw-books', then: [
          { place: 'Iwatodai Strip Mall · Bookworms', time: 'Daytime', bg: 'eqx-bookworms-backroom', music: 'tender', soft: true },
          { n: "The bell over the door still worked. The shop still smelled of dust and paper and the heater that ran in every season. For the length of time it took the door to swing shut behind them it was just a bookshop on a weekday, and Haechan had already picked up a paperback and was reading the back of it upside down.", sfx: 'chime' },
          N("Then she saw Mitsuko."),
          N("She was sitting on the low stool behind the counter, very straight, in her good cardigan, the one with the pearl buttons. On the big chair beside her, the one with the cushion tied to it, an old man was asleep with his chin on his chest and his glasses pushed up into what was left of his hair. He had his temple coat on. On the counter in front of him sat a melon bread on a saucer with one bite out of it."),
          N("Mitsuko had his sleeve. Not his hand. The cuff of the coat, a fold of it, in her fist on her knee, the knuckles gone the color of the buttons."),
          T('mitsuko', 'neutral', "Solar-chan. Oh, and the handsome one. Come in, come in, don't mind him. He's been asleep since he came through the door. He walked in on Sunday night, sat down, said *is there bread*, and went out like a light."),
          T('haechan', 'neutral', "...Ma'am. That's. Hi. Is that—"),
          T('mitsuko', 'neutral', "It's Bunkichi. Yes. {_I know what he is._} I went down a rope in January to stand next to him in a field, dear, I'm not likely to have forgotten why."),
          N("She said it pleasantly, and low, with her eyes on the old man's face. He breathed. He did breathe; Solar watched his coat rise. It rose the same height every time, and fell, and rose, like something being done for him."),
          T('mitsuko', 'neutral', "I didn't ask for him. I want that understood. I'd made my peace. I had forty-nine years and I'd made my peace and I was going to sell the shop."),
          T('mitsuko', 'neutral', "And then he's in the door asking for bread."),
          T('bunkichi', 'neutral', "...Mitsuko. Is it the persimmon tree? Did somebody come about the tree?"),
          N("He hadn't opened his eyes. He smiled in his sleep, hugely, at something."),
          T('mitsuko', 'neutral', "Nobody's come about the tree. Go back to sleep, you old fool."),
          C(O("You haven't let go of his sleeve.", [
              T('mitsuko', 'neutral', "No. And I'm not going to. I've had two days to think about what happens if I do, and I've decided I don't care to find out."),
              T('mitsuko', 'neutral', "I can run a till with one hand. I did it for a month when he broke his wrist in sixty-eight.")
            ]),
            O("(Buy something. Anything. Put the money in her free hand.)", [
              { n: "She bought the paperback Haechan had been holding upside down. She counted the coins out into Mitsuko's free palm, one at a time, slowly, and the old woman watched each one land as if it were the first ordinary thing that had happened to her since Sunday, and closed her fingers on them, and didn't put them in the till.", sfx: 'coins' },
              T('mitsuko', 'neutral', "Thank you, dear. That one's terrible. He always said so.")
            ])),
          { n: "On the way out Haechan stopped with his hand on the door and looked back at the melon bread. One bite. Two days. The sugar on it still white, the edge of the bite still sharp, as soft as if the baker's van had just pulled away.", sfx: 'door-open' },
          T('haechan', 'neutral', "I'm gonna say one thing and then I'm gonna be normal. That bread should be a rock."),
          T('haechan', 'neutral', "Okay. I'm normal.")
        ] },
        { t: "(The station steps, with Haechan. There's music.)", flag: 'eqx-s6-saw-hanne', then: [
          // BG: eqx-station-steps-day — the wide stone steps outside Iwatodai Station in flat white noon light, no shadows longer than a hand, commuters standing rather than walking, a small figure in a blue coat halfway up with a viola.
          { place: 'Iwatodai Station · Steps', time: 'Daytime', bg: 'eqx-station-steps-day', music: 'mystery', soft: true }, // art: eqx-station-steps-day (Act VI art, wired Dec 18)
          N("They heard it from the overpass. Haechan heard it first. He stopped walking in the middle of a sentence about the bread and turned his head like a dog."),
          T('haechan', 'serious', "{_That's in tune._}"),
          { n: "It was. That was what was wrong with it. A viola, on the station steps, playing the long slow thing she'd played on those steps every night since the autumn, the piece that had always come out of her like water out of a cracked jug, a note and then a gap where a finger wasn't, a slide where a joint wouldn't bend. It came down the stairs now whole. Every note in the middle of itself. No gaps. It was beautiful, and Solar's stomach turned over.", sfx: 'pluck' },
          N("She was halfway up, where she always sat. The blue coat. The case beside her, shut. She had the viola under her chin and her eyes down, and her left hand was on the neck, and there were four fingers on the strings and a thumb behind them, and on the bow five more. Ten. They'd counted them on Saturday night, in the field, with Akihiko's jacket over her, and somebody had said *whole*, and nobody had been able to say how."),
          N("They'd carried her up. {|}Solar had carried her feet."),
          N("People had stopped on the steps to listen. Six or seven of them, with shopping, with briefcases. They stood very comfortably. None of them were going to miss a train."),
          T('haechan', 'neutral', "She's not looking up."),
          N("She wasn't. Hanne had looked up at every footstep for six months, with that flinch, that quick gray glance that asked who and went away again. She played to the stone between her shoes. Her jaw was tight. The strip of blue cloth that had tied the bow to her wrist all winter, because four fingers couldn't be trusted to keep it, was gone, and there was a paler band of skin where it had been, and she held the bow like someone holding a thing they'd been handed by a stranger on a train and couldn't find anywhere to put down."),
          C(O("(Sit on the step below hers, where you always sat.)", [
              N("She sat. The stone was warm. It had always been cold, even in August; it was the cold that had made her bring the green blanket. Hanne's bow didn't falter. But her shoe moved, an inch, on the step, until the side of it was against Solar's hip, and stayed there, pressing, for the whole of the slow part, while her face did nothing at all."),
              N("At the end of the phrase, where there'd always been a missed note, a hole Solar's ear had learned to step over, there was the note. Hanne played it, perfect, and shut her eyes as if she'd bitten something.")
            ]),
            O("Hanne.", [
              { n: "The bow stopped. Not at the end of anything; in the middle of a note, cut. She didn't lift her head. *Not here,* she said, to the step, very low, with her mouth hardly moving, in the careful flat way she kept for things that mattered. *Not in front of them. Come at night. I will tell you what I think of it at night.*", sfx: 'glitch' },
              N("Then she put the bow back on the string and went on from exactly where she'd stopped, and the people on the steps, who hadn't noticed the gap, went on listening.")
            ])),
          { n: "Haechan put a coin in the case's shut lid, on top, because there was nowhere else to put it. It was what he'd done every night he'd walked Solar here. He stood a second with his hand still out.", sfx: 'coins' },
          T('haechan', 'neutral', "I liked it better when she was bad at it. Is that a messed up thing to say? It sounded like her."),
          N("The music followed them all the way back across the overpass. It didn't thin out with distance the way sound does. It was just as close at the far end as it had been on the steps, every note in the middle of itself, like the light.")
        ] }
      ];
      return [{ mingle: { pick: 3 }, choose: ROWS }];
    })(),
    { place: 'Iwatodai Dorm · Lounge', time: 'Daytime', bg: 'eqx-iwatodaidorm-livingroom', music: 'eerie', soft: true },
    N("They came back to a lounge that had heard already. That was the thing about this house: news went through it like heat. Fuuka had her hands round a cup. Ken was sitting very upright on the floor."),
    T('fuuka', 'happy', "Isn't it wonderful? Natsuki called. She saw Mr. Edogawa in the corridor at school. He was putting up a poster. She said he looked so well."),
    T('junpei', 'happy', "Dude at the ramen place says old Tanabe's back on the guesthouse desk doing the crossword. Says he waved. I'm just saying, you guys are being weird about a good thing."),
    N("Akihiko took his shoes off, finally, and lined them up. Mitsuru went straight through to the board with her notebook open. Solar watched her uncap the pen, and look at the top of the board, and stop."),
    N("The line was gone. *MON 3/7/2011. SUN: 61°.* Yesterday's and the smear of the day before's. The top of the board was clean, and white, and shining slightly, the way it shone when Fuuka did it with the spray."),
    T('mitsuru', 'serious', "{_Who wiped this?_}"),
    N("Nobody had. Everybody said so, easily, and went back to what they were doing. Mitsuru stood a moment with the pen. Then she set the ruler under where the line had been and wrote it again, from the notebook, the date and the angle and the word, and under it, smaller, for the first time, a second word."),
    N("*UNCHANGED. AGAIN.*")
  ] });

  /* ── A3 · Tue 3/8/2011 · over ── */
  E.push({ id: 'eqx-s6-over', date: '3/8/2011', slot: 'evening', flag: GATE, consumes: false, title: 'over',
    place: 'Port Island · Harbor', time: 'Evening',
    cast: { solar: 'Solar', yunjin: 'Yunjin', chaewon: 'Chaewon', sakura: 'Sakura', kazuha: 'Kazuha', eunchae: 'Eunchae' },
    scene: [
    { place: 'Port Island · Harbor', time: 'Evening', bg: 'eqx-s6-harbor-held-noon', music: 'eerie' },
    N("She went to the harbor because it was evening and that was where her feet took her in the evening. It wasn't evening. The clock on the customs shed said ten to seven and the sun stood over the bridge where it had stood at breakfast, and the water lay under it as flat and white as a sheet pulled tight."),
    N("The tide hadn't moved. She saw that when she sat down. The wet line on the seawall, the dark band of weed that the water climbed to twice a day, was dry. It had gone pale and stiff, and the sea sat a foot below it, not coming, not going, with a gull on it that might have been painted there."),
    { n: "She heard them before she saw them, five pairs of feet on the concrete, and one of them dragging its heel the way it always did. She didn't turn round. She found she knew, without turning, exactly how they'd be walking: who in front, who a half step out to the side, who last with a camera. She knew it the way she knew the stairs at home in the dark.", sfx: 'steps-concrete' },
    T('yunjin', 'neutral', "You see it too."),
    N("Gravel, and low, and not a question. Yunjin sat down on the wall on Solar's right, close, in Haechan's old jacket with the cuffs turned back, and put two cans of bad coffee down between them out of habit before she'd looked at what her hands were doing."),
    T('solar', 'neutral', "Everybody at the dorm thinks it's nice out."),
    T('sakura', 'neutral', "Everybody at the guesthouse thinks it's nice out. I did a whole segment at breakfast. *Day three of the sun, folks, and it is not blinking.* I got a laugh. I didn't want a laugh."),
    T('kazuha', 'neutral', "The maple by the fifth stone has leaves. Since Sunday. It's March, Solar-ssi. They're the size of my hand."),
    T('eunchae', 'surprised', "And my pictures are broken! All of them! Not broken, they're fine, they're really sharp, that's what's broken! I'll show you, I'll show you later, I have to get the drinks, I said I'd get the drinks."),
    N("She went. The machine was at the end of the wall by the bait shop, the old one with the cracked front that only took hundred-yen coins. Chaewon hadn't sat. She stood in front of the four of them with her notebook shut in one hand and the chrome counter in the other, with her thumb on the lever, in the way she stood before she said something she'd checked."),
    T('chaewon', 'serious', "I need to say a thing and I need nobody to help me say it."),
    T('chaewon', 'neutral', "I count us. You know I count us. Every night at lights out since June. Yunjin, me, Sakura, Kazuha, Eunchae. I click once a head. I look at the window. I write it in the book and I put a tick beside it if the window and the heads agree. I have never once written the tick when they didn't."),
    T('chaewon', 'neutral', "Sunday night I clicked five and the window said {!six!}."),
    N("She held it out. The little glass window, the white numerals. Nobody leaned in. They'd evidently seen it."),
    { s: 'chaewon', f: 'neutral', t: "So I reset it. I clicked five. Six. I had Kazuha do it. Six. I used the spare. Six. I counted out loud with my finger on each of their foreheads like a teacher on a school trip. Five foreheads. Six.", sfx: 'click' },
    T('sakura', 'neutral', "For the record, she pressed quite hard."),
    T('chaewon', 'serious', "And then I got out the doorman's. The big one, from the club. That one doesn't reset. It's got a second dial on the back that just runs, for the life of the thing, that's why he gave it to me, he said a counter you can zero is a counter you can lie to."),
    { n: "She opened the notebook. She didn't need to; she did it the way a person opens a door they already know is locked. A page of dates in three handwritings, hers and hers and hers, and beside every date a five, in ink, and beside every five a tick.", sfx: 'page' },
    T('chaewon', 'neutral', "Two hundred and fifty-five nights. Five a night. The back dial should read one thousand two hundred and seventy-five."),
    T('chaewon', 'sad', "It reads fifteen hundred and thirty."),
    N("Solar did it in her head. It took her longer than it should have, because some part of her had got there already and was standing in the way."),
    T('chaewon', 'neutral', "It's over by two hundred and fifty-five. One a night. Every night. It has said six every single time I've ever pressed it, and I have looked at it, and written five, and ticked it."),
    T('chaewon', 'sad', "I don't make that mistake. I have three people's worth of evidence that I don't make that mistake. So either I've been wrong every night of my life in the same direction, or I've been right, and I've been reading it wrong."),
    N("Nobody said anything. The gull sat on the water. On Solar's right Yunjin was very still, with her hands between her knees, looking at the two cans she'd put down."),
    N("Solar was sitting on her left. She saw it then, the plain geography of it. Every day on this wall for a year Yunjin had sat down with a space on that side, a body's width she kept open with her elbow and never mentioned, and tonight she'd sat down against Solar's shoulder without looking, the way you lean on a wall you've leaned on since you were small. She hadn't moved since. She was breathing like someone trying not to wake a thing up."),
    C(O("Count now. With me here.", [
        { n: "Chaewon looked at her for a long second. Then she zeroed the chrome one, and held it up where they could all see, and clicked. Yunjin. Herself. Sakura. Kazuha. One for the girl coming back along the wall with her arms full. Five. Her thumb came off the lever.", sfx: 'click' },
        N("The window said {!six!}."),
        T('chaewon', 'neutral', "I didn't press for you. I want that on the page. I looked right at you and I didn't press.")
      ]),
      O("Was I in the room? The nights it said six.", [
        T('chaewon', 'neutral', "No. That's what I checked next. You were at the dorm. You were in the Well. Two of the nights you were in the hospital. I have where you were, I have where everybody was."),
        T('chaewon', 'neutral', "It doesn't count the room. I thought it counted the room. It counts something else and the answer's six.")
      ])),
    { n: "Eunchae came back at a half run with the cans stacked up her forearm and her chin on the top one, and tipped them out onto the wall, and they rolled, and Kazuha stopped them with the side of her hand. Milk coffee. The awful kind in the brown can.", sfx: 'can' },
    T('eunchae', 'surprised', "Okay so I put in five hundred. Five coins. I counted because Chaewon-unnie makes me. And I pressed it five times."),
    N("There were {!six!} cans on the wall."),
    T('eunchae', 'neutral', "It just kept going. It did the noise and there was another one. I didn't have another coin. I checked the little door, I thought somebody'd left one, but it was cold. It was the same cold as mine."),
    N("Chaewon didn't click for the cans. She looked at them, and her thumb moved, and she put the counter in her pocket instead."),
    N("They drank them. All six, on the wall, in a row, in the white light, with their feet hanging over water that wasn't going anywhere; and it was the most ordinary thing that had happened since Saturday, and the least. Nobody had bought Solar's. She drank it. It tasted of milk and sugar and tin, and it was exactly as bad as the ones Yunjin had bought her on this wall all year, and she found that she'd have known if it weren't."),
    T('kazuha', 'neutral', "My grandmother would say you don't send back what's been set in front of you."),
    T('sakura', 'neutral', "Your grandmother never met this vending machine."),
    { n: "Yunjin laughed, once, down in her chest. It was the only other sound she made. When the cans were empty she stacked them, all six, one inside the next as far as they'd go, and held the stack a moment, and her eyes went left, to Solar, and stayed a second too long, with a look Solar had seen on her exactly once before, at a barre in a studio in Songdo when someone asked her who she was saving the end of the line for.", sfx: 'can' },
    T('yunjin', 'neutral', "{.Don't ask me yet, Sol.}."),
    N("She hadn't been going to. She hadn't known there was anything to ask. But she nodded, and Yunjin breathed out, and leaned back against her shoulder, and the six of them sat on the wall until the customs clock said nine, in a noon that didn't know the difference."),
    { flag: 'eqx-s6-over' }
  ] });

  /* ── A4 · Tue 3/8/2011 · tea ── the Velvet Room is Solar's alone */
  E.push({ id: 'eqx-s6-tea', date: '3/8/2011', slot: 'late', flag: GATE, consumes: false, title: 'tea for two',
    place: 'The Velvet Room', time: 'Late Night',
    cast: { solar: 'Solar', theodore: 'Theodore' },
    scene: [
    { place: 'Iwatodai Dorm · Solar’s Room', time: 'Late Night', bg: 'eqx-solar-dormroom-day', music: 'night' },
    { n: "She shut the curtains that night. They didn't do much. The light came round the edges of them and under the hem in a white line, and through the weave itself, so the whole window glowed like a paper screen with a lamp behind it. She lay with her arm over her eyes and listened to a house full of people sleeping well.", sfx: 'cloth' },
    { n: "There was a door at the foot of her bed. There hadn't been. She knew it without lifting her arm, the way you know someone's come into a room. She'd thought that door was finished with her. She'd thought, on Saturday, watching two lights go up a rope, that it had to be.", sfx: 'glitch' },
    { place: 'The Velvet Room', time: 'Late Night', bg: 'eqx-velvetroom', music: 'mystery', soft: true },
    N("The Room was as it had been. The velvet, the long table, the high-backed chair at the head of it that had been empty since Elizabeth walked out through the wall of it to stand in a schoolyard. It was dim in here. She could have cried at how dim it was. There were shadows under things."),
    N("And there was a tall young man in a bellhop's coat with his back to her, at a side table, doing something intent and clumsy with a teapot."),
    T('theodore', 'happy', "Ah! Good evening. It's you. Do sit, do sit, I've very nearly got it. One warms the pot first. I have warmed the pot. I have warmed it twice, to be certain."),
    N("He turned round. Silver hair, a little flattened on one side. Yellow eyes, wide, pleased. A long face that hadn't yet learned what to do with being looked at. He was holding a cup and saucer in each hand with his elbows out, like a man crossing a river on stones."),
    N("She had stood in a funeral hall in December in front of a photograph of someone else with this face in the edge of it. There had been no body. His sister had taken that somewhere none of them could follow, and come back, and not been delighted by anything for a month."),
    T('theodore', 'happy', "I thought, two. Two cups. I can't think why I thought two; I didn't know you were coming. But I set out two, and here you are, so evidently I was right. I'm very rarely right in advance. It's a lovely feeling."),
    { n: "He put one down in front of her. It rattled, and he steadied it with a finger, and looked at her to see if she'd noticed. The tea was the color of a violin. It smelled of smoke and oranges.", sfx: 'clink' },
    C(O("(Drink it.)", [
        N("She drank it. It was perfect. She knew by now what that meant, and she drank it anyway, because he'd warmed the pot twice."),
        T('theodore', 'happy', "Oh, good. Oh, I am glad. I put in seven sugars. Is that the usual number? My sister never would say.")
      ]),
      O("Theodore. Do you know how you got here?", [
        T('theodore', 'neutral', "Do you know, I've been turning that over. I was standing in front of a door. I'm very good at that. And it was rather a long night, and there was something on the other side that knocked very politely."),
        T('theodore', 'happy', "And then I was here, with the kettle on. I must have been relieved. One is, at the end of a shift. I don't remember the handover, but then I never do.")
      ])),
    T('theodore', 'neutral', "May I tell you something? I shouldn't. It's a private matter. But you have the look of someone who can be told things."),
    T('theodore', 'happy', "{.Somebody asked for me.}."),
    N("He said it to the teapot, with his head ducked, the tops of his ears gone pink."),
    T('theodore', 'happy', "I don't know who. I don't know how I know. But I woke, if one wakes, with the most distinct sensation of having been asked for. By name. Nobody's ever asked for me. My sisters are asked for constantly. I mind things when they're minding something else."),
    T('theodore', 'happy', "It's the nicest thing that's ever happened to me, and I haven't the least idea what to do with it. So I made tea."),
    N("She knew who. She'd carried the request herself, in February, on a card in Elizabeth's slanting hand: *Bring me something of his from the field.* There hadn't been anything of his in the field. That had been the answer. Elizabeth had taken it standing up."),
    N("And somewhere in the days after that, in a courtyard, holding a door, she must have let herself want it once. That was all it took now. You didn't even have to say it."),
    T('solar', 'neutral', "Where's your sister?"),
    T('theodore', 'neutral', "Outside. Imagine. She's left a note. It says {!*Minding a door. Do not touch the clock.*!} I haven't touched the clock."),
    N("He nodded at it. The tall case clock at the end of the Room, the one whose hands had run every which way for two years, forward and back, to whatever hour it was down there. Its face was bare. A white dial, twelve numerals, a small hole in the middle where the hands had been fixed, and nothing else. The pendulum hung straight down behind the glass."),
    T('theodore', 'neutral', "It hasn't any. I looked on the floor. I thought perhaps they'd dropped off. I do knock things."),
    T('theodore', 'happy', "I expect she has them. She'll have taken them to be cleaned. She's very thorough."),
    C(O("You look happy.", [
        T('theodore', 'happy', "I am. I'm entirely happy. I can't find anything the matter with it anywhere, and I've looked; I'm a worrier, you understand."),
        N("He smiled at her over the rim of his cup. He didn't drink. He'd raised it, she realized, three times since she sat down, to exactly the same height, and set it back each time exactly as full.")
      ]),
      O("I'll tell her you made tea.", [
        T('theodore', 'happy', "Would you? Tell her I warmed the pot. She won't believe it. Tell her twice."),
        N("He lifted his cup to her, like a toast. He didn't drink. He'd raised it, she realized, three times since she sat down, to exactly the same height, and set it back each time exactly as full.")
      ])),
    { n: "She stayed until her own cup was empty. He walked her to the door, which he opened with both hands and a good deal of care, and held, standing very straight beside it, like someone who'd been told he was good at that.", sfx: 'door-open' },
    T('theodore', 'happy', "Do come again. I'll set out two."),
    N("In her room the curtains were still glowing. She sat on the edge of her bed with the taste of smoke and oranges going out of her mouth and thought about telling Elizabeth, and what Elizabeth's face would do; and then about not telling her, and what that would make Solar. She didn't decide. Nothing in this town was making anybody decide anything."),
    { flag: 'eqx-s6-theo-tea' }
  ] });

  /* ── A5 · Wed 3/9/2011 · the fourth fortune ── */
  E.push({ id: 'eqx-s6-fourth-fortune', date: '3/9/2011', slot: 'after', flag: GATE, consumes: true, title: 'the fourth fortune',
    place: 'Naganaki Shrine', time: 'Daytime',
    cast: { solar: 'Solar', 'kim-mom': 'Mrs. Kim', 'kim-dad': 'Mr. Kim', 'solji-runners': 'Solji', 'miyeon-strangers': 'Miseon' },
    scene: [
    { place: 'Naganaki Shrine', time: 'Daytime', bg: 'eqx-naganaki-shrine-spring', music: 'tender' },
    { n: "Her mothers were at the shrine. All three of them, on the bench under the plum, with a flask and a bag of tangerines, and Mr. Kim wandering the gravel in front of them with the camcorder up to his eye like a man panning for gold.", sfx: 'steps-grass' },
    N("The plum was in full flower. It had been bare sticks on Friday. Every twig of it was packed white, and none had dropped; there wasn't a petal on the ground."),
    T('solji-runners', 'happy', "There she is. Come here. Come here, let me look at you. You were so funny last night, I've been laughing all morning, I got the hiccups at the bathhouse."),
    N("Solar stopped with one foot on the gravel."),
    N("She'd been at the dorm last night. She'd been on a seawall until nine and then in a room with the curtains shut. She had not seen her mother since the lounge on Monday."),
    T('solar', 'neutral', "...What did I say?"),
    T('solji-runners', 'happy', "Oh, don't make me do it, I'll ruin it. The thing about your father and the parallel parking. With the voices. Miseon-ssi nearly smiled."),
    T('miyeon-strangers', 'neutral', "I did not."),
    N("She was peeling a tangerine in one long strip, the way she did everything, without looking at it. She glanced up at Solar. It was a quick look and a thorough one, the look that had gone over her at a front door every evening of one whole life, counting her fingers, and it went back to the tangerine a shade slower than usual."),
    T('miyeon-strangers', 'neutral', "You ate well. You had thirds. Sit down."),
    N("She sat. There was room for her between two of them, exactly her width. Solji's arm came round her at once and pulled her head down onto a shoulder that smelled of the bathhouse's green soap, and Solar let it, and felt the bench under her as something a long way off."),
    N("It was Solji's back that she noticed. Her mother was leaning on the bench. All the way, with her whole weight, her spine against the slats, loose, like any woman on a bench in spring. Solji hadn't leaned back on anything since November. She'd slept on her side with a pillow wedged behind her. She'd sat on the front four inches of every chair in the dorm for three months, upright as a girl at a recital, and said it was good for her posture."),
    N("And Miseon's sleeves were pushed up. Both of them, to the elbow, for the peeling. Her wrists were narrow and pale and bare. There was no red line round the left one. Solar looked for it the way you put your tongue where a tooth was."),
    N("Mrs. Kim's, too, when she reached for the flask. Smooth all the way round. She had a bangle on it, a thin gold one, where for a hundred days there'd been a seam she kept under her watch strap."),
    T('kim-mom', 'happy', "You've seen. She's seen, look at her face. It was Monday morning. I woke up and I lay there, and I thought, something's different, and it was that nothing hurt."),
    T('kim-mom', 'neutral', "It ached in the cold. I never said. Every morning since they brought us up. You'd put your hand in the sink and it went all the way up your arm like a bell."),
    T('solji-runners', 'happy', "I lay on my back for an hour. Flat. On the floor, like a starfish. Your father thought I'd fallen. I told him, Jaesang, go away, I'm having the best time of my life."),
    N("She did it again now, to show her: slid down the bench until she was lying along it with her head in Solar's lap and her feet on the armrest and her whole back flat on the wood, and shut her eyes, and laughed up into the white branches. Solar looked down at her mother's face, upside down and wholly at peace, and put a hand on her hair, because not to would have been unkind."),
    T('kim-dad', 'happy', "Solar-ya! Stay like that. Don't move. That's the shot."),
    { n: "He'd come round in front of them with the camcorder. The red light was on. He filmed them for a while, three women and a girl and a plum tree, with his mouth open a little in concentration; and then he lowered it, and frowned at the side of it, and flipped the little screen out with his thumb.", sfx: 'beep' },
    T('kim-dad', 'neutral', "Hm. It's doing it again."),
    T('kim-mom', 'neutral', "It's a cheap camera. I told you in the shop."),
    T('kim-dad', 'neutral', "It's not the camera. Look. Solar-ya, look at this, you're young, tell me what I'm pressing wrong."),
    N("He sat down on the end of the bench and held it out between them. A picture the size of a playing card. He ran it back. The plum, the bench, the gravel. Solji sliding down, Miseon's hands on the tangerine, Mrs. Kim reaching for the flask."),
    N("They didn't move."),
    N("They moved. Each of them was somewhere new in each frame; Solji was sitting, then lying, the peel was longer. But there was nothing in between. No blur on the reaching hand. No smear of a sleeve. Three women, perfectly sharp, in one position, and then perfectly sharp in the next, like a row of photographs dealt out one at a time. The plum blossom behind them shook in the wind, soft and continuous, the way film is. They sat in front of it and clicked."),
    N("And in the middle of them, where Solar was, the picture had burned out. A white shape on the bench. A girl-sized hole of pure glare with Solji's head in its lap, as if he'd pointed the lens at a window."),
    T('kim-dad', 'neutral', "You see? It can't get you. It's been like that all week. Every time I point it at you outdoors you come out like a lamp."),
    T('kim-dad', 'happy', "But then, look. This is why I say it's not the camera. Last night. Indoors. Same settings."),
    { n: "He thumbed it back. The numbers in the corner ran down. The picture jumped, and it was a table.", sfx: 'click' },
    N("She didn't know the room. A low table, a long one, laid with more dishes than six people could eat, and a paper door behind it. Her parents, all six of them, down both sides, clicking from one position to the next: Taejoon's chopsticks up, then down, Jaesang's head back in a laugh and then forward, sharp, sharp, sharp."),
    N("And at the end of the table, facing the lens, {|}a girl."),
    N("She was the clearest thing in the shot. Clearer than the dishes. Every hair. The stitching on her collar. She was telling a story with her hands, and the hands didn't blur either, and the tape had no sound, but you could see the whole table hanging on her, see exactly the moment the joke landed, see her wait for it, and smile, with her eyes going round every face to be sure each one had got what it came for."),
    N("{!She had Solar's face.!} She had it the way a perfect forgery has a signature."),
    // CG: eqx-s6-fourth-fortune — close on a small flip-out camcorder screen held in a middle-aged man's hands under white plum blossom: on the screen, a long low dinner table with six parents caught mid-laugh, and at its head a girl with Solar's face, sharper and brighter than anything else in the frame, smiling straight into the lens. Reflected faintly in the screen's glass, the real Solar looking down at it. Equinox style, sunlit, cold.
    { cg: 'eqx-s6-fourth-fortune' }, // art wired Dec 18
    T('kim-dad', 'happy', "There. See? Clear as anything. So it's the daylight. It's something about you and the daylight."),
    N("Her mouth had gone dry all the way down. She was aware of Solji's head, heavy and warm on her knees, and of Miseon beside her, who had stopped peeling."),
    C(O("Where was this?", [
        T('kim-mom', 'neutral', "At home, silly. Where else do we eat?"),
        N("She said it lightly. Then a small line came between her brows, and went, like a fish turning over under water."),
        T('kim-mom', 'neutral', "...At the house. By the river. We go round in the evenings. You know that. You open the door.")
      ]),
      O("(Say nothing. Keep your hand on Solji's hair.)", [
        N("She kept her hand moving. Slowly, the way her mother liked. On the little screen the girl at the end of the table reached over and did the same thing to the same head, at last night's table, in the same way, and Solar's fingers stopped by themselves."),
        T('solji-runners', 'happy', "Mm. Don't stop. You did that last night, too. You always know.")
      ])),
    { cg: null },
    N("Miseon set the tangerine down on her knee, whole, peeled, uneaten. She was looking at Solar's hands. Not at the screen. Solar had the sense of a woman doing arithmetic and not caring for the sum. Then Mr. Kim snapped the screen shut and the moment went, and Miseon picked the tangerine up again and split it, and put half in Solar's palm, and closed Solar's fingers over it herself, hard."),
    T('miyeon-strangers', 'neutral', "Eat."),
    N("It was Mrs. Kim who got up. She brushed her skirt down and went over to the rack by the offering hall, to the branch she'd checked every week since New Year's, and stood on her toes."),
    { ifFlag: 'eqx-kim-r1-fortune', then: [
      N("Solar had watched her tie one to that rack in September, with her tongue between her teeth, before any of it. She'd watched her count the knots in January. *Still four.* Three gone gray from the weather, touching, and a fourth at the end that nobody had tied.")
    ], else: [
      N("Three gray knots on it from New Year's, touching, weathered soft. And a fourth at the end that nobody had tied.")
    ] },
    N("It was still white. Ten weeks of sleet and sea wind and it was as white as the plum, a hard clean fold of paper that had never been rained on. Mrs. Kim put her hand up to it. She had never touched it. She'd said once you didn't open what wasn't yours."),
    T('kim-mom', 'neutral', "I think it's ours, though. Don't you? I think it's been ours all along. I just had a feeling this morning."),
    { n: "The knot came apart at a touch. She unfolded it against her chest and held it out at arm's length, because she'd left her glasses at the guesthouse, and read it; and then she laughed, a short, startled, delighted laugh, and turned it round.", sfx: 'page' },
    N("Plain white paper. No number. No shrine's stamp, no list of headings, no advice about travel or illness or lost things. One line down the middle, in brush, in a hand as even as print."),
    N("{%*Your wish is granted. All of them.*%}"),
    T('kim-mom', 'happy', "*All of them.* Isn't that just like it? You'd think they'd proofread."),
    T('kim-dad', 'happy', "Tie it back, tie it back. You're supposed to leave the good ones or take them? I never remember."),
    T('kim-mom', 'happy', "You take the good ones home, Jaeseok. You leave the bad ones on the tree. Everybody knows that."),
    { n: "She folded it into her purse. She patted the purse. The branch had three gray knots on it and a bare place at the end, and behind her on the bench Solji had her eyes shut and her back flat on the wood, and Miseon's wrists were bare, and nobody on that gravel was hurting anywhere at all.", sfx: 'bag' },
    N("Solar ate the half tangerine, because she'd been told to. It was the sweetest one she'd ever had. She looked down, without meaning to, at the gravel in front of the bench. Four shadows lay on it, short and black and close under their owners: three women, and one man with a camera. She counted them twice. Then she stood up and said she'd be late for something, and all three of her mothers told her, in three voices, that she didn't have to rush."),
    { flag: 'eqx-s6-fortune-read' }
  ] });

  /* ── A6 · Wed 3/9/2011 · the door ── */
  E.push({ id: 'eqx-s6-door', date: '3/9/2011', slot: 'evening', flag: GATE, consumes: false, title: 'the door',
    place: 'Gekkoukan High · Courtyard', time: 'Evening',
    cast: { solar: 'Solar', elizabeth: 'Elizabeth', ken: 'Ken' },
    scene: [
    // BG: eqx-courtyard-seam — the Gekkoukan courtyard and its old stone well in flat white noon light; the golden rope rises out of the well straight up into the sky and vanishes into a thin bright seam like a join in paper; a persimmon tree in full leaf; a white Shiba lying across the rope's foot. No shadows longer than a hand.
    { place: 'Gekkoukan High · Courtyard', time: 'Evening', bg: 'eqx-s6-courtyard-rope', music: 'mystery' }, // art: eqx-s6-courtyard-rope (Act VI art, wired Dec 18)
    { n: "The school was open and nobody was in it. She came through the gate past a caretaker's hut with a kettle steaming on its sill and a newspaper folded to the crossword, and a thin, long-necked old man inside it who lifted his cup to her as she passed. Mr. Ueda. She lifted a hand back. She was getting good at it.", sfx: 'steps-concrete' },
    N("The courtyard was white. The persimmon tree had come into leaf since Saturday, all of it, big glossy summer leaves. Under it, on a folding chair she'd brought from somewhere, with her back perfectly straight and a book shut on her knee, sat Elizabeth."),
    N("She wasn't wearing the blue. She had on a gray school cardigan over it, somebody's, too short in the sleeve. She'd been out of the Room five days. She looked like a woman who'd been told about weather and had now had some."),
    T('elizabeth', 'neutral', "You've come to ask me about the door."),
    T('elizabeth', 'serious', "It isn't opening. Or it isn't closing. I can't tell which."),
    N("She pointed with the book. There was nothing where she pointed. There was the far wall of the courtyard, and the well, and above the well the rope."),
    N("It had hung down into the well on Saturday. A golden rope out of a held sky, down into the dark, with a pink ribbon tied at the bottom of it. Solar had tied that herself. It didn't hang down now. It stood up out of the well's mouth, taut, as thick as her wrist, and went straight up over the roofs without a sway in it, up and up until it was a thread and then a hair; and where it ought to have ended there was a line in the sky. A seam. Thin and very bright, running a little way to either side of the rope like the join in a paper lantern."),
    T('elizabeth', 'neutral', "It was to be a door. It was a perfectly good door. I'd agreed with it on Saturday: three days open, a count of everyone through, and shut. I had the count on a card."),
    T('elizabeth', 'neutral', "On Sunday at midnight I put my hand out to open it and it was already everything it was going to be. Not ajar. Not locked. It is exactly as open as that, and it has been that open for seventy hours, and nothing I do alters it by the width of a page."),
    T('elizabeth', 'sad', "I have held a great many doors. I have never had one decline to be either thing."),
    T('ken', 'neutral', "He won't come in."),
    N("Ken was on the well's far side, on the ground, with his knees up and his blazer over his arm. Beside him, lying full length across the place where the rope came out of the stone, with his chin on his paws and his eyes open, was Koromaru."),
    T('ken', 'neutral', "Since Sunday. He walked up here by himself in the night and I found him like this. He eats if I bring it. He lets me brush him. He won't come home. I say *come* and he looks at me like I've said it in the wrong language."),
    T('ken', 'sad', "He always comes. We practiced all summer."),
    { n: "The dog's ears turned to her when she crouched. His tail moved, twice, on the stone. He put his nose in her palm and breathed, and then he looked past her, up the rope, and the fur rose along his spine in a slow line and stayed up, and he didn't make a sound.", sfx: 'tap' },
    T('elizabeth', 'neutral', "He's the only creature in this town who hasn't been given anything. I've been watching. Everyone who passes that gate is carrying some small improvement. He has his own fleas and his own opinion."),
    T('elizabeth', 'neutral', "I find I trust him more than the door."),
    C(O("What happens at midnight?", [
        T('elizabeth', 'serious', "It goes {!white!}. Not dark, not red. This, but more. For an hour the shadows go out altogether, like a page with the print taken off. And everyone who's taken a thing stops where they are. Between one breath and the next. They don't lie down. They simply don't go on."),
        T('elizabeth', 'neutral', "Then it's five past twelve and they finish their sentences. I've begun calling it the Still Hour. I gather one names them.")
      ]),
      O("Have you been given anything?", [
        N("Elizabeth's hands, on the book, did a small thing. They tightened and let go."),
        T('elizabeth', 'neutral', "No. I've been very careful. I haven't wanted anything out loud since Sunday. It's surprisingly difficult. One doesn't notice how much of thinking is wanting."),
        T('elizabeth', 'serious', "At midnight it goes white. For an hour. They stop where they stand, the ones who've taken something. I've begun calling it the Still Hour. I gather one names them.")
      ])),
    N("Solar went to the well. She put her hands on the lip, on the worn place where a year of hands had gone, and leaned out past the rope, and looked down."),
    N("She'd expected the dark. The long throat of stone, the ladders, the smell of wet earth and of a field. There was none of it. A hand's width under the rim there was water, perfectly still, to the brim, and in the water there was the sky. White, and enormous, and very far down. And the rope went into it: the same rope, taut, gold, straight down from her hands into that bright depth, getting thin, getting to a hair, to where a seam ran a little way to either side of it like the join in a lantern."),
    N("She looked up. She looked down. It was the same rope. It didn't come out of the well and go to the sky. It went from the sky to the sky, and the courtyard was a knot in the middle of it that somebody had forgotten to pull through."),
    N("{_Her own face wasn't in the water._} She noticed that last. The rim was, and the rope, and a leaf of the persimmon. Where she leaned over there was only more white."),
    T('elizabeth', 'neutral', "Yes. I'd rather hoped you'd tell me that wasn't new."),
    T('solar', 'neutral', "There's a ribbon. I tied a ribbon at the bottom."),
    T('elizabeth', 'neutral', "Then it's up there now. I should think the bottom is. I should think that's rather the difficulty."),
    N("Ken had his hand on Koromaru's back, flat, the way you'd keep a page down in wind."),
    T('ken', 'neutral', "It's his birthday tomorrow. He'll be... I don't know how old. Shinjiro-san says you count from when you got them. So he's two."),
    T('ken', 'neutral', "I was going to do it at home. With everyone. I'll do it here."),
    { n: "Elizabeth opened her book and didn't read it. Solar stayed crouched by the well with one hand on the dog and the other on the stone until the bell in the clock tower rang nine across an empty school, in broad noon, to nobody. The rope didn't hum, and it didn't sway. It was only that when she finally stood, her hand, which had been resting an inch from it, was warm all down one side, the way a face is warm that's been turned to a window.", sfx: 'book-open' },
    { flag: 'eqx-s6-seam' }
  ] });

  /* ── A7 · Thu 3/10/2011 · the first climb ── the Still Hour */
  E.push({ id: 'eqx-s6-first-climb', date: '3/10/2011', slot: 'evening', flag: GATE, consumes: true, title: 'up',
    place: 'Gekkoukan High · Courtyard', time: 'The Still Hour',
    cast: { solar: 'Solar', yunjin: 'Yunjin', akihiko: 'Akihiko', aigis: 'Aigis', fuuka: 'Fuuka', chenle: 'Chenle', haechan: 'Haechan', ken: 'Ken' },
    scene: [
    { place: 'Gekkoukan High · Courtyard', time: 'Late Night', bg: 'eqx-s6-courtyard-rope', music: 'tender' }, // art: eqx-s6-courtyard-rope (Act VI art, wired Dec 18)
    N("Ken did it at half past eleven, on the stone, with a paper plate."),
    N("He'd carried the tin up from the dorm inside his blazer. It was the good one, the one with the gold lid from the pet shop in Paulownia that cost fourteen hundred and eighty yen, that he'd stood in front of every week since January doing sums. He'd bought it on Friday with his own money, in coins. He had the receipt folded in his notebook."),
    T('ken', 'neutral', "I checked it. I want to say that. Everybody's getting things. Yukari-san's bowstring doesn't cut her fingers anymore. Junpei-san's shoes fit. I looked in the cupboard this morning in case there was a tin in there I hadn't bought."),
    T('ken', 'happy', "There wasn't. There was just mine. With the price on."),
    { n: "He peeled the lid back. He turned it out onto the plate in one piece, with a suck and a slide, a brown cylinder with the rings of the tin still on it, and put a candle in. It was a blue one off somebody's cake in the autumn. He didn't light it. He'd thought about that, he said, and decided a dog didn't need to be told about fire.", sfx: 'can' },
    N("Koromaru ate it lying down, without moving off the rope. He ate it the way he ate everything, fast and seriously, and licked the plate to the edge, and licked Ken's wrist. Then he put his chin back on his paws."),
    T('ken', 'happy', "Happy birthday. You're two. You were very brave this year."),
    N("They stood round the well for it. Akihiko with his gloves on. Aigis, upright, hands folded. Yunjin with her hood up against the glare. Fuuka on the bench with the laptop open and one side of her headphones off. By the persimmon, on an upturned crate with a coil of cable round his shoulder, Chenle; and beside him, sitting on the ground with his back against the trunk and his arms on his knees, Haechan."),
    N("It was the one thing in Iwatodai that day that somebody had paid for. Solar found she couldn't stop looking at the receipt."),
    T('akihiko', 'serious', "All right. Two minutes. Mitsuru wants eyes on what's up that rope before anybody else takes anything off this town, and I agree with her. We go up one floor. We look. We come down."),
    T('akihiko', 'neutral', "Solar. You're sure? You've got nothing to call."),
    N("She had a card in her pocket. A thin one, cool, one of the small old household things that had come to her hand in the Well all year when she reached and the veiled woman was busy. She'd fought on them before. Never on them alone. It felt like going out in borrowed shoes."),
    T('solar', 'neutral', "I've got something. It's not much. It'll hold."),
    T('haechan', 'neutral', "And I've got less than that, so I'm staying here with the dog and the genius. Somebody's gotta stand at the bottom and yell *that looks high*."),
    N("He said it easily. He'd said it easily at dinner, too, before anyone could say it for him. He had a headset on, one of Chenle's spares, pushed back off one ear, and he was turning a pebble over and over in his fingers."),
    T('haechan', 'smirk', "For the record I climb great. I'm just not doing it tonight. I'm saving it."),
    { place: 'Gekkoukan High · Courtyard', time: 'The Still Hour', bg: 'eqx-courtyard-well-day', music: 'darkhour', soft: true },
    N("Midnight didn't fall. There was nothing for it to fall from."),
    N("The light went up. That was the only way to say it. The white noon they'd stood in for five days went a degree whiter, and another, like a photograph left in a window. The shadow under the well's rim thinned and went out. The shadows under the leaves went. The crack between two paving stones at her feet filled up with brightness until the ground was one piece. Everything was still there, the tree, the bench, the wall, each with its edge. But nothing had a far side anymore. It was a drawing of a courtyard on white paper."),
    { n: "And in the school behind them, in the caretaker's hut, the kettle stopped steaming. The steam didn't clear. It stood on the air over the spout in the shape it had been in.", sfx: 'glitch' },
    T('fuuka', 'sad', "I can't. I'm sorry. I've tried since Sunday. It's not that there's nothing there, it's that it's all the same loudness. Like trying to read a white page for the white bits."),
    T('fuuka', 'sad', "It's too bright. I can hear you until your feet leave the ground and then you're just... more of it."),
    T('chenle', 'neutral', "I've got it. It's not hard. I don't know why I've got it."),
    N("He had both hands pressed over the cans of his headphones and his eyes on nothing, the way he listened to a mix."),
    T('chenle', 'serious', "It's one note. Up there. The whole thing. It's been one note for four days, I can hear it from the guesthouse, I thought it was the fridge. It doesn't breathe. A person holding a note breathes. This just goes."),
    T('chenle', 'neutral', "So you guys are easy. You're the only thing on the line that isn't it. Go up, I'll hear you like footsteps in snow."),
    { n: "Aigis went first. Then Akihiko. Then Solar set her hands on the rope, and it was warm, body warm, and dry, and it took her weight as if it had been waiting to. Yunjin came on below her. The pink ribbon wasn't at the bottom. She hadn't thought it would be.", sfx: 'creak' },
    T('haechan', 'neutral', "That looks high."),
    N("His voice, in her ear, on the headset, flat and close. She laughed, with her cheek against the rope, forty feet over a school. It was the first time in five days her chest had moved like that."),
    // BG: eqx-sky-noon-1 — The Sky, the Noon Side, first floor up: the Well's stone landing and wooden ladder but bone-white, hung in open white sky; Iwatodai's rooftops float overhead upside down like clouds, every window lit by the same noon; birds stopped mid-wing; white figures standing on balconies. No gold anywhere but the rope.
    { place: 'The Sky · The Noon Side ↑1', time: 'The Still Hour', bg: 'eqx-sky-noon', music: 'darkhour', soft: true }, // art: eqx-sky-noon (Act VI art, wired Dec 18)
    N("It was the Well. That was what turned her stomach. She came up through a lip of stone onto a landing she knew: the same worn flags, the same iron ring, the same ladder going on from the far corner with the third rung split. She'd rested on this landing in April with her hands shaking. It had been black then, and wet, and it had smelled of the earth."),
    N("It was white. The stone had gone the color of a bone left on a beach. There were no walls. The landing hung in open sky, and so did the next one, above, and the one above that, a staircase of little stone rafts going up a rope. Overhead, where the dark had been, were the roofs of Iwatodai. The right way up to themselves, the wrong way up to her. The strip, the station, the hospital block, hung in the white like clouds with their windows all lit."),
    N("A bird was stopped in the air an arm's length from the landing. A swallow, wings out, mid-turn. Yunjin put a finger near it and took the finger back."),
    T('aigis', 'neutral', "Three presences. They do not read as Shadows. They do not read as the Worn. I am unable to classify them. They are approaching politely."),
    { n: "They came down the ladder, one after another, without hurrying. They were white. They were the shapes of things somebody had wanted, stood up on end and left: one was applause, a column of clapping hands with nothing behind them; one was a chair, drawn out from a table, turned a little, kept; one was a pair of open arms with a doorway where the chest should be. They had no faces, and they'd have looked kind if they had.", sfx: 'steps-wood' },
    T('akihiko', 'serious', "They're not attacking."),
    T('yunjin', 'serious', "No. They're offering. {~Don't take anything.~} Sol. Don't let it hand you anything."),
    { battle: { id: 'eqx-s6-first-climb', kind: 'story', title: 'The Sky · The Granted', desc: 'A wish, standing up, with nobody in it. Three of them, bone-white, on the first landing of a staircase that used to go down.', forced: true } }, // NEEDS: battle eqx-s6-first-climb (three Granted, Lv 56: Granted Applause, Granted Seat, Granted Return)
    { n: "They came apart like chalk. No blood, no dark. Each of them, at the last blow, simply let go of its shape and went down in a drift on the stone, fine and white and dry. Akihiko rubbed some between a glove's finger and thumb, and smelled it, and wiped his hand on his trousers, hard, twice.", sfx: 'crack' },
    T('akihiko', 'serious', "Salt."),
    N("Her card had held. That was all she could say for it. She'd been the weakest thing on that landing by a mile and everyone had fought round her, without a word, the way you'd walk on the outside of a pavement."),
    N("The ladder went up from the far corner. And at the top of it, at the edge of the next landing, with its back to the brightness, something was waiting."),
    N("It was tall. It wore white, a long coat and a peaked hood of the stiff bleached hemp people wore behind a coffin, and the hood was deep and there was nothing she could see in it. It held a paper lantern low in one hand. The lantern was lit and cast no light at all; there was nowhere for it to cast it. Its other hand was out, palm up, toward a place beside the ladder where the white air had opened like a curtain, and through the opening, small and plain and very clear, she could see the dorm's front step. The light on over the door. Her own shoes on the rack."),
    N("It didn't come toward them. It inclined its hood, like a man at the door of a theater who has all night."),
    N("{%*You don't have to.*%}"),
    N("Nobody's voice. Everybody's. Yukari's hand on a bowl, and a guard on a bridge, and a boy at a table with four burgers. It came from the hood like warmth from a doorway, and Solar's whole body leaned at it before she'd decided anything, because she was so tired, and the step was right there."),
    C(O("(Turn your back on it. Go down the rope the way you came.)", [
        { n: "She turned round. It took everything in her calves to do it. She walked back across the landing to the rope with that open doorway on the skin between her shoulders the whole way, and put her hands on the gold, and went down the long way, hand under hand, into a courtyard with a dog in it.", sfx: 'steps-concrete' }
      ]),
      O("We do, actually.", [
        N("It came out of her before she'd chosen it, dry, in a voice she'd borrowed off somebody on a dryer. The hood didn't move. The hand stayed out. The doorway stayed open, patient, lit, and it went on being the kindest thing she'd ever been offered as she turned her back on it and walked to the rope.")
      ])),
    { place: 'Gekkoukan High · Courtyard', time: 'The Still Hour', bg: 'eqx-courtyard-well-day', music: 'mystery', soft: true },
    T('chenle', 'neutral', "Okay. You're back. You were four sets of footsteps and then there was a fifth thing that wasn't footsteps and it wasn't the note either. It was like a rest. Like a bar's rest, with a guy standing in it."),
    T('haechan', 'neutral', "You good?"),
    N("He'd got up. He was at the well's lip with his hand out, and he pulled her over the rim by the wrist without asking, the way he'd once pulled her off the edge of something much worse, and let go the second her feet were down."),
    T('haechan', 'neutral', "You went quiet for a sec up there. On the line. Like, eleven seconds. I counted, 'cause there's nothing else to do down here, me and the dog played I Spy and it's all white."),
    T('solar', 'neutral', "There was a door. It had {!my shoes!} in it."),
    T('haechan', 'neutral', "...Yeah. Okay. Don't love that."),
    T('haechan', 'smirk', "Your shoes are terrible, though. That's how you know it's a trap. Nobody's luring anybody with those."),
    N("Koromaru hadn't moved off the rope. But he'd turned, while they were up there. He lay now with his head toward the well and his eyes on the place they'd come down, and when the last of them was over the rim he put his chin on his paws again, slowly, like a man setting down something he'd been holding at the ready."),
    N("At five past twelve the light came down a degree and the shadows grew back under the leaves. In the caretaker's hut the steam went on rising off the kettle from exactly where it had stopped."),
    { flag: 'eqx-s6-climbed' }
  ] });

  /* ── A8 · Sat 3/12/2011 · the first stilled ── gore lands on the stilled only */
  E.push({ id: 'eqx-s6-first-stilled', date: '3/12/2011', slot: 'after', flag: GATE, consumes: true, title: 'seconds out',
    place: 'Port Island · Boxing Gym', time: 'Daytime',
    cast: { solar: 'Solar', akihiko: 'Akihiko', shinjiro: 'Shinjiro', kanda: 'Kanda-san' },
    scene: [
    // BG: eqx-gym-door-day — the door of the small boxing gym under the Port Island monorail in flat white noon light: a steel shutter rolled up, a hand-painted sign, a strip of worn pavement, the monorail's concrete legs; an old man in a good dark overcoat standing in the doorway, bone-white.
    { place: 'Port Island · Boxing Gym', time: 'Daytime', bg: 'eqx-gym-door-day', music: 'eerie' }, // art: eqx-gym-door-day (Act VI art, wired Dec 18)
    N("Akihiko asked her to come. He asked Shinjiro too, which was how she knew it wasn't a small thing. He didn't say why on the train. He stood the whole way with one hand through the strap, and at Port Island he walked a half step ahead of them down the stairs and under the monorail, where the pavement ran in a strip between the concrete legs, and the pigeons should have been, and weren't."),
    T('akihiko', 'neutral', "I've been coming every day. Since Tuesday. I want you to know that going in. I didn't keep it from anybody. I just didn't bring it up."),
    N("The shutter was up. The sign over it was the same hand-painted board, the red gone pink. The light inside was on, the long fluorescent tubes, and she could see the ring from the street, and the heavy bag, and Shinjiro's dented bench."),
    N("An old man stood in the doorway. He was seventy-three, and small, and he had on a good dark overcoat buttoned to the neck, and his hands were up in front of his chest, loose, half open, the way you hold them when you're showing a boy where his guard goes. He was smiling at the street."),
    N("She had seen him exactly so once before. Standing. In a row, in a field, in January, with the dawn coming up gray behind him and roots through his shoes, and nobody had been able to reach him."),
    T('shinjiro', 'serious', "...Aki."),
    T('akihiko', 'neutral', "I know."),
    T('akihiko', 'sad', "Monday he waved. I told you that. Tuesday I came in and he said *you're late, Sanada*, and I did six rounds on the bag and he stood at the door and called the time. He never used to stand at the door. He sat on the stool. He had a bad hip."),
    T('akihiko', 'sad', "Wednesday he didn't call the time. He just watched. Thursday I said good morning four times before he said it back. I thought it was the light. Everything looks washed out in this light."),
    N("It wasn't the light. She was close enough now. His face was white. Not pale; white, an even matte white like a cup before it's glazed, from the collar up, and his hair with it, and his lips. His hands were the same. The overcoat was very dark against him. Only his eyes had any color left, a brown gone thin as tea, and they didn't move from the street."),
    N("He was warm. She could feel it from a yard away, a low dry heat like a kiln the morning after."),
    T('akihiko', 'neutral', "Kanda-san. I brought Shinji. You remember Shinji. You gave him a key."),
    N("Nothing. Then the smile deepened by a hair. It took a long time to do it. It was like watching the minute hand."),
    T('kanda', 'happy', "...Aragaki. You eat?"),
    N("Shinjiro's breath went out of him as if he'd been hit low. He'd taken that question off this man at sixteen and carried it around for three years and handed it to every person he'd ever been afraid for."),
    T('shinjiro', 'sad', "Yeah, old man. I eat."),
    T('akihiko', 'neutral', "It's nearly six. I'll get the shutter. You shut at six. You always shut at six, you go for your supper."),
    { n: "He reached past him for the chain. The old man's mouth moved.", sfx: 'rattle' },
    T('kanda', 'happy', "{%You don't have to.%}"),
    N("A half tone under. Even, and kind. Akihiko's hand stopped on the chain. Solar watched the back of his neck."),
    T('akihiko', 'sad', "He's been on his feet for six days. He's got a bad hip. Somebody has to sit him down."),
    T('akihiko', 'neutral', "Come on. Seconds out. Stool's right there."),
    N("He put his hand on the old man's shoulder. He did it the way he'd have done it any evening in the last four years, a boxer's hand on his trainer, flat and easy, to turn him toward a chair."),
    { n: "It sounded like a plate.", sfx: 'glass' },
    N("One clean note, high, from under his palm. A line ran out from his fingers across the dark wool of the overcoat, and it wasn't in the wool. It was under it. The shoulder dropped. It came away inside the coat, whole, in a curved piece, and the sleeve hung wrong, and from the cuff, over that loose half-open hand, something began to pour."),
    { n: "White. Fine as flour and dry as sand, in a thin steady stream that hissed on the pavement. It ran out of the sleeve and it kept running. It made a little cone on the concrete beside his shoe, and the cone grew, and slid, and grew.", sfx: 'fall' },
    // CG: eqx-s6-salt — under the monorail in flat white light: an old man in a dark overcoat standing in a gym doorway, bone-white and smiling, one shoulder collapsed inside the coat, a thin stream of white salt pouring from his cuff into a cone on the pavement; Akihiko in front of him with his hand still raised where the shoulder was; Shinjiro a step behind, one arm out. No blood. Equinox style, bright, terrible.
    { cg: 'eqx-s6-salt' }, // art wired Dec 18
    N("Akihiko didn't move. His hand was still up, where a shoulder had been. The old man was still smiling at the street. The crack went on by itself, unhurried, the way ice goes on a pond: up the side of the neck in a branching line, across the cheek, through the smile. A piece the size of a saucer slid off his jaw and broke on the step. It was the same white all the way through. There was nothing in him that had ever been red."),
    N("Behind it, where the face had been, he was packed. Salt, pressed hard, holding the shape of the inside of a man for one second longer. Then that went too. It slumped, and ran, and the overcoat folded down onto the doorstep with a sigh and lay there, buttoned to the neck, full of white to the collar and spilling it from both sleeves."),
    N("One hand was left on top of the coat. Whole, to the wrist. Half open, loose. {_Never closed._}"),
    { cg: null },
    N("The hissing stopped. A long way off, a train went over, and the concrete hummed."),
    T('shinjiro', 'serious', "Aki. Aki. Look at me. Not at that. At me."),
    N("He'd got round in front of him. He had Akihiko by both arms above the elbow, hard, the grip you use on someone at a platform edge. Akihiko looked at him. His face had no expression on it of any kind. His mouth was a little open."),
    T('akihiko', 'sad', "I asked for him."),
    T('akihiko', 'sad', "In January. I locked up and I put the key through the letterbox and I stood there with my hand on the flap. I thought, I'd give anything to have him at that door one more time. I didn't say it. I only thought it. Once."),
    T('akihiko', 'sad', "And then on Monday I ran past and I was glad. Shinji. {.I was so glad.}."),
    N("His hands had come down. They were at his sides, in fists. She saw that they were fists a moment before she saw what was wrong with them. They were perfect: thumbs outside, wrists straight, the knuckles in a line, tight as a knot in wet rope. In the right one, between the fingers, the edge of something white showed. A curved piece. He'd closed on it when it came away."),
    T('shinjiro', 'neutral', "Open your hand."),
    T('akihiko', 'neutral', "I'm trying."),
    N("He was. The tendons stood in his forearm. His whole arm shook to the shoulder with it. The fist didn't change by the width of a hair. He'd spent a year on a pier learning to let go of things, one finger at a time, with a stopwatch, with saucers, with her; she'd seen him open that hand over the bay on the last day of February and let every one of them fall. It was shut now as if it had been cast that way."),
    T('akihiko', 'serious', "They close. Since Monday. I didn't tell anyone that either. I'd pick up a cup and it was just held. No effort. I could hang off the pier rail by two fingers. I thought, good. I thought, finally, my grip's back."),
    T('akihiko', 'sad', "I can't feel what's in it. Is it him? Tell me if it's him."),
    C(O("(Take his fist in both your hands. Don't try to open it.)", [
        N("She put both hands round it. It was like holding a stone that had been in the sun. She didn't pull at his fingers. She held the whole closed weight of it against her chest, and stood there, and after a while the shaking in his arm came down, a little, the way a rope stops swinging when somebody steadies the end."),
        T('akihiko', 'sad', "...It's him. I can tell by your face."),
        N("She hadn't thought her face was doing anything.")
      ]),
      O("It's a piece of his shoulder. It's all right. You can hold it.", [
        T('akihiko', 'sad', "That's the thing. I don't want to hold it. I want to put him down. I've wanted to put him down since January and now I physically can't."),
        N("He laughed, one breath of it, appalled. Shinjiro's grip on his arms didn't ease.")
      ])),
    N("It was Shinjiro who dealt with the coat. He let go of Akihiko only when Solar had him, and went into the gym without a word, past the ring, and came back with the canvas kit bag that had hung on the same hook by the office for thirty years, the one with KANDA on it in marker. He got down on his knees on the pavement in his long coat."),
    { n: "He didn't use the broom. There was a broom right there by the door. He used his hands. He folded the overcoat in on itself, sleeves first, carefully, the way you'd fold something with a sleeper in it, so that nothing more ran out; and he lifted it into the bag. Then he gathered what was on the step. He did it with the sides of his palms, a little at a time, sweeping it toward himself across the concrete and cupping it up. It took a long time. Salt got into the split skin of his knuckles and he didn't stop.", sfx: 'cloth' },
    N("The one whole hand he picked up last. He held it a second, in both of his. Then he put it in on top, palm up, and pulled the cord."),
    T('shinjiro', 'neutral', "Not leaving him on the street. He fed me for a year when nobody else was. He's not going down a drain."),
    T('shinjiro', 'serious', "And you. Listen. You wanted to see a dead man again. That's not a crime. That's every person in this town. Something heard you and did it wrong. That's on it. That's not on you."),
    T('akihiko', 'neutral', "He was happy. Did you see? Right to the end. He never looked at me."),
    T('shinjiro', 'neutral', "Yeah. I saw."),
    { n: "They pulled the shutter down together, the two of them, Shinjiro on the chain and Akihiko with his shoulder against the steel because his hands were no use. The key was on its nail inside the frame. It shouldn't have been. Akihiko looked at it for a moment and left it there.", sfx: 'clang' },
    N("He carried the kit bag home on his forearms, like firewood, with his fists closed under it. On the train a woman offered him her seat, smiling, and told him he didn't have to stand; and Shinjiro moved, quite gently, to put himself between them, and stayed there all the way to Iwatodai."),
    { flag: 'eqx-s6-stilled-seen' }
  ] });

  /* ── A9 · Sat 3/12/2011 · the apron ── never Mrs. Oka's portrait, never a line */
  E.push({ id: 'eqx-s6-apron', date: '3/12/2011', slot: 'evening', flag: GATE, consumes: true, title: 'laid for six',
    place: 'The Oka Boarding House · Gate', time: 'Evening',
    cast: { solar: 'Solar', chaewon: 'Chaewon', sakura: 'Sakura', kazuha: 'Kazuha', eunchae: 'Eunchae', yunjin: 'Yunjin' },
    scene: [
    { place: 'The Oka Boarding House · Gate', time: 'Evening', bg: 'eqx-oka-gate', music: 'badfeeling' },
    N("The house on the river street was lit."),
    N("She saw it from the corner and stopped so hard that Eunchae walked into her. Every window. The paper ones downstairs glowing amber, the glass ones upstairs with their curtains tied back, the lamp over the gate. It had been dark since the twenty-second of December. She'd looked at it dark from the dorm roof with Haechan eleven days ago, both of them knowing exactly where it was and neither of them turning their heads."),
    T('chaewon', 'neutral', "Mrs. Arai told Kazuha at the shrine. She said, *your landlady's home, dear, the lights are on, I'm so pleased.* She said the whole street's pleased. They left flowers on the step in January. They wanted her back."),
    T('sakura', 'neutral', "They don't know. Nobody on this street ever knew. They had a nice old lady who made rice cakes and then one morning the gate was open."),
    T('kazuha', 'sad', "We lived here. Six months. I swept that step."),
    { n: "The gate was on the latch. The bare tree behind it wasn't bare. The geraniums in their pots, that had gone black with the first frost and never been brought in, were red.", sfx: 'latch' },
    N("Nobody suggested going back. That was what she'd think about afterward. Six of them on a pavement in front of the worst house in the world, and not one said *let's not*. Yunjin put her hand flat on the gate. Chaewon took the counter out of her pocket and held it down by her thigh, with her thumb off the lever."),
    T('yunjin', 'serious', "Shoes on. Nobody takes their shoes off in there. Nobody eats. Sol, you're in the middle."),
    T('eunchae', 'neutral', "Why's she in the middle?"),
    T('yunjin', 'neutral', "...I don't know. She just is. Go."),
    { place: 'The Oka Boarding House · Kitchen', time: 'Evening', bg: 'eqx-oka-kitchen', music: 'badfeeling', soft: true },
    N("It smelled of rice. Steamed, and pounded, and a little scorched on iron, that sweet clean white smell. She had sat in this kitchen in April with a cup of barley tea in both hands and been asked if she was eating enough."),
    N("{_Somebody was at the stove._}"),
    N("Her whole body said so before her eyes had sorted it out: the shape of a person standing with their back to the door, working, the small sounds of it. A spatula on a griddle. The tick of the gas."),
    N("It was an apron. The long white one, with the pocket. It hung in the air in front of the stove at the height a small woman would wear it, filled out, rounded at the shoulder straps, nipped where a waist would be. The strings were tied behind it in a neat bow, on nothing. Below the hem there was the floor. Above the bib there was the wall, and the calendar from the rice merchant, turned to March."),
    N("And beside it, level with where the ends of sleeves would come, a pair of gloves. White cotton, floured to the wrist. One held a spatula. They were turning rice cakes on the black griddle, one at a time, in a row, with a short practiced flick. Each landed exactly where it had lifted from."),
    // CG: eqx-s6-apron — the Oka kitchen in warm lamplight: a long white apron hanging in the air before the stove as if worn, strings tied in a bow behind nothing, a pair of floured white cotton gloves turning six rice cakes on a black griddle; in the doorway, six girls in shoes, Solar in the middle, a camera half raised. No figure in the apron, no face anywhere. Equinox style.
    { cg: 'eqx-s6-apron' }, // art wired Dec 18
    N("The gloves had gone missing on the twenty-second. She remembered that. The apron had been left on the well's lip, and the gloves gone, and Aigis had stopped counting things that morning."),
    T('eunchae', 'sad', "{.There's nobody in it.}."),
    T('sakura', 'neutral', "No."),
    N("Sakura, who had narrated a dog's breakfast and the red hour and her own stitches, said that one word and shut her mouth on the rest."),
    T('chaewon', 'neutral', "{!Six.!}"),
    N("She was looking at the griddle. Six rice cakes. Her thumb hadn't moved."),
    { n: "The apron didn't turn round. It couldn't; there was nothing to turn. But the gloves paused. The spatula was laid down on its rest. One glove rose and made a small, patting, flour-shedding gesture at the air beside it, down the hall, toward the big room. *Go through, go through, sit, it's nearly ready.* Solar had seen a hand do that in this kitchen forty times.", sfx: 'metal' },
    C(O("(Untie the apron strings.)", [
        N("She walked up behind it. Nobody stopped her; she heard Yunjin's breath catch and hold. She took one end of the bow between her finger and thumb. It was ordinary cotton tape, warm from the stove. She pulled."),
        { n: "The bow came open. The strings swung down. The apron sagged at the waist and hung from its neck loop, on nothing, like washing; and the gloves went on turning rice cakes. They didn't falter. After a moment the two strings lifted, by themselves, unhurried, and crossed, and tied.", sfx: 'cloth' },
        N("It wasn't angry. That was what she couldn't get past. It wasn't anything. It had been asked for, and it was here, and it was getting supper.")
      ]),
      O("(Turn off the gas.)", [
        { n: "She reached past the apron's shoulder, through the place where an arm should have been, and felt nothing there but warmth, and turned the knob. It clicked round to off. It turned as freely as a toy. The blue ring under the griddle burned on, exactly the same height, and the gloves flipped the next cake.", sfx: 'click' },
        N("It wasn't angry. That was what she couldn't get past. It wasn't anything. It had been asked for, and it was here, and it was getting supper.")
      ])),
    { cg: null },
    { n: "Eunchae had her camera up. She'd had it up since the gate and not pressed it. She pressed it now, the long press, with the little tripod braced against the doorframe and her lips moving on the count. Thirty. On the way through the hall she looked at the back of it, and held it against her stomach, and didn't show anyone.", sfx: 'beep' },
    { place: 'The Oka Boarding House · The Long Table', time: 'Evening', bg: 'eqx-oka-long-table-laid', music: 'badfeeling', soft: true },
    N("The long table was laid."),
    N("Not for forty. She'd seen it laid for forty, in December, floured, with a spider's web in the cold oven. The table had been closed up to its shortest, the leaves taken out, and at this end of it, on a clean cloth, there were bowls. Rice bowls, soup bowls, chopsticks on their rests, a dish of pickles at each place, a cup turned upside down. Three down one side. Three down the other. Six flat cushions on the tatami, squared to the table edge."),
    N("Five of the cushions were the faded indigo ones from the upstairs rooms, each with the dip in it of the girl who'd sat on it all summer. The sixth was new. The same pattern. The dye was still dark."),
    T('kazuha', 'neutral', "That's mine. That one. I mended the corner. And that's Eunchae's, she spilled the plum wine."),
    T('kazuha', 'sad', "There were never six of us in this house. There were five. Solar-senpai came for supper. She sat at the end, on the guest cushion, the red one. I always put her at the end."),
    T('chaewon', 'neutral', "It's not at the end."),
    N("It wasn't. The new cushion was the middle one on the far side, with an old one on either hand and three facing it, so that the whole table was built outward from that one seat the way a flower is built from the middle. Somebody had thought about where each of them would want to be. Somebody had got it right."),
    N("Solar knew which was hers the way she knew which hand was her left."),
    T('yunjin', 'neutral', "Nobody sit."),
    N("Her voice had almost nothing in it. She was standing at the foot of the table with her arms folded and her eyes on the new cushion, and then on the strip of bare matting behind it, between the table and the wall, where there was room for one more person to pass and nothing had been put. She looked at that bare strip for longer than she'd looked at the apron."),
    N("Down the hall, from behind a paper door with a light on the far side of it, somebody laughed."),
    N("It was a table's worth of laughing. Six, seven voices. A man's, big and helpless, that she'd have known through a wall anywhere; that was Jaesang. A woman's on top of it. And under them both, leading them, timing them, a girl's voice telling the end of a story."),
    N("{%It was her own.%} She heard herself land a joke in a room she wasn't in."),
    T('eunchae', 'surprised', "Solar-unnie, that's—"),
    T('solar', 'neutral', "I know."),
    T('sakura', 'serious', "Your parents said they go *home* in the evenings. Your mom told me. She said it like it was down the road."),
    { n: "The gloves came in. They came through from the kitchen at the height of a woman's hands, carrying a lacquer tray, and behind them, six inches back, the apron, moving the way a person moves who's had a bad knee for years. The tray was set down. Six rice cakes, on six small plates, were put out, one to a place, starting with the new cushion.", sfx: 'set-down' },
    N("Then the apron settled, a little, at the head of the table, in the gap where a seventh person would have knelt to watch her girls eat. The gloves folded in front of it. It waited. It had all evening."),
    C(O("(Turn your own bowl upside down. Then go.)", [
        { n: "She bent, without kneeling, and turned the rice bowl at the middle place over onto its rim. It was a small, rude thing. You did it at a wake. One by one, along the table, the others did the same: Chaewon squaring hers afterward, Kazuha with both hands, Eunchae fast, Sakura with her jaw set. Yunjin did hers last. Six bowls, face down, on a clean cloth.", sfx: 'plate' },
        N("The gloves unfolded. They began, patiently, to turn them back.")
      ]),
      O("Thank you. We're not hungry.", [
        N("She said it to the apron, in the voice she used on shopkeepers, and bowed, the short correct bow of a guest declining. It cost nothing, and it was true. Beside her Kazuha bowed too, lower, from old habit, and then stood up very fast as if she'd been burned."),
        N("The gloves made the little patting gesture again. *Sit, sit.* They'd have gone on making it all night.")
      ])),
    N("They went out the way they'd come, in their shoes, through a kitchen where a griddle was already full again. Six. On the step Chaewon stopped and looked back down the hall at the paper door with the light behind it, and the laughing."),
    T('chaewon', 'serious', "I'm not counting that room. I want it noted that I could have, and I'm not."),
    { n: "The gate latched behind them. Up and down the river street the neighbors' lamps were on, and in one window a woman was looking over at the lit house with her hands clasped under her chin, glad.", sfx: 'latch' },
    T('kazuha', 'neutral', "The town asked for her back. And there wasn't anything left of her to send."),
    T('kazuha', 'sad', "So it sent what there was."),
    N("Nobody answered. Yunjin walked on Solar's right the whole way to the bridge, close, and kept looking across her, at the empty pavement on her other side, as if there ought to have been somebody on it."),
    { flag: 'eqx-s6-apron' }
  ] });

  /* ── A10 · Sun 3/13/2011 · the household's gifts ── mingle, pick 3 of 5 */
  E.push({ id: 'eqx-s6-household', date: '3/13/2011', slot: 'after', flag: GATE, consumes: true, title: 'the burnt bit',
    place: 'Iwatodai Dorm', time: 'Daytime',
    cast: { solar: 'Solar', junpei: 'Junpei', yukari: 'Yukari', shinjiro: 'Shinjiro', ken: 'Ken', hanni: 'Hanni', hyein: 'Hyein', aigis: 'Aigis', fuuka: 'Fuuka', minji: 'Minji', jihoon: 'Jihoon', jaehyun: 'Jaehyun', mark: 'Mark', cherry: 'Cherry' },
    scene: [
    { place: 'Iwatodai Dorm · Hallway', time: 'Daytime', bg: 'eqx-iwatodaidorm-hallway', music: 'eerie' },
    N("The kit bag was on Akihiko's desk with a cup of tea in front of it. He'd slept in his clothes, if he'd slept, with his fists on the blanket. Shinjiro had opened them for him at four in the morning, he told her at the top of the stairs, one finger at a time with a spoon handle for a lever, and they'd shut again by five."),
    N("So on Sunday she went through the house and looked."),
    N("She'd been letting it go by. A week of small good news, and each time she'd felt her face make the right shape. Now she walked down the hall of a building she'd lived in for two years, on a white afternoon, and looked at each door as if there might be an old man standing in it."),
    ...(() => {
      const ROWS = [
        { t: "(The lounge. Junpei has the frog book out.)", flag: 'eqx-s6-awake-lounge', then: [
          { place: 'Iwatodai Dorm · Lounge', time: 'Daytime', bg: 'eqx-iwatodaidorm-livingroom', music: 'tender', soft: true },
          N("He was on the sofa with the book open on his knee and his cap on backward and a pen behind his ear, and he wasn't writing in it. Yukari was at the other end with her feet tucked up, doing her nails for the third time that week."),
          T('junpei', 'neutral', "Hey. C'mere. Look at this and tell me I'm not nuts."),
          { n: "He turned it round. Not the sunset page. Further back, the page with the corner folded down, the one he'd ruled on New Year's Eve with a title in block capitals. *FINAL BET. EVERYBODY MAKES IT TO MARCH.* The names down the side, every one of them, ticked. And at the bottom, *IORI:*, and after it two words.", sfx: 'page' },
          N("She'd watched him write those. On the first of March, in this room, in big wild letters with the pen skipping, before he sat down on the coffee table and came apart. They'd gone right off the line. There'd been a blot."),
          N("*made it*, the page said, in small even script, dead on the rule. No blot. The ink was the same blue. It looked like a thing a bank would write."),
          T('junpei', 'neutral', "{_That's not my handwriting._}"),
          T('yukari', 'happy', "It's better than your handwriting."),
          T('junpei', 'serious', "That's what I'm {^SAYING^}. Mine looked like a guy fell down some stairs holding a pen. I liked that it looked like that. I earned that. I was crying so hard I got snot on the frog."),
          T('yukari', 'neutral', "So it's neater. Who cares. It says the same thing. Honestly, you don't have to—"),
          N("She stopped. She'd heard it. Solar watched her hear it: her own voice coming out a half tone low, and the brush stopped over her thumbnail with a bead of polish gathering on the end of it."),
          T('yukari', 'surprised', "...I keep doing that. Why do I keep doing that?"),
          C(O("Tear it out. Write it again.", [
              T('junpei', 'neutral', "It's the Final Bet. You don't tear out the Final Bet. That's like, the Constitution."),
              T('junpei', 'serious', "...Yeah. Okay. Yeah.")
            ]),
            O("(Hand him the pen from behind his ear.)", [
              N("She took it from behind his ear and held it out. He looked at it for a while."),
              T('junpei', 'serious', "...Yeah. Okay. Yeah.")
            ])),
          { n: "He tore it out. He did it slowly, along the stitching, so it came away whole, and he folded the neat page in four and put it under the ashtray nobody used. Then he ruled a new one. Crooked. He wrote the title, and every name down the side from memory, and ticked them, one at a time, saying each under his breath; and his hand was shaking by the end of the list, the way it had the first time, so that when he got to *IORI:* the words went off the line again and the pen skipped.", sfx: 'page' },
          N("It was worse than the original. One of the letters was backward. He held it up to the white window and looked at it, and breathed out through his nose."),
          T('junpei', 'happy', "There he is. That's a guy who made it."),
          N("Yukari had put the polish down. She was holding her own wrist, looking at the fingers of her right hand, the two that drew the string. She turned them over."),
          T('yukari', 'neutral', "I had calluses. Here. Four years of them. I used to pick at them in class."),
          T('yukari', 'sad', "I want them back. Is that stupid? They were ugly. They were mine."),
          { n: "She went up for her bow before Solar had answered. A minute later, through the ceiling, came the thump of a target being dragged out from under a bed.", sfx: 'thud' }
        ] },
        { t: "(The kitchen. Something smells burnt.)", flag: 'eqx-s6-awake-kitchen', then: [
          { place: 'Iwatodai Dorm · Kitchen', time: 'Daytime', bg: 'eqx-iwatodaidorm-kitchen', music: 'tender', soft: true },
          N("Ken was at the table with a bowl in front of him, and a spoon, and his back very straight. Shinjiro was at the stove with his arms folded, not cooking, watching him the way you'd watch somebody on a ledge."),
          N("It was rice porridge. Plain, white, soft, with an egg stirred through and a pickled plum in the middle. The steam went up off it in a thread. Ken put the spoon in, and lifted it, and ate it, and swallowed."),
          N("He hadn't eaten anything soft since the river street. Not since August. Not rice, not bread unless it was burnt first, not an omelet, not a noodle. For seven months Shinjiro had got up at six to char the edges of his toast."),
          T('ken', 'neutral', "It doesn't do the thing. I keep waiting for it to do the thing in my throat. It just goes down."),
          T('ken', 'neutral', "I had three bowls yesterday. And pudding. Fuuka-san made a pudding and I ate it. I didn't even think about it until after."),
          T('shinjiro', 'neutral', "That's good. Right? Kid can eat. That's a good thing."),
          N("He said it to Solar, and he said it like a question. There was a plate on the counter by his elbow: two slices of toast, black at the edges, cut in triangles. He'd made it that morning at six. Nobody had touched it."),
          T('ken', 'sad', "I ate my mother's porridge when I was sick. I was thinking about that. It tasted like this. Exactly like this. I'd forgotten what it tasted like and then I had some and I remembered."),
          T('ken', 'neutral', "And I thought, oh, I'm little again. I'm six, and somebody's going to come and feel my forehead."),
          { n: "He put the spoon down. Under the table, through the back door that stood open on the yard, there was no dog. Ken looked at the place where one should have been.", sfx: 'tap' },
          T('ken', 'serious', "I'm not six. I'm twelve. I did things this year. I've got them in a book."),
          C(O("What do you want to eat, Ken?", [
              T('ken', 'neutral', "...The burnt bit. Please. If there is any."),
              N("Shinjiro didn't say anything. He picked up the plate, and looked at the toast, which was six hours cold, and dropped it in the bin. He put two new slices under the grill and stood over them with his back to the room.")
            ]),
            O("(Slide the plate of black toast across to him.)", [
              N("She put it by his elbow, without a word, where it had gone every morning since summer. Ken looked at it. He picked a triangle up by the corner."),
              T('shinjiro', 'neutral', "Not that. That's cold. Gimme a minute."),
              { n: "He took the plate back, and dropped it in the bin, and put two new slices under the grill, and stood over them with his back to the room.", sfx: 'metal' }
            ])),
          N("They burned evenly. That was the trouble. She could see it over his shoulder: the bread going a smooth, perfect, golden brown from crust to crust, like a picture on a packet. He left it. It stayed golden. He turned the grill up as high as it went and it stayed golden, and he swore, quietly, and took the slices out, and held one by its corner directly in the gas flame of the front ring, with his bare fingers, until the edge caught and blackened and smoked."),
          T('shinjiro', 'neutral', "There. That's toast. Thing's been making me look like a damn magazine all week."),
          { n: "Ken ate both slices. He ate them down to the black, crunching, with his eyes shut, and when he'd finished there was charcoal on his chin. He pushed the porridge bowl an inch away from him, politely.", sfx: 'crack' },
          T('ken', 'happy', "It hurts a bit going down. I can feel where it goes."),
          T('ken', 'happy', "Thank you for the food.")
        ] },
        { t: "(The girls' hall. Somebody's singing.)", flag: 'eqx-s6-awake-girls', then: [
          { place: 'Iwatodai Dorm · Third Floor', time: 'Daytime', bg: 'eqx-iwatodaidorm-hallway', music: 'tender', soft: true },
          { n: "It was coming from the bathroom at the end of the hall. A girl's voice, over running water, going up a scale and holding the top of it. It held, and held, clear as a glass. She'd heard that voice in a campus practice room on the far side of the world.", sfx: 'drip' },
          { ifFlag: 'eqx-kept-hyein', then: [
            N("She hadn't heard it since January. Hyein had come out of the field at dawn with the roots' mark across her throat, a pale rope of scar from ear to collarbone, and a speaking voice like paper, and no top to it at all. She hadn't sung a note in seven weeks. She'd mouthed the words at graduation.")
          ], else: [
            N("She hadn't heard it like that since February. Hyein had screamed herself raw on the rope, like everybody, and it had never quite come back; a rasp on the high notes, a crack where the top should be. Hanni called it her smoker's era. Hyein had stopped trying for the note in company.")
          ] },
          N("The door was open. Hyein stood at the sink in her pajamas, with her hair up, singing at the mirror with an expression of pure astonishment. Hanni was sitting on the edge of the bath with a toothbrush in her mouth, not brushing."),
          T('hyein', 'happy', "Solar! Listen! Listen, listen, it's back, I woke up and it was just there, I did the whole chorus in bed—"),
          N("She turned round, and Solar saw her arm."),
          N("The left. She had her sleeve pushed up to wash. From the fingertips to the elbow it was white. The same even matte white as a face in a doorway under a monorail. It stopped in a clean line, like a long glove. Above it her skin was her own, brown and warm, with a mosquito bite."),
          { ifFlag: 'eqx-kept-hyein', then: [
            N("And her throat was smooth. {!The scar was gone.!}")
          ] },
          T('hanni', 'serious', "She doesn't see it. I said, Hyein, your arm, and she looked right at it and said *what about it*. I've been sitting here ten minutes trying to work out what to do with my face."),
          T('hyein', 'neutral', "What about it? It's fine. It doesn't hurt. It feels nice, actually, it's all warm. You're both being so weird, I got my voice back, why is nobody—"),
          N("Solar took her wrist. It was like picking up a cup off a sunny sill. Dry. Smooth. No pulse that she could find. She pressed with her thumb, gently, and thought she felt the surface give, a hair, the way plaster gives before it goes; and she took her thumb away so fast that Hyein laughed."),
          C(O("Hanni. The cold tap.", [
              T('hanni', 'serious', "Yeah. Yeah, okay. Hyein, come here. No, come here. Don't argue with me, I'm older.")
            ]),
            O("Hyein. What did you ask for?", [
              T('hyein', 'neutral', "I didn't ask for anything. I just, last night, I was thinking about the song for when we get home. I thought, I wish I could still... and then I fell asleep."),
              T('hanni', 'serious', "Right. Okay. Come here. Cold tap. Don't argue with me, I'm older.")
            ])),
          { n: "Hanni spat out the toothbrush and turned the cold on full and put Hyein's arm under it to the elbow and held it there. She held it with both hands, the way you hold a burn, with the water hammering on white skin and running off it in beads as if it had been waxed. Hyein said it was freezing. Hyein said *Hanni, stop, you're being crazy*. Hanni didn't stop. Her own hands went red and then purple. She talked the whole time, low and fast, about nothing: about a boy in their dance class who ate chalk, about the dog, about how Hyein owed her forty dollars from October.", sfx: 'drip' },
          N("It took eleven minutes. Solar stood in the door and counted, because there was nothing else to do. At about the sixth, the water stopped beading. At the eighth Hyein said *ow*, a real one, surprised. At the eleventh there was a girl's arm under the tap, brown, goose-fleshed, shaking with cold, with the fingers gone blue at the nails, and Hanni let go of it and sat down on the floor."),
          T('hyein', 'sad', "...{~It hurts.~} Why does it hurt? It didn't hurt before."),
          N("She tried the scale. It cracked on the fourth note. She put her wet hand to her throat and stood there."),
          T('hanni', 'neutral', "There she is. That's my girl. Sounds like a goose."),
          T('hyein', 'sad', "I liked it, though. I really liked it."),
          T('hanni', 'neutral', "I know you did, babe. I know.")
        ] },
        { t: "(The roof. Aigis and Fuuka.)", flag: 'eqx-s6-awake-roof', then: [
          { place: 'Iwatodai Dorm · Roof', time: 'Daytime', bg: 'eqx-iwatodaidorm-roof-planters', music: 'tender', soft: true },
          N("They were on the bench by the planters, side by side, with their faces to the sun. Fuuka had her big headphones on and her eyes closed. Aigis had her hands folded in her lap, and she was looking at them."),
          T('aigis', 'neutral', "Solar-san. I would like to report an anomaly. I have been deciding whether to report it for six days. I believe that delay is itself part of the anomaly."),
          N("She held one hand out. Solar took it."),
          N("It was warm. Not sun-warm, not the faint heat of a machine that's been running. It was a hand. The palm gave under her thumb. There was the small damp at the center that a palm has. She'd held this hand on a rope and it had been like holding a railing in winter; Aigis had apologized for it."),
          T('aigis', 'neutral', "Thirty-six point five degrees. I measured it. It is constant. I do not have a system that would produce it."),
          T('aigis', 'happy', "Ken-san held it on Monday for some time and said it was nice. Fuuka-san leaned against my shoulder and fell asleep. Nobody has ever fallen asleep against me. I am aware that I am not comfortable."),
          T('aigis', 'sad', "I wanted that. I am able to tell you the date I began wanting it. It was the eleventh of November. I did not ask anyone. I would not have known whom to ask."),
          T('fuuka', 'happy', "Mm? Oh. Solar-chan. Sorry, I was miles away."),
          N("She slid one side of the headphones back. They weren't plugged into anything. The jack hung down past her knee, swinging."),
          T('fuuka', 'happy', "I'm not listening to music. It's silly. They just keep it in. The quiet. I can't hear anybody. Not one person in the whole city. I can't hear what they're scared of or where they are or if they've stopped."),
          T('fuuka', 'neutral', "Do you know I've never had that? Not since I was sixteen. There's always somebody. It's like living over a station. And on Monday it was just gone, and I thought, oh. This is what other people's heads are like."),
          T('fuuka', 'sad', "I didn't hear Kanda-san. Yesterday. I should have heard that from here. I'd have heard that from Kyoto."),
          C(O("Aigis. What do you want to do about it?", [
              T('aigis', 'neutral', "I would like to be cold again."),
              T('aigis', 'neutral', "I have considered this carefully. The warmth is pleasant. It is not mine. If Fuuka-san falls asleep on a shoulder, I would like it to be the shoulder I have, and I would like her to have decided it was worth the discomfort.")
            ]),
            O("(Keep holding her hand. Say nothing.)", [
              N("She held it. After a while Aigis's fingers closed, carefully, round hers, with exactly the pressure a hand would use."),
              T('aigis', 'neutral', "Yes. It is very convincing. I would like to be cold again, please. I would like it to be the hand I have.")
            ])),
          N("There wasn't a tap for that. She thought about it, and then she just asked: said it out loud, to the roof, feeling stupid. *Take it back. She didn't ask.* Nothing happened. Aigis looked at her own hand, and then stood, and walked to the edge of the roof, to the iron rail in the shade of the stair housing, the one place up there the sun had never reached, and wrapped both hands round it and stood with her eyes shut, like someone calling a thing to heel."),
          N("It took a long time. When she came back and held her hand out again it was a railing in winter. Solar's fingers ached."),
          T('aigis', 'happy', "Thank you. I apologize for the temperature."),
          { n: "Fuuka had watched all of it. She sat with the headphones in her lap now, both hands on them. Then she set them down on the bench, on the far side, out of reach, and shut her eyes; and her face, which had been as smooth as a child's for six days, drew in between the brows, slowly, as the city came back up through the floor.", sfx: 'set-down' },
          T('fuuka', 'sad', "Oh. Oh, there's so many. {.There's so many who've stopped.}."),
          T('fuuka', 'serious', "...I can hear the rope. Solar-chan. I can hear the bottom of it. I think I can do my job.")
        ] },
        { t: "(The guesthouse lobby. Minji's camera is on the table.)", flag: 'eqx-s6-awake-guesthouse', then: [
          { place: 'Kirijo Guesthouse · Lobby', time: 'Daytime', bg: 'eqx-kirijo-guesthouse-lobby', music: 'tender', soft: true },
          N("Mr. Tanabe was at the desk with the crossword. He looked up when she came in, and reached under the counter, and put a rice ball in cling film on the wood without a word, and went back to seven across. It was warm. She left it where it was."),
          N("They were on the lobby couches, the five of them, in the white light from the big window: Minji cross-legged on the floor with the camcorder and a nest of cables; Jihoon lying the length of one couch with his arm over his eyes; Jaehyun reading; Cherry painting something on Mark's hand with a marker while Mark let her."),
          T('minji', 'serious', "Okay. Good. You're a person who notices things. Come and notice this."),
          { n: "She had the little screen flipped out. The tape counter in the corner said 00:41:07 and was running. The picture was the lobby. This lobby, this light, these couches, shot from the floor, a little crooked.", sfx: 'beep' },
          T('minji', 'neutral', "That's the whole tape. Monday to today. I shot the station. I shot the harbor, I shot Jaehyun eating, I shot forty-one minutes. I know I did, my thumb's sore."),
          T('minji', 'neutral', "It's this. It's all this. One frame. Watch the corner."),
          N("She ran it. The numbers flew. The picture didn't so much as flicker. Then she held it, and Solar looked at the corner, at the small white digits under the running clock where the frame count should climb."),
          N("{!00:00:00:01.!}"),
          T('minji', 'sad', "I film so I can tell it happened. That's the only reason. And it's telling me nothing has."),
          T('jihoon', 'neutral', "Tell her about the bags."),
          N("He hadn't moved his arm off his eyes."),
          T('jaehyun', 'neutral', "We packed on the first. Everybody. You saw the hall, you couldn't get down it. I had mine by the door with the strap done up."),
          T('jaehyun', 'neutral', "It's under my bed. Unpacked. Shirts in the drawer, folded. I don't fold like that. Toothbrush back in the cup."),
          T('cherry', 'neutral', "Mine too. I found my hair stuff back on the shelf in height order. I thought the cleaners did it. There aren't any cleaners."),
          T('mark', 'neutral', "I didn't notice till Thursday. I just kept getting dressed out of the drawer. It felt normal. It felt like I lived here."),
          N("He said it down at his hand, where Cherry had drawn a small, lopsided star."),
          T('jihoon', 'neutral', "I've been in this lobby a week and I couldn't tell you one thing I did. And I'm not even bored. That's what's freaking me out. I'm always bored."),
          C(O("Pack them again.", [
              T('jihoon', 'neutral', "For what? Door's stuck."),
              T('solar', 'neutral', "I don't know. So they're packed."),
              N("He took his arm down and looked at her, upside down, for a while.")
            ]),
            O("(Go up to the hall and pull the first bag out from under a bed yourself.)", [
              { n: "She went up. They heard her on the stairs; they heard the scrape of a duffel on floorboards. When she came back down with it on her shoulder, Jaehyun's, the gray one, they were all standing.", sfx: 'bag' }
            ])),
          { n: "Nobody made a speech. Jaehyun shut his book on his finger and went up. Then Cherry, capping the marker with her teeth. Jihoon got himself off the couch in sections, complaining, and by the time he reached the stairs he was taking them two at a time.", sfx: 'book-close' },
          N("They did it properly. Drawers emptied onto beds, shirts shaken out of their neat folds and rolled the way each of them rolled a shirt. Toothbrushes in bags. The bags dragged out and stood in the hall by the doors where they'd stood on the first, so you couldn't get down it. It took an hour, and it was dull, and it made them sweat. By the end of it Jihoon was bored, loudly, and looked better than he had in a week."),
          { n: "Mark carried somebody's down. A big blue hard-shell with a broken wheel that wasn't his; it was Chenle's, who was at the school with his cables. He brought it down two flights on his shoulder without being asked and stood it by the front door with the others, and squared it with his foot, and stood looking at it with his hands on his hips.", sfx: 'rattle' },
          T('mark', 'neutral', "...I don't want to get comfortable. I think that's what it is. I've done comfortable. It wasn't good for me."),
          N("Minji had filmed the whole thing from the landing. She ran the last ten seconds back on the little screen and held it out, wordless. A hall. A boy with a suitcase. In the corner the frame count ran up like a meter, thirty to the second, and didn't stop."),
          N("On the way out, Mr. Tanabe's rice ball was still on the counter where he'd put it. He hadn't looked up to see whether anyone took it. The pencil stood over seven across, as it had when she came in.")
        ] }
      ];
      return [{ mingle: { pick: 3 }, choose: ROWS }];
    })(),
    { place: 'Iwatodai Dorm · Hallway', time: 'Daytime', bg: 'eqx-iwatodaidorm-hallway', music: 'eerie', soft: true },
    N("It worked. That was the thing she turned over all the way down the hall. Whatever this was, it let go when you chose the worse thing on purpose; it didn't fight for what it had given. It had no grip. It wasn't even disappointed."),
    N("And there were forty people in two houses, and a town of sixty thousand outside them, and every one of them would have to want their own hurt back badly enough to say so."),
    N("She'd got three. It was Sunday, and at the end of the hall Akihiko's door was shut, with a cup of tea going cold on a desk behind it, in front of a canvas bag.")
  ] });

  /* ── A11 · Sun 3/13/2011 · the eve ── Haechan knows nothing; he's counting cups */
  E.push({ id: 'eqx-s6-eve', date: '3/13/2011', slot: 'late', flag: GATE, consumes: false, title: 'six of everything',
    place: 'Kirijo Guesthouse · Roof', time: 'Late Night',
    cast: { solar: 'Solar', haechan: 'Haechan' },
    scene: [
    { phone: [{ from: 'haechan', t: "roof" }, { from: 'haechan', t: "the other one. guesthouse. bring your eyes" }], contact: 'haechan' },
    { place: 'Kirijo Guesthouse · Roof', time: 'Late Night', bg: 'eqx-kirijo-guesthouse-roof-night', music: 'night' }, // NEEDS: a held-light version of eqx-kirijo-guesthouse-roof-night (midnight, noon)
    { n: "It was twenty to twelve and the guesthouse roof was as bright as a beach. He'd dragged two of the plastic chairs into the only shade there was, a wedge of it the width of a door thrown by the water tank, and he was sitting in one with his feet on the parapet and his hood up and his sunglasses on, at midnight, like a man on the worst holiday of his life.", sfx: 'creak' },
    T('haechan', 'neutral', "Welcome to the dark. This is it. This is all the dark in Iwatodai. I measured it, it's four feet. I'm thinking of charging."),
    N("She took the other chair. From up here you could see the school, across the roofs, and the thin gold line going up from the courtyard until the white took it. He'd been looking at that. There were two cans on the concrete between the chairs, and for once he'd paid for them; the receipt was under his one, folded."),
    T('haechan', 'neutral', "So I had breakfast here this morning. Niki made eggs. It was a whole thing."),
    T('haechan', 'neutral', "And the girls come down. Your girls. And they set the table, and I'm watching, 'cause I've got nothing to do with my hands lately, and Kazuha puts out six cups."),
    T('haechan', 'neutral', "There's five of them. I can count to five. I've been able to do it for years."),
    T('haechan', 'neutral', "Six cups. Six chopsticks. Six of those little dishes. And then Chaewon comes in and looks at the table and goes sort of gray and takes one away. And Eunchae puts it back. Not on purpose. She just walks past and puts a cup down where there isn't one, like you'd shut a drawer."),
    N("He drank some of his coffee. He'd taken the sunglasses off to look at her. His eyes were tired, and entirely steady."),
    T('haechan', 'serious', "I'm not asking. Okay? I want that clear. I'm not asking what it is, I'm not asking if you know. You'd tell me. If you knew and it was tellable, you'd have told me by now, in the laundry room, at two a.m., in a weird voice."),
    T('haechan', 'neutral', "I'm counting. That's all. Somebody in this town should be writing things down that isn't Mitsuru, because hers keeps getting erased."),
    { n: "He tipped the receipt out from under the can with one finger and turned it over. His handwriting, small, lowercase. A list.", sfx: 'page' },
    N("*6 cups (5 girls). sun 61°. shadow: everybody / not her. bread. the old guy's sleeve.*"),
    N("Her eyes stopped on the third line."),
    T('haechan', 'neutral', "Yeah. That one. I wasn't gonna bring it up."),
    T('haechan', 'neutral', "You're sitting in the only shade on this roof because I put your chair there. Look at the ground by mine."),
    N("His shadow lay under his chair, short and blue-black, where the tank's ended and the white began. His foot on the parapet had one. The can had one. She looked at the concrete beside her own chair, in the glare past the edge of the wedge, where she'd stretched her legs out into the light."),
    N("Her sneakers were there. The concrete under them was {_white_}."),
    C(O("Since when?", [
        T('haechan', 'neutral', "Monday. In the kitchen. You were at the sink and the rack had one and you didn't. I moved my foot. I thought it was me."),
        T('haechan', 'neutral', "It's not, like, scary. You're not see-through. You're just lit from every side. Like a ring light followed you home.")
      ]),
      O("(Pull your feet back into the shade.)", [
        N("She pulled them in. In the wedge of the tank's shadow she couldn't tell, and that was a mercy. She tucked her feet under the chair."),
        T('haechan', 'neutral', "Hey. No. It's not, like, scary. You're not see-through. You're just lit from every side. Like a ring light followed you home. I noticed Monday. I thought it was me.")
      ])),
    T('haechan', 'neutral', "I figure it went up with her. Your lady. She was the thing in you that stood between you and the light, and she's up a rope now, so you're just getting all of it. That's my theory. I've got no evidence. I've got a receipt."),
    T('haechan', 'smirk', "And I've got no guy either, so I can't check. I held my hand up to the sun this morning to see if it'd go through. It didn't. I'm as solid and useless as I ever was."),
    { n: "Across the roofs the clock tower began to strike. Twelve. On the last one the light went up. She felt it on her eyelids first, then saw it go over the town in a slow tide: the shadows under the eaves thinning out, the dark doorway of the stairs behind them filling, the wedge they sat in going pale, paler, gone. His sunglasses went back on. For an hour there wasn't four feet of dark in the whole city.", sfx: 'bong' },
    N("Down in the street, a woman walking a bicycle stood with one foot off the ground."),
    T('haechan', 'neutral', "Chenle says there's music on twenty. He caught it this afternoon. He says it's the thing from the school festival, the end bit, going round and round. He played it to Chaewon and she sat down on the floor."),
    T('haechan', 'neutral', "So you're going up tomorrow. All six. I'm not asking that either, I heard Yunjin tell Mitsuru and it didn't sound like a request."),
    dating('haechan', [
      { n: "He put the can down. He reached over, without looking, and hooked two fingers in the arm of her chair and dragged it, legs shrieking on the concrete, until it knocked against his; and then he tipped sideways until his shoulder was on hers and his hood was against her cheek, and stayed there.", sfx: 'can' },
      T('haechan', 'neutral', "You know what's killing me? There's nowhere to go. I've thought about it. I've done, like, a survey. My room's got a window. Your room's got a window. The laundry room's got that little one and I taped a towel over it and it glows."),
      T('haechan', 'smirk', "I just want to kiss you somewhere I can't see the wallpaper. That's all. That's the whole wish. I'm not making it, by the way, nobody up there get excited. I'm complaining. It's different."),
      C(O("(Pull his hood forward over both your heads.)", [
          { n: "She took the edges of it in both hands and pulled, and ducked in under, and for a second it was a tent: black cotton, his breath, the smell of the laundry room's detergent and of coffee. It wasn't dark. The light came through the weave in a gray dazzle. But it was gray. It was the nearest thing to dusk she'd seen in a week, and his mouth was right there in it, already smiling.", sfx: 'cloth' },
          N("He kissed her like a man who had all the time in a world that had stopped keeping any. Slowly, and then not; one hand came up under the hood and into her hair and closed, and the plastic chair creaked, and she got a knee onto his and he made a sound against her mouth that she felt in the backs of her legs."),
          N("When she surfaced the sunglasses were on the concrete and one arm of them was bent. He looked at them. He looked at her, with his hair every direction and his mouth red, in a noon that showed her every single thing she'd done to him."),
          T('haechan', 'smirk', "Okay. So that's a workaround. Write that down. Receipt's right there.")
        ]),
        O("Shut your eyes, then.", [
          T('haechan', 'smirk', "...That's so stupid. That's so stupid it might work."),
          N("He shut them. She watched him do it: the lashes coming down, the line going out of his forehead. She put her hand over them as well, flat, to be sure, and felt them move under her palm, and kissed him like that, with the whole white town looking on and him in the only dark there was, which she was making, with her hand."),
          N("It went on a while. His fingers found the hem of her shirt and the skin under it and stayed there, warm, not going anywhere, as if he were keeping a place in a book. When she took her hand away he didn't open his eyes at once."),
          T('haechan', 'neutral', "Leave it. One more minute. It's nice in here.")
        ])),
      N("They stayed until the light came down. She walked back to the dorm with him at one in the morning, through streets as bright as lunchtime, her hand in the pocket of his hoodie with his; and at her door he stopped and looked at the glowing curtains over her shoulder, and sighed like a man reading a bill."),
      T('haechan', 'neutral', "Tomorrow. Come down in one piece. I'll be at the bottom doing nothing, heroically.")
    ], [
      { n: "He handed her the other can. It was still cold. He knocked his against it, once, rim to rim.", sfx: 'can' },
      T('haechan', 'neutral', "To the dark. All four feet of it. Gone but not forgotten."),
      N("They drank them in the glare with their feet on the parapet, not saying much, the way they'd sat on two dryers through most of a year. At some point he took the receipt back, and added a line, and showed it to her: *chairs: 2.* He seemed to find that funny. She found that she did too."),
      T('haechan', 'neutral', "Tomorrow. Come down in one piece. I'll be at the bottom doing nothing, heroically."),
      T('haechan', 'smirk', "And if you see my guy up there, tell him he owes me rent.")
    ])
  ] });

  /* ── A12 · Mon 3/14/2011 · White Day ── */
  E.push({ id: 'eqx-s6-white-day', date: '3/14/2011', slot: 'after', flag: GATE, consumes: false, title: 'white day',
    place: 'Iwatodai Dorm · Lounge', time: 'Daytime',
    cast: { solar: 'Solar', jihoon: 'Jihoon', haechan: 'Haechan', jungwon: 'Jungwon', akihiko: 'Akihiko', minji: 'Minji', shinjiro: 'Shinjiro' },
    scene: [
    { place: 'Iwatodai Dorm · Lounge', time: 'Daytime', bg: 'eqx-iwatodaidorm-livingroom', music: 'eerie' },
    N("It was White Day, and nobody had gone to the shops."),
    N("They were on the lounge table when she came down. Boxes. Thirty of them, forty, in rows, wrapped in white paper with white ribbon, each with a small card tucked under the bow. She knew what they were before she read one. A month ago to the day there'd been chocolate in every shoe locker at Gekkoukan, and this was the answer, the return, the thing you spent the second week of March panicking about in a department store."),
    N("The card on the nearest said *Solar*, and under it, *from Junpei. don't read into it.* It was his handwriting. The real one, the staircase one. The next was Ken's, in careful pencil. The next was Akihiko's."),
    N("Jihoon was sitting on the arm of the sofa in front of a cake. It was his birthday. Cherry had made the cake at the guesthouse and carried it over on the bus, and lit it at noon. It was four in the afternoon. There were twenty candles on it, thin pink ones, and all twenty were burning, and all twenty were exactly as tall as they'd been when she struck the match. There wasn't a drop of wax on the icing."),
    T('jihoon', 'neutral', "I blew them out. Twice. They just stand back up."),
    T('jihoon', 'neutral', "Happy birthday to me. I'm twenty forever. Somebody kill me."),
    N("He said it flat. Then he licked his finger and thumb and pinched the nearest flame, and held it, a long second, and showed her the pads of his fingers. Pink, clean. He looked almost disappointed."),
    T('jihoon', 'neutral', "Didn't buy that either, by the way. The box with my name on. I was gonna. I had a whole plan, it involved a guy I know. I come in and it's sitting there in my handwriting."),
    dating('jihoon', [
      T('jihoon', 'serious', "So don't open it. Okay? I mean it. It's probably perfect. It's probably the exact thing. I don't want you to have the exact thing from me. I want you to have the wrong thing and laugh at me for it."),
      N("He took the box with his name on it off the table, turned it over once in his long hands, and put it in the inside pocket of his jacket, next to wherever he kept the things he'd decided not to do. Then he leaned over the twenty candles and kissed her, briefly, tasting of sugar, in front of the whole lounge."),
      T('jihoon', 'happy', "That one I got myself.")
    ]),
    N("Haechan came in from the hall eating a rice ball. He stopped at the table. He looked along the rows until he found it, a small flat box, *Solar* on the card and under it one lowercase word, *obviously.* He picked it up and weighed it."),
    T('haechan', 'neutral', "{_I didn't buy this._}"),
    T('haechan', 'neutral', "I was going to. It's on my list, it says *white day: do not screw up*, it's underlined. I didn't get to it. I've been busy sitting in a schoolyard."),
    { n: "He pulled the ribbon. Inside were four chocolates in paper cups, dark, each with a single flake of salt on top. He ate one. He ate it standing up, slowly, looking at the ceiling, like a man tasting something for a living.", sfx: 'cloth' },
    T('haechan', 'neutral', "Huh."),
    T('haechan', 'neutral', "That's really good. That's annoyingly good. That's what I'd get you if I had taste and money and a week. Sea salt. You like the salt ones."),
    T('haechan', 'serious', "I've never once bought you the salt ones. I buy you the ones from the gas station with the cartoon bear. You pretend to like them. It's a whole thing we do."),
    { n: "He put the lid back on. He put the box on the mantelpiece, up high, out of the rows, as if it might go off. Then he felt in his pocket and came out with a crushed foil packet with a bear on it, and looked at it, and held it out.", sfx: 'set-down' },
    T('haechan', 'smirk', "I had this on me since Friday. It's been sat on. It's seventy yen. I've got the receipt."),
    C(O("(Take the bear ones.)", [
        N("She took them. They'd melted and set again in the shape of his pocket. She ate one, and it was waxy and too sweet and tasted of a gas station off a highway in upstate New York, and she felt the corners of her mouth go before she could do anything about it."),
        T('haechan', 'happy', "There it is. There's the face. Worth every yen.")
      ]),
      O("What happens to you? You ate one.", [
        T('haechan', 'neutral', "Nothing. I checked my hands. I checked my teeth. I think you've gotta want it. I didn't want it, I wanted to know what it was."),
        T('haechan', 'smirk', "Here. Have a bad one. Cleanse the palate."),
        N("He put the crushed packet in her hand and closed her fingers on it.")
      ])),
    dating('jungwon', [
      N("Jungwon was in the doorway to the dining room. He'd been there a while, upright against the frame with his arms folded, the vice president of somewhere else. His box was at the end of the second row. The card had her name in his small exact hand, and a date, and nothing more."),
      T('jungwon', 'neutral', "I had a reservation. Seven o'clock, the place by the station with the tablecloths. I made it on the first. I called this morning to confirm and they said the table had been ready since Sunday and would I like to come now."),
      T('jungwon', 'serious', "I cancelled. I'm not taking you somewhere that's been waiting. I'll cook. It will be worse. It will take two hours and there'll be a list."),
      T('haechan', 'smirk', "He's gonna laminate the list."),
      T('jungwon', 'neutral', "I don't own a laminator here. Mine's in Seoul."),
      N("He said it with perfect dignity. He picked his own box up off the table as he passed, glanced at the card, and dropped it in the wastepaper basket without breaking stride.")
    ]),
    dating('akihiko', [
      N("Akihiko was by the window with his hands in his jacket pockets. He'd had them there since Saturday. He nodded at a box in the front row without taking one out."),
      T('akihiko', 'neutral', "That's mine. I can see my own handwriting from here. I couldn't have written it. I can't hold a pen."),
      T('akihiko', 'sad', "I was going to make you something. Protein bars, don't laugh. Shinji said he'd supervise. I wanted to do it with my hands."),
      T('akihiko', 'serious', "Would you throw it in the bay for me? I'd do it myself. I can't let go of things at the moment.")
    ]),
    dating('minji', [
      N("Minji had the camcorder on the table, pointed down the rows. She'd found hers: a long thin box, her name for Solar on the card, in her own square capitals."),
      T('minji', 'neutral', "I shot it. The box. Two minutes. You want to guess how many frames?"),
      T('minji', 'serious', "I'm not giving you something I can't film. Come out with me. I'll buy you a terrible keychain and get it on tape and that'll be the present.")
    ]),
    dating('shinjiro', [
      N("Shinjiro came through from the kitchen with a tea towel in his hands, looked at the table, found the one with his name on it, and stood over it for a while with his jaw working."),
      T('shinjiro', 'neutral', "I had dough resting. For yours. I come down this morning and that's sitting there with my writing on it and the dough's gone. Bowl's clean."),
      T('shinjiro', 'serious', "Don't eat that. I mean it. I didn't make it. I don't care if it's good. I'll do you another batch tonight. They'll be ugly."),
      { n: "He took the box off the table himself and carried it back to the kitchen at arm's length. She heard the bin lid.", sfx: 'metal' }
    ]),
    N("The rest of the boxes sat there all afternoon. People drifted in and found the ones with their names on, and read the cards, and smiled. Most of them opened theirs. Most of them said how thoughtful, how exactly right, and didn't ask who. By evening the table was white ribbon and empty paper cups, and Jihoon's candles were still burning, and somebody had cut the cake round them."),
    N("Solar's own stack she left where it was. Thirty-one boxes with her name on, in thirty-one hands she knew. It was the most anyone had ever given her, and no one had given it."),
    N("At six Yunjin put her head round the door, with her hood up and her bag on her shoulder, and didn't come in."),
    T('haechan', 'neutral', "That's your ride. Go on. I'll walk up behind you. Somebody's gotta carry Chenle's cable.")
  ] });

  /* ── A13 · Mon 3/14/2011 · OPERATION 1 · the stage ── the act's biggest scene. Solar is last, and brightest.
     Never shown: who crosses the floor in the memory (a shadow, the floor going dim). Never printed: the name on the tape. */
  E.push({ id: 'eqx-s6-0314', date: '3/14/2011', slot: 'evening', flag: GATE, consumes: true, title: 'on purpose',
    place: 'Gekkoukan High · Courtyard', time: 'The Still Hour',
    cast: { solar: 'Solar', yunjin: 'Yunjin', chaewon: 'Chaewon', sakura: 'Sakura', kazuha: 'Kazuha', eunchae: 'Eunchae', haechan: 'Haechan', chenle: 'Chenle', fuuka: 'Fuuka' },
    scene: [
    { place: 'Gekkoukan High · Courtyard', time: 'Late Night', bg: 'eqx-s6-courtyard-rope', music: 'tension' }, // art: eqx-s6-courtyard-rope (Act VI art, wired Dec 18)
    { n: "Chenle had it on a speaker. A small one, clipped to the persimmon's lowest branch, hissing. He'd run a cable up the rope on Friday as high as his nerve went, with a microphone on the end of it, and all weekend it had brought him back the one note. That afternoon it had brought him something else.", sfx: 'glitch' },
    N("Eight counts. A drum machine and a synth line and a girl's shout on the four. The end of the song they'd done at the culture festival in October, on a plywood stage in the gym, the eight counts everybody always got wrong: somebody's arm up when everyone's went down. It came out of the little speaker clean. No arm was wrong in it. It finished, and there was a breath, the length of five people breathing, and it began again."),
    T('chenle', 'serious', "It's twenty floors up. I can tell you that 'cause of the delay. It's been looping since two o'clock. I counted three hundred times and then I stopped counting 'cause it was making me feel sick."),
    T('chenle', 'neutral', "It's you guys. I've got the festival on my hard drive, I A/B'd it. It's the same take. Except in the real one Eunchae comes in early and Sakura laughs. In this one nobody does."),
    N("The five of them stood in front of the speaker in a row. They'd come in what they danced in: sweats, old shirts, hair tied back, Kazuha with tape on two toes. Nobody had told them to. Solar had put on the same without thinking, and seen it in the mirror by the door, and gone cold."),
    T('fuuka', 'neutral', "Mitsuru-senpai says six. Nobody goes anywhere in less than six, that's been the rule since December. She was going to send Aigis and Akihiko-senpai. And then Yunjin-san said..."),
    T('yunjin', 'serious', "I said it's six already."),
    N("That was all she'd said, evidently. Mitsuru had looked at her, and at the five of them, and at Solar, and had written it on the board."),
    T('haechan', 'neutral', "So that's the lineup. Four people with no Personas, one with a dead grandma's playing card, and Yunjin. Love it. No notes. I'd go with you but I'd be a guy holding a flashlight in the daytime."),
    N("He was on the upturned crate with the headset round his neck. He'd carried the cable up from the dorm and the dog's dinner and a flask of barley tea from Miseon that he hadn't been allowed to refuse. Koromaru lay across the rope's foot with his eyes on the sky."),
    T('haechan', 'neutral', "Hey. Sol."),
    N("He didn't say anything else. He put two fingers to his own eyes, and then pointed them up the rope, and then at her. *I'm watching.* It was a joke. He did it like a joke."),
    { n: "Chaewon had the counter out. She stood at the well's lip and looked at them, one face after another, and her thumb went down. One. Two. Three. Four. Five. Six. She clicked for Solar. She did it as if she'd been doing it wrong her whole life and had only now been shown where the button was.", sfx: 'click' },
    N("She looked at the window. She showed it to nobody. She wrote in the notebook, on her knee, a numeral, and after it, pressing hard, a tick."),
    T('chaewon', 'neutral', "{!Six in.!}"),
    { place: 'Gekkoukan High · Courtyard', time: 'The Still Hour', bg: 'eqx-courtyard-well-day', music: 'darkhour', soft: true },
    { n: "The light went up at midnight and they went with it. Hand over hand, in a line, on a rope as warm as a wrist. The landings went by. One, and the place the Usher had stood, empty tonight. Five, where a white balcony hung with a white family on it looking at a view. Nine. Twelve. The girls climbed like people who'd spent their lives being hauled up onto stages by one arm. Nobody spoke. The music came down to meet them, thin at first, then with the bass in it, then so close that Solar felt the kick in the rope through her palms.", sfx: 'creak' },
    T('chenle', 'neutral', "Eighteen. Nineteen. You're on it. It's right above your heads. I can't hear the note anymore, it's just the song."),
    T('haechan', 'neutral', "That looks high."),
    // BG: eqx-sky-stage — The Sky ↑20: a vast white plywood stage hung in open white sky, footlights along its lip, six marks of blue tape in formation at center; beyond the lights, rows and rows of theater seats going back into brightness, each with a coat folded on it; on the center mark a bone-white girl in rehearsal clothes with Solar's face. The golden rope comes up through a trapdoor at the back.
    { place: 'The Sky · ↑20', time: 'The Still Hour', bg: 'eqx-s6-stage', music: 'eerie', soft: true }, // art: eqx-s6-stage (Act VI art, wired Dec 18)
    { n: "They came up through a trapdoor.", sfx: 'plank' },
    N("It was a stage. It was the gym stage, the plywood one, with the scuffed black paint and the screw heads showing and the strip of white tape along the lip so you didn't walk off it in the dark. It had been twelve feet wide. It was the size of a field now. It went out to left and right until the white took it, and the boards were bone-colored, and warm underfoot, and didn't creak."),
    N("There were footlights. There was, beyond the footlights, a house: seats, row behind row behind row, going back and up into brightness, more seats than there were people in Iwatodai. Every one had a coat on it. Folded, laid over the back, the way you keep a place for somebody who's only stepped out."),
    N("And there was the song. Eight counts, a breath, eight counts. It came from the boards themselves."),
    N("On the stage, at center, there were marks. Six crosses of blue tape, in a shape she knew the way she knew her own hand. Five of them were empty."),
    N("On the sixth, the middle one, facing the house, {|}a girl was standing."),
    N("She was white. Hair, skin, the old T-shirt, the laces of her shoes: one even, matte white, like a plaster cast of a girl in rehearsal clothes. She stood with her weight on one hip and her arms loose, in the half second before a count-in. Her chin was up. She was smiling out at all those coats, a little, with her whole face, in the way that makes every person in a room believe she's found them in particular."),
    N("It was the best Solar had ever looked. She knew that smile. She'd built it. It had taken her three lives."),
    T('eunchae', 'sad', "...Solar-unnie. {.That's you.}."),
    T('yunjin', 'serious', "No it isn't. Nobody go near it. Stay off the tape."),
    N("But the stage had already begun to give them things."),
    { n: "It started with Chaewon, because she was nearest. The counter in her hand clicked. By itself: the lever went down under her thumb and came up. She looked. Solar, beside her, looked too. The little window said *5*.", sfx: 'click' },
    N("Chaewon's eyes went along the row. Yunjin, herself, Sakura, Kazuha, Eunchae. Five. She turned the counter over, to the dial on the back that ran for the life of the thing. One thousand two hundred and seventy-five. Then a pause, as though it were being considerate, and it rolled, softly, to eighty."),
    T('chaewon', 'neutral', "It's right."),
    N("Her voice was very small."),
    T('chaewon', 'neutral', "It matches the book. It matches every page of the book. I was never over. I was right every night, I counted five, there were five. I can stop checking."),
    N("Her shoulders came down. Solar had never seen them down. In all the months she'd known her, Chaewon had carried them an inch high, a girl braced for a number to come back wrong. They dropped, and her whole face went young."),
    N("Then the speakers took Sakura."),
    T('sakura', 'neutral', "And we're live from, I want to say, a stage? In the sky? Viewers, I've got five girls and one very convincing statue, and if I'm honest I don't know what the—"),
    N("*—story is tonight,* said the house. It came from everywhere, from the footlights, from the seats. *But I know how it ends. And that's the one who came back for everyone.*"),
    N("It was her voice. Her caster's voice, the good one, warm and quick and a half tone low; and it had finished her sentence better than she would have. It had found the line. The one she'd been trying to land since the summer, on a toy microphone, on tape after tape, and always fumbled at the turn."),
    N("Sakura's mouth was still open. She shut it. She opened it again, and the house said, gently, before she could, *and that's a wrap.*"),
    T('sakura', 'sad', "Oh. It's got it. It's got all of them. I wouldn't ever have to find the words. I could just stand here and be right."),
    { n: "Kazuha had walked forward. Solar saw it too late: three steps, bare feet on the white boards, toward the tape. Not toward the middle mark. Toward the white girl's right shoulder, the place beside center.", sfx: 'steps-wood' },
    N("And as she went, her body changed. Her spine went up through the top of her head. Her shoulders slid down her back. Her feet turned out from the hip, with no effort, into a line so clean it hurt to look at; and one arm rose, and it was a ballet arm, a real one, the kind that takes fifteen years and that she'd lost in a studio fall in one of her lives and spent all three of them not mentioning."),
    T('kazuha', 'surprised', "It's back. Solar-ssi. It's in my hips. I've been doing it wrong since I was fourteen and it's just there. I can feel the barre under my hand and there isn't one."),
    T('kazuha', 'sad', "And it's put me next to the middle. I've never been next to the middle. I'm always the end. I hold the end so the line's straight."),
    { n: "Eunchae had her camera up. She pressed it. Not the long press; an ordinary one, a snap, and looked at the back, and made a sound.", sfx: 'click' },
    T('eunchae', 'happy', "Everyone's in it. Everyone's sharp. Nobody moved. Nobody ever moves, look, I took four, they're the same, they're exactly the same, I could take a thousand."),
    N("She turned it round. Six girls on a stage, five in sweats and one in white, pin sharp, every eyelash. Then she pointed. Out, past the footlights, to the front row, dead center. One seat with no coat on it. It had a cushion. It had, on the cushion, a paper sign, hand-lettered, in the round writing of somebody who'd been the youngest all her life and saved for last."),
    N("*EUNCHAE. KEPT.*"),
    T('eunchae', 'sad', "That's my seat. Somebody saved me a seat. I'd never have to check if you were all still there when I got back."),
    N("That left Yunjin."),
    N("She hadn't moved off the trapdoor's edge. She had her hands in the pockets of Haechan's old jacket and her hood up and her eyes on the boards, like someone walking past a shop she couldn't afford. But the stage didn't need her to look. Solar watched it happen to her from the side: watched Yunjin's left shoulder, the one that had leaned on nothing in every room for nineteen years, the one she kept an elbow's width of air beside on trains."),
    N("It eased. It came down against something. There was nobody there. There was the white girl, thirty feet off on the middle mark, in exactly the place that had always been on Yunjin's left in every formation she'd ever stood in; and across thirty feet of empty stage Yunjin leaned on her, and her eyes shut, and her mouth shook."),
    T('yunjin', 'sad', "She's there. Sol. On my left. She's been there since we came up and she's not going to leave. I can feel it. She's not ever going to go home."),
    T('yunjin', 'sad', "Do you know how long I've—"),
    N("She didn't finish. Nothing finished it for her, either. It was the only kindness the stage showed anybody all night."),
    N("And Solar stood in the middle of the five of them, with the song going round, and felt the last of it come for her."),
    N("It wasn't a thing. Nothing appeared in her hand. It was only that she looked at the white girl on the center mark, smiling at ten thousand coats, finding each of them in particular, and understood that she could sit down."),
    N("That was all. She could go down those little steps at the side of the stage, and along the front row, and take a seat. There'd be one. And she could watch. Somebody else would stand in the middle and be the one they gathered round, be whoever the room needed, turn her face to each of them in turn and give them what they'd come for. She'd do it perfectly, forever, without getting tired, and without anything behind it that could be hurt. Solar would never have to do it again. She could just be a girl in a seat. She could find out what her own face did when nobody needed it."),
    N("She was so tired. She'd been the sun in three houses. Her knees had actually started to bend."),
    N("The white girl turned her head. It was the first time she'd moved. She looked at Solar over her shoulder with Solar's own eyes, gone the color of milk, and her smile didn't change at all."),
    N("{%*You don't have to,*%} she said."),
    N("It was Solar's voice. A half tone under. It was the kindest thing anyone had ever said to her, and it was true. That was what was so terrible about every one of them. Every single one had been true."),
    N("Nobody moved. The eight counts came round, and the breath after them. In the breath Chaewon made a small sound, like someone who's put her hand in her pocket and found it empty."),
    T('chaewon', 'serious', "No."),
    N("She was looking at the counter. At the *5* in the window."),
    T('chaewon', 'serious', "No. I pressed six. Downstairs. I pressed six and I ticked it. That was the first tick I ever wrote that was true."),
    T('chaewon', 'neutral', "I don't want to be right. I want to count. If it's always right I'm not counting, I'm just holding a thing that says a number."),
    { n: "She brought her thumb down. One. Two. Three. Four. Five. And then she turned, and looked at Solar, the real one, in her old shirt with her knees half bent, and pressed it a sixth time, so hard the lever bit.", sfx: 'click' },
    N("The window said *5*. She clicked again. *5*. She held it up in the footlights and said to it, to the stage, in the voice in which she'd read out a rule in a girls' room at three in the morning in February:"),
    T('chaewon', 'serious', "{!On purpose.!}"),
    { n: "The counter's glass cracked across. Under it the numeral rolled over, slowly, like a stiff door. Six.", sfx: 'crack' },
    N("Sakura laughed. It came out of her like a sob. She took the toy microphone out of her back pocket, the pink plastic one with the dead battery, and held it to her mouth, and the house began *and that's—* and she talked straight over it."),
    T('sakura', 'serious', "No, shut up, that's mine. I get it wrong. That's the show. I say *um*, I lose the thread, I call the wrong girl's name and they throw things. I've got forty tapes of me not finding that line and they're the best thing I ever made."),
    T('sakura', 'serious', "And that's the one who... and that's... okay, I haven't got it. I still haven't got it. I'm going to go on not having it for a while."),
    T('sakura', 'serious', "On purpose. On the record."),
    N("The house said nothing. For the first time since they'd come up through the floor, there was dead air, and it was hers."),
    N("Kazuha was still standing by the white girl's shoulder with her arm in the air. She looked at it. The beautiful line of it, wrist to fingertip. She'd wanted that back more than she'd wanted to go home."),
    T('kazuha', 'sad', "My grandmother said the stone at the end of the row does the most work. Nobody looks at it. It's the one that stops the rest from sliding."),
    N("She let the arm fall. She let her feet turn in. It took a visible effort, like setting down something heavy, and when it was done she stood the way she stood, a dancer who'd been hurt once, a hair off true. She walked back across the stage. Past the place beside the middle. Out, to the far cross of tape at the end of the formation, the one nobody watched, and stepped onto it with both feet."),
    T('kazuha', 'serious', "This one's mine. On purpose."),
    N("Eunchae was crying. She'd been crying since the seat. She looked at it once more, the cushion, the sign, a place kept for her by someone who would never forget to; and then she lifted the camera, and found the long setting with her thumb without looking, and braced it on her own forearm, and pressed."),
    N("Thirty seconds. She counted them out loud, the way she did, with her voice wobbling. On the back of the camera, when she turned it round, there was a white girl on a mark, sharp as a pin. And round her, five smears. Five soft bright blurs where five people had breathed and shifted and wiped their noses for half a minute. You couldn't tell who was who. You could tell they were alive."),
    T('eunchae', 'happy', "That's better. That's so much better. Look how blurry Sakura is, she's basically weather."),
    T('eunchae', 'serious', "I don't want the seat. I want to come back and have to look for you. {^On purpose!^}"),
    N("She shouted it. It went out over the footlights and into the coats."),
    N("Yunjin took the longest."),
    N("She opened her eyes. She stood up straight, off the thing she'd been leaning on, and the leaning went out of her shoulder, and Solar saw what it cost: saw nineteen years of an empty left side settle back onto her like a wet coat. She took her hands out of her pockets. She walked to her own mark, the fifth cross, the one just right of center, and stood on it, and looked left."),
    N("At the white girl. A yard away. For a long moment she just looked, with her face open, the way you look at a photograph of someone before you turn it face down."),
    T('yunjin', 'sad', "I'd have taken it. I want you to know that. If it had been just me up here I'd have said yes before it finished asking."),
    T('yunjin', 'neutral', "But I didn't keep that space open my whole life so something could put a statue in it."),
    N("She turned her head the other way. Past the white girl. To Solar, standing off the tape with her heart going like a fist on a door."),
    T('yunjin', 'serious', "On purpose. You hear me, wifey? You. The one who leaves. The one I have to go and find. Get over here."),
    // CG: eqx-s6-on-purpose — the white stage in the sky seen from the wings: five girls in rehearsal clothes standing on five crosses of blue tape, all turned toward the sixth, where a bone-white copy of Solar smiles out at rows of coat-draped seats; the real Solar walking toward the center mark with her hand out, lit brighter than the footlights, the only figure on the stage with no shadow. Equinox style, wide, the act's key image.
    { cg: 'eqx-s6-on-purpose' }, // art wired Dec 18
    N("Five of them on five marks. All turned to her. The song came round, eight counts, and the breath."),
    { n: "She walked onto the stage. Her legs were not good. She walked across the white boards, past Kazuha at the end and Chaewon with her cracked counter and Eunchae wiping her face on her sleeve, to the middle, and stopped in front of herself.", sfx: 'steps-wood' },
    N("They were the same height. Of course they were. Up close the white girl had no pores. Her eyelashes were one piece. She was warm; Solar could feel it on her own face, a dry even heat, like standing at a window. She was still smiling. She'd smile like that if you hit her. She'd smile like that if the house burned down, at each person running out of it, so that every one of them felt seen."),
    N("*You don't have to,* she said again, in Solar's voice, very gently. *I've got it. I've got them. Go and sit down. You've been so good.*"),
    C(O("I know I don't have to.", [
        T('solar', 'serious', "That's the point. I never had to. I thought I did, and I got so good at it, and I made you."),
        T('solar', 'serious', "I'm going to stand here anyway. Badly. I'm going to get it wrong and be tired and need things from them. I'm going to let them see my face when it's not doing anything.")
      ]),
      O("You're very good. You're better at it than I am.", [
        T('solar', 'serious', "You'll never be late. You'll never be in a mood. You'll never look at one of them and need something back."),
        T('solar', 'serious', "That's not a sister. That's a lamp. Get off my mark.")
      ]),
      O("(Don't say anything to it. Look at the five of them instead.)", [
        N("She didn't answer it. She looked past its shoulder, at the others. Chaewon, counting. Sakura with a dead microphone. Kazuha a hair off true. Eunchae with snot on her sleeve. Yunjin, leaning on nothing. Five people who'd climbed twenty floors in their rehearsal clothes with no idea why."),
        T('solar', 'serious', "They didn't come up here for you. They came up for the one who's bad at this.")
      ])),
    N("She put her hand out. She laid it flat on the white girl's breastbone, where a heart would go."),
    T('solar', 'serious', "{_On purpose._}"),
    N("And she stepped onto the tape."),
    { cg: null },
    N("There wasn't room for two. That was all it was. The mark was a cross of blue tape a foot wide, and Solar put her feet on it, and the white girl was in the way and then wasn't. A line ran up her from the place Solar's palm was resting. Fine as a hair. It forked at the collarbone and went up the throat and across the smile."),
    T('yunjin', 'serious', "{^Five, six, seven, eight^}—"),
    N("Gravel. Loud. Counting them in. Every one of them had heard that voice count them in before. In studios it had never been in. On stages where there'd been nobody at the end of the line. They'd spent their lives turning round to see who'd said it."),
    { n: "The white girl broke on the *eight*. Not in pieces. All at once, like a wave falling back off a rock: she simply stopped being a shape. It poured down Solar's front and over her shoes, fine and dry and warm, and spread across the boards in a wide white fan, and the six crosses of blue tape showed through it.", sfx: 'glitch' },
    N("The song came round. And Solar's body, which had never been taught it, knew where to go."),
    { choose: [
      { t: "(Dance.)", then: [
        // the booth game (minigames/sing.js) with Kat's own chart: ANTIFRAGILE (Kat, Dec 18); charts/antifragile.js waits for her Hard take.
        { minigame: 'sing', flags: 'eqx-s6-mg-dance', opts: { song: 'antifragile', difficulty: 'normal', bg: 'eqx-well-shaft' } },
        { ifFlag: 'eqx-s6-mg-dance-won', then: [
          N("She didn't miss one. None of them did. Six bodies, six marks, and every arm that had ever gone up when the rest went down went where it belonged, for the first time, as if the eight counts had only ever been wrong because they'd been one short.")
        ], else: [
          N("She missed things. They all did. Eunchae came in early and Sakura laughed. It didn't matter. It was wrong the way it had been wrong in October, on a plywood stage, with people who'd chosen to be there; and under the wrongness, holding it, was a shape that had six places in it and had never had five.")
        ] }
      ] },
      { t: "(Let it take you. Just watch your feet go.)", confirm: 'Skip the dance?', then: [
        N("She let it have her. Her feet went, and her arms, and she watched them go from somewhere just behind her own eyes, the way you watch your hands tie a shoe. Six bodies, six marks. Every arm that had ever gone up when the rest went down went where it belonged, as if the eight counts had only ever been wrong because they'd been one short.")
      ] }
    ] },
    // CG: eqx-s6-six-dance — six girls mid-step in formation on a white stage in the sky, white dust flying up from their feet, Solar at the center mark burning brighter than the footlights with her head thrown back; behind her, across the back of the stage, a single long shadow falling the wrong way, as if someone were crossing between her and the light. Motion, joy, something older than joy.
    { cg: 'eqx-s6-six-dance' }, // art wired Dec 18
    N("It wasn't eight counts. It had never been eight counts. Eight counts was the last corner of a thing as long as a year, and they'd been dancing the corner over and over on a gym floor because it was all that had come through. Now the rest of it came, and came, and the stage was the right size after all."),
    N("And things fell into her. Not memories. Smaller than that, and with no order to them."),
    N("Kazuha had a shore. Solar got it off her like a smell: wet sand, packed hard, cold under bare feet, and six sets of prints going round and round in the same figure while a tide that should have come in stood and waited. Kazuha was at the end of the line. She had always been at the end of the line."),
    N("Sakura had a roof. Flat, tiled, hot, and very high, and nothing above it; and her own voice, calling the figure as they danced it, calling it wrong and getting laughed at, a long, long time before there was such a thing as a microphone."),
    N("Chaewon had a room. Bare boards and a mark for each of them, and she'd put the marks down herself. Six. She'd counted them. In the room she had never once had to count twice."),
    N("Eunchae had stairs, and was running up them, late, the last one, with all of them already in their places and turning round to look for her. Yunjin had no place at all. She had a line of people and the end of it, and her left hand, held out, with another hand in it."),
    N("They didn't match. A shore wasn't a roof. A room wasn't a stair. She understood, in the middle of a turn, that they never would, that each of them had only her own life to dress it in and none of the lives was big enough."),
    N("But she was in every one. In the middle. On the sand, on the tiles, on the bare boards, there was a place the other five went round, and it was warm, and it was her."),
    N("And in every one, behind her, something crossed."),
    N("She couldn't turn. The figure didn't let you turn there. But she felt it on the back of her neck, and so did they, all five, in five different places that were the same place: the floor going dim. A coolness. Somebody passing between her and the light, close, unhurried, from one side to the other, so that for the length of a breath the brightness came off her like a hand lifted from a shoulder."),
    N("For that one breath nobody could see her. Not the five, not the house, not anything that had ever looked at her and wanted something."),
    N("She could have wept at how it felt. She hadn't known that was a thing she was allowed."),
    N("Then it was past, and the light came back, and it was hers."),
    { n: "The last count. They landed it. Six, on six marks, breathing like horses, in a drift of white.", sfx: 'thud' },
    N("Yunjin was on Solar's right. She was looking down at the boards on her own left, between her foot and Solar's, where the white had been kicked clear. There was a strip of blue tape there, older than the others, worn, with something written on it in marker. It had been on the floor of a studio in Songdo for three years. She had squinted at it under every kind of light."),
    N("Her lips moved. She read it. All the way through, once, without a stumble."),
    N("Solar didn't see what it said. Yunjin put her foot over it."),
    T('yunjin', 'happy', "...Huh. That's how you spell it."),
    { cg: null },
    { n: "In the house, a coat slid off a seat.", sfx: 'cloth' },
    N("Then another. Then all of them, row on row, going back into the brightness, slithering to the floor with a sound like an audience drawing breath; and the seats under them were not empty. They had been waiting to be clapped for. They were white, and there were ten thousand of them, and they began to stand."),
    T('chenle', 'surprised', "{^What did you DO?^} The note's gone. It's— there's six of them. There's six notes. It's a chord, it's a— I've never heard that chord, that's not a real—"),
    T('fuuka', 'surprised', "I can hear you! All of you, I can hear all six, you're so loud, you're like bells—"),
    T('chaewon', 'serious', "Again."),
    N("She said it to herself. One word. As if she'd turned a page and found her own handwriting."),
    N("She didn't have an Evoker. None of them did. She had a counter with a cracked glass, and she held it out in front of her at arm's length and pressed the lever down, once, and the thing that had been standing behind her all her life, patiently, with a ledger, stepped forward and was counted."),
    { summon: 'samseung-halmang', name: 'Samseung Halmang', sub: 'She who counts every one in.' }, // NEEDS: summon art samseung-halmang
    { music: 'core' }, // the Act VI battle theme debuts from here (Dec 18: "core to myself"; places-extra 'core', battles well.js 'eqx-core'; "MAKE THE SKY FALL" is saved for the final fight)
    N("Sakura put the dead pink microphone to her mouth and didn't narrate. She shouted. No words in it. Just her own voice, cracking in the middle, the first sound she'd made in a year that wasn't about somebody else. Something laughed back from over her shoulder, bare-armed and stamping."),
    { summon: 'ame-no-uzume', name: 'Ame-no-Uzume', sub: 'She who made them open the door by laughing.' }, // NEEDS: summon art ame-no-uzume
    N("Kazuha didn't raise her arm. She put both feet flat on the end mark and bent her knees and held. Just held, the way a stone holds. Behind her there was the sound of water, and of strings."),
    { summon: 'benzaiten', name: 'Benzaiten', sub: 'Everything that flows.' }, // NEEDS: summon art benzaiten
    { n: "Eunchae lifted the camera and turned it round on herself, the lens an inch from her wet face, and pressed. The flash went. In it, for the thirtieth of a second it lasted, there was somebody standing with her who'd been put out of a house for telling the truth and had made her own luck on the road.", sfx: 'click' },
    { summon: 'gameunjang-agi', name: 'Gameunjang-agi', sub: 'By my own fortune.' }, // NEEDS: summon art gameunjang-agi
    N("Yunjin's was already awake. It had been awake since November. But it had stood behind her all that time with its face turned away, looking back down a road. It turned round now. She didn't look at it. She looked left."),
    { summon: 'bari-returned', name: 'Bari, Returned', sub: 'She who went, and came back with the water.' }, // NEEDS: summon art bari-returned
    N("Five lights on a white stage. They were good lights. They were lamps in windows, the kind you see from a road at night and know which house is yours."),
    N("They turned to her. All five. Not to be told what to do. Only because she was in the middle, and that was where you looked."),
    N("Solar stood on the center mark with her hands empty."),
    N("She held one out. Palm up, flat, as she'd held it in a kitchen on a Monday beside a boy's. Nothing answered then. A swept room, and nobody in it."),
    N("She didn't call. She hadn't called on Saturday either, when it went up; she'd let go. She only stood where she stood, on a cross of tape, on purpose, with five people round her who'd chosen the worse thing, and thought: *I'm here. This is where I am. If you're mine, this is where I'll be.*"),
    { n: "The seam in the sky opened like an eye.", sfx: 'chime' },
    N("It came down the rope. It didn't fall; it came home, the way a tide comes, the whole white noon that had lain on the town for eight days pouring back toward one point. The roofs overhead went dim. The ten thousand white things in the stalls threw shadows, long ones, pointing away from her. For the first time since the fifth of March there was a place the light was coming *from*."),
    N("It was her. Her own. The thing that had let her be exactly who each of them needed. It had been up there with nobody inside it, being that for everybody. It came into her hand and up her arm and filled the swept room to the corners, and there was no veil on it now. No bells. No woman standing between her and the glare, taking the edge off. Only the sun, with its face bare, looking out of hers."),
    { summon: 'haenim-ascendant', name: 'Haenim, Ascendant', sub: 'The one they gather round.' }, // NEEDS: summon art haenim-ascendant (too bright to look at; brighter than every other card)
    N("Nobody could look at her. Chaewon had her forearm over her eyes. Sakura had turned her head. Eunchae had the camera up, by instinct, and the back of it had gone to pure white, edge to edge, and she was laughing."),
    N("Only Yunjin looked. With her eyes streaming. Straight at her, from the next mark."),
    T('yunjin', 'happy', "There she is. There's my girl. God, you're a lot."),
    { join: 'chaewon' },
    { join: 'sakura' },
    { join: 'kazuha' },
    { join: 'eunchae' },
    { flag: ['eqx-s6-awakened', 'joined-chaewon', 'joined-sakura', 'joined-kazuha', 'joined-eunchae', 'eqx-s6-sixstrands'] },
    N("The house was on its feet. Ten thousand of them, white, faceless, each with its hands raised to clap. They'd come for a show that never ended, and they wanted it back. They began to come down the aisles."),
    T('sakura', 'serious', "Okay! Okay, we've got a crowd, we've got a hostile crowd, and for the first time in my career I've got something to hit them with—"),
    T('chaewon', 'serious', "Six. Count off. Don't lose anybody. I'll know."),
    T('haechan', 'neutral', "Sol. I don't know what I'm looking at. I can see it from here. Whatever that was, do it again."),
    { battle: { id: 'eqx-s6-0314', op: 'eqx-s6-0314', kind: 'operation', title: 'The Still Hour · The Encore', desc: 'A stage in the sky, and a house that will not let the show end: ten thousand white seats, standing up, with their hands raised.', forced: true } }, // NEEDS: op eqx-s6-0314 (The Encore, Lv 60; second form: the audience stands up and becomes it; Six Strands usable)
    { place: 'The Sky · ↑20', time: 'The Still Hour', bg: 'eqx-s6-stage', music: 'tender', soft: true }, // art: eqx-s6-stage (Act VI art, wired Dec 18)
    N("Afterward it was a plywood stage. Twelve feet wide. Scuffed black paint, screw heads, a strip of white tape along the lip. It hung in the open sky on nothing, with white dust all over it, and six crosses of blue tape, and no house. The song had stopped. Nobody missed it. They knew how it went."),
    N("They sat on the edge with their legs over. Six in a row. Under their feet, a long way down, the roofs of Iwatodai lay the right way up, and every chimney and aerial had a shadow, a short clear one, pointing away from where she sat."),
    N("Her own lay behind her on the boards. She kept turning round to look at it."),
    T('eunchae', 'neutral', "Did everybody... was there a... I was on some stairs."),
    T('kazuha', 'neutral', "There weren't stairs. It was a beach."),
    T('sakura', 'neutral', "It was a roof, and I'll fight both of you."),
    N("They looked at each other. Then all five looked at her, to settle it; and she opened her mouth, and found she had nothing. No shore. No roof. Only a middle, and what had crossed behind it."),
    T('solar', 'neutral', "I don't know what it was. I know where I was standing."),
    T('yunjin', 'neutral', "Yeah. That's about the size of it."),
    { n: "They went down the rope in the last of the white hour. At the bottom Chaewon stood at the well's lip and clicked them out, one for each pair of feet on the stone. She didn't look at the window until the end. She wrote it down. She ticked it. She showed nobody, and all of them knew.", sfx: 'click' },
    T('chaewon', 'neutral', "Six out."),
    N("Haechan was standing by the persimmon. He'd taken the headset off. He had it in both hands, and he was looking at Solar the way he'd looked at the bar of light on the kitchen floor. He didn't come over. He lifted his chin at her, once. *Later.*"),
    N("At five past twelve the light came down, and the shadows grew back under the tree and the bench, the same short noon ones as every day that week. There was one more of them now. It lay on the stones behind her heels, small and dark and ordinary; and a white dog who had not moved off the rope in eight days stretched his neck out, without getting up, until his nose was in it, and sighed.")
  ] });

  /* ── A14 · Mon 3/14/2011 · the roof ── what they remember, and how badly it fits */
  E.push({ id: 'eqx-s6-roof', date: '3/14/2011', slot: 'late', flag: GATE, consumes: false, title: 'bad at auditions',
    place: 'Kirijo Guesthouse · Roof', time: 'Late Night',
    cast: { solar: 'Solar', yunjin: 'Yunjin', chaewon: 'Chaewon', sakura: 'Sakura', kazuha: 'Kazuha', eunchae: 'Eunchae' },
    scene: [
    { place: 'Kirijo Guesthouse · Roof', time: 'Late Night', bg: 'eqx-kirijo-guesthouse-roof-night', music: 'tender' }, // NEEDS: a held-light version of eqx-kirijo-guesthouse-roof-night
    N("Nobody could sleep, so they went up. It was half past one and bright as ever, and the only shade on the roof was the wedge the water tank threw, four feet of it. They sat down in that without discussing it, six in a space for two, knees touching, like people round a fire that gave off dark."),
    N("Eunchae had brought every snack in the guesthouse. Sakura had the dictaphone and hadn't switched it on. Chaewon had a roll of blue tape round her wrist like a bangle."),
    T('sakura', 'neutral', "Right. I'm going to say what I've got, and then you say what you've got, and nobody's allowed to say *that's not how it was*, because I already know."),
    T('sakura', 'neutral', "I've got a roof. Hot tiles. I've got my feet knowing a thing my head doesn't. And I've got you five, except you're not, you don't look like you. I couldn't draw one face. I just know who's standing where."),
    T('kazuha', 'neutral', "I have sand. And the cold. And being at the end, and being glad of it. That's all. It's less than a dream. If I'd dreamed it I'd have forgotten it by breakfast."),
    T('eunchae', 'neutral', "I've got being late! I'm always late in it! And you all turn round and nobody's cross."),
    T('chaewon', 'neutral', "A room. Boards. Marks. I put them down."),
    N("She turned the roll of tape on her wrist."),
    T('chaewon', 'serious', "And I have a sentence. Not a memory, a sentence, like something I once had to learn for a test. *We kept the hours out.* I don't know what it means. I know it's true the way I know my own phone number."),
    N("It went round the ring. Solar felt it land in each of them and sit. *The hours.* She had lived through a hidden one, green, with coffins in it. A red one that asked at every door. She was sitting in the third."),
    T('kazuha', 'neutral', "By doing that. What we did tonight."),
    T('chaewon', 'neutral', "I think so. I think that's all we ever did. I think it's a very boring job and we were good at it."),
    T('eunchae', 'neutral', "But a beach isn't a roof."),
    T('sakura', 'neutral', "No."),
    T('eunchae', 'neutral', "And a roof isn't some stairs. So which one was it? Where was it? What was it *called*?"),
    N("Nobody had that. They looked for it; she watched them look, five faces turned inward, and come back with their hands empty. There wasn't a word. There was a place the shape of a word, worn smooth, like the dip in a step."),
    C(O("Maybe it doesn't have one.", [
        T('yunjin', 'neutral', "It doesn't. I've been trying since I was six. You get to the edge of it and there's just your own life there, holding up a picture. It's the only thing any of us has got to see it with."),
        T('yunjin', 'neutral', "Mine's a line. People, in a line. That's not even a place.")
      ]),
      O("I didn't get anywhere. Just the middle.", [
        T('yunjin', 'neutral', "Yeah. You wouldn't. You're what we were standing round. You don't see the campfire from inside the campfire."),
        T('yunjin', 'neutral', "Mine's not a place either, if it helps. It's a line. People, in a line.")
      ])),
    { n: "Chaewon had got up. She'd peeled the end of the tape free, and she was walking the roof with her head down, measuring by foot. She tore a strip with her teeth. She put it down on the concrete, and another across it. A blue cross.", sfx: 'scratch' },
    N("She did six. It took her four minutes. She didn't check the distances twice. When she'd finished there was a shape on the guesthouse roof that Solar could have walked onto with her eyes shut, and Chaewon stood on her own mark and looked at the middle one, and then at the roll in her hand."),
    T('chaewon', 'sad', "I've put this down before. On a floor at home. I put five and then I stood there with the tape, and I put a sixth, and I didn't know why. The others asked. I said it was for spacing."),
    T('chaewon', 'sad', "I did it in Seoul, too. In a music room. And in a basement off a campus with a mirror that didn't go all the way up. Three different girls with my name. Every one of them stood on a floor with a roll of tape and thought, there's one more."),
    T('sakura', 'neutral', "One more was *her*, though. In those. We'd none of us met Yunjin. Not in two out of three."),
    N("She said it carefully. She was looking at Yunjin, who had her knees up and her chin on them, and the hood back for once."),
    T('sakura', 'neutral', "But I knew your voice. I've been thinking about it for an hour. In Seoul I used to count myself in before a take and hear it lower. Like somebody was doing it with me, a bit behind, with a cold. I thought it was the monitors."),
    T('eunchae', 'neutral', "I listened for it! After five! I always did one more second, I told Solar-unnie, I said there's a sixth second and I don't know what's in it!"),
    T('kazuha', 'neutral', "We always leave room. I said that to you in February, Solar-ssi. I thought I meant you."),
    T('kazuha', 'sad', "I meant two. There were two places I kept sweeping. The middle and the end."),
    { n: "They were all looking at Yunjin now. She let them. She reached over and took a rice cracker out of Eunchae's bag, and ate it, and brushed off her hands.", sfx: 'bag' },
    T('yunjin', 'neutral', "Okay. You want to know how I found you. It's not a good story. It's a story about being really bad at auditions."),
    T('yunjin', 'neutral', "I'm from Incheon. One Incheon. You all know that; you've each got three of everything and I've got the one. One mother, one street, one bus. I used to be jealous, in the summer. Then I worked out it means I only have to be found in one place."),
    T('yunjin', 'neutral', "I started dancing at nine. I was good. I'm not being modest, I was properly good, I had the feet. And I couldn't get in anywhere. I'd go to an open call, and they'd put us in rows, and the teacher would come down the row with a stick and go, *you. Close up.*"),
    T('yunjin', 'neutral', "I'd leave a gap. On my left. Every time. I didn't know I was doing it. They'd move me, I'd drift. They'd put a girl in it, and I'd spend the whole number trying to dance round her like she was a pillar. I got thrown out of a studio in Bupyeong for it. The woman said I had *an attitude about spacing*."),
    N("Sakura laughed. Yunjin's mouth went up at one corner."),
    T('yunjin', 'neutral', "Eleven auditions. I kept a list. I was fifteen, and I'd decided I'd do one more, and then I'd go and work in my aunt's shop."),
    T('yunjin', 'neutral', "It was Songdo. Third floor, over a place that sold phone cases. I was late. I come in, and there's four girls at the barre, and they've left the end. They hadn't finished warming up and they'd left the end of the barre open, like you'd leave a chair."),
    T('yunjin', 'sad', "So I went and stood in it. And it was a wall. On my left. It was the first time in my life there'd been a reason for the gap. I thought, oh. It's a wall. That's fine. I can stand next to a wall."),
    T('yunjin', 'neutral', "I didn't get the gap wrong once that day. The teacher never looked at me. I thought I'd finally fixed it."),
    N("She pulled her sleeves down over her hands."),
    T('yunjin', 'neutral', "I hadn't fixed it. I'd just found the four people in the world who were leaving the same gap. You were all doing it. I watched you for three years. Chaewon's got her tape. Kazuha stands a foot further out than she needs to. You were leaving room for me before I walked in, and you went on leaving room after, for somebody else, and none of you ever said one word about it."),
    T('yunjin', 'sad', "And I'd known since I was little. Not this. Not roofs and beaches. I just knew there was somebody I was supposed to be standing next to, and that she'd gone on ahead."),
    T('solar', 'neutral', "You never said."),
    T('yunjin', 'neutral', "What would I say? *Hi, you don't know me, there's a hole in every room I've ever been in and it's shaped like you.* I said wifey. That was as close as I could get it. I was hoping you'd laugh."),
    N("Solar had laughed. Every time. For years, in one life, at a girl in a borrowed jacket who called her that across a harbor."),
    T('yunjin', 'neutral', "And you can't hand it to somebody. That's the other thing. I could have sat you down in June and told you all of it, and you'd have believed me, because you're nice. And then you'd have had it because I gave it to you."),
    T('yunjin', 'serious', "You saw what that's worth. Tonight. Something offered every one of us the thing we wanted most, wrapped, for nothing. That's the trick. A thing you're handed isn't yours."),
    T('yunjin', 'neutral', "You had to walk onto it yourself. All of you. I just had to stand at the end of the line and not say anything for three years, which, if you know me."),
    N("Eunchae had crawled across the ring and put her head on Yunjin's knee. Kazuha was sitting very straight with her eyes shut and tears running down to her chin, neatly."),
    C(O("So what's the whole story?", [
        T('yunjin', 'neutral', "You went first.")
      ]),
      O("(Move over so you're on her left.)", [
        N("She got up and went round the ring and sat down again, on the concrete, on Yunjin's left. Close. Shoulder against shoulder. Yunjin went still. Then she breathed out, a long one, and all of her weight came over, at last, onto something that pushed back."),
        T('yunjin', 'neutral', "...Yeah. There. That. You want the whole story? You went first.")
      ])),
    T('yunjin', 'neutral', "That's it. You went down to see what it was like. To be a person. To be somebody's kid. I don't know why. I think you were worried about them."),
    T('yunjin', 'neutral', "And we came after you. One, two, three, four, five. We'd have come after you anywhere. We did. We keep doing it, every time, all of us in different shoes, turning up in the same room going *huh, small world.*"),
    T('yunjin', 'happy', "{_You went first._} We came after you. That's the whole story. It's not long."),
    N("Nobody said anything for a bit. Where her legs stuck out past the edge of the tank's shade, into the glare, Solar's sneakers had shadows under them. She'd been checking, on and off, the way you check a pocket for keys. They were still there."),
    T('chaewon', 'neutral', "There was somebody else. In it. I'm not the only one who had that."),
    N("Five heads came up."),
    T('kazuha', 'neutral', "Behind her. Yes."),
    T('sakura', 'neutral', "I couldn't turn round. I tried. It's not in the steps."),
    T('eunchae', 'neutral', "It went dark for a second! Nice dark! Like when somebody stands in front of the heater."),
    T('yunjin', 'neutral', "I don't know who that is."),
    N("She said it too quickly. Then she shook her head, annoyed with herself."),
    T('yunjin', 'neutral', "No. I really don't. That's not me being careful. I've got the line, and I've got my left hand. Whoever crosses back there isn't in the line. I never once saw a face."),
    T('yunjin', 'neutral', "He's not one of us. That's all I've got. I don't even know why I said {!*he*!}."),
    N("Solar thought of the back of her own neck. A coolness. A hand lifted off. She didn't say anything; she wanted to keep it a little longer before it was a thing six people discussed."),
    { n: "They stayed up there till the clock tower struck three. Somewhere in it Sakura switched the dictaphone on, and set it in the middle of the ring, on the center mark, and nobody said a word for the whole side of the tape. Six people breathing. A rice cracker. Far down, the harbor lay as flat and white as it had all week, and the sun stood over the bridge. That hadn't changed. One thing at a time.", sfx: 'bong' },
    T('sakura', 'neutral', "That's the one I'm keeping. Off the record."),
    N("When Solar stood up to go she was on the middle cross. She hadn't chosen it. She looked down at the blue tape under her sneakers, and at her own shadow lying on it, short and plain, like anybody's, and at five girls who were going to wake up tomorrow in a bright town and have to tell forty people that nothing they'd been given was theirs."),
    N("It would hold. It was only tape, on a roof. But Chaewon had pressed every strip down with her thumb, and it would hold."),
    { flag: 'eqx-s6-remember' }
  ] });

  /* ── A15 · Tue 3/15/2011 · counting ── his tell is something he noticed about himself, and doesn't like */
  E.push({ id: 'eqx-s6-counting', date: '3/15/2011', slot: 'early', flag: GATE, consumes: false, title: 'where to stand',
    place: 'Iwatodai Dorm · Kitchen', time: 'Morning',
    cast: { solar: 'Solar', haechan: 'Haechan', chenle: 'Chenle' },
    scene: [
    { place: 'Iwatodai Dorm · Kitchen', time: 'Morning', bg: 'eqx-iwatodaidorm-kitchen', music: 'tender' },
    N("She came down at seven and they were both at the kitchen table. Chenle had his laptop open and one earbud in and the look of someone who hadn't been to bed. Haechan was eating cereal out of a mixing bowl, standing, with his hip against the counter."),
    N("The rack by the sink had a shadow. So did she. She looked at the two of them on the tiles, side by side, for a while, before she got a cup down."),
    T('chenle', 'happy', "Okay, you have to hear this, I've been waiting four hours for somebody to wake up who'd get it. Sit. Put this in."),
    N("He gave her the other earbud. On the screen was a waveform, a long flat band, perfectly even, like a ribbon laid on a table. He'd named the file *one note.wav*."),
    T('chenle', 'neutral', "That's the sky. Friday to last night. Seventy hours, I sped it up. Listen to how boring it is."),
    { n: "It was a hum. High, and steady, with no grain in it. It didn't waver or swell. It was the sound a glass makes with a wet finger on the rim, if the finger never tired.", sfx: 'glass' },
    T('chenle', 'neutral', "Now here's midnight and a bit. Watch the picture."),
    { n: "The ribbon ran on. Then, at a place he'd marked with a red flag, it tore. One band went to six. She saw it happen: six lines peeling off the one like strands coming out of a braid, each finding its own height, and in her ear the hum opened into a chord. Low, and wide, and a little rough. Six notes that didn't sit in any scale she knew and sat with each other as if they'd grown that way.", sfx: 'glitch' },
    N("One was brighter than the rest. It was in the middle. The other five leaned on it."),
    T('chenle', 'serious', "That's you. I'm pretty sure. I can tell 'cause when you talk on comms it's got the same top end."),
    T('chenle', 'neutral', "And it breathes. See the little dips? Every few seconds. That's six people needing air. The one note never did that. I didn't know how much I hated it until it stopped."),
    T('chenle', 'happy', "I'm gonna build a track on it. I'm serious. I've never heard that interval. I think you guys invented a chord."),
    T('haechan', 'neutral', "He's played it forty times. I counted. I'm counting everything now, it's a lifestyle."),
    { n: "He rinsed the mixing bowl and set it in the rack, upside down. He dried his hands on his hoodie. He took a long time over it.", sfx: 'plate' },
    T('haechan', 'neutral', "Chenle. Go to bed, man. You look like a haunted house."),
    T('chenle', 'neutral', "I'm fine. I'm— yeah. Okay. Don't close the laptop, it's rendering."),
    { n: "He went. They heard him on the stairs, humming it, getting it slightly wrong. Haechan waited until the humming had gone round the landing.", sfx: 'steps-wood' },
    T('haechan', 'neutral', "So I saw it."),
    T('haechan', 'neutral', "Not, like, in detail. It's twenty floors. But that stage hangs out past the edge of the school roof, and if you go and stand at the far corner of the courtyard, by the bike shed, and look up between the gym and the clock tower, there's a gap. You can see the whole front of it. Like a seat in the balcony."),
    T('haechan', 'neutral', "I watched you walk up to a white thing with your face and put your hand on it. I watched the six of you do... that. Whatever that was. I saw the light come down the rope into your hand. I had to look at it through my fingers."),
    T('haechan', 'smirk', "You looked great, by the way. Terrifying. Ten out of ten. I'd see it again."),
    N("She waited. He picked a piece of cereal off the counter and ate it."),
    C(O("You're not going to ask what it was.", [
        T('haechan', 'neutral', "Nope. You don't know either. I can tell. You've got the face of somebody who got handed the last page of a book."),
        T('haechan', 'neutral', "When you know, you'll say. I'm fine on the bench. I've got snacks.")
      ]),
      O("(Wait. He's not finished.)", [
        N("She poured the coffee and let it be quiet. He'd never once filled a silence he wasn't ready to. It was one of the things about him that people who thought he talked too much had never noticed.")
      ])),
    T('haechan', 'serious', "Here's the thing I don't like. And it's not you. It's me."),
    T('haechan', 'neutral', "I went and stood by the bike shed at about ten to twelve. Before the music changed. Before anything happened up there. Chenle was yelling at me to hold a cable and I just put it down and walked across the yard and stood in that one spot and looked up."),
    T('haechan', 'neutral', "I've been in that courtyard every night for a week. I didn't know there was a gap. You can't see it from the tree. I never looked for one."),
    T('haechan', 'serious', "I knew where to stand to watch it. {.That's the part I don't like.}."),
    N("He said it lightly. He was looking at the bar of light on the floor."),
    T('haechan', 'neutral', "It's probably nothing. I've got good instincts for sight lines, I've snuck into a lot of concerts. But I wrote it down."),
    { n: "The receipt came out of his pocket. It had grown. He'd taped a second one to the bottom of it. He turned it so she could read the last line, under *chairs: 2*, in the same small lowercase.", sfx: 'page' },
    N("{!*bike shed. 11:50. didn't decide to.*!}"),
    C(O("(Put your hand over the line. Just for a second.)", [
        N("She laid her palm on the receipt, on the counter, over the last line. He looked at her hand. He put his own down beside it, not on it, the left one, with the line across the palm."),
        T('haechan', 'neutral', "Yeah. I know. Me too."),
        N("She didn't know what he thought she'd said. It seemed to be the right thing.")
      ]),
      O("What else is on the list?", [
        T('haechan', 'smirk', "Wouldn't you like to know. It's mostly bread. There's a lot about bread."),
        T('haechan', 'neutral', "I'll show you when it's got ten things on it. Ten's a list. Nine's a guy with a receipt.")
      ])),
    T('haechan', 'neutral', "Anyway. Nice shadow. I see you've got one. Very slimming."),
    N("He knocked his shoulder against hers on the way past, and took the last of the coffee, her coffee, out of her hand, and drank it going up the stairs."),
    { flag: 'eqx-s6-hc-watching' }
  ] });

  /* ── A16 · Tue 3/15/2011 · the board ── */
  E.push({ id: 'eqx-s6-board', date: '3/15/2011', slot: 'evening', flag: GATE, consumes: false, title: 'take nothing',
    place: 'Iwatodai Dorm · Command Room', time: 'Evening',
    cast: { mitsuru: 'Mitsuru', akihiko: 'Akihiko', fuuka: 'Fuuka', yukari: 'Yukari', junpei: 'Junpei', aigis: 'Aigis', solar: 'Solar', chaewon: 'Chaewon', sakura: 'Sakura' },
    scene: [
    { place: 'Iwatodai Dorm · Command Room', time: 'Evening', bg: 'eqx-iwatodaidorm-commandroom', music: 'tension' },
    { n: "Mitsuru had the board carried back upstairs. She'd shut the blinds, all of them, and the command room was the dimmest place in the building, a brown dusk with white lines round every slat. People came in and blinked. They sat where they'd sat for two years.", sfx: 'rattle' },
    N("The top line was there. *TUE 3/15/2011. SUN: 61°. UNCHANGED.* The ink was wet. Solar had stopped asking who wiped it."),
    T('mitsuru', 'serious', "I'll be brief. As of last night we have six people who can describe what is happening to this town, and I intend to have it described."),
    T('mitsuru', 'neutral', "Chaewon. Sakura. You asked to speak for the six. Please."),
    N("They'd come in their own clothes, not the rehearsal ones. Chaewon had the notebook. Sakura had nothing in her hands at all, and didn't seem to know where to put them."),
    T('chaewon', 'neutral', "Three things. I've numbered them."),
    T('chaewon', 'neutral', "One. Since the sixth of March, if a person in Iwatodai wants something badly enough, they get it. They don't have to ask aloud. It arrives finished. It's always exactly right."),
    T('chaewon', 'neutral', "Two. A person who takes one stops. Not at once. First they stop needing things. Food. Sleep. To sit down. Then they stop moving from one moment to the next; Eunchae has photographs, I'll pass them round. Then they go white."),
    T('chaewon', 'serious', "Three. When they're white all the way through there's nothing in them. Akihiko-san knows what there is instead."),
    N("Akihiko was by the door with his fists in his jacket pockets. He nodded, once. He'd left the kit bag upstairs on his desk, with a fresh cup of tea in front of it."),
    T('sakura', 'neutral', "We want a word for it. You can't brief on *the thing*. I tried this morning and I sounded like a horror trailer."),
    T('sakura', 'serious', "It isn't dying. Kanda-san wasn't dead at that door, not the way he was dead in January. He was happy. He was the happiest he'd ever been and he was going to stay exactly that happy until somebody touched him."),
    T('sakura', 'neutral', "So. Stilled. That's ours. *The stilling.* Like a pond. I'm not married to it."),
    T('mitsuru', 'neutral', "It will serve."),
    { n: "She wrote it on the board, under ARRIVALS, in capitals, and underlined it. THE STILLING. It looked like the title of a lecture.", sfx: 'scratch' },
    T('junpei', 'neutral', "Okay, so, dumb question from the back. I took one. The book. Somebody fixed my handwriting. Am I gonna go all... statue?"),
    T('chaewon', 'neutral', "Did you keep it?"),
    { ifFlag: 'eqx-s6-awake-lounge', then: [
      T('junpei', 'neutral', "I ripped it out."),
      T('chaewon', 'neutral', "Then no. That's the only good news I have, and I've checked it five times. If you give it back, it goes. It doesn't argue. You just have to want your own thing more than the nice one, and say so, or do so, where it counts.")
    ], else: [
      T('junpei', 'sad', "...It's still in the book. It's really neat, Chaewon. It's the neatest thing I own."),
      T('chaewon', 'neutral', "Then I can't tell you no. I can tell you the only good news I have, and I've checked it five times. If you give it back, it goes. It doesn't argue. You just have to want your own thing more than the nice one, and say so, or do so, where it counts."),
      T('junpei', 'neutral', "Yeah. ...Yeah. I'm working up to it.")
    ] },
    T('yukari', 'sad', "And if you don't know you took one? I didn't know. I thought my fingers had just toughened up."),
    T('fuuka', 'neutral', "Then somebody tells you. That's what the rest of us are for. I can hear it now, a little, when someone's holding one. They go quiet in a particular way. Like a held breath."),
    T('aigis', 'neutral', "I propose a rule. I find rules clarifying."),
    T('aigis', 'serious', "Nobody takes anything they did not ask for. If an object, a capability or a person arrives unrequested, it is to be reported before it is used. I include warmth."),
    T('mitsuru', 'serious', "Seconded. It goes on the board."),
    { n: "She wrote it under the title. *TAKE NOTHING YOU DID NOT ASK FOR.* And, after a moment's thought, beneath, smaller: *THIS INCLUDES TEA.*", sfx: 'scratch' },
    T('junpei', 'happy', "What about a vending machine? If it gives you two?"),
    T('mitsuru', 'neutral', "Put one back, Iori."),
    N("It got a laugh. A thin one, a real one. People were frightened in that room. Solar looked round at them and nearly wept with relief at it: Yukari picking at her own fingertips, Junpei with his cap in his hands, Fuuka with her headphones round her neck and a line between her brows. Nobody looked as if they'd slept well."),
    C(O("There are sixty thousand people out there who don't know.", [
        T('mitsuru', 'serious', "Yes. And we cannot wake them door to door. Kirijo will have to consider what can be said publicly without causing every person in the city to wish, at once, for it not to be true."),
        T('mitsuru', 'neutral', "Which it would then, presumably, grant.")
      ]),
      O("My parents have taken one. All six.", [
        N("The room went quiet. Yukari's hand came across the table and stopped an inch from hers."),
        T('mitsuru', 'serious', "I know. I have seen Mr. Kim's tapes. That is not a thing I'm prepared to brief on tonight, and I don't believe you are either. It's on my list.")
      ])),
    T('mitsuru', 'neutral', "Which brings me to the list. I keep a record of this year's dead. I have since April. It seemed the least one could do. I'd like it read into the minutes, so that we are clear who has come back and is therefore at risk a second time."),
    { n: "She took it from the folder. A card, cream, the good stock. Solar had seen it once before, in a hall full of incense, in that same hand; Mitsuru hadn't needed to look at it then. *Hata Isamu. Tanabe Koji.* She'd said every name to the room, one at a time, with a breath between, in a voice that didn't shake once.", sfx: 'page' },
    N("Mitsuru unfolded it and held it out to the light from the blinds."),
    T('mitsuru', 'neutral', "As of the fifth of March, the following."),
    N("{_And she read nothing._}"),
    N("It was blank. Solar could see it from where she sat. Both sides, when Mitsuru turned it. Cream card, not a mark. Not a dent where a pen had been."),
    N("Mitsuru stood with it in her hand. Her eyes went down it, slowly, left to right, line by line, exactly as if there were lines. She reached the bottom. She laid it on the table and squared it to the edge with one finger."),
    T('mitsuru', 'neutral', "{%Good. That's in order, then.%}"),
    T('akihiko', 'serious', "...Mitsuru."),
    T('mitsuru', 'neutral', "Yes?"),
    T('akihiko', 'serious', "You didn't read anything out."),
    T('mitsuru', 'neutral', "There was nothing to read, Akihiko. I checked it this morning. It's entirely in order."),
    N("She said it pleasantly. There was no half tone in it; it was her own voice, crisp and a little impatient. That was what made the skin move on Solar's arms. She wasn't being spoken through. She simply couldn't see what was missing, the way you can't see the back of your own head."),
    N("It had been the heaviest thing she carried. Every name, in her handwriting, on her family's account. Somewhere in the last nine days she must have looked at it, late, alone, and wished."),
    N("Nobody said it. Akihiko's jaw worked. Aigis had turned her head and was looking at the blank card with great attention. Chaewon, very quietly, opened her notebook to a clean page, and wrote *Hata*, and under it *Tanabe*, and kept going."),
    T('mitsuru', 'serious', "That's all. Climbing parties as posted. The Night Side from tomorrow. Dismissed."),
    N("They filed out past the board. Solar was last. At the door she looked back, and Mitsuru was standing in the brown dusk with the pen uncapped, facing the top line, the one about the sun, reading it over as though she were not quite sure it was hers."),
    { flag: 'eqx-s6-briefed' }
  ] });

  /* ── A17 · Wed 3/16/2011 · the Night Side ── the Still Hour */
  E.push({ id: 'eqx-s6-night-side', date: '3/16/2011', slot: 'evening', flag: GATE, consumes: false, title: 'the held night',
    place: 'The Sky · The Night Side ↑21', time: 'The Still Hour',
    cast: { solar: 'Solar', haechan: 'Haechan', chenle: 'Chenle', yunjin: 'Yunjin', kazuha: 'Kazuha' },
    scene: [
    // BG: eqx-sky-night-21 — The Sky, the Night Side, ↑21: the Well's stone landing hung over still black water that goes to every horizon; a black sky with stars like nail heads, none twinkling; an enormous full moon, far too close, stopped, held inside a cage of its own white rays like bars. The golden rope the only warm thing.
    { place: 'The Sky · The Night Side ↑21', time: 'The Still Hour', bg: 'eqx-sky-night', music: 'night' }, // art: eqx-sky-night (Act VI art, wired Dec 18)
    { n: "Above the stage the rope went through the boards and on. They climbed it on Wednesday, in the white hour, past the trapdoor and the six crosses of tape. One landing further, the sky turned over.", sfx: 'creak' },
    N("It was like putting her head through the surface of a lake from underneath. White, white, and then black. She hung on the rope with her eyes useless and her heart going and felt, on her face, for the first time in eleven days, cool air."),
    N("It was night. A whole one, laid out to every edge. Black sky, and under it black water, so flat it doubled every star. The stars didn't flicker. They were small and hard and fixed, like nail heads in a board. The landing stood up out of the water on nothing, the same worn stone, and when Kazuha stepped onto it the sound of her foot went out across the flat and didn't come back."),
    T('kazuha', 'neutral', "Oh. I'd forgotten it was like this. I'd forgotten you could rest your eyes."),
    T('yunjin', 'serious', "Don't rest anything. Look up."),
    N("The moon was there. It was full. It was far too big, as though the sky had been pulled down close; it took up a quarter of the dark, low over the water, every sea and crater on it as clear as a coin's face."),
    N("It wasn't moving either. That wasn't what stopped her breath. There were {!bars!} on it."),
    N("Its own light. The rays that should have come off it soft, in a haze, came off it straight, white and rigid, in a ring, and bent back at their ends and met behind it. A cage. A lantern's ribs, with the lamp inside. The moon hung in the middle of its own shining like a moth under a glass, and nothing of it reached the water. The water was lit by the stars alone."),
    T('yunjin', 'neutral', "That's the other one. I've got that much. There were two lights. Yours, and that."),
    T('solar', 'neutral', "It's shut in."),
    T('yunjin', 'neutral', "Yours got let run. Everywhere, on everyone, with nobody in it. That one got put away. Somebody decided a town that's always noon doesn't need it."),
    N("She looked at it for a long time. It was so close. She had the strong, stupid feeling that if she called, it would turn round."),
    T('chenle', 'neutral', "Okay, so, different floor, different sound. It's not the one note up there. It's lower. It's got a pulse."),
    T('chenle', 'serious', "Somebody's humming. I'm not kidding. It's a hum, like a person. It's really far down in the mix, under the water noise. I'll boost it. Haechan, tell me if this is feeding back, you've got the good ears."),
    { n: "A click, on the line. A hiss. Then, very small in her headset, a sound like someone humming with their mouth shut in the next room. Four bars, a turn, four bars. It went round. It didn't finish.", sfx: 'glitch' },
    N("Nobody spoke at the bottom of the rope. She could hear the courtyard: a leaf, the dog's tags, Chenle's chair."),
    T('haechan', 'neutral', "...Play that again."),
    T('chenle', 'neutral', "It's live, it's just doing it. That's all it does."),
    T('haechan', 'neutral', "No, I know that one. Hang on. I know it. That's a real thing, that's not a moon noise, somebody wrote that."),
    N("She heard him hum it back. Under his breath, close to the mic, a half step behind the sky. He got the first four bars. He got the turn. Then he stopped, on an in-breath, the way you stop on a stair in the dark when your foot expects another."),
    T('haechan', 'serious', "There's a fourth bar. It goes somewhere. I can't get it. It's right there."),
    T('haechan', 'neutral', "It's not one of mine. I'd know if it was mine. Mine ends, it's on my laptop, it's got a name. This is like something somebody sang at me once. I couldn't tell you who."),
    T('haechan', 'smirk', "This is gonna bug me for a week. Thanks, Chenle. Great feature."),
    C(O("Don't force it.", [
        T('haechan', 'neutral', "I'm not forcing it. I'm standing in a schoolyard humming at a dog. This is the least force I've ever used."),
        T('haechan', 'neutral', "...It'll come. It's a tip-of-the-tongue thing. Those always come when you're in the shower.")
      ]),
      O("(Hum the first four bars back to him.)", [
        N("She hummed it. Up there, on a stone raft over black water, with the caged moon in front of her. Her voice went out across the flat. Four bars and the turn."),
        N("On the line he made a small sound, not a word."),
        T('haechan', 'neutral', "...Okay. Don't do that. That did something weird to my neck."),
        T('haechan', 'neutral', "No. Do it again later. Not on comms.")
      ])),
    N("The Usher was at the next ladder. It had come without their seeing it, white hood, dark lantern, the hand held out to a doorway in the night with the dorm step in it. Down here the lantern showed. It cast a small yellow round on the stone, warm, like a porch light."),
    N("{%*You don't have to,*%} it said. Yunjin walked past it as if it were a coat stand."),
    { n: "They went up one more floor that night and came down. At the bottom Chaewon clicked them out, and Koromaru lifted his head. Haechan was sitting against the persimmon with the headset pushed back and his eyes shut, lips moving, on the fourth bar of something, not getting it.", sfx: 'click' },
    N("He wrote it on the receipt. She saw him do it. He didn't show her that one."),
    { flag: 'eqx-s6-nightside' }
  ] });

  /* ── A18 · Thu 3/17/2011 · the monk ── the first one they watch go. He stills here; nothing breaks (that's 3/22) */
  E.push({ id: 'eqx-s6-mutatsu', date: '3/17/2011', slot: 'evening', flag: GATE, consumes: false, title: 'last orders',
    place: 'Paulownia Mall · Club Escapade', time: 'Evening',
    cast: { solar: 'Solar', chaewon: 'Chaewon', mutatsu: 'Mutatsu', barman: 'Barman' },
    scene: [
    { place: 'Paulownia Mall · Club Escapade', time: 'Evening', bg: 'eqx-clubescapade', music: 'city' },
    N("Chaewon asked her to come and count with her. That was how she put it. She had the doorman's old counter in one hand and the chrome one in the other and a page ruled into two columns, *MOVING* and *NOT*, and she'd done the mall and the strip and wanted a second pair of eyes on the club."),
    N("It was the one place in Iwatodai that had always been dark, and it was dark still: black walls, no windows, a blue light over the bottles. After eleven days Solar's eyes didn't know what to do in it. The music was on, low. Nine people on the floor, dancing. Chaewon watched them for a full minute, clicking."),
    T('chaewon', 'neutral', "Seven moving. Two not. The girl in the silver top hasn't shifted her weight since we came in. She's just being danced round."),
    T('chaewon', 'neutral', "And him."),
    N("At the end of the bar, on the stool he'd had since before she'd ever come to this town, sat the monk. Black robe, gray stubble, the big shaved head sunk between his shoulders. He had a glass in his hand. It was whisky, a double, neat, the amber of it lit blue from behind."),
    N("He had it at his lip. Tipped. The rim against his mouth and the whisky leaned up to the very edge of the glass. He wasn't drinking it. He wasn't putting it down. His elbow was on the bar, and the hand didn't shake."),
    T('barman', 'neutral', "He's been like that since nine. I'd say something, but he's paid, and he's quiet. First quiet night I've had out of him in fifteen years."),
    T('barman', 'happy', "Tell you what's funny. He ordered it and he said, *last one*. He's never said that. I said, Mutatsu-san, you've been saying one more since the bubble burst. He said no. He said he'd had some news."),
    N("His color was still his own. That was what she checked first, now, the way you'd check a stranger's hands. Red in the nose and cheeks, broken veins, a drinker's skin. Not white. Not yet. But his eyes were on the mirror behind the bottles, and they weren't moving over it. They were fixed on one thing in it."),
    N("She looked where he was looking. In the mirror, over his black shoulder, there was the corner table. The round one, in the alcove."),
    N("A woman sat at it, and a boy. She was perhaps forty-five, with a plain good coat and her handbag on her knees and her hands on the handbag. The boy was fourteen or so, long for it, with the monk's own jaw. There were two glasses of oolong tea on the table in front of them. They were looking at the back of the man at the bar. They weren't angry. They'd waited a long time. They had the faces of people in a station who can see the train."),
    N("She turned round. The corner table was there. The woman, the boy, the two glasses. They were as solid as the stool."),
    T('chaewon', 'neutral', "They weren't on the door count. I asked. Nobody clicked them in."),
    T('chaewon', 'sad', "He told me about them. In October. He was very drunk and he thought I was the coat-check. He said he'd had a wife and a son and he'd drunk them out of the house, and he came here every night so that he didn't have to sit in a temple and listen to how quiet it was."),
    T('chaewon', 'neutral', "They're not dead, Solar. They live in Osaka. She remarried. The son's twenty-five. He asked for them, and it made him a pair, the age they were when they went."),
    N("Solar went and stood beside him. He smelled of incense and of thirty years of this bar. Up close she could see the whisky tremble, very slightly, at the lip of the glass, with his breath."),
    T('solar', 'neutral', "Mutatsu-san."),
    N("His eyes came round. It took them a while. They found her, and warmed. He'd decided some months ago, out loud, to the whole bar, that she was all right for a brat."),
    T('mutatsu', 'happy', "...Hey. Kid. Look who's here. Look behind me. Don't make it obvious."),
    T('mutatsu', 'happy', "They came. They just walked in. She's got the same coat. I haven't turned round yet. I'm working up to it."),
    T('mutatsu', 'neutral', "I'm going to finish this one. Then I'm going to turn round. I'm going to say something. I've had it ready for eleven years, I just need a second."),
    N("He didn't drink. The glass stayed where it was."),
    C(O("They're not real. Your wife is in Osaka.", [
        N("He heard it. She saw him hear it. Something moved behind his eyes, a long way back, like a man shifting in his sleep."),
        T('mutatsu', 'sad', "...Yeah. I know she is. I send the kid a card at New Year's. He doesn't write back."),
        T('mutatsu', 'neutral', "You think I don't know? I'm a drunk, I'm not stupid. I know what that is at that table."),
        T('mutatsu', 'happy', "I don't care. Kid, I do not care. They came.")
      ]),
      O("Put the glass down. Turn round now. I'll go with you.", [
        T('mutatsu', 'neutral', "In a second. Let me finish this."),
        T('solar', 'neutral', "You're not drinking it."),
        T('mutatsu', 'happy', "No. Funny, isn't it? I don't want it. First time since I was nineteen. I'm holding it out of habit."),
        T('mutatsu', 'neutral', "But if I put it down, then it's later. See? Then I've got to turn round, and say the thing, and they say something back, and maybe it's not what I want. Right now they've come. That's all that's happened. They've come and I haven't ruined it yet.")
      ]),
      O("(Take the glass out of his hand.)", [
        { n: "She put her fingers round it, over his. His hand was warm. Warmer than a hand. She pulled, gently, and then not gently. The glass didn't come. It wasn't that he was gripping it. It was that his hand and the glass and the air they were in had agreed on where they were, and nothing she did was part of the agreement.", sfx: 'glass' },
        T('mutatsu', 'neutral', "Easy. Easy, kid. It's the last one. Let a man have his last one.")
      ])),
    { n: "At the corner table the woman lifted her tea, and smiled at his back, and set it down. The level in the glass hadn't changed.", sfx: 'clink' },
    T('mutatsu', 'happy', "{%You don't have to stay.%} Go on. I'm fine. I've never been better."),
    N("There it was. A half tone under the gravel. He hadn't heard himself. He turned his eyes back to the mirror, to the two of them over his shoulder, and his face settled into it: a big, soft, foolish gladness she had never once seen on him, with every line in it smoothed. The whisky stopped trembling."),
    N("She saw it stop. That was the thing she'd tell Mitsuru. One breath it shivered at the rim, and he let the breath out, and the next didn't come in. His chest was just still. His eyes were open and bright and pleased. The glass at his lip, the amber leaned up to the edge of it, not falling."),
    N("And at his temple, under the gray stubble, the skin had begun to go. A patch the size of a thumbprint. Matte. The white of a cup before it's glazed."),
    T('chaewon', 'neutral', "{.Not moving.}."),
    { n: "She clicked the doorman's counter. Once. She wrote it in the right-hand column, with the time, and her pen went through the paper.", sfx: 'click' },
    T('barman', 'neutral', "Told you. Quiet as a lamb. You girls want anything? On the house. Everything's on the house tonight, I can't seem to run out."),
    T('chaewon', 'serious', "No. Thank you. We didn't ask."),
    N("They stayed until closing, because nobody should be the first and have nobody watch. He didn't move again. The woman and the boy sat on at the corner table with their tea, looking at his back with endless patience, and at two the barman put the stools up round him, whistling, and left the blue light on."),
    { n: "On the stairs up to the mall Chaewon stopped with her hand on the rail.", sfx: 'steps-concrete' },
    T('chaewon', 'sad', "I could have counted him in October. I had the counter. He was just a man who thought I was the coat-check."),
    T('chaewon', 'serious', "I'm going to count them all. Every one that stops. Somebody ought to have the number."),
    N("She didn't put the counter away. She carried it in her fist all the way home, through a mall as bright as noon, past a fountain with the water standing in the air."),
    { flag: 'eqx-s6-mutatsu' }
  ] });
})();
