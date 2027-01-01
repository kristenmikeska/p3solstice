/* Persona 3: Equinox · Between the beats 4: Act II's thin weeks (6/14-6/20, 6/28-7/4, 7/19-7/25). Format: assets/femc/game/scene.js;
   events: core.js dueEvent. Loads after story-act2.js (and the other story-between files). Eight dated events; nothing here is an
   operation, a door scene, an ask (no tallies) or a link rank. They sit between story-act2.js's beats and set up its next one.
   Events:
     eqx-bt4-window    6/14 late     Iwatodai Dorm · Second Floor   (the first rainy-season night; the reason for Hanni's 6/15 window rule)
     eqx-bt4-steps     6/20 after    Iwatodai Station · Steps       (the day after eqx-bridge; Haechan)
     eqx-bt4-board     6/28 evening  Iwatodai Dorm · Lounge         (Mitsuru's board after eqx-stage: who held on, who didn't)
     eqx-bt4-coat      7/2 evening   Iwatodai Dorm · Front Steps    (Mark asleep in his coat; Haechan)
     eqx-bt4-overpass  7/3 late      Iwatodai Station · Overpass    (Aigis; sets up Danielle's 7/6 arrival, found by Aigis at 12:04)
     eqx-bt4-nothing   7/21 after    Iwatodai Dorm · Roof           (Junpei's "do nothing" day from texts.js eq-0721-dorm)
     eqx-bt4-message   7/24 evening  Port Island Station · Concourse (the Syracuse people record messages home)
     eqx-bt4-lit       7/25 late     Gekkoukan High · Gate          (the night before eqx-third-hill; Jungwon, Jihoon)
   Flags set (all cosmetic, listed in flags.js `cosmetic` under "Between the beats 4"; nothing reads them):
     eqx-bt-b4-window-latch | eqx-bt-b4-window-ken (6/14) · eqx-bt-b4-steps-umbrella | eqx-bt-b4-steps-sat (6/20) ·
     eqx-bt-b4-board-middle | eqx-bt-b4-board-off | eqx-bt-b4-board-line (6/28) · eqx-bt-b4-coat-blanket, eqx-bt-b4-coat-kiss (7/2) ·
     eqx-bt-b4-rail-touched (7/3) · eqx-bt-b4-roof-waved | eqx-bt-b4-roof-turned (7/21) · eqx-bt-b4-message-said |
     eqx-bt-b4-message-quiet (7/24) · eqx-bt-b4-lit-told | eqx-bt-b4-lit-kept (7/25).
   Reads: the romance route or the act's kiss flags (`dating()` as story-act3.js) for haechan / jungwon / jihoon (small lines only), ifFlag eqx-bridge-name, eqx-mark-fifth, eqx-jihoon-roof.
   Red-hour numbers kept to story-act2.js's: 61:41 (6/18), 61:58 (6/19), 68:00 (6/26), 62:31 (6/29), 63:21 (7/25).
   Weather the scenes describe (for calendar.js, lead to add): 6/14 rain, 6/20 rain, 6/28 rain, 7/2 rain, 7/3 cloudy, 7/21 clear,
   7/24 clear, 7/25 clear.
   Invented here [INVENTED — confirm]: Ken's window on the first rainy night (asleep at the latch; the rain standing still outside in
   the red; two long pale marks on the outside sill; two taps on the glass once it shut), Shinjiro on the stairs in the red;
   a dry patch the size of a case on the rained-on station steps; Haechan's two people he walked past (a man under the fish market
   overpass in Incheon, a girl with a cello case in Syracuse); Mitsuru's HELD ON / DIDN'T columns under ARRIVALS; Mark's coat
   dripping on the lounge floor for two days ("it rained in the snow"); the coffins under the overpass all turned up toward one
   empty seat on the rail, the rail warm; Mrs. Oka waving up at the dorm roof from the corner at the bottom of its street before anyone looked; Minji's video
   letters home with a hum under them and two knocks at the end; a white-lit second-floor window at Gekkoukan in the red with
   Hanlim's five-minute chime. No new speakers; Nozomi stays narration only.
   Art: the station steps in the rain and both CGs are in (art batch 205, Nov 29); Ken's room in the red hour
   (eqx-dorm-ken-room-redhour, was the stand-in iwatodaidorm-hallway) in art batch 224 (Dec 4). */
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

  { id: 'eqx-bt4-window', date: '6/14', slot: 'late', consumes: true, title: 'out of the rain', place: 'Iwatodai Dorm · Second Floor', time: 'Late Night',
    cast: { solar: 'Solar', shinjiro: 'Shinjiro', ken: 'Ken', hanni: 'Hanni' },
    scene: [
    { bg: 'iwatodaidorm-stairs-night', music: 'rain' },
    { n: "The rain had started before dawn and hadn't stopped since, and by Monday night the whole dorm smelled of it, of wet shoes lined up in the entry and towels over every radiator and the particular sour sweetness of a building that had been shut up against the weather all day and then filled, after school, with the whole house and a dog. Last Wednesday's downpour at the boarding house had only been the rainy season knocking, Fuuka said; this was the thing itself, come in on the day the forecast said it would, to the hour, which nothing else in this town did. Haechan said it hadn't come in, it had moved in, and then he'd gone round the lounge closing the windows one by one, carefully, as if he'd been told to, which he hadn't." }, // Dec 13 2026 (Kat's answers) (head count loosened)
    { n: "Solar couldn't sleep. She'd stopped expecting to on the nights the rain was loud. She lay on her back and listened to it on the roof, on the gutters, on the bins at the bottom of the fire stairs, a hundred small drums going at a hundred different speeds, and at a quarter to twelve she gave up and went out into the hall in her socks to get water she didn't want.", sfx: 'steps-carpet' },
    { n: "Shinjiro was on the stairs." },
    { n: "He was sitting halfway down the flight between the second floor and the first, in the dark, in a t-shirt, with his back against the wall and his bad hand on his knee, opening and closing it. He didn't look up. He'd heard her door; of course he had. He'd been sitting on those stairs at a quarter to twelve every night since he'd come home, Akihiko had told her once, quietly, at the sink. Not sleeping. Not doing anything. Just awake, on the stairs, through the red, like a man waiting for a bus he didn't want to get on." },
    { s: 'shinjiro', f: 'neutral', t: "...Go back to bed." },
    { s: 'solar', f: 'neutral', t: "I'm getting water." },
    { s: 'shinjiro', f: 'neutral', t: "Kitchen's that way. You're standing still." },
    { n: "She sat down two steps above him instead. He let her. He looked at the wall, and she looked at the back of his head, the hair that had grown out over the collar in the hospital and that he hadn't let anyone cut, and the rain went on, and neither of them said anything for long enough that it stopped being awkward and became the other thing, the thing you could only have with somebody who'd sat up with you before." },
    { n: "At twelve the rain stopped." },
    { n: "Not tailed off. Stopped. Every drum on the roof at once, as if the whole sky had been switched off at the wall, and in the silence the red came down through the stairwell window and lay across the steps like something spilled, and the light bulb over the landing went dead, and the pipes went quiet, and Shinjiro's hand on his knee closed and didn't open.", sfx: 'switch' },
    { n: "Then, upstairs, Koromaru whined." },
    { n: "Not a bark. Koromaru didn't bark in the red; he'd learned that in April with the rest of them. A low thin sound, through a closed door, pitched so high it was nearly a whistle, the sound a dog makes when it wants to be let in somewhere and knows it isn't allowed. It went on, and on, and didn't stop for breath." },
    { s: 'shinjiro', f: 'serious', t: "...That's {!Ken's door!}." },
    { place: 'Iwatodai Dorm · Ken\'s Room', time: 'The Dark Hour', bg: 'eqx-dorm-ken-room-redhour', music: 'eerie' },
    // BG: eqx-dorm-ken-room-redhour (in, art batch 224, Dec 4) — a small, tidy boy's dorm room at midnight lit red through a half-open window, a desk with a Featherman figure and folded homework, a narrow bed with the covers thrown back, rain hanging motionless in the air outside the glass like beads on threads.
    { dark: true },
    { n: "Koromaru was outside it, in the hall, on his belly, with his nose to the gap under the door and his whole body trembling. He'd left the front door. He never left the front door; he'd lain across the bottom of it every night since April, and before that, the whole of last year, across Ken's feet. And Ken's door was closed against him, which Ken had never once done, and the dog was on the wrong side of it, and when Shinjiro put his hand on the handle Koromaru stood up and pressed himself against the backs of Shinjiro's legs so hard he nearly knocked him over." },
    { n: "Shinjiro opened the door. Nobody had knocked. It wasn't that kind of door.", sfx: 'door-open' },
    { n: "Ken was at the window." },
    { n: "He was standing on his bed in his pajamas with his back to them, small and very straight, the way he stood at school assemblies, and his right hand was on the latch of the window, and the window was open. Not wide. A hand's width. The gap you'd leave for a cat. And through it, outside, the rain hadn't stopped at all. It was still there. It was hanging in the air, every drop of it, thousands and thousands of them strung motionless in the red between the window and the street, like beads on threads nobody could see, and none of them were falling." },
    { n: "The room smelled of rice. Warm rice, freshly turned out of the pot. It came in through the gap on air that wasn't moving." },
    { s: 'ken', f: 'neutral', t: "{.She's getting wet.}." },
    { n: "He said it to the window. In his polite voice, his report voice, the one he used for adults. His eyes were open. He wasn't looking at anything." },
    { s: 'ken', f: 'neutral', t: "She asked if she could wait inside till it stops. She's not going to come in. She just wants to stand in the window. She said she'd stand very still. She said it's {_only for a minute_}." },
    { n: "Solar's whole body went cold from the scalp down, the way it had gone cold in April at the dorm's front door with Hyein's hand on the latch and Hanni's arm round her waist, hauling. She looked past Ken. Past the gap. At the sill outside the glass, slick and dark with rain from before the red." },
    { n: "There was nothing on it. Nobody at the window. Nobody in the street below, two floors down, where the coffins stood upright in the dead puddles by the bins. Only the hanging rain, and the smell of rice, and on the outside sill, very close to the gap, two pale marks in the wet. Long. Side by side. The marks two fingertips would leave if somebody very tall had been resting them there, patiently, waiting to be asked in, and had only just taken them away." },
    { s: 'shinjiro', f: 'serious', t: "Ken." },
    { n: "He went across the room in two strides. He didn't shout. He put his left arm round Ken's middle from behind and lifted him off the bed the way you'd lift a sack of rice, and Ken's hand came off the latch, and the window stayed where it was, a hand's width open, and Shinjiro looked at it over Ken's head, and at the two marks on the sill, and his bad hand came up toward the latch and couldn't close on it." },
    { n: "He tried again. His fingers wouldn't go. Solar watched him try a third time, his jaw set, the hand shaking, and fail, and she saw on his face that he'd have stood there all night trying before he asked." },
    { choose: [
      { t: "(Shut it yourself. Lock it.)", flag: 'eqx-bt-b4-window-latch', then: [
        { n: "She climbed onto the bed past them and shut the window. It slid easily, too easily, as if it had been greased. She pushed the latch down and felt it catch, and held it down with both thumbs anyway, and the smell of rice was cut off so cleanly it was as if a door had shut on a kitchen.", sfx: 'latch' },
        { n: "Something tapped on the glass." },
        { n: "Twice. Light. Very polite. Right in front of her face, from outside, from nothing, from the hanging rain. *Tap, tap.* The way you'd tap on a window to let someone know you were going now, and not to worry, and that you'd be back.", sfx: 'glass' },
        { n: "She didn't move her thumbs. She didn't breathe. Behind her she heard Shinjiro breathing for both of them, slow and heavy, through his nose." }
      ] },
      { t: "(Take Ken. Let Shinjiro do the window, however long it takes.)", flag: 'eqx-bt-b4-window-ken', then: [
        { n: "She took Ken from him. He was heavier than he looked and limp, warm, smelling of shampoo, his chin on her shoulder, and she held him the way she'd have held a much smaller child, one hand on the back of his head, and turned him so he was facing the wall and not the window." },
        { n: "Behind her Shinjiro swore once, very quietly, and then she heard him get his left hand to the latch, the wrong hand, the long way round, and the window slid shut, too easily, as if it had been greased, and the latch went down." },
        { n: "Something tapped on the glass. Twice. Light. Polite. *Tap, tap.* From outside. From nothing.", sfx: 'glass' },
        { s: 'shinjiro', f: 'neutral', t: "...Yeah. Go on, then. We heard you." },
        { n: "He said it to the window, flat, the way you'd talk to a dog you didn't like at somebody else's gate. Nothing tapped again." }
      ] }
    ] },
    { n: "Ken woke just after one, when the lights came back. He woke all at once, the way children do, and looked round at the three of them and at the dog, who had climbed onto the bed and lain down across his legs and wouldn't be moved, and he went red to the ears, because he was in sixth grade and there were people in his room.", sfx: 'switch' }, // Dec 12 2026 (review) (the red ran about 61 minutes in June)
    { s: 'ken', f: 'surprised', t: "...Is something wrong? Did I do something?" },
    { s: 'solar', f: 'neutral', t: "You were sleepwalking. That's all." },
    { s: 'ken', f: 'neutral', t: "Oh. I'm sorry. I don't do that. I've never done that." },
    { n: "He thought about it. He was always honest when he thought about things; it was one of the reasons it was so hard to lie to him." },
    { s: 'ken', f: 'neutral', t: "I was dreaming somebody was at the gate. In the rain. A lady. She didn't have an umbrella and she was getting wet, and she was so nice about it. She kept saying it didn't matter. That's why I felt bad." },
    { s: 'shinjiro', f: 'neutral', t: "What lady." },
    { s: 'ken', f: 'neutral', t: "I don't know. It was a dream. I couldn't see her face. She had gloves on." },
    { n: "Nobody said anything. Outside, the rain had come back the moment the lights did, ordinary rain, falling, loud on the roof, running down the glass in sheets, and when Solar looked at the sill it was clean. Washed. There had never been anything on it at all." },
    { place: 'Iwatodai Dorm · Second Floor', time: 'Late Night', bg: 'iwatodaidorm-hallway', music: 'night', soft: true },
    { n: "Hanni came up the stairs at half past one in her pajamas with a marker in her hand and her hair in a clip, because Koromaru's whine had come through the floor into her dreams, she said, and she'd lain there for a full minute deciding whether it was real. She looked at Ken's door, and at Shinjiro sitting on the floor in the hall outside it with his back against the frame and no intention of moving, and at Solar's face.", sfx: 'steps-wood' },
    { s: 'hanni', f: 'serious', t: "...Tell me." },
    { n: "Solar told her. The latch, the gap, the rain standing still, the two marks, the tapping. Hanni listened without interrupting, which was how Solar knew how frightened she was; Hanni always interrupted. When it was over she uncapped the marker and looked for somewhere to write and didn't find it and wrote on the back of her own hand instead, in block capitals.", sfx: 'scratch' },
    { s: 'hanni', f: 'neutral', t: "Windows. Windows too. Not just doors. Nobody opens anything in the red. Not a window, not a vent, not a— I'm putting it on the board. I'm putting it on the group chat. I'm putting it on everybody's forehead." },
    { s: 'hanni', f: 'sad', t: "...We said doors. We only ever said doors. {!It heard us!} say doors." },
    { n: "She sat down on the floor next to Shinjiro, which nobody did, and he looked at her sideways and didn't tell her to go away, which nobody had ever seen him not do. Solar sat down on his other side. The three of them sat in a row in the hall outside a sixth grader's door with the rain loud on the roof and the dog's tags clinking, now and then, through the wood, as he shifted on Ken's legs and didn't get off.", sfx: 'clink' },
    { s: 'shinjiro', f: 'neutral', t: "Don't tell Aki. Not tonight. He'll want to time it." },
    { n: "Solar didn't tell Akihiko. She didn't have to. He came down at six for his run and found the three of them asleep against the wall, sitting up, Hanni's head on Shinjiro's shoulder and Shinjiro's head against the doorframe and Solar's in her own arms on her knees, and the word WINDOWS on the back of Hanni's hand in smudged black capitals, and he stood in the hall in his running shoes and looked at them for a long time, and then went and made coffee for four, which he'd never done in his life, and didn't run." }
  ] },

  { id: 'eqx-bt4-steps', date: '6/20', slot: 'after', consumes: true, title: 'where she stood', place: 'Iwatodai Station · Steps', time: 'Daytime',
    cast: { solar: 'Solar', haechan: 'Haechan' },
    scene: [
    { bg: 'eqx-station-steps-rain', music: 'rain' },
    // BG: eqx-station-steps-rain (in, art batch 205, Nov 29) — the wide concrete steps down from a small Japanese commuter station on a gray rainy Sunday afternoon, a metal overhang at the top, puddles on every step, umbrellas going by, one dry pale rectangle partway down where the rain doesn't land.
    { n: "Sunday. The seventh day of the rain. It had gone on so long now that nobody mentioned it anymore, the way nobody mentions the sound of a fridge, and the whole town had settled into it: the umbrellas in the stands outside every shop, the plastic sleeves at the konbini door for wet ones, the wet-dog smell in the monorail, the salarymen on the station steps going up and down under black umbrellas in a slow gray tide, all of them looking at their feet." },
    { n: "Solar had come out without deciding to. She'd put on her shoes after lunch and taken the clear umbrella from the stand by the dorm door and walked, and her feet had brought her here, the way they used to bring her past this exact spot last year on the way to somewhere else, and she was standing at the top of Iwatodai Station's steps under the metal overhang with the rain drumming on it, and she was looking at a step about a third of the way down." }, // Dec 12 2026 (review) (the Solstice year was last year)
    { n: "She'd walked past a woman on that step. Twice. A long blue coat. A black case at her feet. A face like somebody holding their breath underwater, waiting to be allowed up. Solar had walked past her on a Tuesday and on a Thursday, in a coat of her own, with her earphones in, thinking about something she couldn't even remember now, and hadn't stopped, because nobody stopped, because she was just a woman on some steps." },
    { n: "Last night, on the bridge, the woman had been at the rail, and then she hadn't." },
    { ifFlag: 'eqx-bridge-name', then: [
      { n: "She had stopped playing when Solar said her name. On a note, halfway up. As if it had been a long time since anyone had." }
    ] },
    { n: "And the step a third of the way down was dry." },
    { n: "Not dry the way the steps under the overhang were dry, gray and dusty and ordinary. Dry in the middle of the rain. A pale rectangle in the dark wet concrete, about as long as an arm, about as wide as a hand is long, with sharp edges, the rain bouncing off every step around it and running down past it in little rivers on both sides and not one drop landing on it. The shape of something that had been set down there and stood there for a long time and only just been picked up." },
    { n: "People went round it. That was the thing that made her skin crawl. Not one of them looked at it. A man in a gray suit stepped neatly over it without breaking stride. A girl in a school uniform swung her bag round it the way you'd swing round a puddle, and walked on, frowning slightly, and didn't look back.", sfx: 'bag' },
    { s: 'haechan', f: 'neutral', t: "...That's a face." },
    { n: "She hadn't heard him come up. He was beside her under the overhang with a konbini bag in one hand, an umbrella in the other, shaking it out, his hair wet at the front where the umbrella hadn't reached. He'd been to the konbini by the station, the one where the clerk knew his order. He didn't say he'd come looking for her. He didn't say he hadn't." },
    { s: 'solar', f: 'neutral', t: "What face." },
    { s: 'haechan', f: 'neutral', t: "The one where you're about to go and stand in the rain for a reason and not tell anyone what the reason is. You did it in the snow once. On a porch. I had to bring you a coat." },
    { n: "He followed her look down the steps. She saw him see it. The dry place. She saw his face stop, the half-second of a person checking whether his eyes were working, and then not say anything about it at all, which she loved him for, sort of, in a way she didn't let all the way up." },
    { s: 'haechan', f: 'neutral', t: "...Is that her? From the bridge?" },
    { n: "She looked at him." },
    { s: 'haechan', f: 'neutral', t: "Aki-hyung came in at one with his hand stuck shut and you didn't say a word all breakfast. I can add. I'm an audio guy. All we do is listen to the bit between the bits." },
    { n: "She told him. Not all of it. Not the name; she found she couldn't, that it stuck behind her teeth like something she'd promised somebody, and he didn't ask for it. She told him about the steps last year, and the Tuesday, and the Thursday, and the coat, and the case, and the walking past. It came out flat. It came out like a list. That was how she said things she was ashamed of; she'd noticed that about herself a long time ago and never fixed it." }, // Dec 12 2026 (review) (the Solstice year was last year)
    { s: 'solar', f: 'sad', t: "I walked past her {_twice_}. Right there. I didn't even slow down." },
    { n: "Haechan was quiet for a while. He didn't tell her it wasn't her fault. He didn't tell her everyone walked past. He looked down at the dry place in the rain with his hands in his pockets, and she watched him go somewhere, and knew where, because she'd been to both of them." },
    { s: 'haechan', f: 'neutral', t: "In Incheon there was a man under the overpass by the fish market. Every morning. On a flattened box. He had a radio with no back on it and it played the same station all day. I walked past him for a year, going to the boats. I never once looked at his face. I don't know if he's still there. I don't know if he was ever not there." },
    { s: 'haechan', f: 'neutral', t: "And on Marshall Street there was a girl with a cello case. December. Outside the bookstore, in gloves with the fingers cut off. She played the same piece every day and it was really good and I had my headphones in, every single time, because I was busy, because I was going to the studio to make something that was *also* really good, and I never put a dollar in." },
    { n: "He shrugged, a small hard movement of the shoulders under his wet jacket, the shrug he did when he'd said more than he meant to." },
    { s: 'haechan', f: 'neutral', t: "So. Two of me. Two people. That's the count. I don't think about them, and then I think about them on days like this." },
    { s: 'solar', f: 'neutral', t: "That doesn't make it better." },
    { s: 'haechan', f: 'neutral', t: "No. I'm not trying to make it better. I'm just standing next to you while it's bad. Different thing." },
    dating('haechan', [
      { n: "He moved, very slightly, so that his shoulder was against hers. Not his hand. His hands stayed in his pockets, both of them, the way they'd stayed there all spring, as if he were holding on to something in there instead of her. Just his shoulder, wet through his jacket and warm under it, against hers, and the weight of him leaning, a little, so she had to lean back or fall over, and she leaned back." }
    ]),
    { choose: [
      { t: "(Go down. Leave your umbrella open over the dry place.)", flag: 'eqx-bt-b4-steps-umbrella', then: [
        { n: "She went down the steps in the rain without opening the umbrella, and was soaked by the third step, and crouched beside the dry rectangle and opened the clear umbrella over it and set it down, handle tucked under, so that it sat on the step like a little tent over nothing, over a patch of concrete that the rain wasn't touching anyway.", sfx: 'steps-concrete' },
        { n: "She didn't know why. It was the most useless thing she'd ever done. It felt like putting a dollar in." },
        { n: "When she came back up Haechan held his own umbrella out over her without a word, and got rained on himself, and didn't mention it the whole walk home." }
      ] },
      { t: "(Go down and sit in it. Where she stood.)", flag: 'eqx-bt-b4-steps-sat', then: [
        // CG: eqx-dry-place — (97H, Dec 28) sitting in the dry place (that choice)
        { cg: 'eqx-dry-place' },
        { n: "She went down and sat on the step in the dry place. People went round her. Of course they did. She sat in the pale rectangle with the rain falling on every side of her like a curtain and not on her, and the concrete under her was warm." },
        { n: "Warm the way a chair is warm when somebody's just got up from it. Warm right through her jeans. It stayed warm for as long as she sat there, which was a long time, until Haechan came down and sat on the wet step next to her, in the rain, in his good jeans, and said *ow, cold*, and didn't get up either." },
        { n: "She thought, if this is where she stood, she stood here so long the step remembers. She thought, nobody held her. She thought, I could have." }
      ] },
      { t: "(Don't go down. Look at it until you can stop.)", then: [
        { n: "She stayed under the overhang and looked at it until it stopped being a shape and became a step again, and the rain went on, and Haechan stood beside her the whole time and didn't once check his phone, which for him was very nearly a declaration." }
      ] }
    ] },
    { n: "They walked back to the dorm the long way, by the river, because she didn't want to cross anything. At the corner, at the top of the hill, Haechan looked back once, the way he looked back at a studio door to make sure he'd turned the lights off." },
    { s: 'haechan', f: 'serious', t: "...{.Sol.}." },
    { n: "She looked back too. From the top of the hill you could just see the station steps, small, gray, streaming, the umbrellas going up and down them." },
    { cg: null },
    { n: "The dry place was wet now. Dark and wet like every other step, the rain landing on it, running off it, ordinary." },
    { ifFlag: 'eqx-bt-b4-steps-umbrella', then: [
      { n: "Her umbrella was gone. Nobody would have taken a cheap clear umbrella off a station step in the rain, in that town, where people handed in lost gloves. Somebody had. Or something had folded it up and carried it away with it, carefully, the way you'd take an umbrella somebody had lent you, meaning to give it back." }
    ] },
    { s: 'haechan', f: 'neutral', t: "...Okay. I'm going to say this once and then I'm going to buy you a hot drink and we're never going to talk about it. Whoever she is. Don't go out there by yourself. Not in the red. Not in the day. Take Aki. Take me. Take Junpei, he'll scream and it'll scare it off." },
    { s: 'solar', f: 'neutral', t: "You're asking me to stay home." },
    { s: 'haechan', f: 'neutral', t: "No. I'm asking you to take somebody. You can go anywhere you want. I just want to be the one who knows where." },
    { n: "He bought her a can of hot milk tea from the machine on the corner, and held it out, and she took it, and it burned her hands, and she held it anyway all the way home, and didn't drink it, and he didn't ask why.", sfx: 'can' }
  ] },

  { id: 'eqx-bt4-board', date: '6/28', slot: 'evening', consumes: true, title: 'held on', place: 'Iwatodai Dorm · Lounge', time: 'Evening',
    cast: { solar: 'Solar', mitsuru: 'Mitsuru', akihiko: 'Akihiko', fuuka: 'Fuuka', hanni: 'Hanni', yunjin: 'Yunjin', haechan: 'Haechan', junpei: 'Junpei' },
    scene: [
    { bg: 'iwatodaidorm-livingroom-night-rain', music: 'mystery' },
    { n: "Mitsuru's whiteboard had lived on the kitchen refrigerator since April, and it had been, for most of that time, a joke the house was fond of. VISITORS down the left side in her square hand, with Junpei's additions in the margins. ARRIVALS down the right, with a date beside every name, as if they were flights. Hanni's rota had a corner of it for a week until it outgrew the board and moved to the corkboard by the door. Somebody, probably Haechan, had drawn a very small frog at the bottom and nobody had wiped it off." },
    { n: "On Monday night, after dinner, with the rain going on outside the windows and the lounge full of the smell of Shinjiro's curry and wet umbrellas, Mitsuru lifted the whiteboard off the refrigerator, carried it into the lounge, propped it against the television, and wiped the frog off.", sfx: 'set-down' },
    { n: "That was how they knew it was serious. She didn't call a meeting. She just stood at the board with the eraser in her hand until the room went quiet around her, and then she uncapped a red marker, and under ARRIVALS, under the four new names Fuuka had added on Sunday morning in her round neat hand, *Chaewon, Sakura, Kazuha, Eunchae, 6/26*, she drew a line straight down the middle of the column, top to bottom, and wrote two words, one on each side." },
    { n: "*HELD ON.* *DIDN'T.*" },
    { s: 'mitsuru', f: 'serious', t: "Everyone who came through on the sixth of April has told me the same thing. Every one of you. Separately. I asked each of you in May, and I wrote down what you said, and it's the same sentence in nine different ways." },
    { s: 'mitsuru', f: 'neutral', t: "Your hand was on her. At the end, wherever you were. Her wrist, her coat, her sleeve. You didn't let go, and the next thing you knew you were here. Elizabeth says that's the whole of it. The grip came through, and it brought you with it." },
    { n: "She wrote initials on the left side of the line, small and fast, one under another. Solar watched her own life go down the board in someone else's handwriting. *H. J. J. M. J. C. H. H. Y.*", sfx: 'scratch' },
    { s: 'mitsuru', f: 'serious', t: "On Saturday four people came through who were never there. Yunjin. You've told me. Not in any of your lives did any of them have hold of her." },
    { s: 'yunjin', f: 'neutral', t: "...Chaewon had a hand counter. Kazuha was at the barre. Sakura had a headset on. Eunchae had a campus map. Nobody had anything but what was in their hands." },
    { n: "Yunjin said it from the arm of the couch, very flat, with her knees pulled up, the way she'd said things in the Lee house when she was being careful not to be heard from the stairs. She'd walked the four of them home from their first day at Gekkoukan, pins and borrowed summer shirts and all, and spent the rest of the afternoon at the boarding house with them, and walked back up after dinner on her own, in the rain, and come straight to the lounge, and nobody had asked her to." },
    { s: 'yunjin', f: 'neutral', t: "They were all holding something. It just wasn't her." },
    { n: "Mitsuru wrote the four names on the right side of the line. Then she stood back from the board and looked at it, the two columns, one long and one short, and nobody in the lounge said anything." },
    { s: 'akihiko', f: 'neutral', t: "It ran sixty-eight flat on Saturday. The full moon. Six minutes longer than the night before." },
    { s: 'akihiko', f: 'neutral', t: "And every night this week it's been longer than the same night last week. Not much. Seconds. But never once shorter." },
    { n: "He was standing by the window with his back to the rain and his right hand in his jacket pocket, and Solar saw it move, inside the pocket, the way you'd check you still had your keys. The inside of the jacket. The strip of tape he'd stuck there on the bridge, with a word on it nobody had seen. He didn't take it out. He didn't seem to know he'd checked it." },
    { s: 'fuuka', f: 'neutral', t: "...When they came through. I heard it. I didn't say, on Saturday, because I didn't know what it was and everyone was so happy." },
    { n: "Fuuka was on the floor by the coffee table with her knees together and her hands in her lap, the way she sat when she had to say something she'd rehearsed. She looked at the board and not at anyone." },
    { s: 'fuuka', f: 'neutral', t: "When you came through in April, all of you, it sounded like— like a lot of people falling. All at once. Into water. I could hear each one of you go in. And then you were here." },
    { s: 'fuuka', f: 'neutral', t: "On Saturday it didn't sound like falling. It sounded like a line going tight. Like when you're fishing, and it's been slack for hours, and then it isn't. There's a sound. It goes {_*thrum*_}. Right through your hands. And then something comes up out of the water that didn't jump in." },
    { s: 'junpei', f: 'surprised', t: "...Okay, I hate that. I really, really hate that. That's the worst thing anyone's said in this room and Shinji-senpai said the curry was *ready* an hour before it was ready." },
    { n: "Nobody laughed. Junpei hadn't meant them to. He had his betting book open on his knee, the one with the roll call in the back, and the pencil in his hand, and he'd written something at the top of a fresh page and was looking at it, and Solar, from where she sat, could read it upside down. *WHO'S NEXT.* He saw her see it. He went red, and closed the book, and put the pencil behind his ear.", sfx: 'book-close' },
    { s: 'junpei', f: 'sad', t: "...It's not a bet. I wasn't gonna make it a bet. I just wanted to write it down somewhere so it wasn't only in my head." },
    { s: 'mitsuru', f: 'neutral', t: "I know, Junpei." },
    { s: 'mitsuru', f: 'serious', t: "A door left open lets in the people who were already leaning on it. That's the left side. That's April. This—" },
    { n: "She tapped the right side of the line with the cap of the marker. Four names.", sfx: 'tap' },
    { s: 'mitsuru', f: 'serious', t: "This isn't a door left open. Something is {!pulling the line in!}. I don't know what. I don't know from which end." },
    { n: "The rain filled the room. Haechan, on the stairs, where he'd been sitting the whole time with his elbows on his knees and his hands hanging between them, looked at Solar across the lounge, and she looked back, and neither of them looked away for long enough that Hanni, between them on the couch, noticed and looked at the floor." },
    { s: 'hanni', f: 'neutral', t: "...So who's on the right side next? That's what everybody's thinking. I'm just the one saying it. Who do we know who wasn't holding on?" },
    { n: "Solar knew. That was the thing. She could have stood up and written names on the right side of that line herself, a dozen of them, people from three lives who'd been in the next room, or on the street outside, or across a party, or at a piano, when she went. People who'd have no idea why. She didn't stand up. She sat on the couch with her hands between her knees and felt every one of those names go past in her like stations seen from a train." },
    { n: "Mitsuru turned from the board, and looked at her, and Solar saw her decide to ask." },
    { s: 'mitsuru', f: 'neutral', t: "And you. Where do I put you? You didn't hold on to anyone. You were the one being held." },
    { choose: [
      { t: "Put me on the line. In the middle.", flag: 'eqx-bt-b4-board-middle', then: [
        { n: "Mitsuru looked at her for a long moment. Then she wrote a small *S* on the red line itself, right on it, halfway down, so that the line went through the middle of the letter like a thread through a bead." },
        { s: 'mitsuru', f: 'neutral', t: "...That's either very wise or very bad for you. I'll decide which later." },
        { n: "Haechan, on the stairs, made a small sound that wasn't a laugh, and when Solar looked at him he was looking at the S on the line, and his face had gone very still." }
      ] },
      { t: "Leave me off it.", flag: 'eqx-bt-b4-board-off', then: [
        { s: 'mitsuru', f: 'neutral', t: "That's not how a list works." },
        { s: 'solar', f: 'neutral', t: "It's how this one works." },
        { n: "Mitsuru held her look. Then she capped the marker, and didn't write anything, and Solar saw her decide not to argue, which was rarer than rain stopping, and file it, and keep it." }
      ] },
      { t: "(Get up. Take the marker. Go over the line again, harder.)", flag: 'eqx-bt-b4-board-line', then: [
        { n: "She got up and took the marker out of Mitsuru's hand, and Mitsuru let her, and she went over the red line from top to bottom, slowly, pressing, until the marker squeaked and the line was thick and dark and nobody could have rubbed it out with an eraser if they'd tried. She didn't write her name anywhere.", sfx: 'scratch' },
        { n: "When she gave the marker back her hand was shaking. Mitsuru took it, and then took Solar's wrist with her other hand, briefly, very lightly, just above the bone, and let go." }
      ] }
    ] },
    { n: "They went to bed one at a time, the way people leave a hospital waiting room. Yunjin stayed on the arm of the couch longest, and then said she was going down to sleep on the girls' floor tonight, because Chaewon couldn't sleep until she'd counted to five, and Haechan said he'd walk her, and she said *no*, and then *yes*, and went." },
    { n: "Monday's box on the rota put Solar in the lounge for the red, with Fuuka, who'd fallen asleep on the couch at half past eleven with her headset round her neck. The lounge was dark and red, every lamp dead, the rain stopped dead outside the windows and hanging in the air in its strings, and the whiteboard stood propped against the television with the two columns and the red line, and on the right side, under the four girls' names, there was a question mark." },
    { n: "Mitsuru's hand. Small, square, careful. Followed by a long empty space, as if she'd left room." },
    { n: "The marker was lying on the ledge of the board with its cap off. In the red the ink on the board looked black. Solar put the cap back on, and stood there, and for a second, less, under the tick of the stopped clock and the silence of the rain that wasn't falling, she'd have sworn she heard it: a long way off, toward the water, {|}a line going tight.", sfx: 'click' }
  ] },

  { id: 'eqx-bt4-coat', date: '7/2', slot: 'evening', consumes: true, title: 'the coat on the couch', place: 'Iwatodai Dorm · Front Steps', time: 'Evening',
    cast: { solar: 'Solar', haechan: 'Haechan', mark: 'Mark' },
    scene: [
    { bg: 'iwatodaidorm-livingroom-night-rain', music: 'night' },
    { n: "Mark had been in Iwatodai for two days and every time anybody saw him he had the coat on." }, // Dec 13 2026 (Kat's answers) (he took it off for the radiator)
    { n: "Jungwon had walked him up to the guesthouse in it on Wednesday night with a key card, and on Thursday he'd sat through his first day at Gekkoukan in it, the Kirijo pin on the coat's lapel instead of a summer shirt's collar, and walked round the town in it after school with Hanni at twenty-seven degrees, and then come back up the hill and slept in it on Haechan's floor, curled on his side on a borrowed futon with the collar turned up, because, he said, the guesthouse was very nice and very quiet and he could hear his own ears in it. On Friday evening he came up the hill again. He'd eaten Shinjiro's dinner in the coat. Then he'd sat down on the lounge couch to wait for the rain to ease off, in the coat, and fallen asleep sitting up." },
    { n: "He was still there at nine. Slumped sideways against the arm of the couch, his mouth a little open, one hand flat against the left side of his chest, the inside pocket, even asleep. The wool was dark with wet. It had been dark with wet on Wednesday night in the station, with snow on the shoulders, and the snow had melted, and the wet hadn't dried. It didn't drip, exactly. It seeped. Hanni had put a folded towel on the floor under the hem, and then a second one over the first, and both of them were soaked through." },
    { s: 'haechan', f: 'neutral', t: "...Every towel in the house. I've counted. We're on our last two. Junpei's using a t-shirt." },
    { n: "He said it from the doorway, low, so as not to wake him. Then he jerked his head at the front door, and Solar went.", sfx: 'door-open' },
    { place: 'Iwatodai Dorm · Front Steps', time: 'Evening', bg: 'iwatodaidorm-front-night', music: 'night' },
    { n: "The rain was coming down in long straight lines past the porch light, steady, the kind of summer rain that sounds like applause from a long way off. The front steps were dry under the overhang for exactly the width of two people sitting close, and they sat close. Haechan had brought two cans from the machine without asking her what she wanted. Barley tea. Hers was the cold one.", sfx: 'can' },
    { s: 'haechan', f: 'neutral', t: "I asked him if he wanted a t-shirt. On Wednesday. He said he's fine. I asked him again last night. He said he's fine. He's not fine, Sol. He's wet. It's been two days and he's wet." },
    { s: 'haechan', f: 'neutral', t: "I put my hand on his back this morning, like, *good morning, man*, and it was cold. Not cold like wet. Cold like the stuff on the inside of a freezer. Like it's still snowing on him and the rest of us can't see it." },
    { s: 'solar', f: 'neutral', t: "Did you tell him?" },
    { s: 'haechan', f: 'neutral', t: "That his coat's haunted? No. I told him he snores in E flat." },
    { n: "He drank. He looked at the rain. Solar watched him decide whether to say the next thing, the little muscle in his jaw going, the way it went at the mixing desk in Syracuse when a take was nearly right and he didn't want to jinx it by saying so." },
    { s: 'haechan', f: 'neutral', t: "...We haven't talked about it. Any of it. Not one word. A night and a day on my floor, and we talked about guitar strings, and whether the konbini here is better than the one on Marshall, and his mom's dumplings. That's it. That's the whole conversation." },
    { s: 'haechan', f: 'neutral', t: "You know the whole thing. Over there. You know all of it." },
    { s: 'solar', f: 'neutral', t: "I know the whole thing." },
    { s: 'haechan', f: 'neutral', t: "Over there it's a whole thing. It was a whole thing before you, and then it was a bigger one. Here he's on my floor with his hand on his chest snoring in a key, and I put a blanket on him at three in the morning, and I didn't even think about it until I'd done it." },
    { n: "He turned the can round in his hands. The porch light caught the rain on his eyelashes where it had blown in." },
    { s: 'haechan', f: 'neutral', t: "And I'm glad he's here. That's the bit I can't get past. I'm so glad. I walked into the station and saw him at that piano and something in me went *oh, thank god*, before anything else got a vote." },
    { s: 'solar', f: 'neutral', t: "Why is that the bit you can't get past?" },
    { n: "He didn't answer for long enough that she thought he wasn't going to." },
    { s: 'haechan', f: 'serious', t: "Because nobody had his hand. I had yours. At the end. I know what I was holding. I know why I'm here. I came the way you'd come down a rope you were already holding, and it hurt, and it made sense." },
    { s: 'haechan', f: 'serious', t: "He was outside. On the street. In the snow. He wasn't holding anything. And he came anyway. Something played him four notes and he walked after them like a kid after an ice cream truck." },
    { s: 'haechan', f: 'serious', t: "So if he can come like that, anyone can. Anyone you've ever stood near. Your dad. Your other dad. Your— anyone. And I'm sitting here glad about it. I'm glad about the thing I'm scared of. I don't know what to do with that." },
    { n: "Solar didn't either. She sat with it, the cold can between her palms, the rain coming down past the light, and thought about Mitsuru's red line, and the question mark, and the long space under it, and Hanni writing an *M* in the guesthouse column on Wednesday night and standing in the dark hall looking at it." },
    { ifFlag: 'eqx-mark-fifth', then: [
      { s: 'haechan', f: 'neutral', t: "...And you played him the fifth note. In the red. I watched you do it. He's played those four for a year in my head, in that station, and you just reached past him and finished it." },
      { s: 'haechan', f: 'neutral', t: "That's not a complaint. I'm just saying I saw it. I see things. It's a curse." }
    ] },
    { n: "Inside, through the door, Mark said something in his sleep. Not words. A sound. Like someone answering a question from very far off, *yeah*, *yeah, okay*, polite, sleepy, agreeing to something." },
    { n: "They looked at each other and went in.", sfx: 'door-close' },
    { place: 'Iwatodai Dorm · Lounge', time: 'Evening', bg: 'iwatodaidorm-livingroom-night-rain', music: 'eerie', soft: true },
    { n: "He was still asleep. He'd slid further down the couch. His lips were moving. *Yeah. Okay. Sure. If you want. Sure.* Over and over, very softly, the way you'd agree with somebody on the phone who was talking too long, just to be nice. His hand was flat on his chest over the pocket and the knuckles had gone white." },
    { n: "And the coat was wetter. Solar would swear to it later. Water ran off the hem in a thin line now, onto the soaked towels and past them, across the floorboards in a slow dark finger toward the front door, the way water runs downhill, except that the lounge floor was flat, Junpei had tested it with a marble in April.", sfx: 'drip' },
    { n: "Haechan crouched by the couch and said his name. Not loud. *Mark. Mark. Hey. Minhyung.*" },
    { n: "Mark opened his eyes. He looked at Haechan, an inch away, crouched in front of him, and something went across his face very fast and was gone before Solar could read it, and then he was just Mark, sleepy, embarrassed, sitting up and rubbing the back of his neck." },
    { s: 'mark', f: 'neutral', t: "...Oh, man. Sorry. Did I fall asleep? I fell asleep. Sorry. What time is it?" },
    { s: 'haechan', f: 'neutral', t: "Nine. You were talking." },
    { s: 'mark', f: 'surprised', t: "Was I? What'd I say?" },
    { s: 'haechan', f: 'neutral', t: "*Yes.* A lot. To somebody. You were very agreeable. Who were you saying yes to?" },
    { n: "Mark thought about it. He actually tried, Solar could see; she watched him go back into the dream for it and come out empty-handed." },
    { s: 'mark', f: 'neutral', t: "...I don't know. Somebody nice. Somebody was asking me if I'd like to stay. For— I don't know. Something. It was snowing. {|}I said sure." },
    { s: 'mark', f: 'neutral', t: "I always say sure. You know me. It's like a reflex. Somebody asks nicely, I'm like, sure. It's a whole problem." },
    // CG: eqx-coat-front-steps — (97I, Dec 28) he laughs alone
    { ifFlag: 'dead.mark', then: [], else: [{ cg: 'eqx-coat-front-steps' }] },
    { n: "He laughed. Nobody else did. He looked down at the floor, at the towels and the line of water going across the boards toward the door, and stopped laughing, and his hand went to the pocket again and pressed." },
    { s: 'mark', f: 'sad', t: "...Sorry about the floor. It just won't dry. I've tried. I put it on the radiator at the guesthouse the first night. I woke up and {_the radiator was wet_}." }, // Dec 12 2026 (review) (last night he slept on Haechan's floor)
    { cg: null },
    { choose: [
      { t: "(Get the blanket off the back of the chair and put it round him, over the coat.)", flag: 'eqx-bt-b4-coat-blanket', then: [
        { n: "She got the blanket off the back of Akihiko's chair, the gray one, and put it round his shoulders, over the coat. He looked up at her. It was the look of somebody who'd been cold for so long they'd stopped noticing, and then noticed.", sfx: 'cloth' },
        { s: 'mark', f: 'neutral', t: "...Thanks, Sol." },
        { n: "The blanket was damp by the time he walked back down the hill to the guesthouse at ten, with Haechan beside him under one umbrella. Damp all the way through. He gave it back to her at the door, folded, apologizing, and it was cold in her hands, freezer-cold, and it smelled very faintly, under the wool, of snow." }
      ] },
      { t: "You could take it off, you know. Just for tonight.", then: [
        { n: "His hand pressed harder on the pocket. He smiled at her, the easy Mark smile, the one he did at parties, and it didn't go anywhere near his eyes." },
        { s: 'mark', f: 'neutral', t: "Yeah. I know. I will. Tomorrow, probably. I'm kind of attached to it. It's a good coat." },
        { n: "He didn't take it off. Haechan walked him back down the hill at ten under one umbrella, and Solar stood at the window and watched them go, two shapes under one black circle in the rain, close, not touching, and the bigger shape's coat dark and darker under the streetlamps." }
      ] }
    ] },
    { n: "Haechan came back at half past ten soaked to the knees. He stood in the entry dripping and looked at the line of water across the lounge floor, which had dried everywhere else and was still wet in a stripe from the couch to the front door, dark, exact, as if somebody had drawn it with a brush.", sfx: 'drip' },
    { s: 'haechan', f: 'neutral', t: "...She asked him. {|}Twice. The lady by the river. Supper. He told me on the hill. He said she asked so nicely he doesn't remember what he said back." },
    { s: 'haechan', f: 'neutral', t: "I'm going to walk him home every night. I didn't ask him. I just told him. He said sure." },
    dating('haechan', [
      { n: "He was still standing in the entry, dripping. She went to him with the last dry towel and put it over his head, both hands, and rubbed, the way you'd dry a dog, and he let her, his face hidden in it, and when she stopped he didn't take it off.", sfx: 'cloth' },
      { s: 'haechan', f: 'flustered', t: "...Don't. If you look at me right now I'm going to say something.", cutin: 'flustered' }, // Dec 12 2026 (Kat): cut-in
      { choose: [
        { t: "(Look at him anyway. Lift the towel.)", flag: 'eqx-bt-b4-coat-kiss', then: [
          { n: "She lifted the towel. He didn't say anything. He kissed her instead, in the entry, against the shoe cabinet, soaking wet, with both his hands still jammed in his pockets as if that were the rule and he was keeping it the only way he could, leaning down into her instead, and she tasted rain and barley tea and something that might have been the end of being scared, for about a minute, until Junpei's door opened upstairs and they broke apart so fast she hit her head on the coat hooks.", sfx: 'thud' },
          { s: 'haechan', f: 'smirk', t: "...Smooth. Very smooth. That's going in the book." }
        ] },
        { t: "(Leave the towel where it is.)", then: [
          { n: "She left it. She put her forehead against the towel, against his, through it, and stood there in the entry with him, and the rain went on outside, and after a while he laughed, muffled, under the cloth, and said *okay*, and *okay*, and didn't say the thing." }
        ] }
      ] }
    ]),
    { n: "In the morning the stripe on the lounge floor was gone. Junpei rolled his marble across the boards before breakfast, from the couch toward the door, to see. It went straight to the door and stopped against the sill, and wouldn't roll back.", sfx: 'rattle' }
  ] },

  { id: 'eqx-bt4-overpass', date: '7/3', slot: 'late', consumes: true, title: 'the best seat', place: 'Iwatodai Station · Overpass', time: 'The Dark Hour',
    cast: { solar: 'Solar', aigis: 'Aigis', fuuka: 'Fuuka' },
    scene: [
    { bg: 'iwatodaidorm-roof-night', music: 'night' },
    { n: "Saturday's box on Hanni's rota said *A + S* in blue marker, and under it, smaller, in Hanni's hand, *(windows!!)*, which was on every box now, in case anybody had forgotten." },
    { n: "The rain had stopped that afternoon for the first time in a week, not for good, just resting, and the sky over Iwatodai was low and thick and the color of a bruise going yellow, and the air on the roof was so heavy with water that it felt like breathing through a wet cloth. Aigis stood at the parapet facing the island, as she did every night on the roof, perfectly still, her hands at her sides. Solar sat on an upturned crate and watched her not move." },
    { s: 'aigis', f: 'neutral', t: "Six hundred and four." },
    { s: 'solar', f: 'neutral', t: "Six hundred and four what?" },
    { s: 'aigis', f: 'neutral', t: "Lit windows I can see from here. It was six hundred and eleven last Saturday at this time. Seven fewer people awake. Or seven people who have learned to turn their lights off earlier. I count them every night. Hyein-san asked me to count something that wasn't Shadows. She said it would be good for me." },
    { s: 'aigis', f: 'neutral', t: "...I don't know if it's good for me. I like it. Those may be different things." },
    { n: "At twelve the town went out like a match pinched between two fingers. Six hundred and four windows at once. The red came down over everything, and the bruise-colored sky went black and the moon came up into it late and lopsided, a day off its last quarter, red at the edge like a cut that wouldn't close.", sfx: 'switch' },
    { s: 'fuuka', f: 'neutral', t: "*Aigis? Solar? Can you— there's something at the station. Iwatodai. Not on the platform. Up. The overpass, over the ticket gates.*" },
    { s: 'fuuka', f: 'neutral', t: "*A heartbeat. One. Sitting down. It's— it's very relaxed. It's not scared at all. It's the most relaxed heartbeat I've ever heard in the red. Like somebody waiting for a show to start.*" },
    { n: "Aigis turned her head toward the station. She didn't move anything else." },
    { s: 'aigis', f: 'serious', t: "I have nothing on visual. The overpass is empty." },
    { s: 'fuuka', f: 'surprised', t: "*...It's gone. It just went. Not like walking away. Like a radio between two stations. It was there, really clear, and then it wasn't.*" },
    { s: 'fuuka', f: 'neutral', t: "*Can you go and look? Please? Don't go up the stairs. Don't— just look.*" },
    { place: 'Iwatodai Station · Overpass', time: 'The Dark Hour', bg: 'iwatodai-station-overpass', music: 'darkhour' },
    { dark: true },
    { n: "They went down by the fire stairs, the way everyone did now. Through the empty streets in the red, past the coffins standing in the bus shelter, past the konbini with its door stopped half open and the clerk's coffin upright behind the register, and up the stairs to the overpass, because Fuuka had said not to and they both knew they were going to.", sfx: 'steps-concrete' },
    { n: "The overpass ran over the ticket gates, a long glass-sided bridge with a rail along the inside where you could lean and look down at the concourse and watch people go through the gates in the morning. In the red the glass was black and the rail was black and the concourse below was full." },
    { n: "Coffins. Dozens of them. The last trains' last passengers, the cleaners, the man from the noodle stand, a whole tour group in matching caps who'd been waiting for the night bus, standing upright on the concourse floor in the red, in their rows, where the Dark Hour had caught them." },
    // Dec 12 2026 (Kat): more gore
    { cg: 'eqx-gore-concourse' },
    { n: "Under the noodle man's coffin the tiles were dark. The hour had caught him with the knife in his hand over the board, and he'd cut himself on the stroke of twelve, and it had gone on bleeding the whole hour without him, out from under the black lid in a thin bright line across the concourse toward the ticket gates, very slowly. The only thing in the station that moved.", sfx: 'drip' },
    { cg: null },
    { n: "And every one of them had turned to face up." },
    { n: "Not toward the island. Not toward the school. Every coffin in that concourse, every single one, tilted back on its base by a few degrees, the way a crowd tilts its heads back at a stage, all of them pointing at the same place on the overpass rail, about ten meters from where Solar stood. An empty place. Just rail. Just black glass behind it." },
    // CG: eqx-bt4-overpass-seat (in, art batch 205, Nov 29) — a glass-sided station overpass at midnight lit red, an empty stretch of handrail, and below it a crowded concourse of upright black coffins all tilted back toward that one empty spot, like an audience looking up at a stage nobody is on.
    { cg: 'eqx-bt4-overpass-seat' },
    { n: "Solar's breath went out of her and didn't come back for a second. She knew that look. Not the coffins. The arrangement. She'd seen a room arrange itself like that around one person a hundred times in a frat house in Syracuse, every face turning without meaning to toward the one girl on the stairs who was telling the story, because she was the one worth looking at, because she'd made sure of it." },
    { n: "The best seat in the house. {|}Empty." },
    { cg: null },
    { s: 'aigis', f: 'neutral', t: "...Thirty-four point one degrees." },
    { n: "She was standing at the empty place on the rail with her palm held flat an inch above it, not touching." },
    { s: 'aigis', f: 'neutral', t: "The rail here. Thirty-four point one. The rail on either side, sixteen. Something warm sat here. A person's warmth, through clothes, for some minutes. It's cooling at the rate a person's warmth cools." },
    { s: 'aigis', f: 'neutral', t: "There is no one here. There has been no one here. My visual record of the last eight minutes shows this rail empty." },
    { n: "She said it in her ordinary voice, the voice she used for weather and the times of trains. Then she took her hand away from the rail and looked at it, at her own palm, the way Solar had seen Akihiko look at his hand after it closed on her wrist by itself." },
    { s: 'aigis', f: 'neutral', t: "I have started taking readings of people who are not there. It's a new habit. I don't know when it began. I find the warmth first and the person afterward. Lately, more and more, {.I find the warmth and then nobody comes.}." },
    { s: 'solar', f: 'neutral', t: "Since when?" },
    { s: 'aigis', f: 'neutral', t: "Since May. Since the Doorstep. Since a Shadow asked me for one thing and I answered it." },
    { n: "Solar waited. Aigis didn't say what the one thing had been, or what she'd answered, or what she'd heard. She'd never said. She stood at the rail in the red with her hand at her side and her face toward the coffins, and the not-saying sat between them like a third person, and Solar let it sit." },
    { choose: [
      { t: "(Put your hand on the rail. On the warm place.)", flag: 'eqx-bt-b4-rail-touched', then: [
        { n: "She put her hand on it. It was warm. Body-warm, skin-warm, the warmth of a seat on a train someone's just stood up from. She left her hand there and felt it cooling under her palm, and for a moment, less, she felt it the other way, too: as if, on the far side of something very thin, somebody's hand were still on the rail where hers was, relaxed, idle, a thumb tapping, waiting for the show." },
        { n: "Below, in the concourse, the coffins tilted back another degree. All at once. Toward her.", sfx: 'creak' },
        { n: "She took her hand away. Aigis was looking at her." },
        { s: 'aigis', f: 'neutral', t: "Thirty-six point five. That's you. {!Now it's you!}." }
      ] },
      { t: "(Don't touch it. Look at the coffins.)", then: [
        { n: "She didn't touch it. She looked down at the coffins instead, the whole tilted crowd of them, and at the tour group's matching caps, and at the noodle man, and thought about how long they'd been standing there looking up at nothing while she slept, and whether they'd been looking at it every night, and for how many nights it had been empty." },
        { n: "She thought, it's not empty. It's {_reserved_}." }
      ] }
    ] },
    { s: 'fuuka', f: 'neutral', t: "*...Solar? It's there again. For a second. No— gone. It's like it keeps sitting down and getting up. Like it can't decide if it's early.*" },
    { n: "They walked back slowly. Aigis didn't count windows; there were none to count. At the dorm gate, under the dead lamp, she stopped, and Solar stopped beside her.", sfx: 'steps-concrete' },
    { s: 'aigis', f: 'neutral', t: "Solar-san. I would like to ask for something. I'm told I should ask for things." },
    { s: 'aigis', f: 'neutral', t: "If somebody comes. On that seat. Whoever it is. I would like to be the one who finds them. I would like to say *good evening* to them before anyone else does, before the red says anything to them at all." },
    { s: 'solar', f: 'neutral', t: "Why you?" },
    { s: 'aigis', f: 'neutral', t: "Because I've been warm in their seat now. A little. I think that means I owe them a greeting." },
    { n: "Solar said yes. It was the easiest yes she'd said all year. When she told Hanni in the morning, Hanni moved Aigis onto every night that week, in red marker, and drew a small station beside her name, and nobody asked why." }
  ] },

  { id: 'eqx-bt4-nothing', date: '7/21', slot: 'after', consumes: true, title: 'nothing, efficiently', place: 'Iwatodai Dorm · Roof', time: 'Daytime',
    cast: { solar: 'Solar', junpei: 'Junpei', aigis: 'Aigis', yukari: 'Yukari', fuuka: 'Fuuka', ken: 'Ken', hyein: 'Hyein', hanni: 'Hanni', haechan: 'Haechan', shinjiro: 'Shinjiro' },
    scene: [
    { bg: 'iwatodaidorm-roof-planters', music: 'joy' },
    { n: "The first day of summer break came in white and hot and absolutely clear, the rainy season gone as if it had never been, the sky so blue over Iwatodai it looked enameled, and by two in the afternoon the dorm roof was the hottest place in the town, and eleven people were on it, doing nothing, on purpose." }, // Dec 13 2026 (Kat's answers) (American spelling)
    { n: "Junpei had been very firm about the rules. Bring nothing. Do nothing. Talk about nothing. He'd said it in the group chat and at breakfast and again at the top of the stairs, holding the roof door open like a man at a club, and then everybody had brought something anyway.", sfx: 'door-open' },
    { n: "Shinjiro had brought a two-liter bottle of barley tea he'd made that morning and frozen half of, so that it melted as the afternoon went and stayed cold, and he sat with it in the only shade, under the water tank, and poured for anyone who held a cup out without being asked whether they wanted it. Yukari had brought sunglasses and a magazine she didn't open. Hyein had brought sunscreen and was enforcing it, with a face like a nurse, on everyone, including Shinjiro, who let her do one stripe on his nose and then looked at her until she stopped." },
    { n: "Hanni had brought the rota, on a clipboard, and been made to put it face down. Fuuka had brought flashcards out of habit and then sat on them. Ken had brought Koromaru, which didn't count, Junpei ruled, because Koromaru was a person. Haechan had brought a little speaker and was playing nothing through it. Just the sound of the speaker being on. A faint warm hiss. He said it was a summer-afternoon room tone and that it was his finest work." },
    { s: 'junpei', f: 'happy', t: "*This.* This is it. This is the dream. No school, no Shadows, no exams, no rota—" },
    { s: 'hanni', f: 'neutral', t: "There's always a rota." },
    { s: 'junpei', f: 'happy', t: "—*no rota for the next four hours*, no anything. Just us and the sun. Doing absolutely nothing. Together. As a family." },
    { s: 'aigis', f: 'neutral', t: "I am doing nothing. I have been doing nothing for eleven minutes. I'm told I'm very good at it." },
    { s: 'yukari', f: 'neutral', t: "You're lying completely still on a concrete roof in thirty-three degrees with your eyes open. That's not nothing. That's a hostage situation." },
    { s: 'aigis', f: 'happy', t: "Then I'm very good at that." },
    { n: "Solar lay on her back on a towel with her arm over her eyes and let it happen. The heat came up off the concrete through the towel into her shoulder blades. Somebody's foot was against her ankle, Hanni's, she thought, and stayed there. The speaker hissed. Koromaru panted. Below, very far away, a scooter went by on the river road, and a woman called something to a child, and the cicadas started and stopped in the trees by the shrine like an engine that wouldn't quite catch." },
    { n: "It was so ordinary she could have cried. She didn't. She lay there and noticed it instead, every piece of it, the way you'd go round a room you were about to leave touching things, and then she noticed herself doing that and made herself stop." },
    { s: 'fuuka', f: 'neutral', t: "...It's strange. At home, I mean. In the other— before. When I was in this dorm before. Summer was the scariest part. Everything got longer. The days and the nights both." },
    { s: 'yukari', f: 'neutral', t: "Fuuka. Nothing. We're talking about nothing." },
    { s: 'fuuka', f: 'flustered', t: "Sorry! Sorry. Nothing. Clouds. There aren't any clouds." },
    { s: 'junpei', f: 'neutral', t: "I asked Suemitsu to come up, you know. From 3-D. The big guy. He's cool, he's funny, he did that thing at the closing ceremony with the principal's microphone." },
    { s: 'junpei', f: 'neutral', t: "He said he couldn't, he's having lunch at Mother's. He calls her that. The lady by the river. *Mother.* As a joke. It's funny when he says it. He does a whole voice." },
    { s: 'yukari', f: 'neutral', t: "It's not funny when you say it." },
    { s: 'junpei', f: 'neutral', t: "...No. It isn't, huh." },
    { n: "Nobody said anything for a while. The speaker hissed. Shinjiro poured Ken another cup of barley tea that Ken hadn't held out, and Ken drank it, and Shinjiro watched him drink it all the way down, the way he'd watched him eat every meal since the night of the window.", sfx: 'clink' },
    { n: "Then Koromaru stood up." },
    { n: "All at once. Out of a dead sleep against Ken's leg, onto his feet, every hair on his back up in a ridge from his neck to his tail, and he walked to the parapet on the river side of the roof, stiff-legged, and stood there with his front paws on the low wall, looking down the hill, and didn't make a sound." },
    { n: "Ken was up after him. Then everybody, slowly, the way you get up when a dog does that, because everybody knows what it means when a dog does that." },
    { n: "From the dorm roof you could see the whole of the hill going down. The shrine trees. The roofs of the houses, tile and tin, shining in the heat. And at the bottom, where the river road went off round the shoulder of the hill toward the water and out of sight, the corner of the dorm's own street, with its vending machine and its bent traffic mirror; and on the corner, small, in the full white sun, a tiny pale figure in an apron." },
    { s: 'aigis', f: 'neutral', t: "Three hundred and forty meters." },
    { n: "She'd come to the parapet without seeming to cross the roof. Her eyes did the small thing they did when they focused past what a person's eyes could." },
    { s: 'aigis', f: 'neutral', t: "Mrs. Oka. At the bottom of our street. Standing on the corner. Her face is up. She is looking at this roof." },
    { s: 'aigis', f: 'neutral', t: "She is {_waving_}." },
    { n: "Solar could see it, just. A tiny white movement at the end of a tiny arm. A gloved hand going slowly from side to side, the way you'd wave to someone on a ship." },
    { s: 'junpei', f: 'happy', t: "Oh, hey. Hi! Hi, Oka-san!" },
    { n: "He waved back. Big, both arms, the way he waved at everybody, because he was Junpei and he couldn't not. The tiny figure on the corner went on waving, slow, unhurried, exactly the same." },
    { s: 'aigis', f: 'neutral', t: "...She began waving {!before!} Junpei-san looked." },
    { s: 'aigis', f: 'neutral', t: "She began waving before any of us looked. She has been waving since Koromaru stood up. Perhaps before. I wasn't watching her before. I should have been." },
    { n: "Junpei's arms came down slowly." },
    { n: "Nobody spoke. The speaker hissed its summer-afternoon room tone into the silence, and Haechan reached over without looking and turned it off, and then the silence was real, and the cicadas had stopped, and down on the corner the tiny pale figure stood in the full white glare of the afternoon with its face turned up toward them, its hand going back and forth, back and forth, patient, pleasant, as if it could do it all day.", sfx: 'click' }, // Dec 12 2026 (review) (she is on the street corner, not in her garden)
    { choose: [
      { t: "(Wave back. Small. So she knows you saw.)", flag: 'eqx-bt-b4-roof-waved', then: [
        { n: "She lifted her hand and waved. Small. Once, side to side. She didn't know why. It felt like the thing you did, the polite thing, the thing she'd been raised in three houses to do when an older woman waved at her." },
        { n: "Down on the corner, the figure stopped waving." }, // Dec 12 2026 (review) (she is on the street corner)
        { n: "It lowered its hand. It stood there for a moment longer with its face turned up, and Solar could have sworn, at three hundred and forty meters, that she saw it smile. Then it turned and went away round the corner onto the river road, unhurried, the way you'd go in once the person you'd been waiting for had finally looked up and seen you." },
        { n: "Haechan, next to her, didn't say anything. His hand found the back of her shirt and held a fistful of it, the way you'd hold on to a kid near a road." }
      ] },
      { t: "(Turn round. Put your back to the river.)", flag: 'eqx-bt-b4-roof-turned', then: [
        { n: "She turned round. She put her back to the parapet and the river and the hill and looked at the roof instead: the towels, the frozen barley tea sweating in the shade, Fuuka's flattened flashcards, the speaker. Eleven people's things." },
        { s: 'aigis', f: 'neutral', t: "...She's still waving. I'll tell you when she stops." },
        { n: "It was four minutes before Aigis said *now*. Solar counted them on the dorm's water tank, the way it ticked as the heat moved through it, and didn't once turn round, and Haechan, beside her, didn't either, his shoulder against hers, his eyes on her face as if that were the only direction there was.", sfx: 'tick' }
      ] }
    ] },
    { n: "They stayed on the roof. That was Junpei's doing. He said it out loud, after, with his voice not quite right: *we're not going in. We said we'd do nothing till six and we're doing nothing till six*, and he lay back down on his towel with his arm over his face and didn't move, and one by one, the rest of them did too." },
    { n: "Koromaru didn't. He lay down at the parapet with his nose on his paws facing the river, and stayed there until the sun went orange, and Ken sat beside him with one hand in the fur of his neck, and every now and then, very quietly, the way you'd say it to a dog, he said *stay*. *Stay, boy. Stay here.* And the dog did, because Ken was saying it, and because it was the one place on the whole hill he wanted to be." },
    { n: "At six Junpei sat up and said *best day of the summer. Nothing happened.* And everybody agreed with him, too fast, and went down." }
  ] },

  { id: 'eqx-bt4-message', date: '7/24', slot: 'evening', consumes: true, title: 'messages home', place: 'Port Island Station · Concourse', time: 'Evening',
    cast: { solar: 'Solar', mark: 'Mark', haechan: 'Haechan', hanni: 'Hanni', hyein: 'Hyein', minji: 'Minji', danielle: 'Danielle', jaemin: 'Jaemin', chenle: 'Chenle' },
    scene: [
    { bg: 'station-concourse-evening', music: 'tender' },
    { n: "Saturday evenings at Port Island Station had become, without anyone deciding it, Syracuse's." },
    { n: "It started because Mark played the seagull piano on Saturdays, at seven, after the commuters had gone and before the drinkers came through, and Haechan walked him everywhere now and stood by the dead-in-the-daytime departure board with his hands in his pockets listening, and then Hanni came because Haechan did, and Hyein because Hanni did, and then Jaemin heard about it, and once Jaemin heard about something everyone did. By the fourth Saturday of July there were eight of them on the benches and the floor round the painted piano with konbini bags, like a kitchen after a party, like the Sigma kitchen at two a.m. with all the lights on, except that it was a train station in Japan in summer and nobody here was drunk." }, // Dec 12 2026 (review) (7/24 is the fourth Saturday)
    { n: "Danielle had the best seat. Of course she did. The end of the bench nearest the piano, legs crossed, her phone face down on her knee for once. Chenle sat on the floor at her feet with his back against the bench and his glasses pushed up, playing something on his phone with the sound off, and every so often, without looking up, called out a turn in it to nobody, *back two*, *he's left*, the way he did in his sleep now, Jaemin said. Jaemin had brought onigiri for ten and was making everybody eat two." },
    { n: "Mark played. Not the four notes. Other things. Long, sliding, nameless things that went nowhere in particular and were beautiful getting there, the coat still on, the snow long gone from it, his shoulders hunched over the keys. When he played he looked like a person who'd been let off something." },
    { s: 'minji', f: 'neutral', t: "...Okay. I have an idea, and nobody's allowed to say it's sad before I've finished saying it." },
    { n: "Minji had her silver camera. She'd been turning it over and over in her hands all evening, the way she turned it when she was working up to something, and now she held it up, the little screen flipped round to face them." },
    { s: 'minji', f: 'neutral', t: "Messages home. Video. One each. Thirty seconds. Like a letter. The texts go out and come back read, right? Nobody answers, but they go. So maybe a file goes too. I'll send it to my mom's email and my dad's and the house account and everyone's I've got. Maybe one of them opens it." },
    { s: 'minji', f: 'neutral', t: "And if nobody does, we'll have it. That's all. That's the whole idea." },
    { s: 'jaemin', f: 'sad', t: "That's so sad." },
    { s: 'minji', f: 'serious', t: "I *said*." },
    { s: 'jaemin', f: 'happy', t: "I'm in. Obviously I'm in. Point it at me. I'm so good on camera." },
    { n: "He was. He went first, sitting on the piano bench beside Mark with an onigiri in his hand, and talked to the lens like it was his mother at the kitchen table: *Mom, hi, I'm fine, I'm eating, look, I'm eating right now, it's rice, it's very good rice, I have friends, I'm taking care of the little one, he's fine too, I'm fine, I'm— okay, I love you, okay, bye.* Thirty seconds exactly. He handed the camera on without looking at anyone and went and stood by the departure board for a while with his back to the room." },
    { n: "They went round. Hyein to her mother, very correctly, a list of things she'd been doing, as if for a report card, and then at the very end, fast, *I miss your cooking*, and stopped, and pushed the camera at Hanni. Hanni to *everyone at the house*, the whole house, laughing, waving, telling them to water the plant on the landing, telling them she'd missed formal and she wanted pictures, and then not laughing, looking at the lens, saying *don't move my bed*. Chenle in Mandarin, very fast, to his parents, and then in English, slower, *it's not lag, it's really me*. Danielle in a voice like a news anchor, smooth, bright, gorgeous, saying absolutely nothing, *hi all, living my best life, the light here is unreal, more soon*, and handing it on with a smile that had no bottom to it." },
    { n: "Mark didn't stop playing for his. He looked at the lens over his shoulder with his hands still going on the keys and said *hey, it's me*, and then nothing. Just played, with the camera on him, the whole thirty seconds, something slow, and at the end said *that's it, that's the message*, and turned back round." },
    { n: "Then Minji held the camera out to Haechan." },
    { n: "He looked at it. He didn't take it. Then he did, and turned it round, away from himself, and held it out at arm's length toward the piano, toward Mark's hands, toward the high glass roof of the concourse and the evening going blue outside it and the last train announcements echoing off the tiles, and said nothing at all. Thirty seconds of the room. Then he handed it to Solar." },
    { s: 'haechan', f: 'neutral', t: "...Room tone. They'll know it's me. Nobody else would send room tone." },
    { n: "Minji was looking at her. They all were. Solar sat with the little silver camera in her hands and the red light on the front of it already lit, waiting.", sfx: 'beep' },
    { choose: [
      { t: "(Talk to it. Say something for home. All three of them.)", flag: 'eqx-bt-b4-message-said', then: [
        { n: "She looked into the lens and didn't know which home it was. That was the problem. She opened her mouth and three mothers were waiting at three kitchen tables, and a father in an office with the door shut, and a father at a dining table with a newspaper, and a father on a back step at low tide, and they couldn't all get the same thirty seconds." },
        { n: "So she said the only thing that was true in all of them." },
        { s: 'solar', f: 'neutral', t: "I'm okay. I'm with people. They're good people. I don't know when. I'm sorry I don't know when." },
        { n: "Then she said *I love you*, three times, in three ways, and the third time her voice went, and she pressed the button to stop it before it could do anything else, and handed it back to Minji without looking, and Haechan's knee came over and rested against hers on the bench.", sfx: 'beep' }
      ] },
      { t: "(Turn it round, like he did. Give them the room.)", flag: 'eqx-bt-b4-message-quiet', then: [
        { n: "She turned it round. She held it out toward the piano and the rest of them on the benches and the floor, Jaemin by the board, Hyein with her knees up, Danielle's crossed ankles, Chenle's bent head, the onigiri wrappers, the blue going dark in the glass above them, and let it look. Thirty seconds of the people round her. Of the room she was in." },
        { n: "She thought, if anyone sees this, they'll know where I am. They'll know I'm not alone. She thought, that's either the kindest thing I can send or the cruelest, and she didn't know which, and the light went off.", sfx: 'beep' }
      ] }
    ] },
    { n: "Minji played it back. All of it. She'd meant to play only the start, to check it had worked, but nobody stopped her, and they sat on the benches and watched the little screen go round the circle again, Jaemin's onigiri, Hyein's report card, Hanni's plant." },
    { n: "Haechan was the one who heard it first. Solar saw him hear it. His head came up, the way it came up in a studio when somebody in the next room had dropped something." },
    { s: 'haechan', f: 'serious', t: "...Turn it up. Minji. Turn it all the way up." },
    { n: "She turned it up. The tinny little speaker on the camera filled with the concourse, the echo, Hanni's laugh, Mark's piano. And under it. Under all of it. In the gaps between the words, where the room tone should have been.", sfx: 'click' },
    { n: "{_Somebody humming_}." },
    { n: "Low. Patient. A woman's voice, very close to the microphone, closer than anyone on that bench had been sitting, humming a slow tune, three notes up and two down and a long one at the end like someone breathing out, the kind of tune you hum over a sink, over a pot, over a child who won't go to sleep. It went on under Jaemin. Under Hyein. Under Hanni and Chenle and Danielle and Mark's piano, never louder, never softer, in no hurry at all." },
    { n: "Jaemin had come back from the board. His face had gone gray." },
    { s: 'jaemin', f: 'sad', t: "...That's my mom's. That's the one she— that's the going-to-sleep one." },
    { s: 'hyein', f: 'surprised', t: "No. No, that's— everyone's mom has that one. Mine sang it. That's just a— it's just a song, it's a normal song—", cutin: 'surprised' }, // Dec 12 2026 (Kat): cut-in
    { s: 'chenle', f: 'serious', t: "It's not on my side. I'd hear it. It's not lag. It's in the room. It's in the file." },
    { n: "Haechan's thirty seconds came. The room. The piano, the glass roof, the announcements. And the humming, under all of it, clearer here than anywhere, because there were no words on top of it, as if whoever it was had leaned in closer for his, to be sure of being heard by someone who listened for a living." },
    { n: "Then Solar's. Then the end of the file." },
    { n: "And right at the end, after the red light should have gone off, after the last of the room tone, in the very last half-second of the recording, two soft knocks.", sfx: 'knock-2' },
    { n: "*Knock, knock.* Polite. Unhurried. Close. Like someone at the other side of a door, who has all the time in the world, letting you know they're there." },
    { n: "Mark had stopped playing. Nobody had noticed when. He was sitting on the bench with his hands in his lap and one of them, slowly, went to his coat, and pressed." },
    { s: 'danielle', f: 'neutral', t: "...{.Delete it.}." },
    { n: "She said it lightly. She was smiling. Her hand had gone, Solar saw, to her own phone on her knee, and turned it face down again, though it was already face down." },
    { s: 'minji', f: 'serious', t: "No." },
    { s: 'minji', f: 'neutral', t: "You know I don't. I'm not sending it, though. I'm not sending that to anyone's mom." },
    { n: "She put the camera in her bag and zipped the bag and sat with both arms round it, and nobody argued with her, and nobody asked to see it again.", sfx: 'bag' },
    { n: "They walked back across the bridge together, nine of them in a loose clump, nobody going ahead, nobody falling behind, Haechan at the back with Mark, Danielle in the middle for once instead of at the edge where she could see everybody, and halfway over Jaemin started singing something stupid and loud from a karaoke list to drown out what everyone was hearing anyway, and one by one they all joined in, badly, out of tune, as loud as they could, all the way to the Iwatodai side." },
    { n: "Haechan didn't sing. He walked at the back with his hands in his pockets, and when Solar dropped back to walk beside him he said it very low, without looking at her." },
    { s: 'haechan', f: 'serious', t: "It wasn't in the room. I'd have heard it in the room. It was only in the file. It was only in the bits we were sending home." },
    { s: 'haechan', f: 'serious', t: "Like it wanted to be what they heard. Like it wanted to be {!the thing that answered!}." }
  ] },

  { id: 'eqx-bt4-lit', date: '7/25', slot: 'late', consumes: true, title: 'a light on the second floor', place: 'Gekkoukan High · Gate', time: 'Late Night',
    cast: { solar: 'Solar', jungwon: 'Jungwon', jihoon: 'Jihoon', fuuka: 'Fuuka', mitsuru: 'Mitsuru' },
    scene: [
    { bg: 'kirijo-guesthouse-night', music: 'night' },
    { n: "Jungwon texted at eleven twenty. *Are you up.* No question mark; he never used them after ten at night, he said they looked anxious. Then, a minute later: *I'm going to look at the well. I know. I'm not going to go near it. I just want to look at it before tomorrow.*" },
    { n: "Then: *You don't have to come.*" },
    { n: "Then: *I'd like it if you came.*" },
    { n: "She was at the guesthouse gate at eleven thirty-five in sandals and a hoodie she'd regret in the heat. He was waiting under the security light in a t-shirt with his watch on, turning it round and round on his wrist, and when he saw her the turning stopped, and something in his shoulders came down, and he said *hi* the way he said it in the council room when everybody else had gone home." },
    { n: "Tomorrow was the full moon. Mitsuru had read out the party at dinner like a roll call. Solar. Jungwon. Jihoon. Aigis. Nobody had needed her to say which hill it would be. The first had been Syracuse's and the second had been Incheon's, and everybody at that table could count to three." },
    { s: 'jungwon', f: 'neutral', t: "...It's ours tomorrow. Isn't it. Everybody's being very polite about it, but it's ours. Hanlim." },
    { s: 'solar', f: 'neutral', t: "I think so." },
    { s: 'jungwon', f: 'neutral', t: "I've been the one to read the minutes out in that building for two years. I know every room. I know which stairs creak and which classroom has the broken blind. I just want to see what it looks like when it isn't mine." },
    { place: 'Gekkoukan High · Gate', time: 'Late Night', bg: 'gekkoukanhigh-summer', music: 'night', soft: true },
    { n: "Jihoon was already there." },
    { n: "Of course he was. Sitting on top of the gatepost at the school's front entrance with his hood up and his knees drawn up, chewing gum, kicking one heel against the stone in a slow rhythm, the way he'd sat on the wall outside Hanlim's back gate a hundred times waiting for somebody to come out of a meeting. He watched them come up the hill and didn't get down.", sfx: 'tap' }, // Dec 13 2026 (Kat's answers) (Jihoon has one life)
    { s: 'jihoon', f: 'neutral', t: "...Hi, Sol. Hi, President." },
    { s: 'jungwon', f: 'neutral', t: "You're on a gatepost." },
    { s: 'jihoon', f: 'neutral', t: "I'm aware. I climbed it. On purpose. It's the best view of the building. You came to look at it too. Don't pretend you didn't. You have your looking face on." },
    { s: 'jungwon', f: 'neutral', t: "I don't have a looking face." },
    { s: 'jihoon', f: 'happy', t: "You have nine faces, President, and I've catalogued every one. That's the looking one. Sit down." },
    { n: "They didn't sit. They stood at the gate, the three of them, Solar in the middle without anybody arranging it, Jungwon at her side and Jihoon at her back, up on the post, the way it always fell out, the way it had fallen out in every hallway either of them had ever walked her down. Nobody mentioned it. Behind the railings Gekkoukan stood dark and huge and ordinary, three floors of black windows, the courtyard beyond the entrance hidden, the well in it hidden." },
    { ifFlag: 'eqx-jihoon-roof', then: [
      { n: "Jungwon looked up at the gatepost, once, for a second longer than he needed to. Jihoon looked back down at him. Neither of them said anything. It was Friday that had happened on the guesthouse roof, and Saturday morning at breakfast Jungwon had passed Jihoon an egg sandwich without being asked, and that was all that had been said about it, by anyone, and all that would be." },
      { s: 'jungwon', f: 'neutral', t: "...You can walk on her other side tomorrow. Down there. If you want." },
      { s: 'jihoon', f: 'surprised', t: "..." },
      { s: 'jungwon', f: 'neutral', t: "Just tomorrow. Just down there. I'd like her to have somebody on both sides. That's all it is." },
      { n: "Jihoon took a long time to answer. When he did his voice had gone very quiet, and nothing like a joke." },
      { s: 'jihoon', f: 'neutral', t: "...I'm good at her back. I'll stay at her back. You keep her side." }
    ] },
    { n: "At twelve it went red.", sfx: 'glitch' },
    { n: "It came down over the school like a hand closing. The streetlamps on the hill went out. The railings went black. The moon, a day off full, swollen and wet-looking, turned red at the edges and then all the way through. Somewhere down the hill a car stopped in the road and was a coffin." },
    { n: "And on the second floor of Gekkoukan, one window lit up." },
    { n: "White. Not red. Not the red that was in everything else. Flat, hard, fluorescent white, the white of a classroom at seven in the morning before anyone's in, the light of tubes that buzz. One window, the third from the left on the second floor, a long rectangle of it shining out over the dark courtyard as if somebody had walked in and flipped the switch.", sfx: 'switch' },
    // CG: eqx-bt4-lit-window (in, art batch 205, Nov 29) — the dark three-storey facade of a Japanese high school at midnight under a blood-red full moon, every window black except one on the second floor shining flat fluorescent white, three small figures at the front gate looking up at it, one of them sitting on the gatepost.
    { cg: 'eqx-bt4-lit-window' },
    { n: "Jungwon's breath stopped beside her. She felt it stop. His hand came out and found her elbow through the hoodie, the way he steered her through a crowded hall, and held on." },
    { n: "There was something in the window. Not a person. The edge of something. The top of a row of metal, gray, with vents punched in it, standing against the far wall of the room where Gekkoukan's classrooms had a blackboard and nothing else." },
    { s: 'jihoon', f: 'neutral', t: "...Lockers. Those are lockers. We don't have lockers in the classrooms here. Nobody here has lockers in the classrooms." },
    { s: 'jungwon', f: 'neutral', t: "{.We do.}." },
    { n: "He said it so quietly she almost didn't hear it." },
    { s: 'jungwon', f: 'neutral', t: "Second floor. Third from the left. That's 2-3. That's my homeroom from last year. The blind's broken on that one. Look. {~Look at the blind~}." },
    { n: "Solar looked. The blind in the lit window hung crooked, one end down, one end caught up at the top, a long diagonal slant across the white, exactly the way a blind hangs when one of its cords has snapped and nobody's put in the form to fix it." },
    { n: "And then, from inside the school, through the closed doors and the black glass and the whole dark empty building, faint, as clear as if it were coming out of a speaker on a pole above their heads, a chime. Four notes. Up, up, down, down. Cheap, cheerful, electronic, the sound a school's PA makes before somebody reads the morning announcements.", sfx: 'chime' },
    { n: "Jungwon flinched. Jihoon, on the post, made a small sound in his throat, the sound a person makes when they hear an alarm clock in a dream and know it's theirs." },
    { s: 'jihoon', f: 'neutral', t: "...That's the five-minute bell. That's the bell before homeroom. I've been late to that bell nine hundred times." },
    { s: 'jungwon', f: 'neutral', t: "Eight hundred and forty. I took the register." },
    { n: "It wasn't a joke. Neither of them laughed. The chime finished. The window stayed lit for one more second, white and flat and crooked-blinded and full of lockers in a building that had never had them, and then it went out, and the second floor of Gekkoukan was black like the rest, and the red was in everything, and the school was only a school.", sfx: 'switch' },
    { cg: null },
    { s: 'fuuka', f: 'neutral', t: "*...Solar? Jungwon-kun? Are you at the school? I heard something. Like a— like a doorbell, but for a whole building. I've never heard the school make a sound in the red. Not once. Not in two years.*" },
    { s: 'solar', f: 'neutral', t: "We heard it." },
    { s: 'fuuka', f: 'neutral', t: "*It's coming up. Whatever's at the bottom tomorrow. It's coming up to meet you. I can feel it, like when you're in a lift and it's going too fast.*" },
    { s: 'fuuka', f: 'sad', t: "{.*...Please come home now.*.}" },
    { n: "They went. Jihoon jumped down off the post and landed badly and swore and didn't let either of them help him up. They walked back down the hill in the red, three of them in the order they always walked in, nobody saying anything. At the corner Jungwon stopped, and looked back at the school, and took his watch off, and put it in his pocket, face down, the way he had at the Lee house gate in the Well in June.", sfx: 'thud' },
    { s: 'jungwon', f: 'neutral', t: "I'm not going to look at the time tomorrow. Down there. I don't want to know what time it is in that building." },
    dating('jungwon', [
      { n: "Then he took her hand. Not her elbow. Her hand, properly, the whole of it, in front of Jihoon, in the red, in the middle of the street, which he'd never once done anywhere anyone could see. His palm was damp. He held on like someone holding the rail on a boat." },
      { s: 'jungwon', f: 'neutral', t: "...Is this all right." },
      { s: 'solar', f: 'neutral', t: "It's all right." },
      { n: "Behind them Jihoon looked away, at the dead streetlamps, at the moon, and put his hands in the pocket of his hoodie, and walked." }
    ]),
    dating('jihoon', [
      { n: "Behind her, the way he had on the flooded street at the bottom of the Well in June, only lower now, Jihoon put two fingers on the back of her neck, just above the collar of the hoodie, and left them there, the whole way down the hill. Jungwon, at her side, didn't look round. She knew he knew. She knew he'd decided to let it be the air." }
    ]),
    { place: 'Iwatodai Dorm · Lounge', time: 'Late Night', bg: 'iwatodaidorm-livingroom-night-summer', music: 'night', soft: true },
    { n: "Her phone buzzed at five past one, when the lights came back. Akihiko, from the kitchen downstairs, where he'd been sitting up with the stopwatch. One line.", sfx: 'beep' },
    { n: "*63:21.*" },
    { n: "Then, a moment later: *Longest it's been on a night that isn't a full moon. Get some sleep. Tomorrow's long.*" },
    { choose: [
      { t: "(Go down and tell Mitsuru now. All of it. The window, the lockers, the bell.)", flag: 'eqx-bt-b4-lit-told', then: [
        { n: "She went down. Mitsuru was in the command room, of course, with the lamp on, and the arrivals board pulled in from the lounge, and a cup of tea gone cold beside her. Solar told her. Mitsuru wrote it all down in her small square hand without interrupting, *2nd floor, 3rd window, lockers, chime 0:00, blind*, and then sat looking at what she'd written." },
        { s: 'mitsuru', f: 'neutral', t: "...It's never come up to the building before. The Well has always stayed under it." },
        { s: 'mitsuru', f: 'neutral', t: "Thank you for telling me tonight. I'm going to have trouble sleeping, and I'd rather have trouble sleeping with this than without it." }
      ] },
      { t: "(Keep it until morning. Let everyone sleep one more night.)", flag: 'eqx-bt-b4-lit-kept', then: [
        { n: "She didn't go down. She lay on her bed in the dark with the window shut, and latched, and checked twice, and listened to the dorm breathe around her, and thought about a crooked blind in a building that had never had one, and let everyone sleep one more night without it.", sfx: 'latch' },
        { n: "She didn't sleep. Somewhere around three her phone lit up on the pillow: a photo from Jihoon, no words. The guesthouse roof wall in the dark, two cans of barley tea standing on it side by side, and at the very edge of the frame, out of focus, Jungwon's elbow. She looked at it until the screen went off, and didn't answer, and lay there with it face down on her chest until it was light." }
      ] }
    ] }
  ] }
);
}
