/* Persona 3: Equinox · the old customs (side life, Nov 22 2026; Kat's ruling Nov 16: "the old customs on its [the phone's] calendar").
   Japanese and Korean folk rites through the year, each a day on the calendar (calendar.js `events` labels) and an invitation
   texted that morning by one or two people (core.js link `holidays`, the same mechanism as Solstice's holiday invites: the texts
   arrive at the early slot, and when the custom's slot comes ui.js holidayPicker asks: spend it with one of them, or make your
   own plans). Saying yes spends that slot; the scene's choices give ♪ to the host (core.js finishHoliday) and each scene ends
   on a small stat gain. Nothing here is story: no flags read by anything else, no tallies.
   Format: this file runs after the link files and before core.js, and adds `holidays` to the written link objects (never a
   stub). Fields: core.js "Links" header (holidays). Gates: host met, rank 1 (default), not closed. core.js holidayInvites
   doesn't check `dead.<id>`, so every host here is on Kat's protected list or the custom falls before their possible death
   (Shinjiro 10/20, before 10/23; Aigis 9/9, before 11/22; Junpei 11/9, before 2/18). Nobody who can die is named in a scene
   after their date unless an ifFlag guards the line.
   The customs (date · slot · hosts):
     5/10 Mon  Kōshin night (庚申待, stay up so the three worms can't climb out and report you) · evening · Hanni
     6/16 Wed  Dano (단오, washing hair in sweet-flag water) · after · Hyein, Haechan
     6/30 Wed  Nagoshi no Harae (the summer purification: the grass ring, paper dolls into the river) · after · Yukari
     8/13 Fri  Obon's welcome fire (mukaebi) at the dorm gate · evening · Ken & Koromaru, Akihiko (8/16's lanterns are the story's)
     9/9  Thu  Chrysanthemum Day (kisewata: cotton laid on the flowers overnight, the dew wiped on your face for long life) · evening · Aigis
     10/20 Wed The Thirteenth Night (nochi no tsuki: see the 15th-night moon and you must see the 13th, or it's a one-sided moon) · evening · Shinjiro, Yunjin
     11/9 Tue  Boar Day (inoko: the kotatsu comes out on the boar day so the house won't burn; inoko mochi) · evening · Junpei
     12/31 Fri New Year's Eve (toshikoshi soba; joya no kane, the 108 strokes) · evening · Haechan, Jungwon
     1/7  Fri  Nanakusa (seven-herb porridge, the herbs tapped with the chant) · after · Minji
     2/8  Tue  First Horse Day (hatsuuma, Inari's foxes, inarizushi at the little red shrine) · after · Jaehyun
     2/17 Thu  Daeboreum (정월대보름: cracking nuts, selling your heat, never answering your name) · after · Jihoon
   Dates: Kōshin and the boar / horse days are counted from the sexagenary day cycle (2000-01-01 = 戊午); Dano 2010 = lunar 5/5 =
   6/16; the thirteenth night 2010 = lunar 9/13 = 10/20; Daeboreum 2011 = lunar 1/15 = 2/17. Already staged by the story and left
   alone: Golden Week / Children's Day, Tanabata 7/7, the festival 8/14, the lanterns 8/16, Chuseok / songpyeon 9/22, the equinox
   9/23, Mrs. Oka's mochitsuki and yuzu (her ranks 9-10), New Year 1/1, Setsubun 2/3.
   [INVENTED — confirm]: the dorm has a kotatsu in a cupboard (Mitsuru's, never used in Solstice); Ken keeps his mother's
   cucumber horse pattern; Aigis lays the cotton on Fuuka's roof chrysanthemums; Shinjiro's chestnuts; Hanni's Kōshin rota; the
   red hour stops the temple bell at stroke 107 and it rings the 108th after.
   Art (none needed; every bg exists):
   // CG: eqx-custom-koshin (in, art batch 203, Nov 28) — Hanni and Solar at the lounge table at 23:59 with cards and tea, Hyein asleep, the clock behind them
   // CG: eqx-custom-mukaebi (in, art batch 234, Dec 9) — Ken crouched lighting the little hemp-stalk fire at the dorm gate, Koromaru beside him, Solar and Akihiko behind in the dark
   // CG: eqx-custom-bell (in, art batch 206, Nov 29) — Solar and Haechan (or Jungwon) under a red sky, the temple bell stopped mid-swing, the monk a coffin
   // BG: eqx-dorm-kotatsu (in, art batch 206, Nov 29) — the dorm lounge with a kotatsu set out on the rug, quilt, a bowl of mikan, night */
