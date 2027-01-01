/* Persona 3: Equinox · between the beats, part 2 (Nov 27 2026; Kat: "keep working on the story itself"). Act IV's empty
   weeks: 10/11-10/17 (the fathers still at the boarding house, before midterms) and 11/15-11/21 (the week before the 11/22
   full moon), plus one beat in the thin week of 11/29-12/5. Format: assets/femc/game/scene.js; events: core.js dueEvent.
   Loads after story-act4.js (it reads Act IV's flags). Ids `eqx-bt2-*`. No operations, no act card, no tallies: nothing here
   moves `cakes` / `choose` / `asked`, a rank, a route or a flag another file reads; every choice sets an `eqx-bt-*` flag only
   (listed in data/flags.js `cosmetic`, nothing reads them yet).
   Events (8, one of the two 12/3 ones plays):
     eqx-bt2-seventy-two   10/12 late     The Oka Boarding House · Stairs          (Aigis's reading from the landing)
     eqx-bt2-steady        10/14 late     Moonlight Bridge (the red hour)          (Akihiko's watch; the violist at the far end)
     eqx-bt2-under-clock   10/16 after    Shiohama Station · Concourse             (Mr. Kim's eighteenth station)
     eqx-bt2-tuesdays      11/17 after    Gekkoukan High · Nurse's Office          (Mr. Edogawa after his first Tuesday)
     eqx-bt2-stretchers    11/20 after    Iwatodai Dorm · Lounge                   (Hyein sews the three stretchers)
     eqx-bt2-last-fruit    11/21 evening  The Oka Boarding House · Gate, then the dorm roof (late in the same scene)
     eqx-bt2-small-box     12/3 after     Kirijo Chapel · Tatsumi                  (event flag dead.aigis: only on that save)
     eqx-bt2-faces         12/3 after     Iwatodai Dorm · Kitchen                  (the same slot when Aigis lived: plays then)
   Reads: dead.shinjiro (11/17, 11/20, 11/21 lines), dead.aigis (12/3 event flag), eqx-edogawa-warned (11/17),
   eqx-hanne-promised (10/14), eqx-lease-hand (10/12), the romance route / kiss flags for Haechan (11/21, as story-act4.js `dating`).
   Sets (all cosmetic): eqx-bt-seventy-two, eqx-bt-cup-taken | eqx-bt-cup-left; eqx-bt-bridge-held | eqx-bt-bridge-lamp,
   eqx-bt-tired-tape; eqx-bt-umbrella-told | eqx-bt-umbrella-kept; eqx-bt-edogawa-page | eqx-bt-edogawa-plea |
   eqx-bt-edogawa-cake; eqx-bt-stretcher-names, eqx-bt-hyein-canvas | eqx-bt-hyein-dont-go | eqx-bt-hyein-hate;
   eqx-bt-ladder-solar | eqx-bt-ladder-hc | eqx-bt-ladder-none, eqx-bt-roof-kiss; eqx-bt-chapel; eqx-bt-mothers-read.
   Timeline kept: the fathers live at the boarding house until 10/26 and never see the worn mothers; Mr. Kim's 26 stations by
   10/22; the red hour 69:05 on 10/22; Edogawa alive (dies 12/9: nothing here after that date); Hyein made the stretchers "on
   Saturday" and "tested them on Junpei" (eqx-1122), Hanni goes to Mitsuru after (told there, not shown here); the Aigis service
   "the next week" after 11/25 (eqx-seams), Minji's photo from June, Hyein keeps the coat (links/hyein.js rank 8).
   Invented [INVENTED — confirm]: Aigis reads no heartbeat in the lit kitchen and then Mrs. Oka's seventy-two coming out of it;
   Mitsuru adds *72* under *4/9* on the board; the hour's nightly gain since 9/27 (a second or two; 68:51 on 10/14, a hum from
   the river side after the violist stops, and seven seconds back); Akihiko's second tape, TIRED; Shiohama Station (a small stop
   on the green line) and Mrs. Kim's folding umbrella left on its far platform; Edogawa's notes with the last line in the heavy
   hand; Mrs. Oka's "oldest version" (the tiger looks down, not up; the mother kept in the tree's hollow, telling the tale);
   Hyein sewing the mothers' names into the stretcher handles (Solar says *Soyeon* aloud for the first time); the persimmon
   ladder and "leave one on the tree for whoever comes looking"; the chapel's details (the small white box, Minji's frame, the
   ribbon, Junpei's notebook left shut on the pew); Aigis's night readings of the mothers ("never what their faces are doing").
   Art wanted: BG kirijo-chapel (stand-in eqx-funeral-hall); BG shiohama-station (stand-in eqx-station-concourse-clock).
   No CG lines (no art exists for these). */
{
  const KISS_HC = ['eqx-hc-roof-kiss', 'eqx-hc-stayed-night'];
  const datingHc = (then, els) => ({ ifRomance: 'haechan', then, else: [{ ifCount: { of: KISS_HC, min: 1 }, then, else: els || [] }] });

(window.FEMC_GAME_EVENTS ||= []).push(

  { id: 'eqx-bt2-seventy-two', date: '10/12', slot: 'late', consumes: true, title: 'seventy-two', place: 'The Oka Boarding House · Stairs', time: 'Late Night',
    cast: { solar: 'Solar', aigis: 'Aigis', haechan: 'Haechan', 'taesang-strangers': 'Taejoon', mrsoka: 'Mrs. Oka', mitsuru: 'Mitsuru' },
    scene: [
    { bg: 'eqx-oka-stairs-night', music: 'night' },
    { n: "Aigis had taken Mitsuru's exception the way Aigis took everything, which was literally, and completely, and with a list." },
    { n: "Any reading, any time, any house." },
    { n: "She'd written it down on the back of a dorm menu in her small square hand and divided it into columns, and by Tuesday she had eleven houses on it and the times she meant to read them, and at the top of the list, underlined twice, with nothing in the time column at all, was the boarding house." },
    { s: 'aigis', f: 'neutral', t: "I have read her from the gate, from the window, from the shrine and from the shop. I have not read her inside. I would like to read the inside. I can't go in unless somebody takes me. She has never once asked me in." },
    { n: "So Solar took her." },
    { n: "At half past ten, with two sweaters, because it was the kind of thing you could do in that house and not be asked why." },
    { n: "Walk up the river street in the cold with a friend and let yourself in at the gate, because the gate was never locked, and the front door was never locked, and Mrs. Oka had told every one of them in April that her door was always open, child, always, and smiled when she said it." },
    { s: 'aigis', f: 'neutral', t: "I should tell you that I am a poor liar. If she asks me why I've come, I will probably tell her." },
    { s: 'solar', f: 'neutral', t: "She won't ask. She never asks why anybody's come." },
    { s: 'aigis', f: 'neutral', t: "...No. I have noticed that." },
    { n: "The genkan smelled of cedar and cold stone. The three pairs of shoes from the bridge were still on the step, facing out." },
    { n: "Aigis looked down at them and didn't take a reading of anything, and then took her own shoes off, and set them neatly at the very far end of the step, as Haechan had in September, so they wouldn't touch." }, // Dec 12 2026 (review)
    { n: "Taejoon was on the seventh stair. He was always on the seventh stair by now." },
    { n: "Haechan was on the sixth, with his shoulder against Taejoon's knee, his phone dark in his lap, and when he heard the door he looked down the hall at the two of them and didn't look surprised; he only moved his knees, so there'd be room for them to go past.", sfx: 'door-close' },
    { s: 'haechan', f: 'neutral', t: "...Evening. Mind the seventh. He's on it." },
    { s: 'taesang-strangers', f: 'neutral', t: "Sol-ah." },
    { s: 'solar', f: 'neutral', t: "Appa. I brought a friend. She wanted to see the house." },
    { n: "He looked at Aigis. Aigis bowed to him, very properly, the full bow, the one she'd learned from Mitsuru for funerals and fathers, and he nodded to her once the way he nodded to the men on the boats, and moved his feet, and that was all the welcome there was going to be, and it was a great deal, from him." },
    { n: "They went up past him close to the wall, Solar first, Aigis after her, and sat on the landing under the little high window with their backs to the plaster." },
    { n: "From there you could see the tops of both men's heads below, and the lamp in the hall, and, at the end of the hall, the narrow glass of the transom over the kitchen door, lit, a slant of kitchen ceiling and the top of the shelf." },
    { n: "The kitchen light was on. It was always on, Haechan had told her. Every night, until late." }, // Dec 12 2026 (review)
    { n: "Aigis didn't say anything for a long time. She sat with her knees together and her hands folded on them and her eyes on the transom, perfectly still, and Solar could almost hear her listening." },
    { n: "Not with her ears. With whatever it was in her that counted hearts through walls." },
    { n: "Upstairs one of the girls was laughing on a phone that couldn't reach anyone. The house ticked. The river went by. Taejoon breathed out through his nose, slowly, a man settling in." },
    { n: "Then Aigis leaned over, very slightly, until her shoulder touched Solar's, and spoke so quietly that it was barely a sound at all, just air shaped into words against Solar's ear." },
    { s: 'aigis', f: 'serious', t: "There is one person in the kitchen." },
    { n: "Solar's whole back went cold." },
    { s: 'aigis', f: 'serious', t: "Standing. At the sink, I think, or near it. Moving a little. Woman-sized. The temperature of a room. Thirty-one degrees at the surface. Not warmer." },
    { s: 'aigis', f: 'serious', t: "{%No heartbeat%}." },
    { n: "Through the transom, the slant of ceiling. A shadow moving across it. Slowly. Back and forth. The way a shadow moves when somebody is washing up and taking their time about it because there's nobody waiting.", sfx: 'creak' },
    { s: 'aigis', f: 'serious', t: "I'm reading it again. No heartbeat. No breath. It moves the way a person moves. It is the size of a person. There is no person in it." },
    { n: "Below them, on the sixth stair, Haechan's head had come up. Not to the kitchen. To the landing. He'd felt it from two stairs down, as he had last week; Solar watched him not turn his head; watched him put his hand, very casually, flat on the stair beside Taejoon's foot, as if to keep something from sliding." },
    { n: "The shadow on the kitchen ceiling stopped moving." },
    { n: "The kitchen light went {!off!}." },
    { n: "And the kitchen door at the end of the hall slid open, and Mrs. Oka came out of it into the lamplight with a tray: small, gray, smiling, her kimono sleeves tied back and her white gloves on and a tray with four cups on it, steaming, and a plate with four rice cakes in a ring.", sfx: 'door-open' },
    { s: 'mrsoka', f: 'happy', t: "Oh, there's more of you tonight! I thought I heard the door. I made extra. I always make extra, don't I, Mr. Lee. You never know who's going to come and sit with you." },
    { n: "Aigis's shoulder was still against Solar's. It didn't move. But Solar felt something happen inside it, a tiny hard stop, like an engine catching, felt through a seat." },
    { s: 'aigis', f: 'neutral', t: "...{_Seventy-two_}." },
    { n: "She said it out loud. Not loud. Just aloud, a number read off a gauge. Mrs. Oka looked up the stairs at her and smiled wider." },
    { s: 'mrsoka', f: 'happy', t: "What's that, dear?" },
    { s: 'aigis', f: 'neutral', t: "I was counting the stairs. There are seventy-two of something in this house. I'm not sure what yet." },
    { s: 'mrsoka', f: 'happy', t: "Oh, isn't she funny. Isn't your friend funny, Solar-chan. Come down for your tea, both of you, don't make me carry it up. These stairs. They're too steep for an old woman." },
    { n: "She didn't come up them. She stood at the bottom with the tray, in the light, and waited, and Taejoon reached back without looking and took a cup off it, because he was a man who had been handed cups by women for fifty years and his hand did it on its own, and held it in both hands on his knees." },
    { n: "Haechan didn't take one." },
    { s: 'haechan', f: 'neutral', t: "Thank you, ma'am. I'm all right." },
    { n: "His politest Japanese, the Japanese he used on the lady at the konbini." },
    { s: 'mrsoka', f: 'happy', t: "Of course, of course." },
    { n: "She set the tray down on the bottom stair with the other three cups on it and the plate of rice cakes, and patted Taejoon's shoulder with one gloved hand as she went past, and went upstairs past them all, past Solar and Aigis on the landing, so close that the hem of her kimono brushed Solar's sock." },
    { n: "Along the upstairs hall to her own door at the front of the house. She knocked on it, twice, before she went in.", sfx: 'knock-2' },
    { n: "Her own door." },
    { n: "It shut." },
    // CG: eqx-seventh-stair-bt2 — (97A, Dec 28) the cup on the seventh stair
    { cg: 'eqx-seventh-stair-bt2' },
    { n: "On the seventh stair, Taejoon lifted the cup." },
    { choose: [
      { t: "(Go down the stairs. Take the cup out of his hands.)", flag: 'eqx-bt-cup-taken', then: [
        { n: "She went down past Haechan on the wrong side, the outside, the stair creaking, and crouched on the sixth beside him, and put her hands round her father's on the cup.", sfx: 'creak' },
        { s: 'solar', f: 'neutral', t: "Let me have it, Appa. I'm cold." },
        { n: "He looked at her. He looked at her a long time, the way he'd looked at her in another house when she came home late and smelled of the harbor and lied about where she'd been, and let the lie stand because the truth would have cost her more. Then he opened his hands." },
        { n: "She took the cup. She held it. She didn't drink it." },
        { n: "She held it in her lap until it stopped steaming and then until it was cold all the way through, the china going cool against her palms, and nobody said anything about it, and when they left, after the hour, she carried it out to the garden in the dark and poured it into the roots of the persimmon tree, which seemed right, somehow, and set the empty cup upside down on the lid of the well." }
      ] },
      { t: "(Don't move. Watch him drink it.)", flag: 'eqx-bt-cup-left', then: [
        { n: "She didn't move. She watched her father drink the tea, slowly, the way he drank everything, all of it, and set the cup down on the stair beside his foot.", sfx: 'clink' },
        { n: "Haechan watched too. When the cup was down he reached over and turned it upside down on its saucer, as a cup is turned in some houses to say you've had enough, and Taejoon looked at it, and didn't turn it back." }
      ] }
    ] },
    { cg: null },
    { n: "Nobody touched the rice cakes. At midnight the hour came, and the lamp in the hall went the color of the inside of a mouth, and the four cakes on the plate on the bottom stair stayed white in it. Not red. White. As if the hour didn't reach them." },
    { place: 'Iwatodai Dorm · Command Room', time: 'Early Morning', bg: 'iwatodaidorm-commandroom', music: 'mystery', soft: true },
    { n: "Aigis brought it to Mitsuru first. That was the arrangement. She stood at the command room table at six in the morning in her school uniform with her hands folded and gave it in order: the time, the house, the kitchen, the thirty-one degrees, the shadow on the ceiling, the light going off, the door." },
    { s: 'aigis', f: 'neutral', t: "There was nobody in the kitchen who had a heart. And then Mrs. Oka came out of the kitchen, and she had one. Seventy-two." },
    { s: 'mitsuru', f: 'serious', t: "...So she was in the kitchen." },
    { s: 'aigis', f: 'serious', t: "I didn't read her in the kitchen. I read no one in the kitchen. I read her coming out of it." },
    { s: 'aigis', f: 'sad', t: "I've been trying to think of a way that both of those are true. I have thought of one. I would prefer not to say it until I have a second reading." },
    { n: "Mitsuru didn't ask her to say it. She sat for a while with her hand flat on the table, the drawer key under her collar, and Solar, by the door with her coat still on, watched her decide not to ask, the way she'd watched her decide not to write on the board on Saturday." },
    { n: "Then Mitsuru got up and went to the whiteboard, and took the red marker, and under the *4/9* in the bottom right corner, small, she wrote a number.", sfx: 'scratch' },
    { n: "*72*" },
    { n: "She capped the marker." },
    { n: "She looked at the two figures in the corner for a moment, side by side with nothing to explain them, a date and a heartbeat, and then she went back to the table and sat down and opened the day's papers, and Aigis went to the window, and took a reading of the street, and the street was full of people whose hearts were never once doing what their faces were." },
    { flag: 'eqx-bt-seventy-two' }
  ] },

  { id: 'eqx-bt2-steady', date: '10/14', slot: 'late', consumes: true, title: 'steady instead of wide', place: 'Moonlight Bridge', time: 'The Red Hour',
    cast: { solar: 'Solar', akihiko: 'Akihiko' },
    scene: [
    { bg: 'darkhour-moonlight-bridge', music: 'eerie' },
    { n: "Akihiko timed the hour from the middle of the bridge now." },
    { n: "Not the dorm roof, where he'd started in April, and not the courtyard lip, where he timed the full moons." },
    { n: "The middle of Moonlight Bridge, at the lamp where the three men had stood on the night of the equinox, which nobody would go near anymore, which the city had cleaned and then cleaned again and which still, under the red, had a darker patch on the walkway where the cleaning hadn't reached." },
    { n: "He stood a meter from it. He didn't look at it. He said it was the best place to hear from." },
    { s: 'akihiko', f: 'neutral', t: "She plays at the far end. The Port Island end. Every night since the twenty-seventh. If you're closer you hear it wrong, it's too loud, it's just a viola. Here you hear what it's doing." },
    { n: "Solar had come because he'd asked. He didn't ask her for things often. He'd knocked on her door at a quarter to twelve with two cans of hot coffee in his jacket and said *I want you to hear something before I tell Mitsuru about it, so somebody believes me*, and she'd put her coat on over her pajamas." },
    { n: "The hour had come in the middle of the bridge. It always came hard here, like a door slamming. The water went red under them.", sfx: 'glitch' },
    { n: "The lamps went the color of a coal and the light came from them and from nowhere, from the air, from the moon, which was a half moon tonight, low over the bay, red as a cut." },
    { n: "The cars stopped where they were in the lanes, their headlights dead, their drivers' coffins upright behind the wheels. Somewhere far down the bridge, at the Port Island end, past the last lamp, a shape was sitting on the curb of the walkway with its back to the railing." },
    { n: "Blue coat. Buttoned to the throat. A black case open beside her. Too far to see a face." },
    { n: "Akihiko clicked the stopwatch.", sfx: 'click' },
    { s: 'akihiko', f: 'neutral', t: "It crept up all summer. Sixty-one in June. Sixty-four by the end of July. Sixty-seven by the moon. On the night of the moon it jumped. You know. Since the twenty-seventh, it's been a second a night. Two, some nights. One, some nights." },
    { s: 'akihiko', f: 'neutral', t: "Last night it was sixty-eight fifty. I want to see if tonight's fifty-one, or fifty." },
    { n: "Then she began to play." },
    { n: "Solar had heard it before. In June, on this bridge, in the red, with Akihiko's breath going fast beside her, when the rest of the town still thought it was a story. It had been beautiful then." },
    { n: "That was the thing she remembered: that it had been so beautiful she'd forgotten to be frightened until it stopped, and walked home with her face wet and not known why." },
    { n: "It wasn't beautiful now." },
    { n: "It was one note. Long. Held. Low on the instrument, the lowest string, the bow going across it so slowly that you could hear the hair catch on it and drag, and the note wavering, not in a vibrato, in a tremble, the way a voice trembles when someone's holding a heavy thing out at arm's length." },
    { n: "And then, when the bow had to turn, a gap; a tiny clumsy gap, a hitch, because two fingers on a bow aren't enough to turn it cleanly; and then the note again. The same note. Held." },
    { n: "Over and over. No tune. Just the note, and the gap, and the note." },
    { n: "Solar's hands had found the railing. The metal was cold through her gloves." },
    { s: 'solar', f: 'sad', t: "...That's all she's doing? That one?" },
    { s: 'akihiko', f: 'neutral', t: "Every night. For the whole hour. I've stood here eleven nights. She never plays anything else. She never stops." },
    { s: 'akihiko', f: 'sad', t: "In June it went up. The tune. It went up and up, it was like stairs. It was like somebody calling up stairs. This doesn't go anywhere. It's like— it's like holding a door. With your shoulder. Leaning on it." },
    { n: "They listened. The red water went by under the bridge without a sound." },
    { n: "Solar thought about four fingers, two and two, the thumb and the first of each hand, and a bow, and an instrument held under the chin, and how you'd stop a string with a first finger alone, all night, every night, and what that would do to the finger; and she put her own hand inside her coat, over the pocket where the folded tape was, *HELP*, gray at the edges now, and kept it there." },
    { ifFlag: 'eqx-hanne-promised', then: [
      { n: "She'd promised. *I won't tell them where you are.* She hadn't." },
      { n: "Akihiko had found the bridge himself, by ear, on the twenty-eighth, because his ears were the kind that found things; and he'd never once asked her who it was, or whether she knew, and she understood, standing beside him, that that was the kindest thing anybody in the dorm had done for her all autumn." }
    ], else: [
      { n: "She'd told Mitsuru that Hanne was alive. Not where. Mitsuru had looked at her for a long time and said *thank you, that's enough*, and hadn't asked anything else; and Akihiko had found the bridge himself, by ear, on the twenty-eighth, because his ears were the kind that found things." }
    ] },
    { n: "At the end of the hour, the note stopped." },
    { n: "Not with a gap. It stopped the way a held breath stops. The bow came off the string. At the far end of the bridge the blue shape bent over the case, slowly, and was still." },
    { s: 'akihiko', f: 'neutral', t: "...Sixty-eight fifty-one.{|} One second." },
    { n: "He let his breath out. He almost smiled. He turned the stopwatch so she could see it, the red numbers, and she saw his face loosen, a centimeter, the way it had loosened on the roof in April the first time he'd seen her standing up." },
    { s: 'akihiko', f: 'neutral', t: "One. That's her. That's what she's doing. It'd be—" },
    { n: "And from the river, from the Iwatodai side, from somewhere down along the dark of the river street where the old wooden houses were, something hummed." },
    { n: "Three up. Two down. A long one." },
    { n: "It wasn't loud. It came across the water the way a voice comes across a house at night from a kitchen, low, unhurried, content; a woman humming at a sink with her hands in the water." },
    { n: "It came across the red river and up the stone piers of the bridge and along the walkway to where they stood, and went past them, toward the far end, toward the blue shape bent over the case, and Solar watched the shape go rigid." },
    { n: "The stopwatch's numbers moved." },
    { n: "Not the seconds. The hour. The total, at the top, that Akihiko had told her was just the hour's length counting itself. Sixty-eight fifty-one. Fifty-two. Fifty-four. Fifty-five. Fifty-eight. It stopped." },
    { n: "Seven seconds. While the humming lasted. Seven, taken back, while somebody hummed along to somebody else's held note." },
    { n: "Then the hour ended. All at once. The lamps went back to yellow along the bridge, ordinary. The coffins were people again and the cars were moving, one of them honking at nothing, a taxi, a delivery van. The river was black. At the far end of the walkway, past the last lamp, there was nobody on the curb at all." },
    { n: "Akihiko stood with the stopwatch in his hand and looked at it, and didn't put it away." }, // Dec 12 2026 (review)
    { s: 'akihiko', f: 'sad', t: "...It let her have the one. Then it took seven. It let her think she'd done it and then it took seven back, right in front of her, so she'd know it was listening." },
    { s: 'akihiko', f: 'serious', t: "She knows. She was sitting there. She heard it. And she'll come back tomorrow and do it again, all hour, for one second." },
    { choose: [
      { t: "(Hold on to his sleeve before he goes down there.)", flag: 'eqx-bt-bridge-held', then: [
        { n: "He'd already taken a step. Toward the far end. Toward the empty curb. She got his sleeve in her fist before the second step and held it, and he stopped, and didn't pull." },
        { s: 'solar', f: 'serious', t: "If you go looking, it'll know you know about her. She said. It'll want to know what she's told you. And it'll ask her." },
        { n: "He looked down at her hand on his sleeve. His own right hand had closed at his side. He looked at that too. Then he opened it, one finger at a time, deliberately, the way the physio at the hospital had taught Shinjiro to open his, and let it hang." },
        { s: 'akihiko', f: 'sad', t: "...Okay. I won't go. You'd tell me if I could help her. Wouldn't you." }, // Dec 12 2026 (review)
        { s: 'solar', f: 'sad', t: "I'd tell you." }
      ] },
      { t: "Go to the last lamp. Not past it. Leave her the coffee. Don't say anything.", flag: 'eqx-bt-bridge-lamp', then: [
        { n: "He looked at her. Then he took the second can out of his jacket, the one he'd brought for himself and forgotten, still warm, and walked down the bridge to the last lamp, and not past it." },
        { n: "He set the can on the flat top of the railing post under the light, where you couldn't miss it, label out, and stood there a moment with his hands in his pockets, looking at the dark past the lamp, and didn't say anything, and walked back." },
        { n: "The next night it was gone. He'd tell her at breakfast, without looking up from his rice." },
        { s: 'akihiko', f: 'neutral', t: "Gone. Can's gone. Nobody else walks that end." },
        { s: 'akihiko', f: 'sad', t: "...She's got two fingers. She'd have had to use her teeth on the tab." }
      ] }
    ] },
    { n: "On the walk back across the bridge he took out the roll of white tape he kept in his jacket and tore a strip off it with his teeth, and wrote on it with the marker from his pocket, against his thigh, in his square pressed-hard hand, walking, not stopping; and folded it sticky-side in, and gave it to her at the dorm gate without a word." },
    { n: "She unfolded it under the porch light." },
    { n: "{!*TIRED*!}" },
    { s: 'akihiko', f: 'neutral', t: "That's what it sounds like now. You can keep that one too. I don't want to carry both." },
    { flag: 'eqx-bt-tired-tape' }
  ] },

  { id: 'eqx-bt2-under-clock', date: '10/16', slot: 'after', consumes: true, title: 'somewhere obvious', place: 'Shiohama Station · Concourse', time: 'After School',
    cast: { solar: 'Solar', jungwon: 'Jungwon', 'kim-dad': 'Mr. Kim' },
    scene: [
    { bg: 'eqx-shiohama-station', music: 'tender' },
    // BG: eqx-shiohama-station (in, art batch 205, Nov 29) — a small, old suburban station on a local line on an autumn afternoon: one wooden-roofed island platform between two tracks, a footbridge over them, a round white clock on a post at the bottom of the stairs, a ticket gate, a bench, a vending machine.
    { n: "Shiohama was the eighteenth." },
    { n: "Jungwon had the list in the plastic folder. Every station on the green line, out from Iwatodai, in order, in his small upright hand, with the minutes beside each one and a box in the margin, and seventeen of the boxes had a tick in them, very neat, and one had nothing yet." },
    { n: "He carried the folder against his chest on the train like a hymnbook. He'd come every Saturday. He'd come on two Wednesdays, after school, running from the gate to make the 3:52." },
    { n: "Solar had come today because he'd asked her to. Which in Jungwon meant he'd said *Mr. Kim is going to Shiohama on Saturday, it's very small, there's nothing there*, and then stood beside her shoe locker for a full minute saying nothing until she said *what time*." },
    { n: "There really was nothing there. A local stop four from the end of the line, where the land went flat toward the bay and the houses were low and the air smelled of salt and the reed beds. One platform between two tracks. A footbridge. A bench." },
    { n: "A vending machine with nothing in it you'd want. And at the bottom of the stairs from the footbridge, on a post, a clock. Round, white, old, with black hands, the kind of clock a station has had for sixty years and nobody has ever looked at except to see if they've missed the train." },
    { n: "Mr. Kim stood under it." },
    { n: "That was the whole procedure, and he did it exactly. Off the train." },
    { n: "Up the stairs, over the footbridge, down the other side, through the gate, out to the exit, and look; and back in; and down to the clock, and stand under it, with his hands in his fleece pockets and the car keys in his right fist, and wait for one train in each direction, and look at every face that came off them." },
    { s: 'kim-dad', f: 'happy', t: "Somewhere obvious. Under the clock. She'd pick this one. Look at it. It's the most obvious clock I've ever seen. If she was going to be anywhere she'd be here, tapping her foot." },
    { s: 'jungwon', f: 'neutral', t: "The next train is the 4:11, Abeonim. Toward Iwatodai. Then the 4:19 out." },
    { s: 'kim-dad', f: 'neutral', t: "4:11. Good. Good." },
    { s: 'kim-dad', f: 'neutral', t: "Solar-ya. Do you want something from the machine? There's a corn soup. There's something with a lemon on it." },
    { s: 'solar', f: 'neutral', t: "I'm okay, Appa." },
    { s: 'kim-dad', f: 'neutral', t: "Jungwon-ah? No? Nobody wants anything. I'll get three in case." },
    { n: "He got three. He put two on the bench between them and the third in his fleece pocket, and went back to the clock." },
    { n: "Solar sat on the bench with her school bag on her knees and watched him. She'd grown up watching his back." },
    { n: "In another life, in a house on a hill in Seoul, at the bottom of the stairs, at the door of the car, at the edge of the field at sports day: her father's back, in a fleece or a suit, waiting for her mother, who was always ahead." },
    { n: "She'd never noticed before how much of her life had been spent looking at a man waiting for a woman to be annoyed with him." },
    { n: "The 4:11 came in and went out. Three people got off. A schoolboy, a man with a bag of groceries, a very old woman with a cart who took a long time on the stairs, and Mr. Kim went and helped her with the cart, carefully, both hands, and bowed to her at the top, and came back down to the clock." },
    { s: 'kim-dad', f: 'neutral', t: "Not her. Next one." },
    { n: "Jungwon made a small mark in the folder. Not a tick. A dot, beside the box. He'd been making dots all afternoon." },
    { s: 'solar', f: 'neutral', t: "What are the dots?" },
    { s: 'jungwon', f: 'neutral', t: "People. Who got off." },
    { s: 'solar', f: 'neutral', t: "Why?" },
    { s: 'jungwon', f: 'neutral', t: "...So somebody's looked at all of them. He only looks to see if they're her." },
    { n: "It was while they waited for the 4:19 that she looked across the tracks." },
    { n: "There was another platform on the far side. Not a real one." },
    { n: "A narrow strip of old concrete beyond the second track, with a rusted rail along its back and weeds in the cracks, left over from when the station was bigger; there were no stairs to it, no gate, nothing; you couldn't have got onto it except by walking along the tracks." },
    { n: "Nobody used it. The afternoon sun lay across it flat and orange." },
    { n: "A woman was walking along it." },
    { n: "Away from them. Briskly. Toward the far end, where the strip of concrete ran out into the reeds. Short. Black hair cut blunt at the shoulder, swinging." },
    { n: "A gray sweater, and over it a navy quilted vest, and a handbag over her arm, and her free hand cutting the air at her side as she walked, impatient, a woman who'd been kept waiting and was going to make sure everybody knew it." },
    { n: "The vest had a line down the back. A seam, straight, from the collar to the hem, open a finger's width. The orange light went in at it." },
    { n: "Solar didn't {_breathe_}." },
    { n: "Beside her on the bench Jungwon had gone completely still. She didn't look at him. She knew without looking. She could feel it through the slats, like a struck bell through a floor." },
    { n: "Under the clock, with his back to the tracks, facing the stairs, Mr. Kim was turning the car keys over in his fist and looking at the footbridge for the 4:19." },
    { n: "At the end of the strip of concrete, where the reeds began, the woman stopped. She didn't turn round. She stood at the very edge with her handbag on her arm and her weight on one hip, and tapped her foot. Once. Twice. Three times. The way you'd tap it under a clock.", sfx: 'tap' },
    { n: "Then she looked over her shoulder. Not at Solar. Not at Jungwon. Past them, at the clock, at the back of the man standing under it. And waited. And Solar understood that she was waiting for him to look round." },
    { n: "That if he turned his head she'd lift her hand and wave, *there you are, what took you so long*, and walk on into the reeds, and he'd follow her. Down off the platform. Across the tracks. Into the reeds, where the land went flat and wet toward the bay, and down." },
    { n: "Jungwon's hand had found her wrist on the bench. He held it hard enough to hurt." },
    { choose: [
      { t: "(Get up. Tell him. Appa. The other platform.)", flag: 'eqx-bt-umbrella-told', then: [
        { n: "She was on her feet before she'd decided. Jungwon's hand came off her wrist." },
        { s: 'solar', f: 'scared', t: "{~Appa. Appa, look.~} The far platform." },
        { n: "Too loud, her voice cracking on the Korean. Mr. Kim turned round." },
        { n: "The 4:19 came in between them." },
        { n: "Six cars. Slow. Loud." },
        { n: "Its flank sliding past, its windows full of the low sun, the people in them reading, sleeping, looking at their phones, a whole long rattling wall of ordinary afternoon between the clock and the far side of the tracks; and when it had stopped, and opened, and let off a girl in a tennis skirt and closed again, and pulled out, and gone, the strip of concrete beyond the second track was empty.", sfx: 'rattle' },
        { n: "Except for something lying at the very end of it. At the edge of the reeds. Small. Dark." },
        // CG: eqx-off-the-platform — (97B, Dec 28) off the end of the platform
        { cg: 'eqx-off-the-platform' },
        { n: "Mr. Kim saw it." },
        { n: "He went down off the end of the platform before either of them could stop him, the way he'd gone into the street after a ball once, a long time ago, in another life, after her, and across the two tracks in his sneakers." },
        { s: 'jungwon', f: 'scared', t: "{^Abeonim! The line, the line!^}" },
        { n: "Up onto the old concrete on his knees, and along it to the end. He picked it up." },
        { n: "An umbrella. A folding one, navy, in its sleeve, the strap done up. The kind you keep at the bottom of your handbag and forget about until it rains." },
        { n: "He came back across the tracks with it held against his chest in both hands. His face was shining. Solar had never seen a face do that, in either life. It was like watching a lamp come on in an empty house." },
        { s: 'kim-dad', f: 'happy', t: "She was here. She was here. She left it. She always leaves it. Every time. I've bought her eleven of these. She leaves them everywhere she's been. It's how I know where she's been." },
        { s: 'kim-dad', f: 'happy', t: "She's ahead. You see? I told you. She's gone ahead and she's leaving them for me. I just have to keep up." },
        { n: "Jungwon looked at the umbrella in his hands. Then at Solar. He didn't say anything. He took the folder and turned to the list and, beside Shiohama, in the empty box, very small, he didn't put a tick. He put a circle. And sat looking at it." },
        { n: "All the way home on the train Mr. Kim held the umbrella in his lap with both hands, and talked about which station would be next, and how she'd be annoyed at the walk, and Solar sat across from him and nodded and nodded and felt like she'd handed a man a rope and watched him tie it round his own neck." }
      ] },
      { t: "(Don't. Hold Jungwon's hand back. Watch her until she's gone.)", flag: 'eqx-bt-umbrella-kept', then: [
        { n: "She didn't move. She turned her hand over under Jungwon's and held his back, just as hard, and they sat on the bench and watched." },
        { n: "The woman waited at the end of the strip. Tapping her foot. Looking at the back of the man under the clock. Waiting for him to turn round." },
        { n: "He didn't turn round. He was looking at the footbridge, for the 4:19." },
        { n: "And after a long time, the woman's head tipped very slightly to one side, the way a head tips at a puzzle it hasn't seen before, and something in the set of her shoulders changed, and it wasn't annoyance anymore; it was patience; and she stepped down off the end of the concrete into the reeds, and the reeds closed over her as if she'd walked into water." },
        { n: "The 4:19 came in. Mr. Kim looked at every face that got off it. None of them was hers." },
        { cg: null },
        { s: 'kim-dad', f: 'neutral', t: "Not her. Never mind. She'll be at the next one." },
        { n: "When he'd gone up to the gate to stamp his ticket, Jungwon got up off the bench without a word and went down to the end of the platform, and stood looking across the tracks, and came back with his face very still and his hands empty.", sfx: 'thud' },
        { n: "Later, on the train, when Mr. Kim was asleep against the window with the keys in his fist, Jungwon opened his school bag on his knees to put the folder away, and Solar saw what was in the bottom of it, which he must have gone back for when she wasn't looking, across the tracks, with the station empty." }, // Dec 12 2026 (review)
        { n: "A navy folding umbrella, in its sleeve, the strap done up." },
        { s: 'jungwon', f: 'sad', t: "...She always forgets one. He's told me. Eleven of them." },
        { s: 'jungwon', f: 'sad', t: "If he finds it he'll never stop looking. If I keep it, it's just something I'm carrying. I can carry it." }
      ] }
    ] },
    { n: "Beside Shiohama, in the margin of the list, under the box, Jungwon wrote the number of faces he'd counted, because he'd counted them all and it seemed wrong not to. Thirty-one.", sfx: 'scratch' },
    { n: "Then he wrote the number of minutes the next station was from this one, so that the list would be finished properly, so that it would hold." }
  ] },

  { id: 'eqx-bt2-tuesdays', date: '11/17', slot: 'after', consumes: true, title: 'the part nobody tells', place: 'Gekkoukan High · Nurse’s Office', time: 'After School',
    cast: { solar: 'Solar', edogawa: 'Mr. Edogawa' },
    scene: [
    { bg: 'gekkoukan-nurse-office', music: 'mystery' },
    { n: "Mr. Edogawa didn't teach on Wednesday morning." },
    { n: "A substitute came for third period, a young woman from the first-year corridor who read from the textbook in a voice like an apology and didn't know where anything was, and when Junpei asked where Mr. Edogawa was she said *he's not feeling well, he's resting*, and looked at the window." },
    { n: "At lunch the nurse's office door had a paper sign on it in his loopy handwriting. *Closed for contemplation.* At four it was open again." },
    { n: "He was at the desk. The books were still there, the five of them in their fan, the Korean one on top, the brown pages. But he wasn't reading them. He was sitting with his hands flat on either side of them and his glasses pushed up on his forehead, looking at nothing, the way old men look at the sea." },
    { n: "There was flour on his cuff. Just a little. A pale smudge on the cuff of his brown cardigan, at the wrist, where your hand rests on a table." },
    { s: 'edogawa', f: 'neutral', t: "Ah. Solar-kun. I thought you'd come. Sit, sit. Mind the jar. That one's only a lizard." },
    { s: 'edogawa', f: 'neutral', t: "Ehehe. I said that last week. Did I? I said that last week. I'm a little tired. I was up very late." },
    { ifFlag: 'eqx-edogawa-warned', then: [
      { s: 'edogawa', f: 'neutral', t: "You asked me not to go. I remember. You looked so serious. I went anyway, of course. A scholar can't be frightened off a primary source by a student's face, however good the face." },
      { s: 'edogawa', f: 'happy', t: "And it was only tea. You see? Here I am. Not a scratch." }
    ], else: [
      { s: 'edogawa', f: 'neutral', t: "I asked her. What you wanted me to ask. The children in the tree. I wrote it down so I wouldn't forget. I promised you Wednesday. It's Wednesday." }
    ] },
    { n: "He took a notebook out of the drawer. A plain one, the kind you bought in packs of five at the stationer's by the station, with a brown cover. He opened it on the desk between them and turned it so she could see." },
    { n: "His handwriting. Loopy, enthusiastic, sloping uphill, with arrows and underlinings and little drawn skulls in the margins where he'd been pleased with something. *Tuesday 16th. 6 p.m. Tea (genmaicha). Rice cakes (6). Persimmons from her tree, dried. She begins.* And then pages of it. Close-written." },
    { n: "Her words, as near as he could get them." },
    { s: 'edogawa', f: 'happy', t: "The way I used to take down old women's stories in the villages. When I was young and had hair. Ehehe." },
    { s: 'edogawa', f: 'happy', t: "The oldest version. She has it from her grandmother, who had it from hers. A version that's never been written down. I'm the first. Do you know what that means, Solar-kun, to a man like me? I've waited forty years to be the first one to write something down." },
    { s: 'edogawa', f: 'serious', t: "Listen. Listen,{|} this is the part nobody tells." },
    { n: "He put his finger on the page. It was shaking a little. He didn't seem to notice." },
    { s: 'edogawa', f: 'neutral', t: "In the story we know, the children climb the tree by the well to get away. And the tiger comes looking, and it sees their faces reflected in the water of the well, and it thinks they're down there, and it tries to scoop them out. Silly tiger. The children laugh at it from the branches. Yes?" },
    { s: 'solar', f: 'neutral', t: "That's how I heard it." },
    { s: 'edogawa', f: 'serious', t: "In hers, the tiger isn't silly. It doesn't climb. It doesn't look up into the branches. It goes into the water, under the faces, and it waits there, looking up. Because it knows the children will look down, sooner or later. Children always do. They can't help it. They want to see if it's still there. They want to see their own faces." },
    { s: 'edogawa', f: 'serious', t: "And when one of them looks down, into the water, at their own face, the tiger speaks to them. Not in its own voice. It doesn't have one. It speaks to them in theirs." },
    { n: "Solar's hands had gone cold on her knees. Outside, in the courtyard, the plank lid lay on the well under its sign, *Maintenance. Do not lean*, and the afternoon was going down behind the gym, early, November early, red." },
    { s: 'edogawa', f: 'serious', t: "And the mother. This is the other part. In ours, the tiger eats the mother on the last hill and that's the end of her. In hers, it doesn't. It keeps her. It puts her in the tree. In the hollow, at the heart of it, where the trunk is old and soft. And she tells the story. Over and over, all night, every night, to the children in the branches, so they'll fall asleep and lean over and look down." },
    { s: 'edogawa', f: 'neutral', t: "The mother tells the children the story of the tiger to make them fall asleep for the tiger. Isn't that—" },
    { n: "He stopped. He looked at the page. His mouth stayed open a little, the way a mouth stays open when the word you were about to say has gone somewhere." },
    { s: 'edogawa', f: 'worried', t: "...Isn't that the most terrible thing you've ever heard. I sat in her front room and I thought, that's the most terrible thing I've ever heard, and I wrote it down, and she poured me more tea." },
    { n: "He turned the page. More of his writing. Then less. The loops getting looser, the lines sloping further uphill, the words larger and further apart, like a man writing in the dark, or very tired, or not quite looking at the page. *She says the tree is the important part. She says it's a long part. She says*", sfx: 'page' },
    { n: "And the next line {!wasn't his!}." },
    { n: "Solar saw it before he did. Or he'd seen it and hadn't let himself." },
    { n: "It sat at the bottom of the page in a different hand altogether: heavy, pressed so hard into the cheap paper that the pen had nearly gone through, every stroke dented, the long hooked line at the end that went back on itself like something that had started to leave and changed its mind." },
    { n: "The hand on the lease. The hand on her enrollment form. The hand on the back of every Tanabata strip." },
    { n: "*Soon, stay the night. It's too long a part for one sitting. She'll tell me which night.*" },
    { s: 'edogawa', f: 'happy', t: "Ah. Yes. She wrote that. She took my pen and wrote it in, at the end, so I'd remember. Wasn't that kind. I'd fallen asleep, I think, a little, in my chair. I'm an old man. I woke up and it was dark and the tea was cold and she'd written that and put a blanket over my knees." },
    { s: 'edogawa', f: 'worried', t: "I can't remember the end. Isn't that strange? I remember the tree and the hollow and the mother. I don't remember what happens to the children. I've been sitting here since this morning trying to remember what happens to the children." },
    { n: "He laughed. It wasn't the *ehehe*. It was smaller than that and it had no bottom to it." },
    { s: 'edogawa', f: 'worried', t: "I said I'd think about it. Staying the night. That's all I said. I said I'd think about it, Solar-kun." },
    { choose: [
      { t: "Can I have this page? I want to read it again.", flag: 'eqx-bt-edogawa-page', then: [
        { n: "He looked at her from under the glasses on his forehead. The silly man and the frightened one, both at once, trying to fit in the same face." }, // Dec 12 2026 (review)
        { s: 'edogawa', f: 'neutral', t: "...A student who wants to read the primary source again. Do you know how long I've waited for one of those." },
        { n: "He tore it out. Carefully, along the stitching, the whole page, his loopy uphill lines and the heavy line at the bottom, and folded it in four and gave it to her." },
        { n: "She put it in her blazer pocket. It was warm from the desk lamp. Through the fabric she could feel the dents of the last line against her ribs, like something written in braille." }
      ] },
      { t: "Please don't stay the night there. Please. Don't go at all.", flag: 'eqx-bt-edogawa-plea', then: [
        { s: 'edogawa', f: 'neutral', t: "...You said that last week. Or something like it. Your face did." },
        { n: "He took his glasses down off his forehead and put them on and looked at her through them, properly, the way he looked at a skull when he wanted to know how old it was." },
        { s: 'edogawa', f: 'serious', t: "I've spent my whole life on the outside of stories, Solar-kun. Writing them down. Collecting them. Putting them in jars. She's offered me the inside of one. Do you know what that's worth to a man like me?" },
        { s: 'edogawa', f: 'neutral', t: "I'll think about it. I promise you that. I'll think very hard." }
      ] },
      { t: "(Take the rice cake in wax paper off his desk. Put it in your bag.)", flag: 'eqx-bt-edogawa-cake', then: [
        { n: "It was sitting on the corner of the desk by the lizard jar. In a twist of wax paper. White. She hadn't noticed it until she'd looked for it, and she'd looked for it because there was flour on his cuff." },
        { s: 'edogawa', f: 'happy', t: "Oh, that's for you. She sent it. For my favorite student, she said. I don't know how she knew I had one. Ehehe. Take it, take it." },
        { n: "She took it. She put it in her bag, in the inside pocket, and zipped it shut. She didn't eat it. On the way home she dropped it, wax paper and all, through the grate of the storm drain on the corner by the post office, where Koromaru always stopped, and stood for a while listening to it not land." }
      ] }
    ] },
    { n: "He gathered his books when she left, slowly, one at a time, into the old leather bag, the Korean one last. At the door she looked back. He was standing by the window with the bag in both hands, looking down into the courtyard, at the well under its plank lid in the last of the red light." },
    { s: 'edogawa', f: 'serious', t: "...Don't look down into water, Solar-kun. On the night of the tree. That's in hers too. I remember that bit. Whatever you do. Don't look at your own face." },
    { n: "He said it to the window. Then he laughed, *ehehe*, and turned the lamp off, and in the dark of the nurse's office the skulls on the shelf went on looking at nothing, the way they always had." }
  ] },

  { id: 'eqx-bt2-stretchers', date: '11/20', slot: 'after', consumes: true, title: 'double-stitched', place: 'Iwatodai Dorm · Lounge', time: 'After School',
    cast: { solar: 'Solar', hyein: 'Hyein', hanni: 'Hanni', junpei: 'Junpei', aigis: 'Aigis', haechan: 'Haechan', akihiko: 'Akihiko', shinjiro: 'Shinjiro' },
    scene: [
    { bg: 'iwatodaidorm-livingroom-night-autumn', music: 'dorm' },
    { n: "Hyein had taken over the lounge at one o'clock and by four nobody could get to the television." },
    { n: "She'd pushed the coffee table against the wall and the couches back to the windows and rolled out across the floor, end to end, two Kirijo tarps she'd asked Mitsuru for on Thursday and been given without a question, gray, heavy, the kind they put over equipment in the Group's vans." },
    { n: "And a bolt of canvas from the craft shop by the station, natural, unbleached, which she'd bought with her own money and carried home on her shoulder like a rifle." },
    { n: "There was a box of upholstery needles. There was waxed thread in three colors." },
    { n: "There was a tape measure round her neck and three pins in her mouth and her hair tied up in a knot with a pencil through it, and she was on her knees in the middle of all of it with the shears, cutting." },
    { s: 'hyein', f: 'neutral', t: "Don't step on that. Don't step on that either. Junpei, if you step on the canvas I'm going to sew you into it." },
    { s: 'junpei', f: 'neutral', t: "I'm not stepping on anything! I'm being super careful! I'm literally standing on one foot!" },
    { s: 'hyein', f: 'neutral', t: "Stand on it somewhere else." },
    { n: "Stretchers. Three of them." },
    { n: "Solar had known since Thursday night, when Fuuka and Chenle had come out of the command room with their headsets round their necks and their faces gray and said the mothers were under the water at the bottom of the Road Home, all three, and alive, *alive*, Chenle had said it four times." },
    { n: "Mitsuru had said, very quietly, that if they were alive they'd have to be carried, and the room had gone quiet after that, because everybody had been thinking of the steps on the Road Home, and what had been in the shoes." },
    { n: "Hyein had got up from the couch and gone upstairs and come down with a tape measure. That was all. She hadn't said a word about it since. She'd just started." },
    { n: "Hanni was doing the handles. That was how Hyein had put it: *Hanni's doing the handles*, as if it had been decided by somebody else long ago." },
    { n: "She sat cross-legged on the floor by the window with a coil of the Group's climbing rope across her knees, the blue one, and a knife, cutting it into lengths, and wrapping each length in tape, round and round, tight, then binding the ends in a knot Solar didn't know, retying it, retying it, three times, until it sat exactly right.", sfx: 'slice' },
    { s: 'hanni', f: 'neutral', t: "Grips. So they don't slip. If your hands are wet. If they're— if there's anything on your hands." },
    { s: 'hanni', f: 'neutral', t: "I did the math. Three stretchers, two people each, all the way back up to the rope. You'd need four people each. In shifts. I've got a rota." },
    { n: "Of course she had a rota. It was on a sheet of paper on the floor beside her, in pencil, with names in boxes, and her own name was in more boxes than anybody else's, and Hyein's was in exactly as many as hers." },
    { ifFlag: 'dead.shinjiro', then: [
      { n: "Nobody had cooked." },
      { n: "Junpei had ordered pizza from the one place on the Strip that delivered on a Saturday and it had come cold and nobody had complained, and Ken had eaten his standing up in the kitchen doorway by the plain chair nobody sat in, and then gone and sat at the top of the stairs with Koromaru, out of the way, watching the canvas come together over the banisters." }
    ], else: [
      { n: "Shinjiro had cooked." },
      { n: "He came in from the kitchen every forty minutes with something on a plate and put it down within Hyein's reach, rice balls, then fried chicken, then a bowl of something hot, and stood over her for a second looking at the seam she was doing, and grunted, which from him was a review.", sfx: 'plate' },
      { n: "Once, when she'd been at the same seam for an hour, he crouched down, slowly, with his bad hand on his knee, and took the needle out of her fingers and did six stitches himself, small and tight and even, and gave it back." },
      { s: 'shinjiro', f: 'neutral', t: "Bend your wrist less. You'll ruin it." }
    ] },
    { n: "By three the first one was done." },
    { n: "A long sling of canvas sewn to the gray tarp underneath, double-stitched at every seam with the waxed thread, red, because Hyein said she wanted to be able to see if a stitch went; with Hanni's wrapped rope sewn into loops along both long sides, six to a side, and two cross-straps of webbing to go over somebody's chest and knees." },
    { n: "It lay on the lounge floor. It looked exactly like what it was. Everybody stood round it for a moment." },
    { s: 'hyein', f: 'neutral', t: "...Okay. It needs testing. Somebody lie on it." },
    { s: 'junpei', f: 'surprised', t: "Why are you all looking at me." },
    { s: 'hyein', f: 'neutral', t: "Because you're the heaviest person who isn't made of metal and you've been asking all afternoon what you can do to help." },
    { s: 'junpei', f: 'neutral', t: "{^I was asking that rhetorically!^}" },
    { n: "He lay on it. Of course he lay on it." },
    { n: "He lay on it with his cap over his face and his arms crossed on his chest like a vampire in a film, and Hyein buckled the straps over him with her mouth full of pins, and Hanni took the front loops and Haechan took the back, and Akihiko the middle on one side and Solar the middle on the other, and on Hanni's count of three they lifted.", sfx: 'buckle' },
    { n: "It held. The canvas went taut and the stitches stood up red along the seams and held, every one, and Junpei rose off the lounge floor in a long smooth lift and hung between them, swaying a little, a meter off the ground." },
    { ifFlag: 'dead.shinjiro', then: [
      { n: "Akihiko had the loop wound twice round his wrist instead of in his fist. His hands didn't close anymore, not since October; he'd worked it out without a word, and Hyein had watched him do it and, without a word either, sewn the next loop on his side a little longer." }
    ] },
    { s: 'junpei', f: 'happy', t: "Oh. Oh, that's nice. Oh, this is actually really nice. Is this what it's like? Being carried? Nobody's carried me since I was like four." },
    { s: 'hanni', f: 'neutral', t: "Stairs. We're doing the stairs. Akihiko-senpai, you're backward. Walk backward. I'll tell you when." }, // Dec 12 2026 (review)
    { n: "They carried him up the stairs.", sfx: 'steps-wood' },
    { n: "All the way to the second-floor landing and back down, Hanni calling every step, *one, and down, and one*, Akihiko walking backward with his eyes on Hanni's face and not on his feet, Haechan at the back taking the weight on the turn with his jaw set." },
    { s: 'junpei', f: 'happy', t: "This is the life. Hey, careful with the merchandise." },
    { n: "He lay on the stretcher the whole way with his cap over his eyes and his arms crossed, swaying. And on the turn at the landing, more quietly, to the underside of his cap:" },
    { s: 'junpei', f: 'neutral', t: "...Is this what it's like being dead? It's kind of peaceful." },
    { n: "Nobody laughed. Solar felt the stretcher stop. Felt the other three stop, at once, on the stairs, the canvas going still between their hands." },
    { n: "Junpei pushed his cap up off his face. He looked up at them. His face went red to the ears." },
    { s: 'junpei', f: 'sad', t: "...That was a bad one. Sorry. That was a really bad one. Put me down. I'm good. It works. It's a great stretcher. Put me down." },
    { n: "They put him down. Very gently. On the lounge floor where they'd started. He unbuckled himself and got off it and stood looking at it with his cap in his hands." },
    { n: "Aigis had been watching from the end of the couch. The whole time. She stood up now and came and looked down at the stretcher too, at the red stitches, and then at Hyein." },
    { s: 'aigis', f: 'neutral', t: "I'm a hundred and twenty-two kilograms. If you want to know whether it will hold the most anyone could weigh, I would be a better test than Junpei. I would like to be the test. I would lie very still." },
    { n: "Hyein looked up at her from the floor with the shears in her hand. For a second something happened in her face that Solar didn't have a name for. Then it was gone." },
    { s: 'hyein', f: 'neutral', t: "No." },
    { s: 'aigis', f: 'neutral', t: "It would be a more accurate—" },
    { s: 'hyein', f: 'serious', t: "No. You're not lying on one of these. Not to test it. Not for anything. Ever. Okay? Go and sit on the couch." },
    { n: "Aigis looked at her for a long moment. Then she went and sat on the couch, at the very end of it, the end nearest Hyein, with her hands folded on her knees, and watched her sew." },
    { place: 'Iwatodai Dorm · Lounge', time: 'Evening', bg: 'iwatodaidorm-livingroom-night-autumn', music: 'tender', soft: true },
    { n: "By seven there were three. Rolled, tied with Hanni's knots, stacked by the front door against the wall under the coat hooks where the fathers' borrowed coats hung, three long gray rolls with red stitching showing at the ends. Koromaru had lain down across them. Nobody had asked him to." },
    { n: "Hanni had taken the rota upstairs. She'd said *I'm going to go and think about how to say it to Mitsuru*, in the voice of someone who'd already thought about it a great deal, and Solar had watched her go up the stairs with the paper in her fist and her shoulders set, and thought she wouldn't want to be Mitsuru tomorrow." },
    { n: "Hyein was still on the floor. Alone, now, with Solar. She had one of the handles in her lap, a length of Hanni's taped rope, and she was sewing something onto the inside of it, where your palm would go, a strip of white cotton tape. In red thread. Letters." },
    { s: 'hyein', f: 'neutral', t: "Names. One on each. So they know whose it is. So when they wake up and they're being carried they've got something with their name on it in their hand. My mom used to sew my name in my coats. In red. So I'd always find them." },
    { n: "She'd done the first. *SOLJI.* Even, tight, beautiful, each letter's stitches so small you'd have needed to put your face to it to see them. And the second. *MISEON.* She held up the third handle with the white tape on it, blank." },
    { s: 'hyein', f: 'neutral', t: "I don't know hers. Your— the Seoul one. Mrs. Kim. Everybody calls her Mrs. Kim. Mr. Kim calls her yeobo. I can't sew yeobo on it, she'd hate it. What's her name?" },
    { n: "Solar opened her mouth." },
    { n: "Nothing came out of it for a second. She knew it. Of course she knew it. She'd seen it on a hundred forms, on the shoe rack in the hall, on the envelopes in the kitchen drawer in a house on a hill." },
    { n: "She'd never once said it out loud. Not in that life. You didn't say your mother's name. You said *Eomma*, you said *Mom*, and the name sat somewhere behind that word like a room you'd never been in, in your own house." },
    { s: 'solar', f: 'neutral', t: "...{.Soyeon.}." },
    { n: "It sounded strange in the lounge. Strange in her mouth. Like a word in a language she was only just learning she spoke. Hyein looked at her, and didn't say anything about it, the way Hyein knew not to; and bent her head, and threaded the needle, and began, in red, *S*." },
    { flag: 'eqx-bt-stretcher-names' },
    { choose: [
      { t: "(Hold the tape taut for her while she sews.)", flag: 'eqx-bt-hyein-canvas', then: [
        { n: "She took the end of the handle and held the white tape flat and tight between her two hands, and Hyein sewed it without looking up, *S, O, Y*, the needle going in and out a millimeter from Solar's thumb and never once touching it." },
        { s: 'hyein', f: 'neutral', t: "Thanks. Hold still. You've got good still hands. Nobody tells you that, I bet." }
      ] },
      { t: "You don't have to go down there, you know. Nobody would think less of you.", flag: 'eqx-bt-hyein-dont-go', then: [
        { n: "Hyein didn't stop sewing. *Y. E.*" },
        { s: 'hyein', f: 'neutral', t: "I know I don't. That's why I'm going." },
        { s: 'hyein', f: 'serious', t: "Somebody stood at my door in April and said it's Mom and I nearly opened it. I've been waiting all year to carry somebody's actual mom home. I'm not giving that to anyone." }
      ] },
      { t: "She'd hate how good these are. She'd look for a mistake for an hour.", flag: 'eqx-bt-hyein-hate', then: [
        { n: "Hyein laughed. Out loud, surprised, with the needle in her teeth. It was the first time she'd laughed all day." },
        { s: 'hyein', f: 'laughing', t: "Good. Let her look. She won't find one. I'm going to make her so annoyed." }
      ] }
    ] },
    { n: "When the last letter was done she bit the thread off and tied it and turned the handle over and looked at it in the lamplight, all three names, red on white, and then she rolled the third stretcher up with the handle inside where you couldn't see it, and tied it, and put it on the stack by the door with the others, and Koromaru lifted his head and let her, and put it back down." },
    { n: "She stood there a moment with her hands empty. Then she put them in the pockets of her cardigan, and Solar saw, because she was looking, that they were shaking; and that Hyein had seen her see; and that neither of them was going to say anything about it, tonight, or tomorrow, or ever, probably." },
    { s: 'hyein', f: 'neutral', t: "They'll hold. I tested them on Junpei." }
  ] },

  { id: 'eqx-bt2-last-fruit', date: '11/21', slot: 'evening', consumes: true, title: 'one for whoever comes looking', place: 'The Oka Boarding House · Gate', time: 'Evening',
    cast: { solar: 'Solar', haechan: 'Haechan', mrsoka: 'Mrs. Oka' },
    scene: [
    { bg: 'eqx-oka-gate-winter-dusk', music: 'badfeeling' },
    { n: "They hadn't meant to go past the boarding house." },
    { n: "They'd been at the guesthouse, the two of them, bringing Mark back a sweater he'd left in the lounge, and they'd walked back along the river because the river was the long way and the long way was the only way either of them wanted to go home the night before a full moon; and the river street went past the gate, and the gate was open, and Mrs. Oka was up the tree." },
    // CG: eqx-persimmon-tree — (97C, Dec 28) up in the tree
    { cg: 'eqx-persimmon-tree' },
    { n: "Up a ladder in it. A wooden one, old, splayed at the bottom, set against the trunk of the persimmon where it leaned over the wall toward the street, and Mrs. Oka on the fourth rung from the top with a basket hooked over one arm, small and gray against the last of the light, reaching into the branches." },
    { n: "The tree was nearly bare. The leaves had come down in the first week of the month all at once, the way persimmon leaves do, in one red night, and now there was only the fruit. The last of it." },
    { n: "Hanging on the black branches against the dusk like lamps somebody had forgotten to turn off, dark orange, gone soft, so ripe they'd started to sag on their stems." },
    { n: "Under the tree, the well, with its heavy stone cap." },
    { s: 'mrsoka', f: 'happy', t: "Oh! It's you two. Isn't that lucky. Isn't that lucky, I was just thinking I needed a pair of young hands." },
    { n: "Solar's feet had stopped on the pavement. Haechan's had stopped a half step after hers, the way they did now. She felt him come up beside her and put his shoulder just behind hers, between her and the gate, without seeming to." },
    { s: 'mrsoka', f: 'neutral', t: "This old ladder. It wobbles. I've been up and down it all afternoon and every time it wobbles worse. Would you hold it for me, son? Just hold it steady. Don't let go till I'm down." },
    { n: "She was looking at Haechan. Down through the branches, her small face crinkled up, kind, her gloved hand on the rung. *Son.* She'd called Taejoon *Mr. Lee* for three months. She'd called Solar *child*. She'd never once called Haechan anything." },
    { n: "Haechan didn't move. Solar felt him not move. It was the stillest she'd ever felt him be, standing up." },
    { choose: [
      { t: "(Go through the gate yourself. Hold the ladder.)", flag: 'eqx-bt-ladder-solar', then: [
        { n: "She went in before he could. Through the gate and across the garden, three steps, four, under the branches, and put her two hands on the ladder's rails, the old wood cold and gritty under her palms, and braced her feet." },
        { s: 'mrsoka', f: 'happy', t: "Oh, you. Always you, isn't it. Always the first to help." },
        { n: "Above her the ladder creaked. A gloved hand reached past her into the branches. A soft fruit came free of its stem with a sound like a kiss.", sfx: 'creak' },
        { n: "Solar held the ladder and looked at the rung in front of her face and didn't look up, and didn't look down at the well beside her feet, and didn't look at anything." },
        { n: "Behind her, at the gate, Haechan stood in the open gateway with his hands at his sides and didn't come one step further in, and didn't take his eyes off her for one second." }
      ] },
      { t: "(Let him decide. Say nothing.)", flag: 'eqx-bt-ladder-hc', then: [
        { n: "She didn't say anything. It wasn't hers. She stood on the pavement and let it be his." },
        { n: "He went in. Slowly. Through the gate and across the garden to the foot of the ladder, and put one hand on the rail. One. His left. His right stayed in his coat pocket, closed." },
        { s: 'haechan', f: 'neutral', t: "I've got it, ma'am. I'll hold it till you're down." },
        { n: "A pause. Barely one. He said the rest in the same polite voice, looking at the rung in front of his face, not up." },
        { s: 'haechan', f: 'neutral', t: "Then I'm letting go." },
        { n: "Above him, in the branches, Mrs. Oka laughed, a little, softly, behind her glove, as at a clever child who'd answered a question she hadn't asked yet." }
      ] },
      { t: "Hyuck. Don't. We're going home.", flag: 'eqx-bt-ladder-none', then: [
        { n: "He didn't look at her. He was looking at the ladder. But his hand found her coat sleeve, at the wrist, the way it found it on the stairs in the Well, and held." },
        { s: 'haechan', f: 'neutral', t: "Sorry, ma'am. She says we're late. She's the boss." },
        { s: 'mrsoka', f: 'happy', t: "Oh, she is, isn't she. She always was. Never mind, never mind. I'll manage. I always manage." },
        { n: "She went on picking. The ladder didn't wobble at all." },
        { n: "They should have walked on. Solar's feet stayed where they were, and so did his." }
      ] }
    ] },
    { n: "She came down with the basket full. Dark soft fruit to the brim, heavy, the skins splitting here and there, the smell of them coming off the basket sweet and thick and a little rotten, like something that had been left in a warm room." },
    { n: "At the bottom she took two off the top. One in each gloved hand. And held them out. One to each of them." },
    { cg: null },
    { s: 'mrsoka', f: 'neutral', t: "For tomorrow night. Take them. You'll want something sweet in you, going down so far. All of you will. It's such a long way down to the tree." },
    { n: "The cold went through Solar from the scalp down, all at once, as it had in the nurse's office." },
    { n: "Nobody had said tomorrow night. Nobody had said the tree. Not here. Not anywhere in this town but the command room with the door shut." },
    { n: "Mrs. Oka stood holding out the two persimmons, smiling, waiting, patient, the way she waited at the bottom of steps. And after a long time Haechan put out his hand and took one, and then the other, both, from her gloved palms, carefully, like eggs." },
    { s: 'haechan', f: 'neutral', t: "...Thank you, ma'am." },
    { n: "She looked up at the tree. At the branches, bare now, black against the dark blue, every fruit she could reach gone from them; a few small hard ones left high in the thin twigs, already shriveling, too high to matter; and one more." },
    { n: "At the very top. On the highest branch, too high for any ladder, a single persimmon, the biggest, the ripest, hanging alone against the first star." },
    { s: 'mrsoka', f: 'happy', t: "You always leave one on the tree. Did your mothers teach you that? Somebody's mother always teaches it. You never pick the last one." },
    { s: 'mrsoka', f: 'happy', t: "You leave it {_for whoever comes looking_}." },
    { ifFlag: 'dead.shinjiro', then: [
      { n: "She carried the basket up the path. At the door she turned round, small in the lit doorway." },
      { s: 'mrsoka', f: 'happy', t: "Mr. Edogawa's coming on Tuesday. He likes them soft. I'll save him the softest." },
      { n: "She went in, and knocked twice on her own doorframe from the inside, and shut it.", sfx: ['knock-2', 'door-close'] }
    ], else: [
      { n: "She carried the basket up the path. At the door she turned round, small in the lit doorway." },
      { s: 'mrsoka', f: 'happy', t: "Mr. Edogawa's coming on Tuesday. He likes them soft. I'll save him the softest." },
      { s: 'mrsoka', f: 'neutral', t: "And tell that boy in the coat his stew was lovely. The one he sent in September. I never did get the recipe off him." },
      { n: "She went in, and knocked twice on her own doorframe from the inside, and shut it.", sfx: ['knock-2', 'door-close'] }
    ] },
    { place: 'Iwatodai Dorm · Roof', time: 'Late Night', bg: 'iwatodaidorm-roof-night', music: 'night' },
    { n: "He threw them in the river. She watched him do it. On the bridge at the bottom of the river street, without stopping; he took them out of his coat pockets one at a time and dropped them over the railing, and they didn't splash. They were too soft. They just went into the black water and were gone." },
    { n: "Then he washed his hands at the tap in the dorm's front yard for a long time, with the cold water, and came up to the roof, and sat down beside her against the water tank with his hands still wet and red with the cold, and didn't say anything for ten minutes." },
    { n: "The moon was a night off full. Huge. Low over the bay. Not red, not yet; just white, the ordinary white of an ordinary moon, which Solar had almost forgotten a moon could be." },
    { n: "Tomorrow it would be over the courtyard, over the well, at the lip, Akihiko with his stopwatch. Tomorrow Hanni and Hyein would go down a rope, and the three stretchers with them. Tomorrow." },
    { s: 'haechan', f: 'neutral', t: "...{.She called me son.}." },
    { s: 'solar', f: 'neutral', t: "I heard." },
    { s: 'haechan', f: 'neutral', t: "Nobody calls me that. Abeonim does, here. Over there he never once did. He'd have stood on the stair all night first." },
    { s: 'haechan', f: 'neutral', t: "My mom never did. The other one. Syracuse. Never once." },
    { n: "He looked at his hands. Wet and red. He wiped them on his jeans, slowly, both sides, as if there were something on them he couldn't see." },
    { s: 'haechan', f: 'sad', t: "It sounded so nice. That's the worst part. You know that? I stood under that tree and she said son and for one second I'd have held that ladder till Christmas." },
    { n: "Solar took his hand. It was freezing. She put it inside her coat, under her arm, against her side, where it was warm, and held it there, and he let her, and breathed out.", sfx: 'cloth' },
    { s: 'haechan', f: 'neutral', t: "...In Incheon there's a tree like that. On the hill. Three houses down from your dad's. Every year the old man leaves one at the top. For the magpies, he says. Kkachi-bap. The magpie's share." },
    { s: 'haechan', f: 'neutral', t: "She didn't say magpies." },
    { s: 'solar', f: 'serious', t: "No. She didn't." },
    datingHc([
      { n: "He turned his head and looked at her. The moon on half his face. He had his hand under her arm inside her coat and he didn't take it out; he turned it, so his palm was flat on her ribs, over her heart, through her shirt, and left it there, the cold going out of it into her." },
      { s: 'haechan', f: 'neutral', t: "Tomorrow I'm at the back. With the stretchers. Mitsuru said. I'm carrying." },
      { s: 'haechan', f: 'neutral', t: "So tonight I'm going to be very selfish for about five minutes, and then I'm going to go downstairs and sleep like a responsible adult. Okay? That's the plan. I wrote it down." },
      { n: "He kissed her. Slowly. Against the water tank with the moon on them, his cold hand still on her heart and her hand fisted in the front of his coat, not hurrying, the way you kiss someone the night before something when you've decided not to say it's the night before something." },
      { n: "She felt him smile into it at one point and then stop smiling and just kiss her, harder, and she pulled him closer by the coat and he came." },
      { n: "It wasn't five minutes. Neither of them said anything about that." },
      { n: "When he pulled back it was only an inch. His forehead on hers. His breath warm now." },
      { s: 'haechan', f: 'neutral', t: "...Every world. This one counts too. Don't forget I said that, tomorrow. If anything down there talks to you in my voice and says something else." },
      { flag: 'eqx-bt-roof-kiss' }
    ], [
      { n: "He leaned his head back against the tank." },
      { n: "His hand stayed where she'd put it, inside her coat, against her side, and after a while it stopped being cold, and after a while longer she felt him lean, very slightly, the length of his arm against hers, his shoulder, his weight, the way he leaned on doorframes, the way he'd leaned on the stair beside Taejoon's knee every night in October." },
      { s: 'haechan', f: 'neutral', t: "Tomorrow I'm at the back. With the stretchers. Mitsuru said. I'm carrying." },
      { s: 'haechan', f: 'neutral', t: "If anything down there talks to you in my voice, it's not me. You know that. I'm going to be at the back, sweating, complaining about Hanni's rota. That's how you'll know it's me. I'll be the one complaining." },
      { s: 'solar', f: 'neutral', t: "You're always the one complaining." },
      { s: 'haechan', f: 'happy', t: "See? Easy. Foolproof system." }
    ]),
    { n: "At midnight the hour came. The moon went red all at once, from the edge in, like a drop of ink in water. The bay went red. The roofs. Their hands." },
    { n: "Neither of them looked toward the river, where the tree was, and the one fruit at the top of it, left for whoever came looking." },
    { n: "Solar looked at the moon instead, red and enormous over the bay, the night before the tree, and held his hand inside her coat, and didn't look down at anything. Not the street. Not the river. Not her own face in the dark glass of the roof door when they went in." }
  ] },

  // 12/3: one of these two plays. The first is gated on dead.aigis (the event's own `flag`); if it doesn't apply, dueEvent
  // finds the second in the same slot. If the first plays it consumes the slot and the second never comes due.
  { id: 'eqx-bt2-small-box', date: '12/3', slot: 'after', consumes: true, flag: 'dead.aigis', title: 'the size of a shoebox', place: 'Kirijo Chapel · Tatsumi', time: 'After School',
    cast: { solar: 'Solar', mitsuru: 'Mitsuru', hyein: 'Hyein', hanni: 'Hanni', junpei: 'Junpei', fuuka: 'Fuuka', yukari: 'Yukari', ken: 'Ken', akihiko: 'Akihiko', minji: 'Minji' },
    scene: [
    { bg: 'eqx-kirijo-chapel', music: 'tender' },
    // BG: eqx-kirijo-chapel (in, art batch 205, Nov 29) — a small, plain private chapel on the grounds of a modern research campus at dusk in winter: white walls, pale wooden pews, a tall narrow window of frosted glass, a single low table at the front with a white cloth, a small white box, a framed photograph and white chrysanthemums.
    { n: "The Kirijo chapel in Tatsumi was small and white and very clean, on the far side of the Group's campus from the ward where the mothers had lain for nine days, behind a hedge, down a path of raked gravel that crunched under their shoes so loudly that by the third step everybody was walking on the edges of it." },
    { n: "It was the kind of room the Group built for things it didn't have a department for. White walls. Pale pews, eight of them, four to a side." },
    { n: "One tall window of frosted glass that let in the light of four o'clock in December and made it into nothing, gray, even, no shadows. No crosses, no altar, no Buddha. A table at the front with a white cloth on it." },
    // CG: eqx-shoebox-chapel — (97D, Dec 28) the chapel
    { cg: 'eqx-shoebox-chapel' },
    { n: "And on the table,{|} a box." },
    { n: "That was what Solar would remember. Not the flowers, white chrysanthemums, two vases of them, which somebody from the Group had chosen and which were perfect. Not the photograph. The box." },
    { n: "White wood, plain, its lid closed, the corners joined so finely you couldn't see where. You could have carried it under one arm. You could have put a pair of shoes in it." },
    { n: "Mitsuru had gone down on the Thursday with the divers and the lights and come up after six hours and said nothing about it to anyone. She'd said nothing about it since." },
    { n: "She stood now at the front of the chapel beside the table in a black coat done up to the collar and her hands clasped in front of her, and didn't sit, and didn't look at the box, and looked at each of them instead as they came in, one at a time, the way she'd counted heads in the lounge on the first night of April." }, // Dec 12 2026 (review)
    { n: "The dorm, and the ones who'd gone down, and Minji, because the photograph was hers. That was all. Mitsuru had asked for that and nobody had argued. Fuuka and Yukari in the second pew, holding hands." },
    { n: "Ken in the first, his uniform buttoned to the top, Koromaru not allowed in and lying across the chapel's door outside on the gravel, where they could hear him breathe. Akihiko at the end of the first pew with his hands open on his knees. Junpei behind him. Hanni. Yunjin." },
    { n: "Minji, in the back, without her camera, which nobody had ever seen; she'd left it on the bus. Haechan by the door, standing, because there wasn't a pew he'd sit in, where Solar could see him if she turned her head." },
    { ifFlag: 'dead.shinjiro', then: [], else: [{ n: "Shinjiro against the back wall with his hands in his coat, who'd come in last and would go out first." }] },
    { n: "Hyein in the front pew, at the end nearest the table. In the coat." },
    { n: "The winter coat, buttoned, with the square cut out of the back of it between the shoulder blades, which she hadn't let anybody mend, and the white ribbon round her left wrist, gone gray, knotted with her teeth on the rope, fraying at the ends now, which she hadn't untied." },
    { n: "The photograph was Minji's. Mitsuru had come to the guesthouse for it. Aigis in the front hall of the dorm, in June, on the first morning she wore it, with Hyein's white ribbon new in her hair at the back, in a bow, and her face turned straight to the lens." },
    { n: "Looking right at it. As if she wanted to be sure she'd been got. She looked so pleased." },
    { n: "There was no sutra. There was no priest. The Group didn't have one for this. Mitsuru had asked if anybody wanted to say something, and nobody had answered, and she'd nodded as if that were an answer, and they sat." },
    { n: "They sat for a long time. The gray light didn't change. Outside on the gravel Koromaru shifted and sighed." },
    { n: "Then Junpei got up.", sfx: 'creak' },
    { n: "He went to the front with the frog notebook in his hand. The one with the grid." },
    { n: "He stood in front of the table and opened it to the page, and Solar, from the front pew beside Hyein, could see it." },
    { n: "The names down the side in his scratchy capitals and the dates along the top, April to November, and every box ticked, every morning, in pencil, the ticks getting smaller and neater as the year went on, all the way along every row." },
    { n: "And on one row, every box ticked from April to the twenty-second of November. And then nothing. A row of empty boxes running off the edge of the page." }, // Dec 12 2026 (review)
    { ifFlag: 'dead.shinjiro', then: [
      { n: "Two rows, Solar saw. The other one stopped on the twenty-third of October. He'd left those boxes empty too." }
    ] },
    { n: "He looked at it. He held the pencil over the next empty box for a long time, the way he'd held it at dawn at the lip of the well." },
    { s: 'junpei', f: 'sad', t: "...I don't know what you put. I keep trying to think what you put. There's not a mark for it. I didn't make one. I didn't think I'd need one." },
    { n: "He closed the notebook. He didn't put it on the table. He went back to his pew and put it down on the seat beside him, shut, with his hand on the cover, and kept his hand there for the rest of the hour, and didn't look at anybody.", sfx: 'book-close' }, // Dec 12 2026 (review)
    { n: "Mitsuru spoke at the end. She didn't come to the middle. She stood where she'd stood all hour, by the table, with her hands clasped, and spoke to the box, not to them, in the voice she'd used to read three men's names on the bridge." },
    { s: 'mitsuru', f: 'sad', t: "She asked me once what she was for. In the lab. Before any of you. I told her she was for protecting people. It was the answer my father's people had written down. She said thank you. She said it was a very good answer and she'd try to deserve it." },
    { s: 'mitsuru', f: 'sad', t: "I built her a room with a window so she'd have something to look at that wasn't us. She never looked out of it. She was always looking at the door. To see who'd come in. To see who she'd be for." },
    { s: 'mitsuru', f: 'sad', t: "I should have given her a better answer. I didn't have one. I'm sorry, Aigis." },
    { n: "That was all. She unclasped her hands, and put one of them flat on the lid of the box for a second, the way you'd put your hand on a sleeping child's back to feel it breathe, and took it away." },
    { n: "Hyein hadn't moved the whole hour. When the others got up, slowly, coats, the crunch of the gravel starting outside as Yukari took Ken out to Koromaru, she stayed sitting. Solar stayed with her. Hanni stood at the end of the pew and didn't sit and didn't go, the way she stood at the end of every bed on her rota." },
    { s: 'hyein', f: 'sad', t: "...She'd have asked first. You know? If it was the other way. If I'd gone down and she'd been the one at the top. She'd have stood at the edge and said Hyein, would you like me to come in after you, and waited for me to say yes." },
    { s: 'hyein', f: 'sad', t: "She waited all year to be asked. And the one time it mattered she didn't wait. She just went." },
    { n: "She turned the ribbon on her wrist. Once, round. The frayed ends caught the gray light." },
    { s: 'hyein', f: 'sad', t: "I keep thinking she'd want me to say she did the right thing. I'm not going to. It's the only thing I've got left that's mine to be angry about." },
    { n: "Solar didn't say anything." },
    { n: "Hanni came and sat down, finally, on Hyein's other side, and the three of them sat in the front pew of the white chapel with the box on the table in front of them and the chrysanthemums and the photograph of a girl in a hallway looking straight at the camera, so pleased, so sure she'd been got." },
    { n: "The light in the frosted window went from gray to darker gray to the blue that comes before dark in December, and none of them got up until Mitsuru came back in and turned on the lamps.", sfx: 'switch' },
    { s: 'mitsuru', f: 'neutral', t: "The car will wait. There's no hurry." },
    { s: 'hyein', f: 'sad', t: "...{.Ten more minutes.}." },
    { s: 'mitsuru', f: 'sad', t: "Take twenty." },
    { flag: 'eqx-bt-chapel' }
  ] },

  { id: 'eqx-bt2-faces', date: '12/3', slot: 'after', consumes: true, title: 'never what their faces are doing', place: 'Iwatodai Dorm · Kitchen', time: 'After School',
    cast: { solar: 'Solar', aigis: 'Aigis', 'kim-mom': 'Mrs. Kim', hyein: 'Hyein' },
    scene: [
    { bg: 'iwatodaidorm-kitchen', music: 'tender' },
    { n: "Aigis had stopped reading the street." },
    { n: "Solar noticed on the Friday. She'd noticed the way you notice a clock has stopped: not the stopping, the quiet after. For eight months Aigis had stood at the lounge window at six every morning and taken the street, the whole street, every house, every passer-by, and written the numbers down on the back of a dorm menu in her square hand." },
    { n: "Since Wednesday she hadn't. Since the mothers had come up the dorm steps on Wednesday evening, one at a time, Solji between Jaesang and Jaehyun with nobody touching her back, she'd stopped." },
    { n: "Now she sat at the kitchen table after school with a cup of tea she wasn't going to drink in front of her, very straight, very still, and read the house." },
    { s: 'aigis', f: 'neutral', t: "I'm taking their readings. The three of them. Every hour. Mitsuru knows. I asked her. I said I would like to, and she said yes before I'd finished, which she has never done before." },
    { s: 'solar', f: 'neutral', t: "And?" },
    { n: "Aigis looked at the ceiling. Up through it. Toward the third floor, and the fourth, and back down again to the lounge, to the armchair where Mrs. Kim slept sitting up because she wouldn't lie down. Her eyes moved a little, the way eyes move reading a line of print." },
    { s: 'aigis', f: 'neutral', t: "Mrs. Lee is laughing. Upstairs. Junpei is telling her about the betting book. She is laughing very well, the way she laughs at parties, Jaehyun says. Her heart is frightened. It's going a hundred and four. It's frightened of the door behind her, which Junpei is standing in front of. She hasn't looked at it once. Her heart has looked at it the whole time." },
    { s: 'aigis', f: 'neutral', t: "Mrs. Lee, the other one. Miseon-ssi. She's at the sink in the third-floor bathroom, washing a cup that's already clean. She's perfectly calm. Her face is perfectly calm. Her heart turns over every time she turns the ring. I can hear it turn. Once round. Once over." },
    { n: "She said it the way she said everything, level, accurate, as if she were reading out the weather. But her hands had come together on the table round the cup she wasn't going to drink, and were holding it." },
    { s: 'aigis', f: 'neutral', t: "And Mrs. Kim tells everyone she isn't tired. Her heart is the most tired heart in this building. It's more tired than Akihiko's after he runs the bridge." },
    { s: 'aigis', f: 'neutral', t: "None of them is ever doing what her face is doing. Not once. Not for one reading. I've taken sixty-one." }, // Dec 12 2026 (review)
    { n: "She looked at Solar. And her face did something that Solar had seen it do perhaps three times in two years. It didn't smile. It came apart at the edges, very slightly, the way a held thing comes apart when you finally put it down." },
    { s: 'aigis', f: 'sad', t: "In October I read a kitchen with nobody in it who had a heart. And a small woman who came out of it whose heart did exactly what her face did, every time, to the beat. I've been carrying that number for seven weeks. Seventy-two. I didn't know where to put it down." },
    { s: 'aigis', f: 'neutral', t: "These are people. Their hearts are never what they look like. They're alive." },
    { s: 'aigis', f: 'neutral', t: "I wanted to say it to someone who'd know what I meant." },
    { s: 'solar', f: 'tender', t: "...I know what you mean.{|} I do." },
    { n: "Footsteps on the stairs. Slow. Somebody coming down one step at a time with a hand on the wall.", sfx: 'steps-wood' },
    { n: "Mrs. Kim, in a cardigan of Mitsuru's that was too long in the sleeves and too narrow in the shoulders, with her short hair flat on one side from the armchair." },
    { n: "She'd come down from the bathroom on the third floor because she refused to use the one by the lounge, which she said was Junpei's, and she came into the kitchen as if she owned it, which she had, Solar realized, from about eleven o'clock on the first day." },
    { s: 'kim-mom', f: 'neutral', t: "Who made this tea. It's stewed. It's been sitting. Who leaves tea sitting." },
    { s: 'aigis', f: 'neutral', t: "I did, Mrs. Kim. I'm sorry. I wasn't going to drink it." },
    { s: 'kim-mom', f: 'neutral', t: "Then why make it? Hm? Why make tea you're not going to drink?" },
    { n: "Aigis looked at the cup between her hands. She looked at it for a long time, so long that Mrs. Kim stopped with the kettle in her hand and looked at her too." },
    { s: 'aigis', f: 'neutral', t: "...So I'd have something to hold while I listened. I think. I didn't know that until you asked." },
    { n: "Mrs. Kim put the kettle down. She came round the table, slowly, a hand on the back of each chair as she passed it, the way she walked now, and stood beside Aigis, and looked down at her.", sfx: 'pot' },
    { n: "At the white ribbon at the back of her head, in its bow, which Hyein retied for her every morning in the front hall, until it sat right." }, // Dec 12 2026 (review)
    { n: "Then she put one hand on top of Aigis's head. Just for a second. Brisk. The way you'd check a child for a fever on your way past, without stopping, without making anything of it." },
    { s: 'kim-mom', f: 'neutral', t: "Hm. You're cold. You're all cold in this house. Nobody eats properly. I'll make it again. Fresh. You'll hold that one instead." },
    { n: "She went back to the kettle. Aigis sat very still under the place where the hand had been." },
    { n: "Hyein came in from the hall at the end of it, with her sewing bag and a tape measure round her neck, and stopped in the doorway, and looked at the three of them." },
    { n: "Mrs. Kim at the stove refilling the kettle and complaining at it under her breath in Korean, and Solar at the table, and Aigis sitting bolt upright with both hands round an empty cup and her face doing something nobody had a word for yet." },
    { s: 'hyein', f: 'neutral', t: "...What happened? Something happened. What did I miss?" },
    { s: 'aigis', f: 'neutral', t: "Mrs. Kim checked me for a fever. I don't have one. I don't think I can have one." },
    { s: 'aigis', f: 'happy', t: "I would like her to do it again. I'm not going to ask. I think it only counts if nobody asks." },
    { n: "Hyein looked at her.{|} Then at Solar." },
    { n: "Then she came in and sat down on Aigis's other side and put her sewing bag on the table and left it at that, and Mrs. Kim put three cups down in front of them, fresh, hot, without asking who wanted one.", sfx: 'bag' },
    { n: "Aigis held hers in both hands, and listened to the house, all of it, every heart in it doing something its face wasn't, and didn't write a single number down." },
    { flag: 'eqx-bt-mothers-read' }
  ] }

);
}
