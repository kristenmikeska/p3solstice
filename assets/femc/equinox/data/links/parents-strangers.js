/* Persona 3: Equinox · Taejoon & Miseon ("Appa & Eomma") · Temperance XIV. Link data for femc-equinox-game.html; replaces
   their stub in ../links.js (same id). Format: link fields in assets/femc/game/core.js ("Links" header), scene lines in
   assets/femc/game/scene.js. Speakers: taesang-strangers (Taejoon), miyeon-strangers (Miseon), goto (the bathhouse's owner,
   no portrait), haechan, mrsoka.
   Written: ranks 1–10 (MAX) and afterMax (ranks 7–10 and afterMax Nov 20, round 5). Rank 9 is where each of them stops
   asking: Miseon lets her hair down for Solar; Taejoon starts a question and puts it down unasked (his "...Not my question."
   is spoken at dinner on 3/1 in story-act5.js eqx-packing, which reads ifRank parents-strangers 9). Extra speakers in ranks
   7–10: solji-runners, kim-mom (rank 8, the mothers' table), haechan (rank 7).
   The whole file is wrapped in an IIFE so its helpers (three / late / dormOr and the shared line arrays) don't collide with other scripts' globals.
   Every rank can be played late, so each one follows where the mothers are (story events, not dates):
     before eqx-equinox (9/23)            both here, the boarding house, Ishida ten paces behind (state A)
     eqx-equinox, not yet eqx-1122        Miseon taken; Taejoon alone (state B); rank 3 also splits on eqx-1023
                                          (after The Fathers' Hill he knows "something is wearing my wife")
     eqx-1122                             Miseon back, seamed, flinches at gloves (state C)
   Rank 1 (after 8/31, Tue evening, last night of summer break; the Strip, the bathhouse bench, the river walk home):
     Taejoon's coffee milk, Miseon's cabbages and the sweet kimchi; the ask, "take her home", in their mouths (Taejoon, who
     never asks, asks). Records tally asks.parents-strangers yes / no / choose (+ cakes / choose). Choice before it sets
     eqx-ps-told-r | eqx-ps-told-h | eqx-ps-told-same (what she tells them about her other kitchens; cosmetic).
     State B: Taejoon alone on the bench, the same ask. State C: both, after the field; the same ask.
   Rank 2 (after 9/14, Tue evening; the bathhouse, women's side; Miseon leads): the scrub towels from the Korean grocer,
     her back and Solar's, the hot pool, the pins. Reads asks.parents-strangers. Sets eqx-ps-pinned (Solar pins her hair)
     | eqx-ps-hair-asked (Solar asks her to leave it down; she doesn't: rank 9's beat) | nothing.
     State B: Taejoon gives her the towel Miseon bought her; she goes in alone; sets eqx-ps-scrubbed (lets an old woman do
     her back) or nothing. State C: Miseon's seamed back; sets eqx-ps-seam (Solar washes round it) or nothing.
   Rank 3 (after 10/12, Tue evening in rain; Taejoon leads; the bathhouse lounge, baduk with Mr. Goto, then Solar):
     two eyes. Reads asks.parents-strangers, eqx-1023, eqx-1122, dead.shinjiro. Pre-10/23: Mrs. Oka's rice cakes in his
     handkerchief (eqx-ps-ate-cake | eqx-ps-river-cakes | nothing) and "how deep does it go" (eqx-ps-told-deep |
     eqx-ps-lied-deep | nothing). After 10/23: he says no to Mrs. Oka's supper through Goto. After 11/22: Miseon home,
     not coming to the bath; she doesn't remember telling the tale; he does.
   Ranks 4–6 all play after the bridge, so they split by `late(b, ward, dorm)`: B (taken; from 10/26 the fathers live on the
   dorm's third floor), C in the Kirijo ward in Tatsumi (eqx-1122 and before 12/1), C in the dorm (from 12/1). Helpers
   `dormOr`, and the shared parts BOX / BOTH / SALT (rank 4) and PIN_WARD / PIN_DORM / PIN (rank 5) sit above the link.
   Rank 4 (after 10/27, Tue/Fri evening; Miseon leads, through what she left; the Strip bench, then the dorm kitchen):
     kimjang. Mrs. Kanemoto (the shop woman) brings the box Miseon paid for in September ("for the girl, for the winter").
     B / ward: Taejoon, Solar and Haechan salt four cabbages on the dorm kitchen floor (Shinjiro's basin; branches on
     dead.shinjiro); Solar's "Between." comes out in Miseon's exact voice and Taejoon says "...Say it again. No. Don't."
     Gloves: eqx-ps-bare-hands | nothing. B ends: eqx-ps-promised-ripe | eqx-ps-dated-lid | nothing; Taejoon is a coffin
     beside the basin in the Red Hour. Ward ends: eqx-ps-leaf-ward | eqx-ps-promised-ripe. Dorm: Miseon leads the filling,
     hides the sugar tin, can't bear the yellow gloves, mixes bare-handed; the first wrap: eqx-ps-fed | eqx-ps-fed-her |
     nothing; Taejoon does one leaf, Solar's "Between" is her own voice; he holds a bowl of cold water for her burnt hands.
   Rank 5 (after 11/16, Tue/Fri evening; Taejoon leads; the bathhouse step, Aohige Pharmacy, the bathhouse front room):
     the long pin. Miseon's long hairpin was lost on the bridge (B: seven left in the dish; C: she's been using a hospital
     pencil / a dorm chopstick). Taejoon asks the pharmacist himself ("twice in a month": Goto was the first) and talks about
     what asking does. Mr. Goto gives his late wife's pin, unasked: eqx-ps-let-him | eqx-ps-took-pin | nothing; Taejoon
     says "Thursday" at the door (keeps Goto off Mrs. Oka's suppers). B ends at the third-floor windowsill dish ("For
     when."). Ward / dorm: Taejoon pins his wife's hair: eqx-ps-taught-pins | nothing (reads eqx-ps-pinned,
     eqx-ps-hair-asked); "I'll give it back to her. When we go."
   Rank 6 (after 12/7, Tue/Fri evening; Miseon leads; the bench, the dorm kitchen, the dorm's front door): red bean
     porridge (patjuk) for dongji, made early (ifBefore '12/22', else "late is still something"). Miseon tells Solar the
     field said "please, come home" in her voice, so now she doesn't know whose her asks are: eqx-ps-knew-voice |
     eqx-ps-daylight ("ask me in the day, with the lights on, to my face"; she'll still ask) | nothing. She paints the
     doorposts: eqx-ps-painted-door | nothing. Branches: dead.shinjiro, dead.aigis (one bowl fewer), eqx-1221 (the gouge
     low on the frame). No Mrs. Oka in it.
   Ranks 7–10 all play after the mothers are back and in the dorm (no three-way split). Shared canon with parents-runners /
   parents-hoax (round 5): the mothers' table (from 1/2 the three mothers sit up at the end of the dorm dining table under
   the lamp nobody may turn off; three coffins facing the door at midnight) and the tale book (a blue school notebook; each
   mother writes her third of the tale back from Solar's 1/1 telling: Solji the beginning in English, Miseon the middle in
   Korean, Mrs. Kim the end and the tiger's voice); the fourth fortune stays tied, unread.
   Rank 7 (after 12/28, Tue; Taejoon leads; the bathhouse shut for the year-end scrub, the drained men's pool, the front room,
     the Strip, the dorm genkan): Taejoon asked Mr. Goto if he could help scrub; Haechan sits with Miseon (twos); the drain
     trap packed with fine white flour: Mrs. Oka bathed after hours every Monday since April ("Bakers"). Choice: eqx-ps-told-
     goto (Goto: "I know... I never once saw her shadow on the tiles") | eqx-ps-left-goto (Taejoon: "kind to my wife. For a
     month.") | eqx-ps-gone-goto (Goto will fit a bolt). Taejoon digs the trap out (four buckets). The go book's margin
     blank since the solstice ("There's nothing to count"). Goto releases him from Thursdays; "I'll come Thursday." "That's
     why." Reads eqx-ps-river-cakes, eqx-ps-ate-cake, ifAfter 1/2 (Miseon mentions the mothers' table and a notebook).
   Rank 8 (after 1/25, Tue; Miseon leads; the bench, then the dorm dining room at night and through the Red Hour): the tale
     book; Miseon reads her middle (the knock, "show us your hand" is asking too, the tree by the well, the sister who tells
     the tiger about the axe: "Why does she tell it." "Because it asked."). Reads eqx-kept-yunjin (Miseon peeled oranges for
     Yunjin at the ward), eqx-ny-told-tiger / eqx-ny-skipped-tiger (two blank pages; Solji: leave it, Mrs. Kim: ask) / neither,
     asks.parents-strangers, eqx-ps-daylight ("Is it at the bottom. Still." "Then I'll write the well deep."), ifAfter 2/4
     (the paper-plate tiger on the shoe shelf). Choice: eqx-ps-middle-true ("because it asked her nicely" / Miseon adds "Not
     anymore.") | eqx-ps-middle-changed (axe crossed out; Miseon writes it back in the margin: "We'll keep both") |
     eqx-ps-middle-hers ("Somebody should have told her she didn't have to. / I should have."). Midnight: Solar reads the
     middle aloud to three coffins; Koromaru across the doorway; at one Miseon finishes her word (sky) and knows she was read to.
   Rank 9 (after 2/8, Tue; both; the step, the front room, the women's side after hours, the Strip): Miseon asked Goto in
     Japanese for his late wife's Tuesday (the pool after hours, half an hour); Taejoon stops before putting her first stone
     in the corner for her ("...Wherever you like."): eqx-ps-his-corner | eqx-ps-own-corner (tengen; "Greedy.") | she asks
     him to open (no flag); he starts "Sol-ah. When this is finished. When the doors—" and stops ("...No. Play."); the book:
     Lee. Lee. The bath: Miseon lifts her arms all the way, takes her pins out herself, hair down; her New Year fortune (lost
     article: "It is not lost. Stop searching. It is where it means to be."), told to Solar alone; by asks.parents-strangers
     she gives the river yes back / stops / means "it's yours"; reads eqx-ps-seam, eqx-ps-hair-asked, eqx-ps-daylight,
     eqx-ps-taught-pins. She walks home up the Strip with her hair down, pins wrapped in the purple cloth (she keeps the long
     one). Choice: eqx-ps-street-side | eqx-ps-held-hand | (walk behind with Appa). Sets eqx-ps-hair-down (always).
   Rank 10 (after 2/22, Tue; MAX; both; the bench, the front room, the dorm stairs at night through the Red Hour): reads
     dead.junpei (the dorm's silence, Akihiko's hands, Taejoon squaring the paper-plate tiger) / else Junpei retiring from
     "the rope business"; three bottles on the Strip; Miseon offers Goto's wife's pin back and he won't take it ("Keep it.
     Or give it to somebody. Somebody with a head. When you know whose.": leaves the Stay ending's gift open); Goto: don't
     ask anyone to take your Thursdays, "a widow at the noodle stall who cheats at shogi"; Taejoon plays him properly for
     the first time and loses by half a point; Goto writes 木 (Thursday) in the margin. The stairs: Taejoon on the sixth
     (leaves the seventh empty), Solar on the seventh, Miseon on the eighth with her hair down. By ifChoice red: S / equinox
     (the lamp at the top of the stairs at home; "It's for the hall.") | R / H ("It's a different house." "Then eat, in it...";
     "wear your gloves") | stay (Miseon pins Solar's hair her way, over and over) | else silence. Miseon: "...Stay up with
     us. If you want." Sets nothing.
   afterMax (2): the bench with three bottles sitting down ("It still counts sitting down"); the three stairs (Goto lost to
     the widow).
   Ranks 7–10 flags (new; nothing reads them yet): eqx-ps-told-goto, eqx-ps-left-goto, eqx-ps-gone-goto, eqx-ps-middle-true,
   eqx-ps-middle-changed, eqx-ps-middle-hers, eqx-ps-his-corner, eqx-ps-own-corner, eqx-ps-street-side, eqx-ps-held-hand,
   eqx-ps-hair-down. Reads (new): dead.junpei, eqx-kept-yunjin, eqx-ny-told-tiger, eqx-ny-skipped-tiger, red (ifChoice).
   Art comments added in ranks 7–10: BG eqx-sento-mens-drained; CGs eqx-year-end, eqx-tale-book-three, eqx-hair-down,
   eqx-three-bottles, eqx-seventh-stair-three.
   Invented in ranks 7–10 [INVENTED — confirm]: the bathhouse shuts 12/29–1/3 for the year-end scrub; Goto's late wife's
   rubber boots and her goldfish; Mrs. Oka bathed at Goto's after hours every Monday since April and the drain trap filled
   with white (her flour); Goto never saw her shadow under the door light; Goto fits a bolt on the side door; Taejoon keeps
   Thursdays by choice; the go book's margin blank since the solstice; Miseon's new black shoes from the mall; the mothers'
   table and the tale book (shared canon); Miseon's fortune (lost article, "It is where it means to be"); Goto's wife's
   Tuesday after-hours bath, given to Miseon; the plum tree in a tub outside Aohige; Goto keeps the pin with Miseon and
   finds his own Thursdays (the noodle-stall widow who cheats at shogi); Taejoon's sixth stair, the seventh left for Solar.
   New choice key: asks.parents-strangers (yes / no / choose). New cosmetic flags (nothing reads them yet): eqx-ps-told-r,
   eqx-ps-told-h, eqx-ps-told-same, eqx-ps-pinned, eqx-ps-hair-asked, eqx-ps-scrubbed, eqx-ps-seam, eqx-ps-ate-cake,
   eqx-ps-river-cakes, eqx-ps-told-deep, eqx-ps-lied-deep; ranks 4–6: eqx-ps-bare-hands, eqx-ps-promised-ripe,
   eqx-ps-dated-lid, eqx-ps-leaf-ward, eqx-ps-fed, eqx-ps-fed-her, eqx-ps-let-him, eqx-ps-took-pin, eqx-ps-taught-pins,
   eqx-ps-knew-voice, eqx-ps-daylight, eqx-ps-painted-door (rank 5 reads eqx-ps-pinned and eqx-ps-hair-asked).
   Invented in ranks 4–6: Mrs. Kanemoto (the shop woman, delivers meat to the Strip's restaurant on Fridays); the
   Lee courtyard kimjang (Mrs. Bang, Auntie Song, Miseon in red gloves never touching anything, "between"; Mrs. Bang's
   ladle); Haechan carried the salt seven Novembers; Mr. Goto's late wife's black lacquer pin (41 years, 11 in a drawer);
   the pin dish on the fathers' third-floor windowsill; Miseon never made patjuk at home (Mrs. Bang painted the gate).
   Invented here: Mr. Goto (the bathhouse's old owner, a widower, plays go in the front room; says yes to Mrs. Oka's
   supper before 10/23); a Korean grocer by Port Island Station (a zainichi grandmother); the boarding house's bath is a
   tub you can't sit in, so Taejoon found the sento on 8/27; the coffee-milk ritual; Taejoon counting days since the bridge
   in the go club's notebook. The strangers fences hold (DO-NOT-OPEN-epilogue-plan-private.md §4): no war, no numbers,
   no coats of hers, nothing after home; "Sol-ah" is his; Miseon only her care and her silence. Speakers without a
   portrait: goto. */
