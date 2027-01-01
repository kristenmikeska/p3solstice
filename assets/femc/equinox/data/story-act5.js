/* Persona 3: Equinox · Act V story events, 12/22 to 3/5 (format: assets/femc/game/scene.js; events: core.js dueEvent).
   Loads after story-act4.js; the endings (3/6) are their own file, data/endings.js, loaded after this one.
   Seventeen dated events. Act IV closed on 12/21 late; this file opens the next morning and adds an act card on 12/22.
   - Operations: 1/20 'eqx-0120', 2/18 'eqx-0218', 3/5 'eqx-0305' (the last one is not a full moon; it is listed in calendar.js
     `ops` so nothing else plays that night). Each event that carries one has the op's id, as in Acts I-IV. The fights are
     well.js D.ops entries (no battle.js SCRIPTS: battle.js plays any op D.ops knows through its generic full moon).
   - Christmas Eve (12/24) is the picker, as Solstice's: an option records `xmas` (route.choices, through { tally }) and sets
     xmas-<id>. Equinox's links have no `christmas` field, so the event lists every partner itself.
   - The year's end: the 3/5 event sets one eqx-end-* flag and ends with { end }, so the game goes to the last night (calendar
     `end`, 3/6, late), where data/endings.js plays. The 12/24 event can end the year the same way.
   - Conditions read link ranks, flags (Acts I-IV's and this file's) and recorded answers ({ ifChoice }, core.js). Helpers below
     only build those lines. Speakers: the parents use their couple links' member ids (config.js `faces`); people without
     portraits speak in narration, except Hanne, who speaks by name plate only (`s: 'hanne'`, a cast name, no face).
   - Ranks 11-15 (February) aren't written yet: nothing here reads a rank above 10.
   Bookkeeping (data/flags.js): counters `cakes`, `choose`, `asked`; choices `asks.solar.late`, `xmas`; flags under "Act V".
   Art still to make: `// CG: eqx-*` and `// BG: *` comments mark it; stand-in backgrounds are used until then. */
{
  const KISS = {
    haechan: ['eqx-hc-roof-kiss', 'eqx-hc-stayed-night'],
    jungwon: ['eqx-jw-council-kiss', 'eqx-jw-summer-kiss', 'eqx-jw-room-four', 'eqx-jw-both-names', 'eqx-jw-last-train', 'eqx-jw-chosen'],
    jihoon: ['eqx-jihoon-roof', 'eqx-jihoon-booth-kiss', 'eqx-jihoon-canal-kiss', 'eqx-jihoon-dark-kiss', 'eqx-jihoon-room'],
    akihiko: ['eqx-aki-lamp-kiss', 'eqx-aki-gate-kiss', 'eqx-aki-shallows-kiss', 'eqx-aki-room-kiss', 'eqx-aki-woke'],
    minji: ['eqx-minji-kiss'],
    shinjiro: ['eqx-shinji-sink-kiss', 'eqx-shinji-awning-kiss', 'eqx-shinji-stayed-night', 'eqx-shinji-seed-kiss']
  };
  const dating = (id, then, els) => ({ ifRomance: id, then, else: [{ ifCount: { of: KISS[id], min: 1 }, then, else: els || [] }] });
  // A recorded answer read into a flag (core.js branch reads { ifChoice }).
  const choiceFlag = (name, value, flag) => ({ ifChoice: { [name]: value }, then: [{ flag }], else: [] });
  // Every condition in `conds` (condition objects without then/else) must hold for `then` to play.
  const all = (conds, then, els) => conds.reduceRight((inner, c) => [Object.assign({}, c, { then: inner, else: els || [] })], then)[0];
  // The year's route deaths (Act IV's and Act V's) and the flags that mean somebody said "Stay. Please." (Act IV's list + Act V's).
  const DEAD = ['dead.shinjiro', 'dead.aigis', 'dead.cherry', 'dead.chaewon', 'dead.sakura', 'dead.kazuha', 'dead.eunchae', 'dead.mark', 'dead.junpei'];
  const ASKED = ['eqx-asked-hyein', 'eqx-asked-house', 'eqx-asked-jaemin-sunoo', 'eqx-asked-fuuka-chenle', 'eqx-asked-akihiko', 'eqx-asked-hanni', 'eqx-asked-jaehyun', 'eqx-asked-fathers', 'eqx-asked-aigis',
    'eqx-asked-chaewon', 'eqx-asked-sakura', 'eqx-asked-mark', 'eqx-asked-danielle', 'eqx-asked-trio', 'eqx-asked-hateclub',
    'eqx-asked-parents-runners', 'eqx-asked-parents-hoax', 'eqx-asked-haechan', 'eqx-asked-jihoon', 'eqx-asked-rio-saori', 'eqx-asked-late'];
  // The Thread: one strand for every link at rank 7 or more (eqx-strand-<id>), counted with { ifCount }.
  const STRAND_IDS = ['akihiko', 'shinjiro', 'mitsuru', 'yukari', 'aigis', 'junpei', 'ken-koromaru', 'fuuka-chenle', 'elizabeth', 'rio-saori',
    'haechan', 'minji', 'hanni', 'hyein', 'jaehyun', 'mark', 'danielle', 'jaemin-sunoo', 'parents-runners', 'yunjin', 'jungwon', 'trio',
    'parents-strangers', 'jihoon', 'cherry', 'hateclub', 'parents-hoax', 'chaewon', 'sakura', 'kazuha', 'eunchae', 'unknown'];
  const STRANDS = STRAND_IDS.map(id => `eqx-strand-${id}`);
  window.FEMC_EQX_STRANDS = STRAND_IDS.slice(); // the Thread meter (equinox/thread.js) draws this same list and rule
  // Act VI tell (Dec 16 2026; EQUINOX-TECH.md "Act VI groundwork"): the five, "eligible so far" (the 12/21 answer, nobody dead,
  // nobody asked, none of the five kept, all five asks answered 'choose'), and the 3/5 gate on top of it (all five at rank 10,
  // the group beat played whole: eqx-lsf-five). FEMC_EQX_SPRING.eligible(then, else) builds the nested condition for any file
  // that loads after this one (links/*.js); `gate` is read below in eqx-0305.
  const FIVE = ['chaewon', 'sakura', 'kazuha', 'eunchae', 'yunjin'];
  const ELIGIBLE = [{ ifChoice: { red: 'equinox' } }, { ifCount: { of: DEAD, max: 0 } }, { ifCount: { of: ASKED, max: 0 } },
    { ifCount: { of: FIVE.map(id => `eqx-kept-${id}`), max: 0 } }, ...FIVE.map(id => ({ ifChoice: { [`asks.${id}`]: 'choose' } }))];
  const SPRING_GATE = [...FIVE.map(id => ({ ifRank: { [id]: 10 } })), { ifCount: { of: FIVE.map(id => `eqx-kept-${id}`), max: 0 } },
    ...FIVE.map(id => ({ ifChoice: { [`asks.${id}`]: 'choose' } })), { ifFlag: 'eqx-lsf-five' }];
  window.FEMC_EQX_SPRING = { eligible: (then, els) => all(ELIGIBLE, then, els), gate: (then, els) => all(SPRING_GATE, then, els) };

  const strands = () => STRAND_IDS.map(id => ({ ifRank: { [id]: 7 }, then: [{ flag: `eqx-strand-${id}` }], else: [] }));
  // Names the three new Personas answer to (as story-act4.js; change both together).
  const PERSONA = { yunjin: 'Bari', hanni: 'Âu Cơ', hyein: 'Jiknyeo' };
  // An empty chair for each of the year's route dead (a line each; only the ones that apply play).
  const chairs = lead => [
    { ifFlag: 'dead.shinjiro', then: [{ n: lead.shinjiro || "Shinjiro's place at the end of the table, by the kitchen door, with nothing in front of it. Ken had stopped laying a bowl there in November. Nobody had told him to." }] },
    { ifFlag: 'dead.aigis', then: [{ n: lead.aigis || "Aigis's place, where she'd always sat very straight and never eaten, and where now nobody sat at all, so that the table seemed to lean." }] },
    { ifFlag: 'dead.junpei', then: [{ n: lead.junpei || "Junpei's place. His cap was still on the back of the chair. Nobody had moved it. Nobody would." }] }
  ];

(window.FEMC_GAME_EVENTS ||= []).push(

  // ── 12/22 · the tin ──────────────────────────────────────────────────────────────────────────────────────────────────
  // Mrs. Oka's link closes on 12/21; her farewell (links/mrsoka.js) plays this morning before this, if she was under rank 10.
  { id: 'eqx-tin', date: '12/22', slot: 'after', consumes: true, title: 'the tin', place: 'The Oka Boarding House · Kitchen', time: 'Daytime',
    cast: { solar: 'Solar', mitsuru: 'Mitsuru', aigis: 'Aigis', junpei: 'Junpei', akihiko: 'Akihiko', haechan: 'Haechan', yukari: 'Yukari', ken: 'Ken', 'taesang-strangers': 'Taejoon' },
    scene: [
    { act: { numeral: 'V', title: 'the rope' } },
    { place: 'The Oka Boarding House · Gate', time: 'Daytime', bg: 'eqx-oka-gate', music: 'eerie' },
    { n: "Mitsuru waited for the closing ceremony to finish. She said it was so nobody's attendance would be noticed. Everyone knew it was so they would go in daylight." },
    { ifFlag: 'dead.aigis', then: [{ n: "Seven of them went, at one in the afternoon, under a white sky with no sun in it. Mitsuru with a clipboard she didn't write on. Akihiko. Haechan. Junpei, because he'd said he was coming in a voice nobody argued with." }, { n: "Yukari, with her bow case over her shoulder, which was absurd in daylight and which nobody mentioned. Taejoon, who hadn't asked anyone. And Solar." }], else: [{ n: "Eight of them went, at one in the afternoon, under a white sky with no sun in it. Mitsuru with a clipboard she didn't write on. Akihiko. Aigis. Haechan. Junpei, because he'd said he was coming in a voice nobody argued with." }, { n: "Yukari, with her bow case over her shoulder, which was absurd in daylight and which nobody mentioned. Taejoon, who hadn't asked anyone. And Solar." }] },
    { n: "Koromaru came as far as the corner. He sat down there, on the pavement, in front of Ken, and wouldn't move another step." },
    { s: 'ken', f: 'neutral', t: "It's okay. I'll stay with him. Somebody should watch the street anyway." },
    { s: 'mitsuru', f: 'serious', t: "Stay where I can see you from the gate." },
    { n: "Ken nodded, and put his hand on the dog's head, and didn't look like he minded." },
    { n: "The gate was open. Its latch was on the street side, the way it had always been. Somebody had left it off the catch, the way you leave a gate when you've gone out to fetch something and mean to be right back.", sfx: 'latch' },
    { place: 'The Oka Boarding House · Front Hall', time: 'Daytime', bg: 'eqx-oka-front-hall-day', music: 'eerie', soft: true },
    // BG: eqx-oka-front-hall-day — the boarding house's front hall by flat winter daylight: the genkan step, the row of slippers, the shoe shelf empty, the passage running back into the dark of the house.
    { n: "The house was cold. Not winter-cold. Cold the way a house is cold when nobody has lived in it for a long time; dust on the shoe shelf, a stale smell of tatami and closed windows. The slippers were in their row on the step, forty pairs, every one turned to face the door." },
    { n: "The bridge shoes were gone. The three pairs that had stood in the genkan since September, Solji's and Miseon's and Mrs. Kim's, side by side, toes toward home. The place they'd stood was a clean shape on the dusty floor. Three clean shapes." },
    { s: 'taesang-strangers', f: 'neutral', t: "..." },
    { n: "Taejoon looked at the clean place on the floor for a long moment, and then went past it in his shoes, which nobody had ever done in that house, and Solar felt the whole house notice." },
    { place: 'The Oka Boarding House · The Long Table', time: 'Daytime', bg: 'eqx-oka-dining-room', soft: true },
    { n: "The long table was laid. For everyone. Every place, the whole length of the room, a bowl and a cup and a pair of chopsticks on a rest, a folded napkin on each plate; the way it had been laid every night since April for whoever turned up." },
    { n: "There was no food. There was a fine pale dust over all of it, on the bowls and the cups and the napkins, even, the way snow lies on a table left out in a garden." },
    { n: "Akihiko drew a finger along the edge of the nearest plate and looked at his fingertip and wiped it on his trouser leg, hard, three times." },
    { place: 'The Oka Boarding House · Kitchen', time: 'Daytime', bg: 'eqx-oka-kitchen', soft: true },
    { n: "The kitchen was clean. Scrubbed. The pans hung on their hooks from biggest to smallest. The board was bare. The oven was cold and had been cold for a long time; there was a spider's web across the inside of its door." },
    { n: "On the counter, where it had always been, the tin. Round, lacquered, painted with cranes. The rice-cake tin. Solar had seen its lid lifted a thousand times this year, by a gloved hand, *take one, child, take two*, and she had never once seen it empty." },
    { n: "Nobody wanted to touch it. They stood round the counter looking at it like it was an animal." },
    { ifFlag: 'dead.aigis', then: [
      { n: "Mitsuru touched it. She took the lid off and set it on the counter, very precisely, painted side up, and looked in.", sfx: 'set-down' },
      { n: "It was full. To the brim. Not with rice cakes. Flour. Fine and white and soft, finer than any flour Solar had ever seen, so fine it moved a little in the draft from the door, breathing; and Mitsuru put two gloved fingers into it, straight down, and held them there, and her face did nothing at all." }, // Dec 13 2026 (Kat's answers) (American spelling)
      { n: "Flour sifted off the black leather onto her palm. And in the flour, as it settled, small things. Pale, hard, a little yellow at the root. Five of them." },
      { n: "{!Teeth.!}" },
      { s: 'mitsuru', f: 'serious', t: "...I could tell you how many people are in this tin. I'm not going to." },
      { n: "She put the five teeth back into the flour, gently, one by one, as if they belonged to someone, and put the lid back on." },
    ], else: [
      { n: "Aigis touched it. She took the lid off and set it on the counter, very precisely, painted side up, and looked in.", sfx: 'set-down' },
      { n: "It was full. To the brim. Not with rice cakes. Flour." },
      { n: "Fine and white and soft, finer than any flour Solar had ever seen, so fine it moved a little in the draft from the door, breathing; and Aigis put two fingers into it, straight down, the way she'd once put two fingers into a wound on Junpei's arm in July to check its depth, and brought them out, and opened them over her palm." }, // Dec 13 2026 (Kat's answers) (American spelling)
      // CG: eqx-the-tin — a round lacquered tin painted with white cranes, its lid off, full to the brim with fine white flour; a gloved mechanical hand held open over it, and in the flat of the palm, dusted white, a few small hard shapes.
      { cg: 'eqx-the-tin' },
      { n: "Flour sifted off her fingers onto her palm. And in the flour, as it settled, small things. Pale, hard, a little yellow at the root. Five of them." },
      { n: "{!Teeth.!}" },
      { s: 'aigis', f: 'neutral', t: "Human. Adult. The wear on these two is consistent with a person who ground their teeth at night for many years. I can tell you how many people are in this tin. I am going to stop counting now." },
      { n: "She put the five teeth back into the flour, gently, one by one, as if they belonged to someone, and put the lid back on." },
    ] },
    { cg: null },
    { n: "Junpei went out of the kitchen. They heard the back door, and then they heard him in the garden, on his knees by the persimmon tree, being sick, for a long time, with the noise a person makes when there's nothing left and their body keeps trying anyway.", sfx: 'door-open' },
    { n: "Then Yukari went. Then Akihiko, who walked out very fast with his jaw set and almost made it to the gate." },
    { n: "Solar didn't. She stood at the counter looking at the cranes on the lid, and did the sum, and couldn't stop doing it. Every supper since April. Every *take one for the walk home*." },
    { n: "Every box of them carried back to the dorm wrapped in a furoshiki and set down on the lounge table and eaten in the evening in front of the television, all of them, all of them, laughing." },
    { ifFlag: 'eqx-oka-ricecake', then: [
      { n: "And the first one. The ninth of April. Before anyone had died. She'd stood in this kitchen and taken one from this tin with her own hand because it was rude not to, and eaten it on the walk home, and it had been the best thing she'd ever tasted." },
      { n: "It had been before Mr. Hata. Before the bodies. She knew that. She told herself that, standing at the counter. It didn't help at all, because the tin had been full that day too, and the thing that filled it had been very, very old." }
    ] },
    { n: "Haechan came and stood beside her. He put his hand flat on the counter next to hers, not touching, so that she could see it was there." },
    { s: 'haechan', f: 'serious', t: "...{.Don't do the math, Sol.}." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { s: 'solar', f: 'sad', t: "I already did it." },
    { s: 'haechan', f: 'sad', t: "Yeah. Me too." },
    { place: 'The Oka Boarding House · Garden', time: 'Daytime', bg: 'eqx-oka-garden', soft: true },
    { n: "The well was open. The stone cap lay in two halves on the grass where it had been thrown, and the hole in the ground went down into a darkness that had nothing at the bottom of it now, no sound, no breath, only a cold that came up out of it steady as a draft from a cellar." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "The apron was still folded on the lip, where Solar had left it last night. The gloves weren't." },
    { n: "Nobody had been in the garden. There were no footprints in the frost but theirs." },
    { s: 'mitsuru', f: 'serious', t: "We're leaving. Now. Nobody comes back here alone. Nobody comes back here at all, unless I'm with them." },
    { place: 'Iwatodai Dorm · Lounge', time: 'Evening', bg: 'iwatodaidorm-livingroom-night-winter', music: 'night' },
    { n: "Everybody who had eaten a rice cake this year was sick that night. That was everybody. Not a fever, not food poisoning; nobody's body was wrong." },
    { n: "It was the kind of sick that comes from hearing something, not from eating it, and they took turns in the dorm's two bathrooms until three in the morning, the mothers and the fathers and the girls and S.E.E.S., quietly, apologizing to each other in the hall." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "Mr. Kim sat on the stairs with a basin and a towel and kept bringing water up, glass after glass, to whoever needed it, and wouldn't drink any himself.", sfx: 'clink' },
    { n: "At four, the house was quiet. Solar lay on the lounge sofa under a blanket with her eyes open. Across the room, Junpei was in the other armchair with his cap over his face, not asleep." },
    { n: "He didn't make a joke. Not that night, and not the next day, and not the day after that. It was the longest anybody had ever heard him go. {|}It was worse than the tin." },
    { flag: 'eqx-tin-opened' }
  ] },

  // ── 12/23 · the wake ─────────────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-names', date: '12/23', slot: 'evening', consumes: true, title: 'the names', place: 'Iwatodai · Funeral Hall', time: 'Evening',
    cast: { solar: 'Solar', mitsuru: 'Mitsuru', elizabeth: 'Elizabeth', ken: 'Ken', fuuka: 'Fuuka', yunjin: 'Yunjin', akihiko: 'Akihiko', 'solji-runners': 'Solji', 'kim-mom': 'Mrs. Kim' },
    scene: [
    { place: 'Iwatodai · Funeral Hall', time: 'Evening', bg: 'eqx-funeral-hall', music: 'tender' },
    { n: "The Kirijo Group arranged it, which meant Mitsuru arranged it, the night of the Emperor's Birthday, in a small hall near the station that smelled of incense and floor polish and was very warm." },
    { n: "There was no body. Elizabeth had taken her brother somewhere none of them could follow and come back without him and said only that it was done." },
    // CG: eqx-photograph-instead — (96A, Dec 28) the photograph
    { cg: 'eqx-photograph-instead' },
    { n: "There was a photograph instead. Nobody had known there was one." },
    { n: "Junpei had taken it at the culture festival, of somebody else, and Theodore had been in the edge of it by accident, in his black-and-red suit, holding a paper cup of something with both gloved hands as though it might get away." },
    { n: "Mitsuru had had it enlarged and framed, and it stood on the altar among the white chrysanthemums with the corner of a stranger's sleeve still in it." },
    { n: "Elizabeth sat in the front row, on the end, in her black coat. She didn't speak. She hadn't spoken since the Velvet Room. When people bowed to her she bowed back, exactly, the correct depth, and her face stayed exactly where she'd put it." }, // Dec 12 2026 (review)
    { n: "On her lap, both hands on it, was the book." },
    { n: "Mitsuru stood up at the front, when the incense had been lit, and the room went still. She had a card in her hand. She didn't look at it." },
    { s: 'mitsuru', f: 'serious', t: "The Group asked me to say a few words for Theodore. I didn't know him well. I don't think any of us did. He held a door for us, once, all night, and I never thanked him for it." },
    { s: 'mitsuru', f: 'serious', t: "I'd like to say the others, too. All of them. This year's. Because nobody has said them out loud in one place, and I think if we don't, it will be as if the town only ever had a run of bad luck." },
    { n: "She said them. Slowly. One at a time, with a breath between, like names read off a memorial." },
    { s: 'mitsuru', f: 'serious', t: "Hata Isamu. Tanabe Koji. Suemitsu Nozomi. Ishida Tetsuo. Kubo Ryota. Sakai Minoru. Edogawa-sensei." },
    { ifFlag: 'dead.shinjiro', then: [
      { s: 'mitsuru', f: 'sad', t: "Aragaki Shinjiro." },
      { n: "Akihiko, in the second row, put his hands on his knees. They lay there open. They hadn't closed properly since October; when he tried, the fingers stopped halfway, as though they'd forgotten the end of the movement. He didn't try now." }
    ] },
    { ifFlag: 'dead.aigis', then: [
      { s: 'mitsuru', f: 'sad', t: "Aigis." },
      { n: "Mitsuru paused there. She'd meant to say something after it, Solar could see, a surname, a designation, anything, and there wasn't one, and the pause went on until Fuuka said it again for her, quietly, from her seat. *Aigis.* As if that was all the name anyone had ever needed." }
    ] },
    { s: 'mitsuru', f: 'serious', t: "And {_Theodore_}. Of the Velvet Room." },
    { n: "In the front row, at his name, Elizabeth's hands tightened on the book. That was all." },
    { n: "Afterward, there were tea and rice crackers in the side room, and nobody touched the crackers, and nobody said why. The three mothers stood together by the window with their cups, close, shoulder to shoulder, the way they stood everywhere now; Solji with her back to the wall, always to the wall." },
    { n: "Solar went and stood with Elizabeth, at the end of the front row, where she still sat, alone, the hall emptying round her." },
    { choose: [
      { t: "(Sit down beside her. Say nothing.)", flag: 'eqx-wake-sat', then: [
        { n: "She sat. The chair was cold. They looked at the photograph together, the stranger's sleeve, the paper cup, the gloved hands." },
        { n: "After a long time, without turning her head, Elizabeth moved the book on her lap a few inches, so that its edge rested against Solar's knee. That was all. She didn't open it. She left it there, touching." }
      ] },
      { t: "He was kind to me.", flag: 'eqx-wake-said', then: [
        { n: "Elizabeth didn't answer. But after a while, she nodded. Once. As if Solar had told her the correct time." },
        { n: "Solar stood there a little longer with her hands in her coat pockets, in case there was more. There wasn't. Elizabeth's eyes had gone back to the photograph, to the paper cup and the two gloved hands round it." }
      ] },
      { t: "(Bring her a cup of tea.)", flag: 'eqx-wake-tea', then: [
        { n: "She brought it. Elizabeth took it in both gloved hands, exactly the way her brother held the paper cup in the photograph, and didn't drink it, and held it until it went cold.", sfx: 'clink' },
        { n: "Solar sat down a chair away and drank her own, which she didn't want, so that one of the two cups would get drunk." }
      ] }
    ] },
    { place: 'Iwatodai · Funeral Hall', time: 'Night', bg: 'eqx-funeral-hall', soft: true },
    { n: "Outside, on the steps, Ken was waiting with Koromaru, who'd sat outside the whole time with his nose to the gap under the door. Ken had his hands in his coat pockets and his face turned up to the street lamp." },
    { ifCount: { of: ['dead.shinjiro', 'dead.aigis'], max: 0 }, then: [{ s: 'ken', f: 'sad', t: "...Seven, before. Then him." }], else: [{ ifCount: { of: ['dead.shinjiro', 'dead.aigis'], min: 2 }, then: [{ s: 'ken', f: 'sad', t: "...Nine, before. Then him." }], else: [{ s: 'ken', f: 'sad', t: "...Eight, before. Then him." }] }] },
    { s: 'ken', f: 'sad', t: "I keep a list. In my notebook. Is that weird? I started in April. {.I didn't know it'd be so long.}." },
    { s: 'solar', f: 'sad', t: "It's not weird." },
    { s: 'ken', f: 'serious', t: "I'm going to stop writing names in it now. I'm going to write things we did instead. Like at the end of a year. Otherwise it's just a list of who's not here." },
    { n: "He said it like a decision. Like something he'd decided on the steps, alone, with the dog, and was telling her so somebody would know. Koromaru leaned on his legs." },
    { flag: 'eqx-names-done' }
  ] },

  // ── 12/24 · Christmas Eve (the ending's variant) ─────────────────────────────────────────────────────────────────────
  { id: 'eqx-christmas-eve', date: '12/24', slot: 'evening', consumes: true, title: 'christmas eve', place: 'Iwatodai Dorm · Lounge', time: 'Evening',
    cast: { solar: 'Solar', haechan: 'Haechan', minji: 'Minji', jungwon: 'Jungwon', jihoon: 'Jihoon', akihiko: 'Akihiko', shinjiro: 'Shinjiro', junpei: 'Junpei', mrsoka: 'Mrs. Oka', hanni: 'Hanni', hyein: 'Hyein', ken: 'Ken', yukari: 'Yukari', mitsuru: 'Mitsuru' },
    scene: [
    { place: 'Iwatodai Dorm · Lounge', time: 'Evening', bg: 'iwatodaidorm-livingroom-christmas', music: 'tender' },
    { n: "It snowed. It came down soft and fat past the lounge windows out of a sky the color of a dirty pearl, and by six the street outside was white." },
    { n: "The dorm was warm and too full and smelled of the chicken the fathers had queued an hour at the konbini for, and nobody had wanted to put up a tree and Hanni had put one up anyway, at four, alone, so that there'd be something." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { ifFlag: 'eqx-xmas-oka', then: [
      // asks.solar.christmas = yes (12/18): Solar said she'd come to Mrs. Oka's table. The cake is already paid.
      { n: "When Solar came down at six, there was a place laid at the end of the dining table that nobody had laid. A plate. Chopsticks on a rest. A folded napkin. And on the plate, round and white and dusted, a rice cake." },
      { n: "Nobody had seen it put there. Nobody had been in the dining room. Mitsuru had the doors locked by five, now, and the windows latched." },
      { n: "Solar picked the plate up and carried it out the back door and tipped it into the snow, and stood there in her socks until the snow had covered it, and didn't tell anyone why she'd gone out, because she didn't know how to say *I told her I'd come.*", sfx: 'door-open' }
    ] },
    { ifChoice: { red: 'bad' }, then: [
      // The bad answer (12/21): she opened the door in the field. Tonight it knocks for her.
      { n: "At nine, when the chicken was gone and Junpei was asleep on the floor with a paper crown over his eyes and the mothers had gone up, there was a knock at the front door.", sfx: 'knock' },
      { n: "Two knocks. Soft. Polite. The way you'd knock on a door where somebody was sleeping.", sfx: 'knock-2' },
      { music: 'eerie' },
      { n: "Nobody else heard it. Solar watched them not hear it: Hanni reading on the arm of the sofa, Yukari folding paper, Ken with his head on Koromaru's side." },
      { n: "And Koromaru, who heard everything, who'd lain across that door every night since April, didn't lift his head. He was asleep. Deeply. Smiling, the way dogs smile in their sleep." },
      { n: "{%*Child. I've set every place. It's Christmas. You said you'd come.*%}" },
      { n: "She was in the front hall. She didn't remember getting up. Her hand was on the latch. The latch was warm.", sfx: 'latch' },
      { choose: [
        { t: "(Open the door.)", then: [
          { n: "She opened it.", sfx: 'door-open' }
        ] },
        { t: "(Don't.)", then: [
          { n: "She took her hand off the latch. She did. She felt herself do it, felt her fingers open and the warm metal leave her palm." },
          { n: "The door opened anyway. Inward. Slowly. On the snow and the dark.", sfx: 'door-open' },
          { n: "*You already did, child. In the field. Don't you remember? It's only manners, now.*" }
        ] }
      ] },
      { n: "Mrs. Oka stood on the top step in the falling snow, in a clean white apron, with her hands folded in front of her, bare, and the snow didn't settle on her." },
      { n: "Behind her, down the street, every window in Iwatodai was lit and yellow and warm, and in every one of them, a table was set." },
      { s: 'mrsoka', f: 'happy', t: "There you are. Come along. Bring them all. There's room for everyone. {%There's always room.%}" },
      { n: "Behind Solar, in the lounge, she heard them getting up. All of them. Chairs scraping. Coats. Haechan's voice, sleepy, *where are we going*, and Hanni's, *oh, it's her, it's fine, it's only her*.", sfx: 'cloth' },
      { n: "Solar stepped out into the snow, and took the warm hand, and nobody stopped her, because she had asked them all year to let it be hers." },
      { flag: ['eqx-end-bad', 'eqx-xmas-door'] },
      { tally: { xmas: 'door' } },
      { end: 'bad' }
    ], else: [
    { n: "Junpei's paper crown sat on the back of his chair. He hadn't put it on. It was the third day." },
    ...chairs({}),
    { n: "At seven, the lounge started to empty in the way that a lounge empties on Christmas Eve, people drifting in twos toward the stairs, the door, their coats, and the parents pretending very hard not to watch who went with whom, and failing; three fathers at the dining table not watching so loudly that Mitsuko down the street could have heard it." },
    // CG: eqx-christmas-eve-voice — (96B, Dec 28) the tree, before the route branches
    { cg: 'eqx-christmas-eve-voice' },
    { n: "Solar stood by the tree with her phone in her hand. The flip phone, warm from her pocket, its little outer screen showing the time in red. It was the kind of night you spend with one person. Everybody knew it. She knew it too." },
    // Who fits (Kat, Nov 15: any of the six romances may end staying with her or going home with her): a partner on the romance
    // route (or with a kiss flag), alive, whose world matches the 12/21 answer (any partner for 'stay' and 'equinox').
    dating('haechan', [{ ifChoice: { red: ['R', 'S', 'stay', 'equinox'] }, then: [{ flag: 'eqx-xc-haechan' }], else: [] }]),
    dating('minji', [{ ifChoice: { red: ['R', 'stay', 'equinox'] }, then: [{ flag: 'eqx-xc-minji' }], else: [] }]),
    dating('jungwon', [{ ifChoice: { red: ['S', 'H', 'stay', 'equinox'] }, then: [{ flag: 'eqx-xc-jungwon' }], else: [] }]),
    dating('jihoon', [{ ifChoice: { red: ['H', 'stay', 'equinox'] }, then: [{ flag: 'eqx-xc-jihoon' }], else: [] }]),
    dating('akihiko', [{ ifChoice: { red: ['stay', 'equinox'] }, then: [{ flag: 'eqx-xc-akihiko' }], else: [] }]),
    dating('shinjiro', [{ ifFlag: 'dead.shinjiro', then: [{ flag: 'eqx-xc-grave' }], else: [{ ifChoice: { red: ['stay', 'equinox'] }, then: [{ flag: 'eqx-xc-shinjiro' }], else: [] }] }]),
    { choose: [
      { t: "(Text Haechan.)", ifFlag: 'eqx-xc-haechan', flag: { 'xmas-haechan': true }, tally: { xmas: 'haechan' }, then: [
        { place: 'Iwatodai Dorm · Roof', time: 'Night', bg: 'iwatodaidorm-roof-night-snow', music: 'romance' },
        { n: "He texted back one word, *roof*, and when she got up there he'd already swept the snow off the bench with his sleeve and was sitting on the dry half with his headphones round his neck and two cans of hot coffee from the machine, one in each jacket pocket, so that he could hand her one warm." },
        { n: "They didn't talk for a while. Below them, the town lay white and lit and very ordinary, and out past the roofs, on the river side, there was one house with every window dark. Neither of them looked at it. Both of them knew exactly where it was." },
        { s: 'haechan', f: 'neutral', t: "I'm not going to ask you anything tonight. Just so you know. I had a whole thing. I threw it out." },
        { s: 'solar', f: 'neutral', t: "What was the thing?" },
        { s: 'haechan', f: 'smirk', t: "Wow. Okay. I just said I threw it out." },
        { n: "He took one of her hands, the one without the can, and put it inside his jacket, against his chest, flat, over his shirt, and held it there with his own on top." },
        { n: "His heart was going hard. It had been the whole time, she realized; he'd just been sitting very still on top of it." }, // Dec 13 2026 (Kat's answers) (American spelling)
        { s: 'haechan', f: 'blushing', t: "That's the thing. That's all of it. It does that. I'm not asking you to do anything about it. I just wanted somebody to know, {.in case.}." },
        { n: "In case. He didn't finish it. Neither of them needed him to. She leaned in, and he met her halfway, cold mouths and hot coffee and snow coming down on both of them." },
        { s: 'solar', f: 'tender', t: "Your room." },
        { n: "Low, against his jaw. He went very still, and then laughed, quietly, helplessly, into her hair." },
        { s: 'haechan', f: 'flustered', t: "...Give me a second. I threw the whole thing out. I've got nothing prepared for this." },
        { n: "His door had a lock on it that didn't work. He jammed a chair under the handle. The last thing she saw before the light went off was the snow at the window and his hands, very careful, on the zip of her coat, as if he'd been told the coat was borrowed.", sfx: 'handle' },
        { n: "In the morning, she woke with her face against his shoulder and his arm gone dead under her, and he hadn't moved it, all night, so as not to wake her. He said it was fine. He couldn't feel his hand for an hour." }
      ] },
      { t: "(Text Minji.)", ifFlag: 'eqx-xc-minji', flag: { 'xmas-minji': true }, tally: { xmas: 'minji' }, then: [
        { place: 'Iwatodai · Riverside', time: 'Night', bg: 'iwatodai-riverside-night-snow', music: 'romance' },
        { n: "Minji met her on the river path in the snow, with her camera inside her coat to keep it warm and the lens cap on. Tonight the cap stayed on. Solar noticed, the way you notice a bandage on someone who never wears one." },
        { s: 'minji', f: 'neutral', t: "I'm not going to film tonight. I wanted to tell you that first. Every frame I've got this year has something in the edge of it I don't want to see again." },
        { n: "They walked the whole length of the river to the bridge and back, slowly, their gloved hands bumping and then not bumping because Minji had taken hold, and at the bridge Minji stopped, and took the camera out after all, and held it out to Solar, cap still on." },
        { s: 'minji', f: 'flustered', t: "You do it. Take one of me. You've never once taken one of me. I want there to be one of me in here that I didn't take." },
        { n: "Solar took the cap off. She looked through the viewfinder at Minji, red-nosed in the snow under a street lamp, laughing because she was being looked at and hated it and didn't; and took the picture; and then lowered the camera, and kissed her, under the lamp, with the camera still running against both their coats, filming the dark between them.", sfx: 'click' },
        { n: "Later, in Minji's room at the guesthouse, with the heater ticking and the snow on the window, Minji found the clip and played it back, and it was eleven minutes of black, and sound: breathing, a laugh, the rustle of coats, her own name said very low." },
        { n: "She didn't delete it. She turned the camera face down on the desk, and turned the lamp off, and didn't need it for anything else that night.", sfx: 'switch' }
      ] },
      { t: "(Text Jungwon.)", ifFlag: 'eqx-xc-jungwon', flag: { 'xmas-jungwon': true }, tally: { xmas: 'jungwon' }, then: [
        { place: 'Kirijo Guesthouse · Roof', time: 'Night', bg: 'eqx-guesthouse-roof-winter', music: 'romance' },
        { n: "Jungwon had booked the guesthouse roof. Formally. There was a sign-up sheet on the door to the stairs, in his handwriting, that said *24th, 19:00 to 23:00, Yang (2)*, and under it somebody, probably Niki, had written *we know*." },
        { n: "He'd brought two cushions and a flask and a box from the bakery in Port Island with two slices of strawberry cake in it, and a list. An actual list. He saw her see it and folded it into his coat with enormous dignity." },
        { s: 'jungwon', f: 'flustered', t: "It's not an itinerary. It's... I wanted to make sure I said the things. I've been saying them in my head since October and I didn't want to get here and say none of them." },
        { s: 'solar', f: 'happy', t: "Read it." },
        { s: 'jungwon', f: 'flustered', t: "...No." },
        { n: "He didn't read it. He said them instead, slowly, looking at the snow and not at her." },
        { s: 'jungwon', f: 'serious', t: "I've been two people all year in one town. It's the most honest I've ever been." },
        { s: 'jungwon', f: 'neutral', t: "I don't know which of me you'll go home to. Or if you'll go. I've stopped trying to know." },
        { s: 'jungwon', f: 'flustered', t: "And I wrote the date in April in the black diary, and nothing happened. I was so relieved I cried in the bath." },
        { n: "Then he stopped. He looked at her. He took his glasses off, which he didn't need, which he wore here because his other life did, and folded them, and put them in his pocket on top of the list." },
        { s: 'jungwon', f: 'neutral', t: "That's all of it. Everything else is... not on a list." },
        { n: "His room was two floors down. The corridor was dark. He held the door for her, the way he held every door, and then shut it behind them and stood with his back against it and laughed under his breath, once, at himself, at how badly his hands were shaking on the buttons of his own coat.", sfx: 'door-close' },
        { n: "She did them for him. The list fell out of his pocket on the way to the floor and neither of them picked it up." }
      ] },
      { t: "(Text Jihoon.)", ifFlag: 'eqx-xc-jihoon', flag: { 'xmas-jihoon': true }, tally: { xmas: 'jihoon' }, then: [
        { place: 'Paulownia Mall · Atrium', time: 'Night', bg: 'paulownia-atrium-christmas', music: 'date' },
        { n: "Jihoon texted back *took u long enough* and then, a minute later, *wear the black coat*, and then, a minute after that, *not that it matters*." },
        { n: "He was waiting in the atrium under the big tree in a coat that cost more than the tree, looking bored, and the second he saw her the bored went out of his face like a light switched off and he had to look at the floor for a second to get it back." },
        { s: 'jihoon', f: 'neutral', t: "You came. Cool. I wasn't, like, waiting. I was here anyway. For the tree." },
        { s: 'solar', f: 'happy', t: "You love this tree." },
        { s: 'jihoon', f: 'flustered', t: "It's an okay tree." },
        { n: "He'd bought her something, which he gave her the way he did everything that mattered, sideways, without looking, shoved into her coat pocket. A cheap silver ring from the stall by the canal, the kind teenagers bought each other, with a tiny star on it.", sfx: 'cloth' },
        { s: 'jihoon', f: 'flustered', t: "It's a joke. Don't make it weird. It's a joke." },
        { n: "He watched her put it on with his whole face." },
        { n: "They didn't go back to the guesthouse. He'd booked a room at the hotel by the station with money he wouldn't explain, and in the lift on the way up he finally kissed her like he'd been holding it in since the summer, which he had, both of them laughing into it when the lift dinged and an old couple got in and stared." },
        { n: "The room had a window the whole width of the wall and the snow coming down past it on Port Island. He drew the curtain halfway, then looked at her, then drew it all the way." },
        { n: "The last thing she heard before she stopped listening to anything but him was the heating clicking on, and his voice, very low, not bored at all, saying her name like it was the only word he'd been sure of all year.", sfx: 'click' }
      ] },
      { t: "(Text Akihiko.)", ifFlag: 'eqx-xc-akihiko', flag: { 'xmas-akihiko': true }, tally: { xmas: 'akihiko' }, then: [
        { place: 'Iwatodai · Riverside', time: 'Night', bg: 'iwatodai-riverside-night-snow', music: 'romance' },
        { n: "Akihiko was already outside, which shouldn't have surprised her. He'd been running. In the snow, on Christmas Eve, in a hoodie, and he'd stopped at the dorm gate on what he'd clearly meant to be his last lap and stood there with his breath smoking, and when her text came his phone buzzed in his hand and he jumped like he'd been hit." },
        { n: "They walked the river path. His hands were in his pockets, and he kept taking them out and looking at them and putting them back." },
        { s: 'akihiko', f: 'earnest', t: "I'm trying to figure out how to stand next to you without holding on. That's what I've been doing all month. It's harder than any fight I've ever had." },
        { s: 'solar', f: 'flustered', t: "You can hold my hand. That's not the same thing." },
        { s: 'akihiko', f: 'flustered', t: "...Isn't it?" },
        { n: "She took his hand out of his pocket for him. Turned it over. She put hers in it and closed his fingers over hers herself, and then let go of them, so that it was his hand holding, not hers making it." }, // Dec 12 2026 (review)
        { n: "He looked at it for a long time. Then he laughed, short, shaky, and pulled her into his chest so suddenly they both nearly went over in the snow, and kissed her the way he did everything, all at once, no half measures." },
        { s: 'akihiko', f: 'blushing', t: "My room's warmer than this." },
        { n: "He said it against her mouth, and then looked appalled that he'd said it." },
        { n: "It was. Barely. He made her tea first, because he couldn't not, and it went cold on the desk, and in the morning she found her sock in his gym bag and he found his hoodie on her, and neither of them said anything about either at breakfast while three fathers didn't look at them." }
      ] },
      { t: "(Text Shinjiro.)", ifFlag: 'eqx-xc-shinjiro', flag: { 'xmas-shinjiro': true }, tally: { xmas: 'shinjiro' }, then: [
        { place: 'Iwatodai Dorm · Kitchen', time: 'Night', bg: 'iwatodaidorm-kitchen-night', music: 'romance' },
        { n: "He didn't text back. He was in the kitchen. He'd been in the kitchen since four, with the door shut and the radio off, and when she came in he was standing over a pot with a wooden spoon in his right hand, his bad hand, and the spoon was moving." },
        { s: 'shinjiro', f: 'neutral', t: "...Said I'd have it by Christmas. It's Christmas." },
        { n: "The curry. The recipe he'd been building since summer and wouldn't let anyone taste. He put a spoonful in a bowl for her and stood there watching her eat it with his arms folded, as if he were bracing for a punch.", sfx: 'plate' },
        { n: "It was the best thing she'd eaten all year. It tasted of nothing but food." },
        { s: 'solar', f: 'tender', t: "It tastes of nothing but food." },
        { n: "He looked at her, and his whole face changed, and he turned round to the sink and stood with his hands on the edge of it for a while with his back to her." },
        { s: 'shinjiro', f: 'sad', t: "...Yeah. That's the point. That's all I wanted it to taste of." },
        { n: "She went and stood behind him and put her forehead between his shoulder blades. He let her." },
        { n: "After a while he turned round in the circle of her arms, and kissed her, slow, with the taste of the curry still in both their mouths and the pot still ticking on the low flame, and reached past her without looking and turned the gas off." },
        { n: "His room was at the end of the hall. He shut the door very quietly, so as not to wake the house. It was the most careful she'd ever seen him be with anything, and she'd watched him chop onions for a year.", sfx: 'door-close' }
      ] },
      { t: "(Go to the cemetery.)", ifFlag: 'eqx-xc-grave', flag: { 'eqx-xmas-grave': true }, tally: { xmas: 'grave' }, then: [
        { place: 'Iwatodai · Temple Cemetery', time: 'Night', bg: 'eqx-temple-cemetery-snow', music: 'tender' },
        // BG: eqx-temple-cemetery-snow — the small temple cemetery behind Iwatodai at night in falling snow: rows of stone markers capped white, a single new grave near the wall, a paper lantern unlit.
        { n: "The cemetery was white and empty and the snow was coming down through the lamps at the gate in big slow pieces. His stone was new, near the back wall, still raw at the edges where the mason's chisel had been.", sfx: 'steps-snow' },
        { n: "Somebody had already been. There was a bowl on the step in front of it, covered with a plate, and a pair of chopsticks laid across the plate." },
        { n: "Ken, she thought. Or Akihiko. Or both, at different times, not knowing about each other." },
        { n: "She knelt in the snow in front of it. She'd brought nothing. She'd meant to bring something and hadn't been able to think what you bring a person who only ever wanted you to eat." },
        { n: "She took the plate off the bowl. Curry. Cold. Somebody had tried his recipe from the notebook he'd left in the kitchen drawer, and got it almost right.", sfx: 'plate' },
        { n: "She ate it. All of it. Kneeling in the snow, with the chopsticks, cold, in front of his name, because he would have stood over her with his arms folded until she did, and because it was Christmas, and because she'd said she'd be awake for the first snow and he hadn't been." },
        { n: "Then she put the plate back over the empty bowl, the way somebody had left it, and stayed until she couldn't feel her knees." }
      ] },
      { t: "(Stay down here with everyone.)", flag: { 'xmas-household': true }, tally: { xmas: 'household' }, then: [
        { n: "She put the phone away. She went and sat on the floor by the tree between Hanni and Hyein, who shifted to make room without looking up from the card game, and Hanni put a blanket over all three of their legs." },
        { s: 'hyein', f: 'neutral', t: "You're in. Don't look at unnie's cards. She's cheating." },
        { s: 'hanni', f: 'happy', t: "I'm not cheating. I'm winning. It looks the same from where you're sitting." },
        { n: "Hyein dealt her seven cards, face down, one at a time, like a person who'd been waiting all evening for a third." },
        { n: "Upstairs, the fathers had started arguing gently about whose turn it was to take tea up to the mothers. Ken was asleep. Koromaru was across the door." },
        { n: "Somebody had put the radio on low, carols, and at some point Junpei, from the floor, without opening his eyes, sang along to one, very badly, the wrong words, on purpose." },
        { n: "Everybody went still. Then Yukari threw a cushion at him.", sfx: 'soft' },
        { s: 'yukari', f: 'serious', t: "Those aren't the words!" },
        { s: 'junpei', f: 'happy', t: "They're the words now." },
        { n: "Then everybody was laughing; and Junpei lay on the floor with the cushion on his face and laughed too, a little too long, the first time in three days, and nobody said anything about the last bit, the bit where it wasn't laughing anymore." }
      ] }
    ] }
    ] }
  ] },

  // ── 1/1 · New Year at Naganaki ───────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-new-year', date: '1/1', slot: 'after', consumes: true, title: 'three fortunes', place: 'Naganaki Shrine', time: 'Daytime',
    cast: { solar: 'Solar', 'solji-runners': 'Solji', 'miyeon-strangers': 'Miseon', 'kim-mom': 'Mrs. Kim', 'jaesang-runners': 'Jaesang', 'taesang-strangers': 'Taejoon', 'kim-dad': 'Mr. Kim', ken: 'Ken', junpei: 'Junpei', jaehyun: 'Jaehyun', yunjin: 'Yunjin', yukari: 'Yukari' },
    scene: [
    { place: 'Naganaki Shrine', time: 'Daytime', bg: 'naganaki-shrine-newyear', music: 'tender' },
    { n: "They went all together, because Mitsuru wouldn't let anybody go anywhere in less than a group of six now, and so the whole impossible household came up the shrine steps on New Year's morning in a long untidy column, forty-odd people in borrowed coats and three different languages, and the old woman at the amulet stall looked at them coming and put her tea down.", sfx: 'steps-grass' }, // Dec 12 2026 (review)
    // Nov 27 2026 (sweep): remembered
    { ifFlag: 'eqx-bt-b6-folded-miseon', then: [
      { n: "They'd had the half-moons for breakfast first, out of the freezer and steamed, and Solar's had come out of the steamer looking exactly like Miseon's, the thumb-mark and the little horns and all. Miseon had looked at the plate and not said which were whose. Neither had she." }
    ] }, // Dec 12 2026 (review) (a stray second comma left a hole in the scene array; scene.js ends a scene at a hole)
    { ifFlag: 'eqx-bt-b6-folded-own', then: [
      { n: "They'd had the half-moons for breakfast first, out of the freezer and steamed, and Solar's had come out exactly as terrible as they'd gone in, crumpled, leaning, unmistakable. Mrs. Kim had eaten two of them before anyone else could and said, with her mouth full, that she was the only one allowed to." }
    ] }, // Dec 12 2026 (review) (a stray second comma left a hole in the scene array; scene.js ends a scene at a hole)
    { ifFlag: 'eqx-bt-b6-tteok-frozen', then: [
      { n: "The sealed packet of rice cake was still in the back of the freezer, flat, where she'd put it on the thirtieth for whoever wanted it on the first." },
      { n: "Nobody had wanted it. Mrs. Kim made the soup with the half-moons and nothing else, and didn't look at the freezer door once, which meant she'd looked at it all morning." } // Dec 12 2026 (review)
    ] }, // Dec 12 2026 (review) (a stray second comma left a hole in the scene array; scene.js ends a scene at a hole)
    { ifFlag: 'eqx-bt-b6-tteok-left', then: [
      { n: "The sealed packet of rice cake was still on the shelf over the rice cooker, propped against the soy sauce with its price sticker out, where she'd left it for people to decide. Everyone had decided. Mrs. Kim made the soup with the half-moons and nothing else, and the packet watched her do it." } // Dec 12 2026 (review)
    ] },
    { n: "The mothers went slowly. The cold got into the seams. Mrs. Kim had her arm through Miseon's and Miseon had her arm through Solji's and the three of them came up the steps in a row like that, at the pace of the slowest, and nobody behind them overtook." },
    { n: "Solji's coat was done up to the last button. Nobody had seen her back since November. Jaesang walked a step behind her the whole way, never touching, his hand out a little at her waist, not quite there, a man walking behind a child on a wall." }, // Dec 12 2026 (review)
    { n: "They drew fortunes. Junpei read his twice.", sfx: 'page' },
    { s: 'yukari', f: 'neutral', t: "Well? What'd you get?" },
    { s: 'junpei', f: 'neutral', t: "...Great blessing." },
    { s: 'yukari', f: 'surprised', t: "That's the best one. Junpei, that's the best one there is." },
    { s: 'junpei', f: 'sad', t: "Yeah. I can read." },
    { n: "He folded it very small and put it in his wallet without another word, which was so unlike him that Yukari took his elbow for the rest of the morning." },
    { n: "The three mothers drew theirs together. Mrs. Kim read hers out at once, in Korean, then in her careful Japanese." },
    { s: 'kim-mom', f: 'happy', t: "A long journey, a safe return." },
    { n: "She laughed at it, a little too loud. Solji read hers to herself." },
    { s: 'solji-runners', f: 'neutral', t: "It says wait." },
    { n: "She folded it. Miseon didn't read hers aloud at all. She looked at it, and turned the ring on her right hand once, all the way round, and then held the paper out to the other two." },
    { s: 'miyeon-strangers', f: 'neutral', t: "...The same branch. All three. If we tie them apart, we'll lose track." },
    // CG: eqx-three-fortunes — three women's hands in winter gloves tying three folded paper fortunes side by side onto one bare branch at a shrine, snow on the twigs; one glove is pulled back from a red seam at the wrist.
    { cg: 'eqx-three-fortunes' },
    { n: "They tied them to the same branch. Three white knots in a row on a bare twig, so close the papers touched." },
    { n: "Mrs. Kim's gloves were too thick to do the knot and she took one off, and the cold got at the seam round her wrist, and she hissed, and Miseon did her knot for her without being asked." },
    { place: 'Naganaki Shrine · Steps', time: 'Daytime', bg: 'eqx-shrine-steps-day', soft: true },
    { n: "Afterward, they sat on the long bench by the steps with amazake, mothers and children and dog, while the fathers queued for the fire to burn last year's amulets. Ken was in front of the three of them on the step below with Koromaru's head in his lap." },
    { s: 'ken', f: 'neutral', t: "Can you tell the one about the sun and the moon? You all know it. Solar said you all told it to her." },
    { n: "He meant it kindly. He meant: you're all here, you're all alive, tell me something ordinary. Solar saw it land." },
    { n: "Solji opened her mouth. Then closed it. Mrs. Kim laughed, a small confused laugh, and put her hand to her forehead under her hat as if she'd walked into a room and forgotten why." },
    { s: 'kim-mom', f: 'sad', t: "I... There's a tiger. Isn't there. There's a mother, and the rice cakes. I did the voice. Solar, {~I did the voice, didn't I?~} Every night. I know I did. I can't..." },
    { s: 'solji-runners', f: 'sad', t: "I can see the book. The picture on the front. I can't see what's inside it." },
    { n: "Miseon said nothing. She looked at her hands. Ken had gone white; he started to say sorry and couldn't get it out." },
    { n: "It had taken it out of them. Solar had known; she'd heard it, below, on the floors of the Tree, the whole tale told perfectly in three voices that weren't theirs." },
    { n: "She hadn't known it would look like this. Three women on a bench at New Year who'd each told a story every night of a child's life and now couldn't find the first line." },
    // Nov 27 2026 (sweep): remembered
    { ifFlag: 'eqx-tale-tiger', then: [
      { n: "In May, on a veranda under paper lanterns, she'd said *you skipped the tiger* to an old woman smoothing Ken's hair, and the old woman had said *silly of me, I'm getting old*." },
      { n: "She understood now what she'd been listening to that night. Not a story with a gap in it. A story with a bite taken out of it, and here, on the bench, were the three women the bite had been taken from." }
    ] },
    { choose: [
      { t: "(Tell it to them. All of it. The tiger too.)", flag: 'eqx-ny-told-tiger', then: [
        { n: "So she told it. On the step below them, beside Ken, with her amazake going cold in her hands. She told it the way Solji had, in English with the names left in." },
        { n: "Then she told the middle the way Miseon had, low, as if the lights were off. And when she got to the tiger at the door she did the voice, Mrs. Kim's voice, the tiger's voice, so well that Ken flinched." },
        { n: "She told all of it. The rope. The rotten one. The {!sorghum gone red!}." },
        { n: "When she finished, Mrs. Kim was crying, openly, both hands over her mouth, and laughing through it. Solji had her eyes shut." },
        { n: "And Miseon, who never asked for anything, reached down and put her bare hand on top of Solar's head, as if it were bedtime and Solar were small, and left it there, and didn't say a word." },
        { s: 'kim-mom', f: 'happy', t: "That's it. That's the voice. Oh, that's terrible. I was terrible. You do it better than I did." }
      ] },
      { t: "(Tell it to them. Skip the tiger.)", flag: 'eqx-ny-skipped-tiger', then: [
        { n: "So she told it. The mother walking home over the hills. The brother and sister. The golden rope, coming down out of a clear sky. She left the tiger out. It wasn't that sort of day." },
        { n: "When she got to the end, the two of them climbing up into the light, Solji opened her eyes." },
        { s: 'solji-runners', f: 'surprised', t: "Oh. I know this." },
        { n: "She said it as if it were a song she'd forgotten she knew. Mrs. Kim was nodding. Miseon was very still." },
        { s: 'miyeon-strangers', f: 'neutral', t: "...{.There's a part missing.}." },
        { s: 'solar', f: 'sad', t: "I know. It isn't that sort of day." },
        { n: "Miseon looked at her for a long moment. Then she nodded, once, and took Solar's cold hand off the cup and held it in her lap between both of hers, and that was where it stayed until the fathers came back." }
      ] }
    ] },
    { n: "On the way down the steps, Solar looked back. The branch. Three fortunes, tied so close they touched." },
    { n: "There was a fourth one, now, tied at the end of the row. Folded the same way. Nobody had seen anybody tie it.", sfx: 'glitch' },
    { n: "She didn't go back up to read it. She knew what it said. {|}She'd known the handwriting all year." },
    { ifFlag: 'dead.shinjiro', then: [
      { n: "At the bottom, Ken stopped at the amazake stall and bought one more cup and carried it all the way back to the dorm without drinking it, and put it on the counter by the stove, and left it there to go cold." }
    ] },
    { flag: 'eqx-new-year-done' }
  ] },

  // ── 1/20 · The Kept (full moon; op eqx-0120) ─────────────────────────────────────────────────────────────────────────
  // Who is kept: a yes to their ask (asks.<id> = 'yes') or Solar's "Stay. Please." (eqx-asked-<id>). Six can die if their row
  // isn't reached by dawn (dead.<id>); the protected are pulled out at dawn whatever happens; Bunkichi always dies; Mr. Iori is
  // kept if he went to Mrs. Oka's suppers (eqx-iori-supper, links/junpei.js) and dies unreached (eqx-iori-dead). Rows reached:
  // 1-4 by the Thread (eqx-strand-* count), picked in the player's order (a mingle loop).
  { id: 'eqx-0120', date: '1/20', slot: 'evening', consumes: true, title: 'the kept', place: 'Iwatodai Dorm · Lounge', time: 'Evening',
    cast: { solar: 'Solar', mitsuru: 'Mitsuru', fuuka: 'Fuuka', chenle: 'Chenle', akihiko: 'Akihiko', haechan: 'Haechan', jungwon: 'Jungwon', jihoon: 'Jihoon', yunjin: 'Yunjin', hanni: 'Hanni', hyein: 'Hyein', minji: 'Minji', cherry: 'Cherry', chaewon: 'Chaewon', sakura: 'Sakura', kazuha: 'Kazuha', eunchae: 'Eunchae', mark: 'Mark', junpei: 'Junpei', mitsuko: 'Mitsuko', bunkichi: 'Bunkichi', ken: 'Ken', jaehyun: 'Jaehyun' },
    scene: [
    // Who's kept tonight.
    { ifChoice: { 'asks.cherry': 'yes' }, then: [{ flag: 'eqx-kept-cherry' }] },
    { ifChoice: { 'asks.chaewon': 'yes' }, then: [{ flag: 'eqx-kept-chaewon' }], else: [{ ifFlag: 'eqx-asked-chaewon', then: [{ flag: 'eqx-kept-chaewon' }] }] },
    { ifChoice: { 'asks.sakura': 'yes' }, then: [{ flag: 'eqx-kept-sakura' }], else: [{ ifFlag: 'eqx-asked-sakura', then: [{ flag: 'eqx-kept-sakura' }] }] },
    choiceFlag('asks.kazuha', 'yes', 'eqx-kept-kazuha'),
    choiceFlag('asks.eunchae', 'yes', 'eqx-kept-eunchae'),
    { ifChoice: { 'asks.mark': 'yes' }, then: [{ flag: 'eqx-kept-mark' }], else: [{ ifFlag: 'eqx-asked-mark', then: [{ flag: 'eqx-kept-mark' }] }] },
    choiceFlag('asks.yunjin', 'yes', 'eqx-kept-yunjin'),
    { ifChoice: { 'asks.hyein': 'yes' }, then: [{ flag: 'eqx-kept-hyein' }], else: [{ ifFlag: 'eqx-asked-hyein', then: [{ flag: 'eqx-kept-hyein' }] }] },
    { ifChoice: { 'asks.jihoon': 'yes' }, then: [{ flag: 'eqx-kept-jihoon' }], else: [{ ifFlag: 'eqx-asked-jihoon', then: [{ flag: 'eqx-kept-jihoon' }] }] },
    { ifChoice: { 'asks.hanni': 'yes' }, then: [{ flag: 'eqx-kept-hanni' }], else: [{ ifFlag: 'eqx-asked-hanni', then: [{ flag: 'eqx-kept-hanni' }] }] },
    choiceFlag('asks.minji', 'yes', 'eqx-kept-minji'),
    { ifFlag: 'eqx-iori-supper', then: [{ flag: 'eqx-kept-iori' }] },
    { flag: 'eqx-kept-bunkichi' },
    // The Thread: how many rows can be reached before dawn.
    ...strands(),
    { ifCount: { of: STRANDS, min: 12 }, then: [{ flag: 'eqx-reach-4' }], else: [
      { ifCount: { of: STRANDS, min: 8 }, then: [{ flag: 'eqx-reach-3' }], else: [
        { ifCount: { of: STRANDS, min: 4 }, then: [{ flag: 'eqx-reach-2' }], else: [{ flag: 'eqx-reach-1' }] }] }] },
    { place: 'Iwatodai Dorm · Lounge', time: 'Evening', bg: 'iwatodaidorm-livingroom-night-winter', music: 'badfeeling' },
    { n: "The full moon rose at five, white and enormous over the river, and by six the phone in the lounge had started ringing and didn't stop.", sfx: 'beep' },
    { n: "Mitsuko, first. Bunkichi had gone out at four in his good coat, the one he wore to the temple, and said he was only going round the corner, and hadn't come back." },
    { s: 'mitsuko', f: 'worried', t: "He was smiling. He's been {_smiling_} all week." },
    { n: "She said it twice, as if it were the frightening part, and it was." },
    { ifFlag: 'eqx-kept-iori', then: [
      { n: "Then a number Junpei knew. He picked it up himself and listened and didn't say anything and put it down. His father's neighbor. Mr. Iori had gone out at four. In his good coat.", sfx: 'click' }, // Dec 13 2026 (Kat's answers) (American spelling)
      { n: "Junpei stood by the phone with his hand still on it." }
    ] },
    { ifFlag: 'eqx-kept-cherry', then: [
      { n: "Then the guesthouse. Cherry had gone out to the bakery at half four to *do the morning dough early* and her phone was ringing on her bed." } // Dec 12 2026 (review)
    ] },
    { ifCount: { of: ['eqx-kept-chaewon', 'eqx-kept-sakura', 'eqx-kept-kazuha', 'eqx-kept-eunchae'], min: 1 }, then: [
      { ifFlag: 'eqx-kept-yunjin', then: [
        { n: "Jaehyun, from the guesthouse, his voice very flat and very fast." },
        { s: 'jaehyun', f: 'serious', t: "The girls' room. Beds made. Coats gone. Every pair of indoor shoes in a row by the door, toes out." }
      ], else: [
        { n: "Yunjin, ringing from the guesthouse, where she'd run the moment the first call came, her voice very flat and very fast." },
        { s: 'yunjin', f: 'serious', t: "The girls' room. Beds made. Coats gone. Every pair of indoor shoes in a row by the door, toes out." }
      ] },
      { n: "The way you'd leave them if you were coming straight back." },
      { ifCount: { of: ['eqx-kept-chaewon', 'eqx-kept-sakura', 'eqx-kept-kazuha', 'eqx-kept-eunchae'], max: 3 }, then: [
        { n: "Not all four of them were gone. That was worse, somehow. The ones who were left were sitting on their beds with their hands in their laps, looking at the shoes." }
      ] }
    ] },
    { ifFlag: 'eqx-kept-mark', then: [
      { n: "Mark's room at the guesthouse was empty, the lamp still on over his keyboard, a pencil on the music stand. Jaehyun found it. He rang the dorm." },
      { s: 'jaehyun', f: 'serious', t: "Mark's not here." },
      { n: "That was all he said. He didn't hang up, and Solar listened to him breathe for ten seconds before Mitsuru took the phone." }
    ] },
    { ifCount: { of: ['eqx-kept-yunjin', 'eqx-kept-hyein', 'eqx-kept-jihoon', 'eqx-kept-hanni', 'eqx-kept-minji'], min: 1 }, then: [
      { n: "And then their own. Nobody had seen them leave. Nobody had heard a door. At the dorm Koromaru was lying across his, awake, ears flat, and he hadn't moved." }, // Dec 12 2026 (review)
      { ifFlag: 'eqx-kept-yunjin', then: [{ n: "Yunjin's bed. Made. The light left on, the way she'd slept since December. Her phone on the pillow, still lit, the last message unsent: *sol i'm just going to*." }] },
      { ifFlag: 'eqx-kept-hyein', then: [{ n: "Hyein's half of the room. Hanni standing in the doorway of it with her hand over her mouth." }] },
      { ifFlag: 'eqx-kept-hanni', then: [{ n: "Hanni's coat gone from its hook. Hyein holding the hanger." }] },
      { ifFlag: 'eqx-kept-jihoon', then: [{ n: "Jihoon's lighter on the guesthouse step, and his shoes, side by side, and his socks folded inside them." }] },
      { ifFlag: 'eqx-kept-minji', then: [{ n: "Minji's camera on her desk, recording, pointed at her empty bed. The clip was forty minutes long. It showed her get up at twenty past four, smiling, and put on her coat, and walk out of frame." }] }
    ] },
    { n: "Mitsuru wrote every name on the whiteboard under ARRIVALS, where they'd written the newcomers all year, and drew a line under the list, and stood looking at it.", sfx: 'scratch' },
    { s: 'mitsuru', f: 'serious', t: "Everyone who was asked. Everyone who said yes. Fuuka?" },
    { s: 'fuuka', f: 'sad', t: "...The bottom of the Well. The field. I can feel them. They're all asleep. They're... happy. {%They're so happy%}, Mitsuru-senpai." },
    { s: 'chenle', f: 'serious', t: "And there's something growing. I can hear it. Like listening to a lawn. It's growing into them." },
    { place: 'The Well · The Sorghum Field', time: 'The Red Hour', bg: 'eq-well-8', music: 'fullmoon' },
    { dark: true },
    { n: "The red came at midnight. They went down the rope." },
    { n: "The field was taller than in December. Red sorghum to the horizon under a red sky, the stars underfoot, the heads of the grain heavy and bowed; and walking the rows, slow, between them, a thing like a farmer with its arms out." },
    { n: "A scarecrow made of grain sacks and a garden coat, sowing something from a bag at its hip, handful after handful, over the rows, into the dark between the stalks." },
    { n: "Where it sowed, the sorghum grew. They could hear it. A crackling, steady, everywhere, like a fire in green wood.", sfx: 'crack' },
    { s: 'fuuka', f: 'surprised', t: "It's planting them. It's planting the rows deeper. Every handful, the roots go further in. {^Stop it!^} Please, stop it first!" },
    { summon: 'haenim', name: 'Haenim', sub: 'Before dawn.' },
    { battle: { id: 'eqx-0120', op: 'eqx-0120', kind: 'operation', title: 'Full Moon · The Kept', desc: 'The Sorghum Field under a full red sky, the rows grown tall, and something walking them with its arms out, sowing.', forced: true } },
    { music: 'badfeeling' },
    { n: "It came apart into seed. Its sacks split and poured out over the field in a long hiss, and its coat lay down empty in a row, and the crackling of the roots slowed. It didn't stop.", sfx: 'fall' },
    // Dec 12 2026 (Kat): more gore
    { n: "Not all of it was seed. In the hiss there were teeth, and little white bones the size of finger joints, pattering down into the furrows like hail on a roof, and the roots took them as they landed, the way they took everything.", sfx: 'rattle' },
    { n: "Chenle's voice in her ear, very calm, the calm of somebody who has decided to be calm because there's no other useful thing to be." },
    { s: 'chenle', f: 'serious', t: "Okay. The roots are still going in. Slower. Dawn up there is six-forty-one. When the hour ends down here, everything still in a row stays in it. Fuuka can hold the lines open to the rows. Each line is one of us. One strand. I'm counting how many we've got." },
    { ifFlag: 'eqx-reach-4', then: [{ s: 'chenle', f: 'happy', t: "...Four. We can hold four lines. That's a lot. That's a really lot. Go." }] },
    { ifFlag: 'eqx-reach-3', then: [{ s: 'chenle', f: 'serious', t: "Three. We can hold three. Pick. I'm sorry. Pick." }] },
    { ifFlag: 'eqx-reach-2', then: [{ s: 'chenle', f: 'sad', t: "Two. Two lines. I'm sorry. I'm so sorry, that's all there is. Pick." }] },
    { ifFlag: 'eqx-reach-1', then: [{ s: 'chenle', f: 'sad', t: "...One. There's one line that'll hold. Fuuka's trying for another. It keeps snapping. Solar. Pick one." }] },
    { n: "The rows ran away from them in every direction under the red sky. And in the rows, standing, among the stalks, where you'd look for a scarecrow: people." },
    { n: "Asleep on their feet with their eyes closed and their hands at their sides, like children told to stand still for a photograph. Smiling. Every one of them smiling the same small, private, satisfied smile, the smile of someone who has been told something lovely. The sorghum had grown up round them to the shoulder." },
    { n: "Thin white roots came out of the ground and went into their sleeves and their collars and their open mouths; into their ears; under their fingernails, threading up the backs of their hands under the skin, pale lines, branching, like veins drawn on in pencil, toward the wrist, toward the heart." },
    // CG: eqx-the-kept — a field of tall red sorghum under a red sky, the stars reflected underfoot; among the rows, people standing asleep on their feet with their eyes closed and small smiles, pale roots threading from the soil into their sleeves and the backs of their hands.
    { cg: 'eqx-the-kept' },
    { n: "There were strangers in the rows. Dozens. A woman from the flower shop. The old man from the bathhouse who'd stopped coming in November. The station grandmother." },
    { n: "People Solar half-knew by sight from a year of walking past them. Further off, more. The field went on, and the rows went on, and the people in them went on." },
    { cg: null },
    { n: "And nearer, she found them. The ones she knew by name." },
    // The rows (an option shows only for someone kept tonight): pick in order until the Thread runs out.
    ...(() => {
      // Who gets to a row first depends on who is still standing in one of their own (kept, and not pulled out yet).
      const cherryIn = "Cherry was in a row near the rope with her apron still on under her coat and flour on her cheek, real flour, bakery flour, the good kind. She was smiling at nothing.";
      const cherryBySolar = () => [
        { n: cherryIn },
        { n: "Solar took hold of her by both shoulders and pulled, and the roots came out of her the way roots come out of wet ground, long and white and then red at the ends, and she screamed in her sleep and woke screaming." },
        { s: 'cherry', f: 'surprised', t: "Where's Jihoon?" },
        { n: "It was the first thing she said, before she knew where she was." },
        { s: 'solar', f: 'serious', t: "We're getting him." },
        { n: "She didn't know yet if it was true." }
      ];
      const cherryByJihoon = lead => [
        { n: cherryIn },
        { n: lead + " He didn't wait for anyone; he took hold of her by both shoulders and pulled, and the roots came out of her the way roots come out of wet ground, long and white and then red at the ends, and she screamed in her sleep and woke screaming into his chest." },
        { s: 'jihoon', f: 'scared', t: "I've got you. I've got you. I've got you, idiot." },
        { n: "Over and over, in a voice nobody had ever heard him use. He held on." }
      ];
      const chaewonWith = who => [
        { n: "Chaewon was standing very straight, like she was waiting to go on. Her lips were moving. Counting. *Five, six, seven, eight.*" },
        { n: who + " took one arm and Solar took the other and they pulled, and the roots came out of her wrists in long red threads, and Chaewon woke on *eight*." },
        { s: 'chaewon', f: 'surprised', t: "We're one short." },
        { n: "She said it very clearly. Then she started to cry." }
      ];
      const hyeinBySolar = () => [
        { n: "Hyein was in the row with her eyes closed and her face wet. Nobody was there yet. Nobody who'd have run." },
        { n: "Solar got her by the coat with both fists, the way Hanni had had her by the coat on the dorm steps in April, and pulled, and the roots weren't giving, and Haechan got his arms round both of them and the three of them went over backward into the stalks and the roots came out all at once with a sound like a sheet tearing.", sfx: 'cloth' },
        { n: "Hyein coughed, and coughed." },
        { s: 'hyein', f: 'crying', t: "I knew I'd open it. I always knew I would." },
        { s: 'hyein', f: 'scared', t: "...Where's unnie?" },
        { n: "She looked past Solar's shoulder down the rows, and Solar didn't answer fast enough." }
      ];
      const hyeinByHanni = () => [
        { n: "Hyein was in the row with her eyes closed and her face wet. Hanni was already there; she'd run." },
        { n: "She had Hyein by the coat with both fists, the way she'd had her by the coat on the dorm steps in April, and she was pulling and the roots weren't giving, and Solar got her arms round both of them and the three of them went over backward into the stalks and the roots came out all at once with a sound like a sheet tearing.", sfx: 'cloth' },
        { n: "Hyein coughed, and coughed." },
        { s: 'hyein', f: 'crying', t: "I knew I'd open it. I always knew I would." },
        { s: 'hanni', f: 'angry', t: "You didn't. You didn't. You didn't." }
      ];
      const hanniIn = "Hanni was standing in front of an empty space. Arms a little out, the way she stood in front of Hyein in a crowd. Guarding nothing.";
      const hanniBySolar = () => [
        { n: hanniIn },
        { n: "Solar reached her first and pulled her backward into her own arms, and the roots came out of Hanni's back where she'd been standing, and Hanni woke.", sfx: 'soft' },
        { s: 'hanni', f: 'scared', t: "Where is she?" },
        { s: 'solar', f: 'serious', t: "We're getting her. I've got your back. For once somebody's got yours." }
      ];
      const hanniByHyein = () => [
        { n: hanniIn },
        { n: "Hyein reached her first and pulled her backward into her own arms, and the roots came out of Hanni's back where she'd been standing, and Hanni woke.", sfx: 'soft' },
        { s: 'hanni', f: 'scared', t: "Where is she?" },
        { s: 'hyein', f: 'crying', t: "Here. I'm here. I'm behind you. I've got the back for once." }
      ];
      const ROWS = [
        { t: "(Cherry's row.)", when: { ifFlag: 'eqx-kept-cherry' }, flag: 'eqx-reached-cherry', then: [
          { ifFlag: 'eqx-kept-jihoon', then: [{ ifFlag: 'eqx-reached-jihoon', then: cherryByJihoon("Jihoon got there before Solar did, with the dirt of his own row still on his knees."), else: cherryBySolar() }], else: cherryByJihoon("Jihoon got there before Solar did.") }
        ] },
        { t: "(Chaewon's row.)", when: { ifFlag: 'eqx-kept-chaewon' }, flag: 'eqx-reached-chaewon', then: [
          { ifFlag: 'eqx-kept-yunjin', then: [{ ifFlag: 'eqx-reached-yunjin', then: chaewonWith('Yunjin'), else: chaewonWith('Haechan') }], else: chaewonWith('Yunjin') }
        ] },
        { t: "(Sakura's row.)", when: { ifFlag: 'eqx-kept-sakura' }, flag: 'eqx-reached-sakura', then: [
          { n: "Sakura had her head tilted, listening, the way she listened to a crowd before she spoke into it. The roots were in her ears." },
          { n: "Solar put her hands over Sakura's ears, both of them, like covering a child's ears at a loud noise, and pulled her back out of the row by the head, and the roots came with her, out of the ground, out of her, a soft tearing sound inside her skull she would hear for the rest of her life." },
          { s: 'sakura', f: 'surprised', t: "What was I listening to?" },
          { n: "Nobody told her." }
        ] },
        { t: "(Kazuha's row.)", when: { ifFlag: 'eqx-kept-kazuha' }, flag: 'eqx-reached-kazuha', then: [
          { n: "Kazuha was en pointe. Asleep, in the dirt, in her boots, on the tips of her toes, perfectly balanced, the roots wound up her legs like ribbons on a shoe. It took Akihiko and Solar both. When they lifted her down off her toes she woke and looked at her feet." },
          { s: 'kazuha', f: 'neutral', t: "I can't feel them." },
          { n: "She said it quite calmly. Then the blood came back." },
          { s: 'kazuha', f: 'surprised', t: "Oh. There they are." },
          { n: "She bit her sleeve not to scream." }
        ] },
        { t: "(Eunchae's row.)", when: { ifFlag: 'eqx-kept-eunchae' }, flag: 'eqx-reached-eunchae', then: [
          { n: "Eunchae was humming. The lullaby. The tune Mrs. Oka hummed in the kitchen in May, the tune at the bottom of the Well in April, and Eunchae had it perfectly, every note, the way she picked up any tune after one hearing." },
          { n: "Solar pulled her out by the hands. The roots came out from under her nails one by one, ten small red threads, and she stopped humming on the wrong note and woke." },
          { s: 'eunchae', f: 'surprised', t: "That's not one of ours. {%Whose song is that?%}" },
          { s: 'eunchae', f: 'sad', t: "Why do I know it?" }
        ] },
        { t: "(Mark's row.)", when: { ifFlag: 'eqx-kept-mark' }, flag: 'eqx-reached-mark', then: [
          { n: "Mark was standing with his hands slightly lifted at his sides, fingers curved, as if over keys. His coat was buttoned to the top." },
          { n: "Haechan reached him first and didn't make any of the hundred jokes, just took hold of him round the chest from behind and hauled, and the roots came out of Mark's fingertips with a sound like strings snapping, ten of them, one after another, and Mark woke with his hands in the air playing nothing.", sfx: 'cloth' },
          { s: 'mark', f: 'surprised', t: "...Hyuck?" },
          { s: 'haechan', f: 'sad', t: "Yeah." },
          { n: "He didn't let go for a while." }
        ] },
        { t: "(Mr. Iori's row.)", when: { ifFlag: 'eqx-kept-iori' }, flag: 'eqx-reached-iori', then: [
          { n: "Junpei found his father. He'd known where to look without being told; he'd gone straight down the row like he'd been there before. Mr. Iori was standing in his good coat, shaved, his hair combed, smiling the way Junpei said he'd smiled in the photos from before. Junpei didn't pull gently." },
          { n: "He put his shoulder into his father's chest and drove him backward out of the row like a tackle, and the roots tore out of the old man's mouth and he coughed red into the dirt on his hands and knees, and Junpei knelt behind him with both arms round him and held his head up off the ground.", sfx: 'hit' },
          { s: 'junpei', f: 'sad', t: "You don't get to. {^You hear me?^} You don't get to. Three hundred and twenty days. You don't get to do it like this." }
        ] },
        { t: "(Bunkichi's row.)", when: { ifFlag: 'eqx-kept-bunkichi' }, flag: 'eqx-reached-bunkichi', then: [
          { n: "Bunkichi was near the rope, at the end of a row, in his temple coat. He wasn't asleep. He was the only one in the field who wasn't." },
          { n: "He was standing among the stalks with the roots all through him, up to his throat, and he turned his head when he heard her coming, slowly, with a sound like paper, and smiled at her. His own smile. Not the field's." },
          { s: 'bunkichi', f: 'neutral', t: "Ah. The girl from the dinner. Don't. {.Don't pull, dear.}. It's all right. It's all the way in. I can feel it near my heart. It isn't unkind." },
          { s: 'bunkichi', f: 'neutral', t: "She said one more day. One more day, and you never know who might come to the door. And I thought, well. You never do know. Forty years, and you never do know. It might have been the day." }
          // He dies at dawn either way (see below).
        ] },
        { t: "(Yunjin's row.)", when: { ifFlag: 'eqx-kept-yunjin' }, flag: 'eqx-reached-yunjin', then: [
          { n: "Yunjin was standing with her hand held out flat to the space on her left. Asleep. Smiling. The roots had come up her arm to the elbow under the skin of the outstretched hand, pale lines, and she was holding it out to somebody who wasn't there." },
          { n: "Solar stepped into the space on her left. She took the hand. The roots came out of Yunjin's palm into Solar's, hot, wet, and Yunjin woke with a sound like coming up from deep water and said *Sol* in her gravel voice and held on so hard both their hands bled." }
        ] },
        { t: "(Hyein's row.)", when: { ifFlag: 'eqx-kept-hyein' }, flag: 'eqx-reached-hyein', then: [
          { ifFlag: 'eqx-kept-hanni', then: [{ ifFlag: 'eqx-reached-hanni', then: hyeinByHanni(), else: hyeinBySolar() }], else: hyeinByHanni() }
        ] },
        { t: "(Hanni's row.)", when: { ifFlag: 'eqx-kept-hanni' }, flag: 'eqx-reached-hanni', then: [
          { ifFlag: 'eqx-kept-hyein', then: [{ ifFlag: 'eqx-reached-hyein', then: hanniByHyein(), else: hanniBySolar() }], else: hanniByHyein() }
        ] },
        { t: "(Jihoon's row.)", when: { ifFlag: 'eqx-kept-jihoon' }, flag: 'eqx-reached-jihoon', then: [
          { n: "Jihoon was standing with his head back and his eyes closed and his mouth a little open, like someone at a concert. Nobody watching him. Nobody filming. That had been the ask." },
          { n: "Solar grabbed him by his collar and pulled, and he came out of the row easily, horribly easily, like he'd been waiting for someone to bother, and woke and looked at her.", sfx: 'cloth' },
          { s: 'jihoon', f: 'neutral', t: "Oh. It's you." },
          { s: 'jihoon', f: 'sad', t: "No. Don't. Don't look at me like that. I'm fine." },
          { n: "{|}He wasn't." }
        ] },
        { t: "(Minji's row.)", when: { ifFlag: 'eqx-kept-minji' }, flag: 'eqx-reached-minji', then: [
          { n: "Minji was standing with her hands up in front of her face in the shape of a camera, framing something. Framing nothing. A frame round the dark." },
          { n: "Solar pulled her hands down and the roots came out of the joints of her fingers and Minji woke, and looked at her, at Solar's face, really looked, without anything between them." },
          { s: 'minji', f: 'tender', t: "Oh. There you are. I couldn't find you in the frame." }
        ] }
      ];
      return [
        { ifFlag: 'eqx-reach-4', then: [{ mingle: { pick: 4 }, choose: ROWS }] },
        { ifFlag: 'eqx-reach-3', then: [{ mingle: { pick: 3 }, choose: ROWS }] },
        { ifFlag: 'eqx-reach-2', then: [{ mingle: { pick: 2 }, choose: ROWS }] },
        { ifFlag: 'eqx-reach-1', then: [{ mingle: { pick: 1 }, choose: ROWS }] }
      ];
    })(),
    { n: "Then the lines snapped. All at once. Fuuka cried out in her ear like she'd been hit.", sfx: 'glitch' },
    { s: 'fuuka', f: 'sad', t: "I can't... I can't hold any more. I'm sorry. I'm sorry. It's dawn up there. {~It's dawn.~}" },
    { music: 'eerie' },
    { n: "The sky under their feet went pale. The red overhead went thin. And all over the field, in every row, the crackling stopped." },
    { n: "The ones she hadn't reached didn't wake. That was how dawn came to the field. Not light. {_Quiet._}" },
    // Dawn: the protected kept are pulled out whatever happens.
    { ifCount: { of: ['eqx-kept-yunjin', 'eqx-kept-hyein', 'eqx-kept-jihoon', 'eqx-kept-hanni', 'eqx-kept-minji'], min: 1 }, then: [
      { n: "Some of them, the field let go. She never understood why. They came out of the rows at the last moment on their own, falling forward out of the stalks onto their hands and knees with the roots tearing loose behind them all at once, as if something had decided it didn't want them after all. As if they'd been held for the wrong person." },
      { ifFlag: 'eqx-kept-yunjin', then: [{ ifFlag: 'eqx-reached-yunjin', else: [
        { n: "Yunjin fell out of her row at the very last minute and lay on her face in the dirt and didn't move.", sfx: 'thud' },
        { n: "When Solar turned her over, the roots had gone all the way up her arm, under the skin, and stopped a finger's width from her collarbone, and the arm was white and cold to the shoulder and the hand wouldn't close. She was breathing. Her eyes were open. She didn't know anyone for an hour." }
      ] }] },
      { ifFlag: 'eqx-kept-hyein', then: [{ ifFlag: 'eqx-reached-hyein', else: [
        { ifFlag: 'eqx-kept-hanni', then: [{ n: "Hyein came out choking. The roots had been in her throat. She lay with her head in Solar's lap breathing through a sound like a straw, and Solar talked to her in English about nothing, the snow at home, the radiator in her and Hanni's room, and didn't stop for the whole climb." }], else: [{ n: "Hyein came out choking. The roots had been in her throat. She lay with her head in Hanni's lap breathing through a sound like a straw, and Hanni rocked her and talked to her in English about nothing, the snow at home, the radiator in their room, and didn't stop for the whole climb." }] }
      ] }] },
      { ifFlag: 'eqx-kept-hanni', then: [{ ifFlag: 'eqx-reached-hanni', else: [
        { n: "Hanni came out backward, as if somebody had pulled her, and lay staring at the pale sky underfoot. There were roots still in her back. Thin ones, under the skin, like stitches. They took nine days to come out in the ward, one at a time." }
      ] }] },
      { ifFlag: 'eqx-kept-jihoon', then: [{ ifFlag: 'eqx-reached-jihoon', else: [
        { n: "Jihoon came out on his knees with his hands over his face. The roots had been in his eyes. He couldn't see properly for a week. He said it was fine. He said nobody needed to look at him anyway." },
        { n: "Jungwon sat by his bed in the ward every one of those seven nights and read him the guesthouse's lost-property log, out loud, all of it, because it was the most boring thing he could find." }
      ] }] },
      { ifFlag: 'eqx-kept-minji', then: [{ ifFlag: 'eqx-reached-minji', else: [
        { n: "Minji came out of the row with her hands still up in the shape of the frame, and they wouldn't come down. The roots had set them. It took the ward four days to straighten her fingers. She asked for her camera on the first day and couldn't hold it." }
      ] }] }
    ] },
    // Dawn: whoever can die and wasn't reached.
    { ifFlag: 'eqx-kept-cherry', then: [{ ifFlag: 'eqx-reached-cherry', else: [
      { ifFlag: 'eqx-kept-jihoon', then: [{ ifFlag: 'eqx-reached-jihoon', then: [{ n: "Jihoon found Cherry's row first. He'd run the whole field looking for it from the moment they'd pulled him out of his own, past every other row, with the roots still coming out of him, and he found it at dawn, and he was still too late." }], else: [{ n: "Solar found Cherry's row at dawn. Jihoon found it after her, on his knees, the roots barely out of his eyes, feeling his way along the stalks by touch and saying her name, and he was too late, and so was she." }] }], else: [{ n: "Jihoon found Cherry's row first. He'd run the whole field looking for it, the whole night, past every other row, and he found it at dawn, and he was still too late." }] },
      { n: "She was standing. Eyes open. Smiling. The sorghum had come up through her, not round her: two stalks through the soft of her jaw and out at the cheek, one through her ribs under the apron, the red heads of the grain nodding over her shoulders, so that she seemed to be wearing them." },
      { n: "One of her hands was still lifted at her side in the shape of holding someone's sleeve. His. She'd always held his sleeve." },
      { n: "He pulled the roots with his hands." },
      { n: "He pulled them out of her, one by one, as if it would help, and they came out red and kept coming, and he didn't stop, he didn't stop until his hands were torn open." },
      { n: "Jungwon came and got him round the chest and dragged him off her backward through the stalks, and he fought Jungwon the whole way, and Jungwon held on and said nothing, and when Jihoon finally stopped fighting he just sat in the dirt with Jungwon's arms round him from behind, looking at her, making a sound." },
      { flag: ['dead.cherry', 'eqx-true-closed'] }
    ] }] },
    { ifCount: { of: ['eqx-kept-chaewon', 'eqx-kept-sakura', 'eqx-kept-kazuha', 'eqx-kept-eunchae'], min: 1 }, then: [
      { ifFlag: 'eqx-kept-chaewon', then: [{ ifFlag: 'eqx-reached-chaewon', else: [
        { ifFlag: 'eqx-kept-yunjin', then: [{ ifFlag: 'eqx-reached-yunjin', then: [{ n: "Yunjin found Chaewon. Standing straight. Lips still parted on a count. The stalks had grown up through her feet and into her legs and she was part of the row now, her head bowed with the heads of the grain." }, { n: "Yunjin stood in front of her for a long time and then reached up and closed her mouth, gently, so she'd stop counting." }], else: [{ n: "Solar found Chaewon. Standing straight. Lips still parted on a count. The stalks had grown up through her feet and into her legs and she was part of the row now, her head bowed with the heads of the grain." }, { n: "Solar stood in front of her for a long time and then reached up and closed her mouth, gently, so she'd stop counting." }] }], else: [{ n: "Yunjin found Chaewon. Standing straight. Lips still parted on a count. The stalks had grown up through her feet and into her legs and she was part of the row now, her head bowed with the heads of the grain." }, { n: "Yunjin stood in front of her for a long time and then reached up and closed her mouth, gently, so she'd stop counting." }] },
        { flag: ['dead.chaewon', 'eqx-true-closed'] }
      ] }] },
      { ifFlag: 'eqx-kept-sakura', then: [{ ifFlag: 'eqx-reached-sakura', else: [
        { ifFlag: 'eqx-kept-yunjin', then: [{ ifFlag: 'eqx-reached-yunjin', then: [{ n: "Yunjin found Sakura with her head tilted, still listening. The roots had gone in at her ears and come out at the crown of her head in a little red sheaf, like a hair ornament. She looked like she'd just heard her cue." }], else: [{ n: "Solar found Sakura with her head tilted, still listening. The roots had gone in at her ears and come out at the crown of her head in a little red sheaf, like a hair ornament. She looked like she'd just heard her cue." }] }], else: [{ n: "Yunjin found Sakura with her head tilted, still listening. The roots had gone in at her ears and come out at the crown of her head in a little red sheaf, like a hair ornament. She looked like she'd just heard her cue." }] },
        { flag: ['dead.sakura', 'eqx-true-closed'] }
      ] }] },
      { ifFlag: 'eqx-kept-kazuha', then: [{ ifFlag: 'eqx-reached-kazuha', else: [
        { ifFlag: 'eqx-kept-yunjin', then: [{ ifFlag: 'eqx-reached-yunjin', then: [{ n: "Yunjin found Kazuha still en pointe. Perfectly balanced. The stalks had come up through both her feet and held her there, on the tips of her toes, forever. Yunjin put a hand on her back between the shoulder blades, the way a teacher steadies a dancer, and felt nothing move." }], else: [{ n: "Solar found Kazuha still en pointe. Perfectly balanced. The stalks had come up through both her feet and held her there, on the tips of her toes, forever. Solar put a hand on her back between the shoulder blades, the way a teacher steadies a dancer, and felt nothing move." }] }], else: [{ n: "Yunjin found Kazuha still en pointe. Perfectly balanced. The stalks had come up through both her feet and held her there, on the tips of her toes, forever. Yunjin put a hand on her back between the shoulder blades, the way a teacher steadies a dancer, and felt nothing move." }] },
        { flag: ['dead.kazuha', 'eqx-true-closed'] }
      ] }] },
      { ifFlag: 'eqx-kept-eunchae', then: [{ ifFlag: 'eqx-reached-eunchae', else: [
        { ifFlag: 'eqx-kept-yunjin', then: [{ ifFlag: 'eqx-reached-yunjin', then: [{ n: "Yunjin found Eunchae with her mouth open on a note. A root had grown out of it, slender, white, up past her lips, and opened at the top into a single red head of grain, nodding, like a microphone stand. The lullaby had stopped." }], else: [{ n: "Solar found Eunchae with her mouth open on a note. A root had grown out of it, slender, white, up past her lips, and opened at the top into a single red head of grain, nodding, like a microphone stand. The lullaby had stopped." }] }], else: [{ n: "Yunjin found Eunchae with her mouth open on a note. A root had grown out of it, slender, white, up past her lips, and opened at the top into a single red head of grain, nodding, like a microphone stand. The lullaby had stopped." }] },
        { flag: ['dead.eunchae', 'eqx-true-closed'] }
      ] }] },
      { ifCount: { of: ['dead.chaewon', 'dead.sakura', 'dead.kazuha', 'dead.eunchae'], min: 1 }, then: [ // Dec 12 2026 (review): gated, the line presumes one of the four died
        { ifFlag: 'eqx-kept-yunjin', then: [{ ifFlag: 'eqx-reached-yunjin', then: [{ n: "Yunjin had been in a row herself an hour before, and the roots had come out of her palm red. She walked back to the rope through the rows anyway, with her arms wrapped round herself and her face perfectly blank, and when Solar said her name she said *don't*, and Solar didn't." }], else: [{ n: "Yunjin didn't see them. She was lying by the rope with her white arm across her chest where Akihiko had put her down, not knowing anyone yet. Somebody would have to tell her. Solar already knew it would be her." }] }], else: [{ n: "Yunjin was protected. Something in the field wouldn't touch her. So she lived, that morning, to have found them; and she walked back to the rope through the rows with her arms wrapped round herself and her face perfectly blank, and when Solar said her name she said *don't*, and Solar didn't." }] }
      ] }
    ] },
    { ifFlag: 'eqx-kept-mark', then: [{ ifFlag: 'eqx-reached-mark', else: [
      { n: "Mark was one more row. That was all. No more than that. He stood among the others with his hands lifted at his sides over keys that weren't there, his coat buttoned to the top, his eyes closed, a stalk through the back of his neck and out under his chin like a pin through a collar." },
      { n: "Haechan found him and stood in front of him for a long time and didn't touch him." },
      { n: "There was an envelope in the inside pocket of his coat. You could see the corner of it. Sealed. Nobody opened it. Nobody ever did." },
      { flag: ['dead.mark', 'eqx-true-closed'] }
    ] }] },
    { ifFlag: 'eqx-kept-iori', then: [{ ifFlag: 'eqx-reached-iori', else: [
      { n: "Junpei found his father at dawn. He'd known where to look. He'd gone straight down the row like he'd been there before, and he was too late, and he stood in front of the old man in his good coat, shaved, his hair combed, smiling, with the sorghum up through him, and didn't say anything at all." },
      { n: "Not a word. Not then, and not on the climb, and not in the lounge at seven when the mothers made tea." },
      { flag: 'eqx-iori-dead' }
    ] }] },
    // Bunkichi always dies; Mitsuko finds him.
    { n: "Bunkichi was at the end of a row by the rope, standing, the roots all the way in." },
    { n: "Mitsuko was with him. Nobody saw her come down. A woman past eighty, in her house slippers, who had climbed down a rope in the red hour into the bottom of the Well on her own in the night." },
    { n: "She was standing beside him in the row, holding his hand. The stalks had grown round both of them. They hadn't grown into her. She'd said no to everything all her life, Bunkichi used to say; it drove him mad." },
    { s: 'mitsuko', f: 'neutral', t: "He said yes for our boy. You know that, don't you? One more day. In case the boy came home. Forty years. He planted that tree at your school, our boy. The persimmon. Every autumn the old fool went and looked at it." },
    { s: 'mitsuko', f: 'neutral', t: "Help me take him up, dear. I can't carry him. I'd like him to come home with me." },
    { s: 'akihiko', f: 'sad', t: "I've got him, ma'am. I've got him." },
    { s: 'mitsuko', f: 'serious', t: "Mind his head. He hits it on everything." },
    { n: "They took him up. Akihiko carried him, with one hand spread behind the old man's head the whole climb. He was very light." },
    { n: "The roots came out of him at the last, when the light went, all at once, of their own accord, and fell back into the field like a coat slipping off." },
    { place: 'Gekkoukan High · Courtyard', time: 'Dawn', bg: 'eqx-courtyard-well-day', music: 'tender' },
    { dark: false },
    { n: "They came up into an ordinary January morning, white and cold, the courtyard frozen, the persimmon tree by the school gate bare. Mitsuko sat on the edge of the well with her husband's head in her lap and stroked his hair and looked at the tree." },
    { ifCount: { of: DEAD.slice(2).concat(['eqx-iori-dead']), min: 1 }, then: [
      { n: "Behind them, in the field, the ones they hadn't reached stayed where they were. Nobody could carry them up. The field wouldn't give them. Elizabeth said, weeks later, when she was speaking again, that it never gave anything back that it had been given." } // Dec 12 2026 (review)
    ] },
    { flag: 'eqx-kept-done' }
  ] },

  // ── 1/21 · the ward ──────────────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-ward', date: '1/21', slot: 'evening', consumes: true, title: 'the roots come out', place: 'Tatsumi · Kirijo Ward', time: 'Evening',
    cast: { solar: 'Solar', yunjin: 'Yunjin', hanni: 'Hanni', hyein: 'Hyein', jihoon: 'Jihoon', jungwon: 'Jungwon', junpei: 'Junpei', haechan: 'Haechan', yukari: 'Yukari', 'kim-mom': 'Mrs. Kim', minji: 'Minji' },
    scene: [
    { place: 'Tatsumi · Kirijo Ward', time: 'Evening', bg: 'hospital-ward-night', music: 'tender' },
    { n: "The Kirijo ward in Tatsumi had a whole floor for them again, the way it had in November. The same nurses. The same smell." },
    { n: "The same window at the end of the corridor looking out on the same car park, and the three mothers sitting on the bench under it in a row, because they'd sat there for nine days in November and this was the place in the building that was theirs." },
    { n: "Anyone who'd been in a row had roots still in them. Thin ones. Under the skin, where the doctors couldn't easily go." },
    { n: "They came out on their own, a little at a time, over days; you'd be sitting up in bed eating jelly and feel one moving under your wrist, and then there'd be a red thread on the sheet." },
    { ifCount: { of: ['eqx-kept-yunjin', 'eqx-kept-hyein', 'eqx-kept-jihoon', 'eqx-kept-hanni', 'eqx-kept-minji', 'eqx-reached-cherry', 'eqx-reached-chaewon', 'eqx-reached-sakura', 'eqx-reached-kazuha', 'eqx-reached-eunchae', 'eqx-reached-mark', 'eqx-reached-iori'], min: 1 }, then: [
      { n: "Solar went room to room with a bag of oranges because nobody could think what else you brought people who'd been planted.", sfx: 'bag' },
      { ifFlag: 'eqx-kept-yunjin', then: [
        // CG: eqx-oranges-ward — (96C, Dec 28) Yunjin's room
        { cg: 'eqx-oranges-ward' },
        { ifFlag: 'eqx-reached-yunjin', then: [
          { n: "Yunjin's arm was in a sling, the hand bandaged where the roots had come out of the palm, the pale lines still in the forearm like a map of rivers." },
          { n: "She'd made the nurse leave the light on. She was awake. She looked at Solar coming in and didn't smile and then did, a little, at the oranges." }
        ], else: [
          { n: "Yunjin's arm was in a sling, white to the shoulder, the pale lines still in it like a map of rivers. She'd made the nurse leave the light on. She was awake. She looked at Solar coming in and didn't smile and then did, a little, at the oranges." }
        ] },
        { s: 'yunjin', f: 'sad', t: "I was holding my hand out to someone. In the dream. Somebody on my left. I've always been holding my hand out to someone on my left. I thought it was you. In the dream, I was sure it was you." },
        { s: 'solar', f: 'sad', t: "It was me." }, // Dec 12 2026 (review)
        { s: 'yunjin', f: 'neutral', t: "...Yeah. Yeah, it was. Peel me one of those. I can't do it with one hand." } // Dec 12 2026 (review)
      ] },
      { ifFlag: 'eqx-kept-hyein', then: [
        { n: "Hyein and Hanni had a room together because nobody had been able to make Hanni leave it. Hyein was asleep with the oxygen tube in. Hanni was in the chair with her feet on the bed, awake, reading the same page of a magazine she'd been reading for six hours." },
        { s: 'hanni', f: 'neutral', t: "She keeps saying she always knew she'd open it. Like it was a door in her this whole time. I keep saying she didn't. I don't know which of us is lying." },
        { n: "Solar put two oranges on the blanket by Hyein's hand, where she'd see them when she woke." },
        { s: 'hanni', f: 'neutral', t: "She'll want them peeled. She won't say so. She'll just look at them." },
        { s: 'solar', f: 'neutral', t: "So peel them." },
        { s: 'hanni', f: 'sad', t: "...Yeah. Okay. Give me something to do. Yeah." },
        { n: "She had the first one open before Solar reached the door, the peel coming off in one piece, the magazine face down on the floor." }
      ] },
      { ifFlag: 'eqx-kept-jihoon', then: [
        { ifFlag: 'eqx-reached-jihoon', then: [
          { n: "Jihoon had the sleeves of the ward pajamas pulled down over his wrists and held there in his fists, so that nobody could look at the marks round them." },
          { n: "Jungwon was in the chair by the bed with the guesthouse's lost-property log on his knee, reading aloud. Jihoon was smiling, very slightly, at the ceiling." }
        ], else: [
          { n: "Jihoon's eyes were bandaged. Jungwon was in the chair by the bed with the guesthouse's lost-property log on his knee, reading aloud. Jihoon was smiling, very slightly, at the ceiling." }
        ] },
        { s: 'jungwon', f: 'neutral', t: "One umbrella, black. Found in the lobby. Unclaimed.", sfx: 'page' },
        { s: 'jihoon', f: 'neutral', t: "He's been doing this for nine hours. It's the worst thing that's ever happened to me. Don't make him stop." },
        { s: 'jungwon', f: 'neutral', t: "One glove. Left hand. Found on the stairs." },
        { s: 'jihoon', f: 'smirk', t: "That one's mine. Write that down." },
        { s: 'jungwon', f: 'serious', t: "It's a child's glove." },
        { s: 'jihoon', f: 'neutral', t: "I said what I said." }
      ] },
      { ifFlag: 'eqx-kept-minji', then: [
        { n: "Minji's hands were splinted, every finger, in a row on the blanket. The camera was on the table by the bed, facing the wall." },
        { s: 'minji', f: 'sad', t: "I can't hold it. They say four days. I keep thinking: what if something happens in four days. What if something happens and nobody gets it." },
        { s: 'solar', f: 'serious', t: "Then it happens and nobody gets it." },
        { s: 'minji', f: 'sad', t: "...Yeah. I know. That's what scares me. That's always what scared me." }
      ] },
      { ifFlag: 'eqx-reached-iori', then: [
        { n: "Mr. Iori was at the end of the corridor in a room with the door half open. Junpei was in the doorway, not going in, not going away." },
        { n: "Solar stood beside him. Inside, his father was asleep with his mouth open, shaved, his good coat folded over the chair, the red thread of a root lying on his pillow." },
        { s: 'junpei', f: 'serious', t: "He said yes to supper. That's all. That's all it was. He was lonely and some lady said come eat." },
        { s: 'junpei', f: 'sad', t: "...I'd have said yes. If I was him. That's the bit I can't. I'd have said yes too." }
      ] }
    ] },
    { ifCount: { of: DEAD.slice(2).concat(['eqx-iori-dead']), min: 1 }, then: [
      { place: 'Iwatodai · Temple Cemetery', time: 'Night', bg: 'eqx-temple-cemetery-obon', music: 'tender', soft: true },
      { n: "They buried what they could. Which was nothing. The field kept them. So the stones went up in the temple cemetery behind Iwatodai over empty ground, like graves for people lost at sea, and the monks didn't ask, because the Kirijo Group had asked them not to." },
      { ifFlag: 'dead.cherry', then: [{ n: "Cherry's stone. Jihoon paid for it. He wouldn't say with what. He came every evening he could for a month and stood in front of it smoking and didn't speak, and on the last evening of the month he put a bun from the bakery on the step, and went home, and didn't come again." }] },
      { ifCount: { of: ['dead.chaewon', 'dead.sakura', 'dead.kazuha', 'dead.eunchae'], min: 1 }, then: [{ n: "The girls' stones were in a row. Yunjin had insisted. In a row, the way they'd stood on the culture-festival stage, with the gap where Yunjin would have been kept open at the end, because she wasn't dead and she refused to have her place filled by grass." }] },
      { ifFlag: 'dead.mark', then: [
        { n: "Mark's stone. Haechan stood in front of it with his hands in his pockets." },
        { s: 'haechan', f: 'sad', t: "You never let me finish a song in my life, man." },
        { n: "He said it in English. Then he laughed, once, and then didn't." }
      ] },
      { ifFlag: 'eqx-iori-dead', then: [{ n: "Mr. Iori's stone. Junpei didn't come to see it put up. He came later, alone, and Yukari found him there at midnight sitting with his back to it, talking, she said, the whole time, the most she'd ever heard him talk, and none of it a joke." }] }
    ] },
    { n: "That night Mrs. Kim sat up in her chair by the window in the dorm, the way she slept now, and watched the moon go down past full, and when Solar came down for water at three she held out her hand without turning round, and Solar took it, and stood there in the dark holding it until her feet were cold." },
    { s: 'kim-mom', f: 'sad', t: "{%They were all so happy%}, weren't they. In the rows. I saw. I was in a field too, once. I remember being happy too. That's the part I can't forgive it for." },
    { flag: 'eqx-ward-done' }
  ] },

  // ── 2/3 · Setsubun ───────────────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-setsubun', date: '2/3', slot: 'evening', consumes: true, title: 'demons out', place: 'Iwatodai Dorm · Lounge', time: 'Evening',
    cast: { solar: 'Solar', junpei: 'Junpei', yukari: 'Yukari', 'miyeon-strangers': 'Miseon', 'taesang-strangers': 'Taejoon', 'jaesang-runners': 'Jaesang', 'solji-runners': 'Solji', ken: 'Ken', haechan: 'Haechan', akihiko: 'Akihiko', mitsuru: 'Mitsuru', 'kim-dad': 'Mr. Kim' },
    scene: [
    { place: 'Iwatodai Dorm · Lounge', time: 'Evening', bg: 'iwatodaidorm-livingroom-night-winter', music: 'dorm' },
    { n: "It was Junpei's idea. Of course it was." },
    { n: "He came in at six with a plastic bag from the hundred-yen shop and tipped it out on the lounge table: four bags of roasted soybeans, a cardboard oni mask, horned, red, and a second mask he'd made himself, in his room, with a paper plate and a marker and a lot of yellow and black felt-tip stripes, that was quite clearly, unmistakably, a tiger.", sfx: 'bag-drop' },
    { n: "The lounge went silent. A lounge full of people looked at the paper plate." }, // Dec 12 2026 (review)
    { s: 'junpei', f: 'neutral', t: "Okay. Okay, so. Hear me out." },
    { s: 'yukari', f: 'serious', t: "Junpei." },
    { s: 'junpei', f: 'serious', t: "No, hear me out. It's Setsubun. You throw beans at the demon and it leaves the house. Right? *Oni wa soto.* Everybody does it. Every house in Japan, tonight, right now, little kids screaming at their dads in masks. So I thought. You know. What if we just. Did it. At her." },
    { n: "Taejoon, at the dining table, put down his tea.", sfx: 'clink' },
    { s: 'junpei', f: 'sad', t: "...It's in poor taste. I know it's in poor taste. I've been staring at it in my room for an hour going, Iori, this is in such poor taste. And then I thought: she's eaten half the town and I'm worried about taste. So." },
    { n: "Ken laughed first. He didn't mean to." },
    { n: "It came out of him like a sneeze, a terrible, helpless sound, and he clapped both hands over his mouth and his eyes went huge over them, appalled at himself." },
    { n: "Then Haechan was laughing, low, into his sleeve; and then the whole lounge was, all at once, the way a dam goes, people bent over on the sofa, Mr. Kim wiping his eyes with a napkin, Akihiko with his head down on the table, Mitsuru with one hand pressed flat over her face and her shoulders going." },
    { n: "It wasn't funny. That was why. It was the least funny thing anyone had said all winter, and it had been so long since any of them had laughed like that that their bodies didn't know the difference anymore." },
    { s: 'junpei', f: 'happy', t: "Okay. Okay! Who's wearing it? Somebody's gotta wear it. I made it. I'm not wearing it. I have rights." },
    { n: "Taejoon stood up. Everybody stopped laughing. He walked across the lounge, took the paper-plate tiger off the table, looked at it, put the elastic over his head, settled it on his face, and stood there, a big silent man in a cardigan with a child's drawing of a tiger where his face should be, his arms at his sides." },
    { s: 'taesang-strangers', f: 'neutral', t: "...{_Throw._}" },
    // CG: eqx-setsubun — a big man in a cardigan standing in a dorm lounge wearing a child's paper-plate tiger mask, arms at his sides, while a crowd of people of all ages throw roasted soybeans at him, laughing.
    { cg: 'eqx-setsubun' },
    { n: "Miseon threw first. Hard. A whole fistful, overhand, straight at her husband's chest, with a face like a woman throwing salt over a threshold, and the beans hit him and bounced and scattered across the floorboards, and he didn't flinch.", sfx: 'rattle' },
    { s: 'miyeon-strangers', f: 'serious', t: "{^Out. Get out of my house.^}" },
    { n: "And then everybody. Beans everywhere. *Oni wa soto! Fuku wa uchi!* Ken screaming it, Yukari screaming it, Solji throwing underhand and missing every time and laughing so hard she had to sit down on the stairs, the fathers, the girls, Koromaru going berserk after the beans on the floor in a frenzy of joy, Mitsuru throwing with grim, beautiful precision at the exact center of the paper plate." },
    { n: "Taejoon stood there and took it, every bean, until the bags were empty and the floor crunched.", sfx: 'crack' }, // Dec 13 2026 (Kat's answers) (American spelling)
    { cg: null },
    { n: "Then he took the mask off. His face was red from the elastic. He was very nearly smiling." },
    { s: 'taesang-strangers', f: 'neutral', t: "...Good. Now eat your age." },
    { n: "They sat on the floor in the beans, all of them, counting out their age in soybeans from the floor, which was disgusting, and eating them, and Solar counted out nineteen and then stopped, and looked at them in her hand, and thought about which age she was, in which world, and how many of her there were, and ate a twentieth one for luck." },
    // Nov 27 2026 (Haechan presence pass): he counts twice too.
    { s: 'ken', f: 'neutral', t: "I get the fewest of anybody. It isn't fair." },
    { s: 'kim-dad', f: 'happy', t: "Trade you. I'll give you thirty of mine. I've got them to spare." },
    { s: 'mitsuru', f: 'neutral', t: "That isn't how it works, Mr. Kim." },
    { s: 'kim-dad', f: 'neutral', t: "It could be. Who's checking?" },
    { n: "Beside her Haechan had counted his out twice, two little piles side by side on the floorboards, and was looking at them with his head on one side." },
    { s: 'haechan', f: 'smirk', t: "One for each of me. I'm eating this one. That one's for the dog. He can have the one that does the dishes." },
    { n: "Koromaru ate it in one go, the whole pile, and looked at him for more." },
    { s: 'haechan', f: 'happy', t: "See? He gets it." },
    { n: "He put his shoulder against Solar's on the floor and left it there." },
    ...chairs({ shinjiro: "Somebody had counted out a pile of beans and left it on the end of the dining table, by the kitchen door, where Shinjiro had sat. Nobody asked who. Nobody asked how many. Ken would have known.", aigis: "Nobody had counted any out for Aigis. Nobody knew what number you'd count to, and the not knowing sat on the floor with them like one more person." }), // Dec 12 2026 (review): own lines (the default pair already plays on 12/24 and 3/3)
    { n: "Junpei sat on the floor with the beans and counted out his eighteen and ate them one at a time, slowly, with a face like he was making a wish on each." },
    { n: "Later, after the floor had been swept and the mothers had gone up, Solar found the paper-plate mask on the shoe shelf in the front hall, face up. Somebody had put it there on purpose. Facing the door. Where you'd see it, if you were coming in." },
    { n: "She left it there. Nobody moved it. It stayed until March." },
    { flag: 'eqx-setsubun-done' }
  ] },

  // ── 2/6 · something of his ───────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-of-his', date: '2/6', slot: 'late', consumes: true, title: 'something of his', place: 'The Velvet Room', time: 'Late Night',
    cast: { solar: 'Solar', elizabeth: 'Elizabeth' },
    scene: [
    { place: 'The Velvet Room', time: 'Late Night', bg: 'velvetroom-1', music: 'velvet' },
    { n: "The music was back. That was the first thing. Low, long, the note under everything; it had come back sometime in January, and Solar had stood in the Paulownia passage outside the red door the first night she heard it and cried, a little, for no reason she could have told anyone." },
    { n: "Elizabeth was at her table. The tea things were new. Plain white. She'd thrown the old set away, all of it, every cup, even the ones that hadn't broken.", sfx: 'clink' },
    { n: "She hadn't spoken to Solar in six weeks. She'd fused Personas and handed back cards and nodded at requests and never said one word, and her face had been a shut door the whole time." },
    // CG: eqx-plain-white-cups — (96D, Dec 28) she looks up
    { cg: 'eqx-plain-white-cups' },
    { n: "Tonight she looked up." },
    { s: 'elizabeth', f: 'neutral', t: "Good evening. I'm afraid I have a request." },
    { n: "Her voice sounded unused. Like a room that's been shut up." },
    { s: 'elizabeth', f: 'neutral', t: "It's a simple one. Bring me something of his from the field. Anything. A button. A glove. He had a habit of losing gloves. I expect there are a great many of his gloves down there by now." },
    { n: "She said it pleasantly, the way she'd once asked Solar to bring her a fish from the pier, or a description of rain. As if it were a curiosity she'd like to see. She folded her hands on the table and waited." },
    { n: "Solar thought about the field. Every row of it. Every face. She'd walked the whole length of it twice now and looked at every person standing in it." },
    { choose: [
      { t: "He isn't in the field.", flag: 'eqx-eliz-not-there', then: [
        { n: "Elizabeth didn't move. Her folded hands didn't. It went on long enough that the music seemed to come round again." }, // Dec 12 2026 (review)
        { s: 'elizabeth', f: 'neutral', t: "{.No. No, of course he isn't.}. It didn't want him. It only wanted the door shut, and he was in the way of the door." },
        { s: 'elizabeth', f: 'sad', t: "I knew that. I've known since the night. I wanted somebody to say it so that I'd stop going down to look." },
        { n: "She'd been going down. Alone. Every night, in the red hour, through a door of her own, to walk the rows. Solar hadn't known. She understood, suddenly, the new tea set. The old one had had flour in the cracks." }
      ] },
      { t: "(Promise to look.)", flag: 'eqx-eliz-promised', then: [
        { s: 'elizabeth', f: 'neutral', t: "Thank you." },
        { n: "She said it so simply that Solar knew at once she'd made a mistake, and that Elizabeth knew she had, and was letting her. She'd look. She'd walk every row. She'd find nothing, because there was nothing, and she'd come back and say so, and Elizabeth would thank her again." },
        { s: 'elizabeth', f: 'sad', t: "He isn't there, of course. You'll see. But I'd like someone to have looked who wasn't me." }
      ] },
      { t: "(Give her something of your own instead.)", flag: 'eqx-eliz-given', then: [
        { n: "She didn't have anything. She went through her pockets. A receipt. A hair tie. A soybean, from Setsubun, still in the bottom of her coat." },
        { n: "She put the bean on the white tablecloth in front of Elizabeth.", sfx: 'tap' },
        { n: "Elizabeth looked at it. Then she laughed. Not her old laugh, the bright delighted one. A small one, cracked, surprised out of her." },
        { s: 'elizabeth', f: 'happy', t: "Fuku wa uchi. Luck in, demons out. Is that what this is? You've brought me luck?" },
        { s: 'solar', f: 'sad', t: "It's what I had." },
        { s: 'elizabeth', f: 'sad', t: "...He'd have wanted to know what it tasted like. He'd have asked you twenty questions about it. Whether you have to roast them first. Whether it counts if you throw it at your own house." }
      ] }
    ] },
    { ifFlag: 'eqx-eliz-gift-kept', then: [
      { n: "On the shelf behind her, where she kept the things guests had brought her, there was a small wrapped box Solar recognized. The gift she'd bought for Theodore before Christmas. Still wrapped. Still waiting to be given." } // Dec 13 2026 (Kat's answers) (American spelling)
    ] },
    { n: "When Solar left, Elizabeth had put the book on the table and opened it at the page where her brother's last request was written in his own neat hand, and was reading it, her gloved finger moving under each line, slowly, like a letter being read for the second time.", sfx: 'book-open' },
    { flag: 'eqx-of-his-done' }
  ] },

  // ── 2/14 · Valentine's ───────────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-valentine', date: '2/14', slot: 'after', consumes: true, title: 'chocolate', place: 'Gekkoukan High · Entrance Hall', time: 'After School',
    cast: { solar: 'Solar', yukari: 'Yukari', fuuka: 'Fuuka', haechan: 'Haechan', akihiko: 'Akihiko', jungwon: 'Jungwon', jihoon: 'Jihoon', minji: 'Minji', shinjiro: 'Shinjiro', junpei: 'Junpei', hanni: 'Hanni', hyein: 'Hyein', ken: 'Ken' },
    scene: [
    { place: 'Gekkoukan High · Entrance Hall', time: 'After School', bg: 'school-entryhallway', music: 'school' },
    { n: "There was chocolate in her shoe locker. That was normal. It was Gekkoukan on the fourteenth of February and there was chocolate in everybody's shoe locker, even Junpei's, which he'd been telling the whole hall about at volume since eight in the morning.", sfx: 'click' },
    { n: "Three boxes. Hers. One from Yukari and Fuuka together, pink, with a card in Fuuka's round hand. One from the girls, Hanni and Hyein, a joke one shaped like a bowling pin, for reasons." },
    // CG: eqx-one-more-box — (96E, Dec 28) the locker
    { cg: 'eqx-one-more-box' },
    { n: "And one more, at the back. Small. Plain white. No card. Tied with a string, the way a cake shop ties a box." },
    { n: "She didn't open it. She stood in front of the locker with it in her hand. It was very light. It smelled of sugar, and rice." },
    { n: "Yukari took it out of her hand without a word, and walked straight out of the entrance hall and across the yard to the incinerator behind the gym, and put it in, and stood there until it caught." },
    { s: 'yukari', f: 'serious', t: "{^Nope.^} Not this year. She doesn't get to do Valentine's." },
    { n: "Then she came back, and took the pink box out of Solar's other hand, opened it, ate one of her own chocolates, and handed the box back, chewing, furious, and Solar loved her very much." },
    { place: 'Gekkoukan High · Rooftop', time: 'After School', bg: 'rooftop-day-winter', music: 'romance', soft: true },
    { n: "She'd made chocolate too. Badly. In the dorm kitchen at midnight with Hyein supervising and Shinjiro's old saucepan and a recipe from a magazine, and they'd come out lumpy and real, and she had them in her bag in a row of little paper cases." },
    dating('haechan', [
      { n: "Haechan was on the roof, where he always was, in the corner out of the wind. She gave him one. He looked at it in his palm, lumpy, a little gray where it had bloomed, and then at her." }, // Dec 13 2026 (Kat's answers) (American spelling)
      { s: 'haechan', f: 'surprised', t: "For me? No. I had no idea. I'm so surprised. Look how surprised I am." },
      { s: 'haechan', f: 'smirk', t: "Did you make this with your feet." },
      { n: "He ate it in one go anyway, and chewed, and his face did something complicated, and he swallowed and looked out over the railing, not at her." },
      { s: 'haechan', f: 'smirk', t: "You know in Korea it's the girl who gives it today, and the boy gives it back next month. So you'd better be expecting the full thing in March. The whole thing. You'll see." },
      { n: "Then he stopped, because {!March!} meant something now, and both of them heard it." },
      { s: 'haechan', f: 'sad', t: "...I'll owe you, then. If. Wherever. I'll owe you a box." },
      // Nov 27 2026 (sweep): remembered
      { ifFlag: 'eqx-bt-a5-snow-collar', then: [{ n: "The wind came round the tank and she felt Friday's snow going down her collar all over again, somehow, and shivered, and he watched her do it and grinned out at the bay like a man remembering a very good day." }] },
      { ifFlag: 'eqx-bt-a5-snow-back', then: [{ s: 'haechan', f: 'smirk', t: "This is revenge. For Friday. You put me flat in Mr. Kim's drift from a foot away and now you're poisoning me. I'm still finding snow in my ears." }] }
    ], [
      // Nov 27 2026 (sweep): remembered (the friend version, only once he's asked her what they are)
      { ifCount: { of: ['eqx-hc-what-us', 'eqx-hc-what-lean', 'eqx-hc-what-receipts'], min: 1 }, then: [
        { n: "Haechan was on the roof, where he always was, in the corner out of the wind. She gave him one anyway. He looked at it in his palm, lumpy, a little gray where it had bloomed, for a long time." }, // Dec 13 2026 (Kat's answers) (American spelling)
        { ifFlag: 'eqx-hc-what-us', then: [{ s: 'haechan', f: 'neutral', t: "*Us.* This is very us. It's got no shape and it's a weird color and I'm going to eat it." }] }, // Dec 13 2026 (Kat's answers) (American spelling)
        { ifFlag: 'eqx-hc-what-lean', then: [{ n: "He didn't say anything. He bumped his shoulder against hers and left it there while he ate it, the way she'd leaned on his on the dorm roof in December instead of answering him, and it was an answer again." }] },
        { ifFlag: 'eqx-hc-what-receipts', then: [{ s: 'haechan', f: 'smirk', t: "Hang on. I need a receipt for this. For the board. February. One chocolate, homemade, terrible." }] },
        { ifFlag: 'eqx-bt-a5-snow-collar', then: [{ n: "The wind came round the tank and she felt Friday's snow going down her collar all over again, somehow, and shivered, and he watched her do it and grinned out at the bay like a man remembering a very good day." }] },
        { ifFlag: 'eqx-bt-a5-snow-back', then: [{ s: 'haechan', f: 'smirk', t: "This is revenge. For Friday. You put me flat in Mr. Kim's drift from a foot away and now you're poisoning me. I'm still finding snow in my ears." }] }
      ] }
    ]),
    dating('akihiko', [
      { n: "Akihiko took his with both hands, like a trophy, and then held it and didn't eat it." },
      { s: 'solar', f: 'neutral', t: "You're supposed to eat it." },
      { s: 'akihiko', f: 'earnest', t: "It'll be gone if I eat it." },
      { n: "Which was the most Akihiko thing he'd ever said. He ate it in the end." },
      { s: 'akihiko', f: 'happy', t: "That's the best one I've ever had." },
      { n: "He'd had about four hundred; there was a box under his bed." }
    ]),
    dating('jungwon', [
      { n: "Jungwon received his formally, with a small bow." },
      { s: 'jungwon', f: 'serious', t: "I did some research. In my other life it's customary to reciprocate on the fourteenth of March. Here it's also customary to reciprocate on the fourteenth of March." },
      { s: 'jungwon', f: 'flustered', t: "So whichever life you go home to, it's the same date. I'll find a way." },
      { n: "He said it fast, all at once, like he'd been rehearsing, and then went red to the ears." }
    ]),
    dating('jihoon', [
      { s: 'jihoon', f: 'neutral', t: "I don't eat sweets." },
      { n: "Jihoon ate three. He put the fourth in his blazer pocket for later and she watched him touch the pocket, twice, through the afternoon, the way you touch a pocket to check your keys." }
    ]),
    dating('minji', [
      { n: "Minji took hers and filmed it. In her palm. Close. The lumps and the bloom and the paper case. Ten seconds. Then she put the camera down and ate it.", sfx: 'beep' },
      { s: 'minji', f: 'happy', t: "That's the best thing I've ever filmed and the best thing I've ever eaten. I'm not going to explain how those are related." }
    ]),
    { ifFlag: 'dead.shinjiro', then: [
      { n: "She'd made one more than she needed. She noticed on the stairs. Ken took it from her without asking, gently." },
      { s: 'ken', f: 'neutral', t: "I know where to put it." }
    ], else: [
      dating('shinjiro', [
        { n: "Shinjiro looked at the lumpy chocolate and then at her." },
        { s: 'shinjiro', f: 'neutral', t: "What temperature'd you temper it at?" },
        { s: 'solar', f: 'neutral', t: "I don't know what tempering is." },
        { n: "He closed his eyes. He ate it. He took a long time over it." },
        { s: 'shinjiro', f: 'neutral', t: "...Saturday. Kitchen. I'll show you." },
        { s: 'shinjiro', f: 'flustered', t: "...It's not bad." },
        { n: "It was the nicest thing he'd ever said about anything she'd cooked." }
      ])
    ] },
    { place: 'Iwatodai Dorm · Lounge', time: 'Evening', bg: 'iwatodaidorm-livingroom-night-winter', music: 'tender', soft: true },
    { n: "At the dorm, the fathers had been given chocolate by the mothers, in front of everyone, in a little ceremony the mothers had clearly planned together; three boxes handed over at once at the dining table. Mr. Kim cried." },
    { n: "Jaesang said thank you very formally and then held Solji's hand on top of the table for the whole rest of dinner, in front of all of them, as if daring someone to say something. Taejoon put his in his cardigan pocket and said nothing and touched the pocket for the rest of the night." },
    ...chairs({ shinjiro: "At the end of the table, by the kitchen door, where no bowl had been laid since November, there was one lumpy chocolate in a paper case on the bare wood. Ken didn't look at it. Nobody touched it.", aigis: "Fuuka had left a box at Aigis's place too, where nobody sat. Aigis had never eaten a chocolate in her life. That wasn't the point of it, and everybody at the table knew." }), // Dec 12 2026 (review): own lines (the default pair already plays on 12/24 and 3/3)
    { n: "Junpei had a pile of chocolate on his chair that the girls had all, without discussing it, left there. Obligation chocolate, box on box." },
    { n: "He looked at it for a long time from the door, and then sat down on the floor beside the chair and ate the whole pile, one after another, with enormous seriousness, while Yukari timed him." }, // Dec 12 2026 (review)
    { flag: 'eqx-valentine-done' }
  ] },

  // ── 2/18 · The Rotten Rope (full moon; op eqx-0218) ──────────────────────────────────────────────────────────────────
  // Akihiko holds on (eqx-aki-holds) if his ask was given yes, Solar ever asked him to stay (eqx-asked-akihiko), or he's under
  // rank 8. Junpei is short (eqx-junpei-short) if he's under rank 8 or his ask was given yes. Both: Junpei frees Akihiko and falls
  // (dead.junpei). Akihiko holding but Junpei not short: "It's HER call" and both make it. Akihiko not holding: he lets go himself.
  { id: 'eqx-0218', date: '2/18', slot: 'evening', consumes: true, title: 'the rotten rope', place: 'Gekkoukan High · Courtyard', time: 'Evening',
    cast: { solar: 'Solar', mitsuru: 'Mitsuru', fuuka: 'Fuuka', chenle: 'Chenle', akihiko: 'Akihiko', junpei: 'Junpei', haechan: 'Haechan', yukari: 'Yukari', ken: 'Ken', yunjin: 'Yunjin', hanni: 'Hanni', hyein: 'Hyein', jungwon: 'Jungwon', jihoon: 'Jihoon', minji: 'Minji' },
    scene: [
    choiceFlag('asks.akihiko', 'yes', 'eqx-aki-holds'),
    { ifFlag: 'eqx-asked-akihiko', then: [{ flag: 'eqx-aki-holds' }] },
    { ifRank: { akihiko: 8 }, then: [], else: [{ flag: 'eqx-aki-holds' }] },
    { ifRank: { junpei: 8 }, then: [], else: [{ flag: 'eqx-junpei-short' }] },
    choiceFlag('asks.junpei', 'yes', 'eqx-junpei-short'),
    { place: 'Gekkoukan High · Courtyard', time: 'The Red Hour', bg: 'eqx-courtyard-well-night', music: 'badfeeling' },
    { dark: true },
    { n: "The rope was moving.", sfx: 'creak' },
    { n: "Fuuka felt it at the stroke of the hour, and then they all did, standing round the mouth of the Well in the red with their breath smoking: the golden rope that hung down out of nothing into the dark, frayed in places, warm in one, swaying." },
    { n: "Not in a wind. There was no wind. Swaying the way a rope sways when something heavy has taken hold of the bottom of it." },
    { s: 'fuuka', f: 'surprised', t: "It's climbing. It's climbing the rope. It's so heavy, Mitsuru-senpai, the whole Well is groaning, every floor, I can hear the floors..." },
    { s: 'chenle', f: 'serious', t: "It can't get out the top. Not yet. The rope won't hold it all the way. But it's trying it. It's testing it. Like you'd test a branch." },
    { s: 'mitsuru', f: 'serious', t: "Then we go down and make it let go." },
    { n: "Nobody argued. They'd stopped arguing about going down sometime in October. They went down." },
    { place: 'The Well · The Sorghum Field', time: 'The Red Hour', bg: 'eq-well-8', music: 'fullmoon', soft: true },
    { n: "Halfway down the field, the rope came out of the dark overhead and hung into the sorghum, and the thing on the end of it wasn't the tiger. Not yet." },
    { n: "It was what the tiger had made to climb with: a rope of its own, plaited up out of the field, gray and soft and wet, a rotten thing as thick as a man, knotted round the golden one, all the way up, the way a strangler fig goes up a tree." },
    { n: "It moved. It was hanging off the gold with all its weight, and where it touched, the gold was going dark." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { s: 'akihiko', f: 'serious', t: "...{^Cut it off.^} Cut it off the rope. Everyone, now." },
    { summon: 'haenim', name: 'Haenim', sub: 'Let go.' },
    { battle: { id: 'eqx-0218', op: 'eqx-0218', kind: 'operation', title: 'Full Moon · The Rotten Rope', desc: 'A rope plaited out of the field itself, gray and wet and as thick as a man, knotted round the golden one and dragging on it with all its weight.', forced: true } }, // Dec 13 2026 (Kat's answers) (American spelling)
    { music: 'tension' },
    { n: "The rotten rope came away from the gold all at once with a sound like a wet sheet tearing and fell into the field in coils, and the golden rope sprang back, swinging, free.", sfx: 'slice' },
    { n: "And the floor went." },
    { n: "Not the field. The Well. Above them, every floor of it, all the way up, the Tree and the Road and the Hills and the Doorstep, started to come down. They heard it begin far overhead, a sound like a building settling, then like a building falling.", sfx: 'crack' },
    { s: 'fuuka', f: 'surprised', t: "{^Climb!^} Climb now, all of you, the floors are going!" },
    { n: "She was screaming it in their ears. There was nothing to climb but the rope." },
    { n: "They climbed." },
    { n: "All of them on one rope, hand over hand, in the red, with the Well coming down round them in pieces, stone and roots and doors falling past them into the dark below, the stairs of the Doorstep going by in a long clattering cascade of front doors, all of them knocking as they fell.", sfx: 'rattle' }, // Dec 12 2026 (review)
    // Dec 12 2026 (Kat): more gore
    { n: "Bodies went past too. Not theirs. The Well's: the Worn with their empty sleeves flapping, and the things that had never got out, a man in a raincoat, a girl in a blazer with her shoes gone, falling by with their arms out as if somebody below was going to catch them." },
    { n: "One brushed Solar's heel on the way down, wet and heavy and soft, and was gone into the dark, and she didn't look, and she climbed." },
    { n: "And the rope was rotting. Not the gold. The strands. The golden rope was braided out of a great many strands, and here and there, all the way up, some of them had gone gray, soft, like the rotten rope; and when a hand closed on one of those, it came apart." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "Solar understood it halfway up with her arms on fire. Every gray strand was a yes. A rice cake. Somebody, sometime this year, had been asked, and given, and that was the place the rope wouldn't hold." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { ifTally: { cakes: 8 }, then: [
      { n: "There were a great many gray strands." }, // Dec 13 2026 (Kat's answers) (American spelling)
      { n: "Below her, the rope kept jerking as hands slipped on it. She heard Hyein cry out, and Hanni, and then the slap of a body hitting the rope again further down, caught, by someone, she couldn't see who. She didn't look down. She'd been told not to look down. She looked down.", sfx: 'hit' }
    ], else: [
      { n: "There weren't many. Fewer than she'd feared. She found them with her hands, the soft places, and climbed past them, and felt the others below her doing the same, a ripple going down the rope of people learning where not to hold." }
    ] },
    { n: "Akihiko was below her. Below him, everyone else. And he'd stopped." },
    { n: "He'd taken hold of a strand. One strand, a thick one, braided in all the way down the rope, and he was holding it in both hands, and it was holding the rope together under them: everyone below him was hanging off the part of the rope that strand held." },
    { n: "And it was gray. It was going gray under his hands while she watched, soft, rotten, coming apart at his fingers, the way it would come apart at anybody's." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "And he wouldn't let go. She could see it in his face. He'd been holding on to her all year. He'd been holding on to everything he'd ever been afraid of losing his whole life. Nobody had ever told him it was all right to let go of a thing. Not once." },
    { s: 'akihiko', f: 'serious', t: "Go. {^GO.^} I've got it. I've got it, go!" },
    { ifFlag: 'eqx-aki-holds', then: [
      { ifFlag: 'eqx-junpei-short', then: [
        // Junpei frees him and falls (P3's Shinjiro rule: a path that didn't do what saves him).
        { n: "Junpei was below Akihiko. He'd been near the bottom, helping Ken. He came back up. Hand over hand, fast, faster than she'd ever seen him move, up the outside of the people on the rope, until he was level with Akihiko's hands." },
        { s: 'junpei', f: 'serious', t: "Senpai. Senpai, let go. Let go of it. It's rotten, man, it's gone, let GO." },
        { s: 'akihiko', f: 'serious', t: "If I let go, everybody under me..." },
        { s: 'junpei', f: 'serious', t: "Everybody under you's on the next strand! Look! LOOK! Ken's got them! You're holding NOTHING!", cutin: 'angry' }, // Dec 12 2026 (Kat): cut-in
        { n: "He wouldn't. He couldn't. He was looking at Junpei and his hands were locked on the gray strand and he couldn't make them open; the strand was coming apart in his fists and he was holding the pieces." }, // Dec 13 2026 (Kat's answers) (American spelling)
        { n: "So Junpei did it for him." },
        { n: "He took hold of Akihiko's right hand, and opened it. One finger at a time." },
        { n: "Pried them off the strand, the first finger, the second, while Akihiko shouted at him, and the third, and the little one, and then shoved the hand across, hard, onto the next strand, the good one, and closed it there for him, and held it shut with his own hand on top until it held." }, // Dec 13 2026 (Kat's answers) (American spelling)
        { n: "Then the left." },
        { n: "He'd got the left onto the good strand. Solar saw it. Akihiko was holding the good strand with both hands. He was safe." },
        // CG: eqx-gray-strand — (96F, Dec 28) inside ifFlag eqx-junpei-short only
        { cg: 'eqx-gray-strand' },
        { n: "Junpei was still holding the gray one. He'd had to, to get the leverage. He'd wrapped it round his own wrist to have both hands free for Akihiko's." }, // Dec 13 2026 (Kat's answers) (American spelling)
        { n: "{_It came apart._}" },
        { cg: null },
        { n: "It didn't snap. It just went soft, all at once, like wet bread, and his wrist came out of it, and he fell. He didn't make a sound.", sfx: 'fall' },
        { n: "He looked up at all of them on the rope, at Akihiko, with his face very surprised, and then a little embarrassed, the way he looked when he tripped on the stairs in front of people." },
        { n: "He was holding the piece of rotten strand still in his hand. And he went down through the falling Well into the dark, past the falling doors, small, smaller, and gone." },
        { s: 'fuuka', f: 'sad', t: "Junpei-kun. Junpei-kun! {^JUNPEI^}..." },
        { n: "They heard the rest on comms. Fuuka had his line still open. She couldn't close it. She tried; her hands wouldn't." },
        { n: "So they heard, all of them, on the rope, climbing, the whole way up: the long fall end, very far down, and then quiet, and then, in the quiet, in the field at the bottom, something that had been waiting, humming, the lullaby, coming closer through the rows, unhurried, and Junpei's voice, conscious, saying *oh, man*, very quietly, *oh, man, oh, no*." },
        { n: "Then the line went.", sfx: 'glitch' },
        { n: "Akihiko climbed the rest of the rope with both hands. He didn't stop again. He didn't look down again." },
        { n: "At the top, at the lip of the well, he climbed out onto the paving of the courtyard and lay on his back on the frozen stone and held his hands up in front of his face, open, and looked at them, and didn't close them, and didn't speak.", sfx: 'thud' },
        { flag: ['dead.junpei', 'eqx-true-closed'] }
      ], else: [
        // Junpei at rank 8+, his ask not given: he shouts the thing, and both of them make it.
        { n: "Junpei was below him. He looked up. He didn't climb. He didn't have to. He'd known Akihiko for two years and he knew exactly what you said to him." },
        { s: 'junpei', f: 'serious', t: "{^SENPAI!^} IT'S HER CALL! It was always her call! You don't hold on for her, you don't get to, it's HER CALL! LET GO!", cutin: 'angry' }, // Dec 12 2026 (Kat): cut-in
        { n: "Akihiko's face changed. Solar saw it. It was like watching somebody hear a thing they'd been told in a dream and only just understood." },
        { n: "He let go." },
        { n: "His hands came off the gray strand and it fell away, rotten, in pieces, down past all of them; and he'd already caught the next one, the good one, Junpei's hand shoving his across onto it from below, and the rope under him held, because it had never been his strand holding it." }, // Dec 13 2026 (Kat's answers) (American spelling)
        { n: "He was laughing. Hanging off a rope in a falling Well in the red with the floors coming down round him, laughing, and so was Junpei, both of them, hysterical, climbing." },
        { s: 'akihiko', f: 'happy', t: "Her call. Her call. You've been waiting all year to yell that at me." },
        { s: 'junpei', f: 'happy', t: "Senpai, I wrote it DOWN. It's in the BOOK." },
        { flag: 'eqx-her-call' }
      ] }
    ], else: [
      // Akihiko lets go on his own.
      { n: "Then he looked up. At her. Above him on the rope, looking down." },
      { n: "And she didn't say anything. She didn't say *hold on*. She didn't say *let go*. She looked at him, and let it be his." },
      { n: "He opened his hands. On his own. It was the hardest thing she ever watched anybody do. The gray strand fell away in pieces and he'd already taken the next one, and the rope under all of them held, because it had never been his to hold." }, // Dec 13 2026 (Kat's answers) (American spelling)
      { s: 'akihiko', f: 'earnest', t: "...Huh. Huh. {.It was never mine.}." },
      { flag: 'eqx-aki-let-go' }
    ] },
    { place: 'Gekkoukan High · Courtyard', time: 'Dawn', bg: 'eqx-courtyard-well-day', music: 'tender' },
    { dark: false },
    { ifFlag: 'dead.junpei', then: [{ n: "They came out at the top one at a time onto the frozen courtyard and lay on it, all of them, on their backs on the paving, everyone who'd gone down, everyone but one, breathing." }], else: [{ n: "They came out at the top one at a time onto the frozen courtyard and lay on it, all of them, on their backs on the paving, everyone who'd gone down, every one, Junpei counting them out loud twice to be sure, breathing." }] }, // Dec 12 2026 (review)
    { n: "They lay there while the red went off the sky and the moon went down over the school, white, ordinary, full." },
    { n: "The Well behind them was quiet. When Fuuka listened, afterward, there was nothing in it anymore. No floors. No doors." },
    { n: "Only the rope, gold, hanging into a long dark straight down to the field, and at the bottom of it, in the field, something enormous, waiting, that had been very close to the top, and had fallen." },
    { s: 'chenle', f: 'serious', t: "It's at the bottom. It's not hurt. It's angry. It's... it's never been angry before. I don't like it. It sounds like someone who's going to be very polite at you." },
    { flag: 'eqx-rope-done' }
  ] },

  // ── 2/19 · one line open (only after Junpei's death) ─────────────────────────────────────────────────────────────────
  { id: 'eqx-one-line', date: '2/19', slot: 'evening', flag: 'dead.junpei', consumes: true, title: 'one line open', place: 'Iwatodai Dorm · Lounge', time: 'Evening',
    cast: { solar: 'Solar', yukari: 'Yukari', akihiko: 'Akihiko', ken: 'Ken', fuuka: 'Fuuka' },
    scene: [
    { place: 'Iwatodai Dorm · Lounge', time: 'Evening', bg: 'iwatodaidorm-livingroom-night-winter', music: 'tender' },
    { n: "The couch. That was the worst of it, in the end. Not the stairs or his room or the cap on the chair." },
    { n: "The couch in the lounge, the left end of it, where he'd sat every night for two years with his feet on the table and the remote, talking over every program. The cushion had a dent. Nobody sat in it." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "Yukari came down at ten and sat in it. Deliberately." },
    { n: "Into the dent, with her knees up and the remote in her hand, and turned the television on, loud, to something stupid, and sat there with her face perfectly still watching it, and nobody said anything to her, and she didn't say anything to anybody, and at midnight she was still there with the program long over and the screen on the menu.", sfx: 'switch' }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "Akihiko sat on the stairs. His hands were open on his knees. They'd been open since the courtyard. Mitsuru had brought a doctor. The doctor said there was nothing wrong with them." },
    { ifFlag: 'dead.shinjiro', then: [{ n: "It was the second time a doctor had said it. They hadn't closed properly since October. They'd closed on Friday night, on a rope, harder than they'd ever closed on anything, and that had been the last of it." }] }, // Dec 12 2026 (review): squares this with the hands that stopped closing on 10/23
    { s: 'akihiko', f: 'sad', t: "He opened them. One finger at a time. I can still feel where he pushed." },
    { s: 'akihiko', f: 'sad', t: "I keep trying to close them and they just... {_wait_}. Like they're waiting for him to tell them they can." },
    { n: "Solar sat down on the step below him. After a while, she reached up and took one of his open hands, and folded the fingers down over hers, one at a time, herself, gently. He let her. It was the only way they'd close." },
    { n: "Ken was in the kitchen at midnight writing in his notebook. Not names. He'd promised. He was writing a list of things Junpei had done this year, from the beginning, the betting book and the banner and the beans; and he'd got to sixty-one and wasn't nearly done.", sfx: 'scratch' },
    { flag: 'eqx-one-line-done' }
  ] },

  // ── 3/1 · who's packing ──────────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-packing', date: '3/1', slot: 'after', consumes: true, title: 'who’s packing', place: 'Iwatodai Dorm · Hallway', time: 'After School',
    cast: { solar: 'Solar', hanni: 'Hanni', hyein: 'Hyein', yunjin: 'Yunjin', haechan: 'Haechan', jungwon: 'Jungwon', jihoon: 'Jihoon', junpei: 'Junpei', yukari: 'Yukari', 'jaesang-runners': 'Jaesang', 'solji-runners': 'Solji', 'taesang-strangers': 'Taejoon', 'miyeon-strangers': 'Miseon', 'kim-dad': 'Mr. Kim', 'kim-mom': 'Mrs. Kim', mitsuru: 'Mitsuru' },
    scene: [
    { place: 'Iwatodai Dorm · Hallway', time: 'After School', bg: 'iwatodaidorm-hallway', music: 'tender' },
    { n: "Nobody knew how you packed for it. Going home through a door. Elizabeth had said the doors would open after Saturday, if there was an after, and that anything you were holding when you went through would come with you and anything you weren't wouldn't, and that she'd advise holding very little." },
    { n: "People packed anyway. It was something to do with your hands. Bags on beds all down the hall, half full, and the same three things taken out and put back in.", sfx: 'bag' },
    // Nov 27 2026 (sweep): remembered
    { ifFlag: 'eqx-bt-a5-book-kept', then: [
      { n: "Solar's own three things kept changing, except one. The green cloth book from the funeral, the soft spine, the leaf inside that said *shh*." },
      { n: "*Then you'd better plant something,* his wife had said on the temple hill, like an order, like a curse. *Somewhere it'll be let alone.* She didn't know yet where that was. It went in the bag anyway." }
    ] }, // Dec 12 2026 (review) (a stray second comma left a hole in the scene array; scene.js ends a scene at a hole)
    { ifFlag: 'eqx-bt-a5-book-back', then: [
      { n: "Solar's own three things kept changing, except one. The green cloth book from the funeral, the one she'd tried to give back and been told to keep. *You keep a gift.* The leaf inside said *shh* every time it went into the bag and every time it came out." }
    ] }, // Dec 12 2026 (review) (a stray second comma left a hole in the scene array; scene.js ends a scene at a hole)
    { ifFlag: 'eqx-bt-b6-page-kept', then: [
      { n: "Her English textbook wasn't going anywhere. She took it down off the shelf anyway and opened the cover, and Mr. Edogawa's page was still there, flattened, his loopy uphill lines, no powder left in the creases." },
      { n: "She shut the book. Then she opened it again and took the page out and put it in the bag, folded in four, against her ribs, where it had always been.", sfx: 'book-close' }
    ] },
    { ifChoice: { red: 'R' }, then: [
      { n: "Hanni and Hyein were packing one bag between them because they'd decided it was bad luck to have two. Solar sat on the floor of their room and watched them argue about a cardigan that was technically Hyein's and spiritually Hanni's." },
      { s: 'hanni', f: 'neutral', t: "Syracuse. Snow. The radiator that bangs. Sol, I'm going to kiss that radiator." },
      { s: 'hyein', f: 'sad', t: "I'm going to miss the dog. Is that bad? Of all of it, I keep thinking about the dog." },
      { s: 'hanni', f: 'happy', t: "She's going to try and pack him. Check the bag before we go." },
      { n: "Hyein didn't deny it. She folded the cardigan into the bag, on her own side.", sfx: 'cloth' }
    ] },
    { ifChoice: { red: 'S' }, then: [
      { n: "Yunjin wasn't packing. She had nothing to pack. She sat on the end of Solar's bed with her knees up, watching Solar fold the three things she'd decided to hold." },
      { s: 'yunjin', f: 'serious', t: "Before light." },
      { s: 'yunjin', f: 'sad', t: "...Before the tide." },
      { n: "In her gravel voice, like a prayer she didn't believe in and said anyway." }
    ] },
    { ifChoice: { red: 'H' }, then: [
      { n: "At the guesthouse, Jungwon had packed in nine minutes and then unpacked and done it again, by category. Jihoon hadn't packed at all. He was lying on Jungwon's bed with his shoes on, watching." },
      { s: 'jungwon', f: 'neutral', t: "Documents. Toiletries. Sentimental. You could at least bring a toothbrush." },
      { s: 'jihoon', f: 'neutral', t: "I'm going through in what I'm wearing." },
      { s: 'jungwon', f: 'serious', t: "You've said." },
      { s: 'jihoon', f: 'smirk', t: "Three times. It keeps being true." },
      { n: "Solar didn't ask whose side of a scandal you packed for." }
    ] },
    { ifChoice: { red: 'stay' }, then: [
      { n: "Solar wasn't packing. Everybody knew. They came to her door anyway, one by one, through the afternoon, and stood in it, and didn't say anything, or said something about the weather, and went away. Hanni came twice." },
      { s: 'hanni', f: 'neutral', t: "It's cold out. If you were thinking of going out." },
      { s: 'solar', f: 'neutral', t: "I wasn't." },
      { n: "An hour later she was back, leaning on the same place on the doorframe." },
      { s: 'hanni', f: 'sad', t: "It's not that cold, actually. I went and checked." }
    ] },
    { ifChoice: { red: 'equinox' }, then: [
      { n: "Solar packed three bags. Small ones. One for each. She didn't know if that was how it worked. Nobody did. She put the same things in all three, a hair tie, a photograph, a soybean, and then sat looking at them in a row on her bed.", sfx: 'bag' }
    ] },
    // Yunjin's ask given yes: she isn't going home, on a route that isn't hers.
    { ifChoice: { 'asks.yunjin': 'yes' }, then: [{ ifChoice: { red: ['R', 'H', 'stay'] }, then: [
      { n: "Yunjin wasn't packing. She said it lightly, in the hall, to Mitsuru, as if it were a scheduling thing." },
      { s: 'yunjin', f: 'neutral', t: "I'll stay. With you. With the dorm. Somebody has to keep the room at the end of the hall made up." },
      { n: "Mitsuru looked at her for a long time." },
      { s: 'mitsuru', f: 'sad', t: "...All right." },
      { n: "She went into her room and shut the door.", sfx: 'door-close' },
      { flag: 'eqx-yunjin-staying' }
    ] }] },
    // The parents (rank 9, 'stops asking', is written in their link files; until then, they're still asking).
    { place: 'Iwatodai Dorm · Dining Room', time: 'Evening', bg: 'iwatodaidorm-diningroom-night', music: 'tender', soft: true },
    { n: "At dinner, six parents at one end of the table, eating with the absolute concentration of people trying not to look at one girl." },
    { ifChoice: { red: ['R', 'equinox'] }, then: [
      { ifRank: { 'parents-runners': 9 }, then: [
        { n: "Jaesang put a sheet of graph paper next to her plate, folded, without a word. The plan. She knew it without opening it. The one he'd drawn in August, every year of her life laid out in squares.", sfx: 'page' },
        { n: "She didn't open it. She put it down on the table between them. He looked at it lying there. And then he didn't pick it up. He went back to his rice." },
        { s: 'jaesang-runners', f: 'neutral', t: "...Keep it. Or don't. It's yours. I just wanted you to have the copy." }
      ], else: [
        { n: "Jaesang watched her all through dinner, and at the end of it he stopped her in the hall." },
        { s: 'jaesang-runners', f: 'serious', t: "You're coming home." },
        { n: "Very quietly, and not as a question. He'd said it every night since August. She didn't answer it. She hadn't once. He went upstairs." }
      ] }
    ] },
    { ifChoice: { red: ['S', 'equinox'] }, then: [
      { ifRank: { 'parents-strangers': 9 }, then: [
        { n: "Taejoon, at the end of the table, put his chopsticks down and looked at her, and everybody else at that end stopped eating.", sfx: 'tap' },
        { s: 'taesang-strangers', f: 'neutral', t: "{_Are you staying._}" },
        { n: "The whole table held its breath. She opened her mouth." },
        { s: 'taesang-strangers', f: 'neutral', t: "...Not my question." },
        { n: "He picked his chopsticks back up. Miseon, beside him, put her hand on his knee under the table, and left it there." }
      ], else: [
        { n: "Taejoon didn't ask. He looked at her across the table a long time and then went out to sit on the dorm's stairs in the dark, the seventh one, and stayed there, saying nothing very loudly." }
      ] }
    ] },
    { ifChoice: { red: ['H', 'equinox'] }, then: [
      { ifRank: { 'parents-hoax': 9 }, then: [
        { n: "Mrs. Kim slid something across the table to her. Car keys. The Kims' car, at home, the little silver one. Keys she could never use here, for a car that wasn't here.", sfx: 'metal' },
        { s: 'kim-mom', f: 'sad', t: "You drive. When you get there. If you get there. You drive yourself wherever you want. I'm not asking where." }
      ], else: [
        { n: "Mrs. Kim held her hand under the table all through dinner, very tight. She didn't say anything. She'd stopped asking out loud in January. Her hand hadn't." }
      ] }
    ] },
    { ifChoice: { red: 'stay' }, then: [
      { n: "None of them said anything. That was the worst of it. Six parents who'd each crossed a whole world to take her home, eating rice at one end of a table, not asking, because she'd said, in a field, that she wanted to stay, and somebody had told them what that meant." },
      { n: "Solji got up halfway through and went out. Jaesang went after her. They heard her on the stairs." }
    ] },
    // Junpei's FINAL BET (links/junpei.js rank 8): "Everybody makes it to March".
    { place: 'Iwatodai Dorm · Junpei’s Room', time: 'Night', bg: 'eqx-junpei-room-night', music: 'tender', soft: true },
    { ifFlag: 'dead.junpei', then: [
      { n: "Yukari found the betting book in Junpei's room. She'd gone in to pack his things, because someone had to and she'd said it would be her, and it was on his desk, open, under the lamp, as if he'd left it there to be found." },
      { n: "WHO GETS CAUGHT FIRST: SEASON TWO. Every page. Every bet the house had made all year, in his terrible handwriting, with who'd won and what they'd paid." },
      { n: "On the last page, FINAL BET. *Everybody makes it to March.* Under it, the house's names, every one of them, with a tick against each. Solar's. Mitsuru's. Ken's, in Ken's own handwriting. And the last line: *IORI:*" },
      { n: "Left open. {|}He'd never filled in his own." },
      // CG: eqx-one-line-open — an open handwritten notebook on a desk under a lamp, a page headed FINAL BET with a list of names ticked off and the last line, IORI:, left blank; a baseball cap lying beside it.
      { cg: 'eqx-one-line-open' },
      { n: "Yukari sat on his bed with the book in her lap for a long time. Then she took a pen out of his desk drawer, and very carefully, in her neatest handwriting, wrote after IORI: *lost.*", sfx: 'scratch' },
      { n: "And then crossed it out. And then wrote *won*, because he had; because he'd bet everybody would make it, and he'd made sure the one he could reach did." },
      { cg: null }
    ], else: [
      { n: "Junpei called in the FINAL BET in the lounge after dinner, standing on the coffee table with the book open, the way he'd called every bet all year." },
      { ifCount: { of: DEAD.concat(['eqx-iori-dead']), min: 1 }, then: [
        { n: "He'd lost. He knew he'd lost. He'd known since January, or since October, or since November, depending. He read it out anyway." },
        { s: 'junpei', f: 'serious', t: "Final bet. Everybody makes it to March." },
        { n: "And then the house's names, all of them, ticked; and then he stopped, and didn't read the rest, and closed the book.", sfx: 'book-close' },
        { s: 'junpei', f: 'sad', t: "...House wins. I'll pay out tomorrow. I owe, like, everyone." },
        { n: "Nobody wanted paying. Nobody said so. They let him owe them." }
      ], else: [
        { s: 'junpei', f: 'serious', t: "Final bet. Everybody makes it to March." },
        { n: "And then the names, every single one, ticked. He stopped at the last, *IORI:*, and took a pen out of his pocket and wrote *made it* after it in big letters, and turned the book round to show them.", sfx: 'scratch' },
        { n: "Then he sat down on the coffee table, hard, and put his face in his hands, and his shoulders went; and Yukari was the first one off the sofa, and then everybody." },
        { flag: 'eqx-final-bet-won' }
      ] }
    ] },
    { flag: 'eqx-packing-done' }
  ] },

  // ── 3/2 · three phones ───────────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-three-phones', date: '3/2', slot: 'late', consumes: true, title: 'read', place: "Iwatodai Dorm · Solar's Room", time: 'Late Night',
    cast: { solar: 'Solar' },
    scene: [
    { place: "Iwatodai Dorm · Solar's Room", time: 'Late Night', bg: 'solar-dormroom-night', music: 'night' },
    { n: "The flip phone had three threads that weren't the dorm's. She'd had them since April. Three homes. A house on the Upper East Side, a house by the sea in Incheon, a house in Seoul with a gate and a dog." },
    { n: "Every message she'd sent all year had gone out, and come back {!*read*!}, and nothing else. Not once a reply. A whole year of talking to a door." },
    { n: "Tonight, at eleven, the phone buzzed in her hand.", sfx: 'beep' },
    { ifChoice: { red: 'R' }, then: [
      { phone: [{ from: 'Mom', t: "sol? are you awake. i just had the strangest dream. you were somewhere with a lot of stairs" }, { from: 'Mom', t: "it's snowing here. call me when you wake up. love you" }] },
      { n: "She read it six times. Then she put the phone face down on her chest and lay in the dark with it there, rising and falling, warm." }
    ] },
    { ifChoice: { red: 'S' }, then: [
      { phone: [{ from: '엄마', t: "솔아. 일어났니. 불 켜놨다." }] },
      { n: "*Sol-ah. Are you up. I left the light on.* Four words. She knew the light. She knew which one. She held the phone against her mouth for a long time in the dark." }
    ] },
    { ifChoice: { red: 'H' }, then: [
      { phone: [{ from: 'Mom', t: "Rice in the cooker. Don't wait up." }, { from: 'Mom', t: "And bring the dog back with you. He's had his holiday. His bowl's still down by your door." }] }, // Dec 29 2026 (Kat): bring nana (he is in Iwatodai; she told this number so on 8/28)
      { n: "She laughed, out loud, alone, in the dark, and then didn't." }
    ] },
    { ifChoice: { red: 'equinox' }, then: [
      { n: "All three. At once. Three threads lighting up in red down the little screen, one after another, the way three windows light in three houses on a street." },
      { phone: [{ from: 'Mom', t: "sol? are you awake. it's snowing here" }, { from: '엄마', t: "불 켜놨다." }, { from: 'Mom', t: "Rice in the cooker. Don't wait up." }] },
      { n: "She didn't answer any of them. She lay holding the phone with all three open, and for the first time in her life didn't choose which to read first." }
    ] },
    { ifChoice: { red: 'stay' }, then: [
      { n: "Nothing came. Nothing would. She knew that. She wrote to all three anyway. The same message, three times, in three languages. It took an hour to get the words right and they came out short anyway." },
      { phone: [{ from: 'Solar', t: "I'm okay. I'm safe. I'm staying where I am because I want to. Nobody's making me. I love you. I'm sorry. I love you." }] },
      { n: "Three times: *read*. Then, after a long time, under the last one, in the thread from Incheon, a single dot appeared, the way it does when someone starts to type. It stayed there for a minute. Then it went away." }
    ] },
    { flag: 'eqx-three-phones-done' }
  ] },

  // ── 3/3 · the last supper ────────────────────────────────────────────────────────────────────────────────────────────
  // The year's last ask is Solar's own (asks.solar.late): "Stay. Please." is a yes (asked +1, cakes +1: a late yes closes the
  // true route on 3/5); "(Say nothing...)" is choose.
  { id: 'eqx-last-supper', date: '3/3', slot: 'evening', consumes: true, title: 'the last supper', place: 'Iwatodai Dorm · Dining Room', time: 'Evening',
    cast: { solar: 'Solar', shinjiro: 'Shinjiro', ken: 'Ken', haechan: 'Haechan', akihiko: 'Akihiko', mitsuru: 'Mitsuru', yukari: 'Yukari', fuuka: 'Fuuka', hanni: 'Hanni', hyein: 'Hyein', yunjin: 'Yunjin', junpei: 'Junpei' },
    scene: [
    { place: 'Iwatodai Dorm · Dining Room', time: 'Evening', bg: 'iwatodaidorm-diningroom-night', music: 'dorm' },
    { ifFlag: 'dead.shinjiro', then: [
      { n: "Ken cooked. He'd asked for the kitchen a week ago and Mitsuru had given it to him, and he'd been in there since three with Shinjiro's notebook propped against the rice cooker, the recipe in Shinjiro's cramped handwriting with Ken's own notes in the margin in pencil, crossed out and rewritten." },
      { n: "It was the curry. It was almost right. Everybody said it was right. Akihiko ate two bowls without speaking and then put his spoon down and walked out into the garden and came back ten minutes later and ate a third." },
      { s: 'ken', f: 'sad', t: "I think I overdid the last thing. He didn't write how much. He just wrote 'enough.'" },
      { s: 'yukari', f: 'happy', t: "It's enough, Ken-kun. Eat yours before it goes cold." }
    ], else: [
      { n: "Shinjiro cooked. Everything. He'd been in the kitchen since noon with the radio off and nobody allowed in but Ken, who was allowed to chop. The table couldn't hold it. They brought the lounge table through and that couldn't hold it either." },
      { n: "The curry was in the middle. The real one. He didn't say anything when he put it down. He stood at the end of the table with his arms folded watching them eat it and his whole face was a dare.", sfx: 'pot' },
      { s: 'akihiko', f: 'earnest', t: "Shinji. This is the real one." },
      { s: 'shinjiro', f: 'flustered', t: "...Shut up and eat." }
    ] },
    // CG: eqx-three-tables-toast — (96G, Dec 28) the Shinjiro-cooks branch; eqx-three-tables-toast-ken (104B, Dec 30) the Ken-cooks one
    { ifFlag: 'dead.shinjiro', then: [{ cg: 'eqx-three-tables-toast-ken' }], else: [{ cg: 'eqx-three-tables-toast' }] },
    { n: "Everyone. Every person left in the house, and the guesthouse, and the girls, and the parents, at three tables pushed end to end down the dining room and out through the lounge door, mismatched chairs, the stools from the kitchen, Koromaru underneath on everyone's feet." },
    ...chairs({}),
    all(ELIGIBLE, [{ n: "At the girls' end of the table there were six cups, not five. Chaewon slid one across in front of Solar without looking up, and went on talking." }]), // Act VI tell
    { n: "It was loud. It was the loudest the dorm had ever been. People talked over each other in three languages and nobody minded. Mr. Kim made a speech that no one could hear." },
    { n: "Hyein laughed so hard at something Haechan said that juice came out of her nose." },
    { s: 'hyein', f: 'laughing', t: "Stop. Don't say anything else. I mean it. It's in my nose." },
    { s: 'haechan', f: 'smirk', t: "I wasn't even at the good part." },
    { n: "She had to leave the room." },
    { n: "Solar sat in the middle of it and looked down the long table at all of them. At the faces lit by the cheap overhead light. At who was there, and who wasn't." }, // Dec 12 2026 (review)
    { n: "It came up in her like a tide. It always had. Since she was small, in three lives. The thing that knew exactly who each of them needed her to be, and how to be it, and how easy it would be, how easy, to just say the word." },
    { n: "Across the table, nobody was looking at her. They were letting it be hers. They'd been letting it be hers all year." },
    { choose: [
      { t: "Stay. Please. All of you. Just stay.", tally: { 'asks.solar.late': 'yes', asked: 1, cakes: 1 }, flag: 'eqx-asked-late', then: [
        { n: "She said it into a gap in the noise, and the gap stayed open. The whole table heard it." },
        { n: "And for one second, every face down the table turned to her, open, warm, relieved; and every one of them, she could see it, was about to say *yes*." },
        { n: "Then Mitsuru put her cup down.", sfx: 'clink' },
        { s: 'mitsuru', f: 'sad', t: "...We know, Solar. We know you want that. It's all right. Eat." },
        { n: "Nobody answered her. They went back to talking, a little too loudly. {|}But she'd said it. She'd heard it go out of her into the room, and somewhere very far down, under the house, under the school, at the bottom of a rope, she felt something hear it, too, and settle, and smile." }
      ] },
      { t: "(Say nothing. Let them choose.)", tally: { 'asks.solar.late': 'choose', choose: 1 }, flag: 'eqx-choose-late', then: [
        { n: "She didn't say it. She felt it go all the way up into her throat and stop there, and she held it, like a breath under water, and let it go back down." },
        { n: "Haechan was looking at her. Across the table. He was the only one. He'd seen it come up and seen her not say it. He raised his cup, very slightly, an inch off the table, at her, and drank, and looked away." }
      ] },
      { t: "Whatever happens Saturday. Go home safe. All of you.", tally: { 'asks.solar.late': 'no' }, flag: 'eqx-late-go', then: [
        { n: "It came out as a toast. She hadn't meant it to. She was holding up her cup and so everybody else did too, a beat late, a ragged clinking down three tables.", sfx: 'clink' },
        { s: 'akihiko', f: 'earnest', t: "Go home safe." },
        { n: "He said it first, plainly, like something he meant to be held to. Then the rest of them, out of step, down three tables." },
        { n: "*Go home safe.* They drank to it. Some of them didn't drink." }
      ] }
    ] },
    { cg: null },
    { n: "Later, after, when the tables were cleared and the house was quiet and only the kitchen light was on, she found Hanni and Hyein and Yunjin asleep in a heap on the lounge sofa under one blanket, still in their clothes; and she got in at the end of the heap without waking anyone, and somebody's arm came round her in their sleep and held on." },
    { flag: 'eqx-last-supper-done' }
  ] },

  // ── 3/3 late · steady ────────────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-steady', date: '3/3', slot: 'late', consumes: true, title: 'steady', place: 'Iwatodai Station · Steps', time: 'Late Night',
    cast: { solar: 'Solar', hanne: 'Hanne' },
    scene: [
    { place: 'Iwatodai Station · Steps', time: 'Late Night', bg: 'eqx-station-steps-night', music: 'night' },
    // BG: eqx-station-steps-night — the steps up to Iwatodai station at night, wet, under one buzzing lamp, a woman's black instrument case open on the top step.
    { n: "She couldn't sleep. She walked. She ended up at the station steps without deciding to, the way she always did; and Hanne was there, on the top step, under the one lamp that buzzed, in her blue coat buttoned to the throat, with the viola.", sfx: 'steps-concrete' },
    { n: "Four fingers. Two and two. She held the bow with her right thumb and first finger, and stopped the strings with her left thumb and first finger, and that was all she had, and she was playing anyway. Badly. Slowly. One long note at a time, held, and let go, and the next.", sfx: 'pluck' },
    { n: "Solar sat down on the step below her. Hanne didn't stop." },
    { s: 'hanne', f: 'neutral', t: "{.Steady.}." },
    { n: "She said it when the note ended. Not to Solar. To the viola." },
    { s: 'hanne', f: 'neutral', t: "Steady instead of wide. All winter. You can feel it, can't you? It's quieter now. The rope." },
    { s: 'hanne', f: 'neutral', t: "I'll be there Saturday. At the bottom. Somebody has to hold a note while you climb. I'm the only one who knows how it goes." },
    { n: "She played another. It was the lullaby. The tune from the kitchen and the Well and the field. Played slow and steady and badly, with four fingers, it wasn't the same tune at all. It was just a song somebody's mother had sung.", sfx: 'pluck' },
    { s: 'hanne', f: 'neutral', t: "She sang it to me. My mother. Before. It was never hers, you know. The thing at the door. It only ever borrowed it." },
    { choose: [
      { t: "(Stay and listen.)", flag: 'eqx-hanne-listened', then: [
        { n: "She stayed. Hanne played until the last train had gone and the lamp had stopped buzzing and gone out, and kept playing in the dark, and Solar sat on the step below with her knees up and her coat round her and listened to every note, and at some point Hanne's free foot moved on the step until it was touching Solar's back, through the coat, just touching. Held." }
      ] },
      { t: "Come to the dorm. It's warm.", flag: 'eqx-hanne-invited', then: [
        { n: "Hanne stopped. She looked down at Solar for a long time, the bow lifted." },
        { s: 'hanne', f: 'neutral', t: "No. Thank you. No." },
        { n: "And then, very surprised, as if she'd only just noticed:" },
        { s: 'hanne', f: 'neutral', t: "Nobody's ever asked me that. Isn't that funny. I'd like to remember that somebody did." },
        { n: "She went back to playing. Solar stayed till the end anyway." }
      ] }
    ] },
    { flag: 'eqx-steady-done' }
  ] },

  // ── 3/4 · graduation ─────────────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-graduation', date: '3/4', slot: 'after', consumes: true, title: 'the surname box', place: 'Gekkoukan High · Gymnasium', time: 'Daytime',
    cast: { solar: 'Solar', fuuka: 'Fuuka', yukari: 'Yukari', mitsuru: 'Mitsuru', akihiko: 'Akihiko', haechan: 'Haechan', junpei: 'Junpei', 'solji-runners': 'Solji', 'kim-mom': 'Mrs. Kim' },
    scene: [
    { place: 'Gekkoukan High · Gymnasium', time: 'Daytime', bg: 'eqx-gym-graduation', music: 'tender' },
    // BG: eqx-gym-graduation — Gekkoukan's gymnasium set for a graduation: rows of folding chairs, a red-and-white curtain, a podium with flowers, early March light through the high windows.
    { n: "She graduated from Gekkoukan. Her first time, in this world; the third-years' rows, with Yukari on one side of her and Fuuka on the other." },
    { n: "Haechan was directly behind her, where he'd sat all year, older than every boy in the row by a distance and not pretending otherwise; Hanni and Hyein and Minji were at the end of 3-F's row with their Kirijo pins polished for it; and the rest of the exchange program was scattered down the other classes' rows, a face here and a face there, like scattered seed." },
    { n: "The gym she'd stood in a year ago to watch Mitsuru and Akihiko go. The same folding chairs in rows. The same red-and-white curtain, the same smell of floor polish and flowers and a hundred pairs of new shoes." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { ifFlag: 'dead.junpei', then: [], else: [{ n: "Junpei was somewhere behind them, already whispering." }] },
    { n: "This time the chairs were for them." },
    { n: "Mitsuru had made the speech last year, at her own. This year she was in the back row, in a gray suit, between Akihiko and the fathers, and she'd sat down without anyone telling her where and folded her hands in her lap and gone very still." },
    { n: "Fuuka was speaking. Student representative. She'd been asked in January and said no, and been asked again, and said yes in a small voice, and practiced in the dorm bathroom for six weeks where everyone could hear." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { s: 'fuuka', f: 'neutral', t: "...I was asked to talk about the year. I've been trying to for weeks. I keep writing it down and it comes out a list." },
    { s: 'fuuka', f: 'sad', t: "So I won't. I'll just say that some of us aren't here. And some of us are here who weren't on any list at the start of it." },
    { s: 'fuuka', f: 'sad', t: "And that I spent most of this year listening to a place nobody else could hear, trying to find the people in it, and some days I could only find them by how quiet they'd gone." },
    { s: 'fuuka', f: 'happy', t: "I can hear all of you right now. In here. That's all I wanted to say. {.I can hear every single one of you.}." },
    { n: "She sat down very fast. Then the clapping. The fathers in the back row clapped the loudest, and Mr. Kim stood up, and Jaesang pulled him down." },
    ...chairs({ shinjiro: "In the back row, Akihiko had put his coat on the seat beside him before anyone came in, and kept it there through the whole ceremony, and nobody asked him to move it.", junpei: "There was a chair in the third-year rows with nobody in it and a bunch of white flowers on the seat and a baseball cap on the flowers. Yukari sat beside it. She'd asked to.", aigis: "There was a chair in their class's row with nobody in it and a single white ribbon tied round the back. Nobody had been told to leave it. Nobody sat in it." }),
    { n: "They called the names. The class went up one by one. Hers came near the end, and it was only her first name, the way it had been on the register all year: *Solar*. A pause where the rest should go. Somebody in the back row breathed in, sharp; she didn't know which mother." },
    // CG: eqx-surname-box-grad — (96H, Dec 28) the certificate
    { cg: 'eqx-surname-box-grad' },
    { n: "The certificate had a box for the surname. Printed. {!Empty.!} The ink was still fresh on everything but that." },
    // Nov 27 2026 (sweep): remembered
    { ifFlag: 'eqx-box-empty', then: [
      { n: "She'd seen a box like that before. In September, in the faculty office, with three names sitting in it in beads and her father holding out the pen, and she'd said *it can stay empty a bit longer*." },
      { n: "It had. Six months. The principal's pen was the same cheap black ballpoint, which seemed, for some reason, very funny, and she didn't laugh." }
    ] }, // Dec 12 2026 (review) (a stray second comma left a hole in the scene array; scene.js ends a scene at a hole)
    { ifFlag: 'eqx-hs-note-kept', then: [
      { n: "Her enrollment folder was in her bag, because Mitsuru had said to bring it. At the back, behind the form with the heavy hand on it, a note folded small, *SOL* on the outside and three alphabets inside." },
      { n: "*Bring nothing, I have two.* She could feel the corner of the folder through the bag against her shin, and behind her, in the row, Haechan's knee against the back of her chair." }
    ] },
    { n: "The principal held out a pen with it. Quietly. As though it were usual. As though he'd been told by someone to do it." }, // Dec 12 2026 (review)
    { choose: [
      { t: "(Write Lee.)", flag: 'eqx-grad-lee', then: [
        { n: "She wrote Lee. Then stopped, with the pen on the paper, because there were two families of Lees in the back row and both of them had sat up.", sfx: 'scratch' },
        { n: "She didn't look to see which of them sat back first. She capped the pen and gave it back. The principal waited a moment for the ink, and shook her hand." }
      ] },
      { t: "(Write Kim.)", flag: 'eqx-grad-kim', then: [
        { n: "She wrote Kim. In the back row, Mrs. Kim made a sound and put her hand over her mouth.", sfx: 'scratch' },
        { n: "Mr. Kim stood up again. This time nobody pulled him down." }
      ] },
      { t: "(Write all three.)", flag: 'eqx-grad-all', then: [
        { n: "She wrote all three. Small, to fit. Lee, and Lee, and Kim, one after another in the little box, crammed in, the last letters going over the line. The principal looked at it and didn't say anything and shook her hand.", sfx: 'scratch' }
      ] },
      { t: "(Leave it empty.)", flag: 'eqx-grad-blank', then: [
        { n: "She left it empty. She handed the pen back. The principal looked at the box and then at her and, after a moment, bowed, a real bow, the deep one, and Solar bowed back, and went back down the steps with her first name and nothing else." }
      ] }
    ] },
    { n: "Outside, in the yard, in the thin March sun, everyone. Photographs. The persimmon tree by the gate, bare, with the first fat buds on it.", sfx: 'click' },
    // Nov 27 2026 (sweep): remembered
    { cg: null },
    { s: 'yukari', f: 'happy', t: "Third-years, in. Squash in. Fuuka, you're hiding behind the certificate. I can see you doing it." },
    { s: 'fuuka', f: 'flustered', t: "I'm not hiding. It's just very large." },
    { s: 'haechan', f: 'smirk', t: "I've now graduated high school more times than anyone should. I want that written on it somewhere." },
    { s: 'solar', f: 'smirk', t: "There's a box." },
    { s: 'haechan', f: 'happy', t: "...Wow. Okay. Too soon." },
    { ifFlag: 'dead.junpei', then: [], else: [
      { s: 'junpei', f: 'happy', t: "Senpai, you two are in this one. You graduated last year, so you get to do it again. Those are the rules." },
      { s: 'akihiko', f: 'neutral', t: "Those aren't the rules." },
      { s: 'mitsuru', f: 'happy', t: "...I'll allow it." }
    ] },
    { s: 'kim-mom', f: 'happy', t: "Once more, please. I believe my eyes were shut." },
    { n: "They took it again. Her eyes were shut in that one, too.", sfx: 'click' },
    { ifFlag: 'eqx-hs-last-roof-held', then: [
      { n: "Haechan found her by the gate between photographs and didn't say anything. He looked at her coat pocket, where the shape of a can was: corn soup, empty, rinsed, from a machine that wasn't on the landing anymore, the system broken on purpose." },
      { n: "He looked at it the way you'd look at your own name on something." }
    ] },
    { n: "Solji got Solar alone for one moment by the gate, between photographs, and put both hands on her face, and looked at it." },
    { n: "Solji couldn't be touched on the back anymore, and couldn't sleep without the light on, and couldn't remember a single word of the story she'd told her daughter every night for ten years; and she looked at Solar's face like she was trying to learn it by heart." },
    { s: 'solji-runners', f: 'sad', t: "Whatever happens tomorrow. I'm so proud of you I can't see." },
    { flag: 'eqx-graduated' }
  ] },

  // ── 3/5 · The Golden Rope (the finale; op eqx-0305) ──────────────────────────────────────────────────────────────────
  // The ending: the 12/21 answer, except 'equinox', which holds only if nobody died (DEAD), nobody was ever asked to stay
  // (ASKED, including 3/3's eqx-asked-late), Hanne's link (id 'unknown') is at rank 10, and the Thread has 14 strands; else the
  // doors she had on 12/21 (eqx-red-open-R/S/H) plus Stay. Sets one eqx-end-* flag, then { end }.
  { id: 'eqx-0305', date: '3/5', slot: 'evening', consumes: true, title: 'the golden rope', place: 'Gekkoukan High · Courtyard', time: 'Evening',
    cast: { solar: 'Solar', haechan: 'Haechan', akihiko: 'Akihiko', mitsuru: 'Mitsuru', fuuka: 'Fuuka', chenle: 'Chenle', yunjin: 'Yunjin', hanni: 'Hanni', hyein: 'Hyein', jungwon: 'Jungwon', jihoon: 'Jihoon', minji: 'Minji', elizabeth: 'Elizabeth', ken: 'Ken', yukari: 'Yukari', hanne: 'Hanne', 'kim-mom': 'Mrs. Kim' },
    scene: [
    ...strands(),
    { ifChoice: { red: 'R' }, then: [{ flag: 'eqx-end-R' }] },
    { ifChoice: { red: 'S' }, then: [{ flag: 'eqx-end-S' }] },
    { ifChoice: { red: 'H' }, then: [{ flag: 'eqx-end-H' }] },
    { ifChoice: { red: 'stay' }, then: [{ flag: 'eqx-end-stay' }] },
    { ifChoice: { red: 'equinox' }, then: [
      all([{ ifCount: { of: DEAD, max: 0 } }, { ifCount: { of: ASKED, max: 0 } }, { ifRank: { unknown: 10 } }, { ifCount: { of: STRANDS, min: 14 } }], [{ flag: 'eqx-end-equinox' }])
    ] },
    // Act VI tell (the gate): only when the true check above passed.
    { ifFlag: 'eqx-end-equinox', then: [all(SPRING_GATE, [{ flag: 'eqx-spring-open' }])] },
    { place: 'Gekkoukan High · Courtyard', time: 'The Red Hour', bg: 'eqx-courtyard-well-night', music: 'darkhour' },
    { dark: true },
    { n: "The last red hour came at midnight on Saturday, the way all of them had, and they were already standing round the well when it did." },
    { n: "Everyone. Not only the ones who fought. The parents. The girls. The guesthouse. Ken with Koromaru on a lead for the first time in his life." },
    { s: 'mitsuru', f: 'serious', t: "I'll say it once more. Nobody who can't fight goes down that rope." },
    { s: 'kim-mom', f: 'neutral', t: "You said. We heard. Button your coat." },
    { n: "Mitsuru buttoned her coat. Nobody had listened the first time either, and she didn't say it again.", sfx: 'cloth' },
    { n: "Mr. Kim with a blue lead wound twice round his fist and Nana sitting on his foot. A crowd round a hole in a school courtyard in the red, coats buttoned, quiet, the way people stand at the edge of a platform." },
    { n: "Elizabeth was there. Nobody had seen her come. She stood a little apart, by the persimmon tree, in her black coat, with the book under her arm." },
    { s: 'elizabeth', f: 'neutral', t: "When it's over, if it's over, I'll open the doors. Wherever I can. Go through any one that's yours. Don't hold anything you can't carry." },
    { s: 'elizabeth', f: 'neutral', t: "And don't wait for me. I'm afraid I've got a door of my own to see to." },
    { n: "Haechan was beside Solar at the lip. He looked down into it, and then at her." },
    { s: 'haechan', f: 'neutral', t: "Hey. Last time down." },
    { s: 'solar', f: 'serious', t: "Last time down." },
    { s: 'haechan', f: 'smirk', t: "I'm keeping the rope burn. I earned that." },
    { n: "They went down the rope. The Well had no floors anymore. It was only the rope, gold, and the dark, and the long drop past the places the floors had been; and at the bottom, where the sky was underfoot, the field.", sfx: 'creak' },
    { place: 'The Well · The Bottom', time: 'The Red Hour', bg: 'eqx-well-final', music: 'fullmoon', soft: true },
    // BG: eqx-well-final — the very bottom of the Well: an endless field of red sorghum under a red sky, the stars bright underfoot as if the ground were water, and a single golden rope hanging down out of the dark into the middle of the field.
    { n: "{_It was standing up._}" },
    { n: "In December it had lain among the rows like a hill. Now it stood, on its hind legs, the way a person stands, and it was taller than the rows and taller than the dark, and the red sky had come down to sit on its shoulders like a shawl." },
    { n: "Striped. Dusted white. One forepaw still wrapped in the scrap of a white apron, tied round the wrist like a bandage, like a woman who'd cut herself in the kitchen." },
    // CG: eqx-golden-rope — a colossal tiger standing upright like a person in a red sorghum field, a scrap of white apron tied round one forepaw, a golden rope hanging between it and a small group of people below; the stars reflected under everyone's feet.
    { cg: 'eqx-golden-rope' },
    { n: "It looked down at them, and its face was the kindest face Solar had ever seen in her life." },
    { n: "*There you are. All of you. You came all the way down. You must be so tired.*" },
    { n: "Its voice was Solji's. Then Miseon's. Then Mrs. Kim's, doing the tiger, doing the voice, so well it made the real Mrs. Kim at the back of the group make a sound like she'd been hit." },
    { n: "Then it was Akihiko's voice. *Hold on.* Then Haechan's. *Ask her. She'd stay.* Then Yunjin's, gravel, low, *stay where nobody dies*. Every voice in the year. Every ask, in the mouth of whoever it had been asked through." },
    { n: "{%*Open the door, child. It's only me. It's only ever been me.*%}" },
    { cg: null },
    { s: 'haechan', f: 'serious', t: "...That's not my voice. I never once said that." },
    { s: 'akihiko', f: 'serious', t: "Neither did I. Not like that." },
    { s: 'yunjin', f: 'serious', t: "I said it. I said it in November. I'm taking it back." },
    { n: "The tiger smiled. And the hills came up out of the field behind it, one, two, three, the way hills come up in a road at night when the headlights find them.", sfx: 'crack' },
    { n: "The First Hill and the Second and the Third, the way they'd come up in a tower at the top of the world a lifetime ago, only now they were whole places, and on every one of them, at the crest, someone stood in the dark with an open hand held out." },
    { summon: 'haenim', name: 'Haenim', sub: 'The last hill.' },
    { battle: { id: 'eqx-0305', op: 'eqx-0305', kind: 'operation', title: 'The Golden Rope', desc: 'The bottom of everything. The tiger from the tale, standing, with an apron round one paw and three hills behind it; and the golden rope hanging into the field between them.', forced: true } },
    { music: 'tension' },
    { n: "It went to the rope." },
    { n: "Bleeding, hills broken behind it, its stripes torn and the white dust gone gray with blood, it turned from them and went to the golden rope in the middle of the field and took hold of it, with both paws, the way a person takes hold of a rope in a gym, and began to climb." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "Up. Out. Hand over hand, enormous, fast, the rope groaning and swinging under it, toward the dark and the courtyard and the sky and everything in it.", sfx: 'rattle' },
    // The true route: the sun and the moon take the rope together; Hanne cuts the tiger loose and falls with it.
    { ifFlag: 'eqx-end-equinox', then: [
      { n: "And Haechan looked at her." },
      { n: "He didn't say anything. He held out his hand. Open. Palm up. Not to take hers. Beside it. The way he'd held it out in the field in December." },
      { n: "She took it. Her choice. She felt it be her choice, all the way down, the way she'd never in three lives felt anything be." },
      { summon: 'haenim-unveiled', name: 'Equinox', sub: 'The sun and the moon.' },
      // CG: eqx-equinox — a girl and a boy climbing a golden rope hand in hand into a dark sky, a veiled woman of light rising behind one and a pale figure with a moon behind the other, their light meeting so that it is day on one side of the rope and night on the other, exactly halved.
      { cg: 'eqx-equinox' },
      { n: "Haenim came up behind her with the veil gone. Not lifted. Gone. And behind Haechan, Dalnim, pale, the moon on his shoulders; and the two of them took the golden rope together, the sun and the moon, and climbed." },
      { n: "They went up past the tiger like light goes past a hand. It turned its head as they passed, on the rope, and looked at them, and its kind eyes were full of the most terrible longing Solar had ever seen in a face." },
      { n: "At the top of the rope, the tiger had hold of the gold. Its claws were in it.", sfx: 'scratch' },
      { n: "It was hanging off the golden strands with all its weight and they were holding, because they were the strongest thing in the world, and they couldn't let go of it any more than it could let go of them." },
      { cg: null },
      { n: "Somebody had to be on the rotten rope to cut it loose." },
      { n: "Hanne was on the {!rotten rope!}." },
      { n: "Nobody had seen her climb. She'd come down at the start of the hour with the rest of them and gone straight to the gray coils of the rotten thing lying in the field since February, and taken hold of it, and climbed it, all the way up, alongside the gold, with four fingers, in her blue coat; and nobody had asked her to." }, // Dec 13 2026 (Kat's answers) (American spelling)
      { n: "She was level with the tiger's paws. She was holding on with her left hand, thumb and first finger. In her right, between the other two, she had a length of wire. A string. The highest one, the thin bright one, off her viola." },
      { s: 'hanne', f: 'neutral', t: "Excuse me. I'm afraid you're on someone else's rope." },
      { n: "She said it to the tiger, very politely." },
      { n: "She put the string under its claws, and drew it, like a bow.", sfx: 'slice' }, // Dec 12 2026 (review)
      { n: "It let go of the gold. It had to." },
      { n: "And it fell, back, onto the rotten rope, which was the only rope left to it; and the rotten rope came apart under its weight the way rotten rope does.", sfx: 'fall' },
      { n: "It went down, all the way down, into the field, into the sorghum, and its blood went out over the field in a long red sheet, and every stalk it touched went dark red to the root and stayed that way." },
      { n: "Hanne went down with it. She'd known she would. She'd tied herself to the rotten rope at the wrist, like a bow tied on so it couldn't be dropped." },
      { n: "Solar saw her face as she fell, past the gold, past them. She wasn't afraid. She looked, for the first time all year, like somebody who'd been asked nothing at all." },
      { n: "It couldn't eat her. That was the last thing. They all felt it, at the bottom, on the rope, the thing in the field reaching for her as she landed among the rows, the way it had reached for every one of them; and finding nothing to take. She'd given nothing. She'd chosen it. You can't eat a choice." },
      { flag: ['eqx-hanne-fell', 'eqx-equinox-climbed'] }
    ], else: [
      // Every other route: cut the red strands; it falls on the rotten rope, as in the tale.
      { n: "The golden rope was braided out of everyone. They could all see it now, close up, in the light coming off the Personas: every strand of it somebody, and here and there, all the way up, red ones, given, not chosen. The tiger was climbing by the red. Its claws only held on those." },
      { ifTally: { cakes: 10 }, then: [
        { n: "There were so many of them. She'd said yes so many times. They'd all said yes so many times. The rope was striped red like the thing climbing it." }
      ], else: [
        { n: "There were fewer than there could have been. She'd refused it more often than not, all year, without ever knowing that was what she was doing." }
      ] },
      { s: 'mitsuru', f: 'serious', t: "The red ones. Cut the red ones. Everyone. {^NOW.^}" },
      { n: "They cut them. Every Persona in the field at once, light and fire and wind and ice, up the length of the golden rope, every red strand, one by one, as fast as they could find them, while the tiger climbed; and each strand they cut, it lost its hold there, and slipped, and caught the next red one, and slipped.", sfx: 'slice' },
      { n: "Until there were none left. Until there was nothing on the golden rope it could hold." },
      { n: "It hung there for a moment at the very top, with its claws in nothing, looking down at them." },
      { n: "Then it reached sideways, the way a drowning thing reaches, for the only other rope in the world, the gray one, the rotten one, its own; and caught it; and the rotten rope held it for one breath, as rotten rope does, and then didn't." }, // Dec 13 2026 (Kat's answers) (American spelling)
      { n: "It fell. All the way down. Into the field, into the sorghum, and its blood went out over the field in a long red sheet, and every stalk it touched went dark red to the root and stayed that way, the way it does in the story.", sfx: 'fall' },
      { n: "Hanne was in the field. She'd held one long note from the foot of the rope the whole time, steady, so the gold wouldn't swing. When it was over, she lowered the bow, and her four fingers wouldn't open, and Solar had to open them for her." },
      { flag: 'eqx-tiger-fell' }
    ] },
    // A true route that didn't hold: the doors she still has, and Stay.
    { ifChoice: { red: 'equinox' }, then: [{ ifFlag: 'eqx-end-equinox', else: [
      { n: "Haechan held out his hand to her, open, at the foot of the rope, before any of it. She'd reached for it." },
      { n: "And then she'd stopped, because the rope wasn't holding the way it should, because somewhere in it was a red strand that was hers or theirs, and the sun and the moon couldn't climb a rope with that in it." },
      { n: "They'd fought it the other way. The long way. And it had fallen. And now, in the quiet, Elizabeth's doors were opening along the field, one after another, and she had to choose which." },
      { choose: [
        { t: "(The door with the bell.)", when: { ifFlag: 'eqx-red-open-R' }, flag: 'eqx-end-R', then: [{ n: "Snow on a sill, through the crack of it. She knew which world." }] },
        { t: "(The door with the jade ring.)", when: { ifFlag: 'eqx-red-open-S' }, flag: 'eqx-end-S', then: [{ n: "Salt, through the crack of it. The tide. She knew which world." }] },
        { t: "(The door with the star.)", when: { ifFlag: 'eqx-red-open-H' }, flag: 'eqx-end-H', then: [{ n: "A gym's floor polish, through the crack of it. She knew which world." }] },
        { t: "(None of them. Stay.)", flag: 'eqx-end-stay', then: [{ n: "She didn't go to any of them. She stayed where she was, in the field, and let them open." }] }
      ] }
    ] }] },
    // The field gives nothing back.
    { music: 'tender' },
    { n: "Then the field was quiet." },
    { n: "It didn't give anything back. That was the last thing it did. The kept they'd reached in January were alive behind them." },
    { n: "The rest were still standing in their rows, where they'd been left, the stalks through them gone dark red from the blood; and so were the others, the whole year's, everyone the town had lost since April." },
    { n: "They hadn't been there before tonight. They were now. Standing in the rows with their eyes closed and their hands at their sides, as if waiting to be counted." },
    { ifFlag: 'dead.shinjiro', then: [{ n: "Shinjiro, in his long coat, near the rope, the way he'd stood at the back of every room." }] },
    { ifFlag: 'dead.aigis', then: [{ n: "Aigis, with one hand, standing very straight." }] },
    { ifFlag: 'dead.junpei', then: [{ n: "Junpei, with his cap on, looking a little embarrassed, the way he did on the stairs." }] },
    { n: "Theodore wasn't there. Elizabeth, at the foot of the rope, looked down every row. Then she closed the book.", sfx: 'book-close' },
    { n: "They walked out through them. All of them, the living, slowly, between the rows, and nobody touched anybody standing in the field, and nobody looked away either; and at the end of every row, along the edge of the field where the stars were underfoot, Elizabeth was opening doors." },
    { end: 'eqx' }
  ] }
);
}