(function () {
  const L = id => (window.FEMC_GAME_LINKS || []).filter(l => l.id === id && l.status !== 'stub').pop();
  const add = (id, md, h) => { const l = L(id); if (!l) return; l.holidays = Object.assign(l.holidays || {}, { [md]: h }); };

  /* 5/10 · Kōshin night · Hanni */
  add('hanni', '5/10', {
    ask: 'tonight is koshin. i looked it up. we are staying UP. lounge. bring a sweater', yes: 'staying up. sweater. ok', ok: 'nobody sleeps. that is the rule', sorry: 'cant tonight. stay up for me?', no: 'ok. i will stay up for you then',
    slot: 'evening', title: 'nobody sleeps', place: 'Iwatodai Dorm · Lounge', time: 'Evening', music: 'night', bg: 'iwatodaidorm-livingroom-night-spring',
    // CG: eqx-custom-koshin (44D): Hanni and Solar at the lounge's low table at 23:59, cards and a thermos, Hyein asleep on the far couch, the wall clock stopped.
    scene: [
      { n: "Hanni had printed it out at the convenience store and taped it to the whiteboard under the midnight rota, a page of small Japanese text with a woodblock picture in the corner: three little worms with human faces climbing out of a sleeping man's mouth, single file, like they had somewhere to be." },
      { s: 'hanni', f: 'serious', t: "So. Every sixty days. You have three worms in you. When you fall asleep on this night they get out and go up to heaven and tell on you. Everything you did. And then heaven takes days off your life." },
      { s: 'solar', f: 'neutral', t: "And if you don't sleep." },
      { s: 'hanni', f: 'happy', t: "They can't get out! They're stuck! So people stayed up all night together. In villages. Eating and playing games and keeping each other awake. It was a party. A party *against worms*." },
      { n: "She'd laid it all out on the low table already: two decks of cards, a thermos, a tin of rice crackers, a pen for the score, the blanket from Solar's bed that she must have walked in and taken. Hyein was asleep on the far couch before nine. Hanni drew a small careful worm on the back of her hand in pen and said it was a warning." },
      { n: "They played until the cards went soft. At eleven fifty-nine Hanni put her hand flat on the table between them, palm down, the way she did it every night now, and the clock on the wall stopped, and the room went {!the color of a mouth!}, and the fridge in the kitchen stopped humming in the middle of a breath.", sfx: 'glitch' }, // Dec 13 2026 (Kat's answers) (American spelling)
      { cg: 'eqx-custom-koshin' },
      { n: "On the far couch Hyein didn't move. Solar watched her chest for a long second {_before it rose_}." },
      { choose: [
        { t: "What would yours tell on you for?", notes: 3, then: [
          { s: 'hanni', f: 'sad', t: "...That I liked it. Being needed every night. That I'd make a rota for the rest of my life if somebody let me." },
          { s: 'hanni', f: 'neutral', t: "That's not a sin. I checked. It's just embarrassing." }
        ] },
        { t: "(Draw a worm on her other hand, so she has a matching pair.)", notes: 2, then: [
          { n: "Hanni held both hands up in the red and looked at them, two crooked worms in two different pens, and laughed under her breath so as not to wake anyone, though in the red there was nobody in the city to wake but the house, and the house was already up." }, // Dec 13 2026 (Kat's answers) (the household is awake in the red)
          { s: 'hanni', f: 'laughing', t: "Now they're stuck in here with me. Good. Nobody's going anywhere tonight." }
        ] }
      ] },
      { cg: null },
      { n: "When the hour gave the world back, the fridge picked up its hum mid-note, as if it had only been holding it. Neither of them went to bed. That was the point." },
      { stat: { kindness: 2 } }
    ] });

  /* 6/16 · Dano · Hyein */
  add('hyein', '6/16', {
    ask: 'its dano!! fifth day of the fifth moon. i got sweet flag from the riverbank. hair washing after school, laundry room, im serious', yes: 'im coming. bring the towels', ok: 'ok!!! the water is already steeping', sorry: 'cant today, im sorry', no: 'ok... ill save you some leaves',
    slot: 'after', title: 'sweet-flag water', place: 'Iwatodai Dorm · Laundry Room', time: 'After School', music: 'tender', bg: 'iwatodaidorm-laundryroom',
    scene: [
      { n: "The laundry room smelled like a riverbank. Hyein had a plastic basin on top of the dryer, full of green-brown water with long flat leaves curled in it, and her sleeves pushed up past the elbow, and the look of someone who'd been planning this since breakfast and had not stopped once." },
      { s: 'hyein', f: 'happy', t: "Changpo. You boil it and you wash your hair in it on Dano and it keeps bad things off you all summer. Somebody's grandma did it for a whole room of us kids once and talked about it every year after, which counts." },
      { s: 'hyein', f: 'serious', t: "Sit. Lean back over the sink. I'm doing yours first because I'll mess mine up and then I'll be too sad to do yours." },
      { n: "Solar sat on the overturned basket and tipped her head back over the deep laundry sink, and Hyein poured the water over her hairline from a measuring jug, warm, smelling of green and of something sharp underneath, like a cut stem. Her fingers were careful. She worked the water through to the ends as if every strand had to be told separately.", sfx: 'drip' },
      { n: "Halfway through she started humming. A few bars, low, not quite a lullaby. Then she stopped, the way you stop when you hear yourself, and didn't start again." },
      { choose: [
        { t: "Keep humming. It's nice.", notes: 3, then: [
          { s: 'hyein', f: 'flustered', t: "I don't even know what it is. It just comes out when my hands are busy. ...Okay. Okay, I'll keep going. {.Don't look at me..}" }
        ] },
        { t: "(Close your eyes and let her finish.)", notes: 2, then: [
          { n: "She finished in silence. The dryer ticked as it cooled. Somewhere upstairs Junpei was losing at something and saying so.", sfx: 'tick' }
        ] }
      ] },
      { n: "Afterwards Hyein wrapped her head in a towel with great ceremony and turned her round by the shoulders to look at her, and then reached out and tucked one wet strand back behind Solar's ear." },
      { s: 'hyein', f: 'neutral', t: "There. Now nothing bad can get you till September. That's the rule. I don't make the rules." },
      { stat: { charm: 2 } }
    ] });

  /* 6/16 · Dano · Haechan */
  add('haechan', '6/16', {
    ask: 'dano. hyein told me how and said id do it wrong. theres sweet flag in fuuka’s planters, i asked. roof after school?', yes: 'roof. ok', ok: 'bring a towel. or dont and suffer', sorry: 'cant today', no: 'ok. the sweet flag will be sad',
    slot: 'after', title: 'sweet-flag water', place: 'Iwatodai Dorm · Roof', time: 'After School', music: 'tender', bg: 'iwatodaidorm-roof-planters',
    scene: [
      { n: "Haechan had a bucket. That was the whole setup: a red mop bucket from the cleaning cupboard, scrubbed out, full of water he'd boiled in the kitchen kettle three times and carried up four flights, with a fistful of long green leaves from the end of Fuuka's planters steeping in it, and a towel over his shoulder like a barber." },
      { s: 'haechan', f: 'smirk', t: "Hyein gave me a whole lecture. Boil it, steep it, it keeps bad things off you all summer. Then she said I'd do it wrong. So." },
      { s: 'haechan', f: 'neutral', t: "Come here. Sit. Head back. I've done this exactly zero times, it's gonna be great." },
      { n: "She sat on the edge of the planter and he knelt behind her on the warm roof tar and cupped the water up in his two hands and let it run back through her hair, slowly, the sun on the back of his neck, the city spread out flat and gold behind them. His hands were steadier than his voice had promised.", sfx: 'drip' },
      { ifRomance: 'haechan', then: [
        { n: "He took his time on purpose. When his thumb found the nape of her neck it stayed there a beat longer than any instruction Hyein could have given." } // Dec 13 2026 (review) (Hyein taught him; no auntie in his canon)
      ], else: [
        { n: "He hummed something under his breath, a melody that didn't go anywhere yet, and broke off to tell her to stop moving." }
      ] },
      { choose: [
        { t: "Which life taught you to be this gentle?", notes: 3, then: [
          { s: 'haechan', f: 'serious', t: "...Neither. Both. Don't ask me which one of me is doing this." },
          { s: 'haechan', f: 'happy', t: "Okay, it's the one that's good at it. Hold still." }
        ] },
        { t: "(Flick water back at him.)", notes: 2, then: [
          { s: 'haechan', f: 'angry', t: "Wow. Okay. I wash your hair with my own two hands in the sacred bucket and this is— okay. Okay. {^War.^}" },
          { n: "It was not a long war. The bucket lost.", sfx: 'clang' }
        ] }
      ] },
      { n: "Her hair dried in the last of the light smelling of green, and for the rest of the evening she kept catching it, turning her head, the riverbank in it." },
      { stat: { courage: 2 } }
    ] });

  /* 6/30 · Nagoshi no Harae · Yukari */
  add('yukari', '6/30', {
    ask: 'naganaki is doing the summer purification today. the big grass ring + you write on a paper doll and put it in the river. come with me after school?', yes: 'coming. meet you at the gate', ok: 'ok good. i didnt want to go alone', sorry: 'i cant today', no: 'its ok. ill do one for you',
    slot: 'after', title: 'the grass ring', place: 'Naganaki Shrine', time: 'After School', music: 'tender', bg: 'naganaki-shrine-summer',
    scene: [
      { n: "The ring stood at the top of the shrine steps, taller than Akihiko, a great circle of bound reed grass with its ends tied off in white paper, and people went through it in a figure eight, left, right, left, the way the priest's sign said, bowing first. An old woman ahead of them did it with her eyes shut and her lips moving." },
      { s: 'yukari', f: 'neutral', t: "Half the year's sins. You go through and you leave them on the other side. ...It's the end of June. Half the year. It's been a *very* long half." },
      { n: "She went first. She did the figure eight properly, frowning at the sign every turn, and came out the far side and didn't look back at the ring, carefully, like someone who'd been told not to." },
      { n: "At the table by the offering shelf a girl in a red hakama gave them each a paper doll, a little white cutout shape with arms out, and a brush. You wrote your name on it, breathed on it three times, rubbed it over wherever hurt. Then it carried the hurt for you, down the river, out to sea." },
      { s: 'yukari', f: 'sad', t: "My mom used to do these. For me, when I was small. She'd rub it on my knee where I fell and say *there, it's the doll's knee now.*" },
      { place: 'Iwatodai · The River', time: 'Dusk', bg: 'eqx-riverside-ballpark' },
      { n: "They went down to the river together with their dolls. The water under the bridge was low and brown and fast, and when Yukari let hers go it turned once, face up, and went." },
      { n: "Solar's caught on the reeds by the bank. It hung there, a white shape with its arms out, nodding in the current, {%as if it had seen something it wanted to stay for%}." },
      { choose: [
        { t: "(Reach down and push it free.)", notes: 2, then: [
          { n: "She knelt in the wet grass and freed it with two fingers. It went then, quickly, the way the other had, and Yukari let out a breath she pretended she hadn't been holding." },
          { s: 'yukari', f: 'happy', t: "Good. Good. That's... good. It's just the reeds. It's always the reeds." }
        ] },
        { t: "Leave it. Maybe it wants to stay.", notes: 3, then: [
          { s: 'yukari', f: 'serious', t: "Don't say that. Not here. {_Not this year._}" },
          { n: "She went down the bank in her school shoes and pushed it free herself, hard, and stood watching it go until it was out of sight under the bridge. Then she came back up and took Solar's arm and didn't let go of it all the way home." }
        ] }
      ] },
      { stat: { courage: 2 } }
    ] });

  /* 8/13 · the welcome fire · Ken & Koromaru */
  add('ken-koromaru', '8/13', {
    ask: 'Obon starts today. I’m lighting the welcome fire at the dorm gate tonight so they can find the way. Would you come? Koromaru will be there. (He’s sitting on my foot.)', yes: 'I’ll be there.', ok: 'Thank you. After dinner, at the gate.', sorry: 'I can’t tonight, Ken. I’m sorry.', no: 'That’s alright. I’ll make it big enough to see from anywhere.',
    slot: 'evening', title: 'the way home', place: 'Iwatodai Dorm · Front Gate', time: 'Evening', music: 'tender', bg: 'iwatodaidorm-front-night',
    // CG: eqx-custom-mukaebi (44G, in: art batch 234, Dec 9): Ken crouched over the little hemp-stalk fire in a clay dish at the dorm gate post, Koromaru leaning on him, the cucumber horse and aubergine cow on the step, Solar crouched opposite.
    scene: [
      { n: "Ken had laid it all out on a sheet of newspaper on the step: a little earthenware dish, a bundle of pale hemp stalks from the market, matches, and two vegetables with four disposable chopsticks stuck in each for legs. A cucumber and an aubergine. A horse and a cow.", sfx: 'page' },
      { s: 'ken', f: 'serious', t: "The horse is so they come home fast. The cow is so they go back slowly. My mother told me that. I was six. I thought it was the stupidest thing I'd ever heard." },
      { s: 'ken', f: 'neutral', t: "I made the legs even this year. Last year one was shorter and I worried about it for a week." },
      { n: "Koromaru sat at his elbow with his ears up and watched the matches with the deep professional interest of a dog who has been told about fire. When the stalks caught he leaned his whole weight against Ken's side, gently, and stayed there.", sfx: 'scratch' },
      { cg: 'eqx-custom-mukaebi' },
      { n: "The flame was small and very bright against the dark street. It made the gate posts gold. Down the road someone else's gate had a fire too, and further down another, a line of small lights along the river street going out toward the water like a runway." },
      { s: 'ken', f: 'sad', t: "There are more this year. Down the street. I counted. ...There's one outside the hospital. Somebody lit it for the old man in Shinjiro's ward." },
      { s: 'koromaru', f: 'neutral', t: "Arf." },
      { choose: [
        { t: "Who are you lighting it for?", notes: 3, then: [
          { s: 'ken', f: 'neutral', t: "Mom. Mostly. And everyone the tower took, and everyone this year's taken. It's not a big fire. I hope they share." },
          { n: "He said it practically, like a boy who'd thought about the problem of capacity and come up with the only answer there was." }
        ] },
        { t: "(Crouch beside him and hold your hands to the fire with his.)", notes: 2, then: [
          { n: "They held their hands to it, the three of them, if Koromaru's nose counted, and nobody said anything, and the stalks burned down to a red line and a thread of smoke that went straight up into the still air and didn't bend toward anything at all." }
        ] }
      ] },
      { n: "When it was out Ken set the cucumber horse on the step, facing the street, and put the cow beside it facing the door. He looked at them for a while. Then he turned the horse very slightly, so it was pointing exactly at the road.", sfx: 'set-down' },
      { cg: null },
      { stat: { kindness: 2 } }
    ] });

  /* 8/13 · the welcome fire · Akihiko */
  add('akihiko', '8/13', {
    ask: 'Ken’s doing the welcome fire at the gate tonight. I said I’d buy the hemp stalks. I bought too many. Come help me use them up?', yes: 'I’ll be there.', ok: 'Good. After dinner.', sorry: 'I can’t tonight.', no: 'Alright. I’ll light one for you.',
    slot: 'evening', title: 'too many stalks', place: 'Iwatodai Dorm · Front Gate', time: 'Evening', music: 'tender', bg: 'iwatodaidorm-front-night',
    scene: [
      { n: "Ken's fire was already out by the time Akihiko came down with his bundle, a careful little dish of ash on the step with a cucumber horse beside it. Akihiko looked at it for a long moment. Then he crouched at the other gate post and started a second one, with the stalks he'd overbought, with his big hands slow and precise about it, the way he wrapped his knuckles before a fight." },
      { s: 'akihiko', f: 'neutral', t: "Miki would've laughed at me. I never did any of this. The woman who ran the home did ours. She'd make the three of us stand there till the whole thing burned down." },
      { n: "The match went out the first time. He struck another without a word and cupped it, and this time the stalks took.", sfx: 'scratch' },
      { s: 'akihiko', f: 'serious', t: "I keep thinking, it's a fire to find the way home by. And all year I've been the one who can't find it. {_Which home. Which way._}" },
      { choose: [
        { t: "She'll find it. You're standing right next to it.", notes: 3, then: [
          { n: "He didn't answer. He put another stalk on, and another, until the little fire was bigger than Ken's had been, absurdly big, a bonfire for a gate post, and he crouched there in the heat of it with his forearms on his knees and his face lit gold and wet and didn't wipe it." }
        ] },
        { t: "(Sit on the step beside him and say nothing.)", notes: 2, then: [
          { n: "She sat. After a while his shoulder came to rest against hers, and stayed, a warm solid weight, the kind you remember without being able to say where from." } // Dec 13 2026 (Kat's answers) (no memory from one path only)
        ] }
      ] },
      { s: 'akihiko', f: 'happy', t: "...Still too many stalks. We'll do the send-off with the rest." },
      { stat: { courage: 2 } }
    ] });

  /* 9/9 · Chrysanthemum Day · Aigis */
  add('aigis', '9/9', {
    ask: 'Today is the ninth day of the ninth month. I have read that cotton laid on chrysanthemums tonight gathers the dew, and the dew wiped on the face grants long life. Fuuka’s roof planters have chrysanthemums. Will you help me lay the cotton?', yes: 'Yes. I’ll come up.', ok: 'Thank you. I have prepared nine pieces.', sorry: 'I can’t tonight, Aigis.', no: 'Understood. I will lay yours for you.',
    slot: 'evening', title: 'nine pieces of cotton', place: 'Iwatodai Dorm · Roof', time: 'Evening', music: 'tender', bg: 'iwatodaidorm-roof-evening',
    scene: [
      { n: "Aigis had nine squares of cotton wool on a saucer, pulled from a pharmacy roll and shaped by hand into small round caps, each exactly the size of a chrysanthemum head. She had measured. Fuuka's planters along the railing were full of them, yellow and white and one rust-colored, nodding in the evening wind off the bay." }, // Dec 13 2026 (Kat's answers) (American spelling)
      { s: 'aigis', f: 'neutral', t: "In the Heian court, ladies laid silk floss over the flowers at dusk, and at dawn wiped their faces with the dew it caught, to keep them from growing old. Silk was unavailable. I hope the chrysanthemums will accept cotton." },
      { n: "She set the caps on one by one with the very tips of her fingers, adjusting each so it sat level, and Solar did the ones at the far end, and they worked down the row toward each other in the dusk." },
      { s: 'solar', f: 'neutral', t: "Nine. Who are they for?" },
      { s: 'aigis', f: 'serious', t: "One for you. One for each person in this dorm I have the authority to want to keep. I am over the count. {_I did not stop._}" },
      { s: 'aigis', f: 'sad', t: "None for me. I do not age. It seemed wasteful." },
      { choose: [
        { t: "(Take a tenth piece from the roll and set it on the rust-colored flower.) That one's yours.", notes: 3, then: [ // Dec 13 2026 (Kat's answers) (American spelling)
          { n: "Aigis looked at the small white cap for a long time. The wind lifted the edge of it. She reached out and pressed it down so it wouldn't blow away." },
          { s: 'aigis', f: 'happy', t: "...Then I will be here at dawn to collect it. That is a long-life appointment. I will keep it." }
        ] },
        { t: "You don't age. But you can still be kept.", notes: 2, then: [
          { s: 'aigis', f: 'surprised', t: "{.Kept..}" },
          { s: 'aigis', f: 'neutral', t: "I will think about that word. It sounds different in this world than the others. I will think about why." }
        ] }
      ] },
      { n: "In the morning there were nine damp caps on the step outside Solar's door, folded in a handkerchief, and a note in Aigis's square printing: FOR YOUR FACE. THE DEW WAS VERY GOOD.", sfx: 'page' },
      { stat: { kindness: 2 } }
    ] });

  /* 10/20 · the thirteenth night · Shinjiro */
  add('shinjiro', '10/20', {
    ask: 'Thirteenth night. You looked at the big moon last month, so you gotta look at this one too or it’s bad luck. Roof. I roasted chestnuts. Don’t make it weird.', yes: 'coming up', ok: 'Bring a blanket. It’s cold.', sorry: 'cant tonight, sorry', no: 'Fine. More chestnuts for me.',
    slot: 'evening', title: 'the other half of the moon', place: 'Iwatodai Dorm · Roof', time: 'Evening', music: 'tender', bg: 'iwatodaidorm-roof-night',
    scene: [
      { n: "He'd brought a folding chair for her and none for himself, and a paper bag of chestnuts still hot from the pan, split along their bellies so the yellow showed, and a tray with three green beans on it in a row, which he did not explain.", sfx: 'bag' },
      { s: 'shinjiro', f: 'neutral', t: "Beans and chestnuts. That's what you put out for the thirteenth. Moon of beans, moon of chestnuts. Old people call it that. The lady at the market called it that, like I was stupid for not knowing." },
      { s: 'shinjiro', f: 'serious', t: "You see the full one in September, you see this one too. Otherwise you only looked at half a moon. Katami-tsuki. It's bad luck. Means something's left unfinished." },
      { n: "The moon over the bay was a little short of full, lopsided on its left side, and very bright. He sat on the roof's edge with his bad leg straight out and his coat pulled round him and peeled a chestnut for her and handed it over without looking, the way he handed things over in the kitchen." },
      { choose: [
        { t: "You came all the way up here so I wouldn't leave anything unfinished.", notes: 3, then: [
          { s: 'shinjiro', f: 'flustered', t: "...I came up here 'cause the chestnuts were done." },
          { n: "He peeled another. The shell came off in one piece, which was hard to do, and he looked at it in his palm a second as if it had told him something.", sfx: 'crack' },
          { s: 'shinjiro', f: 'neutral', t: "Finish your stuff, Sol. That's all. {_Don't leave half a moon lying around._}" }
        ] },
        { t: "(Lean your head against his shoulder and watch the moon.)", notes: 2, then: [
          { n: "He went still. Then he let out a breath through his nose, the one that meant he'd given up arguing with something, and let her stay there, and they watched the moon until the chestnuts went cold." }
        ] }
      ] },
      { stat: { kindness: 2 } }
    ] });

  /* 10/20 · the thirteenth night · Yunjin */
  add('yunjin', '10/20', {
    ask: 'thirteenth night moon. you have to finish it or its a one sided moon. river? i have tea', yes: 'river. yes', ok: 'ill be on the bank. bring a coat', sorry: 'cant tonight', no: 'ok. ill look at it for you then. both halves',
    slot: 'evening', title: 'both halves', place: 'Iwatodai · The River', time: 'Evening', music: 'tender', bg: 'iwatodai-riverside-night',
    scene: [
      { n: "Yunjin was sitting on the concrete steps down to the water with a thermos between her boots and two cups already poured, the steam going sideways in the wind. The moon sat over the far bank, a little flat on one side, and its reflection lay in pieces on the river, shaking." },
      { s: 'yunjin', f: 'neutral', t: "Fuuka told me. If you only look at one of them it's unlucky. It's a half-finished thing." },
      { s: 'yunjin', f: 'serious', t: "I don't like half-finished things anymore. I used to. Songs I never ended. I'd leave the last verse open in case." },
      { n: "Her voice had the gravel in it it got at night, low and rough as the river stones. She handed Solar a cup and watched the water rather than the sky, the moon broken up and put back together over and over by the current." },
      { choose: [
        { t: "In case of what?", notes: 3, then: [
          { s: 'yunjin', f: 'sad', t: "In case I needed somewhere to go back to. A door left open. ...{_This year I'm finishing everything._} Every song. Every cup of tea." },
          { n: "She drank hers to the bottom, on purpose, and turned the cup over on the step.", sfx: 'set-down' }
        ] },
        { t: "(Sing the last line of something with her.)", notes: 2, then: [
          { n: "Yunjin sang a line, very low, and stopped where the song usually stopped, and Solar sang the next one, badly, the one that finished it. Yunjin turned and looked at her, and something in her face came undone and was put back together, like the moon on the water." },
          { s: 'yunjin', f: 'happy', t: "There. Done. Both halves." }
        ] }
      ] },
      { stat: { charm: 2 } }
    ] });

  /* 11/9 · Boar Day · Junpei */
  add('junpei', '11/9', {
    ask: 'SOL. boar day. you know what that means. KOTATSU SEASON. mitsuru said the dorm has one in a cupboard and nobody has ever used it which is a CRIME. lounge tonight', yes: 'im there', ok: 'yesss bring mikan', sorry: 'cant tonight dude', no: 'ok but the kotatsu waits for no one',
    slot: 'evening', title: 'kotatsu season', place: 'Iwatodai Dorm · Lounge', time: 'Evening', music: 'joy', bg: 'eqx-dorm-kotatsu',
    // BG: eqx-dorm-kotatsu (in, art batch 206, Nov 29) (44T): the lounge with the kotatsu out on the rug, quilt, a bowl of mikan, night (stand-in iwatodaidorm-livingroom-night-autumn).
    scene: [
      { n: "It had taken Junpei and two chairs and a broom handle to get the kotatsu down from the top of the storeroom cupboard, and it had come with a quilt in a dry-cleaning bag from some year nobody could name, and a note in Mitsuru's handwriting taped to the leg that said FOR EMERGENCIES ONLY.", sfx: 'thud' },
      { s: 'junpei', f: 'happy', t: "{^This is an emergency.^} It's November. That's the emergency." },
      { s: 'junpei', f: 'neutral', t: "And you gotta put it out on the boar day. First boar day of the tenth month, old calendar. Boars are the fire guy's animal or something, so if you start the heat today the house won't burn down all winter. I looked it up. I looked something up, Sol. Write that down." },
      { n: "The heater underneath glowed orange through the slats and the lounge filled up with a dry, dusty, delicious warmth, and a bowl of mikan appeared on top without anyone admitting to it. People came and went. Feet found feet under the quilt and apologized and stayed." }, // Dec 13 2026 (Kat's answers) (American spelling)
      { n: "At some point the room got quieter. There were chairs at the Oka house tonight that nobody was sitting in, and everybody in the lounge knew which ones, and nobody said. Junpei peeled a mikan in one long spiral and put the whole spiral on the table in front of the empty side, like a place setting." },
      { choose: [
        { t: "You set a place.", notes: 3, then: [
          { s: 'junpei', f: 'sad', t: "...Habit. Somebody's gotta keep their side warm. Like it'll make 'em come home faster." },
          { s: 'junpei', f: 'happy', t: "Probably won't work. But it looks nice." }
        ] },
        { t: "(Push your cold feet against his under the quilt.)", notes: 2, then: [
          { s: 'junpei', f: 'surprised', t: "{^AH.^} *Ice.* Your feet are *ice*, what is *wrong* with you, this is a fire safety device—" },
          { n: "He didn't move his feet away. Neither did she." }
        ] }
      ] },
      { n: "By eleven half the dorm was asleep under it in a ring, heads out, like a clock face. Junpei stayed awake to unplug it at a quarter to twelve, because of the fire, and because of the hour.", sfx: 'click' },
      { stat: { charm: 2 } }
    ] });

  /* 12/31 · New Year's Eve · Haechan */
  add('haechan', '12/31', {
    ask: 'toshikoshi soba at 11. long noodles = long life, you cut your bad luck off with the noodle. then the temple bells from the roof. last night of the year. with me?', yes: 'with you', ok: 'good. ill boil the water', sorry: 'cant tonight', no: 'ok. ill eat yours. for your long life',
    slot: 'evening', title: 'one hundred and eight', place: 'Iwatodai Dorm · Roof', time: 'Late Night', music: 'night', bg: 'iwatodaidorm-roof-night',
    // CG: eqx-custom-bell (in, art batch 206, Nov 29) (44AQ): Haechan and Solar on the dorm roof in the red with two bowls of soba, the city below gone still, the temple roof far off.
    scene: [
      { n: "He'd made the soba himself in the dorm kitchen, badly, two bowls of buckwheat noodles in broth with a slice of fishcake each and too much spring onion, and carried them up the four flights with a towel over each so they'd stay warm. They hadn't. They ate them anyway, on the roof, with their knees touching, while the city across the bay waited for the year to end." },
      { s: 'haechan', f: 'neutral', t: "You bite through. You don't slurp it all in one, you bite it off. That's the year. Cut. Done. Gone." },
      { n: "From the temple behind the station the bell began. Low, enormous, a sound you felt in your sternum before you heard it, and then the long hum after it, going out over the roofs. One hundred and eight times, one for every desire that keeps a person tied to the world.", sfx: 'bell' },
      { s: 'haechan', f: 'serious', t: "Hundred and eight. Feels low, honestly. I've got like three hundred. Half of them are you." },
      { n: "They counted under their breath. At a hundred and seven, the bell swung back, and the clock stopped, and the sky turned the color it turned, and the hum of that stroke hung in the red with no end to it, {_a note held by nobody_}.", sfx: 'glitch' }, // Dec 13 2026 (Kat's answers) (American spelling)
      { cg: 'eqx-custom-bell' },
      { n: "{!The city was coffins.!} Somewhere a monk stood in the temple yard with the rope in his hands, a coffin with the rope in its hands. The last stroke didn't come." },
      { choose: [
        { t: "(Hold his hand until it does.)", notes: 3, then: [
          { n: "His fingers closed round hers hard, the way they had at the bottom of the well, and they sat on the roof in the red with a year that wouldn't finish, and waited for it." },
          { s: 'haechan', f: 'neutral', t: "...It's okay. {.It owes us one..} It'll come." }
        ] },
        { t: "The hundred and eighth is you. I'm keeping it.", notes: 3, then: [
          { s: 'haechan', f: 'flustered', t: "That's— you can't just say stuff like that in the middle of a supernatural event, Sol." },
          { ifRomance: 'haechan', then: [
            { n: "He kissed her anyway. It was very cold and tasted of spring onion and was the best thing either of them had done all year." }
          ], else: [
            { n: "He bumped his shoulder into hers, hard, and left it there." }
          ] }
        ] }
      ] },
      { cg: null },
      { n: "When the hour let the world go the bell rang. The hundred and eighth, more than an hour late, and the monk below didn't know it, and nobody in the city did, and it was the best sound she'd ever heard.", sfx: 'bell' }, // Dec 13 2026 (review) (by December the red hour runs past eighty minutes)
      { stat: { courage: 2 } }
    ] });

  /* 12/31 · New Year's Eve · Jungwon */
  add('jungwon', '12/31', {
    ask: 'The temple behind the station rings the bell tonight. Visitors can strike one stroke each if they queue early. I’ve queued. There’s a place for you.', yes: 'Keep my place. I’m coming.', ok: 'Kept. Wear a scarf.', sorry: 'I can’t tonight, Jungwon.', no: 'Understood. I’ll ring yours too.',
    slot: 'evening', title: 'one stroke each', place: 'Iwatodai · The Temple', time: 'Late Night', music: 'night', bg: 'eqx-temple-cemetery-winter',
    scene: [
      { n: "He'd been in the queue since nine. He had a numbered ticket, two cups of amazake from the stall by the gate, and the posture of a student council president who had personally reviewed the bell's schedule and found it adequate." },
      { s: 'jungwon', f: 'neutral', t: "A hundred and eight. One for each of the worldly desires. You strike once and one of yours goes out with the sound. At least, that's the theory." },
      { s: 'jungwon', f: 'serious', t: "In one life I'd be at a dinner I didn't choose tonight. In the other, somewhere I'd have to keep one eye on the door. I've never stood in a line for anything I just wanted." },
      { n: "The queue moved up through the graves in the cold, past lanterns and frozen chrysanthemums in jars, toward the bell house and the great dark bell and the log hung on ropes to swing at it. Every stroke rolled out over them so low it made the paper lanterns tremble.", sfx: 'bell' },
      { n: "Their turn came at a hundred and five. A monk put the rope in their hands, both their hands on the same rope, and stepped back." },
      { choose: [
        { t: "What are you letting go of?", notes: 3, then: [
          { s: 'jungwon', f: 'sad', t: "Being sure. ...No. I want to keep that. Being *careful*. {.I'm letting go of careful..}" },
          { n: "They pulled. The log swung. The bell went off like the sky opening, and the sound of it went through her ribs and out over the cemetery and the station and the sea.", sfx: 'bell' }
        ] },
        { t: "(Pull without a word, and watch his face when it rings.)", notes: 2, then: [
          { n: "The bell went off like the sky opening. His face, under it, was the face of someone very young hearing something very large for the first time, and he didn't hide it, and that was the thing she kept.", sfx: 'bell' }
        ] }
      ] },
      { n: "They walked back down through the graves at a quarter to twelve, his watch running, both of them counting the last strokes under their breath, and got to the gate as the clock stopped and {!the sky went red!} and the last of the hundred and eight hung in the air unfinished. He held the gate for her anyway.", sfx: 'creak' },
      { stat: { knowledge: 2 } }
    ] });

  /* 1/7 · Nanakusa · Minji */
  add('minji', '1/7', {
    ask: 'nanakusa gayu!! seven herbs porridge on the 7th. i got the herb set from the supermarket and theres a CHANT. dorm kitchen this afternoon? im filming (for me only)', yes: 'coming. dont film my face', ok: 'no promises', sorry: 'cant today', no: 'ok ill film the herbs for you',
    slot: 'after', title: 'before the birds cross', place: 'Iwatodai Dorm · Kitchen', time: 'Daytime', music: 'tender', bg: 'iwatodaidorm-kitchen',
    scene: [
      { n: "The herb set from the supermarket came in a plastic tray with seven little compartments and a card naming each one, seri, nazuna, gogyō, hakobera, hotokenoza, suzuna, suzushiro, and Minji had laid them out on the chopping board in order and filmed each one separately, close up, like evidence." },
      { s: 'minji', f: 'happy', t: "Okay. You chop them and you tap the knife on the board in rhythm and you sing *before the birds from the continent cross to Japan.* Seven herbs. Seven taps. It keeps sickness away all year." },
      { s: 'minji', f: 'neutral', t: "I don't know why it's birds. Nobody knows why it's birds. That's the best part." },
      { n: "So they tapped. Minji's camera sat propped against the rice cooker with its red light on, and Solar held the knife and Minji held the rhythm with a spoon on a pot lid, and they sang the chant wrong in two different ways and kept going. Out on the dining room table nobody was sitting. The house had been very quiet since Christmas.", sfx: 'chop' },
      { s: 'minji', f: 'sad', t: "The camera keeps drifting. Have you noticed? I point it at something and when I look back it's pointing a little to the left. {%At the door.%}" },
      { choose: [
        { t: "(Turn the camera to face the two of you.)", notes: 3, then: [
          { n: "Minji looked at the little screen, the two of them crowded into it with green on their fingers and porridge steam behind them, and her mouth went soft." },
          { s: 'minji', f: 'happy', t: "...Yeah. That's the shot. Keep it there. Keep it on us." }
        ] },
        { t: "Then let it look. We'll look at the porridge.", notes: 2, then: [
          { s: 'minji', f: 'neutral', t: "Okay. Okay, porridge. Porridge is a strong subject." }
        ] }
      ] },
      { n: "It was bland and green and very hot, and they ate it standing at the counter, and Minji made everyone who came through the kitchen that afternoon eat one spoonful for the year, and stood over each of them until they did." },
      { stat: { proficiency: 2 } }
    ] });

  /* 2/8 · First Horse Day · Jaehyun */
  add('jaehyun', '2/8', {
    ask: 'Hatsuuma today. The little Inari shrine behind Naganaki has its day. You leave inarizushi for the foxes. I made some. Steps after school?', yes: 'I’ll meet you on the steps.', ok: 'Good. I made too many, as usual.', sorry: 'I can’t today.', no: 'Okay. I’ll leave one for you.',
    slot: 'after', title: 'for the foxes', place: 'Naganaki Shrine', time: 'After School', music: 'tender', bg: 'naganaki-shrine-winter',
    scene: [
      { n: "The Inari shrine was the size of a bookcase, tucked behind the main hall at Naganaki under a row of small red torii so close together you had to stoop, with two stone foxes either side of it wearing red bibs gone pink with weather. Jaehyun had a lunchbox of inarizushi, the rice packed into fried tofu pockets, glossy and sweet, and he set four on a paper plate on the step with great care.", sfx: 'set-down' },
      { s: 'jaehyun', f: 'neutral', t: "Foxes are Inari's messengers. They like fried tofu. So you feed the messengers and they put in a good word for you. It's lobbying, really." },
      { n: "They sat on the cold step of the main hall to eat the rest. It was nearly dark early, the way February was, the sky over the torii a clean hard blue going to gray. A real fox came out of the shrubbery behind the little shrine, thin and red and silent, and looked at them." }, // Dec 13 2026 (Kat's answers) (American spelling)
      { n: "It didn't take the food. It sat down beside the plate with its tail round its feet and looked at the four pieces, one at a time, {%as if counting%}, and then it looked at Solar." },
      { choose: [
        { t: "(Hold very still and let it look.)", notes: 3, then: [
          { n: "It looked for a long time. Then it picked up one piece, only one, very delicately, and went back into the shrubbery with it, and the branches closed behind its tail like a curtain." },
          { s: 'jaehyun', f: 'surprised', t: "{....It left three..}" },
          { s: 'jaehyun', f: 'serious', t: "I'm going to choose to think that means it's coming back for them. With friends. Healthy, well-fed, fox friends." }
        ] },
        { t: "It's waiting for someone.", notes: 2, then: [
          { s: 'jaehyun', f: 'neutral', t: "Then we'll wait with it a minute. I'm good at waiting on steps. Ask anyone." },
          { n: "They waited. The fox waited. Then it took one piece and went, quick and neat and untroubled, and the cold settled back over the shrine like snow." }
        ] }
      ] },
      { stat: { courage: 2 } }
    ] });

  /* 2/17 · Daeboreum · Jihoon */
  add('jihoon', '2/17', {
    ask: 'daeboreum. first full moon of the lunar year (tomorrow technically but the nut thing is today). i have walnuts. also do NOT answer if anyone calls your name today. guesthouse roof after school', yes: 'i wont answer anyone. except you', ok: 'dont answer me either. thats how they get you', sorry: 'cant today', no: 'ok. crack one for me',
    slot: 'after', title: 'don’t answer', place: 'Kirijo Guesthouse · Roof', time: 'After School', music: 'tender', bg: 'eqx-guesthouse-roof-winter',
    scene: [
      { n: "He had a paper bag of walnuts and peanuts and chestnuts in their shells and a pair of nutcrackers he'd clearly stolen from the guesthouse kitchen, and he was sitting on an upturned crate on the roof in his good coat, cracking walnuts with his back teeth anyway, because that was the custom and he'd decided to do it properly.", sfx: 'crack' },
      { s: 'jihoon', f: 'neutral', t: "Bureom. You crack them with your teeth on Daeboreum morning and your teeth stay strong all year and you don't get boils. It was morning somewhere. It counts." },
      { s: 'jihoon', f: 'serious', t: "The other one's the heat thing. You call somebody's name, and if they answer, you say *buy my heat*, and you've sold them your summer. They get all your sunstroke. So today, nobody answers their name. Rule." },
      { n: "He cracked a walnut and handed her the clean half and kept the bitter shell bit for himself. The roof was cold. Below them the city was ordinary, people going home, a bus, the bay going pewter. Tomorrow was a full moon and neither of them said so." },
      { n: "From the stairwell door behind them somebody said *Solar.* Clearly. Kindly. {%In her mother's voice.%}" },
      { n: "Jihoon's hand closed on her wrist before she'd even turned her head. Not hard. Just there." },
      { choose: [
        { t: "(Don't answer. Crack the next nut.)", notes: 3, then: [
          { n: "She cracked it. It took two tries. The stairwell said nothing else. Jihoon didn't let go of her wrist until the shell was all the way off, and then he took the nut out of her hand and ate it himself, as if that settled something.", sfx: 'crack' },
          { s: 'jihoon', f: 'neutral', t: "Good. Good girl. ...Don't tell anyone I said that. Rule." }
        ] },
        { t: "(Turn around and look at the door.)", notes: 2, then: [
          { n: "The door was shut. The little window in it was dark. There was nobody on the stairs, and the bolt was on the inside, and {!it was drawn!}." },
          { s: 'jihoon', f: 'serious', t: "Don't. Look at me. {~Look at me, Sol.~} You didn't answer. That's all that matters. You didn't answer." }
        ] }
      ] },
      { n: "They stayed until the moon came up, one night short of full, huge and orange over the water. He made her crack nine nuts, one for every month left, which was more months than there were. She didn't point that out. Neither did he." },
      { stat: { courage: 2 } }
    ] });
})();