(() => {
  // Where the mothers are when the rank plays: A before the bridge, B taken, C brought back.
  const three = (a, b, c) => ({ ifEvent: 'eqx-1122', then: c, else: [{ ifEvent: 'eqx-equinox', then: b, else: a }] });
  const ASK = 'asks.parents-strangers';
  // Dec 13 2026 (Kat's answers) (rank 1 and rank 2 each have three versions; each sets a flag as it plays: eqx-ps-r1-river /
  // -bench / -gate, eqx-ps-r2-scrub / -alone / -seam. `r1v(river, bench, gate, other)` picks the callback that matches the
  // rank 1 this save saw; `other` is the neutral wording for a save that played rank 1 before the flags existed.)
  const r1v = (river, bench, gate, other) => ({ ifFlag: 'eqx-ps-r1-river', then: river, else: [{ ifFlag: 'eqx-ps-r1-bench', then: bench, else: [{ ifFlag: 'eqx-ps-r1-gate', then: gate, else: other }] }] });

  // Ranks 4–6 all play after the bridge, so they split three ways: B (taken), C in the Tatsumi ward (11/22–11/30),
  // C in the dorm (from 12/1). `late(b, ward, dorm)`; `dormOr(other, dorm)` when B and the ward share a part.
  const late = (b, ward, dorm) => ({ ifEvent: 'eqx-1122', then: [{ ifAfter: '12/1', then: dorm, else: ward }], else: b });
  const dormOr = (other, dorm) => ({ ifEvent: 'eqx-1122', then: [{ ifAfter: '12/1', then: dorm, else: other }], else: other });

  // Rank 4's box from Mrs. Kanemoto's shop, and the part B and the ward share.
  const BOX = [
    { n: "Somebody had written on the side of it in marker, in Korean, in a big square careless hand, one word: *Lee*. Four napa cabbages lay in it on their sides like sleeping cats, pale and enormous, their outer leaves gone soft at the edges. Beside them a sack of red pepper flakes tied at the neck with string; a glass jar of salted shrimp, pinkish gray, the color of a bruise on its way out; a paper bag of coarse gray sea salt that had split at one corner and was leaking slowly in among the cabbages; a knob of ginger; a long white radish like a club; a bunch of spring onions wrapped in newspaper." },
    { n: "Solar looked at it for a long moment. The last time she'd seen a box like it, it had been on a plastic mat in a courtyard on a hill above a harbor, in November, with her mother standing over it in an apron." }
  ];
  const BOTH = [
    { ifFlag: 'eqx-ps-r1-river', then: [ // Dec 13 2026 (Kat's answers) (the river ask, restored on the river path)
      { s: 'taesang-strangers', f: 'neutral', t: "We asked you to come home. On the river. And she went across the water and paid for your winter. Here. Four cabbages. *For the girl*, the woman said. *She gets cold by eleven. She'll need it till March.*" }
    ], else: [
      { s: 'taesang-strangers', f: 'neutral', t: "We asked you to come home. And she went across the water and paid for your winter. Here. Four cabbages. *For the girl*, the woman said. *She gets cold by eleven. She'll need it till March.*" }
    ] },
    { s: 'taesang-strangers', f: 'neutral', t: "I've been sitting here an hour working out which one she meant." },
    { n: "Solar's throat did something she had to swallow past. The wind came down the Strip again and lifted the corner of the newspaper on the far end of the bench, and the stone held it, and it settled.", sfx: 'page' },
    { s: 'solar', f: 'sad', t: "Both. She meant both. She always means both." },
    { s: 'taesang-strangers', f: 'neutral', t: "...Mm." },
    { n: "He looked down at the box between his feet as if it might at any moment try something." },
    { s: 'taesang-strangers', f: 'neutral', t: "I can't make it. Thirty years I've eaten it every day of my life and I've never once seen it made. They do it in the courtyard. I'm told to stay in the study." },
    { n: "Solar could see it. She didn't have to try. The courtyard at home in the first cold week of November, the plastic mats laid end to end on the stones, the big red tubs, the gray salt in heaps like snow that had gone wrong; Mrs. Bang and Auntie Song on their knees in headscarves with their sleeves pushed up, arguing about garlic; and her mother at the head of the mats in an apron and red rubber gloves to the elbow, not touching anything, walking the line, saying the one thing she said every year, the only instruction Solar could ever remember her giving in that courtyard. And Solar at nine, at ten, at twelve, at the far end of a mat with half a cabbage in her lap and salt in a cut, crying, and a gloved hand coming down over hers, and lifting a leaf, and showing her. *Between. Not on top. Between.*" },
    { s: 'solar', f: 'happy', t: "I can. I think I can. I watched every year." },
    { s: 'taesang-strangers', f: 'neutral', t: "You hated it. Your hands went red and you cried and your mother sent you in." },
    { s: 'solar', f: 'happy', t: "I came back out, though. Every year. Didn't I." },
    { n: "He looked at her for a long time, the way he looked at a board when he'd been told something about it he hadn't seen." },
    { s: 'taesang-strangers', f: 'neutral', t: "...Every year." },
    { n: "He stood up. He picked the box up off the paving against his chest with both arms, the way you'd carry babies out of a fire, and they went up the hill, not along the river, because nobody went along the river now; and at the corner by the konbini Haechan was waiting under the streetlight with a bag of something, the way he waited for her everywhere now, and he looked at the box, and at her father's face over the top of it, and said a word in Korean, low, the harbor Korean, that made the corner of her father's mouth do something it hadn't done in a month.", sfx: 'cloth' } // Dec 13 2026 (review) (the river cabbages are one rank-1 version)
  ];
  const SALT = [
    { place: 'Iwatodai Dorm · Kitchen', time: 'Evening', bg: 'iwatodaidorm-kitchen-night', music: 'tender' },
    { n: "The dorm kitchen at nine o'clock had the lamp over the table on and nothing else, and the radio off, and the window over the sink black, with the three of them in it doubled and dim; and everybody else in the building had found something to do upstairs the moment they saw the box come in, the way people do when they can tell a thing is a family's." },
    { ifFlag: 'dead.shinjiro', then: [
      { n: "The big basin was on top of the fridge. The dented aluminum one, the size of a bath for a child, that Shinjiro had used for washing rice for twenty and for nothing else, and had put up there himself in September, and nobody had taken down since. Her father reached it down. He stood in the middle of the kitchen holding it against his chest by its rim, and looked into it, and didn't say the name, and Solar watched him not say it." },
      { n: "Haechan took it out of his hands, gently, and rinsed it at the tap, three times, and dried it, and set it on the floor on the newspaper, and didn't say the name either.", sfx: 'set-down' }
    ], else: [
      { n: "Shinjiro came down at the sound of the box hitting the counter. He stood in the doorway in his sweatpants with his right hand in his pocket and looked at the cabbages, and the salt, and her father rolling his sleeves to the elbow, and didn't ask what it was. He was the only person in the building who'd have known by the smell of the salt alone." },
      { n: "He reached the big basin down off the top of the fridge with his left hand, the dented aluminum one he washed rice for twenty in, and set it on the floor, and a second one beside it, and looked at Solar.", sfx: 'pot' },
      { s: 'shinjiro', f: 'neutral', t: "Rinse 'em at six. Not seven. {|}Seven, it's soup." },
      { n: "Then he went back upstairs. On the third stair he stopped, and came back down, and put his own good knife on the counter by the box, handle toward her father, and went up again without a word." }
    ] },
    { s: 'haechan', f: 'surprised', t: "Kimjang. In the *dorm*. Abeonim, Mrs. Bang is going to feel this in her knees from three worlds off." },
    { s: 'haechan', f: 'neutral', t: "Seven Novembers I carried the salt for her. Seven. Up the steps from the gate, two bags at a time. I never once got to touch a cabbage. She said a man's hands bruise them." },
    { s: 'taesang-strangers', f: 'neutral', t: "She told me the same." },
    { s: 'haechan', f: 'surprised', t: "She told *you*? Hoejangnim? She said it to *your* face?", cutin: 'surprised' },
    { s: 'taesang-strangers', f: 'neutral', t: "In nineteen ninety. I haven't been back in the courtyard since." },
    { n: "Haechan laughed, the real one, his head back against the cupboard, and her father almost did, and Solar knelt down on the newspaper beside the basin with a half cabbage across her knees and found, to her own surprise, that her hands knew where to start before she did." },
    { n: "The knife a hand's depth into the base, no further. Then the rest by hand, pulled apart, so the leaves tore along themselves instead of being cut. A dip in salt water. Then the coarse salt, a fistful, and the leaves lifted one at a time from the outside in, and the salt put between them, every one, more at the thick white end where the stem was, a pinch at the green. Not on top. Between.", sfx: 'slice' },
    { n: "The dish gloves were hanging on the tap. Yellow, rubber, Fuuka's. She reached up for them without thinking, the way her mother's red ones had come out every November, and pulled one on, and looked at her hand." },
    { choose: [
      { t: "(Keep them on. It's how she did it.)", notes: 1, then: [
        { n: "She kept them on. The leaves squeaked against the rubber, and she couldn't feel where the salt had gone, and she worked anyway, the way she'd been shown." },
        { n: "Her father looked at the gloves across the basin for a long time, his own hands bare and already gray to the knuckle." },
        { s: 'taesang-strangers', f: 'neutral', t: "That's not how she did it. That's how she didn't do it. She had people." },
        { n: "He said it without any unkindness at all. He said it the way he'd say the tide was out." }
      ] },
      { t: "(Take them off. Put them in the drawer.)", notes: 2, flag: 'eqx-ps-bare-hands', then: [
        { n: "She looked at the yellow glove on her hand, and for no reason she could have named she thought of white cotton, and a gloved hand resting for a second on the back of Mr. Kim's neck, and Mr. Kim's eyes closing; and she took it off, and its pair, and put them in the drawer by the stove, and shut it." },
        { n: "The salt found the cut on her thumb in the first minute. She let it. Her father watched her do it and didn't say anything, and then took his watch off and put it on the windowsill behind him, which was the same thing." }
      ] }
    ] },
    { cg: 'eqx-kimjang' },
    { n: "Her father salted on top." },
    { n: "Of course he did. He knelt on the other side of the basin with his trousers rolled and a half cabbage in his big careful hands and threw the salt over it like a man feeding hens, and it ran off the outside leaves into the basin, and he looked at it, satisfied, and reached for the next one." },
    { s: 'solar', f: 'serious', t: "Between." },
    { n: "It came out of her mouth in her mother's voice." },
    { n: "Not like it. Not an impression of it, the way Haechan could do her mother's *Solar* from the top of the stairs and make Yunjin choke on her tea. Her mother's voice. The low one, the dry one, the exact weight and coolness of it, the one word set down in the kitchen like a cup. It came out of her own throat, and she heard it come, and every hair on her arms stood up." },
    { n: "Haechan's hands stopped on the salt sack." },
    { n: "Her father looked up. Across the basin, at her face, with the half cabbage in his hands and the salt on his wrists, and his own face did nothing at all, and went on doing nothing, for so long that the fridge started humming and stopped again." },
    { s: 'taesang-strangers', f: 'neutral', t: "...Say it again." },
    { n: "He heard himself. She watched him hear himself. Something went across his face that she'd never once seen on it in either life: a man finding out what was in his own mouth." },
    { s: 'taesang-strangers', f: 'neutral', t: "No. Don't. ...Don't." },
    { n: "He looked down at the cabbage. He lifted the outside leaf with his thumb, and put the salt in under it, between, clumsily, too much, and then the next one, and didn't look up again for a long time." },
    { n: "Nobody said anything about it. Haechan started talking about Mrs. Bang and the ladle, and how she'd hit his knuckles with it in his first November for standing too close to the tubs, and how he'd stood too close every year after on purpose so she'd have someone to hit; and he told it in Korean, loud, with his hands, the way he'd have told it on the annex step; and her father said *mm*, and *mm*, and once, *she hit me with that ladle too*, and Haechan put his face in his hands." },
    { cg: null },
    { place: 'Iwatodai Dorm · Kitchen', time: 'Late Night', bg: 'iwatodaidorm-kitchen-night', soft: true },
    // CG: eqx-kimjang (in, art batch 206, Nov 29) — late at night in a dorm kitchen, a gray-templed man in rolled shirtsleeves and a girl kneeling on newspapers spread on the floor beside a dented aluminum basin of halved napa cabbages, coarse salt on their wrists, a young man sitting on the counter above them with a sack of salt on his knees, one lamp over the table and the window black.
    { n: "They did all four. Eight halves, salted, laid in the basin cut side up in two layers, the white stems out, the way the tubs in the courtyard had looked from the study window if you were a man who'd been told to stay in the study and had stood at the window every year instead. Haechan found the lid. Her father found the weight: the dorm's ten-kilo rice sack, which he lifted onto the lid with a grunt and squared off, exactly, the corners to the corners, and stood back from, and looked at, the way he looked at a board when the stones had come out right." }
  ];

  // Rank 5's ending once Miseon is back: where she is (the ward or the dorm), then the pinning both share.
  const PIN_WARD = [
    { place: 'Kirijo Group · Tatsumi Ward', time: 'Late Night', bg: 'hospital-ward-night', music: 'night' },
    { n: "They took the last train but one to Tatsumi. He didn't say that was where they were going. He walked to the station and bought two tickets, and she got on beside him, and they sat with the paper bag and the purple cloth between them on the seat and the black windows going by with the two of them in them, a gray-templed man and a girl in a blazer, doubled, dim.", sfx: 'steps-concrete' },
    { n: "The Kirijo ward at night was three beds in a row behind a curtain and one lamp. Solji was asleep on her front with her face to the wall. Mrs. Kim was sitting bolt upright in the next bed with the television on low and her eyes open, and she looked at them coming in and said *it's past ten, Mr. Lee, they'll throw you out*, and went back to the television." },
    { n: "Her mother was in the corner bed. Sitting up, against the wall, with the pillows stacked behind her shoulders and not her back, so that nothing touched the line of it. Her hands folded on the blanket. Her hair up in a rough knot at the nape, and through the knot, crossways, a yellow hospital pencil with the end chewed, which was the most wrong thing Solar had seen in a week of wrong things." }
  ];
  const PIN_DORM = [
    { place: 'Iwatodai Dorm · Third Floor', time: 'Late Night', bg: 'iwatodaidorm-hallway', music: 'night' },
    { n: "Her mother was in the small room at the end of the third-floor hall, on the chair by the window, the one her father had put there with its back to the wall so that nothing could be behind her. Her hands folded in her lap. Her hair up in a rough knot at the nape, and through the knot, crossways, one of the dorm's wooden chopsticks, which was the most wrong thing Solar had seen in a week of wrong things." },
    { n: "On the windowsill beside her there was a dish. A small white saucer from the boarding house, with seven black pins in it, side by side. She hadn't used them. Solar understood, looking at the dish and the chopstick, that her mother couldn't put seven in and leave the middle empty; that she'd rather have a chopstick than a knot with a hole in it." }
  ];
  const PIN = [
    { n: "Her father didn't say anything. He went and stood in front of her, in her eyeline, the way they'd all learned, and took the purple cloth out of his pocket, and unwrapped it, and held it out on his palm." },
    { n: "Her mother looked at it for a long time." },
    { s: 'miyeon-strangers', f: 'neutral', t: "...Whose is that." },
    { s: 'taesang-strangers', f: 'neutral', t: "An old man's wife's. From the bathhouse. Forty-one years." },
    { s: 'solar', f: 'sad', t: "He bowed for it. {|}Low." },
    { n: "Her mother's eyes went to Solar, and back to her husband's face, and stayed there. Something went across her own face, quick, and was put away." },
    { s: 'miyeon-strangers', f: 'neutral', t: "...He's never bowed low to anybody." },
    { n: "She lifted her arms to take the knot down. Both hands up behind her head, the way she'd lifted them every morning of Solar's life, seven and the long one, every one at the same angle. They went up as far as her ears. Then the seam pulled, and Solar saw it pull, saw her mother's whole back go rigid under the cardigan and her breath stop, and her arms stayed where they were, halfway, held, her face doing nothing at all.", sfx: 'cloth' }, // Dec 13 2026 (review) (the September bath is one rank-2 version)
    { n: "She brought them down. Slowly. She folded her hands in her lap again." },
    { ifFlag: 'eqx-ps-hair-asked', then: [
      { s: 'miyeon-strangers', f: 'neutral', t: "You asked me once to leave it down. In the bath. For the walk home." },
      { s: 'miyeon-strangers', f: 'neutral', t: "I've had it down since. I didn't choose it. ...Don't ask me again. Not yet." } // Dec 13 2026 (review) (down since the bridge, two months or more)
    ] },
    { choose: [
      { t: "(Show Appa how. On your own hair first.)", notes: 3, flag: 'eqx-ps-taught-pins', then: [
        { n: "She took her own hair down. She twisted it, and lifted it, and pinned it low at the nape, slowly, one pin and then the next, turning her head so he could see, the way her mother had shown her at a dressing table in a house on a hill when she was eleven and had wanted to look like somebody going somewhere. Then she took it down again and held out the pins to her father." },
        { n: "He took them. He started round behind his wife, and stopped, and came back round to her side instead, where she could see him, and stood there with seven pins in one hand and the other hand not knowing what to do." },
        { s: 'miyeon-strangers', f: 'neutral', t: "...Take the stick out first." },
        { n: "He took it out. Her hair came down. All of it, black, long, down her shoulders and her back, and he stood with the chopstick in his hand and looked at it, the way he'd looked at it on a stretcher in a red courtyard, and Solar watched him remember what else he'd seen with its hair down, and put it away, and pick up the comb." },
        { n: "He was terrible at it. He combed it like a man brushing down a horse he was afraid of. He twisted it the wrong way and her mother said *other way* without moving her head, and he did it the other way, and it came apart in his hands, and he did it again. He put the first pin in like a man tying a parcel." },
        { s: 'miyeon-strangers', f: 'serious', t: "Harder. You do it like your daughter." },
        { s: 'taesang-strangers', f: 'neutral', t: "She did it fine." },
        { s: 'miyeon-strangers', f: 'neutral', t: "She did it like you. Harder." },
        { n: "Seven. They went in crooked, every one at a different angle, and the knot sat a little to the left, and her mother didn't look in any mirror and didn't ask to. Then he picked up the long one off the cloth, and held it a second, and put it through the middle. And that one, the long one, went in right. First time. Straight through, the way it had gone through somebody else's hair every morning for forty-one years." }
      ] },
      { t: "(Do it for her yourself. Seven, and the long one.)", notes: 2, then: [
        { n: "She took the stick out, and her mother's hair came down over her shoulders, and she combed it out from the crown, slowly, working the knots with her fingers, and her father held the pins in his cupped palm beside her, at her elbow, and gave them to her one at a time without being told, the way she'd held the dish for her mother at four, at five, standing on a stool." },
        { ifFlag: 'eqx-ps-pinned', then: [
          { s: 'miyeon-strangers', f: 'neutral', t: "...You know two ways. You said." },
          { s: 'solar', f: 'sad', t: "This is yours. The low one." },
          { s: 'miyeon-strangers', f: 'neutral', t: "I know which one it is. I can feel which one it is." }
        ] },
        { n: "Seven. Then she held her hand out for the long one, and her father didn't put it in her palm. He looked at it on its purple cloth, and then he reached past her, carefully, and put it through the middle himself, and it went in right, first time, straight, as if it had been waiting forty-one years to go into somebody's hair and didn't much mind whose." }
      ] },
      { t: "(Hold the mirror. Leave it to them.)", notes: 2, then: [
        { n: "She found the little hand mirror and knelt in front of her mother and held it up, so her mother could see; and her father took the stick out, and her hair came down; and her mother told him how, one word at a time, *twist, other way, lift, now*, without moving her head, watching him in the glass.", sfx: 'cloth' },
        { n: "He did it badly. Seven pins at seven angles. Her mother watched every one go in, in the mirror, and said nothing about any of them." },
        { n: "Solar kept the mirror steady. Over her mother's shoulder, in the glass, the window behind them was black, the night pressed flat against it, and for a second, while her father bent for the long one, there was nobody in the window at all, not him, not her, only the dark; and then he straightened and was there again, and put the long one through the middle, and it went in right, first time." }
      ] }
    ] },
    { n: "Her mother put her hand up. Slowly, not far, as far as she could, and touched the end of the long pin where it came out of the knot at the side. Pale wood, at the tip, where the lacquer had worn through." },
    { s: 'miyeon-strangers', f: 'neutral', t: "...I'll give it back to her. When we go." },
    { n: "*Her.* Solar didn't correct it. Neither did her father. He stood beside her with the empty purple cloth folded in his hands, square, and looked at his wife with her hair up, crooked, a little to the left, and his face did nothing, and went on doing nothing, and was the most Solar had ever seen it do." },
    { s: 'taesang-strangers', f: 'neutral', t: "...Mm." },
    { ifAfter: '12/1', then: [
      { n: "At a quarter to twelve her mother said *go to bed, Solar, the hour*, and Solar went. At the door she looked back. Her father had pulled the other chair round to the window, beside his wife's, facing the same way, so that neither of them had their back to the door and both of them could see the street; and they sat there side by side with their hands on their knees, not touching, the dish on the sill between them with nothing in it now but the purple cloth, waiting for the hour the way you'd wait for a bus you knew was coming." }
    ], else: [
      { n: "The nurse came at half past ten and said *Mr. Lee*, very kindly, and her father said *yes*, and didn't move, and the nurse went away again. Mrs. Kim turned the television up a little, to cover them. At eleven Solar stood up, and her father stood up, and her mother looked up at him from the bed with her hair up crooked and the long pin through it; and he bowed. To his wife. Not low. Exactly as deep as you bow to someone you'll see in the morning." },
      { n: "She bowed back, sitting, from the neck. Solar had watched them do it in a hundred halls. They did it in a hospital ward in Tatsumi as if they'd never once been interrupted." }
    ] }
  ];

  (window.FEMC_GAME_LINKS ||= []).push({
    id: 'parents-strangers', name: 'Taejoon & Miseon', short: 'Appa & Eomma', arcana: 'Temperance', numeral: 'XIV', from: 'strangers', kind: 'parent',
    world: 'S', romance: null, arrives: '8/25', starts: '8/26', lodging: 'boarding',
    members: ['taesang-strangers', 'miyeon-strangers'], cast: { 'taesang-strangers': 'Taejoon', 'miyeon-strangers': 'Miseon', goto: 'Mr. Goto', 'solji-runners': 'Solji', 'kim-mom': 'Mrs. Kim' },
    home: { area: 'strip', spot: 'Bathhouse', slot: 'evening', days: [2, 5],
            hint: 'Tuesday and Friday evenings, on the Strip by the bathhouse, finding out what everything in the konbini is.' },
    approach: "Your mother and father have found the old bathhouse on the Strip, and the bench outside it, and on Tuesdays and Fridays one of them is always on that bench, sitting very straight, watching the door the way you'd watch a pot.", // Dec 13 2026 (Kat's answers) (the map hint names people Solar already knows)
    ranks: [

      // ───────────────────────── Rank 1 ─────────────────────────
      { after: '8/31', title: '1: coffee milk', place: 'Iwatodai Strip · Bathhouse', time: 'Evening', music: 'tender', scene: [
        { bg: 'iwatodai-bathhouse' },
        three([
          // ── A: both of them, the last night of summer ──
          { flag: 'eqx-ps-r1-river' }, // Dec 13 2026 (Kat's answers) (records which rank-1 version played)
          { ifBefore: '9/1', then: [ { n: "The last evening of summer break was so hot the Strip had given up on it." } ], else: [ { n: "Summer was going out so hot the Strip had given up on it." } ] }, // Dec 13 2026 (Kat's answers) (branch A plays any Tuesday or Friday up to 9/21)
          { n: "The shutters on the pachinko parlor were half down, the man at the takoyaki stand was fanning himself with a menu instead of turning anything, and the cicadas in the one tree outside the bathhouse were going at it like they'd been paid by the hour, a sound so thick you could have leaned on it." },
          { n: "Her mother was sitting on the bench under the tree." },
          { n: "Very straight, the way she sat on every bench and every chair and the edge of every bed, knees together, ankles crossed, as if somebody important might come round the corner at any moment and she'd prefer them to find her ready. A man's shirt was folded on her lap, white, pressed, folded into a square so exact it could have been sold in a shop. Beside her on the bench was a plastic carrier bag, and sticking out of the top of the carrier bag were two napa cabbages, enormous, pale green, their outer leaves flopping over the handles like the ears of a dog." },
          { n: "Solar stopped on the pavement and looked at the cabbages for a long moment." },
          { s: 'solar', f: 'surprised', t: "...Eomma. {~Where did you get those.~}" },
          { n: "Her mother looked up. Her eyes went over Solar once, top to bottom and back up, fast, the way they had gone over her every evening of her life in a doorway: shoes, hem, hands, face, has she eaten, has she slept, has she been crying. Then they settled, and her mother moved the carrier bag off the bench onto the ground at her feet, which was the invitation, and Solar sat down in its place.", sfx: 'soft' },
          { s: 'miyeon-strangers', f: 'neutral', t: "There's a woman by the big station. Across the water. Down a street with a laundry. She has a shop the size of a cupboard and she's from Osaka and her grandmother was from Jeju, and she sells gochugaru from a sack with a scoop." },
          { s: 'miyeon-strangers', f: 'neutral', t: "I found her the first Saturday. Mr. Ishida found the street. I found the shop." }, // Dec 13 2026 (Kat's answers) (branch A plays up to 9/21)
          { n: "She said it the way she'd have said she found a lost earring. Solar looked past her shoulder and there he was, Ishida, ten paces down the Strip at the vending machine, in his dark suit in the heat, with his hands folded in front of him, studying the drinks as if the choice were very difficult and might take him all evening. He saw her see him. He bowed his head a centimeter and went back to the drinks." },
          { s: 'solar', f: 'happy', t: "You're making kimchi. Here." },
          { s: 'miyeon-strangers', f: 'serious', t: "Who else is going to." },
          { n: "She folded her hands on top of the shirt. She was quiet for a moment, in the particular way she was quiet before she said something unkind about someone she liked, which was the only way she ever said anything unkind." },
          { s: 'miyeon-strangers', f: 'serious', t: "It's sweet. The kimchi at that table. Somebody has put sugar in it. {|}A great deal of sugar." },
          { s: 'miyeon-strangers', f: 'neutral', t: "She's a kind woman. She has been very kind to us. Somebody should tell her. It won't be me." },
          { n: "Solar laughed. It came out of her before she could do anything about it, a real one, startled, loud enough that the man at the takoyaki stand looked over; and her mother didn't laugh, of course, her mother didn't do that in public, but her mouth did something at one corner and then put itself carefully back, and she looked at the bathhouse door and not at Solar, which was where she kept it." },
          { n: "The bathhouse was old. Wooden front, a blue cloth curtain over each door with the character for *man* on one and *woman* on the other, a tall brick chimney behind with a thread of steam coming off the top into the white sky. It had been there last year. Solar had walked past it a hundred times. She had never once been in." },
          { s: 'solar', f: 'neutral', t: "Appa's in there?" },
          { s: 'miyeon-strangers', f: 'neutral', t: "Since six. Tuesdays and Fridays. He found it the first week. The bath at the boarding house is a box you can't sit down in. He came out of it the first night and stood in the hall and said, *that's not a bath, that's a bucket with opinions*, and went out, and walked until he found this." }, // Dec 13 2026 (Kat's answers) (branch A plays up to 9/21)
          { s: 'miyeon-strangers', f: 'neutral', t: "He's very happy. Don't tell him I told you. He doesn't know he looks happy. He thinks it's the steam." },
          { place: 'Iwatodai Strip · Bathhouse', time: 'Evening', bg: 'iwatodai-bathhouse', soft: true },
          { n: "He came out at a quarter to seven." },
          { n: "Pink. That was the first thing. Her father, who in every memory she had of him was the same grave even color as the stairs he sat on, came out through the blue curtain pink to the ears, his hair wet and combed straight back, a small white towel round his neck, his reading glasses fogged solid so that he had to stop on the step and take them off and wipe them on the towel, blind, squinting at the Strip like a man who'd just come up out of the sea." },
          { n: "He had a bottle in his other hand. Small, glass, the old-fashioned kind with a paper cap, full of something pale brown." },
          { n: "He put his glasses back on. He saw Solar. Something went across his face, quick, glad, and was put away, the way everything was put away on his face, but not quite fast enough, because it was the steam." },
          { s: 'taesang-strangers', f: 'neutral', t: "Sol-ah." },
          { s: 'solar', f: 'happy', t: "Appa. What's that." },
          { s: 'taesang-strangers', f: 'neutral', t: "Coffee milk." },
          { n: "He said it with tremendous seriousness, as if he'd been asked to name a ship. Then he stood on the step of the bathhouse in the heat, in his undershirt and his good trousers, and put his left hand on his hip, and tipped his head back, and drank the whole bottle in one long go without stopping, his throat working, the way a little old man in a cap was doing it right behind him in the doorway, hand on hip, in exactly the same posture, at exactly the same angle." },
          { n: "He lowered the bottle. He breathed out. The old man in the cap breathed out too, and bowed to him, and went off down the Strip with his towel." },
          { n: "Solar looked at her mother. Her mother looked at the cabbages." },
          { s: 'miyeon-strangers', f: 'neutral', t: "He's done that every time. Mr. Goto showed him. The old man who owns it. You put your hand on your hip and drink it all at once or it doesn't count." },
          { s: 'miyeon-strangers', f: 'neutral', t: "He thinks nobody saw him the first time. {|}I was sitting right here." },
          { s: 'taesang-strangers', f: 'neutral', t: "I can hear you, yeobo." },
          { s: 'miyeon-strangers', f: 'neutral', t: "I know you can. Put your shirt on, there are children." },
          { n: "He put his shirt on. The pressed one, off her lap, which she held up for him without standing so that he only had to turn round and put his arms back into it, the way she'd held up a hundred coats for him in a hundred halls; and he did up the buttons himself, slowly, from the bottom, and she reached up without looking and did the top one, which he never did, and then took her hand back and folded it on her other hand." },
          { n: "Then he sat down on the other side of Solar. And for a while the three of them sat on a bench on the Strip in a town in Japan with two cabbages and an empty milk bottle and said nothing at all, and the cicadas did the talking.", sfx: 'soft' },
          { n: "Solar didn't know what to do with her hands. That was the strange thing. She sat between them with her hands in her lap and kept moving them, and stopping, and moving them, because she couldn't remember ever sitting like this, the three of them in a row, out of doors, with nowhere to be. At home somebody was always on their way somewhere. At home there was a car at the gate and a man at the car. At home her father sat at the bottom of the stairs and her mother sat at the top and she came in through the door between them, late, and walked up past one and down past the other, and nobody ever sat on the same step." },
          { n: "Here there was a bench. It was very hot. Her father smelled of cheap soap and her mother smelled of the same perfume she'd always worn, which had no business existing in this town and existed anyway, because her mother had arrived wearing it." },
          { s: 'taesang-strangers', f: 'neutral', t: "...It's the only place here nobody asks me anything." },
          { n: "He said it to the Strip. Not to either of them." },
          { s: 'taesang-strangers', f: 'neutral', t: "The old men don't talk. You sit in the water and they sit in the water and nobody says a word for an hour. Then the owner comes out and beats me at baduk in the front room and doesn't say anything about that either." },
          { s: 'taesang-strangers', f: 'neutral', t: "They call it go. Same stones. Same board. He's eighty-one and he plays like a man trying to catch a train." },
          { s: 'solar', f: 'happy', t: "He beats you?" },
          { s: 'taesang-strangers', f: 'neutral', t: "Every time." },
          { s: 'miyeon-strangers', f: 'neutral', t: "He lets him. He thinks I don't know that either." },
          { n: "Her father didn't answer. He turned the empty bottle round in his fingers, the paper cap tucked into his breast pocket, and Solar watched him not answer and understood that her mother was right, and that he'd been letting an old man win at a game every evening he came, in a bathhouse in a town where nobody knew who he was, and that he'd never in his life done anything like it, and that he liked it." }, // Dec 13 2026 (Kat's answers) (two visits by 8/31, more later)
          { place: 'Iwatodai Strip · Bench', time: 'Evening', bg: 'iwatodai-strip-night', soft: true },
          // CG: eqx-coffee-milk — a wooden bench outside an old Japanese bathhouse on a summer evening, a gray-templed man with wet hair and a towel round his neck holding an empty glass milk bottle, a woman sitting very straight with two huge napa cabbages in a bag at her feet, a girl between them, blue curtains on the bathhouse doors and steam off the chimney.
          { cg: 'eqx-coffee-milk' },
          { n: "The sky went from white to apricot to the color of weak tea. The takoyaki man started turning things again. Her mother, who did not ask things, asked a thing." },
          { s: 'miyeon-strangers', f: 'neutral', t: "The American one does your egg whites. In the morning. And coffee. {|}Black." },
          { s: 'miyeon-strangers', f: 'neutral', t: "And the other one puts ketchup on rice." },
          { n: "She said *ketchup* the way you'd say *arson*. Solar laughed again, but her mother was looking at her now, properly, not at the door or the cabbages; and her father had gone still on the other side of her in the way that meant he was listening with all of himself; and Solar understood that this wasn't a joke, or not only one. That her mother had sat at a breakfast table her first morning here and watched two other women know her daughter. And had said nothing about it since. And had been carrying it about in her like a stone in her shoe." }, // Dec 13 2026 (Kat's answers) (branch A plays up to 9/21)
          { s: 'miyeon-strangers', f: 'neutral', t: "Tell me what it's like. Their kitchens." },
          { cg: null },
          { choose: [
            { t: "(Tell her about the marble counter on Seventy-Fourth Street.)", notes: 2, flag: 'eqx-ps-told-r', then: [
              { n: "So she told her. The kitchen on the Upper East Side with the island in the middle like a ship, and her other father reading the paper behind it on Sundays and saying *you two are spoiled* without looking up, and her other mother on her toes reaching for the good glasses, laughing at herself. Standing up to eat. Never sitting. Her bag on her shoulder. The elevator." },
              { n: "Her mother listened to all of it with her hands folded on her knee and her face doing nothing. When it was finished she was quiet for a while." },
              { s: 'miyeon-strangers', f: 'neutral', t: "...Standing up." },
              { s: 'solar', f: 'neutral', t: "Every morning." },
              { s: 'miyeon-strangers', f: 'serious', t: "No wonder you're cold by eleven." }
            ] },
            { t: "(Tell her about the Kims' apartment and the pan.)", notes: 2, flag: 'eqx-ps-told-h', then: [
              { n: "So she told her. The apartment in Seoul with the steel door and the shoes in a heap inside it, and the egg in the pan with the yolk soft and the ketchup in a spiral, eaten out of the pan with her phone in the other hand, before school, standing at the stove, and the other mother shouting about a sheet from the balcony, and her other father asleep on the couch with the remote on his chest." },
              { n: "Her mother listened with her face doing nothing at all. When Solar got to *out of the pan*, one of her eyebrows went up, by about a millimeter, and stayed up." },
              { s: 'miyeon-strangers', f: 'neutral', t: "...Out of the pan." },
              { s: 'solar', f: 'flustered', t: "It saves a plate." },
              { s: 'miyeon-strangers', f: 'serious', t: "She lets you." },
              { n: "It wasn't a question. It wasn't quite disapproval either. It was something more complicated, that sat on her mother's face for a second like a woman reading a recipe in a language she half knew and finding it, against every expectation, edible." }
            ] },
            { t: "It's the same me. In all of them. I promise.", notes: 3, flag: 'eqx-ps-told-same', then: [
              { n: "Her mother looked at her for a long time. Solar held it. She'd learned to hold her mother's look on the stairs at home, at fifteen, at sixteen, coming in at two in the morning with her shoes in her hand; she could hold it now, here, on a bench, in the heat." },
              { s: 'miyeon-strangers', f: 'neutral', t: "No. It isn't." },
              { s: 'miyeon-strangers', f: 'neutral', t: "You laughed just now. Loud. In the street. You didn't learn that in my house." },
              { n: "She said it without any reproach at all. She said it the way she'd have said a dress had been taken in somewhere she hadn't taken it in herself, and was a better fit, and she'd like to know who did it." }
            ] }
          ] },
          { n: "Her father put the empty bottle down on the bench beside him, very carefully, so it wouldn't roll.", sfx: 'set-down' },
          { s: 'taesang-strangers', f: 'neutral', t: "The American one. Lee. The father." },
          { s: 'solar', f: 'neutral', t: "Jaesang." },
          { s: 'taesang-strangers', f: 'neutral', t: "He has a plan. For you. I can see it on him. He walks into every room with it under his arm." },
          { s: 'taesang-strangers', f: 'neutral', t: "...The other one, Kim, has a remote control." },
          { n: "That was all he said about it. But he'd said it, and he'd said it to her, and Solar sat between her parents on the bench and understood that the two of them had been doing what she'd been doing since the twenty-fifth: watching. Sitting at the long table, passing the pickles, being very polite, and watching five other people love their daughter in ways they had never seen and couldn't have invented, and saying nothing, very loudly, every night." },

          { place: 'Iwatodai · River Street', time: 'Evening', bg: 'iwatodai-riverside-night', music: 'night' },
          { n: "They walked her home along the river because it was getting dark and because Mitsuru's rule was twos and three was more than two, her father said, as if it were a sum, and her mother carried nothing because her father had taken the cabbages without a word the moment she stood up, one under each arm, like a man carrying two very large babies out of a burning building." },
          { n: "Ishida came behind. Ten paces. On the river side, between her mother and the water, Solar noticed, the whole way, without ever seeming to change his step to keep there." },
          { n: "Halfway down the river street her mother stopped, and turned round, and waited for him. He stopped too, surprised, ten paces off. She went back to him. She took a can of cold barley tea out of the pocket of her cardigan, where she'd had it all along, apparently, since the vending machine, and put it in his hand, and closed his fingers round it with hers, and went back up the street to her husband, and walked on.", sfx: 'can' },
          { n: "Ishida stood holding the can for a second in the evening. Then he bowed over it, low, the way he'd bowed over a cup of tea at breakfast on the twenty-sixth, and followed." },
          { n: "Solar looked back at him. Gray at the temples, the closed-door face, the kind eyes. She couldn't have said why she looked. She only knew that she wanted to know what he looked like walking behind her mother on a summer evening with a can of tea in his hand, and that she wanted to remember it, and that the wanting was strange, and sat in her chest like a hand." },
          { n: "The river went by. The water was very low and very still and the color of a mirror nobody had cleaned. Up ahead, at the bend, the boarding house's lamp was on in the front window, yellow, and the persimmon tree over the wall was a shape against the last of the light, its fruit still small and green, and very hard, waiting." },
          { n: "Her mother stopped again. Not to go back. She stopped on the path by the water and stood, and turned the ring on her right hand, once, all the way round, with her thumb." },
          { s: 'miyeon-strangers', f: 'neutral', t: "The landlady said a thing. At breakfast. The first morning." },
          { s: 'miyeon-strangers', f: 'neutral', t: "*You'll want to take her home, of course. Every mother does.*" },
          { n: "She said it in the landlady's Japanese, perfectly, with the landlady's softness on it, and then didn't say anything for a moment, looking at the water. Solar's skin did something at the back of her neck that she didn't let reach her face." },
          { s: 'miyeon-strangers', f: 'neutral', t: "I thought, what a thing to say to a stranger. And then I thought about it all night. And all the next night." },
          { n: "Her father had stopped too. He stood with a cabbage under each arm and his back to the river and looked at Solar, and she watched him look at her, and something was wrong with it, and it took her a long moment to see what." },
          { n: "He was going to ask her something." },
          { n: "She knew it before he opened his mouth, the way you know a step is missing in the dark. In eighteen years, in a house where everything was known and nothing was said, her father had never once asked her anything that mattered. Not where she'd been. Not who with. Not what she'd done, or why her shoes were wet, or what the boy at the bottom of the garden was to her, or whether. He waited. He sat at the bottom of the stairs and waited, and whatever she told him he took, and whatever she didn't he let be, and that was how she'd known, her whole life, that she was loved, in that house: by what wasn't asked." },
          { n: "His jaw worked. He looked very tired, suddenly, and very much older than he'd looked pink on the bathhouse step." },
          { s: 'taesang-strangers', f: 'neutral', t: "...Sol-ah. When this is finished. When we go home." },
          { s: 'taesang-strangers', f: 'neutral', t: "You come with us." },
          { n: "And then, after it, as if it had cost him something to get it out and he had to pay a second time to make it real, he did the thing he never did. He made it a question." },
          { s: 'taesang-strangers', f: 'neutral', t: "...Will you." },
          { n: "Her mother didn't say anything. She didn't need to. She stood beside him by the water with her hands folded and her eyes on Solar's face, and her eyes said it too, plainer than any word she had, the way they'd said *eat* and *sleep* and *your father hasn't slept* across a thousand mornings: *come home.*" },
          { n: "The cicadas had stopped. Solar couldn't remember when. There was only the river, and the lamp at the bend, and the two of them, waiting." },
          { choose: [
            { t: "I'll come home, Appa. When you go, I'll come.", notes: 3, tally: { cakes: 1, [ASK]: 'yes' }, then: [
              { n: "It was the easiest thing she'd ever said. It came out whole, warm, in the right voice, the daughter's voice, the one that made rooms breathe out; and she watched it land on both of them at once." },
              { n: "Her mother's hands came apart. Just slightly. Her father let out a breath through his nose, long, and nodded, once, the way he nodded when a figure came out right, and then he said a word he almost never said." },
              { s: 'taesang-strangers', f: 'neutral', t: "Good." },
              { n: "It sounded strange in his mouth. Satisfied. Full. As if it had been waiting for her at the end of the street, with the table set." },
              { n: "Her mother came and put her hand on Solar's hair. Small and dry and careful, the ring cold against her scalp, not stroking, just resting there; and under it Solar felt the small warm thing come loose from under her ribs and go, out, into the evening, toward the bend in the river, toward the lamp; and the air off the water smelled suddenly of something sweet, like rice steaming, like a kitchen just round a corner. She didn't know why her eyes stung. She told herself it was the heat." }
            ] },
            { t: "Don't ask me that. You never ask me anything. Don't start now.", notes: 2, tally: { [ASK]: 'no' }, then: [
              { n: "It came out harder than she meant. It came out in the voice from the stairs at home, the two-in-the-morning voice, the one with the door already shut in it." },
              { n: "Her father looked at her for a long moment. Then his face did the thing it did, the closing, the drawer pushed in." },
              { s: 'taesang-strangers', f: 'neutral', t: "...No. I don't." },
              { s: 'taesang-strangers', f: 'neutral', t: "I don't know what I'm doing, in this place. I'm doing things." },
              { n: "He turned and walked on, with the cabbages. Her mother didn't. She stood beside Solar for a moment longer by the water, not touching her, and then reached across, and turned Solar's collar down where it had folded under, with two fingers, and smoothed it flat, and walked on after him. She didn't say anything at all. She said it very carefully.", sfx: 'steps-concrete' }
            ] },
            { t: "When I come home, it'll be because I decided to. You're the ones who taught me that.", notes: 2, tally: { choose: 1, [ASK]: 'choose' }, then: [
              { n: "It cost something. She felt exactly what, as she said it: the yes she could have given them, warm and easy, sitting in her mouth like a sweet she wasn't allowed, and her own teeth closing on it." },
              { n: "Her father looked at her a long time. In the last of the light his face was very plain." },
              { s: 'taesang-strangers', f: 'neutral', t: "...Did we." },
              { s: 'solar', f: 'serious', t: "You {_never_} asked me where I'd been. Not once. You let me decide what to tell you. I thought that was the whole point of you." },
              { n: "Her father didn't answer. He looked down at the cabbages under his arms as if he'd forgotten he was holding them. And her mother, beside him, made a small sound Solar had never heard her make, not a laugh, close to one, and put her hand on her husband's arm." },
              { s: 'miyeon-strangers', f: 'neutral', t: "She's right. She's your daughter. You can't ask her and you can't make her. You never could." },
              { s: 'taesang-strangers', f: 'neutral', t: "...Mm." },
              { n: "But he didn't say *good*. And he didn't say *all right*. And all the way along the rest of the river street Solar could feel the question walking beside them, the one he'd asked, asked now and not taken back, between the three of them on the path like a fourth person, keeping step." }
            ] }
          ] },
          { place: 'The Oka Boarding House · Gate', time: 'Evening', bg: 'eqx-oka-gate', music: 'eerie', soft: true },
          { n: "At the gate the lamp was on in the front window and somebody was laughing inside, one of the girls, and the kitchen smelled of something with ginger in it, and Mrs. Oka's voice came through the screen, *is that you? Come in, come in, there's plenty*; and her mother took the cabbages from her father, one and then the other, and stood holding them both against her chest at the gate like something she'd carried a long way." },
          { s: 'miyeon-strangers', f: 'neutral', t: "Friday. Bring nothing. I'll have made it properly." },
          { ifFlag: 'eqx-from-strangers-family', then: [
            { n: "Her father went in first. At the door he stopped, with his hand on the frame, and looked back at her where she stood at the gate in the dark.", sfx: 'steps-wood' },
            { s: 'taesang-strangers', f: 'neutral', t: "...I'll leave the light on. On the stairs." },
            { n: "There was no light on the stairs. The boarding house stairs had one bare bulb at the top that the girls switched off to save Mrs. Oka's money. He knew that. He went in anyway, and a minute later, through the little high window on the landing, she watched it come on." }
          ], else: [
            { n: "Her father went in first. At the door he stopped, with his hand on the frame, and looked back at her where she stood at the gate in the dark, and didn't say anything, and then said her name, the short way, *Sol-ah*, as if checking it still fit; and went in." }
          ] },
          { n: "Ishida walked her up the hill to the dorm. She hadn't asked him to. He walked ten paces behind her all the way to the gate, and bowed when she reached it, and turned round and went back down into the dark toward the river, toward her mother's house, at exactly the same pace, and she stood at the dorm gate and watched him go until she couldn't." }
        ], [
          // ── B: Miseon taken; Taejoon alone ──
          { flag: 'eqx-ps-r1-bench' }, // Dec 13 2026 (Kat's answers) (records which rank-1 version played)
          { n: "The bench outside the bathhouse was wet. It had rained in the afternoon and the Strip was still dripping, the gutters running, the one tree over the bench shedding drops onto the wood in a slow irregular tap, and her father was sitting on the far end of it, the right end, with a small towel round his neck and his hair wet and combed back, and an unopened bottle of coffee milk in his hand." },
          { n: "He wasn't pink. He'd been in the water an hour, the old man at the counter told her later, and come out the same gray he went in." },
          { n: "The left end of the bench was empty. He hadn't sat in it. There was a dry patch there the size of a woman, where nobody had sat in the rain, because he'd put his own jacket down over it before the rain came and taken it up again after, and was holding it now, folded, on his knee." },
          { n: "Solar sat down in the middle. There was no Ishida ten paces off at the vending machine. There wouldn't be again." },
          { s: 'taesang-strangers', f: 'neutral', t: "...Sol-ah." },
          { s: 'solar', f: 'serious', t: "You didn't drink it." },
          { n: "He looked at the bottle as if he'd forgotten it. Then he gave it to her. She took the paper cap off with her thumbnail and held it out back to him and he shook his head, so she drank it, standing up, hand on hip, the whole thing in one go, the way the old men did, and put the empty bottle down on the bench beside him; and he looked at the bottle, and at her, and something in his face moved for the first time since the bridge, a centimeter, and was put back.", sfx: 'set-down' },
          { s: 'taesang-strangers', f: 'neutral', t: "She sat there. Every time. With my shirt. Tuesdays and Fridays." },
          { s: 'taesang-strangers', f: 'neutral', t: "I've been coming. In case." },
          { n: "He didn't say in case of what. He didn't need to. He folded his hands on the jacket on his knee, and they sat, and the tree dripped, and somewhere down the Strip somebody was frying something in a lot of oil, and the sky over the bathhouse chimney was the color of a bruise going yellow." },
          { s: 'taesang-strangers', f: 'neutral', t: "She bought cabbages. Before. Two. She found a woman with a shop. They're in the landlady's cold room. I can't make it. I never learned. I stood in front of them for an hour on Sunday." },
          { n: "Then, without looking at her, very low, to the empty end of the bench:" },
          { s: 'taesang-strangers', f: 'neutral', t: "When she's back. When this is done. When we go home. You come with us." },
          { s: 'taesang-strangers', f: 'neutral', t: "...Will you." },
          { n: "He'd never once asked her anything. Not in eighteen years. She heard it go into the evening, a question, from him, and it was the wrongest thing she'd heard since the bridge, and the most human, and she didn't know which frightened her more." },
          { choose: [
            { t: "I'll come home, Appa. When she's back, we'll all go.", notes: 3, tally: { cakes: 1, [ASK]: 'yes' }, then: [
              { n: "He let out a breath. It went on a long time. He nodded, once, the way a figure comes right." },
              { s: 'taesang-strangers', f: 'neutral', t: "Good." },
              { n: "It sounded full. Satisfied, like a man after supper. Under her ribs something small and warm came loose and went, out into the wet evening, toward the river; and down the Strip, for a second, the frying smelled sweet, like rice steaming, like a kitchen round a corner. She didn't know why her eyes stung." }
            ] },
            { t: "Don't, Appa. You never ask me things. Don't start now.", notes: 2, tally: { [ASK]: 'no' }, then: [
              { n: "He didn't look at her. His face closed, the drawer pushed in, quietly." },
              { s: 'taesang-strangers', f: 'neutral', t: "...No. I don't know what I'm doing here. I'm doing things." },
              { n: "He sat on with his hands on the jacket. She sat beside him. After a while she put her hand on his arm, and he let it stay, and neither of them said anything for a long time, which was, in their house, a kind of apology both ways." }
            ] },
            { t: "When I go home, it'll be because I decided. You taught me that. You and Eomma.", notes: 2, tally: { choose: 1, [ASK]: 'choose' }, then: [
              { n: "It cost something. The yes was right there in her mouth, warm and easy, and she closed her teeth on it." },
              { s: 'taesang-strangers', f: 'neutral', t: "...Did we." },
              { s: 'solar', f: 'serious', t: "You never asked me where I'd been. You let me decide what to tell you." },
              { n: "He looked at the empty end of the bench a long time." },
              { s: 'taesang-strangers', f: 'neutral', t: "She'd say you're right. She'd say it in that voice." },
              { s: 'taesang-strangers', f: 'neutral', t: "...Mm." },
              { n: "But he didn't take the question back. It sat on the bench between them where the dry patch was, keeping her place." }
            ] }
          ] },
          { n: "He walked her to the corner. At the corner he stopped and looked down the river street toward the bend, where the boarding house lamp was on, yellow, and the kitchen window under it was lit too, and somebody was moving in the kitchen, back and forth, at the sink.", sfx: 'steps-concrete' },
          { n: "He looked at it for a long time. Solar looked at his face so she wouldn't have to look at the window." },
          { s: 'taesang-strangers', f: 'neutral', t: "...The landlady keeps it warm. Supper. Every night. As if." },
          { n: "He didn't finish. He went down the street toward it with his jacket over his arm. She stood on the corner and watched him go until the gate shut behind him, and then a while longer, and the kitchen light stayed on." }
        ], [
          // ── C: Miseon back, after the field ──
          { flag: 'eqx-ps-r1-gate' }, // Dec 13 2026 (Kat's answers) (records which rank-1 version played)
          { n: "It was cold on the Strip, the real cold, the kind that came up off the paving through the soles of your shoes, and the steam off the bathhouse chimney went straight up into a hard white sky and stopped there, and the bench under the bare tree had frost in the grain of the wood." },
          { n: "Her mother was sitting on it anyway. Very straight. A man's clean shirt folded on her knees, pressed, square. She had a scarf on, wound high, all the way up to her jaw, and gloves on her lap she wasn't wearing, wool ones, Mitsuru's, which she'd been given and couldn't put on; her hands were bare and red with cold and folded on top of the shirt." },
          { n: "She sat with her back a hand's width off the back of the bench. Not touching it. She sat like that everywhere now." },
          { n: "Solar sat down beside her. Her mother's eyes went over her once, top to bottom and back, fast, shoes, hem, hands, face, and settled. That hadn't changed. That was the first thing that had come back, in the ward, before her voice." },
          { s: 'miyeon-strangers', f: 'neutral', t: "You've not been wearing a hat." },
          { s: 'solar', f: 'serious', t: "Eomma. It's freezing. You should be inside." },
          { s: 'miyeon-strangers', f: 'neutral', t: "He goes in at six. Tuesdays and Fridays. I sit here. I've always sat here." },
          { n: "She'd sat there for nine days in August and September. *Always.* Solar didn't correct her. Her mother looked at the blue curtain over the men's door the way you'd look at a pot, and Solar sat beside her with her shoulder not quite touching her mother's shoulder, because her mother couldn't be touched from behind and Solar had learned, these last two weeks, to come at her from the front, in her eyeline, slowly, like you'd come up to a horse." },
          { n: "He came out at a quarter to seven. Pink to the ears, his glasses fogged, a towel round his neck, a bottle of coffee milk in his hand. He stood on the step and wiped his glasses and put them on and saw the two of them on the bench, together, and stood there a moment longer than he needed to.", sfx: 'cloth' },
          { n: "Then he put his hand on his hip and drank it all at once, the way Mr. Goto had taught him. Her mother watched him do it with her face doing nothing at all, and Solar saw her eyes go wet and stay that way, and not spill." },
          { s: 'miyeon-strangers', f: 'neutral', t: "...He thinks nobody saw him the first time." },
          { n: "He held his shirt out for her to hold up for him. She held it up. He turned round and put his arms back into it, and she did the top button, reaching up, without standing, and took her hand back. They had done that in a hundred halls. They did it on the Strip in the cold as if they'd never once been interrupted." },
          { n: "They walked her up the hill, not along the river. They never went along the river now. At the dorm gate her mother stopped, and turned the ring on her right hand once, all the way round, and her father stood with his hands at his sides, and Solar watched the same thing happen to his face that she'd heard happen in her mother's voice: something being asked, from inside them, that neither of them had chosen." },
          { s: 'taesang-strangers', f: 'neutral', t: "...Sol-ah. When this is over. When we go home. You come with us." },
          { s: 'taesang-strangers', f: 'neutral', t: "Will you." },
          { s: 'miyeon-strangers', f: 'neutral', t: "Come home. Please." },
          { n: "*Please.* From her mother. Solar had never heard her mother say it in her life. Not to her. Not to anybody. It sat in the cold air between them like a thing dropped and broken." },
          { choose: [
            { t: "I'll come home, Eomma. Make the kimchi properly. I'll eat it at our table.", notes: 3, tally: { cakes: 1, [ASK]: 'yes' }, then: [
              { n: "Her mother's shoulders came down. Her father nodded, once." },
              { s: 'taesang-strangers', f: 'neutral', t: "Good." },
              { n: "It sounded full, like a man after supper. Under Solar's ribs something small and warm came loose and went, and the cold air at the gate smelled, for one breath, of rice steaming; and her mother, who flinched at gloves and couldn't be touched on the back, reached out and put her bare red hand on Solar's hair, and left it there." }
            ] },
            { t: "Don't. Neither of you asks me things. That's how I know it's you.", notes: 2, tally: { [ASK]: 'no' }, then: [
              { n: "Her mother looked at her for a long time. Then she looked down at her own hands, as if they'd done something without her." },
              { s: 'miyeon-strangers', f: 'sad', t: "...No. I don't. I don't know why I said it." },
              { s: 'taesang-strangers', f: 'neutral', t: "Mm." },
              { n: "He took his wife's arm, from the front, the way they'd all learned to, and they went back down the hill together, slowly, and didn't look back, and Solar stood at the gate with the frost coming up through her shoes.", sfx: 'steps-concrete' }
            ] },
            { t: "When I go home, it'll be because I chose to. You taught me that. Both of you.", notes: 2, tally: { choose: 1, [ASK]: 'choose' }, then: [
              { n: "It cost something. She felt the yes sit in her mouth, warm, and closed her teeth on it." },
              { n: "Her mother looked at her for a long moment with her eyes still wet. Then, very slightly, so that only Solar would have seen it, she nodded." },
              { s: 'miyeon-strangers', f: 'neutral', t: "...Then choose. Not for us." },
              { s: 'taesang-strangers', f: 'neutral', t: "Mm." },
              { n: "But he didn't take it back, his question. He took it down the hill with him, with his wife on his arm." }
            ] }
          ] }
        ])
      ] },

      // ───────────────────────── Rank 2 ─────────────────────────
      { after: '9/14', title: '2: the scrub', place: 'Iwatodai Strip · Bathhouse', time: 'Evening', music: 'tender', scene: [
        { bg: 'iwatodai-bathhouse' },
        three([
          // ── A: Miseon leads ──
          { flag: 'eqx-ps-r2-scrub' }, // Dec 13 2026 (Kat's answers) (records which rank-2 version played)
          { n: "Haechan brought the message, which was how messages from her mother had always come to her, in one life: through somebody else's mouth, so that nobody had to be seen to have asked." },
          { n: "He found her at her shoe locker after school, leaned on the next one with his arms folded, and said it in Korean, flat, word for word, the way you deliver a thing you've been told to deliver exactly.", sfx: 'metal' }, // Dec 13 2026 (review) (their days are Tue/Fri)
          { s: 'haechan', f: 'neutral', t: "*Tonight. Six. The bathhouse. Bring nothing. I have everything.*" }, // Dec 13 2026 (review) (their days are Tue/Fri)
          { s: 'haechan', f: 'neutral', t: "That's from your mother. She said it to me in the garden with a cabbage in each hand and then she looked at me until I said it back to her. {|}Twice." },
          { s: 'haechan', f: 'happy', t: "She's taking you to the baths, agasshi. You're getting scrubbed. Godspeed. I'll say a few words." },
          { place: 'Iwatodai Strip · Bathhouse', time: 'Evening', bg: 'iwatodai-bathhouse', soft: true },
          { n: "It was the first evening that felt like September. A wind had come up off the bay in the afternoon and was going down the Strip in gusts, picking up the paper lanterns outside the izakaya and dropping them, turning the blue curtains over the bathhouse doors inside out and back. Typhoon somewhere, the radio said. Not here. Somewhere south, going past." },
          { n: "Her mother was on the bench with a plastic basket on her knees." },
          { n: "In the basket, in order: two small towels, folded. A bar of soap in a dish. A comb. Two bottles of shampoo from the konbini, which she'd clearly read every word on the back of. And on top, two scrub mitts, green, the rough nylon ones, the ones every Korean mother on earth owned, the ones Solar had last seen hanging off a tap at the mogyoktang at the bottom of the hill road when she was thirteen, and had hated with her whole body." },
          { n: "She looked at the mitts. Her mother looked at her looking at them." },
          { s: 'miyeon-strangers', f: 'neutral', t: "The woman with the shop had them. Behind the counter. In a box. She said nobody here buys them. The Japanese don't scrub. They just sit in the water." },
          { s: 'miyeon-strangers', f: 'serious', t: "They just sit in it, Solar." },
          { n: "She said it as if describing a moral failing in a whole nation. Solar sat down on the bench and put her face in her hands and laughed into them, and her mother waited for her to stop with tremendous patience, and then handed her a mitt.", sfx: 'soft' },
          { s: 'miyeon-strangers', f: 'neutral', t: "Your father went in at six. He knows we're here. He'll take his time. He's been warned." },
          { place: 'Iwatodai Strip · Bathhouse · Women\'s Side', time: 'Evening', bg: 'eqx-sento-women', music: 'tender' },
          // BG: eqx-sento-women — the women's side of an old neighborhood bathhouse in Japan, tiled walls with a faded mural of a mountain and the sea, low stools and taps along one wall, a big steaming pool, a few old women in the water, steam softening everything.
          { n: "The women's side was nearly empty. Three old women in the big pool with their towels folded on their heads, a girl of about four being washed by her grandmother on a stool at the far tap, and on the back wall, enormous, faded, a painted mountain with snow on top and a blue sea at its feet, peeling at one corner where the steam had got under it for fifty years." },
          { n: "Her mother undressed the way she did everything. Without hurry and without any embarrassment at all, folding each thing as it came off into the locker basket in a neat stack, cardigan, blouse, skirt, all of it square, as if she'd be inspected. Solar, who had stood in front of two thousand people in three lives and not blinked, stood with her back to the lockers and took her shirt off as if somebody were going to photograph it." },
          { s: 'miyeon-strangers', f: 'neutral', t: "You're thirteen again. You did that at thirteen. Turned round. As if I hadn't bathed you every day for five years." },
          { s: 'solar', f: 'flustered', t: "I'm not thirteen." },
          { s: 'miyeon-strangers', f: 'neutral', t: "No. {|}You're not." },
          { n: "Then her mother put her hair up. She'd had it up already, in its knot, low at the nape, the way she wore it every day; she took the long pin out of it, and Solar had a second, one second, of seeing it come down her mother's back, long and black, a thing she couldn't remember ever having seen; and then her mother caught it in one hand and twisted it and lifted it and pinned it higher, on top of her head, out of the water's way, every pin going in at the same angle, seven, and the long one through the middle, and it was up again, and it had only been down for the length of a breath." },
          { n: "Solar realized she'd been holding hers." },
          { place: 'Iwatodai Strip · Bathhouse · Women\'s Side', time: 'Evening', bg: 'eqx-sento-women', soft: true },
          { n: "They washed first, on the low stools, at the taps, side by side, the way you were supposed to. Then her mother turned her stool round to face Solar's back, and put the green mitt on her right hand, over the ring, and said one word, the word every Korean daughter has heard on a stool in a bathhouse with her knees up and her arms round them.", sfx: 'drip' },
          { s: 'miyeon-strangers', f: 'neutral', t: "Turn." },
          { n: "Solar turned." },
          { n: "And her mother scrubbed her back." },
          { n: "Hard. Harder than Solar remembered, which was hard. Long strokes, shoulder to hip, the rough mitt going over her skin like a cat's tongue the size of a hand, and the heat of the tap water, and her mother's other hand flat between her shoulder blades to hold her still, the ring cold, the only cold thing in the room. It hurt. It hurt the way it had always hurt, at thirteen, the good hurt, the kind that ended in being clean. Solar put her forehead down on her own knees and shut her eyes." },
          { s: 'miyeon-strangers', f: 'serious', t: "...Look at that." },
          { s: 'miyeon-strangers', f: 'serious', t: "Where have you been. Look at that. Nobody's done this. In a year. In two. {~Has nobody done this for you?~}" },
          { n: "Nobody had. Not in one life or the other two. Solji had spas and a woman named Margit who did her face; Mrs. Kim had a shower with a broken head and opinions about long baths. Solar hadn't been scrubbed since the hill road. She hadn't known she'd missed it. She sat on the stool with her eyes shut and her back going red under her mother's hand and felt something she didn't have a name for come up through her chest from very low down, warm and humiliating, like crying, and not crying." },
          { n: "At the far tap the grandmother had stopped washing the little girl. Both of them were watching. The grandmother said something in Japanese to the little girl, low, and the little girl said *eh?*, and the grandmother said it again, and Solar caught it: *that's how they do it, over there. That's love, over there.*" },
          { n: "Her mother talked while she scrubbed. That was the other thing. Her mother never talked; in the kitchen at home, at the table, in the sunroom with the orchids, she said one thing and let it stand. But her hands were busy and her daughter's face was turned away, and that, it turned out, was the whole of what she'd needed, for eighteen years, to say more than one thing at a time." },
          { s: 'miyeon-strangers', f: 'neutral', t: "The American one laughs. All the time. With her whole face. She laughed at the songpyeon she hasn't made yet, on Sunday, when we talked about it. She laughed at herself for not knowing how." },
          { s: 'miyeon-strangers', f: 'neutral', t: "I can't do that. I never could. My mother couldn't." },
          { s: 'miyeon-strangers', f: 'neutral', t: "The Kim one looks at you as if you were a sum she's already checked. Twice. She looks at you the way I look at the house accounts. I liked her immediately." },
          { s: 'miyeon-strangers', f: 'neutral', t: "And you let them. Both of them. You let them see you. Different. You let the American one see you tired and the Kim one see you greedy, and you let me see you—" },
          { n: "She stopped. The mitt stopped, between Solar's shoulder blades, and stayed there." },
          { s: 'miyeon-strangers', f: 'neutral', t: "...Turn round. Other way. Your arms." },
          { ifChoice: { [ASK]: 'yes' }, then: [
            { n: "She did Solar's arms. Shoulder to wrist, one and then the other, and she was quicker now, lighter, almost cheerful, if her mother could be said to be cheerful, which was a word Solar would only ever have used about her mother's handwriting." },
            { s: 'miyeon-strangers', f: 'neutral', t: "Your father sleeps. Since the river. Four hours. Five. He sleeps like a man who's put something down." },
            { s: 'miyeon-strangers', f: 'neutral', t: "When we're home I'll take you to the one on the hill road. On a Sunday. Mrs. Bang will come. She'll cry. She cries in the hot pool, it's very embarrassing." },
            { n: "She said *when we're home* as if it were a date already written on a calendar, in ink, and Solar, with her arm in her mother's hands, felt the place under her ribs where she'd given it to them, on the river path, and it was warm, and it was empty." }
          ], else: [ { ifChoice: { [ASK]: 'no' }, then: [
            { n: "She did Solar's arms. Shoulder to wrist, one and then the other, harder than she needed to, without a word, and Solar let her, and understood it was the only way her mother was ever going to say anything about the river." },
            { s: 'miyeon-strangers', f: 'neutral', t: "Your father hasn't slept." },
            { n: "She said it to Solar's elbow. It wasn't a reproach. It never had been. It was set down in front of her the way you set down a cup, to be picked up or not." }
          ], else: [
            { n: "She did Solar's arms. Shoulder to wrist, one and then the other, slowly, as if she were thinking about something else and her hands were doing the thinking." },
            { s: 'miyeon-strangers', f: 'neutral', t: "He sat on the stairs with it. What you said. *Because I decided.* He sat on the boarding house stairs with it for two nights. On the seventh one. It creaks, that one. Like ours." },
            { s: 'miyeon-strangers', f: 'neutral', t: "I sat at the top. Neither of us said anything." },
            { s: 'miyeon-strangers', f: 'neutral', t: "...You're right. I told him you were right. It made him very unhappy. Then he went to sleep." }
          ] } ] },
          { n: "When she'd finished she held the mitt out. Green, wet, in her palm, across the space between the two stools." },
          { n: "Solar looked at it. Then she took it, and put it on, and her mother turned her own stool round without a word and gave her daughter her back." },
          { n: "Solar had never done this. Not once, in either direction. At thirteen she'd sat on the stool and been scrubbed and been sullen about it and gone and sat in the hot pool alone, and her mother had scrubbed herself, reaching round, the way women did who'd come alone. She didn't know how hard. She started too softly." },
          { s: 'miyeon-strangers', f: 'serious', t: "Harder. {|}You scrub like your father." },
          { s: 'solar', f: 'surprised', t: "When has Appa ever—" },
          { s: 'miyeon-strangers', f: 'neutral', t: "Once. In nineteen eighty-nine. Never again. Harder." },
          { cg: 'eqx-the-scrub' },
          { n: "She scrubbed harder. Shoulder to hip, the long strokes, the way her mother had done it, and her mother's back went red and her mother sighed, once, low, the sound of somebody being looked after for the first time in a long time and not wanting to be caught at it.", sfx: 'cloth' },
          { n: "It was a small back. Smaller than Solar had thought. Smooth, pale, a little brown mole under the left shoulder blade that Solar remembered, suddenly, from being very small, from being carried, her cheek on her mother's shoulder and her eyes on that mole through a thin summer blouse. The knobs of the spine in a long straight line down the middle, from the nape, where the hair was pinned up, to the small of the back." },
          { n: "Her hand stopped." },
          { n: "She didn't know why. It just stopped, the mitt resting on the line of her mother's spine, halfway down, and something went through her, cold, in all that steam, from the back of her own neck down, the way you go cold on a stair in the dark when a step isn't where it should be. She was looking at the spine. The straight line of it. Top to bottom. Like a seam. Like the line down the back of a dress, where you'd check that the stitching held." },
          { n: "Without deciding to, she ran the mitt down it. Once. Slowly. Nape to waist, along the bone, the way you'd run your thumb down a hem to find the place where it's coming loose." },
          { n: "It held. It was a back. It was her mother's back, whole, red from the scrubbing, with a mole under the shoulder blade." },
          { s: 'miyeon-strangers', f: 'neutral', t: "...What is it." },
          { s: 'solar', f: 'sad', t: "Nothing. Nothing, Eomma. I lost my place." },
          { s: 'miyeon-strangers', f: 'neutral', t: "Then find it." },
          { n: "She found it. She scrubbed her mother's back until her own arm ached, and the cold went out of her bit by bit in the heat, and she didn't think about why it had come, because there was nothing to think about. It was a back. It was whole." },
          // CG: eqx-the-scrub — two women on low wooden stools at a bathhouse tap seen from behind at shoulder height through steam, the younger one scrubbing the older one's back with a green mitt, the older one's black hair pinned up high, a faded painted mountain on the tiled wall beyond.
          { cg: null },
          { place: 'Iwatodai Strip · Bathhouse · Women\'s Side', time: 'Evening', bg: 'bathhouse-night', soft: true },
          { n: "They sat in the hot pool afterward, up to their chins, side by side, not talking, with their towels folded on their heads like the three old women, who had moved down the pool to make room and were now openly listening, in the way of old women who don't speak a word of what they're listening to and are enjoying it enormously." },
          { n: "Her mother had her hands folded under the water. Her face was pink, finally, all of it, even the place at the jaw that never went any color. The pins were all still in." },
          { n: "When they got out, at the lockers, wrapped in towels, her mother sat on the bench in front of the little mirror and began to take the pins out, to do it again, properly, low at the nape, for the street. The dish of them on the bench beside her. Seven, and the long one.", sfx: 'soft' },
          { choose: [
            { t: "(Take the comb out of her hand. Do it for her. Seven.)", notes: 3, flag: 'eqx-ps-pinned', then: [
              { n: "She took the comb. Her mother let her. That was the astonishing thing; she let go of it, and sat with her hands in her lap in front of the mirror, and Solar stood behind her and combed out her mother's wet hair, all of it, the whole long black weight, the way her mother had combed out hers, from the crown, working the knots with her fingers, and twisted it, and lifted it, and pinned it low at the nape, one pin, two, every one at the same angle, the way she'd been shown at a dressing table in a house on a hill." },
              { n: "Seven. And the long one through the middle." },
              { n: "Her mother turned her head in the little mirror, this way and that, and looked at it for a long time." },
              { s: 'miyeon-strangers', f: 'neutral', t: "...You know two ways." },
              { s: 'solar', f: 'neutral', t: "You showed me." },
              { s: 'miyeon-strangers', f: 'neutral', t: "I know I showed you. I didn't think you were listening." }
            ] },
            { t: "Leave it down, Eomma. Just to walk home. Nobody here knows you.", notes: 2, flag: 'eqx-ps-hair-asked', then: [
              { n: "Her mother looked at her in the little mirror for a long moment. Her hands, with the first pin in them, had stopped." },
              { s: 'miyeon-strangers', f: 'neutral', t: "...Somebody always knows you." },
              { n: "And she put it up. Seven, and the long one, fast, faster than Solar had ever seen her do it, as if she'd been asked to take off something she'd forgotten she was wearing, and had to put it back on before anyone saw. When it was done she sat with her hands on her knees and looked at it in the glass, and didn't look at Solar at all." },
              { s: 'miyeon-strangers', f: 'neutral', t: "Not in public. Not yet." },
              { n: "*Not yet.* Solar heard it. She didn't know what it meant. She didn't think her mother did either." }
            ] },
            { t: "(Hand her the pins one at a time, the way you used to.)", notes: 2, then: [
              { n: "She sat on the bench beside her and held the dish and handed them up one at a time, the way she'd done at four, at five, standing on a stool in the bathroom at home holding the dish with both hands while her mother did her hair for a dinner, and her mother took each one without looking, and slid it home." },
              { n: "Seven. Then the long one. Her mother held her hand out for it and Solar put it in her palm, and her mother's fingers closed round it and round Solar's fingers too, for a second, and let go." }
            ] }
          ] },
          { place: 'Iwatodai Strip · Bench', time: 'Evening', bg: 'iwatodai-strip-night', music: 'night' },
          { n: "Her father was on the bench outside with three bottles of coffee milk, unopened, lined up beside him, and the wind going down the Strip and lifting his wet hair, and he'd been there forty minutes, the old man at the counter told them, sitting up straight, watching the women's curtain like a man waiting outside a delivery room." },
          { s: 'taesang-strangers', f: 'neutral', t: "...You took your time." },
          { s: 'miyeon-strangers', f: 'neutral', t: "You were warned." },
          { n: "He handed them each a bottle. Her mother looked at hers. Then she stood up off the bench, and put her left hand on her hip, and drank it in one go, the whole bottle, her throat working, her chin up, in the middle of the Strip, in front of the izakaya and the takoyaki man and God; and put the empty bottle down on the bench, and sat, and folded her hands.", sfx: 'set-down' },
          { n: "Her father stared at her. Solar stared at her." },
          { s: 'miyeon-strangers', f: 'neutral', t: "It doesn't count otherwise. Mr. Goto said." },
          { n: "Ishida was at the vending machine. He walked them home ten paces behind, on the river side, and at the boarding house gate her mother turned round, the way she'd turned on the river path, and held out the third bottle of coffee milk to him, the one Solar hadn't drunk, and he took it and bowed and her mother said something to him in careful Japanese, three words, that made him look at the ground." },
          { n: "The moon over the river was getting fat. Mrs. Oka was on the porch with the lamp behind her, in her gray kimono, her gloved hands folded, waiting, the way she always seemed to be waiting when anyone came up the path, as if she'd heard them from the bend." }, // Dec 13 2026 (review) (rank 2 plays 9/14-9/21)
          { s: 'mrsoka', f: 'happy', t: "There you are. Look at you both. Clean as babies." },
          { s: 'mrsoka', f: 'neutral', t: "You should have said, dear. I'd have done your back." },
          { n: "She said it to her mother. Kindly. Her mother bowed and said *thank you* and went in past her, and Mrs. Oka's gloved hand rose, as she passed, and rested for a moment between her shoulder blades, light, on the cardigan, on the spine; and Solar, at the gate, felt her own back go cold again, all the way down, in the warm September wind, and stood there until her father touched her elbow and said *Sol-ah, go home, the hour*; and went." }
        ], [
          // ── B: Miseon taken ──
          { flag: 'eqx-ps-r2-alone' }, // Dec 13 2026 (Kat's answers) (records which rank-2 version played)
          { n: "Her father was on the bench outside the bathhouse with a plastic basket on his knees." },
          { n: "He didn't explain it. He held it out to her when she sat down, and she took it, and looked in it. Two small towels, folded. A bar of soap. A comb. And two green scrub mitts, the rough nylon ones, still in their cellophane, one of them with a slip of paper tucked into the band in her mother's handwriting, one character, the one for her name." },
          { s: 'taesang-strangers', f: 'neutral', t: "She bought them before. From the woman with the shop. She said, Tuesday. She was going to bring you." },
          { s: 'taesang-strangers', f: 'neutral', t: "I can't take you in there. It's the other side." },
          { n: "He looked at the blue curtain with *woman* on it as if it were a door in a house he'd never been allowed into, which, Solar supposed, in one life, it always had been." },
          { place: 'Iwatodai Strip · Bathhouse · Women\'s Side', time: 'Evening', bg: 'eqx-sento-women', music: 'tender' },
          // BG: eqx-sento-women — the women's side of an old neighborhood bathhouse in Japan, tiled walls with a faded mural of a mountain and the sea, low stools and taps along one wall, a big steaming pool, a few old women in the water, steam softening everything.
          { n: "She went in alone. She washed on a low stool at a tap under a painted mountain, alone, with three old women in the pool watching her with mild interest, and then she put the mitt on and tried to do her own back.", sfx: 'drip' },
          { n: "You couldn't. That was the thing about it. You could do your arms and your legs and your front and your neck, and you could reach round and do the top of your shoulders and the small of your back, but there was a place in the middle, between the shoulder blades, a long strip down the spine, that nobody could reach on themselves. That was the whole point. That was why you went with somebody. She sat on the stool with her arm bent behind her and the mitt not reaching and felt something come up her throat that she sat on, hard, with her teeth." },
          { n: "One of the old women got out of the pool. Small, brown, a towel on her head. She came and stood beside Solar's stool, dripping, and held out her hand, palm up, for the mitt, and said something in Japanese, kind and impatient, the way you'd speak to a child struggling with a shoelace." },
          { choose: [
            { t: "(Give her the mitt. Turn round.)", notes: 3, flag: 'eqx-ps-scrubbed', then: [
              { n: "She gave her the mitt. She turned round. And a stranger, an old woman whose name she never learned, scrubbed her back in a bathhouse in a town in Japan, not hard enough, not the way her mother did it, gently and thoroughly and without a word, and Solar put her forehead on her knees and let the tears go into the steam where nobody could tell them from anything else." },
              { n: "When it was done the old woman patted her twice between the shoulder blades, the way you'd pat a horse, and went back to the pool." }
            ] },
            { t: "(Thank her. Shake your head. Keep the place for Eomma.)", notes: 2, then: [
              { n: "She shook her head, and thanked her, and the old woman looked at her a moment, and at the second mitt in its cellophane on the edge of the basket, and seemed to understand something, and nodded, and went back to the pool." },
              { n: "Solar left the strip down the middle of her back unscrubbed. It was a stupid thing to do. She did it anyway. She'd keep it for her." }
            ] }
          ] },
          { place: 'Iwatodai Strip · Bench', time: 'Evening', bg: 'iwatodai-strip-night', music: 'night' },
          { n: "Her father was still on the bench, with two bottles of coffee milk. He gave her one. They drank them sitting down, which didn't count, and neither of them cared.", sfx: 'clink' },
          { ifChoice: { [ASK]: 'yes' }, then: [
            { ifFlag: 'eqx-ps-r1-river', then: [ // Dec 13 2026 (Kat's answers) (she heard it only on the river)
              { s: 'taesang-strangers', f: 'neutral', t: "You said you'd come home. {_She heard you._}" }
            ], else: [
              { s: 'taesang-strangers', f: 'neutral', t: "You said you'd come home. When we go." }
            ] },
            { s: 'taesang-strangers', f: 'neutral', t: "...Hold to it. It's the one thing I've got that's finished." }
          ], else: [
            { ifFlag: 'eqx-ps-r1-river', then: [ // Dec 13 2026 (Kat's answers) (the river is one rank-1 version)
              { n: "He didn't say anything about the river. He didn't say anything at all for a long time." }
            ], else: [
              { n: "He didn't say anything about his question. He didn't say anything at all for a long time." }
            ] }
          ] },
          { n: "When she gave him back the basket he gave her back the second mitt, the one with her mother's character on the band, still in its cellophane." },
          { s: 'taesang-strangers', f: 'neutral', t: "Keep it. For when she's back. She'll want to do it herself. She'll say you've let yourself go." },
          { n: "She put it in her pocket. It stayed there every day after that, moved from pocket to pocket." } // Dec 13 2026 (review) (rank 2 B can play into November)
        ], [
          // ── C: Miseon back, the seam ──
          { flag: 'eqx-ps-r2-seam' }, // Dec 13 2026 (Kat's answers) (records which rank-2 version played)
          { n: "Her mother wanted to go to the baths." },
          { n: "Her father told Solar that, at the dorm, on the stairs, in the voice of a man reporting something he'd tried to stop and couldn't. Tuesdays and Fridays. She'd always gone. She was going." },
          { n: "So they went, the three of them, along the hill and not the river, in the cold, and at the blue curtains her father stood back and let them go in, and stood there a moment longer than he needed to with his hands at his sides, watching the curtain fall shut behind his wife.", sfx: 'steps-concrete' },
          { place: 'Iwatodai Strip · Bathhouse · Women\'s Side', time: 'Evening', bg: 'eqx-sento-women', music: 'tender' },
          // BG: eqx-sento-women — the women's side of an old neighborhood bathhouse in Japan, tiled walls with a faded mural of a mountain and the sea, low stools and taps along one wall, a big steaming pool, a few old women in the water, steam softening everything.
          { n: "She undressed with her back to the lockers. Flat against them, almost. For the first time in Solar's life, her mother took her clothes off as if somebody were going to see, slowly, folding each thing into the basket, and then stood with the small towel held behind her, in both hands, against her own spine, and walked to the stools backward along the wall.", sfx: 'cloth' },
          { n: "The old women in the pool looked away. All of them, at once, the way people do who've lived long enough to know when to." },
          { n: "She sat. She washed. Then she turned her stool to face Solar's back and put the green mitt on her hand, over the ring, and said *turn*, and Solar turned, and her mother scrubbed her back, hard, harder than ever, as if she could put everything she had into the one thing she still knew exactly how to do." },
          { n: "When she'd finished she held the mitt out. Then she didn't let go of it." },
          { s: 'miyeon-strangers', f: 'neutral', t: "...Not tonight." },
          { n: "Solar waited. Her mother sat on the stool with the mitt in her hand and her back to the wall, and the steam went up between them, and the painted mountain stood over them both with its snow peeling at the corner." },
          { s: 'miyeon-strangers', f: 'neutral', t: "...Do it. {.Gently..}" },
          { n: "She turned round." },
          { n: "The seam ran from the nape to the small of her back. Straight down the spine, along the bone, where you'd check a hem for the place it was coming loose. It had come loose. It had been opened, and closed again with split stalk, and the stalk was out now, the ward had taken it out, and what was left was a long raised line, red, lumpy, puckered where the stitches had been, healed wrong and still healing, like the seam down the back of a dress sewn by somebody in a hurry, in the dark." }, // Dec 13 2026 (review) (on this path the September scrub never happened)
          { n: "The mole was still there, under the left shoulder blade. A centimeter from the line." },
          { choose: [
            { t: "(Wash round it. Not over it. Slowly.)", notes: 3, flag: 'eqx-ps-seam', then: [
              { n: "She took the mitt off. She used her hand, and the soap, and warm water from the tap in the little plastic bowl, and she washed her mother's back the way you'd wash something you'd been lent and would have to give back. Round the line. Never over it. Shoulder to hip on the left, and then the right. Her mother sat completely still with her hands on her knees, and her breath went in and out, short at first, then longer." },
              { n: "At the end, without deciding to, Solar put her palm flat on the mole, under the shoulder blade, where her cheek had lain when she was carried. Her mother's breath stopped. Then it went out of her in one long sound, low, the sound of somebody set down after being carried a very long way." }
            ] },
            { t: "(Put the mitt down. Just put your hand on her shoulder, from the front.)", notes: 2, then: [
              { n: "She put the mitt down on the tiles. She came round the stool, slowly, into her mother's eyeline, the way they'd all learned, and crouched, and put her hand on her mother's shoulder from the front, and left it there.", sfx: 'set-down' },
              { n: "Her mother looked at her. Then down at the hand. Then she put her own hand over it, the ring cold, and they stayed like that, on a stool and the wet tiles, in the steam, until the old women got out of the pool." }
            ] }
          ] },
          { n: "In the hot pool afterward her mother sat with her back a hand's width off the tiles, not touching, up to her chin, her hair pinned high, seven and the long one. Her face went pink. All of it." },
          { s: 'miyeon-strangers', f: 'neutral', t: "...Don't tell your father." },
          { s: 'solar', f: 'neutral', t: "Tell him what?" },
          { s: 'miyeon-strangers', f: 'neutral', t: "That I asked you. He'd sit on the stairs with it." }
        ])
      ] },

      // ───────────────────────── Rank 3 ─────────────────────────
      { after: '10/12', title: '3: two eyes', place: 'Iwatodai Strip · Bathhouse', time: 'Evening', music: 'night', scene: [
        { bg: 'iwatodai-strip-rain' },
        { n: "It had rained since lunch. Not hard, not a storm, the long gray patient rain of October that didn't fall so much as hang in the air and wait for you to walk into it, and the Strip under it was all reflections, the pachinko lights lying in the puddles in long red smears and the takoyaki stand shut with a tarp over it and a cat under the tarp." },
        { n: "The bench outside the bathhouse was empty and soaked. Nobody had sat on it all day. Somebody had put a folded newspaper down on the left end of it, the end by the tree, and the rain had turned the newspaper to gray pulp, and nobody had taken it away." },
        { ifFlag: 'eqx-bd-miseon-leaned', then: [ // Nov 28 2026 (sweep 2): remembered
          { n: "Since the river steps on her mother's birthday, Solar had started sitting on her father's left without deciding to, close enough to lean, and he'd started leaving the room for it before she got there, an inch, without looking." }
        ] },
        { ifFlag: 'eqx-bd-miseon-garlic', then: [ // Nov 28 2026 (sweep 2): remembered
          { n: "There was a bulb of garlic in the pocket of her father's coat. Solar had felt it through the wool on the river steps a week after her mother's birthday and asked, and he'd said *hers*, and nothing else, and as far as she knew it was still there." }
        ] },
        three([
          { n: "She knew who'd put it there. He'd put it there every Tuesday and Friday since the bridge, Haechan said. Before he went in. On her end. So it would be dry." }
        ], [
          { n: "She knew who'd put it there. He'd put it there every Tuesday and Friday since the bridge, Haechan said. Before he went in. On her end. So it would be dry." }
        ], [
          { n: "She knew who'd put it there. He'd put it there every Tuesday and Friday since the bridge, Haechan said, and kept putting it there after his wife came home and couldn't sit with her back to anything; on her end, so it would be dry, in case she came." } // Dec 13 2026 (review) (rank 3 C can play while she's in the ward)
        ]),
        { place: 'Iwatodai Strip · Bathhouse · Front Room', time: 'Evening', bg: 'eqx-sento-front', music: 'night' },
        // BG: eqx-sento-front — the front room of an old Japanese bathhouse at night, a raised wooden counter by the door, a massage chair, a small television, a low table with a go board on it, two men on cushions playing, rain on the window.
        { n: "The front room of the bathhouse was where the men sat after, the ones who didn't want to go home yet. A raised wooden counter by the door where the owner took your coins. A massage chair that had been broken since the Showa era, by the look of it, with a sign on it in marker saying so. A television in a corner on a high shelf with the sound off and a baseball game going on in silence. A fridge with a glass door full of coffee milk. And a low table by the window with a go board on it, the old thick kind on legs, and two men on cushions either side of it." },
        { n: "One of them was Mr. Goto. Eighty-one, Solar knew now, because her father had told her, which was itself a thing. Bald, brown, small, in a padded jacket over his yukata, with enormous ears and enormous hands and a way of putting a stone down on the board that was like a man knocking on a door he expected to be opened." },
        { n: "The other was her father. In his shirtsleeves, his hair still wet, his reading glasses on their cord, his elbows on his knees, looking at the board the way he looked at everything, as if it might at any moment try something." },
        { n: "Neither of them looked up when she came in. Mr. Goto held up one hand, palm out, without taking his eyes off the stones: *wait*. She waited. She stood by the counter with her wet umbrella dripping on the boards and watched her father lose.", sfx: 'drip' },
        { n: "He lost slowly. Beautifully, almost. He let the old man take one corner, and then the other, and then cut off a group of his in the middle that Solar could see, even from the door, even knowing almost nothing, he could have saved two moves ago. When it was done Mr. Goto counted it out, fast, sweeping the stones into the bowls with the side of his hand, and laughed, a short dry bark, and said something in Japanese, slapping his knee." },
        { s: 'goto', f: 'neutral', t: "{^Again!^} Again you lose. You play like a man with a boat to catch, Lee-san. Every week. Where is this boat." },
        { n: "Her father bowed his head over the board, the way you bow to a man who's beaten you fairly, and said, in very careful Japanese, the words Haechan had taught him in the konbini in August, Solar would have bet her life on it:" },
        { s: 'taesang-strangers', f: 'neutral', t: "...Next time, sensei." },
        { s: 'goto', f: 'neutral', t: "Next time, next time. Ha. This one. Your daughter? Sit, sit. Sit, girl. Your father's a terrible player. You can't be worse." },
        three([
          // ── Before the bridge can't happen here (window opens 9/24); A reads as B. ──
          { n: "He got up, the old man, with a hand on the table and a hand on his own knee and a long sigh of joints, and went off through the curtain behind the counter to see to the boiler, saying over his shoulder that the fire wouldn't stoke itself, that nothing in this world stoked itself, and that he'd be back, and not to cheat." }
        ], [
          { n: "He got up, the old man, with a hand on the table and a hand on his knee and a long sigh of joints, and then stopped, halfway up, and leaned down to her father, and said something low, pleased, the way you'd tell a friend a bit of good news." },
          { s: 'goto', f: 'neutral', t: "I'm going to supper on Thursday. At the house by the river. The landlady asked me. She said a man my age shouldn't eat alone, every night, with the radio. She's right. Isn't she right. My wife would say she's right." },
          { s: 'goto', f: 'neutral', t: "She said I could stay as long as I like. Isn't that kind." },
          { ifEvent: 'eqx-1023', then: [
            { n: "Her father looked up at him. For a long moment. And Solar watched him do a thing she'd never seen him do in any room in either life: he put his hand out, across the board, and took hold of the old man's sleeve." },
            { s: 'taesang-strangers', f: 'neutral', t: "...No." },
            { s: 'goto', f: 'neutral', t: "Eh?" },
            { s: 'taesang-strangers', f: 'neutral', t: "Don't go. Thursday. Come here. We play. I lose." },
            { n: "It was the most Japanese he'd ever put together in a row. The old man looked down at the hand on his sleeve, puzzled, then laughed, the dry bark, and patted it." },
            { s: 'goto', f: 'neutral', t: "Ha. All right, all right. You want to lose on a Thursday too. Greedy. Thursday, then. I'll tell her another time." },
            { n: "*Another time.* He went off through the curtain to the boiler. Her father sat with his hand still out where the sleeve had been, and then took it back, and put it on his knee, and looked at it." }
          ], else: [
            { n: "Her father looked up at him. He didn't say anything. He nodded, once, the polite nod, and the old man beamed and went off through the curtain behind the counter to see to the boiler, saying over his shoulder that the fire wouldn't stoke itself; and her father sat looking at the curtain after he'd gone, with his face doing nothing, for a long time." },
            { s: 'taesang-strangers', f: 'neutral', t: "...She asks everybody. That woman. To stay." },
            { s: 'taesang-strangers', f: 'neutral', t: "She asked me. Every night. *Stay, Lee-san, stay a while, you shouldn't sit on those stairs alone.* I said yes. Every night. Where else would I go." }
          ] }
        ], [
          { n: "He got up, the old man, with a hand on the table and a hand on his own knee and a long sigh of joints, and went off through the curtain behind the counter to see to the boiler, saying over his shoulder that the fire wouldn't stoke itself; and her father watched the curtain fall behind him the way he watched every door now, until it was still.", sfx: 'cloth' }
        ]),
        { n: "Solar sat down on the old man's cushion. It was warm. Her father swept the last stones into the bowls with the side of his hand, black and white, and pushed the black bowl across the board to her." },
        { s: 'taesang-strangers', f: 'neutral', t: "You take black. So you'll have the advantage." },
        { s: 'solar', f: 'neutral', t: "I've never once been able to use it." },
        { s: 'taesang-strangers', f: 'neutral', t: "I know. I keep giving it to you anyway." },
        { n: "The notebook was on the table by the board. The go club's notebook, a fat old exercise book with a cardboard cover gone soft at the corners, where the men wrote their games, the date and the two names and who won, column after column of it in different hands going back further than Solar could see. The last fifty lines or so were all the same two names. *Goto. Lee.* And who won, which was Goto, every time." },
        { n: "And beside every one of the recent ones, in the margin, in small square blue figures, in a ballpoint pen she'd have known anywhere, a number." },
        { n: "*3. 6. 10. 13. 17.* Going up. One a game. Tuesdays and Fridays." },
        { n: "She knew what it was before she counted back. Days. Days since the bridge. Since the twenty-third. He'd been writing it down beside every game he lost, the way at home he wrote the date under every game he won against her, in the margin of the crossword. Counting." },
        { n: "He saw her see it. He didn't close the book. He uncapped the blue pen and wrote today's under the last one, without hurrying." },
        three([ { n: "*19.*" } ], [ { ifEvent: 'eqx-1023', then: [ // Dec 13 2026 (Kat's answers) (*19.* is the count for 10/12 only; a later play writes a higher one)
          { n: "The numbers went up to thirty and stopped. After thirty there was nothing in the margin for a while, and then, beside every game since, the same short line in the same blue, very small: a single stroke, flat, the way you'd rule off a column you weren't going to add up again." }
        ], else: [ { ifBefore: '10/13', then: [ { n: "*19.*" } ], else: [ { n: "The next one. Higher." } ] } ] } ], [
          { n: "The numbers went up to sixty and stopped. After sixty there was nothing in the margin at all for a week, and then, beside the last three games, in the small square blue, a single character, the same each time, the one for *home*, as in *she's home*." }
        ]),
        { n: "He capped the pen. He put a stone down. White. In the corner. The opening move he'd made against her at a desk under a lamp since she was six and her feet didn't reach the floor.", sfx: 'click' },
        { s: 'taesang-strangers', f: 'neutral', t: "Play." },
        { place: 'Iwatodai Strip · Bathhouse · Front Room', time: 'Evening', bg: 'bathhouse-night', soft: true },
        { n: "They played. The rain came down the window beside the board in long crooked lines. The baseball went on in silence on its shelf; somebody hit a home run and nobody in the front room knew. The fridge hummed. Behind the curtain, somewhere deep in the building, the old man was banging at the boiler with something iron, and the pipes knocked back." },
        three([
          { n: "Partway through, her father reached into his breast pocket and took out a handkerchief, folded, and put it on the edge of the table by her bowl of stones, and unfolded it." }
        ], [ { ifEvent: 'eqx-1023', then: [
          { n: "He didn't eat at the boarding house now. None of the fathers did; Mitsuru had moved them up the hill, and Mrs. Oka had stood at the gate as they went and knocked twice on the gatepost, softly, as if it were a door. Partway through the game Solar noticed that her father had brought nothing to eat at all, and that his hands on the stones were thinner than they'd been in August, and that every time a gust threw rain against the window he looked at it, and then at the door." },
          { ifFlag: 'dead.shinjiro', then: [
            { s: 'taesang-strangers', f: 'neutral', t: "...The boy in the coat. He took the tin away. In August. At breakfast. I saw him." },
            { s: 'taesang-strangers', f: 'neutral', t: "I never thanked him. I thought there'd be a time." },
            { n: "He put a stone down. He didn't say anything else. He didn't need to. On the steps going down the Well, in the red, Solar had watched him stand over a boy in a coat with his hands open at his sides and nothing in them to do.", sfx: 'click' }
          ] }
        ], else: [
          { n: "Partway through, her father reached into his breast pocket and took out a handkerchief, folded, and put it on the edge of the table by her bowl of stones, and unfolded it." }
        ] } ], [
          { n: "Partway through, he talked about the field. He didn't call it that. He didn't call it anything. He said only that his wife couldn't remember telling her the story. The one with the rope." },
          { s: 'taesang-strangers', f: 'neutral', t: "She doesn't remember it. Any of it. Not one night. She asked me, yesterday, did I ever tell you a story at bedtime. She thought it was me." },
          { s: 'taesang-strangers', f: 'neutral', t: "I remember it. I was on the stairs. Every night. The door open a hand's width. *And then heaven let down a rope. And that's enough for tonight.* I could do it in her voice." },
          { s: 'taesang-strangers', f: 'neutral', t: "...I'm not going to. It's hers. When she wants it back I'll give it her." }
        ]),
        three([
          { n: "Two rice cakes. Round, pale, dusted white, the soft kind, a little flattened from his pocket. Mrs. Oka's." },
          { s: 'taesang-strangers', f: 'neutral', t: "The landlady sent them. For you. She said you're not eating. She said, *give these to the girl, she likes them, she won't say so*." },
          { s: 'taesang-strangers', f: 'neutral', t: "...She's right. You're too thin. Your mother would say." },
          { n: "He didn't take one. Solar saw the flour on the handkerchief, fine, white, in the creases; and on his fingers, where he'd unfolded it; and she saw, under the fine white, that his hands were thinner than they'd been in August, and understood that he'd been eating these and nothing else since the twenty-fourth, because they were what was put in front of him, by a kind woman, every morning, and his wife wasn't there to put anything else." },
          { n: "The smell came up off them. Sweet. Sweet at the back. Her mouth filled with water and her stomach turned over once, slowly, like something rolling over in its sleep." },
          { choose: [
            { t: "(Eat one. Let him see you eat.)", notes: 2, flag: 'eqx-ps-ate-cake', then: [
              { n: "She ate one. For him. Because his eyes were on her the way her mother's were, at every table, waiting to see her finish; because he had nothing else in his hands to give her. It was the best thing she'd ever eaten. It tasted like being forgiven for something." },
              { n: "He watched her swallow. Something in his shoulders let go a centimeter." },
              { s: 'taesang-strangers', f: 'neutral', t: "...Good." },
              { n: "He ate the other. In two bites, with his eyes shut, like medicine, like Mr. Kim. Solar watched it go and felt her whole skin go tight and couldn't have said why." }
            ] },
            { t: "(Wrap them back up. Say later, you've just eaten.)", notes: 1, then: [
              { n: "She folded the handkerchief back over them, corner by corner, and said *later, Appa, I just ate*, and put it in her own pocket. He looked at the pocket. He didn't say anything. He'd never once asked her whether she'd eaten something she said she had." },
              { n: "She threw them in the river on the walk home. They didn't float. They went down as if something had been waiting underneath." }
            ] },
            { t: "(Take both. And his breakfast ones tomorrow. Tell him you'll eat them all.)", notes: 3, flag: 'eqx-ps-river-cakes', then: [
              { n: "She took both. She folded the handkerchief round them and put it in her pocket, and then held out her hand, flat, on the board, palm up." },
              { s: 'solar', f: 'serious', t: "And tomorrow's. Whatever she gives you in the morning. Bring them to me. {|}I'll eat them." },
              { n: "It wasn't asking. She was careful. She said it the way you'd say you were taking the bins out. He looked at her hand on the board for a long time." },
              { s: 'taesang-strangers', f: 'neutral', t: "...You'll eat them all." },
              { s: 'solar', f: 'happy', t: "All of them. I'm too thin. You said." },
              { n: "He knew she was lying. She watched him know it. He let it be, the way he'd let every lie she'd ever told him at the bottom of the stairs be, and nodded once, and the next morning there were four rice cakes in a handkerchief in her shoe locker at school, and the morning after, three, and she fed every one of them to the river, and he got thinner anyway, and ate Shinjiro's stew when she brought it, and didn't ask." }
            ] }
          ] }
        ], [ { ifEvent: 'eqx-1023', then: [], else: [
          { n: "Two rice cakes. Round, pale, dusted white, the soft kind, a little flattened from his pocket. Mrs. Oka's." },
          { s: 'taesang-strangers', f: 'neutral', t: "The landlady sent them. For you. She said you're not eating. She said, *give these to the girl, she likes them, she won't say so*." },
          { s: 'taesang-strangers', f: 'neutral', t: "...She's right. You're too thin. Your mother would say." },
          { n: "He didn't take one. Solar saw the flour on the handkerchief, fine, white, in the creases; and on his fingers, where he'd unfolded it; and she saw, under the fine white, that his hands were thinner than they'd been in August, and understood that he'd been eating these and nothing else since the twenty-fourth, because they were what was put in front of him, by a kind woman, every morning, and his wife wasn't there to put anything else." },
          { n: "The smell came up off them. Sweet. Sweet at the back. Her mouth filled with water and her stomach turned over once, slowly, like something rolling over in its sleep." },
          { choose: [
            { t: "(Eat one. Let him see you eat.)", notes: 2, flag: 'eqx-ps-ate-cake', then: [
              { n: "She ate one. For him. Because his eyes were on her the way her mother's were, at every table, waiting to see her finish; because he had nothing else in his hands to give her. It was the best thing she'd ever eaten. It tasted like being forgiven for something." },
              { n: "He watched her swallow. Something in his shoulders let go a centimeter." },
              { s: 'taesang-strangers', f: 'neutral', t: "...Good." },
              { n: "He ate the other. In two bites, with his eyes shut, like medicine, like Mr. Kim. Solar watched it go and felt her whole skin go tight and couldn't have said why." }
            ] },
            { t: "(Wrap them back up. Say later, you've just eaten.)", notes: 1, then: [
              { n: "She folded the handkerchief back over them, corner by corner, and said *later, Appa, I just ate*, and put it in her own pocket. He looked at the pocket. He didn't say anything. He'd never once asked her whether she'd eaten something she said she had." },
              { n: "She threw them in the river on the walk home. They didn't float. They went down as if something had been waiting underneath." }
            ] },
            { t: "(Take both. And his breakfast ones tomorrow. Tell him you'll eat them all.)", notes: 3, flag: 'eqx-ps-river-cakes', then: [
              { n: "She took both. She folded the handkerchief round them and put it in her pocket, and then held out her hand, flat, on the board, palm up." },
              { s: 'solar', f: 'serious', t: "And tomorrow's. Whatever she gives you in the morning. Bring them to me. I'll eat them." },
              { n: "It wasn't asking. She was careful. She said it the way you'd say you were taking the bins out. He looked at her hand on the board for a long time." },
              { s: 'taesang-strangers', f: 'neutral', t: "...You'll eat them all." },
              { s: 'solar', f: 'happy', t: "All of them. I'm too thin. You said." },
              { n: "He knew she was lying. She watched him know it. He let it be, the way he'd let every lie she'd ever told him at the bottom of the stairs be, and nodded once, and the next morning there were four rice cakes in a handkerchief in her shoe locker at school, and the morning after, three, and she fed every one of them to the river, and he got thinner anyway, and ate Shinjiro's stew when she brought it, and didn't ask." }
            ] }
          ] }
        ] } ], []),

        { place: 'Iwatodai Strip · Bathhouse · Front Room', time: 'Evening', bg: 'bathhouse-night', soft: true },
        { n: "She was losing. Of course she was losing. Her stones were all over the board in little anxious clumps, the way they always were, and his were long calm walls going round them, and in the middle there was a group of hers, a big one, twenty stones, that he'd been circling for ten moves without closing, the way a man walks round a house at night checking the windows." },
        { n: "He stopped. He took his glasses off and held them and looked at the board without them, which he did when he was going to say something, and which she'd seen him do at a desk under a lamp perhaps five times in her life." },
        { s: 'taesang-strangers', f: 'neutral', t: "That one's dead." },
        { s: 'solar', f: 'serious', t: "It's not dead. It's got a hole in it. Look. There. I've got that space. You can't go there." },
        { s: 'taesang-strangers', f: 'neutral', t: "One. It's got one." },
        { n: "He put a stone down, white, on the outside of it, quietly, closing a gap she hadn't seen. Then he reached over with one finger and touched the empty point in the middle of her group, the hole, her space, the one place inside it he couldn't play.", sfx: 'click' },
        { s: 'taesang-strangers', f: 'neutral', t: "One eye. A group with one eye, I can fill all round it. All round. Every side. Take my time. And at the end I put a stone in the eye, and the whole thing's mine, and it comes off the board." },
        { s: 'taesang-strangers', f: 'neutral', t: "A group needs two. Two places nobody else can go. Then nobody can take it. Not me. Not anybody. You could play against it for a hundred years." },
        { n: "He sat back. He put his glasses on." },
        { s: 'taesang-strangers', f: 'neutral', t: "Every Lee boy learns that before he's ten. I never taught you. Your mother would have said I was making you into a gangster. She'd have been right." },
        { n: "He almost never said that word. Not about himself. Not about the house. It went past in the front room of a bathhouse in Japan with the baseball on in silence and he didn't look at it as it went, and Solar didn't either; she looked at the board." },
        { n: "At her group. Twenty stones and one eye, and his white wall round it." },
        { s: 'taesang-strangers', f: 'neutral', t: "Make two. If you can. There's a way. There's one move. Count first." },
        { n: "She counted. She'd counted at a desk since she was six and never trusted the count. She counted now, with the rain on the window and his eyes on her and not on the board, which was where he kept them when he wanted her to think he wasn't looking; and she found it, or thought she did, a point at the edge, on the second line, where if she played, the hole split in two." },
        { cg: 'eqx-two-eyes' },
        { n: "She put the stone down. Black. It clicked on the old wood.", sfx: 'click' },
        { n: "Her father looked at it for a long time." },
        { s: 'taesang-strangers', f: 'neutral', t: "...There. {.That one lives..}" },
        { s: 'taesang-strangers', f: 'neutral', t: "Two eyes. {.Nobody can take it now..}" },
        { n: "He said it to the board. And then, very low, so low she nearly didn't hear it over the rain, to the board still, the most he'd said about anything since the bridge:" },
        { s: 'taesang-strangers', f: 'neutral', t: "You've got three. That's what they tell me. Three houses. Three of us at a table, every one sure what you eat." },
        { s: 'taesang-strangers', f: 'neutral', t: "...Greedy." },
        // CG: eqx-two-eyes — a thick old go board on legs by a rain-streaked window in a bathhouse's front room at night, a big group of black stones with two small empty spaces inside it surrounded by a wall of white, a gray-templed man's finger resting at the board's edge and a girl's hand just lifting from the last black stone.
        { cg: null },
        { ifChoice: { [ASK]: 'yes' }, then: [
          r1v([ // Dec 13 2026 (Kat's answers) (says where, by the rank 1 that played)
            { s: 'taesang-strangers', f: 'neutral', t: "You said you'd come home. On the river." }
          ], [
            { s: 'taesang-strangers', f: 'neutral', t: "You said you'd come home. On the bench, with her end of it empty." }
          ], [
            { s: 'taesang-strangers', f: 'neutral', t: "You said you'd come home. At the gate." }
          ], [
            { s: 'taesang-strangers', f: 'neutral', t: "You said you'd come home. When we go." }
          ]),
          { s: 'taesang-strangers', f: 'neutral', t: "I hold on to that. In the night. It's the one thing I've got that's finished." },
          { n: "He said it the way a man says he has one stone left in the bowl. Solar looked at her group with its two eyes and felt the place under her ribs where she'd given him that, and it was warm, and it was a hole, and she didn't know which; and she didn't say anything, because there was nothing she could say that wouldn't take it off him." }
        ], else: [ { ifChoice: { [ASK]: 'no' }, then: [
          r1v([ // Dec 13 2026 (Kat's answers) (says where, by the rank 1 that played)
            { s: 'taesang-strangers', f: 'neutral', t: "You told me not to ask you. On the river. I haven't." }
          ], [
            { s: 'taesang-strangers', f: 'neutral', t: "You told me not to ask you. On the bench. I haven't." }
          ], [
            { s: 'taesang-strangers', f: 'neutral', t: "You told us not to ask you. At the gate. I haven't." }
          ], [
            { s: 'taesang-strangers', f: 'neutral', t: "You told me not to ask you. I haven't." }
          ]),
          { s: 'taesang-strangers', f: 'neutral', t: "...I've wanted to. Every day. That's new. I don't like it. It's like having a stone in your shoe you can't stop and take out." }
        ], else: [
          r1v([ // Dec 13 2026 (Kat's answers) (says where, by the rank 1 that played)
            { s: 'taesang-strangers', f: 'neutral', t: "You said it was yours. On the river. Going home. That you'd decide." }
          ], [
            { s: 'taesang-strangers', f: 'neutral', t: "You said it was yours. On the bench. Going home. That you'd decide." }
          ], [
            { s: 'taesang-strangers', f: 'neutral', t: "You said it was yours. At the gate. Going home. That you'd decide." }
          ], [
            { s: 'taesang-strangers', f: 'neutral', t: "You said it was yours. Going home. That you'd decide." }
          ]),
          { ifFlag: 'eqx-ps-r2-scrub', then: [ // Dec 13 2026 (Kat's answers) (she told him so only in rank 2's first version)
            { s: 'taesang-strangers', f: 'neutral', t: "I've been sitting with it. On the stairs. I hate it. Your mother told me you were right. I hate that more." }
          ], else: [
            { s: 'taesang-strangers', f: 'neutral', t: "I've been sitting with it. On the stairs. I hate it. Your mother would tell me you were right. I hate that more." }
          ] },
          { s: 'taesang-strangers', f: 'neutral', t: "...It's still yours. I haven't taken it back. I'm only telling you I hate it." }
        ] } ] },
        three([], [ { ifEvent: 'eqx-1023', then: [], else: [
          { n: "He put his hands on his knees. He looked at the window, at the rain, at the lit sign of the pachinko parlor across the Strip running red down the glass." },
          { s: 'taesang-strangers', f: 'neutral', t: "...The well. In the landlady's garden. And the other one. At your school. Where you go at night." },
          { s: 'taesang-strangers', f: 'neutral', t: "How deep does it go." },
          { n: "He asked it the way he asked nothing. Flat. As if it were a question about a tide table. She understood, with her whole body, before her mind caught up, that he wasn't asking about depth." },
          { choose: [
            { t: "It doesn't have a bottom, Appa. Not that we've found.", notes: 2, flag: 'eqx-ps-told-deep', then: [
              { n: "He nodded. Slowly. As if a figure had come out wrong, and it was the figure he'd expected." },
              { s: 'taesang-strangers', f: 'neutral', t: "Good. Then she's somewhere in it." },
              { n: "*Good.* She didn't understand it until much later, on a step in the red with his hand on a rope. Then she did." }
            ] },
            { t: "Not far. We'll find her. You don't have to think about it.", notes: 1, flag: 'eqx-ps-lied-deep', then: [
              { n: "He looked at her over his glasses for a long moment, the way he'd looked at her on the stairs at home at two in the morning, every time, when she told him she'd been at Yunjin's." },
              { s: 'taesang-strangers', f: 'neutral', t: "...Mm." },
              { n: "He let it be. He always let it be. She'd never once in her life hated it before." }
            ] },
            { t: "(Don't answer. Put another stone down.)", notes: 2, then: [
              { n: "She put a stone down. Anywhere. A wasted move, in a corner that didn't matter. He looked at it, and at her, and understood it exactly.", sfx: 'click' },
              { s: 'taesang-strangers', f: 'neutral', t: "...Frightened people pay attention." },
              { s: 'taesang-strangers', f: 'neutral', t: "Pay attention, then. Down there. For me." }
            ] }
          ] }
        ] } ], []),
        { place: 'Iwatodai Strip · Bench', time: 'Evening', bg: 'iwatodai-strip-rain', music: 'night' },
        { n: "Mr. Goto came back through the curtain with soot on his face and looked at the board and at the two eyes in the middle of it and barked his laugh and slapped her father's shoulder." },
        { s: 'goto', f: 'neutral', t: "{^Ha!^} She's better than you. She's better than you already, Lee-san. Write it in the book. Write it in. Your daughter." },
        { n: "Her father wrote it in. The date, and *Lee*, and *Lee*, and who won, which was a line he left blank, and in the margin, small, square, blue, nothing at all.", sfx: 'scratch' },
        { n: "Haechan was on the bench outside when they came out, under a konbini umbrella, sitting on the wet end, the right end, not the newspaper end. He'd been there an hour, apparently. Twos." },
        { s: 'haechan', f: 'neutral', t: "Abeonim. Agasshi. It's ten to. The hour's coming." },
        { n: "Her father put his hand on Haechan's head on the way past, heavy, wet, the way he'd done on the seventh stair. Haechan didn't move under it. Then the three of them walked up the Strip under two umbrellas, her father in the middle, saying nothing, very loudly, and the rain came down on everything they'd ever left at home and everything they hadn't." },
        three([], [ { ifEvent: 'eqx-1023', then: [
          { n: "At the dorm gate he stopped and looked down the hill, toward the river, toward the bend, where the boarding house kitchen window was lit, yellow, in the rain, the only lit window on the street." },
          { n: "He looked at it for a long time. He knew, now, what stood at that sink some nights. He'd seen a face on the steps. He didn't go down the hill. He stood at the gate with his hand on it." },
          { s: 'taesang-strangers', f: 'neutral', t: "...Two eyes. She's one. You're the other." },
          { s: 'taesang-strangers', f: 'neutral', t: "Go in, Sol-ah." }
        ], else: [
          { n: "At the corner of the river street he stopped and looked down it, toward the bend, where the boarding house kitchen window was lit, yellow, in the rain, and somebody was moving at the sink, back and forth." },
          { s: 'taesang-strangers', f: 'neutral', t: "...The landlady. Keeping it warm." },
          { n: "Solar didn't look at the window. She looked at his face. She held her own perfectly still, the way you hold it when there's something at a window you're not going to look at, and Haechan, on her other side under his umbrella, put his shoulder against hers, hard, and kept it there." }, // Dec 13 2026 (Kat's answers) (the stairs night is 10/12 late, after a 10/12 rank 3)
          { s: 'taesang-strangers', f: 'neutral', t: "Go home, both of you. I'll go and sit." },
          { n: "He went down the river street toward the lit window with his umbrella and his hands at his sides. They stood on the corner in the rain and watched him reach the gate, and go in, and they didn't move, either of them, until the hour came down red over everything and took the window with it.", sfx: 'steps-concrete' }
        ] } ], [
          { n: "At the dorm her mother was at the top of the stairs. Sitting on the landing, against the wall, so nothing could be behind her, in her house cardigan, with the light on. Waiting, and not saying she was waiting." },
          { n: "Her father looked up at her from the bottom. She looked down at him. Neither of them said anything at all." },
          { n: "Then he sat down on the bottom stair, and Solar went up past him, and past her mother, and at the top she looked back, and they were both still there, one at the top and one at the bottom, the way they'd been in every house, for thirty years, and the light was on." }
        ])
      ] },

      // ───────────────────────── Rank 4 ─────────────────────────
      // Miseon leads, even while she's gone: the kimjang she paid for in September. After eqx-1023 always (the window opens
      // 10/24), so: B (taken; the fathers live in the dorm from 10/26), C in the Tatsumi ward (before 12/1), C in the dorm.
      { after: '10/27', title: '4: between every leaf', place: 'Iwatodai Strip · Bathhouse', time: 'Evening', music: 'tender', scene: [
        { bg: 'iwatodai-strip-night' },
        late([
          // ── B: Taejoon alone, the box ──
          { n: "The wind had turned round that week and come down off the hills behind the town instead of up off the bay, and it came down the Strip now at the end of the afternoon with nothing warm left in it at all, knocking the takoyaki man's paper lantern against its pole, pushing a drift of dry leaves along the gutter in a long hissing line, getting in under Solar's blazer at the back of her neck where the collar stood off, the way it would get in, she knew, every evening from now until March." },
          { n: "Her father was on the bench outside the bathhouse. The right end. On the left end, by the tree, there was a folded newspaper, dry today, held down against the wind with a stone." },
          { n: "His hair was dry. That was the first thing. It was ten past six and he hadn't been in. He was sitting in his coat with his hands on his knees and his reading glasses on their cord against his chest, looking at nothing, and between his feet on the paving there was a cardboard box." },
          ...BOX,
          { s: 'solar', f: 'surprised', t: "...Appa. Where did this come from." },
          { s: 'taesang-strangers', f: 'neutral', t: "The woman from the shop. The one your mother found. Across the water." },
          { s: 'taesang-strangers', f: 'neutral', t: "She brings meat to the restaurant at the end of the Strip on Fridays. With a cart. She came into the front room and asked the old man for *Lee-san, the Korean, the tall one, the one with the wife with the hair*. Goto pointed at me." },
          { s: 'taesang-strangers', f: 'neutral', t: "She said my wife paid. In September. For the first week of November. She said she'd come back for it with her daughter. Kimjang." },
          { n: "He said the word the way you'd say the name of a town you'd once lived in. Solar sat down on the bench between him and the newspaper. The wind came down the Strip and went past them and on toward the station, and the curtain over the men's door blew in and out behind them like something breathing.", sfx: 'soft' },
          { s: 'taesang-strangers', f: 'neutral', t: "I told her my wife was away. She said, then you'll make it. I said I don't know how. She looked at me the way your mother looks at the boarding house kimchi." },
          { s: 'taesang-strangers', f: 'neutral', t: "She left it anyway. She said it's paid for. She said a thing that's paid for has to go somewhere." },
          ...BOTH
        ], [
          // ── C, the ward: Miseon back, in a bed in Tatsumi ──
          { n: "It was cold on the Strip, properly cold now, the kind that got in under Solar's blazer at the back of her neck where the collar stood off and stayed there, and the wind coming down off the hills had nothing in it but the smell of the bathhouse chimney and somebody's charcoal, and the bench under the bare tree was hard as a step." },
          { n: "Her father was on it. The right end. On the left end, by the tree, the folded newspaper, held down with a stone. He still put it there. His wife was in a bed in the Kirijo ward in Tatsumi with her stitches out and her face to the wall, and he still put it there, every Tuesday and Friday, on her end, so it would be dry." },
          { n: "His hair was dry too. He hadn't been in. He'd been on the ward since nine in the morning, Jaehyun said, in the corridor with the other two, and come straight here on the train, and sat down, and between his feet on the paving there was a cardboard box." },
          ...BOX,
          { s: 'solar', f: 'surprised', t: "...Appa. Where did this come from." },
          { s: 'taesang-strangers', f: 'neutral', t: "The woman from the shop. Your mother's woman. Across the water. She brings meat to the restaurant at the end, Fridays. She came into the front room and asked Goto for the tall Korean with the wife with the hair." },
          { s: 'taesang-strangers', f: 'neutral', t: "Your mother paid her. In September. For the first week of November. With her daughter, she said. Kimjang. The woman kept it in her cold room a month waiting. She said she nearly gave up on us." },
          { s: 'taesang-strangers', f: 'neutral', t: "I told her my wife's in a bed. She can't stand at a sink. They say two weeks. The woman said, then you'll make it, and have it ready when she's up. She said that's what you do." },
          { s: 'taesang-strangers', f: 'neutral', t: "...She said a thing that's paid for has to go somewhere." },
          ...BOTH
        ], [
          // ── C, the dorm: Miseon leads ──
          { n: "It was cold on the Strip, properly cold, the hard white cold of December that came up through the paving into the soles of your shoes, and the steam off the bathhouse chimney went straight up and stopped, and the bench under the bare tree had frost in the grain of the wood where the evening had already started on it." },
          { n: "Her mother was on it. Very straight, a hand's width off the back, the way she sat everywhere now. Her scarf wound up to her jaw. Mitsuru's wool gloves on her lap, which she still carried and still couldn't put on, her bare hands folded on top of them, red with cold." },
          { n: "At her feet there was a cardboard box." },
          ...BOX,
          { s: 'miyeon-strangers', f: 'neutral', t: "She came to the dorm. The woman. Mrs. Kanemoto. With her cart. Koromaru wouldn't let her up the steps, so she shouted for me from the street." },
          { s: 'miyeon-strangers', f: 'neutral', t: "She said, you're late. I've had this in my cold room a month. She said, you told me the first week of November, with your daughter, and the first week of November came and went and I thought, that woman doesn't seem the kind to forget." },
          { s: 'miyeon-strangers', f: 'neutral', t: "I said I'd been away. She looked at me. She said, I can see that." },
          { n: "She said it without any expression at all, and folded her hands the other way on top of the gloves, and Solar sat down beside her, in her eyeline, slowly, and looked at the cabbages and didn't trust her face.", sfx: 'soft' },
          { s: 'miyeon-strangers', f: 'neutral', t: "Your father salted them last night. I sat on a chair in that kitchen and told him how. He salts on top. Thirty years he's eaten it and he salts on top." },
          { s: 'miyeon-strangers', f: 'serious', t: "Tonight we finish it. You and me. He's not allowed to touch anything. He's been told." },
          { n: "He came out at a quarter to seven, pink, with the coffee milk, and saw the box, and saw the two of them on the bench with it between their feet, and stood on the step for a moment longer than he needed to with the bottle in his hand, like a man who's been told he's not allowed to touch anything and has decided to be glad about it." }
        ]),

        dormOr([
          ...SALT,
          { place: 'Iwatodai Dorm · Kitchen', time: 'Late Night', bg: 'iwatodaidorm-kitchen-night', music: 'night', soft: true },
          { n: "Haechan went up at half past eleven. He didn't say why. He put the empty salt bag in the bin and washed his hands and stood in the kitchen door drying them on his jeans, looking at the two of them on the floor, and then he said *night, Abeonim*, in Korean, and *night, agasshi*, and went, and they heard him on the stairs taking them two at a time so they'd know he'd really gone." },
          { n: "So it was the two of them. On the floor, on the newspaper, with their backs against the cupboards and their legs out, salt to the wrists, and the basin between their feet with its lid on and the rice sack on the lid, and the clock over the stove going round toward the hour." },
          { n: "Her father looked at his hands. The salt had found every crack in them, every knuckle, the place on his thumb where he'd caught it on the box. He turned them over. He'd been a man who never did anything with his hands that could be done by somebody else, in that house, for thirty years; and he looked at them now the way he'd looked at the go board in the bathhouse when he'd lost on purpose and liked it." },
          { s: 'taesang-strangers', f: 'neutral', t: "...Six in the morning, you rinse them. Then the filling. Then three weeks in the cold before it's anything." },
          { s: 'taesang-strangers', f: 'neutral', t: "She'll say it's wrong. When she tastes it. She'll say it in that voice." },
          { n: "He didn't say *if*. He didn't say *when*. He said *she'll*, and let it stand in the kitchen between them the way he let everything stand, and Solar heard the shape of the word he hadn't put in front of it, and heard him hear her hear it." },
          { ifChoice: { [ASK]: 'yes' }, then: [
            { s: 'taesang-strangers', f: 'neutral', t: "You said you'd come home. When we go. You'll be home for the next one, then. The real one. In the courtyard." },
            { s: 'taesang-strangers', f: 'neutral', t: "...I'll stay in the study. I'll be told." },
            { n: "He said it as if it were settled, the courtyard and the mats and next November, written down somewhere in ink; and Solar sat with her back against the cupboard and felt the place under her ribs where she'd given it to him, warm, and empty, and salt in it." } // Dec 13 2026 (review) (rank 1 may be the bench or the gate)
          ], else: [ { ifChoice: { [ASK]: 'no' }, then: [
            { s: 'taesang-strangers', f: 'neutral', t: "I'm not asking you anything. You told me not to. I'm only saying she'll say it's wrong." },
            { n: "He said it very carefully. As if the sentence were a floor he'd been told might not hold, and he was putting his weight on it one board at a time." }
          ], else: [
            { s: 'taesang-strangers', f: 'neutral', t: "She bought you a winter. Here. I keep coming back to that. She'd decided something. She never told me what." },
            { s: 'taesang-strangers', f: 'neutral', t: "...You get that from her. Deciding things and not telling me. I used to think it was from me." }
          ] } ] },
          { ifEvent: 'eqx-1122', then: [
            { choose: [
              { t: "(Wrap one salted leaf in waxed paper. For him to take to her tomorrow.)", notes: 3, flag: 'eqx-ps-leaf-ward', then: [
                { n: "She got up and found the waxed paper in the drawer by the stove, where Shinjiro kept it, and lifted the lid, and the rice sack, and took one leaf off the top, white at the stem, limp now, gone translucent with the salt, and folded it into a square, and folded the paper round it, and gave it to him.", sfx: 'page' },
                { n: "He held it in his palm. Then he put it in his breast pocket, behind the handkerchief, and buttoned the pocket, which he never did." },
                { s: 'taesang-strangers', f: 'neutral', t: "She'll say it's under-salted." },
                { s: 'solar', f: 'neutral', t: "It is under-salted. You salted half of it on top." },
                { s: 'taesang-strangers', f: 'neutral', t: "...Mm. Then she'll be right. She likes that." }
              ] },
              { t: "She'll be out before it's ripe, Appa. She'll taste it out of the jar.", notes: 2, flag: 'eqx-ps-promised-ripe', then: [
                { n: "He looked at her for a long time over his glasses." },
                { s: 'taesang-strangers', f: 'neutral', t: "...You never promised me anything. Not once. You'd say *probably*. You'd say *we'll see, Appa*." },
                { s: 'solar', f: 'serious', t: "I'm saying it now." },
                { s: 'taesang-strangers', f: 'neutral', t: "Mm. I heard." }
              ] }
            ] }
          ], else: [
            { choose: [
              { t: "She'll be back to taste it, Appa. Before it's ready. I promise.", notes: 2, flag: 'eqx-ps-promised-ripe', then: [
                { n: "It came out of her before she'd decided anything, warm, sure, in the daughter's voice, and she watched it go into him." },
                { n: "He looked at her over his glasses for a long time, the stair look, the two-in-the-morning look, the one that took what she told him and let the rest be." },
                { s: 'taesang-strangers', f: 'neutral', t: "...You never promised me things. You said *probably*. You said *we'll see, Appa*. That's how I knew you meant to." },
                { s: 'taesang-strangers', f: 'neutral', t: "Don't start now. ...But I heard it. I'll hold it. I've got nothing else in my hands." },
                { n: "Three weeks. She counted it on the clock over the stove without wanting to. Three weeks from the morning, and the moon in between, and she'd promised a man with salt in his knuckles his wife by the end of it, and she didn't know where his wife was." }
              ] },
              { t: "(Don't promise. Take his pen. Write today on a strip of tape on the lid.)", notes: 3, flag: 'eqx-ps-dated-lid', then: [
                { n: "She held her hand out. He looked at it, and then took the blue ballpoint out of his shirt pocket, the one from the go club book, and gave it to her without a word." },
                { n: "She tore a strip of masking tape off the roll in the drawer and stuck it across the basin's lid and wrote the date on it, in Japanese numbers and then in Korean, the way the jars in the Lee house's cold room were labeled in Mrs. Bang's hand every November, and then held the pen out to him.", sfx: 'scratch' },
                { n: "He took it. He bent over the lid with his glasses on and wrote something under the date, small, square, blue. A number. She knew which number. She'd seen the column of them in the margin of the book in the bathhouse, going up, one a game." },
                { s: 'taesang-strangers', f: 'neutral', t: "...So she'll know how long it waited." }
              ] },
              { t: "We'll eat it either way, Appa. She'd be furious if it went sour waiting for her.", notes: 2, then: [
                { n: "Something happened at the corner of his mouth. It didn't get as far as a laugh. It got further than it had got since the bridge." },
                { s: 'taesang-strangers', f: 'neutral', t: "She would. She'd stand in the kitchen and hold it under my nose and say *who let this happen*." },
                { s: 'taesang-strangers', f: 'neutral', t: "...She'd mean me. She'd be right." }
              ] }
            ] }
          ] },
          { place: 'Iwatodai Dorm · Kitchen', time: 'The Red Hour', bg: 'darkhour-dorm-lounge', music: 'eerie', soft: true },
          { n: "He didn't go to bed. She knew he wouldn't. At a quarter to twelve he got up off the floor in three stages, a hand on the counter and a hand on his knee, and pulled a chair over from the table and set it beside the basin, and sat on it, and folded his hands, and looked at the lid the way her mother looked at the bathhouse door from the bench. The way you watch a pot.", sfx: 'cloth' }, // Dec 13 2026 (review) (one rank-1 version; rank 1 can be September or later)
          { n: "Solar stayed on the floor. She didn't tell him to go up. He wouldn't have, and she'd have had to hear him not." },
          { n: "At midnight the kitchen went red.", sfx: 'glitch' },
          { n: "It went the way it always went now, all at once, the light over the stove and the hum of the fridge and the clock stopping together, the window over the sink going the color of a cut, and the chair beside the basin wasn't a chair with a man in it anymore. A coffin stood there. Upright. Black. Where he'd been sitting, facing the basin, close enough to touch the lid." },
          { n: "She'd seen it a hundred times. Everybody who wasn't one of them, every night, in their beds, at their desks. She'd never once got used to it being him." },
          { n: "The tape on the basin's lid had lifted a little at one corner in the steam. Under the lid the brine they'd left on the cabbages had gone, in the red, the color of everything else in the red; and it was only the light; she knew it was only the light. She sat on the newspaper with salt drying white on her wrists and her back against the cupboard and kept the hour with them, the coffin and the cabbages, until the light came back and the fridge started humming again and her father was sitting on a chair beside a basin with his hands folded, blinking, as if he'd closed his eyes for a second and lost nothing." },
          { s: 'taesang-strangers', f: 'neutral', t: "...Go to bed, Sol-ah. Six o'clock. {.I'll wake you..}" }
        ], [
          // ── C, the dorm: the filling ──
          { place: 'Iwatodai Dorm · Kitchen', time: 'Evening', bg: 'iwatodaidorm-kitchen-night', music: 'tender' },
          { n: "The cabbages were in the dented basin on the kitchen floor, salted overnight and rinsed at six by her father in his undershirt while her mother sat on a stool beside the sink and watched every leaf, and now they lay draining in the dish rack and on every tray in the building, halves of them, limp and white and wet, like a lot of folded laundry." },
          { n: "Her mother sat at the end of the kitchen table, at the corner, where the wall was behind her and the whole room in front, with the radish in front of her and the knife. She couldn't stand at a counter long. The seam pulled. She sat and Solar stood, and her mother cut the radish into matchsticks without looking at her hands, faster than the dorm's knife had ever been used, and pushed each pile across the table to Solar without a word, and Solar put them in the bowl." },
          { s: 'miyeon-strangers', f: 'neutral', t: "The garlic. All of it. No. All of it, Solar. Your father's people eat it like that." },
          { s: 'taesang-strangers', f: 'neutral', t: "I'm not touching anything." },
          { s: 'miyeon-strangers', f: 'neutral', t: "You're sitting on the fish sauce." },
          { n: "He was. He took it out from under him and put it on the table, and went back to sitting at the far end with his reading glasses on and the newspaper open, not reading it, watching the two of them over the top of it the way he'd watched them across a kitchen at home from the doorway, never once in all those Novembers allowed further in.", sfx: 'set-down' },
          { n: "The pepper went in. The shrimp, the fish sauce, the ginger, the spring onions, the radish. Her mother tasted it on the tip of her little finger, and thought, and put in salt, and tasted it again. Then her eyes went to the shelf over the stove, where the dorm's sugar lived in a square tin with a cat on it, and she got up off the stool, slowly, with a hand on the table, and went to the shelf, and took the tin down, and put it in the cupboard under the sink behind the bleach, and shut the cupboard door, and came back and sat down." },
          { n: "Nobody said anything about it. Her father turned a page he hadn't read." },
          { n: "Then it was time to put it in, and Solar went to the tap and took the yellow rubber gloves off the hook out of habit, the way her mother's red ones had come out every November in the courtyard at home, and started to pull one on." },
          { n: "Her mother went still." },
          { n: "It was so small. It was one second. Her mother's hands on the table stopped, and her eyes went to the glove on Solar's hand and didn't leave it, and her face didn't do anything, and in that second Solar watched her not be in the kitchen at all." },
          { n: "Solar took it off. She put both gloves in the drawer with the waxed paper and shut it.", sfx: 'latch' },
          { s: 'miyeon-strangers', f: 'neutral', t: "...You'll burn your hands." },
          { s: 'solar', f: 'neutral', t: "So will you." },
          { n: "Her mother looked at her. Then she put her own two bare hands into the bowl of red, wrist deep, and began to mix it, the way she'd never once in Solar's life mixed it, because she'd always had people; and it would burn, Solar knew, it would burn for hours afterward, the chili in every crack, under every nail, and her mother didn't so much as blink; she lifted a cabbage half onto the board, and opened the first leaf with two red fingers, and spread the filling into it, and the next, and the next, between every leaf, and folded it over on itself like a parcel and laid it in the jar." },
          { s: 'miyeon-strangers', f: 'neutral', t: "Between. Not on top. Your father's watching. He'll learn something." },
          { n: "They did it together, at the corner of the table, two pairs of hands in the bowl. When they'd done half of them her mother took a small leaf from the heart of a cabbage, the pale yellow one, the sweet one, and put a pinch of the red in it, and folded it into a little packet, and held it up. Not to her own mouth. Across the table. At the height of Solar's mouth." },
          { n: "Every November. In the courtyard. Mrs. Bang did it, and Auntie Song did it, and once, when Solar was nine and had been crying because the salt had got into a cut, her mother had done it, with a red glove on, and Solar had been too busy crying to notice until she was older that it had been the only time." },
          { choose: [
            { t: "(Open your mouth.)", notes: 3, flag: 'eqx-ps-fed', then: [
              { n: "She opened her mouth, and her mother put it in, with her bare red fingers, the way you'd feed a child at a table; and it burned, and it was cold and sharp and salt and alive, and under it, at the back, it wasn't sweet. It wasn't sweet at all." },
              { n: "Her mother watched her chew. Watched her swallow. Her eyes went over Solar's face, once, fast, top to bottom, has she eaten, has she slept, and settled." },
              { s: 'miyeon-strangers', f: 'neutral', t: "...Well." },
              { s: 'solar', f: 'happy', t: "It's right, Eomma." },
              { s: 'miyeon-strangers', f: 'neutral', t: "I know it's right. I was asking if you'd eaten today." }
            ] },
            { t: "(Take it from her fingers. Make one for her.)", notes: 2, flag: 'eqx-ps-fed-her', then: [
              { n: "She took it, and ate it, and it burned; and then she made one the same way, a pale leaf, a pinch of red, folded, and held it up across the table at the height of her mother's mouth." },
              { n: "Her mother looked at it for a long moment. Then she leaned forward, slowly, the seam pulling, Solar could see it pull, and took it. From Solar's fingers. With her eyes shut." },
              { s: 'miyeon-strangers', f: 'neutral', t: "...More salt." },
              { n: "She didn't add any." }
            ] },
            { t: "(Take it. Make one for Appa first.)", notes: 2, then: [
              { n: "She ate it, and it burned, and she made another and took it down the table to her father behind his newspaper, and he lowered the paper and looked at it, and at her, and at his wife at the far end, who was looking at the jar." },
              { n: "He opened his mouth. Solar put it in. He chewed, and his eyes went wet behind his glasses, which he would have said was the chili." },
              { s: 'taesang-strangers', f: 'neutral', t: "...Thirty years." },
              { s: 'miyeon-strangers', f: 'neutral', t: "You weren't allowed. You'd have salted it on top." }
            ] }
          ] },
          { n: "There were six halves left when her mother put her red hands flat on the table and looked down it at her husband." },
          { s: 'miyeon-strangers', f: 'neutral', t: "...Come here. One. Only one." },
          { n: "He put the newspaper down. He folded it, first, in half and in half again, and set it square on the table, and took his glasses off and put them in his shirt pocket, and came down the table and stood at the corner beside her, where she could see him, and looked at the bowl of red the way he'd looked at the go board the first night Mr. Goto beat him.", sfx: 'page' },
          { n: "He rolled his sleeves. He put his big bare hands in. He made a sound, very small, through his nose, when the chili found the cracks the salt had left in his knuckles, and didn't make it again. Then he lifted a cabbage half onto the board, and opened the first leaf with his thumb, and put the filling on top of it." },
          { s: 'solar', f: 'neutral', t: "Between, Appa." },
          { n: "It was her own voice. She heard it come out, and it was hers, the dry one, the late one, the one from the bottom of the stairs; nobody else's. She hadn't known until it came out that she'd been afraid it wouldn't be." },
          { n: "Her mother's hands, on the table, went still." },
          { n: "She looked at Solar for a long moment, across the corner of the table, with her head a little on one side, the way you'd listen for a kettle you thought you'd heard in another room. Then she looked at her husband's hands in the cabbage. Then back." },
          { s: 'miyeon-strangers', f: 'neutral', t: "...Say that again." },
          { n: "Solar heard it. Her father heard it; his hands stopped in the leaves. Her mother heard it last, after it was already out in the kitchen, and her face did nothing, and her ring hand moved on the table toward her other hand, to turn the ring, and stopped, because the ring was under a glove of red, and there was nothing to turn." },
          { s: 'solar', f: 'serious', t: "Between. Not on top. {|}Between." },
          { n: "Her mother closed her eyes. Only for a second. When she opened them she was looking at the jar." },
          { s: 'miyeon-strangers', f: 'neutral', t: "Yes. Like that. ...That's how it goes." },
          { n: "Her father did the leaf again, between, too much, clumsily, every one; and her mother watched him do the whole half, all of it, without a word, and when he'd folded it over on itself and laid it in the jar, she reached over with one red finger and pressed it down, once, flat, into its place, the way you'd tuck in a blanket." },
          { ifChoice: { [ASK]: 'yes' }, then: [
            { s: 'miyeon-strangers', f: 'neutral', t: "Next year we'll do it at home. In the courtyard. Mrs. Bang will cry when she sees your hands. She'll say I've let you." },
            { n: "She said it into the bowl. Solar felt the place under her ribs where she'd given them that, warm, and red, and burning, and didn't take her hands out of the bowl." }
          ], else: [ { ifChoice: { [ASK]: 'no' }, then: [
            { s: 'miyeon-strangers', f: 'neutral', t: "It'll keep till March. Kimchi keeps. Whatever happens." },
            { n: "She didn't say anything else. She said it very carefully. *Whatever happens* sat on the table between them with the jar, and neither of them touched it." }
          ], else: [
            { s: 'miyeon-strangers', f: 'neutral', t: "I bought you a winter here. In September. Before. I didn't tell your father. I'd decided something." },
            { s: 'miyeon-strangers', f: 'neutral', t: "...I don't remember now what I'd decided. I remember the shop, and the woman, and paying. Not the rest." }
          ] } ] },
          { place: 'Iwatodai Dorm · Kitchen', time: 'Late Night', bg: 'iwatodaidorm-kitchen-night', music: 'night', soft: true },
          { n: "By eleven her mother's hands had started. Solar saw her turn them over on the table, red to the wrist, and put them flat on the cold top of the jar's lid, and then in her lap, and then flat on the table again, and say nothing, and say nothing." },
          { ifFlag: 'eqx-ps-r1-river', then: [ // Dec 13 2026 (Kat's answers) (the river cabbages, restored on the river path)
            { n: "Her father got up. He filled the mixing bowl at the tap with cold water, all the way, and carried it down the table, carefully, the way he'd carried the cabbages along the river, and put it down in front of her, and sat on the chair beside her. In her eyeline. Not behind.", sfx: 'set-down' }
          ], else: [
            { n: "Her father got up. He filled the mixing bowl at the tap with cold water, all the way, and carried it down the table, carefully, the way he carried everything of hers, and put it down in front of her, and sat on the chair beside her. In her eyeline. Not behind." }
          ] },
          { n: "She put her hands in it. Her breath went out of her, once, long." },
          { n: "He didn't touch her hands. He held the bowl. Both sides of it, steady, so it wouldn't slide on the table, with his own hands red and cracked from the salting, and the two of them sat like that at the corner of the dorm kitchen table, not looking at each other, the bowl between them, until the clock went round to a quarter to twelve and her mother said *go up, Solar, the hour*, and Solar went up, and didn't look back, the way you shouldn't; and looked back." },
          { n: "They were still there. Her hands in the water. His on the bowl. The jar on the counter behind them with its lid on, and on its lid, in her mother's square hand on a strip of tape, a date, and under it, smaller, in blue, nothing at all." }
        ])
      ] },

      // ───────────────────────── Rank 5 ─────────────────────────
      // Taejoon leads: the long pin. Mrs. Goto's, given unasked. B / the ward / the dorm.
      { after: '11/16', title: '5: the long one', place: 'Iwatodai Strip · Bathhouse', time: 'Evening', music: 'tender', scene: [
        { bg: 'iwatodai-bathhouse' },
        { n: "He came out at a quarter to seven with two bottles." },
        { n: "Pink to the ears, his hair wet and combed straight back, his glasses fogged solid on the step so that he had to stand there blind and wipe them on the towel round his neck while the cold came down the Strip and hit him, and the steam came off him in the streetlight like smoke off a horse. Solar had been on the bench ten minutes. She'd watched the old men come out one by one through the blue curtain, each of them steaming, each of them stopping on the step to look up at the sky as if checking it was still there." },
        { n: "He put his glasses on. He saw her. He held one of the bottles out, and she got up and took it, and they stood on the step of the bathhouse side by side in the cold and put their left hands on their hips and drank them, all at once, the way Mr. Goto said, the way it counted; and an old man coming out behind them in a flat cap stopped, and watched, and nodded at them, very seriously, and went off down the Strip with his towel." },
        { s: 'taesang-strangers', f: 'neutral', t: "...Come. I need you to read something." },
        late([
          { n: "He didn't say what. He put the empty bottles in the crate by the door, side by side, labels out, and set off up the Strip with his hands in his coat pockets, and she went with him, and on the way, without looking at her, he told her." },
          { s: 'taesang-strangers', f: 'neutral', t: "When we left that house I brought her things. The twenty-sixth. Mitsuru's people packed the rest. I brought the dish off the dresser myself." },
          { s: 'taesang-strangers', f: 'neutral', t: "Seven pins. In the dish. Where she'd put them the night before the bridge. The long one isn't there." },
          { s: 'taesang-strangers', f: 'neutral', t: "She was wearing it. On the bridge." },
          { n: "He walked a little way without saying anything. A boy on a bicycle went past them ringing his bell at nothing.", sfx: 'chime' },
          { s: 'taesang-strangers', f: 'neutral', t: "...That thing. At the sink. It had her hair down." },
          { n: "Solar's feet kept walking. That was all she could have said about them. He knew. He'd known since the steps, since the twenty-third, since he'd sat on the lounge floor with the green clogs in front of him and said it to them in Korean; he'd understood the sink. She'd watched him understand it. She'd thought he'd never say it out loud, and here he was saying it on the Strip with his hands in his pockets as if he were telling her the bus times." },
          { s: 'taesang-strangers', f: 'neutral', t: "She'd never. Not in front of anybody. Not in thirty years. She'd sooner have walked out of the house without her shoes." },
          { s: 'taesang-strangers', f: 'neutral', t: "When she comes back she'll want it up. Before anybody looks at her. That'll be the first thing. I'm getting it ready." }
        ], [
          { n: "He didn't say what. He put the empty bottles in the crate by the door, labels out, and set off up the Strip with his hands in his coat pockets, and on the way, without looking at her, he told her." },
          { s: 'taesang-strangers', f: 'neutral', t: "Her hair's down. Since. They took the stitches out with the three of them on their fronts in a row and her hair all over the pillow, and she couldn't lift her arms for it, and nobody in that ward has a pin." },
          { s: 'taesang-strangers', f: 'neutral', t: "She's been holding it up with a pencil. A hospital pencil. Through the knot. She asked the nurse for it. She's never asked a nurse for anything in her life." },
          { s: 'taesang-strangers', f: 'neutral', t: "I brought her seven from the boarding house. From the dish. The long one's gone. Down there." },
          { n: "He said *down there* the way the fathers all said it now, flat, without pointing, the way you'd refer to a room in your own house where something had happened." }
        ], [
          { n: "He didn't say what. He put the empty bottles in the crate by the door, labels out, and set off up the Strip with his hands in his coat pockets, and on the way, without looking at her, he told her.", sfx: 'clink' },
          { s: 'taesang-strangers', f: 'neutral', t: "Your mother's putting her hair up with a chopstick." },
          { s: 'solar', f: 'happy', t: "I know. One of the wooden ones. Haechan told her it was very stylish." }, // Dec 13 2026 (review) (rank 5 can play late; Junpei can be gone)
          { s: 'taesang-strangers', f: 'neutral', t: "She threw a dish towel at him. ...She's never thrown anything at anybody." },
          { s: 'taesang-strangers', f: 'neutral', t: "Seven pins. I brought them from the boarding house, from the dish. The long one's gone. Down there. She's been putting the chopstick through where it goes and she doesn't look in the mirror when she does it." }
        ]),
        { place: 'Iwatodai Strip · Aohige Pharmacy', time: 'Evening', bg: 'aohigepharmacy-outside', soft: true },
        // BG: eqx-aohige-inside (in, art batch 206, Nov 29) — the inside of a small old neighborhood pharmacy at night under bright white tubes, narrow aisles of shampoo and plasters and hair things on hooks, a glass counter with a white-coated pharmacist behind it, the dark Strip beyond the glass door.
        { n: "Aohige Pharmacy was the brightest thing on the Strip after dark, white tubes in a long row across the ceiling making everything in it look like it had been washed, the shampoo and the plasters and the throat sweets and the old pharmacist in his white coat behind the glass counter, reading a newspaper folded very small." },
        { bg: 'eqx-aohige-inside', soft: true },
        { n: "The hair things were at the back. A whole wall of them, on hooks. Elastics in packets of fifty. Velvet scrunchies in every color a scrunchie had ever been. Plastic claw clips with rhinestones on them, shaped like butterflies, shaped like bows, shaped like a little cat's face. Black bobby pins on cards. Brown bobby pins on cards. Gold ones, for some reason." },
        { n: "Her father put his reading glasses on and stood in front of it." },
        { n: "He stood there for a long time. He took things down off the hooks one at a time and held them up to the white light and read the backs, in a language he couldn't read, with the face he wore for a contract somebody had tried to sneak something into; and put them back, exactly where they'd come from, on the right hook, facing the right way." },
        { s: 'solar', f: 'surprised', t: "Appa. That's hair dye." },
        { n: "He looked at the box in his hand. A woman on it was laughing, with burgundy hair, on a beach." },
        { s: 'taesang-strangers', f: 'neutral', t: "...I know it's hair dye." },
        { n: "He put it back. On the right hook. Facing the right way." },
        { n: "She found him the pins. The black ones, the U-shaped ones, the old steel kind and not the plastic, two cards of them, and he looked at them in her palm for a long time and nodded, once, and took both. But there was nothing long. There were claw clips, and a long comb made of something that wanted to be tortoiseshell and wasn't, and a stick with a pearl on the end that he held up to the light and looked at the way you'd look at a fish you'd been told was fresh." },
        { s: 'taesang-strangers', f: 'neutral', t: "...Ask him." },
        { s: 'solar', f: 'neutral', t: "You ask him." },
        { n: "It came out before she could stop it, the stairs voice, the two-in-the-morning one. He looked at her over his glasses. She looked back. She didn't know why she'd said it, except that he'd said *ask him* the way you'd say *carry this*, and for one second she'd wanted to see what his face did." },
        { n: "What it did was nothing. For a long time. Then he took his glasses off, and folded them, and put them in his shirt pocket, and walked to the glass counter, and stood in front of the old pharmacist, who lowered his newspaper." },
        { s: 'taesang-strangers', f: 'neutral', t: "...Excuse me. A hairpin. A long one. {.For the middle..}" },
        { n: "In Japanese. Every word in the right place. He must have practiced it. He must have practiced it on the bench while she wasn't there, under his breath, like the *next time, sensei* he'd learned in the konbini in August; and he said it to an old man in a white coat in a pharmacy in a town in Japan, and Solar stood by the hair things and watched the back of his neck go red." },
        { n: "The pharmacist was very sorry. He was very, very sorry. A long one, a kanzashi, for the middle, for a proper knot, no; you'd want a kimono shop, sir, in Tatsumi perhaps, or the old shop by the shrine that closed, ah, that closed in the spring; he was sorry. He offered the pearl stick. Her father bowed and said no, thank you, and the pharmacist bowed back, and her father paid for the two cards of black pins with the right coins, and they went out.", sfx: 'coins' },
        { place: 'Iwatodai Strip · Bathhouse', time: 'Evening', bg: 'iwatodai-strip-night', music: 'night' },
        { n: "Outside it was full dark. The cold had got in properly while they were under the white lights, and the wind had dropped, and the Strip had that stillness it got on winter nights, every sound very clear: the shutters going down at the bookshop, the pachinko parlor's music through its glass doors, the takoyaki man scraping his griddle. Her father stood on the pavement outside the pharmacy with the little paper bag in his hand." },
        { s: 'taesang-strangers', f: 'neutral', t: "That's twice. {|}Since we came." }, // Dec 13 2026 (review) (rank 5 can play months after the Goto ask)
        { s: 'solar', f: 'neutral', t: "Twice what?" },
        { s: 'taesang-strangers', f: 'neutral', t: "Asking a man for something." },
        { n: "He started walking. Not up the hill. Back toward the bathhouse, slowly, the long way round the planter in the middle of the Strip, as if he wanted the walk to be longer than it was.", sfx: 'steps-concrete' },
        { s: 'taesang-strangers', f: 'neutral', t: "The other was Goto." }, // Dec 13 2026 (review) (on rank 3's pre-10/23 version Solar never saw him ask)
        { s: 'taesang-strangers', f: 'neutral', t: "I asked him not to go to supper. I said, come here, we'll play, I'll lose. And he came. And the next Thursday he came. He brings rice crackers in a tin. He beats me. He thinks I'm lonely." },
        { s: 'taesang-strangers', f: 'neutral', t: "...I asked once. He's given me every Thursday since. That's what it does. You ask a man, and he gives you his Thursdays, and he doesn't even know why." },
        { n: "He walked a little further. His breath went up white in front of him and away." },
        { s: 'taesang-strangers', f: 'neutral', t: "Thirty years I never asked anybody for anything. I thought it was pride. Your mother thought it was pride. It wasn't. I knew what it did." },
        { ifChoice: { [ASK]: 'yes' }, then: [
          r1v([ // Dec 13 2026 (Kat's answers) (says where, by the rank 1 that played)
            { s: 'taesang-strangers', f: 'neutral', t: "We asked you. On the river. You said yes." }
          ], [
            { s: 'taesang-strangers', f: 'neutral', t: "I asked you. On the bench. You said yes." }
          ], [
            { s: 'taesang-strangers', f: 'neutral', t: "We asked you. At the gate. You said yes." }
          ], [
            { s: 'taesang-strangers', f: 'neutral', t: "We asked you. You said yes." }
          ]),
          { s: 'taesang-strangers', f: 'neutral', t: "Now I watch you at that table every night, eating, laughing at the boy with the cap, and I don't know if you're here with us because you want to be, or because I asked." },
          { n: "He didn't look at her when he said it. He said it to the bathhouse chimney, and the steam going straight up off it into the dark. Solar put her hands in her blazer pockets and found the place under her ribs where she kept what she'd said to them, and pressed on it, the way you'd press on a bruise to see if it was still there. It was." } // Dec 13 2026 (review) (rank 1 may be the bench or the gate)
        ], else: [ { ifChoice: { [ASK]: 'no' }, then: [
          r1v([ // Dec 13 2026 (Kat's answers) (her words at the gate were different)
            { s: 'taesang-strangers', f: 'neutral', t: "You told me not to. On the river. Don't start now, you said." }
          ], [
            { s: 'taesang-strangers', f: 'neutral', t: "You told me not to. On the bench. Don't start now, you said." }
          ], [
            { s: 'taesang-strangers', f: 'neutral', t: "You told us not to. At the gate. Neither of you asks me things, you said." }
          ], [
            { s: 'taesang-strangers', f: 'neutral', t: "You told me not to. Don't start now, you said." }
          ]),
          { s: 'taesang-strangers', f: 'neutral', t: "You were right. I didn't know how right. I asked an old man to play baduk and look. He comes every week. I'd have asked you and you'd have come every week for the rest of your life, Sol-ah, and never known why." }
        ], else: [
          r1v([ // Dec 13 2026 (Kat's answers) (says where, by the rank 1 that played)
            { s: 'taesang-strangers', f: 'neutral', t: "You said it was yours. On the river. Going home. That you'd decide." }
          ], [
            { s: 'taesang-strangers', f: 'neutral', t: "You said it was yours. On the bench. Going home. That you'd decide." }
          ], [
            { s: 'taesang-strangers', f: 'neutral', t: "You said it was yours. At the gate. Going home. That you'd decide." }
          ], [
            { s: 'taesang-strangers', f: 'neutral', t: "You said it was yours. Going home. That you'd decide." }
          ]),
          { s: 'taesang-strangers', f: 'neutral', t: "I've never been so glad to be refused. I didn't know you could be glad of it. I didn't know a lot of things, in that house." }
        ] } ] },
        { place: 'Iwatodai Strip · Bathhouse · Front Room', time: 'Evening', bg: 'bathhouse-night', music: 'tender' },
        { n: "Mr. Goto was at the board." },
        { n: "He always was, at this hour, in the front room with the baseball on in silence on its shelf and the fridge of coffee milk humming and the massage chair with its sign; sitting on his cushion in his padded jacket with the stones set out ready, black and white in their bowls, like a man who'd been told someone would come and had believed it. He looked up when the door went and saw her father, and his whole brown face folded up with pleasure." },
        { s: 'goto', f: 'neutral', t: "{^Ha!^} You came back. You forgot something. You forgot to lose to me." },
        { n: "Her father bowed. He didn't sit. He stood in the doorway with the paper bag from the pharmacy in his hand, and Mr. Goto's small sharp eyes went to it, and to Solar, and back to her father's face, which was doing nothing very carefully." },
        { s: 'goto', f: 'neutral', t: "What's that. What did you buy. You went to Aohige. He robs everybody, that one. What did he sell you." },
        { n: "Her father looked at Solar. It wasn't asking. It was the look he gave her across a table at home when somebody had asked him a thing in a language he didn't want to answer in." },
        { s: 'solar', f: 'neutral', t: "Hairpins. For my mother. Her long one, the one through the middle, she lost it. He couldn't find another." },
        { n: "Mr. Goto looked at her for a long moment. He looked at her father in the doorway, holding the little paper bag. Then he put his hands on his knees and got up, in stages, with the long sigh of joints, and went off through the curtain behind the counter without a word." },
        { n: "They heard him back there. A drawer. Another drawer. Something falling over and him swearing at it, mildly, the way you'd swear at an old dog. Then he came back through the curtain with something in his hand, wrapped in a square of faded purple cloth, and came round the board, and held it out.", sfx: 'rattle' },
        { n: "He unwrapped it himself, because her father didn't move." },
        { n: "A hairpin. Long, the length of a hand and a half. Plain black lacquer, no flowers, no beads, nothing on it at all, the lacquer worn through to pale wood at the tip where it had gone into a knot of hair every morning for years and years and years. It lay across the purple cloth on his big brown palm like something asleep." },
        { s: 'goto', f: 'neutral', t: "My wife's. Forty-one years. Every day. In a drawer since. Eleven years in a drawer." },
        { s: 'goto', f: 'neutral', t: "A pin's for a head. It's no good in a drawer. Take it." },
        // CG: eqx-the-long-pin (in, art batch 206, Nov 29) — the front room of an old bathhouse at night, an old bald man in a padded jacket holding out a long plain black lacquered hairpin on a square of faded purple cloth across a go board, a gray-templed man in a coat bowing low in front of him, a girl in a school blazer beside them.
        { cg: 'eqx-the-long-pin' },
        { n: "Her father bowed. Low. Lower than Solar had ever seen him bow to anyone, in either life; and stayed down; and said, into the floor, in his careful Japanese, the word for *no*, and then the word for *I can't*, and then the word for *thank you*, all three, the way you'd put down three stones one after another in a corner you'd already lost." },
        { s: 'goto', f: 'neutral', t: "Eh? Can't. What's can't. Take it. I'm giving it. Nobody asked me. I'm giving it." },
        { n: "Her father didn't come up out of the bow. Mr. Goto stood holding out his wife's pin. The baseball went on in silence over their heads. Somebody on the screen slid into a base in a cloud of dust and was safe, and nobody in the room knew." },
        { cg: null },
        { choose: [
          { t: "Appa. He's not asking you for anything. Let him give it.", notes: 3, flag: 'eqx-ps-let-him', then: [
            { n: "Her father came up out of the bow. Slowly. He looked at her, and she held it, the way she'd held her mother's look on the stairs at home at two in the morning." },
            { ifFlag: 'eqx-ps-r1-river', then: [ // Dec 13 2026 (Kat's answers) (the barley-tea can, restored on the river path)
              { n: "Then he put his hand out, palm up, and Mr. Goto laid the pin in it, cloth and all, and closed her father's fingers over it with his own, the way her mother had closed Ishida's fingers round a can of barley tea on the river path." }
            ], else: [
              { n: "Then he put his hand out, palm up, and Mr. Goto laid the pin in it, cloth and all, and closed her father's fingers over it with his own." }
            ] },
            { s: 'taesang-strangers', f: 'neutral', t: "...Thank you. Sensei." },
            { s: 'goto', f: 'neutral', t: "Sensei, he says. Now he says sensei. Sit down. You owe me a game for it." }
          ] },
          { t: "(Step forward. Take it for him. Bow to Mr. Goto, low.)", notes: 2, flag: 'eqx-ps-took-pin', then: [
            { n: "She stepped forward and took it, both hands, cloth and all, and bowed over it, low, the way you bow to a teacher on graduation day; and Mr. Goto laughed his short dry bark, pleased, and patted her head as if she were six." },
            { s: 'goto', f: 'neutral', t: "Good girl. She's got more sense than you, Lee-san. Write it in the book." },
            { n: "Her father came up out of the bow and looked at the pin in her hands. He didn't take it from her. He looked at it a long time, and then at her, and said nothing, very loudly, and she understood that he'd let her carry it because he couldn't." }
          ] },
          { t: "(Say nothing. Let the two of them sort it out.)", notes: 1, then: [
            { n: "She said nothing. They sorted it out the way two old men sort out a bill in a restaurant: her father bowed, and Mr. Goto pushed the pin at him, and her father bowed again, lower, and Mr. Goto said a word Solar didn't know and didn't need to, and then simply reached up and tucked the pin, cloth and all, into the breast pocket of her father's coat, behind the handkerchief, and patted it flat, twice, and sat back down on his cushion." },
            { s: 'goto', f: 'neutral', t: "There. Done. You owe me a game for it." }
          ] }
        ] },
        { n: "They played one. Her father lost it, slowly, beautifully, the way he lost every game in that room; and Mr. Goto counted it out fast with the side of his hand and barked his laugh; and her father wrote it in the book, the date, and *Goto*, and *Lee*, and who won; and in the margin, small, square, blue, nothing.", sfx: 'click' },
        { n: "At the door he stopped, with his hand on the frame, and looked back at the old man setting the stones out again for nobody." },
        { s: 'taesang-strangers', f: 'neutral', t: "...Thursday." },
        { s: 'goto', f: 'neutral', t: "Thursday, Thursday. Where would I go." },
        { n: "Her father didn't answer that. He stood in the door a moment longer than he needed to, the way he stood in every door now, and looked at the old man under the silent baseball, the way you'd look at a lamp you'd been asked to keep lit; and then he went out into the cold." },
        late([
          { place: 'Iwatodai Dorm · Third Floor', time: 'Late Night', bg: 'iwatodaidorm-hallway', music: 'night' },
          { n: "The fathers' room was at the end of the third-floor hall, the small one with the window over the street that he'd picked because you could see the front door from it. Mr. Kim was asleep on the futon by the wall with his phone on his chest. Jaesang wasn't back; Jaehyun had him out on the river walk, running, at eleven at night in November, because it was the only thing either of them knew how to do." },
          { n: "On the windowsill there was a dish. A small white saucer from the boarding house, with seven black pins in it, side by side, laid the same way, the way you'd lay them out on a dresser at night if you were a woman who put her hair up the same way every morning for thirty years and didn't want to have to think about it." },
          { n: "Her father took the pin out of the purple cloth and laid it across the top of the seven. The long one. Through the middle. Then he put the two cards of pharmacy pins beside the dish, square to the edge of the sill, and stood back, and looked at it." },
          { s: 'taesang-strangers', f: 'neutral', t: "...For when." },
          { n: "He didn't say when what. He didn't need to. Solar stood in the doorway with her hand on the frame and looked at the dish, and the window behind it with the street and the dorm's front steps below, and the moon over the roofs across the road, which was getting fat, a few nights off full. She'd stopped being able to look at it without counting." },
          { n: "He sat down on the edge of the futon with his hands on his knees and his back to her, facing the window, and the dish, and the door down there that he could see from here; and Solar said *goodnight, Appa*, and he said *mm*, and she went down the hall, and didn't hear him lie down, and knew she wouldn't.", sfx: 'soft' }
        ], [
          ...PIN_WARD,
          ...PIN
        ], [
          ...PIN_DORM,
          ...PIN
        ])
      ] },

      // ───────────────────────── Rank 6 ─────────────────────────
      // Miseon leads: red bean porridge for the winter solstice, made early, and the door. Always after eqx-1122 (the window
      // opens 12/3; the mothers are in the dorm from 12/1). Can play late: branches on eqx-1221 and the date (dongji is 12/22).
      // No Mrs. Oka in it (her link closes 12/21). Deepens what asking costs: the field asked in Miseon's own voice.
      { after: '12/7', title: '6: red beans', place: 'Iwatodai Strip · Bathhouse', time: 'Evening', music: 'tender', scene: [
        { bg: 'iwatodai-bathhouse' },
        { n: "It was the kind of cold that had stopped pretending it might lift. The sky over the Strip had been the same flat white since morning, a lid on everything, and the bathhouse chimney's steam went up into it and simply stopped, and the takoyaki man had a heater under his stall that glowed orange through the slats like something kept in a cage." },
        { n: "Her mother was on the bench. A hand's width off the back. Her scarf wound up to her jaw, the long pin through her knot. On her lap, on top of Mitsuru's gloves, a brown paper bag, folded over at the top twice and creased, the way you'd fold a bag you meant to carry a long way." },
        { n: "Solar sat down beside her, in her eyeline, slowly. Her mother's eyes went over her, top to bottom and back up, shoes, hem, hands, face, and stopped on her hands." },
        { s: 'miyeon-strangers', f: 'neutral', t: "Where are your gloves." },
        { s: 'solar', f: 'neutral', t: "In my pocket." },
        { s: 'miyeon-strangers', f: 'neutral', t: "That's not where gloves go." },
        { n: "She said it without any heat at all. Then she looked down at the gloves in her own lap, Mitsuru's, which she'd carried every day since the ward and never once put on, and didn't say anything else about gloves." }, // Dec 13 2026 (review) (rank 6 can play in January)
        { n: "She unfolded the top of the paper bag and tipped it, so Solar could see in. Red beans. Small, dark, the deep dried red of them, a kilo at least, and a smaller bag tucked in beside them of white flour, glutinous rice flour, the kind for rice cakes; and Solar's stomach did something when she saw it, slowly, the way it had done at the boarding house table in September, and she made it stop.", sfx: 'bag' },
        { ifBefore: '12/22', then: [
          { s: 'miyeon-strangers', f: 'neutral', t: "Dongji is the twenty-second. {_The longest night._}" },
          { s: 'miyeon-strangers', f: 'neutral', t: "...I'm not waiting for the day." }
        ], else: [
          { s: 'miyeon-strangers', f: 'neutral', t: "Dongji was the twenty-second. The longest night. Nobody made it. Not one pot, in that whole building." },
          { s: 'miyeon-strangers', f: 'neutral', t: "...So I'm making it now. Late is still something." }
        ] },
        { n: "She said it to the curtain over the men's door. Solar looked at the bag of red beans, and the bag of white flour, and at her mother's bare red hands folded on top of them, and knew what it was for, the way you know a song from the first two notes. Patjuk. The red bean porridge, thick and dark, with the little white rice balls in it, one for every year you'd lived, that every house on the hill at home made on the winter solstice; and that you ate, and then took out to the gate and put on the gateposts, because red kept out what shouldn't come in." },
        { n: "Her mother had never made it. Not in Solar's life. Mrs. Bang made it. Mrs. Bang went out to the gate with the spoon, and her mother stood at the window of the front room and watched her do it, and said every year that it was a country thing, that it was for people who believed in things." },
        { s: 'solar', f: 'surprised', t: "...Eomma. You said it was for country people." },
        { s: 'miyeon-strangers', f: 'neutral', t: "I did. I said that." },
        { n: "She didn't take it back. She folded the top of the bag over again, twice, along the old creases, and put her hands on it." },
        { s: 'miyeon-strangers', f: 'neutral', t: "Mrs. Kanemoto had them. She said nobody buys them in December but old women and Koreans. She said, which are you. I said both." },
        { n: "He came out at a quarter to seven, pink, with three bottles of coffee milk this time, one in each hand and one under his arm; and her mother stood up off the bench, slowly, a hand on the arm of it, and took one from him without being offered, and put her left hand on her hip, and drank it all in one go in the middle of the Strip, chin up, throat working, the way Mr. Goto said. Then she put the empty bottle in her husband's hand and sat down again.", sfx: 'cloth' },
        { n: "Her father looked at the empty bottle. He looked at Solar. Solar put her left hand on her hip and drank hers." },
        { s: 'taesang-strangers', f: 'neutral', t: "...Both of you. On the Strip. I'll never show my face in that front room again." },
        { place: 'Iwatodai Dorm · Kitchen', time: 'Evening', bg: 'iwatodaidorm-kitchen-night', music: 'tender' },
        { n: "The beans had been soaking since the morning, it turned out, in the dorm's biggest pot, under a cloth, on the back of the stove; her mother had bought them on Saturday and started them before anybody was up, and Fuuka had come down at seven to find the pot and lifted the cloth and put it back and gone and told Yukari, who'd told everybody, so that by the evening the whole dorm knew the Lees were making something and had found a reason to be somewhere else." },
        { ifFlag: 'dead.shinjiro', then: [
          { n: "It was his pot. Everything in that kitchen was his, still, the knives on the magnet strip and the ladle on its hook and the basin on the fridge, and nobody had moved any of it, and her mother had looked at the pot for a long time in the morning before she put the beans in it. She'd hardly known him. She'd been taken a month before he was, and the night he'd sent a pot of stew across the river to the long table, it had been for the fathers, and she hadn't been there to eat it." },
          { n: "She'd washed the pot before she used it. Then she'd washed it again." }
        ], else: [
          { n: "Shinjiro had come down at nine in the morning, Fuuka said, and stood in front of the pot with the cloth off for a long time, and then put the cloth back very carefully, square, and made his own breakfast at the other end of the counter without once touching the stove, the way you'd walk round a sleeping dog." }
        ] },
        { n: "Her mother sat at the corner of the table. Back to the wall. The whole room in front of her." },
        { n: "Her father was given the beans to mash. He was given the sieve and the wooden spoon and the cooked beans, soft, split, the color of old blood, and told to push them through, all of them, so the skins stayed behind; and he sat at the far end of the table with the sieve over the bowl and his sleeves rolled and did it, slowly, seriously, the spoon going round, as if he'd been handed something by a court and would be asked to account for every bean." },
        { n: "Her mother made the dough. Rice flour and hot water, worked with her fingers in a bowl until it went smooth and white and soft as an earlobe, the way Solar had seen Mrs. Bang do it every year at the long table in the kitchen at home while her mother stood at the window. And then she pinched a piece off the dough and rolled it between her palms into a ball the size of a marble, and set it on a floured plate, and pinched off another, and Solar sat down across from her and did the same." },
        { n: "White flour on both their hands. On her mother's cuffs, a little, where she'd pushed her sleeves up and they'd come down again. Solar looked at it and then didn't." },
        { n: "They rolled. The pot on the stove started, slowly, to smell of beans; the window over the sink fogged at the bottom; out in the lounge somebody laughed at the television and somebody else said *shh*. Her mother rolled one ball, and then the next, and set them down on the plate in rows, and her lips moved a little, and Solar realized she was counting.", sfx: 'plate' },
        { s: 'miyeon-strangers', f: 'neutral', t: "...One for each year. You eat as many as you are. And one more. For the year coming." },
        { s: 'solar', f: 'neutral', t: "I know, Eomma." },
        { s: 'miyeon-strangers', f: 'neutral', t: "I know you know. I'm telling you anyway. Mrs. Bang told you. I never did." },
        { n: "She rolled another one. And talked." },
        { ifFlag: 'eqx-ps-r2-scrub', then: [ // Dec 13 2026 (Kat's answers) (the September scrub, restored on its own path)
          { n: "That was the thing. Solar had learned it on a stool in the bathhouse in September with her back to her mother and her mother's hands busy: her mother talked when her hands were full and nobody's face was turned to her. She talked now with her eyes on the dough, rolling, rolling, the small white balls coming off her palms one after another as if they'd always been in there." }
        ], else: [
          { n: "That was the thing. Her mother talked when her hands were full and nobody's face was turned to her. She talked now with her eyes on the dough, rolling, rolling, the small white balls coming off her palms one after another as if they'd always been in there." }
        ] },
        { s: 'miyeon-strangers', f: 'neutral', t: "Your father asks people things now. Did you know." },
        { s: 'miyeon-strangers', f: 'neutral', t: "He asked an old man not to go to supper. He asked the pharmacist for a pin. He asked me, in the ward, the first morning, if it hurt." },
        { s: 'miyeon-strangers', f: 'neutral', t: "...Thirty years. He never once asked me if anything hurt. I thought he didn't want to know. He says he didn't want me to have to say." },
        { n: "At the far end of the table, the spoon stopped going round in the sieve. Then it started again." },
        { ifFlag: 'eqx-ps-r1-gate', then: [ // Dec 13 2026 (Kat's answers) (restored on the path where she asked at the gate)
          { s: 'miyeon-strangers', f: 'neutral', t: "I asked you. At the gate. When I came back. *Please.* I'd never said it to anybody. My mother didn't. I thought it was a word for people who'd run out of anything better." }
        ], else: [
          { s: 'miyeon-strangers', f: 'neutral', t: "And there's a word for asking. *Please.* I've never said it to anybody. My mother didn't. I thought it was a word for people who'd run out of anything better." }
        ] },
        { n: "She put a ball down on the plate. She didn't pinch off another. Her hands stayed on the table, white with flour, very still.", sfx: 'soft' },
        { s: 'miyeon-strangers', f: 'neutral', t: "...Down there. In the field. It said it too." },
        { s: 'miyeon-strangers', f: 'neutral', t: "In my voice. All the time. While we were sitting with our backs together. *Please. Please, Solar, come home. Please.* I could hear it. Over us. Saying it to nobody. A thousand times. Better than I say it. It said it the way I'd have said it, if I were somebody who could." },
        { ifFlag: 'eqx-ps-r2-scrub', then: [ // Dec 13 2026 (Kat's answers) (the September scrub, restored on its own path)
          { n: "The pot on the stove ticked. The window fogged a little higher. Solar's hands had stopped rolling and she hadn't stopped them; they'd stopped on their own, a half-made ball of white dough in her palm, and the whole of her back had gone cold under her shirt from the nape down, along the spine, the way it had gone cold on a stool in the bathhouse with a green mitt in her hand." }
        ], else: [
          { n: "The pot on the stove ticked. The window fogged a little higher. Solar's hands had stopped rolling and she hadn't stopped them; they'd stopped on their own, a half-made ball of white dough in her palm, and the whole of her back had gone cold under her shirt from the nape down, along the spine." }
        ] },
        { s: 'miyeon-strangers', f: 'neutral', t: "So now I want to say it. To you. And I open my mouth. {~And I don't know whose it is.~}" },
        { n: "She looked up. Across the table. At Solar. Straight, the way she looked at her in a doorway in the morning, shoes, hem, hands, face, has she eaten, has she slept, has she been crying; and she didn't look away from her daughter's face, and her own did nothing at all, and it was the most afraid Solar had ever seen her." }, // Dec 13 2026 (review) (one rank-1 version)
        { ifChoice: { [ASK]: 'yes' }, then: [
          r1v([ // Dec 13 2026 (Kat's answers) (she was on the river, in the field, or at the gate)
            { s: 'miyeon-strangers', f: 'neutral', t: "You said yes. On the river. And every night down there I heard it ask you again, in my voice, and I thought, she's already said yes, why is it still asking. What does it want with more." }
          ], [
            { s: 'miyeon-strangers', f: 'neutral', t: "You said yes. To your father, on that bench, with my end of it empty. He told me in the ward. And I thought of it down there, asking you every night in my voice, and I thought, she's said yes now, and it would still be asking. What does it want with more." }
          ], [
            { s: 'miyeon-strangers', f: 'neutral', t: "You said yes. At the gate, to my face. And I went down the hill thinking of it down there, asking you every night in my voice, and I thought, she's said yes now, and it would still be asking. What does it want with more." }
          ], [
            { s: 'miyeon-strangers', f: 'neutral', t: "You said yes. And every night down there I heard it ask you again, in my voice, and I thought, she's already said yes, why is it still asking. What does it want with more." }
          ])
        ], else: [ { ifChoice: { [ASK]: 'no' }, then: [
          r1v([ // Dec 13 2026 (Kat's answers) (she was on the river, in the field, or at the gate)
            { s: 'miyeon-strangers', f: 'neutral', t: "You told your father not to ask you. On the river. I was so angry with you. I was angry for a week." },
            { s: 'miyeon-strangers', f: 'neutral', t: "Then I heard it ask you down there a thousand times, and I thought, she was right. She was right. Something that asks that much wants something." }
          ], [
            { s: 'miyeon-strangers', f: 'neutral', t: "You told your father not to ask you. On that bench, with me gone. He told me in the ward, and I was so angry with you. I was angry for a week." },
            { s: 'miyeon-strangers', f: 'neutral', t: "Then I remembered it asking you down there a thousand times, and I thought, she was right. She was right. Something that asks that much wants something." }
          ], [
            { s: 'miyeon-strangers', f: 'neutral', t: "You told us not to ask you. At the gate. *Neither of you asks me things.* I was so angry with you. I was angry for a week." },
            { s: 'miyeon-strangers', f: 'neutral', t: "Then I thought of it asking you down there a thousand times, and of it coming out of my own mouth at that gate, and I thought, she was right. She was right. Something that asks that much wants something." }
          ], [
            { s: 'miyeon-strangers', f: 'neutral', t: "You told your father not to ask you. I was so angry with you. I was angry for a week." },
            { s: 'miyeon-strangers', f: 'neutral', t: "Then I heard it ask you down there a thousand times, and I thought, she was right. She was right. Something that asks that much wants something." }
          ])
        ], else: [
          r1v([ // Dec 13 2026 (Kat's answers) (she was on the river, in the field, or at the gate)
            { s: 'miyeon-strangers', f: 'neutral', t: "You told us it was yours. On the river. Going home. That you'd decide. I told your father you were right. I didn't believe it. I said it so he'd sleep." },
            { s: 'miyeon-strangers', f: 'neutral', t: "...I believe it now. Down there I heard what asking sounds like when it doesn't care what you decide." }
          ], [
            { s: 'miyeon-strangers', f: 'neutral', t: "You told your father it was yours. On that bench, with me gone. Going home. That you'd decide. He told me in the ward, and I told him you were right. I didn't believe it. I said it so he'd sleep." },
            { s: 'miyeon-strangers', f: 'neutral', t: "...I believe it now. Down there I heard what asking sounds like when it doesn't care what you decide." }
          ], [
            { s: 'miyeon-strangers', f: 'neutral', t: "You told us it was yours. At the gate. Going home. That you'd decide. I said, then choose, not for us. I only half believed it. I said it so your father would sleep." },
            { s: 'miyeon-strangers', f: 'neutral', t: "...I believe it now. Down there I heard what asking sounds like when it doesn't care what you decide." }
          ], [
            { s: 'miyeon-strangers', f: 'neutral', t: "You told us it was yours. Going home. That you'd decide. I told your father you were right. I didn't believe it. I said it so he'd sleep." },
            { s: 'miyeon-strangers', f: 'neutral', t: "...I believe it now. Down there I heard what asking sounds like when it doesn't care what you decide." }
          ])
        ] } ] },
        { choose: [
          { t: "It's yours. I'd know your voice anywhere, Eomma.", notes: 2, flag: 'eqx-ps-knew-voice', then: [ // Dec 13 2026 (review) (only one rank-1 version has her ask at the gate)
            { n: "Her mother looked at her for a long time." },
            { s: 'miyeon-strangers', f: 'neutral', t: "...Would you." },
            { n: "It wasn't an argument. It was a real question, the kind Solar could count on one hand the times she'd heard her mother ask, and it sat on the table between them in the flour; and Solar thought of a kitchen through a gap in a sliding door, and a woman at a stove on her toes, and a ring turned once, all the way round, at a sink, in a slice of glass over a door; and she didn't say anything. Her mother watched her not say it." },
            { s: 'miyeon-strangers', f: 'neutral', t: "No. You wouldn't. Nobody would. That's what it's for." },
            { n: "Then she picked up another piece of dough and began to roll it, and her hands were steady, and she said, without looking up, *but thank you*, which Solar had heard her say to Mrs. Bang perhaps twice." }
          ] },
          { t: "Then don't say it in the dark. Say it in the day, with the lights on, to my face. I'll be looking.", notes: 3, flag: 'eqx-ps-daylight', then: [
            { n: "Her mother's hands, on the table, closed. Slowly. Flour came up between her fingers." },
            { n: "She looked at Solar for a long time. Then she looked up, at the lamp over the table, the ordinary white kitchen lamp with a dead moth in the shade, as if she were checking it was on." },
            { s: 'miyeon-strangers', f: 'neutral', t: "...In the day. With the lights on." },
            { s: 'solar', f: 'serious', t: "To my face. It can't do your face. Not while I'm looking at it. {!I've seen it try.!}" },
            { n: "She hadn't meant to say the last part. It was out. Her mother heard it. Her mother heard all of it, Solar watched her hear it: a kitchen, a stove, a cardigan with a line down the back. She didn't ask. She'd never once in her life asked Solar what she'd seen." },
            { s: 'miyeon-strangers', f: 'neutral', t: "Then I'll ask you in the day. I'll still ask. I'm not finished asking." },
            { s: 'miyeon-strangers', f: 'neutral', t: "...But I'll ask you to your face." }
          ] },
          { t: "(Don't answer. Reach across the table and put your hands round hers, flour and all.)", notes: 2, then: [
            { n: "She put the half-made ball down. She reached across the table, slowly, from the front, the way they'd all learned, and put both her hands round her mother's, flour and all, white on white." },
            { n: "Her mother let her. Her hands were cold. They were always cold; they'd been cold at the top of every staircase Solar had ever come up. They stayed in Solar's hands on the table, in the flour, in the lamp, and neither of them said anything at all, and that was what they had always said best." },
            { n: "After a while her mother turned one of her hands over, inside Solar's, and held on. Not hard. Exactly as hard as you hold on to the rail of a ferry when you're not frightened, and want somebody to think you're not." }
          ] }
        ] },
        { place: 'Iwatodai Dorm · Kitchen', time: 'Late Night', bg: 'iwatodaidorm-kitchen-night', music: 'night', soft: true },
        { n: "The porridge took until eleven. Her father's beans went into the pot, smooth, dark, and her mother stirred them with the long wooden spoon standing at the stove, which she couldn't do for long, and then sitting on a stool beside it, which she could; and the balls went in last, all of them, the white ones going down into the red and then coming up again one by one as they cooked, floating, like something surfacing." },
        { ifFlag: 'dead.aigis', then: [
          { n: "She'd set out bowls on the counter in a row, one for everyone in the building, and Solar counted them without meaning to, the way you can't help counting things now, and it came out right. Which meant someone had told her. Someone had stood in this kitchen in the morning and said, quietly, *not that one, Mrs. Lee, she's not*, about a girl who'd never eaten anything anyway; and her mother had put that bowl back in the cupboard; and Solar didn't know which was worse, that someone had had to, or that it came out right.", sfx: 'plate' }
        ] },
        { n: "Her mother ladled it out. A bowl for her husband, first, which she'd never once done in Solar's life, because there had always been people; and then one for Solar, and she counted the white balls into it with the ladle, and Solar watched her lips move, and didn't count with her." },
        { n: "It was hot and thick and only a little sweet, the beans' own sweetness and nothing added; Solar had watched her not add anything. She ate them all. Every one. Her mother watched every spoonful go up and come down." },
        { s: 'miyeon-strangers', f: 'neutral', t: "...Good. Now the door." },
        { place: 'Iwatodai Dorm · Front Door', time: 'Late Night', bg: 'iwatodaidorm-front-winter', music: 'eerie' },
        { n: "Koromaru was across the inside of the front door, the way he lay every night now, his long body along the bottom of it and his chin on his paws. He lifted his head when her mother came into the hall with the bowl and the spoon, and looked at her, and his tail went once, twice, on the floor." },
        { n: "Her mother stood over him with the bowl. Then she said, in Korean, very politely, the way you'd address a man in a doorway, *excuse me*, and Koromaru looked at her for a long moment and got up and moved, three steps, and lay down again against the wall, and watched." },
        { n: "Her father opened the door. The cold came in all at once, white, smelling of nothing, and the street outside was empty under the one lamp and very still, and the dark beyond it was the ordinary dark of a winter night in a town with its shutters down. Her mother stepped out onto the top step in her house slippers with the bowl of red in one hand and the spoon in the other.", sfx: 'door-open' }, // Dec 13 2026 (review) (rank 6 can play in January)
        { ifEvent: 'eqx-1221', then: [
          { n: "The doorframe had four grooves in it now, from the height of Solar's shoulder down to her knee, long and pale and deep enough to lay a finger in, where something had come round unhurried and gone into the frame instead. The wood was still raw. Nobody had filled it. Her mother looked at it for a long time, standing on the step with the bowl, and didn't ask what it was." },
          { n: "Then she dipped the spoon, and painted round it. And then over it." }
        ] },
        { choose: [
          { t: "(Go out past her. Stand on the step below, facing her, between her and the street.)", notes: 3, then: [
            { n: "She went out past her mother, carefully, close to the frame, and down one step, and turned round, and stood there in the cold facing her, with her back to the street and the dark and the lamp, so that her mother could see her the whole time and nothing could be behind anybody but Solar." },
            { n: "Her mother looked at her over the bowl. She didn't say anything. She dipped the spoon." }
          ] },
          { t: "(Take the spoon from her. Do the other post yourself.)", notes: 2, flag: 'eqx-ps-painted-door', then: [
            { n: "She held her hand out. Her mother gave her the spoon, and kept the bowl, and held it out between them; and Solar dipped, and went to the far post, the one by the lamp, and painted the red on it, thick, from as high as she could reach down to her shoulder, the way Mrs. Bang had done it at the gate at home every year while Solar watched from the window with her mother." },
            { n: "She'd never done it. Neither of them had. Her mother watched her do it and her mouth did something at one corner, and put itself carefully back." }
          ] },
          { t: "(Hold the bowl for her. Stay in the doorway, beside her.)", notes: 2, then: [
            { n: "She took the bowl, and held it in both hands, warm, and stood in the doorway beside her mother, shoulder to shoulder, not quite touching, the way they'd stood at every gate, and her mother dipped the spoon and reached out into the cold." }
          ] }
        ] },
        { cg: 'eqx-red-beans' },
        { n: "Her mother painted the doorposts. Both sides, top to bottom, thick dark red on the old pale wood, slowly, carefully, the way she'd ice a cake for somebody she didn't like and wanted to impress; and her breath went up white in the lamp with every stroke, and her hands shook with the cold, and she didn't stop until it was done." },
        { n: "Then she stood on the top step and looked at it. The red on the white frame. The empty street. The lamp. Her husband in the hall behind her with his hand on the door, ready to shut it. Koromaru against the wall with his chin up, watching the street, his ears forward." },
        { s: 'miyeon-strangers', f: 'neutral', t: "...It's for people who believe in things." },
        { s: 'solar', f: 'neutral', t: "I know." },
        { s: 'miyeon-strangers', f: 'neutral', t: "Good. Then it's for us." },
        // CG: eqx-red-beans (in, art batch 206, Nov 29) — a dormitory's front door at night in winter, a slight woman in a cardigan and house slippers on the top step with her hair pinned up by one long black pin, painting thick dark red bean porridge onto the white doorframe with a spoon, a girl beside her holding the bowl, a white dog lying watchful inside the hall.
        { cg: null },
        { n: "Her father shut the door. Exactly as hard as you shut a door on a cold night to keep the heat in.", sfx: 'door-close' },
        { n: "At a quarter to twelve her mother said *go to bed, Solar, the hour*, and her father said *mm*, and the two of them went up the stairs together, her father a step behind and to the side, where she could see him; and Solar didn't go up. She sat down in the hall on the bottom stair, with Koromaru, who came and put his head on her knee, and waited." },
        { n: "At midnight the hall went red." },
        { n: "It went the way it always went. The lamp, the clock, the hum of the fridge through the kitchen door, all at once, and the color of everything gone over to the color of a cut. Upstairs, at the end of the third-floor hall, in a small room with a window over the street, two coffins would be standing side by side, facing the window, facing the door below. She didn't go up to look. She knew where they'd be." },
        { n: "She looked at the front door instead. At the red bean on the frame, gone in the red light the same color as the light, so that you couldn't tell any longer where her mother had painted and where she hadn't. It was all red. The whole door. It was only the light." },
        { n: "Koromaru lifted his head off her knee and looked at the door for a long time, his ears forward, very still. Then he sighed, the long sigh dogs give when they've decided something, and put his chin back down, and Solar put her hand on his head and kept the hour there on the bottom stair, with the door, and didn't once look away from it." }
      ] },

      // ───────────────────────── Rank 7 ─────────────────────────
      // Taejoon leads: the bathhouse's year-end scrub, the night before it shuts for New Year. After the tin (12/22), the wake
      // and Christmas; the mothers are back and in the dorm. Mr. Goto's drain, and what used to come on Mondays. He keeps
      // coming on Thursdays now because he wants to. Played after New Year (ifAfter 1/2) the walk home knows the mothers' table.
      { after: '12/28', title: '7: year-end', place: 'Iwatodai Strip · Bathhouse', time: 'Evening', music: 'tender', scene: [
        { bg: 'iwatodai-bathhouse' },
        { ifBefore: '12/29', then: [ // Dec 13 2026 (Kat's answers) (the rank is built on 12/28; a January play gets its own opening)
          { n: "The Strip had gone into the end of the year the way an old man goes into a cold bath: slowly, complaining, all at once. Pine and bamboo stood bound in straw at the doors of the shops that still bothered. The bookshop's shutter was already down with a paper on it in brush. The takoyaki man had gone home to Osaka for the holiday and left his stall roped in blue tarpaulin, and the wind came down the Strip and found the tarpaulin and played it like a drum, slowly, all evening, as if nobody had told it to stop." },
          { n: "There was a paper on the bathhouse door too. Big careless characters in black, the brush pressed so hard it had torn the paper at the end of each stroke. *Closed 29th to 3rd. Year-end cleaning. Happy New Year. Goto.*" },
        ], else: [
          { n: "The Strip had come out of the new year the way an old man comes out of a cold bath: slowly, complaining, all at once. The pine and bamboo were coming down off the doors of the shops that had bothered. The bookshop's shutter was down early with a paper on it in brush. The takoyaki man was back from Osaka and hadn't untied the blue tarpaulin from his stall yet, and the wind came down the Strip and found the tarpaulin and played it like a drum, slowly, all evening, as if nobody had told it to stop." },
          { n: "There was a paper on the bathhouse door too. Big careless characters in black, the brush pressed so hard it had torn the paper at the end of each stroke. *Closed tonight. Year-end cleaning, late. Goto.*" }
        ] },
        { n: "Her mother was on the bench. A hand's width off the back. Scarf to the jaw, the long pin through her knot, Mitsuru's gloves on her lap where she carried them and never wore them; and on her feet, a pair of plain black shoes from the mall, too new, the leather still stiff and shining. The bridge shoes were gone. Solar had stood in the boarding house's genkan after the solstice and looked at the three clean shapes they'd left in the dust, and her father had walked past them in his outdoor shoes, and nobody had said a word about it since." }, // Dec 13 2026 (review) (rank 7 can play in January)
        { n: "Haechan was on the bench beside her. Not close. At the far end, slouched, his hands in his jacket and his chin in his collar, talking in Korean, low and steady, about nothing: a dog he'd once had to walk for a man at the fish market, and how it had pulled him the whole length of the harbor to a bin and then sat down in front of the bin and refused to leave. Her mother wasn't laughing. Her mouth was doing the thing it did instead." },
        { s: 'haechan', f: 'neutral', t: "Sol. Twos. I'm the two. Abeonim's inside. He's been inside since four." },
        { s: 'solar', f: 'surprised', t: "Since *four*? They're closed." },
        { s: 'miyeon-strangers', f: 'neutral', t: "He's scrubbing." },
        { n: "She said it to the curtain over the men's door, the way she said everything she didn't want looked at." },
        { ifBefore: '12/29', then: [ // Dec 13 2026 (Kat's answers) (a January play: the scrub is late this year)
          { s: 'miyeon-strangers', f: 'neutral', t: "The old man does the whole bath himself at the end of the year. Every year since his wife. Your father asked him last week if he could help." }
        ], else: [
          { s: 'miyeon-strangers', f: 'neutral', t: "The old man does the whole bath himself at the end of the year. Every year since his wife. This year he couldn't face it until now. Your father asked him if he could help." }
        ] },
        { s: 'miyeon-strangers', f: 'neutral', t: "...He asked a man if he could scrub his floor. In Japanese. Thirty years, I never once saw him pick up a cloth." },
        { s: 'haechan', f: 'smirk', t: "I offered. I got told I'd do it wrong. By both of them. In two languages." },
        { n: "Her mother looked at the door a moment longer. Then at Solar." },
        { s: 'miyeon-strangers', f: 'neutral', t: "Go in. He won't say he wants you. Go in anyway." },
        { place: "Iwatodai Strip · Bathhouse · Men's Side", time: 'Evening', bg: 'eqx-sento-mens-drained', music: 'tender', soft: true },
        // BG: eqx-sento-mens-drained — the men's side of an old neighborhood bathhouse closed for cleaning: the big tiled pool drained to the bottom, a faded mural of Mount Fuji over it, low stools stacked, buckets and deck brushes, bare bulbs, steam gone and the tiles wet and gleaming.
        { n: "It was strange to see it empty. The front room with its cushions stacked and the go board pushed against the wall and the television off for the first time Solar had ever seen it, a black square on its shelf; and then through the curtain, the men's side with nobody in it, and no steam, so that for the first time she could see the whole of the mural over the pool: Mount Fuji, enormous and blue and faded to the color of a vein, with a sea under it full of little white boats." },
        { n: "The pool was drained. It was much deeper empty than it looked full, waist-deep on a man, a long tiled box with steps at one end, wet and gleaming under the bare bulbs. Mr. Goto stood in the bottom of it in white rubber boots to the knee and a towel round his head, shouting." },
        { s: 'goto', f: 'neutral', t: "{^No! In circles! Small circles!^} You're not painting a fence. Small. Like this. Like you're washing a baby." },
        { n: "Her father was on his knees on the tiles at the far end with his trousers rolled to the knee and his shirt off, in his undershirt, his reading glasses pushed up into his gray hair, a deck brush in both hands. He was going in small circles. He'd clearly been going in small circles for some time. His arms were red to the elbow and there was a stripe of something gray across his forehead where he'd wiped it with the back of a wrist.", sfx: 'scratch' },
        { n: "He looked up when she came through the curtain. He didn't stop scrubbing." },
        { s: 'taesang-strangers', f: 'neutral', t: "...Shoes off." },
        { s: 'goto', f: 'neutral', t: "Ha! The daughter! Good. Boots by the door, the small ones are my wife's, nobody's worn them in eleven years, they won't mind. Take a brush. Not that one. That's the good one. He gets the good one, he asked first." },
        { n: "So she took her shoes off, and her socks, and put on a dead woman's white rubber boots, which fit, and took a brush that wasn't the good one, and climbed down the steps into the empty pool, and scrubbed.", sfx: 'steps-concrete' },
        { n: "It was hard work, and stupid, and wonderful. The cold in the tiles came up through the boots. The brushes rasped. Mr. Goto walked the bottom of the pool from end to end like a man inspecting a ship, pointing with a hook on a pole at places they'd missed, and told them, without stopping, about every year-end cleaning he'd done in that bath since nineteen sixty-four: the year the boiler blew, the year his wife found a goldfish in the overflow and kept it for nine years in a bowl on the counter, the year the Emperor died and nobody came for a week. Her father said *mm* at the right places. Once he said *a goldfish?* in Japanese, and Mr. Goto was so delighted to be asked that he stopped walking and told the whole thing again from the beginning." },
        { n: "Solar watched her father's back while he worked. The broad back in the undershirt, bent, the brush going round. In the other life she'd seen that back go up the stairs at home at three in the morning and never once seen it bend over anything but a desk. He'd asked for this. He'd asked a man if he could kneel on his floor." }, // Dec 13 2026 (review) (matches the line above)
        { s: 'goto', f: 'neutral', t: "He asks me things now. Did you know? Every week a new thing. Can I help with the boiler. Can I carry that. Where do you buy good tea. A man shouldn't start asking so late in life. It's not decent. It's like seeing your doctor in his pajamas." },
        { s: 'taesang-strangers', f: 'neutral', t: "...I'll stop." },
        { s: 'goto', f: 'neutral', t: "Don't you dare. I've nobody else to say no to." },
        { n: "Then he went to the drain." },
        { n: "It was at the deep end, under the mural, a square iron grate set into the tiles, black with age, the size of a floor cushion. Mr. Goto fitted his hook into it, and braced his rubber boots, and heaved; and her father put down his brush and came and took the other side of it without being asked, and they lifted it out together and laid it on the tiles with a clank that went all round the empty room.", sfx: 'clang' },
        { n: "Under the grate there was a trap. A square stone well a hand deep, where the water went before it went wherever water went." },
        { n: "It was full. Packed. To the lip. With something white." },
        { n: "Not soap. Solar knew what soap scum looked like; there'd been a ring of it round the whole pool, gray, and they'd scrubbed it off. This was white. Fine and white and pale, packed down hard where the water had settled it and gone, so that it had set like plaster, like rice water left in a pan for a week; and where Mr. Goto's hook broke the crust of it, it was soft underneath, and dry, and a little of it lifted on the cold air off the tiles and drifted, and settled." },
        // CG: eqx-year-end — the drained men's pool of an old Japanese bathhouse under bare bulbs, a faded mural of Mount Fuji above it; a bald old man in white rubber boots and a towel round his head (Mr. Goto) holding up a heavy iron drain grate on a hook, a gray-templed Korean man in an undershirt with his trousers rolled (Taejoon) kneeling at the open drain, a girl in borrowed white rubber boots with a deck brush (Solar) standing very still behind them; the drain packed with something fine and white.
        { cg: 'eqx-year-end' },
        { s: 'goto', f: 'neutral', t: "Ah. That. Women's side's worse. Wait till you see the women's side." },
        { n: "He said it the way you'd say the roof leaked. He leaned on his hook and looked down into it, pleased, almost, the way old men are pleased by any trouble they've seen before." },
        { s: 'goto', f: 'neutral', t: "The lady from the boarding house. Up the hill. Mondays, when I'm shut. She came to the side door in the spring and asked could she bathe after hours, she liked it hot and nobody looking. Polite as you like. Who says no to that." },
        { s: 'goto', f: 'neutral', t: "Every Monday. Since April. And every Tuesday morning, this. Women's side and men's both, though I never once saw her go in the men's. Bakers. Flour gets into everything. My wife was the same with her dye." },
        { n: "Nobody in the pool moved." },
        { n: "Solar stood in the dead woman's boots and felt the cold come up out of the tiles into her shins, and into her knees, and keep coming. Every Monday. In the hot water with nobody looking. She thought of a back opened down the middle like a coat, and the coat being taken off, after hours, in the steam, under Mount Fuji, by somebody who liked it hot; and the water running off whatever was underneath, down the length of the pool, to the drain. And the old man in the morning with his hook. *Bakers.*" },
        { n: "Her father had gone very still on his knees by the trap. He was looking at his own hands. They were white to the wrist with it, where he'd steadied the grate. He didn't wipe them. He held them out a little from his body, palms up, the way you'd hold your hands if you'd been told not to touch anything else until you'd washed." },
        { s: 'goto', f: 'neutral', t: "Hasn't been since the solstice. Gone away, they say. Left her gate open and gone. You were all up there, weren't you, Lee-san. All that summer. You'd know her. Kind woman. She always asked after my knees." },
        { choose: [
          { t: "She wasn't kind, Goto-san. She only knew what to ask.", notes: 2, flag: 'eqx-ps-told-goto', then: [
            { n: "Mr. Goto looked at her for a long time, leaning on his hook. His small sharp eyes went over her face the way they went over a board when somebody had made a move he hadn't expected and he was deciding whether it was clever or a mistake." },
            { s: 'goto', f: 'neutral', t: "...I know." },
            { s: 'goto', f: 'neutral', t: "I'm old, child, I'm not stupid. Eighty-one years. I never once saw her shadow on the tiles. I've got a light right over that door; everybody throws a shadow coming in under it. I used to stand and watch for it. Then I'd tell myself I was a silly old man, and run her bath." },
            { s: 'goto', f: 'neutral', t: "She asked me to supper too. Every week. And then your father came along and asked me first." },
            { n: "He looked at her father, kneeling on the tiles with his white hands held out. Her father didn't look up." }
          ] },
          { t: "(Say nothing. Let Appa answer him.)", notes: 2, flag: 'eqx-ps-left-goto', then: [
            { n: "She said nothing. She looked at her father. After a while he looked up, from the bottom of the pool, at the old man with the hook." },
            { s: 'taesang-strangers', f: 'neutral', t: "...She was kind to my wife. For a month." },
            { n: "He said it exactly the way he'd have read out a figure in a meeting: correct, complete, and nothing in it anyone could hold him to. Mr. Goto looked at him for a long time. Then he nodded, slowly, as if he'd been told something quite different, and understood it." }
          ] },
          { t: "She's gone. She won't come back. You can lock the side door now.", notes: 2, flag: 'eqx-ps-gone-goto', then: [
            { s: 'goto', f: 'neutral', t: "Lock it? I've never locked it. Sixty years. Who'd come in a bathhouse to steal? The towels?" },
            { n: "He laughed his short dry bark. Then he stopped, and looked at the drain, and at her, and at her father's hands; and something went across his face, quick, and was put away." },
            { s: 'goto', f: 'neutral', t: "...Tuesday I'll get a bolt. Lee-san can carry it. He likes carrying." }
          ] }
        ] },
        { cg: null },
        { n: "Her father got up off his knees. He went to the tap at the end of the pool and washed his hands, a long time, with the yellow soap, to the elbow, twice, the way surgeons do it in films, and dried them on the towel round his neck, and came back. Then he knelt down at the trap again with a flat scraper from Mr. Goto's bucket, and began to dig it out.", sfx: 'drip' },
        { n: "Nobody told him to. Nobody stopped him. He dug it out in slabs into a bucket, steadily, the way he'd salted cabbages, the way he'd mashed beans through a sieve: as if he'd been handed something by a court and would be asked to account for every grain. When the bucket was full Solar carried it up the steps and out to the yard behind the boiler house and tipped it into the drain there, and came back, and he'd filled the next. It took four buckets. Mr. Goto boiled the big kettle on the boiler and poured it down the trap, three times, and the steam came up white and smelled of nothing at all." },
        { n: "Then they put the grate back. The two men together, without a word, and it went into its square with the same clank as before, and the empty room took it and gave it back." },
        { place: 'Iwatodai Strip · Bathhouse · Front Room', time: 'Evening', bg: 'eqx-sento-front', music: 'night', soft: true },
        { n: "Afterward Mr. Goto ran the small tub in the back for the two of them, the family one, because a man who'd scrubbed a bath didn't go home dirty from it; and her father went in first and came out pink and wet-combed and fogged, the way he came out every Tuesday and Friday, and stood in the front room wiping his glasses on his towel, and then put them on and saw the go book open on the low table where Solar had been looking at it." },
        { n: "The last line was today's. *Goto. Lee.* And who won, which was Goto. And in the margin, where there'd been numbers going up since September, and then a flat ruled stroke, and then the character for *home*, there was nothing. Beside every game since the solstice. Nothing at all. A clean white margin, game after game, all the way down." },
        { s: 'solar', f: 'sad', t: "You stopped writing in the margin." },
        { s: 'taesang-strangers', f: 'neutral', t: "...There's nothing to count." },
        { n: "He said it as if that were good news, and as if he were still deciding whether it was." },
        { n: "Mr. Goto came out from behind the counter with three bottles of coffee milk, one in each hand and one tucked under his chin, and handed them round, and they stood in the front room of the closed bathhouse at eight o'clock at night, three people with their left hands on their hips, and drank them all at once, the way it counted." }, // Dec 13 2026 (review) (rank 7 can play after 12/28)
        { ifBefore: '12/29', then: [ { s: 'goto', f: 'neutral', t: "Thursday, then. After the holiday. Or not." } ], else: [ { s: 'goto', f: 'neutral', t: "Thursday, then. Or not." } ] }, // Dec 13 2026 (Kat's answers) (the holiday is over on a January play)
        { n: "Her father put his empty bottle in the crate, label out.", sfx: 'clink' },
        { s: 'goto', f: 'neutral', t: "You don't have to, you know. Come Thursdays. I'm not a fool. I know why you started. There's no supper up that hill now to keep me from. You can stop losing to me." },
        { n: "Her father didn't say anything for a while. He stood with his hand on the crate. Solar watched his face do nothing, the long careful nothing he did at home across a board when he was deciding which of three moves to make and had already decided and was letting the other man think he hadn't." },
        { s: 'taesang-strangers', f: 'neutral', t: "...I'll come Thursday." },
        { s: 'goto', f: 'neutral', t: "Why? Nobody's asking you now." },
        { s: 'taesang-strangers', f: 'neutral', t: "That's why." },
        { n: "Mr. Goto stared at him. Then he barked, the short dry laugh, so loud it came back off the black television; and he hit her father on the arm with the flat of his hand, hard, the way you'd hit a man who'd just made a joke you'd have liked to make yourself, and went off through the curtain still laughing, saying *that's why, that's why, he says*, to nobody." },
        { place: 'Iwatodai Strip · Bathhouse', time: 'Night', bg: 'iwatodai-strip-night', music: 'night' },
        { n: "Outside, the wind had dropped and the tarpaulin on the takoyaki stall hung still. Haechan was on his feet by the bench with his scarf gone; it was round her mother's neck now, over her own, so that she had two, and looked put out about it, and was keeping it." },
        { n: "Her mother stood up when the men's curtain moved. She looked at her husband for a long moment, pink in the streetlight, his hair wet, his sleeves still damp to the elbow, and her nose did something very small.", sfx: 'cloth' },
        { s: 'miyeon-strangers', f: 'neutral', t: "...You smell of the bath." },
        { s: 'taesang-strangers', f: 'neutral', t: "I was in the bath." },
        { s: 'miyeon-strangers', f: 'neutral', t: "You smell of somebody else's bath." },
        { n: "She didn't ask what that meant. She looked at his hands instead, at the red to the elbow, at the clean scrubbed nails; and then she took one of them, the right one, in both of hers, bare, and turned it over in the streetlight, the palm and the back, as if she were checking a coat for stains before it went in the wardrobe. Then she let it go. Then she put her arm through his, which Solar had never once seen her do on a street in her life." },
        { ifFlag: 'eqx-ps-river-cakes', then: [
          { n: "On the walk home he said, without looking at anybody, *I threw hers in the river. In October. The ones she gave me for your mother.* And then, after a few more steps, *they didn't float*, and her mother's arm tightened on his, and nobody said anything else about it." }
        ] },
        { ifFlag: 'eqx-ps-ate-cake', then: [
          { n: "On the walk home he said, without looking at anybody, *you ate one. In October. In front of me. So I'd see.* And then, after a few more steps, *I should have knocked it out of your hand*, which was the most he'd ever said about a thing he should have done." }
        ] },
        { ifAfter: '1/2', then: [
          { n: "They went up the hill in a row, the four of them, at her mother's pace. Her mother talked, a little, the way she did now when her arm was through something: about the dining table at the dorm, where the three of them sat up at night, the mothers, because none of them could sleep in a bed yet and it was easier not to sleep together; about the lamp Solji wouldn't let anyone turn off, and Mrs. Kim upright in her chair with a blanket over her knees, falling asleep mid-sentence and waking up and finishing it; about a notebook.", sfx: 'steps-concrete' },
          { s: 'miyeon-strangers', f: 'neutral', t: "We're writing something down. Before we lose the rest of it. You'll see. Not yet." }
        ], else: [
          { n: "They went up the hill in a row, the four of them, at her mother's pace. At the corner by the konbini her father stopped under the streetlight and looked back down the Strip at the bathhouse, dark now, the paper on its door a pale square. Then he looked up the hill the other way, toward where the boarding house was, which nobody in the family looked toward if they could help it.", sfx: 'steps-concrete' },
          { s: 'taesang-strangers', f: 'neutral', t: "...New Year at the shrine. All of us. Mitsuru says sixes." },
          { s: 'haechan', f: 'neutral', t: "We're five with Yunjin. We'll borrow Ken. Ken comes with a dog, that's six and a half." }
        ] },
        { n: "At the dorm, her father held the door for all of them, and went in last, and took his shoes off in the genkan, and set them side by side, toes to the door, the way the bridge shoes had stood in a house that had nobody in it now; and then, after a moment, turned them round the other way.", sfx: 'door-open' }
      ] },

      // ───────────────────────── Rank 8 ─────────────────────────
      // Miseon leads: the tale book (shared canon with parents-runners / parents-hoax rank 8). The mothers sit up at the dorm
      // dining table at night; each is writing her third of the tale back down from what Solar told them on 1/1. Miseon's is
      // the middle, in Korean: the door, the hand, the tree by the well, the little sister who answers. After the Kept and the
      // ward (reads eqx-kept-yunjin). Reads eqx-ny-told-tiger / eqx-ny-skipped-tiger (neither: they're writing from nothing),
      // eqx-ps-daylight, asks.parents-strangers, ifAfter 2/4 (the paper-plate mask on the shoe shelf).
      { after: '1/25', title: '8: the middle', place: 'Iwatodai Strip · Bathhouse', time: 'Evening', music: 'tender', scene: [
        { bg: 'iwatodai-bathhouse' },
        { n: "January on the Strip was the color of a knife. The New Year pine had come down off the doors, and what was left was the plain cold under a sky so clear it looked thin, and the bathhouse chimney's steam went straight up in a white rope and was taken apart at the top by a wind nobody at street level could feel." },
        { n: "Her mother was on the bench with a notebook on her knees." },
        { ifFlag: 'eqx-bd-taejoon-stirred', then: [ // Nov 28 2026 (sweep 2): remembered
          { n: "She moved along the bench when Solar came, the inch she never used to move, so their shoulders would touch. She'd done it since the kitchen on the eighth, since the soup and the spoon going round under both their hands. She didn't seem to know she did it. Solar wasn't going to tell her." }
        ] },
        { ifFlag: 'eqx-bd-taejoon-carried', then: [ // Nov 28 2026 (sweep 2): remembered
          { n: "Her left side was still held a little stiff, the way it had been on the eighth, carrying his soup across the kitchen in both hands and letting nobody else. She'd done it. Every step. Solar had walked beside her with her hands out the whole way, and her mother had told her afterward, not looking at her, that she'd known they were there." }
        ] },
        { n: "A plain school notebook, the cheap kind from the school store, a blue cardboard cover with a white label on it where you'd write your name and class, and nothing written there. Her bare hands were folded on top of it. Mitsuru's gloves were in her coat pocket; Solar could see the fingers of one of them sticking out over the edge, empty, like something waving." },
        { n: "Solar sat down beside her, in her eyeline, slowly. Her mother looked her over, shoes, hem, hands, face, the way she always did, and stopped on her face this time, and stayed there longer than usual.", sfx: 'soft' },
        { s: 'miyeon-strangers', f: 'neutral', t: "You haven't slept." },
        { s: 'solar', f: 'sad', t: "Nobody's slept, Eomma." },
        { s: 'miyeon-strangers', f: 'neutral', t: "I know nobody's slept. I'm talking about you." },
        { ifFlag: 'eqx-kept-yunjin', then: [
          { n: "She looked down the Strip, at nothing. Then she said, to the street:" },
          { s: 'miyeon-strangers', f: 'neutral', t: "I sat with Yunjin today. At the ward. Her arm." },
          { n: "She didn't say any more about the arm. She didn't need to. Solar had seen it on the twenty-first, white to the shoulder, the pale lines still running through it under the skin like a map of rivers." },
          { s: 'miyeon-strangers', f: 'neutral', t: "She can't peel an orange with one hand. So I peeled them. She ate five. She talked the whole time about nothing, the way she does in my kitchen at home, about some boy at the studio and a song. And then she stopped in the middle and said, *Eomeoni, I was so happy in there. Is that terrible.*" },
          { s: 'miyeon-strangers', f: 'neutral', t: "I said yes. It's terrible. Eat your orange." },
          { n: "Her mouth did the thing at one corner, and put itself back. Solar knew exactly how Yunjin had laughed." }
        ], else: [
          { n: "She looked down the Strip, at nothing." },
          { s: 'miyeon-strangers', f: 'neutral', t: "We sat on the bench at the ward again. The three of us. Under the window. For the others' children, this time. Nobody asked us to. It's where we sit, in that building. We sat there until they turned the lights down." },
          { s: 'miyeon-strangers', f: 'neutral', t: "...They came out of that field smiling. Mrs. Kim saw them. She won't stop saying it." }
        ] },
        { n: "The men's curtain moved and her father came out, pink, fogged, with two bottles. He saw the notebook on his wife's knees and stopped on the step, and wiped his glasses on his towel for longer than they needed; and then he handed Solar her bottle and sat down on the far end of the bench and drank his own, alone, without the hand on the hip, and didn't say anything at all, the way a man doesn't say anything when he's been told by his wife at breakfast that this evening is not his.", sfx: 'cloth' },
        { s: 'miyeon-strangers', f: 'neutral', t: "Come. Not here. It's for the table." },
        { place: 'Iwatodai Dorm · Dining Room', time: 'Late Night', bg: 'iwatodaidorm-diningroom-night', music: 'night' },
        { n: "The mothers' table was the end of the long dining table nearest the kitchen, under the lamp. It had been theirs since the second of January. Nobody had decided it. The three of them had simply been found there one morning by Fuuka, who came down at six, sitting where they'd sat all night with cold cups in front of them, and the next night they were there again, and the night after that; and the house, which had learned this year how to make room for things without talking about them, made room." },
        { n: "They couldn't sleep in beds yet. That was all it was, and it was everything. Mrs. Kim slept sitting up now or not at all. Solji couldn't lie on her back, and couldn't sleep with a light off anywhere in the building, and the lamp over the table was the one nobody was allowed to touch. And her mother didn't sleep much anyway, and never had, and had found that it was easier not to sleep in company." },
        { n: "Solji was already there, at eleven, at the end, in a cardigan buttoned wrong, with the lamp tipped round to face her, because she couldn't be in a room now without the light full on her. Mrs. Kim was upright in the armchair someone had carried in from the lounge, a blanket over her knees and a pencil behind her ear, her own planner open on the blanket at a page of nothing but crossings-out. Three cups. Barley tea. The pot under a tea towel to keep warm." },
        { s: 'kim-mom', f: 'happy', t: "She brought her! Good. Sit, Solar, sit, not there, that's Solji's draft, there. Your mother won't let us see her pages till you've seen them. She's very strict. She marks us." }, // Dec 13 2026 (Kat's answers) (American spelling)
        { s: 'solji-runners', f: 'neutral', t: "She does. She gave me a check mark yesterday. I almost cried." },
        { n: "Her mother sat down in her place, which was the corner, back to the wall, the whole room in front of her, and put the notebook on the table under the lamp, and opened it.", sfx: 'soft' },
        // CG: eqx-tale-book-three — late at night at the end of a long dormitory dining table under one lamp, three women in cardigans writing in one open school notebook (Miseon, slight and very straight, with a long black pin through her hair, in the corner with her back to the wall; Solji at the other end with the lamp turned toward her; Mrs. Kim, upright in an armchair with a blanket over her knees), and a girl (Solar) leaning in between them to read; three cups of barley tea and a teapot under a tea towel.
        { cg: 'eqx-tale-book-three' },
        { n: "Three hands. Solar knew all three before she read a word." },
        { n: "The first pages in English, in Solji's round, generous, slanting hand, the hand that had written *Love, Mom* on a decade of lunch-bag napkins in another life, with little drawings in the margin of hills, and a basket, and a woman walking. The last pages in Korean, big and blunt and fast, the pencil pressed hard, with small neat Japanese in the margins where Mrs. Kim had tried a word one way and then another. And in the middle, in a narrow careful Korean that leaned very slightly forward, like somebody walking into a wind, her mother's." },
        { ifFlag: 'eqx-ny-told-tiger', then: [
          { s: 'miyeon-strangers', f: 'neutral', t: "You told it on the steps. At New Year. All of it. I wrote down what you said that night, everything I could keep. The other two did theirs." },
          { s: 'miyeon-strangers', f: 'neutral', t: "...Mine's wrong. I can see it's wrong. I can't see where." }
        ], else: [ { ifFlag: 'eqx-ny-skipped-tiger', then: [
          { s: 'miyeon-strangers', f: 'neutral', t: "You told it on the steps. At New Year. You left something out. I knew you did. I said so." },
          { n: "She turned a page. And another. In the middle of her middle, two whole pages with nothing on them. Not crossed out. Not torn. Left, clean, the way you'd leave a chair at a table for someone who wasn't coming.", sfx: 'page' },
          { s: 'miyeon-strangers', f: 'neutral', t: "Solji says leave it. Mrs. Kim says ask. I said I wouldn't ask you anything at this table. So I'm not asking. I'm showing you a page." },
          { s: 'solji-runners', f: 'sad', t: "I said leave it because she left it out for a reason. She's always had reasons. Even at nine." },
          { s: 'kim-mom', f: 'neutral', t: "And I said there's no story with a hole in the middle. Something chases them up that tree. You don't climb a tree for nothing." }
        ], else: [
          { s: 'miyeon-strangers', f: 'neutral', t: "We're writing it from nothing. The three of us. What we can find. It's like finding a room in the dark by the furniture." },
          { s: 'miyeon-strangers', f: 'neutral', t: "...Mine's mostly holes." }
        ] } ] },
        { cg: null },
        { n: "Her mother put her finger on the first line of her part and read it. Not aloud, the way she'd read to a room. Low, the way she'd read at the side of a bed with the lamp off, in the voice that Solar had not heard read anything in fourteen years and had thought she'd forgotten." },
        { s: 'miyeon-strangers', f: 'neutral', t: "*The brother and the sister waited for their mother. It got dark. Then there was a knock.*" },
        { s: 'miyeon-strangers', f: 'neutral', t: "*Open the door. It's only me.*" },
        { n: "Mrs. Kim had stopped smiling. Solji had her cup in both hands under her chin and wasn't drinking it." },
        { s: 'miyeon-strangers', f: 'neutral', t: "*And the brother said, Show us your hand.*" },
        { n: "She stopped. She looked at the line for a while." },
        { s: 'miyeon-strangers', f: 'neutral', t: "...That's asking too. I never noticed. The boy asks. Show us your hand. And it does. Through the gap in the door. And it's covered in hair." },
        { s: 'miyeon-strangers', f: 'neutral', t: "*I've been working in the fields, it says. My hands are rough.* And they want so much to believe it." },
        { n: "Her hand on the page had pulled itself in a little, into her sleeve, the way it did now whenever anyone at the dorm came into a room in gloves; and Solar saw Solji see it, and saw Solji put her own hand on the table beside it, flat, bare, not touching, the way Haechan put his hand on a counter." },
        { s: 'miyeon-strangers', f: 'neutral', t: "Then they go out the back. They climb the tree. The tree by the well." },
        { n: "She stopped again. Her finger had stopped on a word. *우물.* Well." },
        { s: 'miyeon-strangers', f: 'neutral', t: "There was always a well. In every telling. My mother had a well in it. I never once thought about why." },
        { s: 'solar', f: 'serious', t: "So it could see them. In the water. It can't see them up the tree. It sees them in the well." },
        { n: "Nobody said anything. Mrs. Kim put her hand flat on her own breastbone, the way you'd hold a door shut from the inside." },
        { s: 'miyeon-strangers', f: 'neutral', t: "...Yes. It sees them in the water. And it laughs. And it asks." },
        { s: 'miyeon-strangers', f: 'neutral', t: "*How did you get up there?*" },
        { n: "She turned the page. Her writing went on, narrower, more careful, leaning harder into its wind.", sfx: 'page' },
        { s: 'miyeon-strangers', f: 'neutral', t: "The boy lies. *Rub oil on your hands and climb.* So it slips. Good boy." },
        { s: 'miyeon-strangers', f: 'neutral', t: "And then the little one. The sister. It asks her too. Nicely. And she tells it." },
        { s: 'miyeon-strangers', f: 'neutral', t: "*Use the axe. Cut steps in the trunk.*" },
        { n: "She put the pencil down. She put both hands flat on the table on either side of the notebook." },
        { s: 'miyeon-strangers', f: 'neutral', t: "Why does she tell it." },
        { n: "It wasn't to the table. It was to Solar. Straight, the way she'd looked at her across the flour; and Solji and Mrs. Kim went very quiet in the lamp, the way you go quiet at a table when two people at it have stopped talking to anybody else." }, // Dec 13 2026 (review) (rank 6 can play in January)
        { s: 'miyeon-strangers', f: 'neutral', t: "I told this to you every year of your life and I never once asked. Every child knows the brother is right. The brother lies to it. Why does the little one tell it the truth. It's going to eat them." },
        { s: 'solar', f: 'serious', t: "...Because it asked, Eomma." },
        { n: "Her mother looked at her for a long time." },
        { s: 'solar', f: 'sad', t: "Because it asked so nicely. Because it was standing at the bottom of the tree in her mother's clothes. Because she was little, and she'd been taught that when someone asks you something you answer." },
        { ifChoice: { [ASK]: 'yes' }, then: [
          { s: 'miyeon-strangers', f: 'neutral', t: "...Your father asked you. And you answered." }, // Dec 13 2026 (review) (rank 1 may be the bench or the gate)
          { n: "She didn't say anything else. She didn't need to. Solar felt the place under her ribs where the yes was and didn't press on it this time. It was there. It hurt by itself." } // Dec 13 2026 (review) (rank 1 may be the bench or the gate)
        ], else: [ { ifChoice: { [ASK]: 'no' }, then: [
          { s: 'miyeon-strangers', f: 'neutral', t: "...And you didn't. You told your father not to ask. I was so angry with you." }, // Dec 13 2026 (review) (rank 1 may be the bench or the gate)
          { s: 'miyeon-strangers', f: 'neutral', t: "You were the brother. I didn't know." }
        ], else: [
          { s: 'miyeon-strangers', f: 'neutral', t: "...And you didn't. You said it was yours to decide. You didn't lie to us and you didn't answer us. I didn't know there was a third thing." }, // Dec 13 2026 (review) (rank 1 may be the bench or the gate)
          { s: 'miyeon-strangers', f: 'neutral', t: "It's not in the story. There's no third child." }
        ] } ] },
        { ifFlag: 'eqx-ps-daylight', then: [
          { n: "Her mother looked up, at the lamp over the table, the ordinary white lamp with the moth still dead in its shade, as if checking it was on. It was on. It was always on, now." },
          { s: 'miyeon-strangers', f: 'neutral', t: "The lights are on. I can see your face. So I'll ask you one thing, here, where you said." },
          { s: 'miyeon-strangers', f: 'neutral', t: "...Is it at the bottom. Still. The thing that wore me." },
          { s: 'solar', f: 'serious', t: "Yes." },
          { n: "Her mother nodded, once, as if she'd been told the price of something and found it fair." },
          { s: 'miyeon-strangers', f: 'neutral', t: "Then I'll write the well deep." }
        ] },
        { n: "She picked the pencil up again and held it out. Not to Solar's hand. She laid it down on the open notebook, across the little sister's line, and took her own hand away, and folded it with the other in her lap.", sfx: 'set-down' },
        { choose: [
          { t: "(Leave the sister's line as it is. Write under it: because it asked.)", notes: 3, flag: 'eqx-ps-middle-true', then: [
            { n: "She left it. *Use the axe. Cut steps in the trunk.* Under it, in her own Korean, which had always been a little rounder than her mother's and leaned the other way, she wrote: *because it asked her nicely, and she was little.*" },
            { n: "Her mother read it upside down across the table. She read it twice. Then she reached over and took the pencil back and, under Solar's line, in her narrow forward-leaning hand, added two words." },
            { n: "*Not anymore.*" }
          ] },
          { t: "(Change it. Cross out the axe. The sister says nothing.)", notes: 2, flag: 'eqx-ps-middle-changed', then: [
            { n: "She crossed out the axe. One line through it, neat, the way her father ruled off a column. Above it she wrote: *The little one didn't answer. She looked down at it in the water and kept her mouth shut.*" },
            { n: "Her mother read it. Something went across her face that wasn't approval and wasn't the opposite." },
            { s: 'miyeon-strangers', f: 'neutral', t: "...Then how does it get up the tree." },
            { s: 'solar', f: 'serious', t: "It doesn't." },
            { s: 'miyeon-strangers', f: 'neutral', t: "Then where does the rope come down to. Who needs a rope, if nothing's climbing." },
            { n: "Solar didn't have an answer. Her mother watched her not have one, and then, very gently, took the pencil back and wrote the axe in again, small, in the margin, beside the crossing-out, so that both were there." },
            { s: 'miyeon-strangers', f: 'neutral', t: "We'll keep both. Mrs. Kim can argue with it." }
          ] },
          { t: "It's your part, Eomma. You write it. (Push the pencil back to her.)", notes: 2, flag: 'eqx-ps-middle-hers', then: [
            { n: "She pushed the pencil back across the page, to her mother's side, and left it there." },
            { n: "Her mother looked at it a long time. Then she picked it up, and wrote, and Solar read it upside down as it went: *She told it, because it asked. She was little. Somebody should have told her she didn't have to.*", sfx: 'scratch' },
            { n: "And then, under it, smaller: *I should have.*" },
            { n: "She closed the notebook on it before Solar could say anything, and put both hands flat on the cover." }
          ] }
        ] },
        { place: 'Iwatodai Dorm · Dining Room', time: 'The Red Hour', bg: 'iwatodaidorm-diningroom-night', music: 'eerie', soft: true },
        { n: "At a quarter to twelve Mrs. Kim said *it's nearly the hour, Solar, you'll want to be up there with your friends*, and Solar said she'd stay, and nobody argued, because nobody at that table had won an argument with her in any world." },
        { n: "At midnight the room went red." },
        { n: "All at once, the way it always did: the lamp, the tea, the black window over the sink, everything gone over to the color of a cut. And at the end of the table, where three women had been sitting a breath ago, three coffins.", sfx: 'glitch' },
        { n: "Upright. Side by side. Black and plain and narrow, standing in the three places at the table the way you'd stand three suitcases by a door. All three facing the same way. Not the table. Not each other. The door to the hall, and past it, down the length of the house, the front door." },
        { n: "The notebook lay open on the table in front of them in the red light. The pencil had rolled into the fold." },
        { ifAfter: '2/4', then: [
          { n: "Out in the hall, on the shoe shelf, the paper-plate tiger lay face up where somebody had put it after Setsubun, facing the front door, the way it had lain every night since. In the red its yellow stripes had gone black, and its felt-tip grin was the same color as everything else." } // Dec 13 2026 (review) (rank 8 can play after 2/18; Junpei can be gone)
        ] },
        { n: "Koromaru came in from the hall. He walked the length of the dining room with his claws clicking on the boards, slowly, and lay down across the doorway between the coffins and the hall, the way he lay across the front door every night, with his chin on his paws, and watched the dark.", sfx: 'tap' },
        { n: "Solar picked up the notebook. She didn't know why. She found her mother's middle, and in the red light, in Korean, to three coffins at a table, she read it aloud." },
        { n: "The knock. *It's only me.* The hand through the gap. The tree. The well, and the face in it, and the laughing. *How did you get up there.* She read the boy's lie and the sister's answer, and whatever was written under it, and then the next line, the children at the top of the tree with nowhere left to climb, looking up at a clear sky, and praying for a rope." },
        { n: "She read it the way her mother had read it at the side of her bed with the lamp off. Low. Unhurried. She didn't do the tiger's voice. She didn't do anybody's voice. Halfway through she realized she was reading it in exactly her mother's, and kept going, and didn't stop to be afraid of it." },
        { n: "The coffins didn't move. Koromaru didn't move. When she'd finished, the red went on, and she sat with the closed book in her lap at the end of the table with three black shapes beside her facing the door, and kept the hour with them, and didn't look away from the hall once." },
        { place: 'Iwatodai Dorm · Dining Room', time: 'Late Night', bg: 'iwatodaidorm-diningroom-night', music: 'tender', soft: true },
        { n: "At one, the room came back." },
        { n: "The lamp. The tea, stone cold. Mrs. Kim in her armchair with her eyes shut, upright, breathing. Solji at the far end with the lamp turned full on her and her eyes open, blinking, the way you blink when someone turns on a light. And her mother, in the corner, exactly as she'd been, her hands folded, her mouth a little open on the end of a word." },
        { n: "She finished the word. It was the last word of the middle, the one before the rope. *하늘.* Sky. She said it as if nobody had interrupted her, and then looked down at the closed notebook in Solar's lap, and up at Solar's face." },
        { s: 'miyeon-strangers', f: 'neutral', t: "...You read it to us." },
        { n: "It wasn't a question. Solar didn't know how she knew. Her mother didn't explain, and Solar didn't ask; she'd never once in her life asked her mother how she knew a thing." },
        { s: 'miyeon-strangers', f: 'neutral', t: "In my voice." },
        { s: 'solar', f: 'sad', t: "In yours, Eomma. Not its. {|}I could tell the difference." },
        { n: "Her mother looked at her for a long time across the end of the table, under the lamp that nobody was allowed to turn off. Then she held her hand out for the notebook, and Solar gave it to her, and she put it in her lap under both of hers, the way she'd held the paper bag of red beans on the bench, and Solar's hand on the first of January." }, // Dec 13 2026 (review) (the cabbages are one rank-1 version; rank 6 can be January)
        { s: 'solji-runners', f: 'neutral', t: "...Was it good? Solar. Was it good, the middle?" },
        { s: 'solar', f: 'happy', t: "It's the best part." },
        { s: 'kim-mom', f: 'neutral', t: "No it isn't. The end's the best part. The end's mine. Go to bed." }
      ] },

      // ───────────────────────── Rank 9 ─────────────────────────
      // Both stop asking (Act V reads ifRank parents-strangers 9 on 3/1: Taejoon's "...Not my question." at dinner is spoken
      // THERE, not here). Taejoon: the last game he opens for her, then lets her take the first move; he begins a question and
      // puts it down unasked. Miseon: the women's side after hours (Goto keeps it open), she can lift her arms again, takes her
      // own pins out, tells Solar (alone, once) what her New Year fortune said, gives back the river answer, and walks home
      // up the Strip with her hair down. She keeps the long pin. After Setsubun (2/3) and before 2/18.
      // Reads asks.parents-strangers, eqx-ps-hair-asked, eqx-ps-taught-pins, eqx-ps-pinned, eqx-ps-seam, eqx-ps-daylight.
      { after: '2/8', title: '9: hair down', place: 'Iwatodai Strip · Bathhouse', time: 'Evening', music: 'tender', scene: [
        { bg: 'iwatodai-bathhouse' },
        { n: "The plum tree outside the pharmacy had come out. One tree, in a tub, by Aohige's door, which Solar had walked past forty times since August without knowing what it was; and now it was covered, every bare black twig of it, in small white flowers with red hearts, in February, in the cold, as if nobody had told it what month it was. It smelled of nothing until you were right up against it. Then it smelled of the end of winter." },
        { n: "Her father was on the step with two bottles. Not her mother. Her mother was nowhere on the Strip. Her father held out a bottle, and Solar took it, and they drank them, left hands on hips; and then he took her empty bottle and put both in the crate, labels out, and said:" },
        { s: 'taesang-strangers', f: 'neutral', t: "Your mother's inside. The women's side. Goto's keeping it open for her after. Half an hour. Nobody else." },
        { s: 'solar', f: 'surprised', t: "She's *bathing*? Here?", cutin: 'surprised' }, // Dec 12 2026 (Kat): cut-in
        { s: 'taesang-strangers', f: 'neutral', t: "She asked him." },
        { n: "He let that sit on the step between them for a while, in the cold, with the steam going up off his hair." },
        { s: 'taesang-strangers', f: 'neutral', t: "...She asked Goto. On Thursday. Over the board. She came to watch us play and halfway through she asked him if she could have the bath after hours, for half an hour, with her daughter. In Japanese. She's been practicing it. I heard her in the night." }, // Dec 13 2026 (Kat's answers) (rank 9 can play on a Friday)
        { s: 'taesang-strangers', f: 'neutral', t: "He said yes before she finished. Then he went and got a bolt for the side door himself. On his own. Nobody asked him." },
        { s: 'taesang-strangers', f: 'neutral', t: "She'll be twenty minutes. Come and lose to me first." },
        { place: 'Iwatodai Strip · Bathhouse · Front Room', time: 'Evening', bg: 'eqx-sento-front', music: 'tender', soft: true },
        { n: "Mr. Goto wasn't at the board. He was behind the counter with the newspaper, very ostentatiously not watching the women's curtain, a man guarding a door by sitting with his back to it; and the board was set up on the low table with nobody at it, the stones in their bowls, the book beside it open at today." },
        { n: "Her father sat down on the cushion on the far side. He put his glasses on. He took the lid off the bowl of white stones and set it down beside him, and then he took the bowl of black and pushed it across the board to her side, and sat back.", sfx: 'set-down' },
        { n: "She knew this. She'd known it since she was six, at a desk under a lamp with her feet not reaching the floor: he played white, and she played black, and black went first, and every single time, before she could put her first stone down, he reached across and put a white one in the top right corner for her and said *there*, as if he were setting her table. She'd been nineteen in one life and grown in another before she noticed that she'd never once in her life chosen where to start." },
        { n: "His hand went to the white bowl. It took a stone. It went out across the board, toward the corner." },
        { n: "And stopped. Over the board, a hand's height above the top right corner, with the stone between his first two fingers the way you hold it. It stayed there. Solar watched it stay there. The clock behind the counter went round. Mr. Goto turned a page of his newspaper very loudly." },
        { n: "Then her father brought his hand back, and opened it over the bowl, and let the stone fall in among the others with a small dry click." },
        { s: 'taesang-strangers', f: 'neutral', t: "...Wherever you like." },
        { choose: [
          { t: "(Put your first stone in the top right corner. His corner. Because you want it there.)", notes: 3, flag: 'eqx-ps-his-corner', then: [
            { n: "She took a black stone and put it in the top right corner. Exactly where his had always gone.", sfx: 'click' },
            { n: "He looked at it for a long time." },
            { s: 'taesang-strangers', f: 'neutral', t: "...That's where I'd have put it." },
            { s: 'solar', f: 'sad', t: "I know. I like it there. I liked it there every time. I just {_never_} got to put it there myself." },
            { n: "Something went across his face, and stayed a moment longer than things usually stayed on it, and went." }
          ] },
          { t: "(Put it in the middle. Tengen. Nobody opens there.)", notes: 2, flag: 'eqx-ps-own-corner', then: [
            { n: "She put it in the dead center of the board. The star point in the middle, the one nobody sane opened on, the one he'd told her at seven was for show-offs and Chinese professionals." },
            { n: "Behind the counter, Mr. Goto lowered his newspaper and made a sound like a kettle." },
            { n: "Her father looked at the stone in the middle of the board for a very long time. Then he took his glasses off and polished them, and put them back on, and looked again." },
            { s: 'taesang-strangers', f: 'neutral', t: "...Greedy." },
            { s: 'solar', f: 'neutral', t: "You've said that before." },
            { s: 'taesang-strangers', f: 'neutral', t: "I'll say it again. ...Play, then." }
          ] },
          { t: "(Push the bowl back to him. Let him open, this once, because you're asking him to.)", notes: 2, then: [
            { n: "She pushed the black bowl back across to his side, and took the white, and looked at him." },
            { s: 'solar', f: 'neutral', t: "You open. Once. I'm asking." },
            { n: "He looked at her over his glasses. He understood exactly what she'd done, she could see him understand it, the way he'd understood the sink and the river and every other thing she'd ever tried to hand him without his noticing." },
            { s: 'taesang-strangers', f: 'neutral', t: "...Then I'll take it. Because it's asked." },
            { n: "He put a black stone in the top right corner. On his own side. For himself. And then sat back and waited for her, the way he'd never once had to.", sfx: 'click' }
          ] }
        ] },
        { n: "They played. He didn't lose on purpose and he didn't win on purpose; he played the way he played against men at home whose names were in the newspaper, slowly, completely, not giving anything away, and she lost by eleven and it was the closest she'd ever been." },
        { n: "Halfway through, with his hand on a stone, he said:" },
        { s: 'taesang-strangers', f: 'neutral', t: "Sol-ah. When this is finished. When the doors—" },
        { n: "He stopped." },
        { n: "His hand stayed on the stone on the board, not pressing it, not lifting it. His face did nothing at all. Solar waited. Behind the counter Mr. Goto had stopped turning pages." },
        { n: "Then he took his hand off the stone, and put it on his knee, and looked at it there as if it were somebody else's." },
        { s: 'taesang-strangers', f: 'neutral', t: "...No. Play." },
        { n: "She played. He didn't finish it. He didn't say what he'd been going to say, and she didn't ask, and somewhere in the not-saying she understood that he was holding it the way you hold a stone over a board, deciding where it goes; and that he'd decided it didn't go here, at this table, tonight; and that he hadn't decided yet where it did." },
        { n: "He wrote the game in the book. *Lee. Lee.* Two of them, for the first time, one above the other. And who won. And in the margin, nothing.", sfx: 'scratch' },
        { place: "Iwatodai Strip · Bathhouse · Women's Side", time: 'Evening', bg: 'eqx-sento-women', music: 'tender' },
        { n: "The women's side after hours was a different country. No old women on the stools, no children shrieking in the cold plunge, no radio. Only the steam, and the tap at the far end dripping into a bucket with a sound like a slow clock, and the mural of the sea and the mountain gone soft and gray behind the steam, and her mother in the big pool alone, up to her shoulders in it, at the far end, with her back to the tiles." },
        { n: "Her hair was still up. Seven pins and the long one, crooked, a little to the left, the way her father did it every morning now." },
        { n: "Solar washed, on a stool, the way you do, and came and got in, slowly, the heat taking her by the ankles and the knees and the waist, and sat beside her mother in the water, in her eyeline, where she could see." },
        { n: "For a long time neither of them said anything. The heat did what it did. It got into the places the cold had been all winter and opened them, one at a time, and Solar felt her own shoulders come down from round her ears for the first time since December." },
        { s: 'miyeon-strangers', f: 'neutral', t: "...It doesn't hurt in here. The seam. It's the only place it doesn't." },
        { ifFlag: 'eqx-ps-seam', then: [
          { s: 'miyeon-strangers', f: 'neutral', t: "You washed round it. On the stool. You went round it like a puddle and you thought I couldn't tell. I could tell." } // Dec 13 2026 (review) (rank 2 C can play in December or later)
        ] },
        { s: 'miyeon-strangers', f: 'neutral', t: "Goto's wife used to keep it open for herself. One night a week. After. He told me. She liked the whole pool with nobody in it. He said it was the only thing she ever asked him for in forty-one years." }, // Dec 13 2026 (Kat's answers) (rank 9 can play on a Friday)
        { s: 'miyeon-strangers', f: 'neutral', t: "...So I asked for her night. I thought he'd say no. He cried. He gave me a towel with a crane on it." }, // Dec 13 2026 (Kat's answers) (rank 9 can play on a Friday)
        { n: "Then she lifted her arms." },
        { n: "Both of them, up out of the water, slowly, behind her head. Solar watched them go and held her breath without meaning to; past her ears, past where they'd stopped every morning all winter while her father stood behind her with the pins; and the seam under the water did whatever it did, and her mother's face did nothing at all, and her hands reached the knot." }, // Dec 13 2026 (review) (the ward was November; rank 5 may have been before she was back)
        { n: "She took the long one out first. Then the seven, one at a time, without looking, the way she'd done it at a dressing table every night of Solar's life, and laid them in a row on the tile ledge at the edge of the pool, side by side, the same way, the long one across the top." },
        { n: "And her hair came down." },
        { n: "All of it. Black, long, heavy with steam, down over her shoulders, down her back, into the water, and spread on the surface round her like ink; and Solar had seen it down three times in her life, in either life, and every one of those times her mother had been ill, or asleep, or worn by something that wasn't her. She'd never once seen it come down because her mother had decided it would." },
        // CG: eqx-hair-down — an old Japanese bathhouse's women's pool after hours, steam and a faded mural of the sea and a mountain; a slight middle-aged Korean woman (Miseon) up to her shoulders in the water with her long black hair just let down and spreading on the surface, her arms still lifted behind her head; beside her a girl (Solar) watching her; on the tile ledge, seven black hairpins in a row with one long black lacquered pin laid across them.
        { cg: 'eqx-hair-down' },
        { ifFlag: 'eqx-ps-hair-asked', then: [
          { s: 'miyeon-strangers', f: 'neutral', t: "You asked me to leave it down. In September. Here. For the walk home. Nobody here knows you, you said." },
          { s: 'miyeon-strangers', f: 'neutral', t: "...You didn't ask again. Not once." }, // Dec 13 2026 (review) (she said it only if rank 5 was played after she was back)
          { s: 'miyeon-strangers', f: 'neutral', t: "So it's not because you asked. You understand. It's mine." }
        ], else: [
          { s: 'miyeon-strangers', f: 'neutral', t: "Don't look like that. It's only hair." },
          { s: 'solar', f: 'sad', t: "It's not only hair, Eomma." },
          { s: 'miyeon-strangers', f: 'neutral', t: "...No. It isn't." }
        ] },
        { cg: null },
        { n: "She sat in the water with her hair spread round her and her hands in her lap under the surface, and looked at the mural through the steam, the sea and the mountain and the little white boats, and talked. The way she talked with her hands full and nobody's face turned to her. Except that her hands were empty, and she turned, and looked at Solar while she said it." },
        { s: 'miyeon-strangers', f: 'neutral', t: "At New Year. The fortune. I didn't read it out. You saw." },
        { s: 'solar', f: 'sad', t: "You held it out to them. You didn't want to read it twice." },
        { s: 'miyeon-strangers', f: 'neutral', t: "No. I didn't." },
        { n: "She was quiet a moment. The tap dripped into its bucket.", sfx: 'drip' },
        { s: 'miyeon-strangers', f: 'neutral', t: "It was the part about lost things. They all have it. Lost article. Mine said: *It is not lost. Stop searching. It is where it means to be.*" },
        { n: "Solar didn't say anything. She couldn't have. The steam was in her throat." },
        { s: 'miyeon-strangers', f: 'neutral', t: "I came across a whole world to find you. Your father counted the days in an old man's notebook. I sat in a field with my back opened and a thing wearing me to supper, and in my voice it said *please, come home* a thousand times. And a piece of paper from a box at a shrine in a town I can't read tells me to stop looking. In February. With a branch full of snow." },
        { s: 'miyeon-strangers', f: 'neutral', t: "...I tied it on the branch so I wouldn't have to carry it. Then I carried it anyway. Every day. In here." },
        { n: "She touched her own breastbone, under the water, with two fingers, once." },
        { ifChoice: { [ASK]: 'yes' }, then: [
          r1v([ // Dec 13 2026 (Kat's answers) (she heard it herself on the river and at the gate)
            { s: 'miyeon-strangers', f: 'neutral', t: "You said yes. On the river. To your father. *I'll come home, Appa.* I heard it. I held you to it every day since, the way you'd hold a child's wrist crossing a road." }
          ], [
            { s: 'miyeon-strangers', f: 'neutral', t: "You said yes. To your father, on that bench. *I'll come home, Appa.* I've held you to it every day since he told me, the way you'd hold a child's wrist crossing a road." }
          ], [
            { s: 'miyeon-strangers', f: 'neutral', t: "You said yes. At the gate. To me. *I'll come home, Eomma.* I held you to it every day since, the way you'd hold a child's wrist crossing a road." }
          ], [
            { s: 'miyeon-strangers', f: 'neutral', t: "You said yes. *I'll come home.* I held you to it every day since, the way you'd hold a child's wrist crossing a road." }
          ]),
          { s: 'miyeon-strangers', f: 'neutral', t: "I'm letting go of the wrist. You can keep the yes or put it down. It's not mine any more. I'm giving it back." },
          { n: "Solar felt the place under her ribs. The yes. It was still there; you couldn't give a thing like that back and have it gone. But it sat differently now. Like something set down on a table instead of something held." } // Dec 13 2026 (review) (rank 1 may be the bench or the gate)
        ], else: [ { ifChoice: { [ASK]: 'no' }, then: [
          r1v([ // Dec 13 2026 (Kat's answers) (the field came before the ask on two of the three paths)
            { s: 'miyeon-strangers', f: 'neutral', t: "You told him not to ask. On the river. *Don't start.* I was angry for a week. I was angry in that field, some days, when I could think." }
          ], [
            { s: 'miyeon-strangers', f: 'neutral', t: "You told him not to ask. *Don't start.* He told me in the ward. I was angry for a week, in that bed, when I could think." }
          ], [
            { s: 'miyeon-strangers', f: 'neutral', t: "You told us not to ask. At the gate. *Neither of you asks me things.* I was angry for a week. I was angry at my own mouth, some days." }
          ], [
            { s: 'miyeon-strangers', f: 'neutral', t: "You told him not to ask. *Don't start.* I was angry for a week." }
          ]),
          { s: 'miyeon-strangers', f: 'neutral', t: "You were right. I'm not starting. I'm stopping. You'll never hear it from me again. Not in my voice. Not in anybody's." }
        ], else: [
          r1v([ // Dec 13 2026 (Kat's answers) (says where, by the rank 1 that played)
            { s: 'miyeon-strangers', f: 'neutral', t: "You said it was yours. On the river. Going home. That you'd decide." },
            { s: 'miyeon-strangers', f: 'neutral', t: "I said you were right so your father would sleep. Then I said it in the kitchen and half meant it. I mean it now. All of it. It's yours. I won't ask you again." }
          ], [
            { s: 'miyeon-strangers', f: 'neutral', t: "You said it was yours. To your father, on that bench. Going home. That you'd decide." },
            { s: 'miyeon-strangers', f: 'neutral', t: "I said you were right so your father would sleep. Then I said it in the kitchen and half meant it. I mean it now. All of it. It's yours. I won't ask you again." }
          ], [
            { s: 'miyeon-strangers', f: 'neutral', t: "You said it was yours. At the gate. Going home. That you'd decide." },
            { s: 'miyeon-strangers', f: 'neutral', t: "I said *then choose* so your father would sleep. Then I said it in the kitchen and half meant it. I mean it now. All of it. It's yours. I won't ask you again." }
          ], [
            { s: 'miyeon-strangers', f: 'neutral', t: "You said it was yours. Going home. That you'd decide." },
            { s: 'miyeon-strangers', f: 'neutral', t: "I said you were right so your father would sleep. Then I said it in the kitchen and half meant it. I mean it now. All of it. It's yours. I won't ask you again." }
          ])
        ] } ] },
        { ifFlag: 'eqx-ps-daylight', then: [
          { s: 'miyeon-strangers', f: 'neutral', t: "You told me to ask you in the day, where you could see my face. I said I wasn't finished asking." },
          { s: 'miyeon-strangers', f: 'neutral', t: "...I'm finished. Look at my face. That's what it looks like." }
        ] },
        { n: "She stood up in the water. Her hair came with her, dark and streaming, down her back, over the seam, covering it; and she stood there in the steam with her hair down to her waist and the water running off it, and for one second Solar saw her the way someone would have seen her at twenty, in a different town, before anyone had told her what to wear, or where to stand, or what to say at a gate.", sfx: 'drip' },
        { s: 'miyeon-strangers', f: 'neutral', t: "Get out. You'll go red. Your father's been waiting long enough to start complaining." },
        { place: 'Iwatodai Strip · Bathhouse', time: 'Night', bg: 'iwatodai-strip-night', music: 'night' },
        { n: "She didn't put it up." },
        { n: "She dried it, roughly, on the towel with the crane on it, standing in front of the women's mirror, and combed it out from the crown with Solar's comb, and then put the comb down, and picked up the pins, all eight, and wrapped them in the purple cloth from her coat pocket, and put the cloth back in the pocket, and buttoned the pocket." },
        { n: "Then she walked out through the women's curtain onto the Strip with her hair down her back. In February. At half past eight at night. Past the pharmacy and the plum tree in its tub, past the pachinko parlor's glass doors with the music coming through them, past two salarymen at the vending machine who looked, the way men look at a woman who has done something they can't name, and the old woman at the tobacco window, who looked longer." },
        { n: "Her father was on the bench. He stood up when the curtain moved, the way he always did, and saw her, and didn't sit back down, and didn't move at all.", sfx: 'cloth' },
        { n: "Solar watched his face. It did nothing. It went on doing nothing, there on the Strip under the streetlight, for so long that a bicycle went by and rang its bell and was gone round the corner and the bell was still going in the cold air somewhere; and it was the most she'd ever seen it do." },
        { s: 'taesang-strangers', f: 'neutral', t: "...You'll catch cold." },
        { s: 'miyeon-strangers', f: 'neutral', t: "Then I'll catch cold." },
        { n: "He took his scarf off and held it out. She looked at it. Then she took it, and didn't put it on, and carried it over her arm, and went past him up the Strip toward the hill, with her hair down, and her husband's scarf over her arm, and her new shoes going carefully on the paving." },
        { ifFlag: 'eqx-ps-taught-pins', then: [
          { n: "*I'll put it up in the morning*, her father said, behind her, to nobody, low, in Korean. *Seven and the long one. I know how now.*" }
        ] },
        { choose: [
          { t: "(Walk beside her on the street side, the way Appa always walks.)", notes: 3, flag: 'eqx-ps-street-side', then: [
            { n: "She caught up and fell in beside her mother on the street side, between her and the road, the way her father walked beside his wife on every pavement in every city; and her mother looked at her sideways through her hair and didn't send her round to the other side." },
            { n: "Behind them, ten paces back, her father walked alone, with no scarf, the way men from the house had walked behind her mother all her life. Except that he'd chosen the distance, this time. Solar could tell by the way he kept it." }
          ] },
          { t: "(Take her hand. Bare.)", notes: 3, flag: 'eqx-ps-held-hand', then: [
            { n: "She caught up and took her mother's hand. Bare, cold, the knuckles still pink from the water." },
            { n: "Her mother let her. She didn't hold back. She didn't hold hard. She held exactly as hard as you'd hold the rail of a ferry when you weren't frightened at all, and didn't need anybody to think anything." }
          ] },
          { t: "(Walk behind with Appa. Let her go first, the whole way.)", notes: 2, then: [
            { n: "She waited for her father on the step, and they walked together, ten paces behind, and watched her go up the Strip in front of them under the streetlights with her hair down her back, black, catching the light at every lamp and losing it between; and neither of them said a word the whole way, and her father's hand, once, came out of his pocket, and went back.", sfx: 'steps-concrete' }
          ] }
        ] },
        { n: "At the dorm door she stopped and turned round, under the lamp, her hair down and the frame behind her still faintly red where the bean had been painted on it, and the gouges low in the wood. She looked at the two of them coming up the steps. She didn't say *go to bed*, or *the hour*, or *come home*, or anything at all." }, // Dec 13 2026 (review) (rank 6 can play in January)
        { n: "She went in. She left the door open behind her for them." },
        { flag: 'eqx-ps-hair-down' }
      ] },

      // ───────────────────────── Rank 10 (MAX) ─────────────────────────
      // Both. After the Rotten Rope (2/18): reads dead.junpei (the paper-plate tiger on the shoe shelf; Akihiko's hands) and
      // the 12/21 answer (ifChoice red: 'S' / 'equinox' they go home through the same door; 'R' / 'H' she goes to another
      // house; 'stay' she stays). The last Tuesday bath: Miseon tries to give Mr. Goto his wife's pin back and he won't take
      // it (the pin's fate stays open for the endings: Stay has her give it to Solar); Goto lets Taejoon off Thursdays and
      // keeps them anyway, his own way. Then the dorm stairs at night, the three of them, the seventh stair.
      { after: '2/22', title: '10: the seventh stair', place: 'Iwatodai Strip · Bathhouse', time: 'Evening', music: 'tender', scene: [
        { bg: 'iwatodai-bathhouse' },
        { ifFlag: 'dead.junpei', then: [
          { n: "Nobody in the dorm had said a full sentence since that Friday that wasn't about food or the time. Akihiko's hands still wouldn't close on their own; at breakfast Yukari had folded his fingers round his cup for him, one at a time, without a word, and he'd let her. On the shoe shelf in the front hall, Junpei's paper-plate tiger lay face up where it had lain since Setsubun, facing the door. Nobody had moved it. The morning after, Solar had come down at six and found her father standing in the hall in his cardigan in front of the shoe shelf, looking at the paper plate, a big silent man in front of a child's drawing, with his hands at his sides, exactly the way he'd stood in the lounge with it over his face while everyone threw beans at him and the boy who'd made it laughed until he cried." }, // Dec 13 2026 (review) (rank 10 can play weeks after 2/18)
          { n: "He'd stood there a long time. Then he'd straightened it on the shelf, a few degrees, square to the edge, the way he squared everything, and gone into the kitchen and put the kettle on for everyone." }
        ], else: [
          { n: "Junpei had come up out of the Well that Friday with both his arms and nobody else's blood on him and had slept for nineteen hours, and two days later he'd stood on the coffee table in the lounge and announced that he was retiring from the rope business and taking up gardening, and everybody had laughed, too loud, too long, and he'd let them. On the shoe shelf in the front hall the paper-plate tiger still lay face up, facing the door. Taejoon had straightened it the morning after. Nobody had asked him to." } // Dec 13 2026 (review) (rank 10 can play weeks after 2/18)
        ] },
        { n: "The Strip at the end of February had given up on winter without quite admitting it. The plum outside the pharmacy was dropping its petals now, white on the wet paving like a spill of rice, and the takoyaki man was back from Osaka with a new tarpaulin and the same griddle, and the light at a quarter to seven was still in the sky, thin and blue over the roofs, where a month ago it had been dark by five." },
        { n: "They were both on the bench." },
        { n: "Her mother at one end, a hand's width off the back, her hair up: seven and the long one, crooked, a little to the left, the way her father did it every morning now and the way she'd decided to let him. Her father at the other end, pink, wet-combed, with two bottles beside him on the slats, and a third in his coat pocket. Between them a gap exactly Solar's size, the way there'd been a gap exactly her size at a table, and on a ferry bench, and on the seventh stair, in every house she'd ever lived in with them." },
        { n: "She sat in it." },
        { n: "Her father handed her a bottle, and took the third out of his pocket and handed it across her to her mother; and the three of them stood up off the bench together without anybody saying so, and put their left hands on their hips, there on the Strip, in front of the takoyaki man and the plum tree and the two schoolgirls going by with their bags, and drank them all at once, the way Mr. Goto said, the way it counted." },
        // CG: eqx-three-bottles — a narrow shopping street at dusk in late February, white plum petals on the wet paving, a gray-templed Korean man in a coat (Taejoon), a slight Korean woman with her hair pinned up crooked with one long black pin (Miseon) and a girl between them (Solar), all three standing in front of a bathhouse's blue curtain with their left hands on their hips, drinking bottles of coffee milk at the same moment, heads tipped back.
        { cg: 'eqx-three-bottles' },
        { n: "The schoolgirls stopped and stared and then ran off up the Strip shrieking with laughter. The takoyaki man applauded with his tongs.", sfx: 'run-concrete' },
        { s: 'taesang-strangers', f: 'neutral', t: "...Now we've done it in front of the whole town." },
        { s: 'miyeon-strangers', f: 'neutral', t: "We've done it in front of the whole town before. You weren't looking. You were looking at me." }, // Dec 13 2026 (review) (rank 6 can play in January)
        { place: 'Iwatodai Strip · Bathhouse · Front Room', time: 'Evening', bg: 'eqx-sento-front', music: 'tender', soft: true },
        { n: "Mr. Goto was at the board. He looked up when the door went, and saw the three of them, and his face folded up the way it did; and then it did something else, underneath, that he didn't let come to the top." },
        { s: 'goto', f: 'neutral', t: "Ha. All three Lees. It's an invasion. Sit, sit. Not you, missus, you'll want the good cushion, it's behind the counter, I hid it from him." },
        { n: "Her mother didn't sit. She stood in front of the low table in her coat with her hands folded, and Mr. Goto looked up at her from his cushion, and Solar saw him understand that she'd come to say something and that she'd rehearsed it." },
        { n: "She reached up behind her head. Her arms went up, all the way, the way they could now, and she took the long pin out of her knot, carefully, so that only the middle of it loosened and the seven held; and she held it out to him across the board, in both hands, on her two flat palms, the way you'd hand back something precious that had been lent." },
        { s: 'miyeon-strangers', f: 'neutral', t: "...Your wife's. Thank you. I said I'd give it back to her. {|}When we go." },
        { n: "In Japanese. Every word in the right place. Solar heard her father go still behind her." },
        { n: "Mr. Goto looked at the pin on her palms for a long time. The black lacquer, the pale wood at the tip where it had worn through. He didn't take it." },
        { s: 'goto', f: 'neutral', t: "...What would she do with it. In a drawer. I told your husband. A pin's for a head." },
        { s: 'miyeon-strangers', f: 'neutral', t: "It's hers." },
        { s: 'goto', f: 'neutral', t: "It was hers. Forty-one years. Now it's been yours three months, and it's gone in crooked every morning, and that's the best three months it's had since she went." },
        { s: 'goto', f: 'neutral', t: "Keep it. Or give it to somebody. Somebody with a head. When you know whose. Don't bring it back here, missus, I'll only cry on it, and then I'll have to dry it, and I'm too old." },
        { n: "Her mother stood with the pin on her palms. Then, slowly, she closed her hands on it, and bowed to him, from the waist, low, lower than Solar had ever seen her bow to anybody who wasn't dead; and stayed down; and came up; and put the pin back through the middle of her knot without looking, and it went in right, first time." },
        { n: "Her father let his breath out. Mr. Goto blew his nose very loudly into a handkerchief and said the boiler was making a noise, and went to see about it, and was gone some time." },
        { n: "When he came back, he sat down at the board and set out the stones, and didn't look at any of them, and said to the stones:", sfx: 'soft' },
        { s: 'goto', f: 'neutral', t: "Thursdays. When you go. Don't you go asking anybody to come and lose to me. I know you. You'll ask that boy with the dog. You'll ask the girl with the bow. Don't." },
        { s: 'taesang-strangers', f: 'neutral', t: "...I wasn't going to." },
        { s: 'goto', f: 'neutral', t: "You were. You've got the face. You've learned to ask and now you can't stop, it's like a man who's taken up drink." },
        { s: 'goto', f: 'neutral', t: "I'll find my own Thursdays. I'm eighty-one, not dead. There's a widow at the noodle stall who cheats at shogi. I've had my eye on her since the Olympics." },
        { n: "Her father looked at him for a long moment. Then he sat down across the board, and took the lid off the white, and pushed the black across to the old man, and waited." },
        { n: "They played. It was the last game in the book. Solar watched her father play it, and she knew by the third stone what he was doing, because she'd sat across a board from him since she was six: he wasn't losing. For the first time, in that room, he was playing the old man exactly as hard as he could. Mr. Goto knew it too. By the twentieth stone he'd stopped talking. By the fortieth he'd taken his towel off his head. Behind them her mother had found the good cushion behind the counter and sat on it by the radiator with her hands folded, and watched them both, and her mouth did the thing at one corner and didn't put itself back." }, // Dec 13 2026 (review) (he has lost on purpose since August)
        { n: "Mr. Goto won by half a point." },
        { n: "He sat back off the board and looked at it, and laughed, the short dry bark, and then not short at all, his whole brown face gone to pieces with it, his hands on his knees; and he picked up the pen and wrote it in the book himself. *Goto. Lee.* And who won. And then, in the margin, in his own big careless hand, the brush pressed so hard into a ballpoint that it tore the paper at the end of the stroke, one character.", sfx: 'scratch' },
        { n: "*木.* Thursday." },
        { s: 'goto', f: 'neutral', t: "There. That's the last one with you in it. I'll fill the rest in with the widow." },
        { place: 'Iwatodai Dorm · Stairs', time: 'Late Night', bg: 'iwatodaidorm-stairs-night', music: 'night' },
        { n: "That night Solar couldn't sleep, and went out to sit on the stairs, and found she wasn't the first." },
        { n: "Her father was on the sixth stair from the bottom of the second flight. In his cardigan, with his hands on his knees and his back to the wall and his eyes on the landing below, where you could see the front door if you leaned. The way he'd sat on the seventh stair at home at three in the morning every night of her life, waiting, saying nothing very loudly. He'd come down one, here. Solar understood, standing on the landing above him, that he'd left the seventh empty." },
        { n: "She came down and sat on it. Above him. Behind his shoulder. He didn't turn round. He moved over two inches on his own stair, the way you'd move along a bench." },
        { n: "After a while the stair above her creaked, and her mother came down in her house slippers and a cardigan over her nightdress, with her hair down her back, and sat on the eighth, above Solar, with her knees together and her hands in her lap. Nobody said anything. The dorm ticked and settled round them. Somewhere upstairs, someone turned over in bed and the springs went.", sfx: 'creak' },
        { n: "Three Lees on three stairs. Solar in the middle. It was the first time in either life she'd sat on a staircase with both of them, at the same time, at night, with nobody waiting for anybody." },
        { ifChoice: { red: ['S', 'equinox'] }, then: [
          { s: 'taesang-strangers', f: 'neutral', t: "...There's a lamp at the top of the stairs. {|}At home." },
          { s: 'solar', f: 'sad', t: "I know which one, Appa." },
          { s: 'taesang-strangers', f: 'neutral', t: "Your mother leaves it on. All night. She says it's for the hall. It isn't for the hall." },
          { s: 'miyeon-strangers', f: 'neutral', t: "It's for the hall." },
          { n: "Solar laughed. She couldn't help it. It came out of her into the dark stairwell, and her father's shoulders moved, once, in front of her, and her mother's hand came down onto the top of her head, the way it had come down on the shrine step at New Year, and stayed." },
          { n: "They didn't say anything about going. About the door, or when, or what was waiting on the other side of it in a house by the sea before light. They didn't need to. They'd be going through it together. Everyone on that staircase knew it, and nobody had asked anybody, and that was the whole of it." }
        ], else: [ { ifChoice: { red: ['R', 'H'] }, then: [
          { s: 'taesang-strangers', f: 'neutral', t: "...It's a different house. Where you're going." },
          { n: "It wasn't a question. Solar didn't answer it like one." },
          { s: 'solar', f: 'neutral', t: "It's my house too, Appa. They're all my houses." },
          { s: 'taesang-strangers', f: 'neutral', t: "I know." },
          { n: "He was quiet for a long time. Above her, her mother's hand came down on the top of her head and stayed there, light, not holding." },
          { s: 'taesang-strangers', f: 'neutral', t: "...Then eat, in it. Sleep, in it. Somebody there will leave a light on. Let them." },
          { s: 'miyeon-strangers', f: 'neutral', t: "And wear your gloves. In your hands. Not your pocket." },
          { n: "That was all. Nobody asked her to come home. Nobody said the word. They sat on the stairs with her between them as if there were nowhere in any world she was going, and she understood that this was how they were letting her go: by not holding the wrist." }
        ], else: [ { ifChoice: { red: 'stay' }, then: [
          { n: "They knew. Somebody had told them in December what she'd said in the field, and what it meant, and since then neither of them had said a word about it, at the table, on the bench, anywhere." },
          { n: "Her father said nothing now. He sat on the sixth stair with his hands on his knees and looked at the front door below, the way he'd looked at a door every night of her life, and Solar understood that soon he'd be looking at a different door, in a different house, by the sea, and she wouldn't be on the other side of it, and that he knew it, and that he was sitting here anyway, tonight, so that tonight at least she'd have him on the stair below her." }, // Dec 13 2026 (review) (rank 10 plays 2/22 to 3/4)
          { n: "Her mother's hand came down on the top of her head, and stayed there, and after a while began, very slowly, to take Solar's hair down. The tie out. Her fingers through it from the crown. Then she twisted it, and lifted it, and pinned it low at the nape, with two of the pharmacy pins out of her cardigan pocket, her way, the low one; and took them out again; and did it again; the way you'd do a thing over and over so your hands would remember it after." }
        ], else: [
          { n: "Nobody said anything about the doors. Nobody said anything at all. Her mother's hand came down on the top of her head and stayed there, light, not holding." }
        ] } ] } ] },
        { n: "At a quarter to twelve her mother said *the hour, Solar*, the way she'd said it every night since December. And then, after a moment, she said something else, which she'd never once said in Solar's life, at the top of any staircase, in any house." }, // Dec 13 2026 (review) (the mothers came to the dorm 12/1)
        { s: 'miyeon-strangers', f: 'neutral', t: "...Stay up with us. If you want." },
        { n: "Not *come home*. Not *go to bed*. Not *please*. *If you want.*" },
        { n: "So Solar stayed. At midnight the stairwell went red, and her father on the stair below and her mother on the stair above went where they went in the hour, two black shapes upright on two stairs, one below and one above, both facing the door; and she sat on the seventh stair between them in the color of a cut, with the dark at the bottom of the stairwell and the dark at the top, and wasn't afraid of either.", sfx: 'glitch' },
        // CG: eqx-seventh-stair-three — a dormitory staircase at night lit by one hall lamp, three people sitting on three stairs one above the other: a gray-templed Korean man in a cardigan (Taejoon) on the lowest, hands on his knees, watching the door below; a girl (Solar) on the stair above him; a slight Korean woman with long black hair down her back (Miseon) on the stair above her, one hand resting on the girl's head.
        { cg: 'eqx-seventh-stair-three' },
        { n: "At one, they came back. Her father finished breathing out. Her mother's hand was still on her head." },
        { n: "Nobody said anything about it. They sat until the lamp in the hall was the only light in the building, and then her father got up first, the way he went first through every door, and stood at the bottom of the stairs, and waited; and her mother came down past Solar, and touched her shoulder going by, from the front, where she could see; and they went up together, the long way, her father a step behind and to the side." },
        { cg: null },
        { n: "Solar stayed on the seventh stair a while longer. It was the only one in the building that creaked, she realized. She'd never noticed. She put her hand on it, flat, as she got up, the way Haechan had put his hand on a stair at the boarding house once in October, beside her father's foot, the way you'd put your hand on the head of a dog that had kept watch all night; and went up to bed." } // Dec 13 2026 (Kat's answers) (it was Haechan's hand on the stair, story-between-2)
      ] }
    ],
    // After MAX (rank 10, after 2/22): time together at the bathhouse until the story's last days. Plays in turn, then rotates.
    afterMax: [
      { place: 'Iwatodai Strip · Bathhouse', time: 'Evening', music: 'tender', scene: [
        { bg: 'iwatodai-bathhouse' },
        { n: "Three bottles on the slats of the bench, and the three of them beside them, and the steam going up off her father's hair into the last of the light. Nobody said anything for a long time. A bicycle went by. The takoyaki man scraped his griddle." },
        { s: 'miyeon-strangers', f: 'neutral', t: "...You're not drinking it right. Hand on the hip." },
        { s: 'solar', f: 'neutral', t: "We're sitting down, Eomma." },
        { s: 'miyeon-strangers', f: 'neutral', t: "It still counts sitting down. Goto says." },
        { s: 'taesang-strangers', f: 'neutral', t: "Goto says a lot of things." },
        { n: "All three of them put their left hands on their hips, sitting down, on a bench on the Strip, and drank. It counted. Her father wrote nothing down anywhere, and didn't need to.", sfx: 'clink' }
      ] },
      { place: 'Iwatodai Dorm · Stairs', time: 'Late Night', music: 'night', scene: [
        { bg: 'iwatodaidorm-stairs-night' },
        { n: "The sixth stair, the seventh, the eighth. Her father below with his hands on his knees and his eyes on the front door. Her mother above, with her hair down, because it was late, and nobody here knew her, and she'd decided." },
        { s: 'taesang-strangers', f: 'neutral', t: "...Goto lost to the widow. Thursday. He came round to tell me. He was delighted." },
        { s: 'miyeon-strangers', f: 'neutral', t: "He let her win." },
        { s: 'taesang-strangers', f: 'neutral', t: "He did not let her win. He told me so four times." },
        { n: "Her mother's hand came down onto the top of Solar's head, and stayed. Nobody asked anybody anything. They kept the stairs until the lamp in the hall was the only light, and then went up, her father first, the way he went first through every door." }
      ] }
    ]
  });
})();
