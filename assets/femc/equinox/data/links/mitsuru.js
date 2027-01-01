/* Persona 3: Equinox · Mitsuru Kirijo · III The Empress. Link data (femc-equinox-game.html). Format: link fields in
   assets/femc/game/core.js ("Links" header), scene lines in assets/femc/game/scene.js.
   Written: ranks 1–8 (ranks 1–2 from 4/13; her home is Tuesday and Thursday evenings, so 4/13 itself). Rank 3 (from 6/8: the terrace, the bridge, the
   command room; branches on eqx-mitsuru-watch, eqx-stage, eqx-last-grain) records her ask: tally asks.mitsuru (+ cakes / choose).
   Ranks 4–6 written (Nov 16): rank 4 (after 7/8, Tue/Thu evening: the terrace, then the Group's waterfront lot, then the dorm
   steps; branches on ifEvent eqx-tanabata and ifChoice asks.mitsuru) sets eqx-mitsuru-key (Solar takes the bike's spare key).
   Rank 5 (after 8/27, so 8/31 at the earliest: the terrace with Mr. Ishida, then the bridge home; reads eqx-mitsuru-key,
   ifEvent eqx-incheon, ifChoice asks.mitsuru) sets eqx-mitsuru-bag (Solar carries Ishida's konpeito up to her stair).
   Rank 6 (after 9/28: the terrace five days after the bridge, Moonlight Bridge, the lounge; reads eqx-mitsuru-bag,
   eqx-mitsuru-watch, eqx-hanne-reported, eqx-mitsuru-pending) sets eqx-floor-mitsuru (her ask floor in the Well).
   Ishida speaks by plate with his own faces in rank 5 (`ishida`, the ifBefore 9/23 branch, where he is at the table);
   from rank 6 on he is only quoted. Nothing reads the new flags yet.
   Ranks 7–8 written (Nov 16, round 3): rank 7 (after 10/28, Thursday: the terrace in the first cold rain, a noodle stall
   under the monorail, the dorm stairs; branches on dead.shinjiro, dead.aigis / ifBefore 11/22, ifEvent eqx-1122,
   eqx-mitsuru-key, eqx-mitsuru-drawer-key) sets eqx-mitsuru-drawer-key (Solar takes the key to the drawer with the eleven-page
   plan in it) and eqx-mitsuru-noodles (cosmetic). Rank 8 (after 12/7, Tuesday: the terrace in frost, her ask floor in the
   Well in the red, the command room where she sleeps since giving her room to the Kims; reads ifChoice asks.mitsuru,
   eqx-mitsuru-pending, -watch, -noodles, -drawer-key, dead.*, ifEvent eqx-persimmon) sets one of eqx-mitsuru-floor-signed
   (Solar signs the form under *stay*: tally cakes +1), eqx-mitsuru-floor-pending (only with eqx-mitsuru-pending: she stamps
   it PENDING: choose +1) or eqx-mitsuru-floor-hers (the pen to Mitsuru, who doesn't sign: choose +1); then
   eqx-floor-mitsuru-seen, and eqx-mitsuru-stayed-up (cosmetic). Mitsuru resets the father's watch to the right time in
   rank 8 on every branch. Cast adds ken (rank 7's stairs). Nothing reads the new flags yet.
   Ranks 6–10 and afterMax: the terrace waiter (cast waiter) and the noodle stall's owner (cast noodle-man) speak by
   plate, no portrait; Fuuka speaks on the comms in rank 8; the floor's own voice stays in narration italics on purpose.
   Shape: the stub fields from assets/femc/equinox/data/links.js (this file wins over the stub, core.js indexLinks).
   Solstice's ranks are shared memory here (the list, the spare helmet, the PENDING stamp); nothing reads Solstice link standing.
   Flags this file sets: eqx-mitsuru-pending (rank 1: Solar stamps the blank form PENDING). Nothing reads it yet.
   Rank 2 (after 4/22): reads eqx-supper-stayed / eqx-supper-mine (story-act1 4/16) for Solar's figures; sets eqx-mitsuru-watch
   (Solar wears the loaned watch); ifAfter 4/29 for Mr. Tanabe. Nothing reads the new flag yet.
   Ranks 9–10 written (Nov 20, round 5): 9 'page nine' (after 1/11), 10 'residents may' (MAX, after 2/22) and two afterMax. [INVENTED]: Miseon knitted Mitsuru gray gloves (uneven thumb); the plan was v.14; page nine is the residents list; it's burned in an oil drum at the Kirijo lot (the Group's new driver brought it); the renewal's TERM box filled by asks.mitsuru / PENDING (she borrowed Solar's stamp in December) / left blank; three new house rules (no lock before midnight, forty keys on a hook board by the shoe shelf, tell one other person); the breakwater on the far side of Port Island she visited at fourteen; Junpei wrote IT'S HER CALL on the command room door (her-call path). Sets eqx-mitsuru-plan-burned / -page-nine, eqx-mitsuru-term-year / -blank / -pending, eqx-mitsuru-ride. CG comments: eqx-page-nine, eqx-term. */
(window.FEMC_GAME_LINKS ||= []).push({
  id: 'mitsuru', name: 'Mitsuru Kirijo', short: 'Mitsuru', arcana: 'Empress', numeral: 'III', from: 'Persona 3', kind: 'sees',
  romance: null, starts: '4/8', lodging: 'dorm',
  home: { area: 'portisland', spot: 'Café Terrace', slot: 'evening', days: [2, 4],
          hint: 'Tuesday and Thursday evenings, on the café terrace by Port Island Station, between lectures and the Group.' },
  approach: "On the café terrace by Port Island Station, under the only patio heater that's on, Mitsuru has two folders open, a cup of black coffee going cold, and a pen held like it's about to sign something important.", // Dec 13 2026 (Kat's answers) (the map hint names people Solar already knows)
  cast: { ken: 'Ken', ishida: 'Ishida', waiter: 'Waiter', 'noodle-man': 'Stall Owner' },
  ranks: [
    { after: '4/13', title: '1: pending', place: 'Port Island Station · Café Terrace', time: 'Evening', music: 'city', scene: [
      { bg: 'eqx-cafe-terrace-evening' },
      // BG: portisland-cafe-terrace-evening — a small café terrace beside a busy station in the blue hour of a spring evening, a few metal tables, one tall patio heater glowing orange, commuters streaming past the railing, the monorail lit up overhead.
      { n: "The café by Port Island Station put its tables out on the terrace in April whether April wanted them or not, and at half past six there was nobody sitting at them but one woman in a gray suit, under the only patio heater that had been switched on, with two folders open in front of her and a cup of black coffee that had stopped steaming some time ago." }, // Dec 13 2026 (Kat's answers) (her days are Tuesday and Thursday)
      { n: "Mitsuru had told everyone at breakfast that she had a seminar until six. Solar had asked, very casually, where she went after. Mitsuru had looked at her over the rim of her cup for exactly as long as it took to decide whether that was a question she wanted asked, and said, the terrace by the station, Tuesdays and Thursdays, in a voice that made it sound like a meeting room number." },
      { n: "The commuters went past the railing in a long gray river, heads down, and the monorail went over all of them with its windows lit, and the heater ticked. Mitsuru didn't look up when Solar pulled out the other chair. She turned one of the folders over, face down, with two fingers, the way you'd turn over a card you didn't want read.", sfx: 'tick' },
      { s: 'mitsuru', f: 'neutral', t: "You're early. I said six forty-five." },
      { s: 'solar', f: 'neutral', t: "You said Tuesdays." },
      { s: 'mitsuru', f: 'neutral', t: "...I did. That was imprecise of me." },
      { n: "She raised two fingers at the window without looking, and a waiter who had clearly been warned about her came out at once with a second cup, and Mitsuru said thank you to him in a way that made him stand up straighter, and he went back in looking like he'd been decorated." },
      { choose: [
        { t: "(Look at the folder she turned over.)", notes: 2, then: [
          { n: "She looked at it. Mitsuru watched her look at it, and put her hand flat on top of it, not hurriedly, the way you'd rest your hand on a dog's head to keep it lying down." },
          { s: 'mitsuru', f: 'serious', t: "Group business. Not interesting. Drink your coffee." }
        ] },
        { t: "How's university?", notes: 3, then: [
          { s: 'mitsuru', f: 'neutral', t: "Very orderly. They give you a syllabus on the first day and everything on it happens on the date it says." },
          { s: 'mitsuru', f: 'neutral', t: "I find it restful. I sit in the third row and take notes on corporate governance and nobody in the room has ever been inside a coffin." },
          { n: "She said it so evenly that it took Solar a second to hear it was a joke, and by then Mitsuru was drinking her cold coffee as if she hadn't made one." }
        ] },
        { t: "You missed your seminar again, didn't you.", notes: 2, then: [
          { s: 'mitsuru', f: 'neutral', t: "I attended the first forty minutes. Then the Group telephoned." },
          { s: 'mitsuru', f: 'serious', t: "It telephones a great deal this year." }
        ] }
      ] },
      { n: "Up close she looked like she'd been awake since April. Not untidy. Mitsuru didn't know how to be untidy. But there was a ledger at her elbow under the folders, the cloth-bound one from the lounge, and Solar could see the edge of the page it was open at, columns ruled by hand, and the columns had gone on past where the printed lines stopped, down into the margin, in smaller and smaller writing.", sfx: 'page' },
      { s: 'mitsuru', f: 'neutral', t: "Beds." },
      { n: "She said it the way other people said *hello*, and turned the ledger round so Solar could read it." },
      { s: 'mitsuru', f: 'neutral', t: "The dorm has twenty-two, if we use the study room and Hanni stops sleeping in the hall. The guesthouse has eleven rooms. The Group owns a building in Tatsumi with forty more that we'll never need, and I've had it aired anyway." },
      { s: 'mitsuru', f: 'serious', t: "And the boarding house has eight. Upstairs. Made up." },
      { n: "She tapped the last line with her pen. Under the number she'd written, in her small neat hand, *cups (8), upside down, on trays*, and underlined *cups* twice." },
      { s: 'mitsuru', f: 'serious', t: "I didn't order cups. I didn't order anything. I didn't sign the lease. The lease was signed when I arrived, on the Group's paper, with the Group's seal, and the seal is genuine, the same way the school's stamp on your form is genuine." },
      { s: 'mitsuru', f: 'neutral', t: "I've had three offices look for whoever drafted it. Legal. Property. My father's old secretary, who is retired and furious with me. Nobody drafted it. It was in the file." },
      { choose: [
        { t: "Somebody's expecting more people.", notes: 3, then: [
          { s: 'mitsuru', f: 'serious', t: "Yes." },
          { n: "She didn't add anything. She didn't have to. She'd been doing this sum since two in the morning on the seventh, Solar thought, standing in the lounge counting heads, and then counting beds, and finding that the beds came out ahead." }
        ] },
        { t: "Mrs. Oka seemed kind.", notes: 2, then: [
          { s: 'mitsuru', f: 'neutral', t: "She was. Extremely. She remembered how I take my coffee and I'd told her once." },
          { s: 'mitsuru', f: 'neutral', t: "I find I can't hold that against anyone. I've tried. It's a very small thing to be suspicious of a woman for." }
        ] },
        { t: "(Count the beds again yourself.)", notes: 2, then: [
          { n: "She ran her finger down the column. Twenty-two, eleven, forty, eight. She added them, and then added the people at breakfast, and the guesthouse, and Shinjiro on the ward, and came out with a number she didn't like, and looked up, and Mitsuru was watching her with the expression of someone who'd come out with the same one." },
          { s: 'mitsuru', f: 'neutral', t: "Yes. I know. I've done it eleven times." }
        ] }
      ] },
      { s: 'mitsuru', f: 'neutral', t: "Did you notice that {!there's no clock in that house!}?" },
      { s: 'solar', f: 'surprised', t: "...No." },
      { s: 'mitsuru', f: 'serious', t: "I was there forty minutes on Friday. I checked my watch at the gate on the way in and on the way out. It said I'd been there two hours." },
      { s: 'mitsuru', f: 'neutral', t: "I've had the watch serviced. {_There's nothing wrong with the watch._}" },
      { n: "The heater ticked. A train came in below them and let out its people, and they streamed past the railing in their coats, and a child on a woman's hip looked over her shoulder at Mitsuru's table with great seriousness all the way to the stairs.", sfx: 'tick' },
      { n: "Mitsuru drew the face-down folder back toward her, and for a while she didn't say anything, and Solar saw her decide something, the way she'd always decided things, all at once, with a small straightening of the spine. She turned it over." },
      { n: "It was a hospital form. Tatsumi Memorial's crest, a typed name, *Hata*, a date, Saturday, and a box marked *cause*, and in the box, in somebody's tidy medical hand, *cerebrovascular accident*. And at the bottom, under *for the Kirijo Group*, a signature Solar knew, because she'd watched it get signed on council papers for a whole year." },
      { s: 'mitsuru', f: 'sad', t: "The Group pays for that ward. When something happens on it, I'm asked to sign that the Group has been informed. That's all it is. It's a formality." },
      { s: 'mitsuru', f: 'serious', t: "I read the attending physician's notes before I signed. I always read everything. It's a failing." },
      { s: 'mitsuru', f: 'serious', t: "He weighed less than his pajamas should have, Solar. That's the sentence in the notes. The doctor crossed it out afterward. I could still read it." },
      { n: "She closed the folder. She did it gently, the way you'd close a door on someone sleeping." },
      { s: 'mitsuru', f: 'sad', t: "I signed it. A stroke. It's what the doctor wrote, and he's a doctor, and I'm a nineteen-year-old in a borrowed office. And Shinjiro won't sleep in the red, and I signed it anyway." },
      { choose: [
        { t: "You didn't do anything wrong.", notes: 2, then: [
          { s: 'mitsuru', f: 'neutral', t: "I know. That isn't the same as having done something right. My father taught me the difference. It's the only thing he taught me that I'd like to forget." }
        ] },
        { t: "(Put your hand on the folder. On top of hers.)", notes: 3, then: [
          { n: "She put her hand on the folder, on top of Mitsuru's, which was cold, colder than the evening, as if she'd been holding it flat on that folder since before Solar sat down. Mitsuru looked at their two hands for a long moment and didn't move hers." },
          { s: 'mitsuru', f: 'sad', t: "...Thank you. That's not a thing I'm good at being given." },
          { s: 'solar', f: 'neutral', t: "I know." }
        ] },
        { t: "What did the doctor think it was?", notes: 2, then: [
          { s: 'mitsuru', f: 'serious', t: "He thinks it was a stroke. He thinks so very firmly. He thought so firmly enough to cross out the other sentence." },
          { s: 'mitsuru', f: 'neutral', t: "People are very good at thinking firmly. I'm one of them. It's how I've been sleeping." }
        ] }
      ] },
      { ifAfter: '4/29', then: [
        { s: 'mitsuru', f: 'sad', t: "I signed another one. On the twenty-ninth. Mr. Tanabe. *Cardiac.* I didn't read the notes that time. I want you to know I didn't read them." },
        { s: 'mitsuru', f: 'sad', t: "It's the first thing in my life I've ever signed without reading. I keep thinking it should feel worse than it does. That's what frightens me." }
      ] },
      { n: "She put the hospital folder under the other one. Then she took something out of her jacket pocket and set it on the table between their cups, on the metal, with a small precise click.", sfx: 'set-down' },
      { n: "A wooden stamp. Small, the handle worn pale. Solar didn't need to turn it over." },
      { s: 'mitsuru', f: 'neutral', t: "You left it in the drawer of your desk. With your handbook and a pen that didn't work." },
      { s: 'mitsuru', f: 'neutral', t: "The helmet's in my closet. I checked on the seventh, at four in the morning, with a torch, like a burglar. The engraving's still there. Your name." },
      { s: 'mitsuru', f: 'neutral', t: "Akihiko lost his stopwatch. Things of ours stayed. Things of yours stayed where you'd left them, as if they'd been told to wait. I don't know what that means. I've written it down." },
      { choose: [
        { t: "You kept them.", notes: 3, then: [
          { s: 'mitsuru', f: 'neutral', t: "I kept the room. The things were in it. That's not sentiment, it's housekeeping." },
          { n: "She said it in exactly the voice she'd used, a year ago, to say *it isn't a kidney* about a helmet, and Solar watched her hear that, and not take it back." }
        ] },
        { t: "(Pick up the stamp. It's lighter than you remember.)", notes: 2, then: [
          { n: "She picked it up. It was lighter than she remembered, or her hand was older. The ink pad was long dry. There was still red in the letters, down in the grooves, where it had never quite washed out." }
        ] },
        { t: "You checked at four in the morning?", notes: 2, then: [
          { s: 'mitsuru', f: 'surprised', t: "...It was a long night. I wanted to know what I was responsible for." },
          { s: 'mitsuru', f: 'neutral', t: "It turned out to be a helmet. I found that very reassuring. I sat on the closet floor for some time." }
        ] }
      ] },
      { n: "Then she opened the thin folder. The one Solar had seen in her hand on the eighth outside the faculty office, or its twin. One sheet. A Kirijo Group form, not the school's, typed and blank, and at the top in English and Japanese, *Residency (Port Island)*, and a row of boxes waiting." },
      { s: 'mitsuru', f: 'neutral', t: "This is a form. It has a box for a surname. It has a line for a signature, and the signature has to be yours." },
      { s: 'mitsuru', f: 'serious', t: "I'm not asking you to fill it in. I want that understood. I had it drawn up because somebody else drew up your enrollment form, and I would very much like the next piece of paper with your name on it to have been drawn up by someone who knows you." },
      { s: 'mitsuru', f: 'neutral', t: "It will sit in my folder. That's all. The offer from last year stands, and the form is where it stands now. That's housekeeping too." },
      { n: "She said it plainly. She said everything plainly. But she had squared the sheet against the edge of the folder three times while she said it, and the third time her thumb had stayed on the surname box, flat, as if it might move." },
      { choose: [
        { t: "(Ink the stamp on the dregs of the coffee. Stamp the form PENDING.)", notes: 3, flag: 'eqx-mitsuru-pending', then: [
          { n: "She tipped her cup, wet the dry pad of the stamp in the last cold mouthful of coffee, and pressed it once, square, in the empty surname box. It came out brown instead of red, faint, but legible. *PENDING.*" },
          { n: "Mitsuru looked at it for a long time." },
          { s: 'mitsuru', f: 'surprised', t: "...That's coffee." },
          { s: 'solar', f: 'happy', t: "It's what we had." },
          { s: 'mitsuru', f: 'happy', t: "It's a legal document, Solar. You've stamped a legal document with a beverage." },
          { n: "She didn't blot it. She slid the form back into the folder very carefully, so the stamp wouldn't smudge, and closed it, and kept her hand on it, and Solar saw the corner of her mouth fail, for a second, to stay where she'd put it." }
        ] },
        { t: "Leave it in your folder. I'll know where it is.", notes: 3, then: [
          { s: 'mitsuru', f: 'neutral', t: "Good. That's where it'll be." },
          { s: 'mitsuru', f: 'neutral', t: "Somewhere you'll know if it moves." }
        ] },
        { t: "What would you put in the box?", notes: 2, then: [
          { s: 'mitsuru', f: 'serious', t: "Nothing. That's the point of it being your form." },
          { n: "She closed the folder. Then, a moment later, as if it had been pulled out of her by a hook, very quietly, to the folder and not to Solar:" },
          { s: 'mitsuru', f: 'sad', t: "...I'd stamp it myself. You know I would. I'm not saying that. I've said it once. Saying it twice would be asking." }
        ] }
      ] },
      { place: 'Port Island Bridge', time: 'Evening', bg: 'eqx-port-island-bridge-night', soft: true },
      // BG: port-island-bridge-night — the long road bridge from Port Island back across the bay at night, seen from the road, streetlamps in a row, the lit town on the far shore and the dark river mouth below.
      { n: "She had the motorcycle in the station's staff lot, which the station certainly didn't allow, and the spare helmet was strapped to the back of it, and she held it out to Solar at arm's length, the way she always had, as if it might bite. Inside the shell, small and neat, where nobody but the person wearing it would ever see, was a single word." },
      // CG: eqx-mitsuru-helmet — close on a pair of hands in a gray suit sleeve holding out a white motorcycle helmet, its padded inside turned toward the viewer, one small neat word engraved in the shell; a station lamp behind, out of focus.
      { cg: 'eqx-mitsuru-helmet' },
      { s: 'mitsuru', f: 'neutral', t: "The long way?" },
      { n: "They took the long way. Over the bridge with the bay black on both sides and the town coming toward them in a scatter of lit windows, and then not left, toward the dorm, but right, along the river road, where the houses got older and the streetlamps further apart and the river ran beside them flat and dark. Solar felt Mitsuru choose it. She felt her shoulders do it under her hands, the small hard set of someone driving toward a thing on purpose." },
      { n: "They slowed outside the boarding house. They didn't stop. The persimmon tree stood over the wall with its new leaves black against the sky, and the house was dark, every window, as a house ought to be at nine with an old woman asleep in it." },
      { n: "Then, upstairs, as they passed, a light came on.", sfx: 'switch' },
      { n: "One window, at the end of the row of eight. Warm and yellow behind the paper of the screen, the color of a lamp on a desk, the color of a light in a room somebody's kept made up for someone. Nobody moved behind it. Nobody came to the window. It was just on, all at once, as if it had been waiting for them to be close enough to see it." },
      { cg: null },
      { choose: [
        { t: "(Tighten your arms round her.)", notes: 3, then: [
          { n: "She tightened her arms round Mitsuru's waist without meaning to, and felt Mitsuru feel it, and felt the bike pick up speed, not much, a little, the way you'd walk a little faster past a dog that hadn't decided yet whether to bark." }
        ] },
        { t: "(Look back at it until the road bends.)", notes: 2, then: [
          { n: "She turned her head inside the helmet and watched the light until the road bent and the wall took it. It didn't go out. It was still on when she lost it, a small warm square at the end of a dark house, and for the rest of the way home she could see it when she closed her eyes." }
        ] },
        { t: "Mitsuru. Upstairs.", notes: 2, then: [
          { s: 'mitsuru', f: 'serious', t: "{.I saw.}." },
          { n: "That was all she said. She didn't slow. Over her shoulder, through the visor, Solar saw her look once in the mirror, and then not look again, the way you don't look at a window you've heard something tap on." }
        ] }
      ] },
      { n: "At the dorm she took the helmet back and strapped it to the bike and stood for a moment in the lamplight with her own helmet under her arm and her hair flattened on one side, which she would have been mortified to know, and Solar didn't tell her." },
      { s: 'mitsuru', f: 'neutral', t: "Next time. Six forty-five. I'll be precise this time." }, // Dec 13 2026 (Kat's answers) (her days are Tuesday and Thursday)
      { s: 'mitsuru', f: 'neutral', t: "And Solar. If you're ever at that house, and you look at your watch, look at it again when you leave. Write both down. I'd like a second set of figures." },
      { n: "She went in ahead of her. In the lounge, under the whiteboard with its two halves, VISITORS on the left and ARRIVALS on the right with nothing under it but a gray thumb-smudge, Mitsuru stopped, and uncapped a marker, and stood there with it raised for a long moment, as if she'd been about to write something and had decided it wasn't true yet." },
      { n: "Then she capped it and went up to bed. Solar heard her door, and the lock, and then, a minute later, a drawer open and shut, softly, the way you'd check that something was where you'd left it.", sfx: ['door-close', 'latch'] }
    ] },
    { after: '4/22', title: '2: a second set of figures', place: 'Port Island Station · Café Terrace', time: 'Evening', music: 'city', scene: [
      { bg: 'eqx-cafe-terrace-evening' },
      // BG: portisland-cafe-terrace-evening (as rank 1) — the same terrace in a thin spring rain, the awning dripping, one patio heater glowing.
      { n: "It was raining, the thin cold rain that came in sideways off the bay in spring and didn't seem to fall so much as hang, and the café had pulled its awning out over the terrace and left the tables where they were, wet, and the heater on, because Mitsuru had telephoned ahead. Solar knew she had. Nobody else was sitting out. The waiter brought the second cup before she'd finished sitting down, and didn't meet her eyes, and went back in as if he'd been told the terrace was a meeting room and the meeting had started." }, // Dec 13 2026 (review) (weekday pin (her days are Tue/Thu); rank 2 can play in May)
      { n: "Mitsuru had a notebook open this time instead of the folders. A plain one, black, with a ribbon. She'd ruled two columns down the first page in pencil, and at the top of the left one she'd written *M.K.*, and at the top of the right one *S.*, and the right one was empty." },
      { s: 'mitsuru', f: 'neutral', t: "Six forty-four. You're precise this time. So am I." },
      { s: 'mitsuru', f: 'neutral', t: "I asked you for a second set of figures. You've been to the house since. I'd like them, please. Exactly as you remember them, not as you think they should have been." },
      { n: "She uncapped her pen and held it over the empty column, and waited, and Solar realized she'd been waiting like that since six forty-four, and possibly for days." }, // Dec 13 2026 (review) (weekday pin)
      { ifFlag: 'eqx-supper-stayed', then: [
        { s: 'solar', f: 'neutral', t: "I got there at ten past four. I looked." },
        { s: 'mitsuru', f: 'neutral', t: "And you left?" },
        { n: "She opened her mouth to say it and there was nothing there to say. A kitchen. The steam. A bowl being filled for her, and then filled again, and Mrs. Oka's voice going on low and warm about something, the river, her mother's mother, how you fold the edge of a dumpling so it holds. And then the dorm steps, and the cold, and Hanni sitting on them in her coat with her phone in both hands, standing up so fast she nearly fell." },
        { s: 'solar', f: 'serious', t: "I don't know. Hanni says I came up the hill at eleven forty-one. I don't remember the hill." },
        { n: "Mitsuru didn't write anything for a moment. Then she wrote *16:10* in the right-hand column, and under it *23:41*, and between them, very small, a dash, and looked at the dash as if it had said something rude to her." },
        { s: 'mitsuru', f: 'serious', t: "{_Seven and a half hours._} And supper." },
        { s: 'mitsuru', f: 'sad', t: "...You don't have to tell me what you ate. I'd rather you didn't. I'd rather not have it in the notebook." }
      ], else: [ { ifFlag: 'eqx-supper-mine', then: [
        { s: 'solar', f: 'neutral', t: "Ten past four in. I left before supper. It was two minutes past five at the gate." },
        { s: 'solar', f: 'neutral', t: "Then I walked home. It's twenty minutes, the long way. The dorm clock said quarter past six." },
        { s: 'mitsuru', f: 'neutral', t: "Did you stop anywhere?" },
        { s: 'solar', f: 'serious', t: "No. I had two rice cakes in a napkin and I didn't stop once. I wanted to get them out of my hands." },
        { n: "Mitsuru wrote it down. *16:10. 17:02. 18:15.* She drew a small careful box round the last two figures, and then, after a moment, round the whole of the walk home.", sfx: 'scratch' },
        { s: 'mitsuru', f: 'serious', t: "So it isn't only the house. It's {!the road away from it!}." }
      ], else: [
        { s: 'solar', f: 'neutral', t: "I said no and I left. My phone said nine minutes." },
        { s: 'mitsuru', f: 'neutral', t: "And it felt like?" },
        { s: 'solar', f: 'serious', t: "Like an hour. Like I'd been standing in that kitchen being looked at for an hour." },
        { n: "Mitsuru wrote *9 min.*, and next to it, after a visible hesitation, in brackets, *(1 hr)*, and Solar watched her dislike putting a feeling in a column, and do it anyway, because it was data." }
      ] } ] },
      { n: "She turned the notebook so Solar could see her own column. *M.K.* Four visits, each one two figures, in and out. Forty minutes that came out as two hours. Twenty that came out as fifty. A quarter of an hour on the doorstep, never past the doorstep, that her watch said was an hour and ten. All of them long. None of them short. Not one, in four, that had come out the right size." },
      { choose: [
        { t: "It's always long. Never short.", notes: 3, then: [
          { s: 'mitsuru', f: 'serious', t: "Yes. Time doesn't go strangely there. It goes one way. It goes missing." },
          { s: 'mitsuru', f: 'neutral', t: "It's being kept. That's the word I keep writing and crossing out. As if the house were keeping it for someone." }
        ] },
        { t: "You've been back four times? Alone?", notes: 2, then: [
          { s: 'mitsuru', f: 'neutral', t: "The Group leases it. I'm the Group, in this town. Someone has to inspect the property." },
          { s: 'mitsuru', f: 'sad', t: "...And she makes very good tea, and asks after my lectures, and I find I look forward to it. I've written that down too. Under a separate heading." }
        ] },
        { t: "(Take the pen. Underline your own figures.)", notes: 2, then: [
          { n: "She took the pen out of Mitsuru's fingers, which let it go more easily than she'd expected, and drew a line under her own column, firm, the way Mitsuru underlined the things that mattered on the lounge whiteboard. Mitsuru looked at the line for a moment and then took the pen back and underlined it again, beside hers, so there were two." }
        ] }
      ] },
      { n: "The rain thickened and thinned again. A train came in below them and its doors opened and closed on nobody. Mitsuru reached into her bag and took out a small box, old, leather gone soft at the corners, the kind a jeweler used to give you before jewelers gave you paper, and set it on the table between their cups with the same small precise click she'd used for the stamp.", sfx: 'bag' },
      { s: 'mitsuru', f: 'neutral', t: "Your phone is a phone. It updates itself from a tower. Mine is a phone. My watch is a good watch, but it's battery, and I don't trust anything in that house that needs a signal or a battery to tell me the truth." },
      { n: "She opened the box. A man's wristwatch, steel, plain, the face a little yellowed, the strap a dark worn leather that had taken the shape of somebody else's wrist and kept it." },
      { s: 'mitsuru', f: 'neutral', t: "It's mechanical. You wind it. It doesn't take instructions from anything. It doesn't even take them from me." },
      { s: 'mitsuru', f: 'sad', t: "{.It was my father's.}." },
      { n: "She said it in exactly the voice she'd used for *beds*. Then she looked at the watch instead of Solar and her hand stayed flat on the table beside the box, near it, not touching it, the way you'd keep your hand near something hot." },
      { s: 'mitsuru', f: 'neutral', t: "When you're at that house, wear it. In, out. Write both. That's all. I want one instrument in this town that nobody can talk to." },
      { choose: [
        { t: "(Hold out your wrist. Let her put it on you.)", notes: 3, flag: 'eqx-mitsuru-watch', then: [
          { n: "She held out her wrist. Mitsuru looked at it for a second as if it were a form she hadn't expected to be handed, and then took the watch out of the box and put it on her, and did the buckle herself, the strap going three holes past where it had been worn, so the old crease sat loose and pale against Solar's skin like a line drawn round a missing thing." },
          { s: 'mitsuru', f: 'neutral', t: "It's too big for you. He had very large hands. He used to rest one on my head when I did something correctly. It covered my whole head." },
          { s: 'mitsuru', f: 'neutral', t: "...Wind it in the morning. Twenty turns. Not more. It doesn't like to be forced." }
        ] },
        { t: "I can't take your father's watch, Mitsuru.", notes: 2, then: [
          { s: 'mitsuru', f: 'neutral', t: "You're not taking it. You're carrying it. It's a loan. It goes back in this box at the end of every visit." },
          { s: 'mitsuru', f: 'serious', t: "I'd go myself, every time, with it on. I've tried. I come out and look at it and it's right and I don't believe it, because I'm the one who was in there. I need someone else's wrist." },
          { n: "She pushed the box an inch toward Solar. Solar didn't take it, and didn't push it back, and they left it there between them in the middle of the wet table for the rest of the evening, open, ticking very faintly under the rain." }
        ] },
        { t: "What was he like? With the watch.", notes: 3, then: [
          { s: 'mitsuru', f: 'surprised', t: "...With the watch?" },
          { s: 'mitsuru', f: 'neutral', t: "He'd look at it at the dinner table. Not to check the time. He just looked at it, when he didn't want to say something. He'd wind it instead. I could tell how a board meeting had gone by how many turns." },
          { s: 'mitsuru', f: 'sad', t: "I've been winding it every night since April. Twenty turns. I don't know what I'm not saying." }
        ] }
      ] },
      { ifAfter: '4/29', then: [
        { s: 'mitsuru', f: 'sad', t: "I told you I didn't read the notes. For Mr. Tanabe." },
        { s: 'mitsuru', f: 'serious', t: "I went back on Monday and read them. I sat in the Group's car outside the coroner's office and read every line, because not reading them was worse, and I wanted to know which kind of worse I'd chosen." },
        { s: 'mitsuru', f: 'serious', t: "The attending weighed him. Out of habit, I think. Fourteen kilos, with the uniform. He wrote it and didn't cross it out this time. He wrote it and then he wrote *scale fault?* next to it with a question mark, and signed underneath." },
        { n: "The rain ticked on the awning. Fourteen kilos. A grown man in a gray jacket at a little table with his crossword, and what was left of him in the uniform weighing what a child weighed, what a bag of rice weighed, and the rest of him gone somewhere, carried off, in the night, and somebody's tidy hand writing *scale fault* because it was the only thing in the world it could be." },
        { s: 'mitsuru', f: 'sad', t: "I keep a list of what I'm responsible for. I've added a line. I don't have a word for it yet. It's just a dash." }
      ] },
      { n: "Her phone buzzed on the table. She looked at the name on it, and her face went into its Group shape, the one with no weather in it at all, and she said *excuse me* and answered, and Solar heard the other half of it in pieces: a man's voice, careful, apologetic, procurement, a delivery, an order on the account.", sfx: 'beep' },
      { s: 'mitsuru', f: 'neutral', t: "...Eight." },
      { s: 'mitsuru', f: 'neutral', t: "No. I didn't. Read it to me." },
      { n: "She listened. She didn't write it down. That was the thing Solar would remember afterward: that Mitsuru, who wrote everything down, sat with the pen in her hand over the open notebook and didn't move it at all." },
      { s: 'mitsuru', f: 'neutral', t: "Thank you. No. Let it go through. Thank you." },
      { n: "She put the phone face down. She put her hand flat on top of it, the way she'd put it on the hospital folder, the way you'd keep a dog lying down." },
      { s: 'mitsuru', f: 'serious', t: "The Group's supplier delivered eight cups this afternoon. Teacups. Good ones. To the boarding house, on the Kirijo account, signed for at the door." },
      { s: 'mitsuru', f: 'serious', t: "Ordered by telephone on Tuesday. In my name. By a woman who knew my account number, and the delivery instructions, and that I take the cheaper porcelain because the good kind always breaks in the dorm." },
      { s: 'mitsuru', f: 'sad', t: "The clerk wanted me to know she'd been lovely on the phone. He said she sounded so like my mother he'd assumed I'd asked her to call." },
      { n: "She said the last word very carefully, as if it were heavy and she didn't want to drop it on the table." },
      { s: 'mitsuru', f: 'neutral', t: "My mother doesn't telephone anyone. She hasn't for years. She isn't well enough to telephone me." },
      { s: 'mitsuru', f: 'serious', t: "Eight upstairs. Eight cups on trays. And now eight more. Somebody isn't expecting more people, Solar. Somebody's setting the table for them." },
      { choose: [
        { t: "Cancel it. Send them back.", notes: 2, then: [
          { s: 'mitsuru', f: 'neutral', t: "I thought of that. And then she has sixteen and I don't know where the second eight went." },
          { s: 'mitsuru', f: 'serious', t: "I let it go through so I'd know where they are. I'd rather know where the cups are than have them nowhere." }
        ] },
        { t: "She used your mother's voice.", notes: 3, then: [
          { n: "Mitsuru looked at her. It was the look she'd given the whiteboard with the marker raised, the look of somebody who'd thought a sentence all the way to the end and decided not to write it because it wasn't true yet." },
          { s: 'mitsuru', f: 'sad', t: "...The clerk said a nice voice. A nice older woman. I'm the one who heard the rest of it. I don't know what I'd be accusing her of. Kindness. Good teacups." }
        ] },
        { t: "(Put your hand on hers. On the phone.)", notes: 3, then: [
          { n: "She put her hand over Mitsuru's on the back of the phone. It was cold, colder than the evening, and it turned over under hers and held on, briefly, hard, the grip of someone checking a rail was there in the dark, and let go." }, // Dec 13 2026 (review) (the hand on the folder was one rank-1 choice)
          { s: 'mitsuru', f: 'neutral', t: "Thank you. I'm going to say something I won't repeat." },
          { s: 'mitsuru', f: 'sad', t: "I drafted the dorm's renewal this week. One more year, like last time. There's a box for the term. I wrote *one year*. Then I crossed it out. I haven't written anything in it since. It's been on my desk for four days with a line through it." }
        ] }
      ] },
      { place: 'Port Island Station · Café Terrace', time: 'Evening', bg: 'portisland-station-night', soft: true },
      { n: "She paid. She always paid. She stood under the awning buttoning her coat while the rain came down past the edge of it in a gray curtain, and the commuters went by with their umbrellas up, and the monorail went over with its windows lit, and she looked at her own watch, and then at the one Solar was wearing, or the one in the open box, and compared them, and they agreed to the minute, and she didn't look relieved." },
      { s: 'mitsuru', f: 'neutral', t: "You'll tell me if you're asked anything there. Anything at all. Even something small. Especially something small." },
      { s: 'mitsuru', f: 'neutral', t: "I'm not asking you not to go. I'd like to be very clear that I'm not asking that. I'm asking for figures." },
      { n: "She turned up her collar and went down the steps to the staff lot, where the motorcycle stood with the spare helmet strapped to it and beads of rain all over the shell, and she didn't offer the long way, and Solar didn't ask for it, and they went home the short way, over the bridge, up the hill, and didn't look down the river road at all." },
      { ifFlag: 'eqx-mitsuru-watch', then: [
        { place: 'Iwatodai Dorm', time: 'Late Night', bg: 'solar-dormroom-night', soft: true },
        { n: "At eleven fifty-nine she lay on her back in the dark with the watch on, too big, the steel cold on the inside of her wrist, and listened to it. It was loud in a quiet room. It was loud the way a heart is loud when you press your ear to a pillow." },
        { n: "At midnight it stopped. Everything stopped, in the red, the clock on the desk and the phone on her chest and the fridge downstairs. She'd known it would. It was still strange to feel it stop on her own skin, the small steady thing on her wrist simply not there anymore, the way a pulse would feel if it went." },
        { n: "When the red drained out of the window and the house came back, it started again by itself. She checked it against her phone in the gray light. One minute and four seconds behind. The hour had run over. The watch hadn't been told, and hadn't pretended. It had simply stopped for exactly as long as the hour had actually been, and kept the difference, like a receipt." },
        { n: "Down the hall, very faintly, through the wall, she heard a drawer open and shut. And then, so quiet she might have dreamed it, the small dry ratchet of somebody else winding something, twenty turns, and stopping, and not saying anything at all." }
      ], else: [
        { n: "In the lounge Mitsuru stopped at the whiteboard again, under VISITORS and ARRIVALS, with a marker in her hand. This time she wrote something. Small, in the corner of the ARRIVALS side, in pencil-gray marker that would wipe off with a thumb. *Cups (16).*", sfx: 'scratch' },
        { n: "Then she capped the marker and went up. Solar stood in the lounge a while looking at it, at the number in the corner of an empty column, and found that she'd started, without meaning to, counting the people asleep upstairs, and that she'd lost her place, and started again." }
      ] }
    ] },
    { after: '6/8', title: '3: the term', place: 'Port Island Station · Café Terrace', time: 'Evening', music: 'city', scene: [
      { bg: 'eqx-cafe-terrace-evening' },
      // BG: portisland-cafe-terrace-evening (as rank 1) — the same terrace in June rain, the awning out, puddles on the tiles, one patio heater glowing though it's warm.
      { n: "The rainy season made the terrace absurd. It was warm now, close and wet, the air like a towel somebody had just used, and the café had the awning out and the heater on anyway, because the heater was on Tuesdays and Thursdays at six forty-five and nobody at the café had dared ask whether it still needed to be. Mitsuru sat under it in her gray suit with her jacket off for once, folded over the back of the chair with the lining out, and the sleeves of her blouse turned back exactly twice." }, // Dec 13 2026 (review) (rank 3 can play in July)
      { n: "There was a third thing on the table now, beside the black notebook and the coffee. A sheet of heavy paper with the Kirijo crest at the top, face up. A form. Solar could read it upside down: *RESIDENTIAL LEASE RENEWAL · IWATODAI DORMITORY (ANNEX)*, and down the side a column of boxes, all filled in, in Mitsuru's small upright hand, all except one." },
      { n: "*TERM:* and a box. And in the box, the words *one year*, and a single neat line through them." },
      { s: 'mitsuru', f: 'neutral', t: "Six forty-five. Sit down. I'm going to show you something and then I'm going to ask you something, and I'd like you to know in advance that I've rehearsed both, so you don't think either of them is impulsive." },
      { ifFlag: 'eqx-mitsuru-watch', then: [
        { s: 'mitsuru', f: 'neutral', t: "First. Figures. You've been to the house since I gave you the watch. In, out. Please." },
        { n: "Solar gave them. She'd written them on the back of her hand each time and then in her phone, because she'd known Mitsuru would ask, and Mitsuru wrote them down in the right-hand column under *S.* without comment, in, out, in, out, and then sat looking at the column with her pen still." },
        { s: 'mitsuru', f: 'serious', t: "Every one long. Yours and mine. Eleven visits between us now. {_Not one the right size._}" },
        { s: 'mitsuru', f: 'neutral', t: "And the watch on your wrist agrees with the watch on mine to the second, every time you come out. It doesn't lose the time. It simply doesn't see where it went. I find that more frightening than if it had stopped." }
      ], else: [
        { s: 'mitsuru', f: 'neutral', t: "First. Figures. Mine, since you won't wear the watch. That's not a reproach. It's in the box, at home, being wound. Twenty turns." },
        { s: 'mitsuru', f: 'serious', t: "Eleven visits now. Not one the right size. I've stopped writing the feelings in brackets. They're the same every time. They're always *an hour*." }
      ] },
      { n: "She turned a page. A sketch, careful, ruled, in pencil: the upstairs corridor of the boarding house, eight rooms in a row down one side, numbered, and under each number a small drawn cup, and beside each cup a tiny arrow, up or down.", sfx: 'page' },
      { s: 'mitsuru', f: 'neutral', t: "I inspected the property. Under the lease, which is my right, and which I've never once exercised on any building the Group owns, because I don't inspect things. I sign them." },
      { s: 'mitsuru', f: 'neutral', t: "Sixteen cups. Eight upstairs on the trays, eight more in the kitchen cupboard, the ones I ordered by telephone without ordering them. Every one accounted for. I counted them twice. She watched me count, and offered me tea, in one of them." },
      { ifEvent: 'eqx-stage', then: [
        { s: 'mitsuru', f: 'serious', t: "Four of the upstairs cups are the right way up now. Since the morning the girls came. She'd had the rice on since four, she said, as if she'd known." },
        { s: 'mitsuru', f: 'sad', t: "I asked the girls who turned them over. None of them had. Kazuha said they were like that when they came up. *Like somebody had been expecting us.* She said it as if it were nice." }
      ], else: [
        { s: 'mitsuru', f: 'serious', t: "All eight of the upstairs cups are upside down. Every one. As if every room were somebody's, and nobody had come home yet." }
      ] },
      { s: 'mitsuru', f: 'neutral', t: "I've stopped counting the bowls on that long table. The bowls I can't keep up with. Every week there are more, and I don't know where they come from, and I've decided, as a matter of policy, that the bowls are not my business." },
      { choose: [
        { t: "Who drew the eight rooms, Mitsuru? Who decided eight?", notes: 3, then: [
          { s: 'mitsuru', f: 'neutral', t: "The house did. It has eight rooms. That's the kind of answer I'd have accepted in April." },
          { s: 'mitsuru', f: 'serious', t: "...In April I would have accepted a great many things. I'm keeping a list of them. It's the longest list I've ever kept." }
        ] },
        { t: "(Tap the cup in the end room. The one for you.)", notes: 2, then: [
          { n: "She put her fingertip on the last drawn cup in the row. The end room. Mitsuru looked at the fingertip, and then at her, and didn't ask how she'd known which one, and wrote nothing down, which was its own entry." }
        ] },
        { t: "You went alone again.", notes: 2, then: [
          { s: 'mitsuru', f: 'neutral', t: "I went as the Group. The Group is always alone. That's rather the point of it." },
          { s: 'mitsuru', f: 'sad', t: "...That was a sentence my father used to say. I didn't realize until it was out. Excuse me." }
        ] }
      ] },
      { ifEvent: 'eqx-last-grain', then: [
        { n: "She turned the page back. Then, after a moment, she turned it again, past the sketch, to a page that had only one line on it, and the line was a name, and the name was *Suemitsu, N.*, and next to it the date and nothing else.", sfx: 'page' },
        { s: 'mitsuru', f: 'sad', t: "I read every word of that one. You saw me. I stood at her counter and read every word, and the doctor's hand shook so badly I could hardly make out *asphyxiation*, and then I signed it. I signed it knowing." },
        { s: 'mitsuru', f: 'serious', t: "I've written a word on the whiteboard that I'd never have let anyone in this family write. I'm not sorry. {^I'd write it bigger.^}" }
      ] },

      { place: 'Port Island · Monorail Bridge', time: 'Night', bg: 'eqx-port-island-bridge-night', soft: true },
      // BG: port-island-bridge-night — the road bridge from Port Island to Iwatodai at night in light rain, the monorail track running alongside lit up, the bay black below, the town's lights ahead.
      { n: "She paid. She always paid. Then she stood under the awning with her jacket over her arm and looked at the rain and at the staff lot, where the motorcycle stood with the spare helmet strapped to the back, the engraved one that had waited in Mitsuru's closet while Solar was gone, and she said *you'll get wet*, and Solar said *so will you*, and that was the whole negotiation." }, // Dec 13 2026 (review) (she was gone a month at most (a minute on the stay import))
      { n: "They went over the bridge in the rain at nine. The bay was black and the monorail ran beside them on its track, lit, empty, and the wet road threw every light back up at them doubled, so that they seemed to be riding along a seam between two towns, one right way up, one hanging under it. Solar held on round Mitsuru's waist. Mitsuru rode the way she did everything: exactly as fast as it was safe to, and not a kilometer slower." },
      { n: "At the end of the bridge, where the road split, left for the river and the long way round, right for the hill and the dorm, she took the right without slowing. She'd taken the left in April. She'd taken it every time, Solar remembered, the long way past the boarding house, to see." },
      { n: "She didn't take it now. {|}She didn't even look." },

      { place: 'Iwatodai Dorm · Command Room', time: 'Late Night', bg: 'iwatodaidorm-commandroom', soft: true },
      { n: "The command room was the way Mitsuru had kept it all year: dusted. The monitors dark, the long table polished, the chairs pushed in square, the old terminal under its cover like a piano. She turned on one lamp, the green-shaded one at the end of the table, and laid the renewal form under it, and sat, and put the pen beside the form, exactly parallel to its edge." },
      { s: 'mitsuru', f: 'neutral', t: "The Group renews this building by the year. It always has. Last April I signed *one year* without thinking about it, because a year is how long things are. A school year. A fiscal year." },
      { s: 'mitsuru', f: 'sad', t: "And at the end of it you were gone. On the day. As if the form had known." },
      { n: "She looked at the line through *one year*. It was a very neat line. It had been drawn with a ruler." },
      { s: 'mitsuru', f: 'neutral', t: "Legal has given me until the end of the month. They've given me until the end of the month twice. I've never been late with a signature in my life. I've had it on my desk for weeks with a line through the only box that matters." },
      // CG: eqx-the-term — a dim command room with dark monitors, one green-shaded lamp on a long polished table lighting a printed form with one box crossed out, a pen laid exactly parallel to its edge, a woman's hand flat beside it.
      { cg: 'eqx-the-term' },
      { s: 'mitsuru', f: 'neutral', t: "So. The question. The one I rehearsed." },
      { s: 'mitsuru', f: 'serious', t: "I'd like to put the term to you. As a resident. Formally. I can't seem to make my own hand do it, so I'm delegating, which I'm told is a skill. Say a term out loud, any term, and I'll write it down, and the legal office will stop phoning, and I'll be able to sleep." },
      { n: "She held the pen out. Not to give it. Just to have it in the air between them, the way you'd hold out a hand to see if somebody would take it." },
      { s: 'mitsuru', f: 'sad', t: "If you said *indefinitely*, I'd write *indefinitely*. I want to be very honest that that's the word I'd like to hear. I've written it on scrap paper. Several times. It looks wonderful." },
      { cg: null },
      { choose: [
        { t: "Write *indefinitely*. In ink. I'll initial it if Legal wants a second hand.", notes: 3, tally: { cakes: 1, 'asks.mitsuru': 'yes' }, then: [
          { n: "Mitsuru let out a breath. It went on for a long time. She didn't write it on the form. She opened the black notebook to a clean page and wrote it there first, small and upright and perfect, *indefinitely*, the way you'd copy out a word you meant to learn, and looked at it, and laid the pen down parallel to the edge again." },
          { s: 'mitsuru', f: 'happy', t: "There. There. Thank you. That's what I needed. That's exactly what I needed." },
          { s: 'mitsuru', f: 'neutral', t: "I'll copy it onto the form before the end of the month. I want to look at it for a few days first. I want to be sure it still looks like that in daylight." },
          { n: "She looked at it under the green lamp for a long time, the word on the clean page, and she looked, for the first time since April, like a woman who'd put something heavy down. Solar looked at it too. It was a good word. It was the right word, for her, for tonight. She didn't know why her hands had gone cold on the polished table." }
        ] },
        { t: "One year. Same as last April. We'll sit here again next spring and see.", notes: 2, tally: { 'asks.mitsuru': 'no' }, then: [
          { n: "Mitsuru didn't move. Then she nodded, once, the Group nod, and opened the notebook and wrote it on a clean page, *one year*, exactly the same as the struck-out one on the form, and underlined it, and the underline was very slightly less steady than every line Solar had ever seen her draw.", sfx: 'scratch' },
          { s: 'mitsuru', f: 'neutral', t: "Thank you. You're right. It's the sensible term. It's the term the building's always had. I'll copy it onto the form before the end of the month." },
          { s: 'mitsuru', f: 'sad', t: "...I'll have to sign it again next April, then. With you in the room, if you'd be so kind. I'm not doing it on my own a second time." }
        ] },
        { t: "It's your dorm and your pen. I'm not going to write it for you. Whatever's in that box, I'll still come home tonight.", notes: 2, tally: { choose: 1, 'asks.mitsuru': 'choose' }, then: [
          { n: "Mitsuru looked at her. A long, level look across the polished table, the look she'd given the whiteboard with the marker raised. Then the pen went back to the edge of the form, parallel." },
          { s: 'mitsuru', f: 'serious', t: "...That's not what I asked for." },
          { s: 'solar', f: 'sad', t: "I know." },
          { s: 'mitsuru', f: 'neutral', t: "No. You're right. It's not what I asked for. It's a great deal heavier." },
          { n: "She sat for a long time. Then she opened the notebook to a clean page and curled her left arm round the top of it, the way girls did in exams, the way Mitsuru Kirijo had certainly never done in her life, and wrote something Solar couldn't see, and tore the page out along the ribbon, and folded it in three, and put it in the inside pocket of her jacket, and didn't say what it was." },
          { s: 'mitsuru', f: 'neutral', t: "When I've decided whether I meant it, it goes on the form. Not before. If you want to know what it says, you'll have to work for the Group for twenty years and get very senior. I'd recommend against it." }
        ] }
      ] },
      { n: "The lamp hummed. Downstairs somebody laughed in the lounge, Junpei, and somebody else told him to shut up, and the old building settled round them, a building with a term, or without one." },
      { ifFlag: 'eqx-mitsuru-watch', then: [
        { n: "Mitsuru held out her hand, palm up, and Solar knew what she wanted, and unbuckled the watch and gave it to her. Mitsuru wound it. Twenty turns, slow, counting under her breath, the small dry ratchet loud in the quiet room, and Solar watched her face while she did it and saw her father in it, at a dinner table, not saying something." },
        { n: "She gave it back. She did the buckle herself again, three holes past the crease." },
        { s: 'mitsuru', f: 'sad', t: "Twenty. Not more. It doesn't like to be forced. Neither, I'm learning, do people." }
      ], else: [
        { n: "Mitsuru took her own watch off, the battery one, and looked at it, and then took a small leather box out of her jacket pocket and opened it, and wound the watch inside, twenty turns, slow, counting under her breath, the small dry ratchet loud in the quiet room. She didn't put it on. She closed the box and sat with her hand flat on top of it." },
        { s: 'mitsuru', f: 'sad', t: "Twenty. Not more. It doesn't like to be forced. Neither, I'm learning, do people." }
      ] },
      { place: 'Iwatodai Dorm · Lounge', time: 'Late Night', bg: 'iwatodaidorm-livingroom-night-summer', soft: true },
      { ifFlag: 'eqx-mitsuru-watch', then: [
        { n: "On the way to bed she stopped at the whiteboard, as she always did, VISITORS and ARRIVALS, and stood in front of the empty corner at the bottom of the ARRIVALS side with the gray marker in her hand, the one that wiped off with a thumb, for a long time." },
        { n: "Then she wrote, small: *Cups (16).* And under it: *Rooms (8).*" }
      ], else: [
        { n: "On the way to bed she stopped at the whiteboard, as she always did, VISITORS and ARRIVALS, and the corner where she'd written *Cups (16)* in gray. She picked up the gray marker. She looked at the number for a long time." },
        { n: "Then she wrote, under it, small, in the same gray, so it would wipe off with a thumb if anybody asked: *Rooms (8).*" }
      ] },
      { n: "She capped the marker and went up the stairs. Solar stood in the lounge looking at the board in the light from the hall, at the two small gray numbers in the corner of a column full of names, and found she'd started counting the rooms in this building instead, the doors down every corridor upstairs with somebody asleep behind each one, and that there were a great many more than eight, and that it didn't help at all.", sfx: 'steps-wood' }
    ] },
    { after: '7/8', title: '4: from the back', place: 'Port Island Station · Café Terrace', time: 'Evening', music: 'city', scene: [
      { bg: 'eqx-cafe-terrace-july' },
      // BG: portisland-cafe-terrace-evening (as rank 1) — the same terrace on a hot July evening, the awning rolled back, the patio heater dark for once, the sky still light over the monorail.
      { n: "The café had turned the heater off. It had taken them until July, and somebody had finally been brave enough, or hot enough, to reach up behind the tall steel column on the terrace and flick the switch, and when Solar came up the steps at six forty-four Mitsuru was sitting under it in a white blouse with her jacket folded on the next chair, looking up at the dark grille where the orange had been as if it had resigned without notice." }, // Dec 13 2026 (review) (rank 4 can play in August)
      { s: 'mitsuru', f: 'neutral', t: "They didn't consult me. Which is correct. It's their heater." },
      { s: 'mitsuru', f: 'neutral', t: "I find I miss it. That's absurd. It's twenty-nine degrees." },
      { n: "The evening was thick and gold and smelled of the bay and hot pavement and the coffee nobody out here was drinking, and the commuters went past the railing with their jackets over their arms and their collars open, and the cicadas had started up somewhere in the planters below the station, one, then all of them, a sound like a pan of oil left on too long." },
      { n: "Mitsuru had a handkerchief on the table in front of her. White, ironed, folded into a square. She'd put it exactly in the middle, where the folders usually went, and she had both hands on either side of it, not touching it, the way you'd sit beside something asleep." },
      { ifEvent: 'eqx-tanabata', then: [
        { s: 'mitsuru', f: 'neutral', t: "I went back. The morning after. You know that. I told you I didn't know why." },
        { s: 'mitsuru', f: 'serious', t: "I've had a week to think about why, and I still don't, and I've decided that's information too." },
        { n: "She unfolded the handkerchief, one corner and then the next. Two paper strips inside, still curled from the rain and dried stiff, one pale yellow, one blue. She turned them over with the tip of her pen. On the back of each one, pressed so hard the paper had split along the strokes, the same word in the same heavy hand." },
        { n: "{%*stay*%}" },
        { s: 'mitsuru', f: 'neutral', t: "Yours and mine. I took them down so nobody else would turn them over. That isn't protocol. I don't have a protocol for wishes." },
        { s: 'mitsuru', f: 'serious', t: "I know this hand, Solar. I've seen it somewhere. Not on a wish. On something I was meant to read and didn't read carefully enough. I can't think where, and it's keeping me up, and I'm not used to not being able to think where." },
        { choose: [
          { t: "Then stop trying. It'll come when you're not looking.", notes: 2, then: [
            { s: 'mitsuru', f: 'neutral', t: "That's how it works for other people. I've never once found anything by not looking for it." },
            { s: 'mitsuru', f: 'neutral', t: "...But I'll try. I'll stop trying. For one evening. You'll have to tell me if I start again." }
          ] },
          { t: "(Fold the handkerchief back over them.)", notes: 3, then: [
            { n: "She folded the corners back in, one and then the next, until the two strips were a white square again with nothing showing, and Mitsuru watched her do it, and let out a breath through her nose that wasn't quite a laugh." },
            { s: 'mitsuru', f: 'neutral', t: "Thank you. I've been unfolding and folding that since the morning after. It's good to have somebody else close it." } // Dec 13 2026 (review) (weekday pin)
          ] },
          { t: "Did you photograph all of them?", notes: 2, then: [
            { s: 'mitsuru', f: 'neutral', t: "Two hundred and twelve. Front and back. Fuuka helped me catalog them by color. She didn't ask why. She's very good at not asking why." }, // Dec 13 2026 (Kat's answers) (American spelling)
            { s: 'mitsuru', f: 'serious', t: "Every back says the same thing. Every front says something different. That's what I keep looking at. All those different wishes, and someone answering every one of them the same." }
          ] }
        ] }
      ], else: [
        { n: "She unfolded it. Inside, nothing but a dry pressed leaf of bamboo, the kind they hung the wishes from at the shrine, and she turned it over with the tip of her pen as if she expected something to be written on the back of it, and there wasn't, and she folded it away again." },
        { s: 'mitsuru', f: 'neutral', t: "Never mind. I'm checking things that don't need checking. It's that sort of summer." }
      ] },
      { n: "She put the handkerchief in her jacket. Then she took a sheet of paper out of the same pocket, folded in three, and laid it flat and smoothed it, and Solar knew it before it was open by the crest at the top and the long column of boxes down the side." },
      { ifChoice: { 'asks.mitsuru': 'yes' }, then: [
        { n: "*TERM:* and the box. And in the box, in Mitsuru's small upright hand, one word, written slowly, every letter finished properly, the way you'd write on a certificate. *indefinitely.* And her signature under it. And a stamp from Legal beside that, red, dated the last week of the month." }, // Dec 13 2026 (review) (rank 3 can play in July)
        { s: 'mitsuru', f: 'happy', t: "I copied it before the deadline. I looked at it in daylight for three days first, as I said I would. It still looked wonderful in daylight." }, // Dec 13 2026 (review) (rank 3 can play in July)
        { s: 'mitsuru', f: 'neutral', t: "I've had the roof surveyed. The roof will need replacing in eleven years. I've put it in the schedule. I've never had a schedule for this building that went past March before." },
        { n: "She said it like a woman telling you about a holiday. And she looked better. She did. The gray under her eyes had gone a shade lighter, and she'd laughed at breakfast twice that week, at Junpei, which was unheard of. But her finger kept going back to the word on the form, and resting on it, and going back, the way your tongue goes back to a tooth." },
        { s: 'mitsuru', f: 'neutral', t: "I sleep better. I want to be honest about that. I sleep through. I haven't slept through since I was fourteen." },
        { s: 'mitsuru', f: 'serious', t: "I wake at four anyway. Every night. Exactly four. And I lie there and I'm completely rested, and I can't remember what woke me." }
      ], else: [ { ifChoice: { 'asks.mitsuru': 'no' }, then: [
        { n: "*TERM:* and the box. And in the box, in Mitsuru's small upright hand, *one year*, and her signature under it, and Legal's red stamp beside that, dated the last week of the month. The struck-out version was gone. She'd had it redrawn on a clean sheet so there'd be no line on it at all." }, // Dec 13 2026 (review) (rank 3 can play in July)
        { s: 'mitsuru', f: 'neutral', t: "Filed. On time, or nearly. Legal sent me flowers. I think it was sarcasm. I've kept them anyway; they're on the command room table and Aigis waters them at four-hour intervals." },
        { s: 'mitsuru', f: 'neutral', t: "I've written the next one in my diary. *April. Renewal. With S.* It's the only entry in next year's diary. It looks very lonely." },
        { n: "She tapped the line where it said *one year* and didn't look sad about it, quite. She looked like someone who'd been told the exact size of a thing she was frightened of and found, to her surprise, that it fitted in her hand." }
      ], else: [
        { n: "*TERM:* and the box. Empty. No line through it now, no *one year*, nothing. Clean. She'd had it redrawn." },
        { s: 'mitsuru', f: 'neutral', t: "Legal has stopped telephoning. I think they've decided I've had a breakdown. They're being very kind to me in memos." },
        { s: 'mitsuru', f: 'serious', t: "The page I wrote is still in my jacket. I haven't copied it on. I take it out sometimes and read it. I'm not sure yet whether I meant it." },
        { s: 'mitsuru', f: 'neutral', t: "It's the only blank box I've ever left anywhere. I check it every morning. It's still blank. I find that I'm proud of it, and that frightens me nearly as much as the alternative." }
      ] } ] },
      { n: "She folded the form back into three and put it away. Then she drank the last of her coffee, which was cold, and set the cup down on its saucer exactly in the ring it had left, and looked at Solar across the table with the expression she used for budgets.", sfx: 'clink' },
      { s: 'mitsuru', f: 'neutral', t: "You can't drive." },
      { s: 'solar', f: 'surprised', t: "...No?" },
      { s: 'mitsuru', f: 'neutral', t: "It wasn't a question. I checked. You've never held a license in any of your— in any country. I'd like to correct that. Tonight. Now, in fact. I've arranged it." },
      { choose: [
        { t: "You've arranged it.", notes: 2, then: [
          { s: 'mitsuru', f: 'neutral', t: "There's an empty lot behind the Group's warehouse on the waterfront. It's floodlit. Nobody uses it after six. I've told the guard we're testing tires." },
          { s: 'solar', f: 'neutral', t: "Are we?" },
          { s: 'mitsuru', f: 'neutral', t: "We'll certainly be testing something." }
        ] },
        { t: "Why now?", notes: 3, then: [
          { s: 'mitsuru', f: 'serious', t: "Because if something happens to me at night, somebody needs to be able to get the bike home. And everyone else I trust with it is either Akihiko, who would crash it on purpose to see what happened, or Aigis, who would carry it." },
          { n: "She said *if something happens to me at night* the way she said everything, with no weather in it at all. Solar waited for her to take it back. She didn't." }
        ] },
        { t: "(Look at the motorcycle in the staff lot. Look back at her.)", notes: 2, then: [
          { n: "She looked down over the railing at the staff lot, at the red bike standing in its usual illegal place with the spare helmet strapped to it, and back at Mitsuru, who had already stood up and was putting her jacket on, one arm and then the other, as if the matter had been settled by a vote she'd held while Solar wasn't looking." }
        ] }
      ] },

      { place: 'Port Island · Waterfront Lot', time: 'Evening', bg: 'eqx-kirijo-lot-evening', soft: true },
      // BG: port-island-kirijo-lot-evening — a wide empty concrete lot behind a pale warehouse on a bay waterfront at summer dusk, painted parking lines faded nearly to nothing, two tall floodlights coming on, stacked shipping containers at one edge and the water at the other.
      { n: "The lot was a flat gray plain the size of two football pitches, behind a warehouse with KIRIJO in tall pale letters along the top and nothing in its windows, and the floodlights were coming on as they rolled in, one, then the other, buzzing, so that the concrete went from gold to white under them in two stages while the sky over the water was still pink. There were faded parking lines on it that nobody had parked in for years. There were gulls. There was one guard in a hut by the gate, who saluted Mitsuru with two fingers and then went very carefully back to his newspaper." },
      { n: "Mitsuru stopped the bike in the middle of all of it and got off and stood beside it with the engine still ticking, and pointed at the seat.", sfx: 'tick' },
      { s: 'mitsuru', f: 'neutral', t: "On. Feet flat. If you can't put both feet flat you're not sitting on it, you're perching. Don't perch." },
      { n: "She taught the way she did everything else: in order, without hurrying, and without one wasted word. Clutch. Throttle. Front brake, back brake, which one you never touch in a corner. She stood at Solar's shoulder and put her hand over Solar's on the left grip to show her the friction point, the exact place in the lever's travel where the engine started to take hold, and held it there, still, until Solar could feel it too, the small live give under her fingers like something waking up." },
      { s: 'mitsuru', f: 'neutral', t: "There. That's the point. Everything in riding is that point. You find it, and you stay on it, and you don't panic." },
      { n: "Solar stalled it four times. The fifth time she let the clutch out too fast and the bike leapt forward a meter like a startled horse and stopped dead, and she sat there with her heart going and her hands locked on the grips, and from behind her came a sound she had never once heard Mitsuru Kirijo make. A snort. Short and helpless and entirely undignified." }, // Dec 13 2026 (review) (Solstice is last year; she's known her about a year)
      { s: 'mitsuru', f: 'flustered', t: "...I apologize. That was— I apologize. You looked exactly like I did." },
      { s: 'mitsuru', f: 'neutral', t: "I learned here. In this lot. When I was fifteen. A man from my father's night unit taught me. He had very little patience and a great deal of time, which is the right way round. He said I rode like I was signing something." },
      { s: 'mitsuru', f: 'neutral', t: "I stalled it eleven times. You have six to go before you're as bad as I was." },
      { n: "On the seventh try it went. Slowly, at a walking pace, the engine grumbling, the floodlights sliding past overhead, and Solar went in a long wobbling circle round the lot with her elbows locked and her knees clamped to the tank and Mitsuru walking beside her, then jogging, then stopping in the middle of the concrete and turning on the spot to keep her in sight, calling *eyes up, eyes up, look where you want to go, not at the ground, you'll go where you look*." },
      { n: "By the fourth circle she'd unlocked her elbows. By the sixth she'd found second gear and the wind had started to come at her through the open visor, warm and salty and smelling of diesel and the bay, and she'd stopped hearing her own heart. By the eighth she came round past Mitsuru at a speed that actually counted as speed, and Mitsuru, in the middle of the lot with her arms folded, nodded once as she went by, the Group nod, and Solar felt it all the way down her back." },
      { s: 'mitsuru', f: 'neutral', t: "Good. Stop there. Now the difficult part." },
      { n: "She came over and unstrapped the spare helmet, the engraved one, and put it on her own head. Then she stood beside the bike with her hand on the seat behind Solar, and didn't get on, for a long moment, and Solar realized she was looking at the seat the way she'd looked at the form with the empty box." },
      { s: 'mitsuru', f: 'neutral', t: "I've never been a passenger. Not on this. Not on anything with two wheels." },
      { s: 'mitsuru', f: 'serious', t: "He offered, once. The man who taught me. He said I should know what it felt like from the back. I said I didn't see the point. I'd be the one driving." },
      { choose: [
        { t: "Get on. I've got you.", notes: 3, then: [
          { n: "Mitsuru looked at her through the visor. Then she swung her leg over and sat down behind her, very upright, not touching, her hands on her own knees, as far back on the seat as the seat went." },
          { s: 'mitsuru', f: 'neutral', t: "...That was a very confident sentence for someone who stalled six times." }
        ] },
        { t: "You don't have to.", notes: 2, then: [
          { s: 'mitsuru', f: 'neutral', t: "I know. That's why I'm going to." },
          { n: "She got on. She sat bolt upright, as far back as the seat allowed, with her hands flat on her own thighs, like a woman on a train who'd been told not to touch anything." }
        ] },
        { t: "(Hold out your hand behind you without looking.)", notes: 3, then: [
          { n: "She held her hand out behind her, palm up, without turning round, the way Mitsuru had once held out the spare helmet at arm's length. There was a pause. Then a gloved hand took it, briefly, and used it to step up, and let it go, and Mitsuru was sitting behind her, very straight, not touching." } // Dec 13 2026 (review) (rank 1 can play after April)
        ] }
      ] },
      { n: "She went. First gear, second. The lot opened out in front of her under the white lights, and the bike was heavier with two, and slower to answer, and she felt it lean and felt herself lean with it and for one second felt the whole thing start to go and then it didn't, it came up, and behind her there was a sharp intake of breath and two hands landed on her waist." },
      { n: "Not lightly. Not politely. Mitsuru's hands closed on her sides through her shirt and held on, hard, the grip of somebody grabbing a rail in the dark, and stayed there." },
      { s: 'mitsuru', f: 'surprised', t: "{^*Solar.*^}", cutin: 'surprised' }, // Dec 12 2026 (Kat): cut-in
      { s: 'solar', f: 'serious', t: "I've got it." },
      { s: 'mitsuru', f: 'flustered', t: "You've got it. Yes. You've got it. I'm aware that you've got it. I'm simply— I'm holding on. That's what it's for. That's what this part's for." },
      { n: "She went round again, along the water side of the lot where the floodlights ended and the concrete ran out to a low steel rail and then nothing but the bay, black now, the lights of Iwatodai across it in a long low scatter, and the warm wind came off the water and into her face, and Mitsuru's hands stayed where they were. Then, on the long straight, slowly, Solar felt them change. Not let go. Settle. The fingers loosening, and the weight coming forward, and Mitsuru's helmet coming to rest, very lightly, between Solar's shoulder blades, the way a tired person leans their head on a train window." },
      // CG: eqx-mitsuru-passenger — a red motorcycle on a wide floodlit lot by a dark bay at night, a girl driving with her visor up and her eyes on the road, a red-haired woman riding behind her for once, both hands on the girl's waist, her helmet tipped forward against the girl's back, the lights of a town across the water.
      { cg: 'eqx-mitsuru-passenger' },
      { choose: [
        { t: "(Keep going. Don't say anything.)", notes: 3, then: [
          { n: "She kept going. Round the lot, and round again, along the water and back under the lights, and didn't say anything, and Mitsuru didn't say anything, and the engine said everything there was to say for both of them, steady, low, the only sound for a kilometer." }
        ] },
        { t: "Faster?", notes: 2, then: [
          { n: "There was a pause. A long one. Then, muffled through two helmets, very quietly, against her back:" },
          { s: 'mitsuru', f: 'neutral', t: "...A little." },
          { n: "She went a little faster. Behind her Mitsuru made a sound that might have been a laugh if it had been allowed out, and her hands tightened, once, and then didn't." }
        ] },
        { t: "How's the view from the back?", notes: 2, then: [
          { s: 'mitsuru', f: 'neutral', t: "Very poor. I can't see anything. I can see your shoulder. I have no idea where we're going." },
          { s: 'mitsuru', f: 'neutral', t: "...{_It's extraordinary._} I can't imagine why anyone would choose it." },
          { n: "She didn't take her head off Solar's back while she said it." }
        ] }
      ] },
      { cg: null },
      { n: "When she stopped, finally, back in the middle of the lot, and put her feet down flat the way she'd been told, Mitsuru didn't get off at once. She sat there behind her with her hands still on Solar's waist and the engine ticking and the gulls complaining somewhere over the containers, and then she took her hands back, one and then the other, and put them on her own knees, and sat up straight.", sfx: 'tick' },
      { s: 'mitsuru', f: 'neutral', t: "Look at your watch." },
      { n: "Solar looked. Mitsuru, behind her, was already looking at her own. Forty minutes, by both of them, since the gate. The guard's clock in the hut window, when they rolled past it on the way out, said the same, to the minute. The sky had gone from pink to dark blue in exactly the time a sky should take." },
      { s: 'mitsuru', f: 'neutral', t: "The right size. Forty minutes. The first thing all summer that's been the size it says it is." },
      { s: 'mitsuru', f: 'neutral', t: "I'm going to write it down. I'd like one figure in that notebook that isn't a dash." },

      { place: 'Iwatodai Dorm · Front Steps', time: 'Night', bg: 'iwotodaidorm-outside', soft: true },
      { n: "Mitsuru drove them home. The short way, over the bridge, up the hill, and she rode it the way she always did, exactly as fast as it was safe to and not a kilometer slower, and Solar sat behind her and held on, and noticed that it felt different now that she knew what it was like from the front, and didn't say so." },
      { n: "On the steps, under the light, with her helmet under her arm and her hair flattened on one side again, Mitsuru took a key off her ring. A small one, steel, worn bright along the teeth, on a plain red tag." },
      { s: 'mitsuru', f: 'neutral', t: "The spare. For the bike. There's only ever been the one spare. My father had it, and then nobody did." },
      { s: 'mitsuru', f: 'serious', t: "I'd like you to have it. And I'd like you never to need it. I'd like both of those things very much, and I'm aware that I can't arrange the second one." },
      { choose: [
        { t: "(Take it. Put it on your own keys.)", notes: 3, flag: 'eqx-mitsuru-key', then: [
          { n: "She took it, and threaded it onto her own ring right there on the step, between the dorm key and a small plastic bear Hanni had given her, and Mitsuru watched the red tag go round on the ring and settle, and her mouth did the thing at the corner that it did when she'd been handed a figure she liked." },
          { s: 'mitsuru', f: 'neutral', t: "Good. Twenty minutes, twice a week, in the lot. Until you can do it without your knees. Tuesdays after the terrace." },
          { s: 'solar', f: 'neutral', t: "That's a schedule." },
          { s: 'mitsuru', f: 'happy', t: "It's a schedule. You've noticed I like those." }
        ] },
        { t: "Keep it for now. I'll ask for it when I need it.", notes: 2, then: [
          { s: 'mitsuru', f: 'neutral', t: "...Yes. That's sensible. I'll keep it on me. Exactly here." },
          { n: "She put it back on her ring, but at the very end, by itself, apart from the others, where she'd be able to find it in the dark by touch, and closed her hand round the ring, and put it in her pocket with her hand still round it." }
        ] },
        { t: "If something happens to you at night, Mitsuru, I'm not getting the bike. I'm getting you.", notes: 3, then: [
          { n: "Mitsuru looked at her for a long time, on the step, under the light, with the key held out between them and the moths going round and round the lamp." },
          { s: 'mitsuru', f: 'sad', t: "...That's not what the key is for." },
          { s: 'solar', f: 'sad', t: "I know." },
          { n: "She put the key in Solar's hand anyway, and closed Solar's fingers over it with her own, and held them closed a second longer than she needed to, and went in without saying goodnight, which she'd never once done." }
        ] }
      ] },
      { n: "In the lounge the whiteboard said what it had said all month. VISITORS, ARRIVALS, the long columns of names, and in the bottom corner in gray, small, *Cups (16). Rooms (8).* Mitsuru stopped in front of it with her helmet still under her arm and looked at the gray numbers for a while." },
      { n: "Then she took out the black notebook, and opened it to the page with the two columns, *M.K.* and *S.*, all the figures in and out and every one of them long, and at the bottom of it, under all of them, she wrote, small and upright and very firmly: *Lot. 40 min. 40 min.*", sfx: 'book-open' },
      { n: "And next to it, after a moment, where she'd always drawn the dash, she drew nothing at all." }
    ] },
    { after: '8/27', title: '5: a paper bag', place: 'Port Island Station · Café Terrace', time: 'Evening', music: 'city', scene: [
      { bg: 'eqx-cafe-terrace-august' },
      // BG: portisland-cafe-terrace-evening (as rank 1) — the same terrace at the very end of August, the light going orange early, a few dry leaves blown in against the railing, the heater dark.
      { ifBefore: '9/23', then: [ // Dec 13 2026 (Kat's answers) (Mr. Ishida dies at the equinox; a late rank 5 plays after it)
        { n: "The end of the summer had the smell of every last day of every summer, hot dust and sunscreen and the first dry leaf that had come down too soon, and the terrace was full for once, students who'd come into the city to buy their stationery and had sat down because the light was nice, so that Mitsuru's table under the dead heater was the only quiet one, and the waiter had put a little RESERVED card on it that Solar was fairly sure the café had never owned before this year." }, // Dec 13 2026 (Kat's answers) (rank 5 can play into September)
        { n: "Mitsuru wasn't alone at it." },
        { n: "A man in a dark suit {|}was sitting in Solar's chair." },
        { n: "Older, gray at the temples, with a face like a shut door and very kind eyes, a man who sat the way policemen sat, with his back to the wall and the whole terrace in front of him, and who stood up the moment he saw her come up the steps, before she'd even reached the table, and bowed, and moved to the next chair without being asked, and was suddenly a man waiting for a bus." },
        { n: "Ishida. From the three breakfasts. From the konbini, ten paces behind her father, paying for Kit Kats." },
        { s: 'mitsuru', f: 'neutral', t: "You've met Mr. Ishida. He insisted on reporting in person. I told him the telephone was perfectly adequate. He told me the telephone was for people who didn't want to see your face when they said it." },
        { n: "Ishida, in his next chair, inclined his head about a centimeter, which seemed to be all the agreement he was prepared to put on record." },
        { n: "On the table between the cups were three folders, not two, each with a name on the tab in Mitsuru's hand. *LEE (R).* *LEE (S).* *KIM.* And on top of the middle one, absurd, a small brown paper bag folded over at the top, the kind a corner shop gives you, with a grease spot on one side." },
        { s: 'mitsuru', f: 'neutral', t: "Everyone ate breakfast. Everyone ate lunch. Mr. Lee, the American one, ate lunch for the first time since Thursday, because his son put it in front of him and stood there. Your Korean father has walked the river path twice a day at the same hours, and Mr. Sakai has walked it with him at four meters, and neither of them has said one word to the other in six days, and Mr. Sakai reports that it's going very well." },
        { s: 'mitsuru', f: 'neutral', t: "Mrs. Kim has found the shopping arcade. Mr. Kubo has carried eleven bags. He's asked me to put in writing that he doesn't mind." },
        { n: "She went through it the way she'd once gone through the dorm's power bills, figure after figure, in order, and Solar realized somewhere around Mrs. Kim's eleventh bag that she was being given a report on her own parents, all six of them, every meal, every walk, and that Mitsuru had been doing this for six days for someone nobody had asked her to report to." },
        { choose: [
          { t: "You're keeping a file on my parents.", notes: 2, then: [
            { s: 'mitsuru', f: 'neutral', t: "Three files. They're very thick already. Your Korean mother's is the thinnest. She doesn't do anything anyone can see; she simply makes everyone else's day go correctly. Mr. Ishida has described her as *a colleague*." },
            { n: "Ishida, in his chair, looked at the bay. The corner of his mouth went somewhere and came back." }
          ] },
          { t: "Thank you. For all of it.", notes: 3, then: [
            { s: 'mitsuru', f: 'neutral', t: "It's nothing. It's what the Group does. It's what it ought to have done all along." },
            { s: 'mitsuru', f: 'sad', t: "...My father would have had them in a hotel by now with a fence round it. I keep wanting to. I keep not doing it, because they're your parents, and they're not mine to put anywhere." }
          ] },
          { t: "(Look at the paper bag.)", notes: 2, then: [
            { n: "She looked at the bag. Mitsuru saw her look at it, and her ears, of all things, went faintly pink, and she moved it two centimeters to the left with one finger as if that made it less visible." },
            { s: 'mitsuru', f: 'neutral', t: "That's not Group business." }
          ] }
        ] },
        { n: "Ishida reached over and unfolded the top of the bag, with the care of a man defusing something, and tipped it a little toward Solar. Konpeito.", sfx: 'bag' },
        { n: "The tiny knobbed sugar stars, pink and white and yellow and pale green, a whole bag of them, the cheap kind from the jar on the counter of every old sweet shop in Japan." },
        { n: "He spoke the way he'd been described: barely, and only when it was worth the trouble. But he looked at Mitsuru, and then at Solar, and when it came his voice was low and dry." },
        { s: 'ishida', f: 'neutral', t: "Ojou-sama was eight. Her father's dinners went on very late. I was posted in the hall." },
        { s: 'ishida', f: 'neutral', t: "She sat on the stairs with her shoes off and pretended she wasn't waiting for him. I'd bring her these. She ate the green ones last." },
        { s: 'mitsuru', f: 'flustered', t: "Mr. Ishida. Kirijo-san, please. I've asked you every year for eleven years." },
        { s: 'ishida', f: 'neutral', t: "Ojou-sama." },
        { n: "He agreed peacefully, and took a pink one out of the bag and ate it." },
        { choose: [
          { t: "(Take a green one. Hand it to Mitsuru.)", notes: 3, then: [
            { n: "She found a green one, pale as a mint, and held it out across the table. Mitsuru looked at it. Then at Ishida, who was looking very hard at the bay." },
            { n: "Then she took it, and put it in her mouth, and closed her eyes for exactly one second, and opened them again as if nothing had happened, and Solar saw her jaw move as she cracked it.", sfx: 'crack' },
            { s: 'mitsuru', f: 'neutral', t: "...They're the same. They're exactly the same. I didn't think they'd still make them the same." }
          ] },
          { t: "She waited on the stairs?", notes: 2, then: [
            { s: 'ishida', f: 'neutral', t: "Every night he had a dinner. She'd do her homework on the stairs. She'd correct it twice. Then she'd do the next day's." },
            { s: 'mitsuru', f: 'neutral', t: "I was very well prepared for school." },
            { n: "She said it to the coffee. Ishida didn't say anything else. He didn't need to." },
            { n: "Solar could see it anyway: a small girl with her shoes off on a cold staircase, waiting for a door to open, and a man in a dark suit in the hall below who'd decided one night that waiting ought to come with something sweet." }
          ] },
          { t: "So you're the one who taught her to ride.", notes: 3, then: [
            { n: "Ishida looked at her properly for the first time. Then at Mitsuru, mildly, the look of a man who's just learned what's been said about him behind his back." },
            { s: 'ishida', f: 'neutral', t: "Eleven stalls. And she argued with every one of them." },
            { s: 'mitsuru', f: 'flustered', t: "The clutch was badly adjusted." },
            { s: 'ishida', f: 'neutral', t: "It was not." },
            { n: "He said it to the bay, and ate a yellow one." }
          ] }
        ] },
        { n: "Mitsuru's phone went. She looked at the name and her face went into its Group shape, and she stood and said *excuse me* and walked to the far end of the terrace with it against her ear, and stood at the railing with her back to them in the orange light, one hand flat on the rail." },
        { n: "Ishida waited until she was out of earshot. Then he leaned forward a little, his forearms on his knees, his big hands loose between them, and spoke to the table between his shoes, low enough that it was only for Solar." },
        { s: 'ishida', f: 'serious', t: "She was fourteen the first time she signed something for the Group. A form for a building. She read every page. It took her four hours." },
        { s: 'ishida', f: 'serious', t: "Her father was proud of that. I wasn't. A girl that age should get to sign things without reading them. Birthday cards." },
        { s: 'ishida', f: 'worried', t: "She'll sign anything now if it keeps you people in one place. I can see it on her. She's started making lists of who's where. Every hour. She doesn't know she's doing it." },
        { choose: [
          { t: "I know. I've seen the notebook.", notes: 2, then: [
            { s: 'ishida', f: 'neutral', t: "Then you know. Good. Somebody besides me should." }
          ] },
          { t: "What should I do?", notes: 3, then: [
            { n: "He thought about it. Seriously, for a long time, the way he seemed to think about everything, as if every answer cost him something and he wanted to be sure it was worth it." },
            { s: 'ishida', f: 'serious', t: "Make her eat. She forgets." },
            { s: 'ishida', f: 'serious', t: "And go places with her where nobody needs her for an hour. She won't go on her own. She doesn't know there are any." }
          ] },
          { t: "Who looks after you, Mr. Ishida?", notes: 3, then: [
            { n: "He looked up, surprised, the first surprise she'd seen on that shut-door face. Then something in it eased, very slightly, the way a door eases when the wind changes." },
            { s: 'ishida', f: 'neutral', t: "My daughters. Badly. They telephone on Sundays and tell me to retire." },
            { n: "He turned a sugar star over in his fingers." },
            { s: 'ishida', f: 'neutral', t: "I tell them I'll retire when Ojou-sama doesn't need a man in the hall." },
            { n: "A moment went by." },
            { s: 'ishida', f: 'neutral', t: "That was a joke." },
            { n: "He added it in case she hadn't been able to tell, and she hadn't." }
          ] }
        ] },
        { n: "He sat back. He looked down the terrace at Mitsuru, at the railing, with the phone at her ear and the light in her hair, and then he said one more thing, quieter, not really to Solar at all." },
        { s: 'ishida', f: 'worried', t: "That house where they've put your mothers. I've done nights in this town for twenty years. I know {!what the hour sounds like!} in every street." },
        { n: "He turned the sugar star over again." },
        { s: 'ishida', f: 'worried', t: "That house doesn't sound like anything. It's the only house in Iwatodai that's quiet all night. Even the river goes quiet going past it." },
        { s: 'ishida', f: 'serious', t: "I don't like a house that quiet, with three women in it I'm paid to mind." },
        { n: "And then Mitsuru was coming back up the terrace with the phone in her hand, and he was a man waiting for a bus again, and had never said anything at all." },
        { s: 'mitsuru', f: 'neutral', t: "Legal. They'd like to know why the Group is paying for a hydrofoil it used once in August and a hotel in Incheon it didn't use at all. I've told them it was a team-building exercise." },
        { ifEvent: 'eqx-incheon', then: [
          { s: 'mitsuru', f: 'serious', t: "...Which it wasn't. You were there. I don't know what it was. I looked at a list of places we have hotels and my pen stopped. I've never in my life let a pen stop on its own." },
          { s: 'mitsuru', f: 'neutral', t: "And at the gangway I didn't call anyone. You saw that too. I wanted to say *come on*. I wanted to say it more than I've ever wanted to say anything. And I thought, if I say it, they'll come because I said it. And I'd have to carry that. Every one of them, on my say-so." },
          { s: 'mitsuru', f: 'sad', t: "I stood there with the passenger list and didn't say it. It was the hardest thing I've done this year, and nobody will ever know I did it. Except you. Now." }
        ] },
        { ifChoice: { 'asks.mitsuru': 'yes' }, then: [
          { s: 'mitsuru', f: 'neutral', t: "The roof's scheduled. I've had the boiler looked at. I've ordered new mattresses for the third floor for next spring, and the spring after. I've made a schedule for the dorm that goes to two thousand and twenty." },
          { n: "She said it brightly. Ishida, beside her, didn't look at her. He looked at the paper bag and didn't eat anything out of it." }
        ] },
        { n: "She sat down. She looked at the three folders, and then at Ishida, who was looking at the bay, and lowered her voice, not much, the way you lower it in a library out of habit rather than need." },
        { s: 'mitsuru', f: 'neutral', t: "I picked them myself. The three of them. Out of the whole Group. Do you know why?" },
        { s: 'mitsuru', f: 'serious', t: "Because they were in my father's night unit. Years ago. Before S.E.E.S., before any of us. Men who were awake in the hour. Who stood in corridors in the green with coffins all round them and didn't scream, and were paid never to talk about it, and never did." },
        { s: 'mitsuru', f: 'serious', t: "Everybody else the Group could send me would be asleep in a box at midnight. I wasn't going to put your mothers next to a man in a box. I wanted men who'd be standing up." },
        { choose: [
          { t: "That's the right reason.", notes: 2, then: [
            { s: 'mitsuru', f: 'neutral', t: "I know. I've checked it against every other reason I have, and it's the right one." },
            { s: 'mitsuru', f: 'sad', t: "...It's also true that I wanted someone in that house I'd known since I was eight. I've checked that one too. It's also true." }
          ] },
          { t: "Did they want to come?", notes: 3, then: [
            { n: "Mitsuru looked at Ishida. Ishida, at the edge of the conversation, didn't turn his head from the bay." },
            { s: 'ishida', f: 'neutral', t: "Yes." },
            { n: "One word, dry as a biscuit." },
            { s: 'mitsuru', f: 'neutral', t: "I asked each of them. In person. I gave each of them a day to say no. Mr. Kubo said yes before I'd finished the sentence. Mr. Sakai nodded. Mr. Ishida asked me if I'd eaten." },
            { s: 'mitsuru', f: 'neutral', t: "I hadn't. He took me to a noodle stall. That was the whole interview." }
          ] },
          { t: "(Look at Ishida. Then back at her.)", notes: 2, then: [
            { n: "She looked at Ishida, at the shut-door face turned toward the bay and the big hands loose between his knees, and back at Mitsuru, and Mitsuru, watching her, nodded once, very slightly, as if Solar had read a figure off the page correctly without being told where to look." }
          ] }
        ] },
        { n: "They walked down to the staff lot together at nine, the three of them, Ishida ten paces behind. Mitsuru had the bike's keys in her hand. She looked at them, and then at Solar.", sfx: 'metal' },
        { ifFlag: 'eqx-mitsuru-key', then: [
          { s: 'mitsuru', f: 'neutral', t: "You have your own. Show him. He'll want to see the stalls are down to two." }
        ], else: [
          { s: 'mitsuru', f: 'neutral', t: "Would you like to take it home? I'll be on the back. He'll be behind us in the car. He'll be very critical." }
        ] },
        { place: 'Port Island · Waterfront Lot', time: 'Night', bg: 'port-island-pier-night', soft: true },
        { n: "She didn't go straight home. Mitsuru said *the lot*, behind her, as they came off the station ramp, the way you'd say *left here*, and so they went down to the waterfront first, to the empty floodlit plain behind the warehouse with KIRIJO along its roof, and the guard in his hut saluted with two fingers, and behind them the Group's black car rolled in through the gate and stopped by the containers with its engine running." },
        { n: "Solar went round the lot. Once, twice, along the water and back under the lights, with Mitsuru on the back holding on, and on the third circle Mitsuru tapped her shoulder twice, which meant *stop*, and got off, and walked over to the car, and stood beside its open window with her arms folded, the way she'd stood in the middle of the lot the first time." }, // Dec 13 2026 (review) (rank 4 can play in August)
        { n: "So Solar went round on her own. Watched. By two of them now. Mitsuru at the window and, inside the car, a gray head turning slowly to follow her round the whole lot, the way a lighthouse turns. She found second gear without looking for it." },
        { n: "She took the corner by the containers without her knees. She came round past the car at a speed that counted as speed, and through the open window she heard, quite clearly, over the engine, a low dry voice say one word." },
        { s: 'ishida', f: 'neutral', t: "Better." },
        { n: "And then, as she went on round, Mitsuru's voice, sharper, offended, carrying across the concrete." },
        { s: 'mitsuru', f: 'flustered', t: "Better than what?" },
        { s: 'ishida', f: 'happy', t: "Than you, Ojou-sama. At fifteen." },
        { n: "The dry voice was not at all offended." },
        { n: "When she stopped, Mitsuru was standing with her hand on the car roof and her head down, and her shoulders were shaking, and it took Solar a long, stupid moment, sitting on the bike with her feet flat on the concrete, to understand that she was laughing, silently, helplessly, with her forehead nearly on the roof of a company car, and that the man inside it was looking straight ahead through the windscreen with the faint fixed satisfaction of somebody who'd been waiting four years to say that." },
        { n: "Solar drove. Over the bridge in the last of the light with Mitsuru behind her, holding on, less tightly than the first time and not at all politely, and the Group's black car behind them at exactly the distance a car should be, its headlights steady in her mirror the whole way across, like a lamp somebody had left on in a hall." }, // Dec 13 2026 (review) (rank 4 can play in August)
        { n: "At the dorm Ishida got out of the car and inspected her parking, which was crooked, and said nothing about it, which was worse." },
        { n: "Then he bowed to Mitsuru, and to Solar, and got back in, and before he pulled the door shut he held something out through the window. The paper bag. Folded over again at the top. A little lighter.", sfx: 'door-close' },
        { s: 'ishida', f: 'neutral', t: "The green ones are for the stairs." },
        { choose: [
          { t: "(Take it for her.)", notes: 3, flag: 'eqx-mitsuru-bag', then: [
            { n: "She took it, because Mitsuru's hands were full of helmet and keys and she'd gone suddenly, oddly still, and the car pulled away down the hill with its lights steady, and turned toward the river street, toward the quiet house, and was gone." },
            { n: "Upstairs, outside Mitsuru's door, Solar put the bag down on the top stair. Not the floor. The stair. She didn't know why. It seemed to be where it went." }
          ] },
          { t: "(Let Mitsuru take it.)", notes: 2, then: [
            { n: "Mitsuru took it. She held it in both hands with the helmet hooked over one wrist and watched the car go down the hill with its lights steady and turn toward the river street, toward the quiet house, and go, and she stood there holding the bag long after there was nothing to watch." }
          ] }
        ] },
        { n: "At midnight, in the red, Solar lay awake and heard it through the wall: not the drawer, this time, and not the watch. A small dry crinkle of paper. Then nothing." },
        { n: "Then, a long time later, very quietly, the crack of something small and sugary between someone's back teeth, the way a girl eats the last one on a staircase, when nobody's going to come up it tonight after all." }
      ], else: [
        { n: "The terrace had gone back to being empty. The students were back at school and the tourists back wherever tourists went, and the heater was still dark, and the light came off the bay thin and early and orange, and at the corner table, the one with its back to the railing, Mitsuru was sitting with three folders and two cups and a chair beside her with nobody in it." },
        { n: "She hadn't moved the chair. Solar saw that before anything else. A man had sat in it most evenings for eleven years, ten paces behind her, and she'd left it pulled out at exactly the angle he'd left it, with its back to the wall, facing the stairs." },
        { s: 'mitsuru', f: 'neutral', t: "Sit down. Not there. Thank you." },
        { n: "On the table between the cups were the folders, each with a name on the tab in her hand. *LEE (R).* *LEE (S).* *KIM.*" },
        { n: "They'd gone thin, all three, the way a file goes thin when there's nothing left in it to report but a date. And on top of the middle one, absurd, a small brown paper bag folded over twice at the top." },
        { s: 'mitsuru', f: 'neutral', t: "The driver found it in the glove box. Mr. Ishida's car. He'd bought it the week before. There was a receipt in it; he kept receipts. I used to tease him about it." },
        { choose: [
          { t: "Mitsuru. I'm so sorry.", notes: 3, then: [
            { s: 'mitsuru', f: 'neutral', t: "Thank you. Everyone's very sorry. The board sent a wreath the size of a car. I'd like one person to be sorry without a wreath, and I think it's you." }
          ] },
          { t: "(Sit down. Turn his chair the last bit toward the stairs.)", notes: 2, then: [
            { n: "She sat, and reached over, and turned the empty chair the last few degrees toward the stairs, the way he'd have had it, and Mitsuru watched her do it and didn't say anything, and after a moment put her hand flat on the folders and left it there." }
          ] },
          { t: "(Say nothing. Pour her coffee.)", notes: 2, then: [
            { n: "She poured it. Mitsuru let her. It was the first time, Solar realized, setting the pot down, that she'd ever seen Mitsuru let anyone pour anything for her.", sfx: 'pot' }
          ] }
        ] },
        { n: "Mitsuru unfolded the top of the bag, with the care of a woman defusing something, and tipped it a little toward Solar. Konpeito. The tiny knobbed sugar stars, pink and white and yellow and pale green, the kind they sold in old shops for children, a few hundred yen a bag." },
        { s: 'mitsuru', f: 'neutral', t: "He bought me these when I was eight. On the nights my father had a dinner. I'd do my homework on the stairs and correct it twice and then do the next day's, and he'd sit at the bottom with the bag and not say anything, and by the time the door opened I'd have eaten all the green ones." },
        { choose: [
          { t: "(Take a green one. Hand it to her.)", notes: 3, then: [
            { n: "She found a green one, pale as a mint, and held it out across the table. Mitsuru looked at it for a long time. Then she took it, and put it in her mouth, and closed her eyes." },
            { s: 'mitsuru', f: 'neutral', t: "...They're the same. They're exactly the same. I didn't think they'd still make them the same." }
          ] },
          { t: "He taught you to ride, didn't he.", notes: 3, then: [
            { s: 'mitsuru', f: 'flustered', t: "Eleven stalls. I argued with every one of them. I told him the clutch was badly adjusted." },
            { s: 'mitsuru', f: 'sad', t: "It wasn't. I never told him so. I was going to, at some point. There seemed to be so much time for telling Mr. Ishida things." }
          ] },
          { t: "You waited on the stairs.", notes: 2, then: [
            { s: 'mitsuru', f: 'neutral', t: "I was very well prepared for school." },
            { n: "She said it to the coffee. Solar could see it anyway: a small girl with her shoes off on a cold staircase, waiting for a door to open, and a man in a dark suit at the bottom of it with a paper bag, not saying anything, for years." }
          ] }
        ] },
        { s: 'mitsuru', f: 'neutral', t: "He said something to me. The week before. About the boarding house. That he'd done nights in this town for twenty years and he didn't like a house that quiet, with three women in it he was paid to mind. I wrote it down. I have it in my notebook, in my own hand, with the date." },
        { s: 'mitsuru', f: 'sad', t: "I didn't do anything with it. I wrote it down and I went to bed." },
        { choose: [
          { t: "It wasn't your fault.", notes: 3, then: [
            { s: 'mitsuru', f: 'neutral', t: "I know that. I've checked it, the way I check everything, and I know it." },
            { s: 'mitsuru', f: 'sad', t: "...It's also true that I wrote it down and went to bed. I've checked that one too. It's also true." }
          ] },
          { t: "What did he hear?", notes: 2, then: [
            { s: 'mitsuru', f: 'neutral', t: "Nothing. That was what he heard. A house that ought to have made a sound and didn't. He said it the way he said everything, as if it had cost him something, and I thanked him for the report." }
          ] },
          { t: "(Put your hand over hers on the folders.)", notes: 3, then: [
            { n: "She put her hand over Mitsuru's, on the folders, on the three names, and Mitsuru turned hers over underneath it, palm up, and held on, hard, and looked at the bay, and neither of them said anything until the light had gone off the water." }
          ] }
        ] },
        { s: 'mitsuru', f: 'neutral', t: "He told me once he'd retire when I didn't need a man in the hall. Then he told me it was a joke, in case I couldn't tell. I couldn't." },
        { n: "They walked down to the staff lot together at nine, the two of them. There was a car behind them all the way, at exactly the right distance, with a young man in it Solar didn't know, who kept his eyes on the road and his hands at ten and two and didn't once look at the bike." },
        { n: "At the dorm Mitsuru's hands were full of helmet and keys, and the bag was in her coat pocket, and when she took it out on the step to give it to somebody, anybody, Solar saw what neither of them had seen on the terrace: on the back of it, in pencil, in a square careful hand, one line." },
        { n: "{.*The green ones are for the stairs.*.}" },
        { choose: [
          { t: "(Take it for her.)", notes: 3, flag: 'eqx-mitsuru-bag', then: [
            { n: "She took it, because Mitsuru had gone suddenly, oddly still, looking at the pencil. Upstairs, outside Mitsuru's door, Solar put the bag down on the top stair. Not the floor. The stair. She didn't know why. It seemed to be where it went." }
          ] },
          { t: "(Let Mitsuru take it.)", notes: 2, then: [
            { n: "Mitsuru took it. She held it in both hands with the helmet hooked over one wrist and stood in the porch light reading the pencil on the back of it, once, and then again, and then went in without a word." }
          ] }
        ] },
        { n: "At midnight, in the red, Solar lay awake and heard it through the wall: not the drawer, this time, and not the watch. A small dry crinkle of paper. Then nothing." },
        { n: "Then, a long time later, very quietly, the crack of something small and sugary between someone's back teeth, the way a girl eats the last one on a staircase, when nobody's going to come up it tonight after all.", sfx: 'crack' }
      ] }
    ] },
    { after: '9/28', title: '6: three names', place: 'Port Island Station · Café Terrace', time: 'Evening', music: 'tender', scene: [
      { bg: 'eqx-cafe-terrace-autumn' },
      // BG: portisland-cafe-terrace-evening (as rank 1) — the same terrace on the first cold evening of autumn, the tables empty, dry leaves under them, the one patio heater lit orange again.
      { n: "The heater was on." },
      { n: "That was the first thing Solar saw, coming up the station steps at six forty-four, before she'd let herself look for anything else." },
      { ifBefore: '9/29', then: [
        { n: "The first cold evening of the autumn, a thin wind off the bay with an edge on it, the trees round the station dropping their leaves all at once as if they'd had enough, and the tall steel column on the terrace glowing orange again over one table." },
        { n: "Somebody had switched it on. Somebody had come out and reached up behind it and flicked the switch, on a Tuesday, at the usual time, for the usual table, five days after the bridge, without knowing whether anyone would come and sit under it." }
      ], else: [
        { n: "A cold evening, a thin wind off the bay with an edge on it, the trees round the station letting go of their leaves as if they'd had enough, and the tall steel column on the terrace glowing orange over one table." },
        { n: "Somebody had switched it on. Somebody had come out and reached up behind it and flicked the switch, at the usual time, for the usual table, without knowing whether anyone would come and sit under it." }
      ] },
      { ifFlag: 'eqx-bday-gift-mitsuru', then: [ // Nov 28 2026 (sweep 2): remembered
        { n: "Coming up the steps her hand had gone into her pocket on its own and closed round the pen, the slim black one with her name along the barrel, the way it did now when she was nervous." },
        { n: "She'd signed everything with it since June, the library card, the class register, the dorm laundry book, in a hand Mitsuru knew, and twice she'd caught Mitsuru reading her signature on the fridge list a second longer than there was any reason to." }
      ] },
      { n: "Mitsuru was there." },
      { n: "She was sitting very straight in her gray suit with nothing on the table at all. No folders. No notebook. A cup of black coffee the waiter had brought without being asked, untouched, and her two hands flat on the metal on either side of it, the way she'd had them on either side of the handkerchief." }, // Dec 13 2026 (review) (rank 4 can play in August)
      { n: "She'd lost weight since the bridge. It was in her wrists. It was in the way her collar sat." },
      { n: "She didn't look up when Solar sat. The waiter came with the second cup and set it down and stood there a moment longer than he needed to, and then, very quietly, said something Solar didn't catch, and Mitsuru said *thank you* to him in the voice that made waiters stand up straighter, and he went back in with his head down.", sfx: 'clink' },
      { s: 'mitsuru', f: 'neutral', t: "He said he was sorry for my loss. He saw it in the paper. *Three Kirijo employees in a bridge accident.* I wrote the statement. *Accident* was the only word Legal would accept." },
      { s: 'mitsuru', f: 'neutral', t: "I nearly didn't come. I came because it's my evening. I thought if I stopped coming on my evenings I'd stop doing everything else as well, and I can't afford to stop doing everything else." }, // Dec 13 2026 (Kat's answers) (her days are Tuesday and Thursday)
      { choose: [
        { t: "I'm glad you came.", notes: 3, then: [
          { s: 'mitsuru', f: 'neutral', t: "...Yes. I am too. I think. Ask me again in an hour." }
        ] },
        { t: "(Turn your chair so you're beside her, not across.)", notes: 3, then: [
          { n: "She stood up and moved her chair round the little table, metal legs scraping on the tiles, and sat down again beside Mitsuru instead of across from her, so that they were both facing the same way, out over the railing at the station and the bay and the bridge, and their shoulders were nearly touching." },
          { n: "Mitsuru kept her eyes on the bay. After a while her shoulder came the last centimeter." }
        ] },
        { t: "Have you eaten?", notes: 2, then: [
          { ifFlag: 'dead.shinjiro', then: [ // Dec 13 2026 (Kat's answers) (rank 6 can play after 10/23; Shinjiro can be gone)
            { s: 'mitsuru', f: 'neutral', t: "Ken left a plate outside my door this morning with a note that said *please eat this, I'm counting*. I ate it. It was a threat I found credible." }
          ], else: [
            { s: 'mitsuru', f: 'neutral', t: "Shinjiro left a plate outside my door this morning with a note that said *eat this or I'm telling Akihiko*. I ate it. It was a threat I found credible." }
          ] },
          { s: 'mitsuru', f: 'neutral', t: "...Somebody told me once to make sure I ate. I've been trying to do as I was told." }
        ] }
      ] },
      { n: "For a long time she didn't say anything else." },
      { n: "The wind came up the steps and pushed a drift of leaves under the table and against Solar's ankles, dry and light, and the heater ticked, and below them the trains came in and let out their people, coats buttoned now, collars up, and none of them looked up at the two girls under the orange light.", sfx: 'tick' },
      { s: 'mitsuru', f: 'neutral', t: "I went to Okayama. The Sunday after." },
      { s: 'mitsuru', f: 'neutral', t: "Mr. Kubo's mother. She runs a small shop that sells school uniforms. She'd closed it. There was a sign in the window in his handwriting, from when he was a boy, that said *back soon*, and she'd put it up." },
      { s: 'mitsuru', f: 'sad', t: "He sent her money on the twenty-fifth. Every month. I knew that. I'd told you that. The twenty-fifth was two days after. So on the twenty-fifth I put it in an envelope myself and I took it to her. The same amount. To the yen. I'd looked it up." },
      { s: 'mitsuru', f: 'sad', t: "She gave it back to me. She was very polite. She said she didn't want the Group's money, she wanted her son's, and they weren't the same, and I was a kind girl to bring it." },
      { n: "She said {%*kind girl*%} the way you'd say the name of an illness." },
      { s: 'solar', f: 'sad', t: "You are, though." },
      { s: 'mitsuru', f: 'neutral', t: "Please don't. I've had it from a woman who sells school uniforms. I can't have it from you as well." },
      { s: 'mitsuru', f: 'neutral', t: "Mr. Ishida's daughters were at his. Both of them. They held each other up. The younger one asked me if he'd been frightened. I said no. I said he was talking to someone the whole time, keeping her calm." },
      { s: 'mitsuru', f: 'neutral', t: "That was true. It's the only true thing I said all day." },
      { s: 'mitsuru', f: 'serious', t: "Nobody came to Mr. Sakai's. Nobody. He didn't have anyone. I stood in the hall by myself for two hours, and the man at the desk kept looking at me, and I didn't know what you do at a funeral when you're the only one, so I just stood there. In case somebody came late." },
      { s: 'mitsuru', f: 'sad', t: "Nobody came late." },
      { choose: [
        { t: "You were there. That's someone.", notes: 3, then: [
          { s: 'mitsuru', f: 'sad', t: "{_I'm the one who put him on the bridge._}" },
          { n: "She said it immediately, flatly, correcting a figure somebody had read out wrong. Then she heard it, out loud, on the terrace, and her hands went flat on the table again, and she didn't take it back, and Solar didn't make her." }
        ] },
        { t: "(Don't say anything. Put your hand over hers.)", notes: 3, then: [
          { n: "She put her hand over Mitsuru's on the table. It was cold, colder than the evening. It didn't turn over. It stayed flat under hers. But it didn't move away either, and after a while it stopped being quite so cold." } // Dec 13 2026 (review) (the hand on the folder was one rank-1 choice)
        ] },
        { t: "You should have called me. I'd have come.", notes: 2, then: [
          { ifEvent: 'eqx-1122', then: [ // Dec 13 2026 (Kat's answers) (rank 6 can play after the mothers come back)
            { s: 'mitsuru', f: 'neutral', t: "You've only just got three mothers back. I'm not going to ask you to stand in a hall for a man you met twice." }
          ], else: [
            { s: 'mitsuru', f: 'neutral', t: "You have three mothers missing. I'm not going to ask you to stand in a hall for a man you met twice." }
          ] },
          { s: 'mitsuru', f: 'sad', t: "...I thought about it. I had my phone in my hand. That's something, I suppose. In April I wouldn't have thought about it." }
        ] }
      ] },
      { n: "She reached into her jacket. Not for a folder. She took out a small brown paper bag, folded over at the top, softened now and creased all over from being carried, with the grease spot on one side, and put it on the table between the cups, and opened it.", sfx: 'bag' },
      { n: "Green ones. Only green ones. About a dozen of them, pale, at the bottom of the bag." },
      { s: 'mitsuru', f: 'neutral', t: "It was in the glovebox of his car. The Group brought me his things two days after. His watch, his wallet, his notebook, which was all addresses, and this. The bag had a label on it in his handwriting. One word." },
      { s: 'mitsuru', f: 'sad', t: "{.*Ojou.*.}" },
      { n: "She folded the top of the bag over again. Very neatly. Twice. And put her hand on top of it, flat, as if the bag were a dog she'd told to lie down." },
      { s: 'solar', f: 'tender', t: "Only the green ones." },
      { s: 'mitsuru', f: 'sad', t: "He'd picked them out. I timed it, afterward, with a full bag. Eleven minutes. He'll have done it in the car, waiting for me outside some meeting." },
      { ifFlag: 'eqx-mitsuru-bag', then: [
        { s: 'mitsuru', f: 'neutral', t: "You put the last one on my stair. I found it at one in the morning. I sat on the stair and ate them. I hadn't sat on a stair since I was nine." }, // Dec 13 2026 (review) (rank 5 can play in September)
        { s: 'mitsuru', f: 'sad', t: "I keep thinking I should have gone down and thanked him. It was a twenty-minute drive. I had the key in my hand." }
      ] },
      { ifFlag: 'eqx-mitsuru-watch', then: [
        { s: 'mitsuru', f: 'neutral', t: "Your wrist. May I." },
        { n: "Solar held out her wrist. She'd known Mitsuru would ask." },
        { s: 'solar', f: 'serious', t: "I didn't reset it. I've had my fingers on the crown every morning since the bridge. I wound it instead." },
        { s: 'mitsuru', f: 'neutral', t: "How many turns." },
        { s: 'solar', f: 'neutral', t: "Twenty. Not more. It doesn't like to be forced." },
        { n: "Something started at the corner of Mitsuru's mouth and didn't get any further." },
        { n: "The watch said twenty to nine in the morning. It was six fifty-one in the evening. Mitsuru looked at it for a long time." },
        { s: 'mitsuru', f: 'neutral', t: "It stopped at five forty-two. On the sea wall. I know because mine did as well. And mine started again at four in the morning by itself and put itself right, as if nothing had happened, the way battery things do." },
        { s: 'mitsuru', f: 'serious', t: "Yours didn't put itself right. It started where it stopped. Ten hours and eleven minutes behind. It kept the difference." },
        { n: "She took her pen out. She didn't have the notebook. She wrote it on the paper bag instead, small, on the brown paper above the grease spot, in her neat upright hand. *10 h 11 m.*", sfx: 'scratch' },
        { s: 'mitsuru', f: 'sad', t: "I asked for one instrument nobody could talk to. I got it. That's how long it took. That's the real figure. Not *accident*. That." },
        { s: 'mitsuru', f: 'neutral', t: "...Don't reset it. Please. Not yet. I'd like there to be one thing in this town that remembers how long that was." }
      ], else: [
        { s: 'mitsuru', f: 'neutral', t: "My watch stopped at five forty-two. On the sea wall. It started again at four in the morning by itself and put itself right, to the second, as if nothing had happened. As if it had been nine hours of an ordinary night." },
        { s: 'mitsuru', f: 'serious', t: "My father's watch was in its box. At home. I'd left it there, wound, twenty turns. When I opened the box the next evening it said ten past eight in the morning, and it was evening, and it had kept the difference. Ten hours and eleven minutes." },
        { s: 'mitsuru', f: 'sad', t: "I'd asked for one instrument nobody could talk to. It was in a drawer. It remembered anyway." }
      ] },
      { ifFlag: 'eqx-hanne-reported', then: [
        { s: 'mitsuru', f: 'neutral', t: "You told me she's alive. The violist. Not where. I've drawn a line under her on the board. Under. Not through. I haven't asked you where. I'm not going to ask you where." },
        { s: 'mitsuru', f: 'serious', t: "I want you to notice that I'm not asking. I'm told it's a skill. I'm practicing it on the hardest thing I can find." }
      ] },
      { n: "The wind dropped. The leaves lay still against the table legs. Across the bay the bridge had its lamps on now, the whole long line of them, and Mitsuru turned her head and looked at it as she might have looked at a person across a room she'd decided not to speak to." },
      { s: 'mitsuru', f: 'neutral', t: "I'm going to tell you what I want. I've been very careful all year not to. I'm going to say it once, here, and then I'd like it never mentioned again, by either of us, unless I bring it up." },
      { ifEvent: 'eqx-empty-chair', then: [
        { s: 'mitsuru', f: 'serious', t: "I want all of you in that building. Every one. The guesthouse, the girls, everybody who isn't under that roof yet. I have your fathers on the third floor and I count them twice a night and it isn't enough." }
      ], else: [
        { s: 'mitsuru', f: 'serious', t: "I want all of you in that building. Every one. The dorm, the guesthouse, the girls, the fathers, your father in particular, who hasn't slept." }
      ] },
      { s: 'mitsuru', f: 'serious', t: "I want every door locked at four in the afternoon and every name on that board checked at every hour and nobody, nobody, out of my sight after dark. For the rest of the year. For the rest of— for as long as it takes." },
      { s: 'mitsuru', f: 'serious', t: "I've drawn it up. The plan. It's eleven pages. I could sign it tonight and the Group would do it by Friday. Vans. Locks. Men at the doors, if I could find men I was willing to put at doors again." },
      { s: 'mitsuru', f: 'sad', t: "I'd keep you all. I'd hold on to every one of you and I'd never let go, and I'd call it security, and I'd sleep through, every night, and I'd wake at four." },
      { s: 'mitsuru', f: 'sad', t: "That's the worst thing I know about myself. I asked three men to stay with your mothers, *all three, on the moon night*, and they stayed, because I asked. And I'd do it again to all of you tomorrow. I'd do it to you." },
      { n: "She stopped. She sat with her hand on the paper bag and her eyes on the bridge, and it came to Solar all at once, like the meaning of a word she'd read for a year without looking it up: what it was Mitsuru had been asked for, all year, by every cup and every form and every room made up in a house by the river." },
      { n: "Not to stay. To keep. To hold on to all of them, so hard, so carefully, so lovingly, that none of them could ever go anywhere again." },
      { n: "Mitsuru, of all people, who'd spent a whole year last year learning to let one girl go." },
      { n: "And that she knew. That she'd known since the bridge. That she was sitting on her hands." },
      // CG: eqx-mitsuru-heater — a red-haired young woman in a gray suit alone at a small metal café table under a glowing orange patio heater on a cold autumn evening, one hand flat on top of a creased brown paper bag, dry leaves under the table, a long lit bridge far off across the dark bay behind her.
      { cg: 'eqx-mitsuru-heater' },
      { choose: [
        { t: "Don't sign it. Not because I'm asking. Because you already know you won't.", notes: 3, then: [
          { s: 'mitsuru', f: 'neutral', t: "...No. I won't." },
          { s: 'mitsuru', f: 'sad', t: "But I'd like it understood that I want to. Every night. It's in the drawer under the lease. I take it out and I read it and I put it back." },
          { n: "She looked at Solar sideways, under the heater, with a look that was almost wry and almost something else." },
          { s: 'mitsuru', f: 'neutral', t: "You'll have to keep catching me. I'm very well prepared. I'll have it drafted again by spring." }
        ] },
        { t: "Ishida stayed because he wanted to. He told me. He said he'd retire when you didn't need a man in the hall.", notes: 3, then: [
          { n: "Mitsuru turned her head and looked at her. Her face did something Solar had never seen it do, not at the hospital, not on the bridge with the jacket in her lap; it came apart, very quietly, around the eyes, and then she got hold of it, and it didn't come back together quite the way it had been." },
          { s: 'mitsuru', f: 'sad', t: "...He said that?" },
          { s: 'solar', f: 'sad', t: "On the terrace. While you were on the phone." }, // Dec 13 2026 (review) (rank 5 can play in September)
          { s: 'mitsuru', f: 'sad', t: "That was a joke. He told jokes so dryly that nobody ever knew. I knew. I always knew." },
          { n: "She put her other hand over her mouth, briefly, and took it away, and sat very straight, and didn't cry, on the terrace, in front of the waiter, because she was Mitsuru Kirijo and it was her evening on the terrace." } // Dec 13 2026 (Kat's answers) (her days are Tuesday and Thursday)
        ] },
        { t: "Then hold on to me. Just me. Tonight. I'm here. I'm choosing to be.", notes: 2, then: [
          { n: "Mitsuru looked at her for a long time. Then she reached over, without a word, and took hold of Solar's wrist. Not her hand. Her wrist, where the watch would be, the bones of it, in a grip like somebody checking a rail is there in the dark." },
          { s: 'mitsuru', f: 'sad', t: "...Choosing to be. You'd have to keep saying that. Every day. I'm not good at believing things I'm only told once." },
          { s: 'solar', f: 'happy', t: "Every Tuesday. Every Thursday." },
          { n: "She didn't let go of the wrist for a long time. When she did, it was one finger at a time, like unpicking a knot she wanted to be able to tie again." }
        ] }
      ] },
      { cg: null },
      { flag: 'eqx-floor-mitsuru' },
      { ifFlag: 'eqx-mitsuru-pending', then: [
        { s: 'mitsuru', f: 'neutral', t: "Your form is still in my folder. *PENDING.* In coffee. It's the only thing in that folder that isn't finished." },
        { s: 'mitsuru', f: 'neutral', t: "I'd like it to stay that way. It's the one thing in this town that's waiting for you to decide, instead of the other way round." }
      ] },

      { place: 'Moonlight Bridge', time: 'Night', bg: 'moonlightbridge-night', soft: true },
      { n: "She drove. She didn't offer Solar the front tonight, and Solar didn't ask. They went down to the staff lot and Mitsuru strapped the spare helmet on her and fastened the buckle under her chin herself, as carefully as for a child, and got on, and Solar got on behind, and held on.", sfx: 'buckle' },
      { n: "She took the bridge. The short way. Not the long way round by the river, which none of them took anymore; the bridge." },
      { n: "The road was busy, cars and trucks in both directions with their lights on in the early dark, ordinary, and the lamps were lit along the rail every thirty meters, and the bridge was exactly as long as a bridge should be. Solar counted the lamps without meaning to. They ended where they should." },
      { n: "Halfway over, Mitsuru pulled into the narrow service bay where the maintenance trucks stopped, and put her feet down, and turned the engine off. The traffic went past them. The wind came off the bay, cold now, and smelled of salt and diesel and nothing else at all." },
      { n: "She got off the bike and walked to the rail. Not to any particular place on it. Solar knew which place. Mitsuru didn't go to it." },
      { n: "She stood ten meters short of it with her hands on the cold steel and looked down at the black water for a long time, and then up at the lamp above her, and then along the walk at the place where the lamp light lay on clean, washed concrete with nothing on it." },
      { n: "Then she took the paper bag out of her jacket and opened it, and took out one green sugar star, and put it on the flat top of the rail, at the foot of the lamp post, very carefully, where the wind wouldn't take it." },
      { n: "She stood there a moment longer. Then she came back to the bike, and got on, and Solar put her arms round her waist again, and felt her breathe out, once, all the way, against her hands." },
      { s: 'mitsuru', f: 'neutral', t: "...There's a floor. In the Well. Fuuka says it's started to have my voice in it. Reading forms. She heard it on the comms and didn't tell me for two days." },
      { s: 'mitsuru', f: 'neutral', t: "I'd like you with me when we go down to it. I'm not asking. I'm telling you where I'll be." },

      { place: 'Iwatodai Dorm · Lounge', time: 'Night', bg: 'iwatodaidorm-livingroom-night-summer', soft: true },
      { ifEvent: 'eqx-1122', then: [
        { n: "In the lounge the whiteboard said what it said now. VISITORS, ARRIVALS. HUNTING, in red, and the names under it, the ones that had come back and the ones that hadn't." },
        { n: "Mitsuru stood in front of it with the red pen in her hand. She stood there a long time." },
        { n: "Solar, at the foot of the stairs, waited for her to write *dead* beside the three men's names, or anything, any word at all, the way she always wrote things down, the way that had always made her able to sleep." }
      ], else: [
        { ifFlag: 'eqx-hanne-told', then: [
          { n: "In the lounge the whiteboard said what it said now. VISITORS, ARRIVALS. HUNTING, in red, and the boxed names under it, and *Hanne?*, and three names in a straight line, and three more under those in three scripts." }
        ], else: [ { ifFlag: 'eqx-hanne-reported', then: [
          { n: "In the lounge the whiteboard said what it said now. VISITORS, ARRIVALS. HUNTING, in red, and the boxed names under it, and *the violist*, underlined, and three names in a straight line, and three more under those in three scripts." }
        ], else: [
          { n: "In the lounge the whiteboard said what it said now. VISITORS, ARRIVALS. HUNTING, in red, and the boxed names under it, and three names in a straight line, and three more under those in three scripts." }
        ] } ] },
        { n: "Mitsuru stood in front of it with the red pen in her hand. She stood there a long time." },
        { n: "Solar, at the foot of the stairs, waited for her to write *taken* beside the mothers' names, or *dead* beside the men's, or anything, any word at all, the way she always wrote things down, the way that had always made her able to sleep." }
      ] },
      { n: "She capped the pen." },
      { n: "Then she took the gray marker instead, the one that wiped off with a thumb, and went down to the very bottom corner of the board, under *Cups (16)* and *Rooms (8)*, and wrote, small, so small that nobody standing at the couch would ever be able to read it, *Tuesday. Thursday.*" },
      { n: "And went up. And on the fourth-floor landing, as she passed, Solar heard her stop, and the small dry crinkle of a paper bag, and a long silence, and then her door, and the lock, and nothing else, not the drawer, all night.", sfx: 'bag' }
    ] },
    // Rank 7 (Nov 16, round 3): after 10/28 (Thursday; 10/26's evening is eqx-empty-chair). The terrace in the first cold rain,
    // the noodle stall under the monorail Ishida took her to, the dorm stairs. Reads dead.shinjiro, dead.aigis, ifBefore 11/22,
    // eqx-mitsuru-key, eqx-mitsuru-watch, ifEvent eqx-1122. Sets eqx-mitsuru-drawer-key (Solar takes the key to the drawer
    // with the eleven pages in it) and, cosmetic, eqx-mitsuru-noodles. Her rope burns are from 10/23 (the fathers on her line).
    { after: '10/28', title: '7: page one', place: 'Port Island Station · Café Terrace', time: 'Evening', music: 'tender', scene: [
      { bg: 'eqx-cafe-terrace-rain' },
      // BG: portisland-cafe-terrace-evening (as rank 1) — the same terrace in a cold late-October rain, the awning out and sagging with water, the one patio heater glowing orange over a single table, wet leaves stuck flat to the tiles.
      { ifBefore: '11/4', then: [
        { n: "The first cold rain of the year came in the week after the funeral, or the week after the steps, depending on how you counted, and it came in sideways off the bay the way the April rain had, except that this rain had teeth." }
      ], else: [
        { n: "It had rained cold on and off since the week after the funeral, or the week after the steps, depending on how you counted, and tonight it came in sideways off the bay the way the April rain had, except that this rain had teeth." }
      ] },
      { n: "It found the gap between your collar and your neck. It found your wrists." },
      { n: "The awning over the terrace had filled in the middle like a hammock and was letting go of its water in a thin steady rope off one corner, onto the tiles, where it had made a small loud puddle that nobody had moved the table away from." },
      { n: "The heater was on. Mitsuru was under it. She had her coat on, for once, a dark wool one buttoned to the throat, and a folder in front of her, a thick one, gray, with a Kirijo crest and no name on the tab, and her two hands on either side of it, palms down." },
      { n: "Not flat. That was what Solar saw first, coming up the station steps at six forty-four with her umbrella blown half inside out." },
      { n: "Mitsuru's hands were resting on the metal as if the metal were hot, on the heels and the fingertips, with the palms held just off it. Both palms were wrapped. White gauze, very neatly done, round and round, and taped at the back of the hand with the tape cut square." },
      { ifBefore: '11/4', then: [
        { s: 'mitsuru', f: 'neutral', t: "Six forty-four. Sit down out of that, you're soaked. I've ordered for you. I'm told I'm not to hold a cup for a few days, so I've been watching yours go cold instead. It's very restful. I recommend it." }
      ], else: [
        { s: 'mitsuru', f: 'neutral', t: "Six forty-four. Sit down out of that, you're soaked. I've ordered for you. I'm told I'm still not to hold a cup. I keep using my hands, apparently, and they keep opening." },
        { s: 'mitsuru', f: 'neutral', t: "So I've been watching yours go cold instead. It's very restful. I recommend it." }
      ] },
      { choose: [
        { t: "Your hands.", notes: 2, then: [
          { s: 'mitsuru', f: 'neutral', t: "Rope. It went taut on the second flight and I didn't let go of it. You were there. It's nothing. It's the skin." },
          { s: 'mitsuru', f: 'neutral', t: "Yukari wanted to see to it. I said she had better things to spend herself on. She said *you're an idiot, senpai*, very warmly, and did it anyway while I was arguing." }
        ] },
        { t: "(Sit. Turn the cup she ordered so the handle faces her.)", notes: 3, then: [
          { n: "She sat, and turned the cup in its saucer so the handle pointed at Mitsuru, and then, after a second, turned it back, because Mitsuru couldn't hold it, and sat there with her hand on the saucer feeling stupid. Mitsuru looked at the cup going round and round and the corner of her mouth went somewhere.", sfx: 'clink' },
          { s: 'mitsuru', f: 'neutral', t: "Thank you. That was a very kind thing to do with a cup." }
        ] },
        { t: "Have you slept?", notes: 2, then: [
          { s: 'mitsuru', f: 'neutral', t: "I've lain down at the correct times. That's a separate figure. I'll give you both if you like. I'd rather not." }
        ] }
      ] },
      { ifFlag: 'dead.shinjiro', then: [
        { n: "She'd been to the hall again. Solar could see it on her, the way you can see the sea on somebody who's been to the beach: the black ribbon still pinned inside her coat where she'd forgotten to take it off, and the particular stillness in her shoulders of somebody who'd stood very straight for three hours in a room full of incense." },
        { s: 'mitsuru', f: 'sad', t: "The same hall. The same man at the desk. He bowed lower this time. He's started to recognize me. I've stood in that hall four times since September and he's started to recognize me." }, // Dec 13 2026 (Kat's answers) (American spelling)
        { s: 'mitsuru', f: 'sad', t: "I read every word of Shinjiro's. I wanted you to know that. Every line, in the car outside, with my hands like this, turning the pages with my wrists. The doctor wrote what it was. He didn't cross anything out. He didn't write *scale fault*. He'd seen him." },
        { s: 'mitsuru', f: 'sad', t: "Then I signed it. With my left hand. It looks like a child's. It's the only thing I've ever signed that doesn't look like me, and it's the one I'd most like to have been me." },
        { n: "The rain ran off the corner of the awning in its thin rope. Somewhere below them on the platform a train announced itself in the same pleasant voice it used for everything, and went." },
        { s: 'mitsuru', f: 'neutral', t: "Akihiko runs. That's all. At five, at noon, at nine. The pier and back. He comes in and stands in the kitchen doorway and doesn't sit down, and Ken eats his toast standing up beside him, and the two of them don't look at the chair." },
        { s: 'mitsuru', f: 'neutral', t: "The Group asked whether his room should be cleared. I said not yet. They asked when. I said I'd let them know. I haven't let them know. I'm not going to." }
      ], else: [
        { n: "She had the look of someone who'd sat up three nights beside something that turned out to be all right, and hadn't yet found out how to stop sitting up." },
        { s: 'mitsuru', f: 'neutral', t: "Shinjiro's up. He was up the next morning, of course, at five, in the kitchen, against medical advice and mine and Yukari's, with three lines down his chest under his shirt and a pan in his hand. Burning toast. For Ken." },
        { s: 'mitsuru', f: 'sad', t: "I stood in the doorway and watched him burn it. I've never been so grateful for anything in my life as for that smell. I didn't say so. If I'd said so he'd have stopped." },
        { s: 'mitsuru', f: 'serious', t: "I signed his form as well. An injury, for the Group. There's a box for the cause. I wrote *rope*. It's what came off. I couldn't think what else you'd write in a box that small." }
      ] },
      { n: "She looked at her hands on the table. The gauze had a faint brown line across each palm, where it had been put on over something that hadn't quite stopped." },
      { s: 'mitsuru', f: 'serious', t: "My rope came off your father, Solar. On the steps. I tied that knot. I tie a very good knot. I've tied it forty times since, on the command room table, in the dark, and it doesn't come off. It didn't come off any of the forty." },
      { s: 'mitsuru', f: 'serious', t: "And it came off him. And he went down three steps toward the thing wearing your mother, and I was holding the other end of nothing." },
      { choose: [
        { t: "He went toward her. Nobody could have held him.", notes: 3, then: [
          { s: 'mitsuru', f: 'sad', t: "I know. I've seen his face since, at breakfast. I know nobody could have held him. That's the rope I'd like to have been holding." },
          { n: "She said it to the folder. Then she looked up, at Solar, very directly, the way she'd look across a table at a board member who'd said something true at the wrong time." },
          { s: 'mitsuru', f: 'neutral', t: "He sat with me the day they moved in. Your father. On the third-floor landing, after they carried the boxes up. He didn't say anything about the rope. He said the dorm's water pressure was a disgrace. I agreed with him. We sat there agreeing about the water pressure for forty minutes." } // Dec 13 2026 (review) (weekday pin)
        ] },
        { t: "(Turn one of her hands over on the table. Gently.)", notes: 3, then: [
          { n: "She reached across and turned Mitsuru's right hand over, carefully, by the wrist, the way you'd turn a page you didn't want to tear, so it lay palm up on the cold metal under the heater with the gauze and the brown line showing." },
          { n: "Mitsuru let her. She looked down at her own open hand as if it were a form somebody had filled in for her without asking. Then, very slowly, the fingers curled, not into a fist, just in, a little, the way a hand does when it's asleep, and stayed like that, and she didn't turn it back." },
          { s: 'mitsuru', f: 'sad', t: "...Nobody's looked at the inside of my hand since I was a child. My father used to check it for ink before dinner." }
        ] },
        { t: "You were holding the other end of everyone else.", notes: 2, then: [
          { s: 'mitsuru', f: 'neutral', t: "Yes. Eleven people at the lip. I counted them down and I counted them up. I've written both numbers in the notebook. They're not the same number." },
          { n: "She didn't say which one was smaller. The rain ran off the corner of the awning and hit the tiles, steadily, like somebody tapping a finger on a desk.", sfx: 'drip' }
        ] }
      ] },
      { n: "Then she opened the folder. She did it with the backs of her fingers, flicking the cover over, because she couldn't pinch it, and it took her two tries, and Solar didn't help, because she knew better." },
      { n: "Eleven pages. Typed, single spaced, every margin exactly the same, a header on each one with a date and a version number, *v.4*, and down the left side of every page a column of small boxes with a check mark ruled in each, the way Mitsuru ticked a thing off when it was decided." },
      { s: 'mitsuru', f: 'neutral', t: "You remember this. I told you about it on the terrace. I told you I wanted to sign it every night. It's in the drawer under the lease." }, // Dec 13 2026 (review) (rank 6 can play in October; the drawer line was one rank-6 choice)
      { s: 'mitsuru', f: 'serious', t: "Page one. *Removal of household members from the Oka property to Kirijo premises.* Letter to the occupant, regretting. Van. Two men. Rooms on the third floor, aired." },
      { s: 'mitsuru', f: 'serious', t: "I signed page one that Monday. Your fathers are on the third floor. It was the right thing to do. I'd do it again tonight, with these hands, with my teeth if I had to. I don't regret one word of page one." }, // Dec 13 2026 (review) (weekday pin)
      { s: 'mitsuru', f: 'sad', t: "And then I sat in the command room that night with the rest of it on the table, and I read page two, and it was also the right thing to do. And so was three. Every page is a good idea, Solar. Every single one. That's what's wrong with it." }, // Dec 13 2026 (review) (weekday pin)
      { n: "She turned the pages with the back of her wrist, one, two, three, so Solar could see them go past. *Hours of curfew.* *Roll call at each hour of the night.* *Rationalization of the guesthouse.* *Withdrawal of the Iwatodai residents from Gekkoukan High for the remainder of the term.*" }, // Dec 13 2026 (Kat's answers) (American spelling)
      { n: "Page nine was a floor plan of the dorm with every door numbered and a name in each room in Mitsuru's small hand, and the names went on past the rooms there were, into the margins, the way the columns in her ledger had in April." },
      { ifEvent: 'eqx-1122', then: [
        { n: "There were three new names on page nine, in fresh ink, in the margin beside the fourth floor. Solar's mothers. Mitsuru had written them in the night they came up out of the Well on the stretchers, before anyone had decided where they'd sleep, and drawn an arrow from them to her own door." } // Dec 13 2026 (review) (rank 7 can play weeks after 11/22)
      ] },
      { choose: [
        { t: "Then don't read page two again.", notes: 2, then: [
          { s: 'mitsuru', f: 'neutral', t: "I read it every night. I can recite it. I find I recite it in the shower, in the passive voice. *Residents will be accompanied.*" },
          { s: 'mitsuru', f: 'sad', t: "The passive voice is where the Group puts everything it doesn't want a name on. My father wrote very beautifully in the passive voice." }
        ] },
        { t: "Page one wasn't keeping. It was getting them out of that house.", notes: 3, then: [
          { s: 'mitsuru', f: 'neutral', t: "Yes. I've told myself that. Out of. Not into." },
          { s: 'mitsuru', f: 'serious', t: "And then I went upstairs the night they moved in and counted the third floor, and there were three more, and I slept. Four hours, through. The first since the bridge. Three more people behind a door I'd locked, and I slept like a child. I'm not sure that was *out of*." } // Dec 13 2026 (review) (weekday pin)
        ] },
        { t: "(Close the folder for her.)", notes: 2, then: [
          { n: "She closed it. Mitsuru watched the gray cover come down over the eleven pages and didn't stop her and didn't thank her. She looked at the closed folder for a long time with her wrapped hands either side of it." },
          { s: 'mitsuru', f: 'neutral', t: "That was easy for you. That's very interesting. I'd like to know how you did that." }
        ] }
      ] },
      { n: "There was a cord round her neck. Solar had seen it at breakfast for weeks and kept her eyes off it, as she would have off a scar." },
      { n: "Black, thin, the kind you'd hang a whistle on, and it went down inside her blouse, and Mitsuru hooked it out now with one bandaged finger, clumsily, and there was a key on the end of it. Small. Brass. A desk key." },
      { s: 'mitsuru', f: 'neutral', t: "It's the drawer. The lease is in it. The enrollment form, your enrollment form, side by side with the lease, the same hand on both. And these." },
      { s: 'mitsuru', f: 'neutral', t: "I've worn it since the ninth. To bed. In the bath. I'm aware how that sounds." },
      { n: "She lifted the cord over her head with both wrists, carefully, because she couldn't use her fingers, and it caught on her hair and she had to stop and do it again." },
      { n: "Then she laid the key on the table between their cups, on the closed folder, with the cord coiled beside it, and put her hands back on either side, not touching." },
      { s: 'mitsuru', f: 'serious', t: "I'm not asking you to take this. I want to be very precise. I am not asking you for anything. I've stopped. I'd like to see whether I can be caught without asking to be." }, // Dec 13 2026 (review) ('keep catching me' was Mitsuru's, on one rank-6 choice)
      { s: 'mitsuru', f: 'neutral', t: "It's on the table. That's all. It's a fact about the table." },
      { n: "The heater ticked. The rain ran off the awning.", sfx: 'tick' },
      { n: "The key lay on the gray folder with its black cord curled round it like something asleep, and Mitsuru looked at the bay and not at it, with the exact posture of a woman on a train who has put her bag down on the seat beside her and is pretending not to watch it." },
      // CG: eqx-mitsuru-key-cord — a small brass desk key on a thin black cord lying coiled on a closed gray folder on a wet café table under a glowing orange patio heater, two hands wrapped in white gauze resting either side of it, cold rain falling past the edge of an awning.
      { cg: 'eqx-mitsuru-key-cord' },
      { choose: [
        { t: "(Take it. Put the cord over your own head.)", notes: 3, flag: 'eqx-mitsuru-drawer-key', then: [
          { n: "She picked it up, the cord and the key, and put the cord over her own head, and the key went down inside her collar, cold, warm, a small brass weight against her breastbone where the watch would be if the watch were a heart." },
          { n: "Mitsuru watched it go. Something left her shoulders. Not all at once. The way water leaves a sponge you've put down." },
          { s: 'mitsuru', f: 'neutral', t: "...Thank you. If I come for it, don't give it back the first time. I'll have a very good reason. I'll have it typed." },
          { s: 'solar', f: 'neutral', t: "And the second time?" },
          { s: 'mitsuru', f: 'neutral', t: "The second time I'll be asking. You'll know. I'm very bad at it. You've heard me." }
        ] },
        { t: "It's your drawer, Mitsuru. You keep it shut. I'll be here when you do.", notes: 3, then: [
          { n: "Mitsuru didn't move for a long moment. Then she bent her head and put the cord back over it, with her wrists, catching her hair again, and the key went back inside her blouse where it had been, and she sat up very straight." },
          { s: 'mitsuru', f: 'sad', t: "...That's the harder one. You always give me the harder one." },
          { s: 'mitsuru', f: 'neutral', t: "I'll keep it shut. I'll keep it shut tonight. That's as far as I'm prepared to put in writing." }
        ] },
        { t: "(Leave it on the table. Put your own hand flat on top of it.)", notes: 2, then: [
          { n: "She didn't take it. She put her hand flat on top of it, on the folder, the way Mitsuru put her hand on things to keep them lying down, and left it there." },
          { n: "Mitsuru looked at the hand. For a moment she looked as though she might laugh, or the other thing." },
          { n: "Then she put her own wrapped hand on top of Solar's, very carefully, the gauze rough and warm, and they sat like that, a stack, over the key and the eleven pages, while the waiter came out and took away the cold cup and didn't look at them." },
          { s: 'mitsuru', f: 'neutral', t: "We'll leave it here, then. Between us. I'll pick it up when I go. You'll watch me pick it up. That'll have to do." }
        ] }
      ] },
      { cg: null },
      { ifFlag: 'dead.aigis', then: [
        { s: 'mitsuru', f: 'sad', t: "I built Aigis a room. In the lab. Before any of you came. A real one, with a window, and a bed she didn't need, because I thought she ought to have the choice of not needing it." },
        { s: 'mitsuru', f: 'sad', t: "She never once slept in it. I went down on the Thursday with the divers. I'm not going to tell you what we found. I'm going to tell you that the room's still made up, and I can't sign anything about it, and I've stopped trying." }
      ], else: [ { ifBefore: '11/22', then: [
        { s: 'mitsuru', f: 'neutral', t: "Aigis gives me a figure every morning now. At breakfast, with the tea, as if it were the weather. Hyein's heart rate overnight. *Sixty-one. Asleep. Properly.* Or *seventy-eight, awake, at the window, two to four.*" },
        { s: 'mitsuru', f: 'neutral', t: "It's sixty-one on the nights somebody's sat with her. Hanni, or you, or anybody. I've noticed that. Aigis hasn't said it. She just gives me the figure and watches my face while I hear it." },
        { s: 'mitsuru', f: 'sad', t: "I built her a room in the lab. With a window. She's never slept in it. She stands outside Hyein's door {!in the red!}. I've stopped asking her to come back. I'm practicing on the hardest thing I can find." } // Dec 13 2026 (Kat's answers) (American spelling)
      ], else: [
        { s: 'mitsuru', f: 'neutral', t: "Aigis gives me a figure every morning. Hyein's heart rate overnight, with the tea, as if it were the weather. She stands outside Hyein's door in the red. She wears the ribbon." },
        { s: 'mitsuru', f: 'neutral', t: "I built her a room in the lab. With a window. She's never slept in it. I've decided that's her figure, not mine." }
      ] } ] },
      { n: "The waiter came out with a fresh cup for Solar and stood a moment by the table with the coffee pot in his hand, looking at Mitsuru's bandages and not asking." },
      { s: 'waiter', t: "We'll be closing early, Kirijo-san. The weather. The heater can stay on as long as the table wants it." },
      { n: "He said it to the pot, very quietly. Then he went in and turned the sign on the door and didn't come out again." },
      { s: 'mitsuru', f: 'neutral', t: "...You'll have to drive. I can't grip. I've known that for days. I came anyway. I'd like you to notice I came anyway." }, // Dec 13 2026 (review) (weekday pin)
      { ifFlag: 'eqx-mitsuru-key', then: [
        { n: "Solar had the spare on her own ring, between the dorm key and Hanni's plastic bear, where it had been since the lot. She'd felt it every day. She'd never once used it without Mitsuru on the back telling her to look up." }, // Dec 13 2026 (review) (rank 4 can play in August)
        { s: 'mitsuru', f: 'neutral', t: "You have your key. I gave it to you so you'd get the bike home if something happened to me at night. Something has. It's my hands. I'd hoped it would be less dramatic, and it is. Take me somewhere." }
      ], else: [
        { n: "Mitsuru tipped her head at her own coat pocket. Solar reached in, under the wool, and found the ring, and the spare on its red tag at the very end of it, apart from the others, where Mitsuru had said she'd keep it so she could find it in the dark.", sfx: 'cloth' },
        { s: 'mitsuru', f: 'neutral', t: "I said I'd keep it on me until you asked for it. You didn't ask. My hands did. Take me somewhere." }
      ] },
      { s: 'mitsuru', f: 'neutral', t: "Not the dorm. Not yet. Somewhere nobody needs me for an hour. Mr. Ishida always said I don't know there are any. I'd like to see if he was right." }, // Dec 13 2026 (review) (Ishida says it on one rank-5 choice)
      { choose: [
        { t: "The noodle stall. The one he took you to.", notes: 3, flag: 'eqx-mitsuru-noodles', then: [
          { n: "Mitsuru went very still. Then she nodded, once, the Group nod, and stood up, and the chair scraped on the wet tiles." },
          { s: 'mitsuru', f: 'neutral', t: "Under the monorail. By the canal. The one with the blue curtain." },
          { n: "She said it to the heater, in the voice for a meeting room number." }
        ] },
        { t: "The lot. You can tell me to look up.", notes: 2, then: [
          { s: 'mitsuru', f: 'neutral', t: "It's raining. The lot's a lake. You'd aquaplane into the bay and I'd have to explain it to Legal." },
          { s: 'mitsuru', f: 'neutral', t: "...There's a stall. Under the monorail. He took me there. If you're going to choose for me I'd rather you chose that." }
        ] }
      ] },

      { place: 'Port Island · Under the Monorail', time: 'Night', bg: 'eqx-noodle-stall-rain', soft: true },
      // BG: portisland-noodle-stall-rain — a tiny noodle stall wedged under concrete monorail pillars beside a canal on a rainy night, a short blue cloth curtain over the counter, steam rising, four stools, a single bulb, wet asphalt shining.
      { n: "She drove them there slowly, in the rain, with Mitsuru behind her holding on by the wrists, her forearms locked round Solar's waist because her hands couldn't, and her helmet against Solar's back the whole way, not resting, braced." },
      { n: "Solar took the corner by the canal without her knees. Behind her, against her spine, she felt Mitsuru notice." },
      { n: "Under the pillars she held the bike steady while Mitsuru got off it without her hands." },
      { s: 'mitsuru', f: 'neutral', t: "You didn't use your knees on that corner." },
      { s: 'solar', f: 'smirk', t: "Somebody shouted *look up* at me in a parking lot until it took." },
      { s: 'mitsuru', f: 'neutral', t: "{^I don't shout.^} I advise. At a distance." },
      { n: "The stall was four stools and a blue cloth curtain under the concrete legs of the monorail, wedged between a pillar and the canal wall, with a single bulb and a great deal of steam, and a man behind the counter in a white headcloth who looked up as they ducked under the curtain, at Mitsuru, and then past her, at the rain, at the place behind her where somebody else ought to be." },
      { s: 'noodle-man', t: "Ojou-san. It's been a while. Is the big fellow parking?" },
      { n: "Mitsuru sat down on a stool. She put her bandaged hands on the counter, carefully, on their heels. Solar watched her decide, and decide again, and the steam went up between them and the old man, and the rain ran off the curtain in a fringe." },
      { s: 'mitsuru', f: 'neutral', t: "...No. He isn't. He died in September. In an accident. On the bridge." }, // Dec 13 2026 (review) (rank 7 can play in November)
      { n: "The man stood with his ladle in his hand. Then he put it down, and wiped his hands on his apron, slowly, both sides, and bowed, low, over the counter, the steam going round him, and stayed down longer than Solar had ever seen anybody bow to a girl in a wet coat.", sfx: 'set-down' },
      { n: "He came up slowly." },
      { s: 'noodle-man', t: "He came every Thursday. For years. Always ordered for you, even when you weren't with him. Said you'd come in one day and he wanted the order ready." },
      { s: 'noodle-man', t: "Extra spring onion, no egg, because you don't like the yolk running. Never once came in with you after you were fifteen. Still ordered it." },
      { n: "He didn't ask what they wanted. He turned round to his pots. Solar heard him say something to himself, low, to the steam, that might have been a name." },
      { choose: [
        { t: "(Put your hand on her back. Between the shoulders.)", notes: 3, then: [
          { n: "She put her hand flat between Mitsuru's shoulder blades, on the wet wool, and felt her breathing under it, fast and shallow and very controlled, the breathing of somebody counting, and left it there, and after a while the count went slower." }
        ] },
        { t: "Extra spring onion. No egg.", notes: 2, then: [
          { n: "Mitsuru looked at her sideways, under the bulb, with her face doing something it didn't know how to do in public." },
          { s: 'mitsuru', f: 'sad', t: "...I've always liked the yolk. I told him I didn't when I was nine because I'd spilled it on a dress before a dinner and my father was furious. I never told him I'd changed my mind. It seemed rude, once he'd memorized it." } // Dec 13 2026 (Kat's answers) (American spelling)
        ] }
      ] },
      { n: "Two bowls came. One with spring onion piled in a green hill on top and no egg. One with an egg, a soft one, sitting in the middle of the broth like a small moon." },
      { n: "The old man set the second one down in front of Solar, and then, after a moment's thought, slid it across the counter to Mitsuru, and took the other one back, and gave it to Solar instead, and went back to his pots without a word." },
      { n: "Mitsuru looked at the egg for a long time." },
      { n: "She couldn't hold the chopsticks. She tried, with the tips of her fingers out of the gauze, and they slipped, and clicked on the bowl, and she put them down very precisely, parallel to the edge of the counter, the way she put down a pen. Solar picked them up.", sfx: 'plate' },
      { n: "She didn't ask. She broke the yolk for her, and lifted the first mouthful of noodles out of the steam, and held it there, and Mitsuru looked at the chopsticks in Solar's hand, and then at Solar, with a look of perfect, exhausted outrage, and then leaned forward and ate it." },
      { s: 'mitsuru', f: 'flustered', t: "...If you ever tell Akihiko about this I'll have you transferred to the Group's office in Hokkaido.", cutin: 'flustered' }, // Dec 12 2026 (Kat): cut-in
      { s: 'solar', f: 'smirk', t: "Is it nice there?" },
      { s: 'mitsuru', f: 'neutral', t: "It's above a tire shop. I've kept the lease for exactly this." },
      { s: 'solar', f: 'happy', t: "Eat." },
      { s: 'mitsuru', f: 'neutral', t: "*Make her eat.* He'd have told you that. I knew he'd told you something; I could see it on you when I came back from the phone. He used to say it to my nanny." }, // Dec 13 2026 (review) (one rank-5 choice; rank 5 can play in September)
      { n: "She ate the whole bowl like that. Slowly, under the single bulb, with the rain coming down past the blue curtain and the monorail going over now and then like weather, shaking the steam, and the old man behind the counter keeping his back to them the whole time, very carefully, washing a pot that was already clean." }, // Dec 13 2026 (review) (Solstice is last year)
      { n: "Solar fed her and ate her own between, and neither of them said anything, and it was, Solar would think afterward, the most Mitsuru had ever let anybody do for her in all the time Solar had known her, and it was noodles." },
      { n: "When the bowl was empty the old man took it away and wouldn't let them pay. Mitsuru tried. He put his hand flat on the counter over the coins she'd pushed across with her wrist, her own gesture, the one for keeping a thing lying down." },
      { s: 'noodle-man', t: "Thursday." },
      { n: "That was all. Mitsuru looked at his hand on the coins for a long moment." },
      { s: 'mitsuru', f: 'sad', t: "...{_Thursday._}" },
      { n: "And they went." },

      { place: 'Iwatodai Dorm · Stairs', time: 'Late Night', bg: 'iwatodaidorm-stairs-night', soft: true },
      { n: "The dorm at eleven was a different building from the one it had been in September. It was fuller. You could hear it. Somebody's radio on the third floor, low, in English, a ball game from a city very far away." },
      { n: "A man's cough. Somebody moving a chair in a room that had been empty since April, and the creak of the old boards taking a weight they weren't used to.", sfx: 'creak' },
      { n: "Ken was on the landing between the second floor and the third, in his pajamas, with his knees up and the notebook on them, the way he always was at eleven. Solar saw him from the bottom of the stairs." },
      { n: "She saw Mitsuru, ahead of her, going up with her coat over her arm and her hands held a little away from her sides, stop on the step below him." },
      { n: "They'd never talked about it. It was a thing they both happened to be awake for." },
      { n: "Mitsuru stood on the step with her bandaged hands and looked at the boy with the notebook, and Ken looked up, and for a moment neither of them spoke, like two people meeting in a corridor who'd each been told the corridor was theirs." }, // Dec 13 2026 (review) (Ken's line is one choice in his own rank 5)
      { ifEvent: 'eqx-1122', then: [
        { s: 'mitsuru', f: 'neutral', t: "...Fourth floor. All in. With me." }
      ], else: [
        { s: 'mitsuru', f: 'neutral', t: "...Fourth floor. Five. With me." }
      ] },
      { n: "Ken looked at her. He looked down at his notebook. Then he wrote it in, under his own number, carefully, and read it back, very correctly, like a figure in a meeting." },
      { ifFlag: 'dead.shinjiro', then: [
        { ifEvent: 'eqx-1122', then: [
          { s: 'ken', f: 'neutral', t: "Second floor, all in. Third floor, all in. Ground floor, me. Everybody who's supposed to be in a bed is in one. Koromaru too." }
        ], else: [
          { s: 'ken', f: 'neutral', t: "Second floor, six. Third floor, three. The dads. Ground floor, me. Fifteen. Sixteen with Koromaru." }
        ] },
        { n: "He didn't say the kitchen. Neither did she. On the ground floor, by the kitchen door, there was a chair nobody sat in and a folded blanket on the floor beside it where Koromaru slept now instead of across the door, half the night, and then got up and went to the door, and then came back." }
      ], else: [
        { ifEvent: 'eqx-1122', then: [
          { s: 'ken', f: 'neutral', t: "Second floor, all in. Third floor, all in. Ground floor, me. Everybody who's supposed to be in a bed is in one. Koromaru too." }
        ], else: [
          { s: 'ken', f: 'neutral', t: "Second floor, seven. Third floor, three. The dads. Ground floor, me. Sixteen. Seventeen with Koromaru." }
        ] },
        { n: "Down in the kitchen, faintly, the clink of a pan going back on its hook, somebody who should have been lying down not lying down. Ken heard it and his whole face changed, and he wrote nothing about it, and didn't need to.", sfx: 'pot' }
      ] },
      { s: 'mitsuru', f: 'neutral', t: "That's correct. Thank you. It's the same as mine." },
      { ifEvent: 'eqx-1122', then: [
        { s: 'ken', f: 'neutral', t: "...It's never the same twice. I'd like to point that out. It's changed every week since the dads came." }
      ], else: [
        { s: 'ken', f: 'neutral', t: "...It's never the same twice. I'd like to point that out. It's changed every night since the dads came. It's going up." }
      ] },
      { s: 'mitsuru', f: 'neutral', t: "Yes. I'd noticed." },
      { n: "She looked at the notebook on his knees, at the column of numbers going down the page, none of them the same, and something went across her face that Solar, below them both on the stairs, would have given a great deal to be able to read. Then she sat down. On the step." },
      { n: "Beside him. In her good wool skirt, on the dusty stair, with her hands held off her knees, and said nothing, and Ken, after a long second, moved his notebook over to make room, though there was plenty." },
      { choose: [
        { t: "(Go up past them. Leave them to it.)", notes: 3, then: [
          { n: "She went up past them. Neither of them looked at her." },
          { n: "At the top of the flight she turned, and they were still sitting there, side by side, the girl who signed things and the boy who counted them, looking along the third-floor corridor at the doors, at the thin lines of light under three of them, as if they were waiting for a bus that came at the same time every night and had never once been late." }
        ] },
        { t: "(Sit down on the step below them.)", notes: 2, then: [
          { n: "She sat down on the step below them, and leaned her back against Mitsuru's shins, and Mitsuru let her, and after a while Ken leaned too, against Mitsuru's shoulder, so lightly you might have missed it, and the three of them sat on the stairs and listened to the ball game on the third floor go into extra innings in a language two of them didn't speak." }
        ] }
      ] },
      { ifFlag: 'eqx-mitsuru-drawer-key', then: [
        { n: "In bed, at midnight, the key was under Solar's collarbone on its cord, and when the red came up through the glass and everything stopped, the fridge and the radio on the third floor and the clock, the key didn't, because a key doesn't do anything, it just lies there being the only way into something." },
        { n: "She lay in the red with her hand over it and listened for the drawer down the hall." },
        { n: "It didn't open. Nothing opened. Once, very late, she heard a door on the fourth floor, and slippers in the corridor, and they stopped outside her own door, and stood there, and Solar lay very still with her hand on the key, and after a long time the slippers went away again, and that was all, and it was the first time." }
      ], else: [
        { n: "At midnight, in the red, she heard the drawer down the hall. Not opened. Touched. A hand on the front of it, through the wall, the faint wooden knock of somebody resting their wrist against it in the dark, like a hand on a sleeping dog, making sure it was still breathing.", sfx: 'tap' },
        { n: "It didn't open. She lay awake until it was certain it wasn't going to, and then she lay awake a while longer anyway, in case." }
      ] }
    ] },
    // Rank 8 (Nov 16, round 3): after 12/7 (Tuesday; the mothers have been at the dorm since 12/1, Mitsuru gave her room to the
    // Kims and sleeps in the command room; since 12/2 she doesn't wear her riding gloves indoors, for Miseon). The terrace in the
    // cold, then her ask floor in the Well in the red (eqx-floor-mitsuru: her voice reading forms), then the command room.
    // Reads dead.shinjiro, dead.aigis, ifEvent eqx-persimmon, eqx-mitsuru-noodles, eqx-mitsuru-drawer-key, eqx-mitsuru-pending,
    // eqx-mitsuru-watch, ifChoice asks.mitsuru. The floor tests her ask ("keep"): its last desk holds Solar's residency form
    // with *stay* in the surname box in the fourth hand. Choice sets eqx-mitsuru-floor-signed (+cakes), eqx-mitsuru-floor-pending
    // (needs eqx-mitsuru-pending; +choose) or eqx-mitsuru-floor-hers (the pen to Mitsuru; +choose). Then eqx-mitsuru-stayed-up
    // (Solar stays in the command room till she sleeps) is cosmetic. Rank 9-10 are left her "stop keeping" turn.
    { after: '12/7', title: '8: in my own hand', place: 'Port Island Station · Café Terrace', time: 'Evening', music: 'tender', scene: [
      { bg: 'eqx-cafe-terrace-winter' },
      // BG: portisland-cafe-terrace-winter — the same station café terrace on a dark December evening, frost on the metal tables, the bare trees round the station strung with small white lights, the one patio heater glowing orange, breath showing in the air.
      { n: "December had come in hard and clear and dry, the kind of cold that didn't bother with rain, that just stood in the street with its hands in its pockets and waited for you. There was frost on the terrace tables by six." },
      { n: "The station had strung small white lights through the bare trees along the railing, hundreds of them, and they shivered when the wind came up the steps, so that the whole terrace looked, for a second at a time, like something seen through water." },
      { n: "Mitsuru was under the heater with her coat buttoned and her hands bare on the frosted metal. Bare." },
      { n: "Red to the knuckle, the skin of the backs gone rough and pink, and across each palm, when she turned one over to take the cup, a shiny pale line where the rope had been, healed now, the way a thing heals that hasn't been allowed to finish hurting." },
      { s: 'mitsuru', f: 'neutral', t: "Six forty-four. Sit down. You're looking at my hands. Everyone looks at my hands. Akihiko offered me his boxing gloves on Sunday. It was meant as a joke. I think." },
      { s: 'solar', f: 'smirk', t: "Did you try them?" },
      { s: 'mitsuru', f: 'neutral', t: "One. For completeness. It's like putting your hand in a loaf of bread. I don't know how he signs anything." },
      { s: 'mitsuru', f: 'neutral', t: "I don't wear the leather ones in the house anymore. You know why. I took them off at the door on the second and your Korean mother's cup stopped an inch from her mouth, for one second, and I've never seen anybody be so polite about being frightened." },
      { s: 'mitsuru', f: 'neutral', t: "So I don't wear them in the house. And it seemed absurd to put them on at the door and take them off at the door, like a ritual, so I don't wear them at all. It's not a sacrifice. It's a temperature." },
      { choose: [
        { t: "(Take her hands. Both. Hold them between yours till they're warm.)", notes: 3, then: [
          { n: "She took them across the table, both of them, and held them between her own, and they were so cold it hurt, a dry hard cold like stone in a churchyard, and Mitsuru let her, and looked at the four hands on the frosted metal under the orange light with the expression of somebody reading a contract in a language she'd only just started learning." },
          { s: 'mitsuru', f: 'neutral', t: "...The figure's going up. I can feel it. I'd like that noted. Somewhere other than my notebook." }
        ] },
        { t: "She noticed you stopped. She asked me why the tall girl's hands are always red.", notes: 3, then: [
          { s: 'mitsuru', f: 'surprised', t: "...She asked?" },
          { s: 'solar', f: 'happy', t: "She made you a pair. Knitted. She's on the second thumb." },
          { n: "Mitsuru looked at the bay for a long time. Her face came apart, very quietly, around the eyes, and then got hold of itself, and didn't quite get all the way back." }, // Dec 13 2026 (review) (the Ishida line was one rank-6 choice)
          { s: 'mitsuru', f: 'sad', t: "I'll wear them. I'll wear them indoors. I'll wear them to the board." }
        ] },
        { t: "You could wear wool.", notes: 1, then: [
          { s: 'mitsuru', f: 'neutral', t: "I could. I've thought about it. Every pair I own is leather. I've owned leather gloves since I was six. I'm told it's unusual." },
          { s: 'mitsuru', f: 'neutral', t: "I'll buy some. I'll have Legal approve the purchase. They'll enjoy that." }
        ] }
      ] },
      { n: "She'd given up her room. Solar had watched her do it on the first, with the stretchers barely back from the Kirijo ward: walk up to the fourth floor and open her own door and stand in it and look at her desk and her bed and her drawer, the drawer, for exactly as long as it took to decide." },
      { n: "Then she'd gone down to the lounge and said to Mr. and Mrs. Kim, in her best English and then her careful Korean, that the room at the top of the stairs was theirs, and the bed was too soft, and she apologized for the bed." }, // Dec 13 2026 (Kat's answers) (American spelling)
      { s: 'mitsuru', f: 'neutral', t: "I sleep in the command room. On the couch under the terminal. It's quite comfortable. The monitors hum. Fuuka says it's like sleeping in a ship." },
      { s: 'solar', f: 'neutral', t: "Is it?" },
      { s: 'mitsuru', f: 'neutral', t: "I've never slept in a ship. I've slept in the back of a car outside a shareholders' meeting. It's better than that." },
      { ifFlag: 'eqx-mitsuru-drawer-key', then: [
        { s: 'mitsuru', f: 'neutral', t: "I moved the drawer in there. The whole desk. Two of the Group's men carried it the length of the corridor while Mrs. Kim watched them from her new doorway and told them, in Korean, that they were doing it wrong. They were." },
        { s: 'mitsuru', f: 'neutral', t: "I haven't come for the key. I want that on the record too. I've reached for the cord at night and it isn't there and I lie on the couch and I think, that's correct, it's round her neck, and I go back to sleep. Mostly." }
      ], else: [
        { s: 'mitsuru', f: 'neutral', t: "I moved the desk in there as well. The drawer. Two of the Group's men carried it the length of the corridor. I still wear the key. I lie on the couch under the terminal with my hand on it. Like a hand on a dog." }
      ] },
      { s: 'mitsuru', f: 'serious', t: "Do you know what I realized, on the first? Carrying Mrs. Kim's suitcase up the stairs?" }, // Dec 13 2026 (Kat's answers) (American spelling)
      { s: 'mitsuru', f: 'serious', t: "Everyone I wanted is in that building. Every name on page nine. The fathers, since October. Your mothers, since the first. The household, every one I'm allowed to have, behind a door I lock at four." }, // Dec 13 2026 (review) (weekday pin: rank 8 can play weeks after 12/1)
      { s: 'mitsuru', f: 'serious', t: "I didn't sign pages two to eleven. {_I've never signed them._} And it's happened anyway. As if somebody else had the plan and was carrying it out for me, a page at a time, very kindly, so I'd never have to put my name on it." },
      { ifEvent: 'eqx-persimmon', then: [
        { s: 'mitsuru', f: 'sad', t: "Even the girls. After the garden. I stood under that tree with the doctor being sick in the hydrangeas and I signed nothing and I said *the girls are moving out, today*. And they did. Out of that house. Into the guesthouse. Into my building." }, // Dec 13 2026 (review) (weekday pin)
        { s: 'mitsuru', f: 'sad', t: "Page six. *Consolidation of residents.* Word for word. I heard myself say it. I didn't even have to read it." }
      ] },
      { ifFlag: 'dead.aigis', then: [
        { s: 'mitsuru', f: 'sad', t: "And one name I can cross off page nine. Not a room in that building. A room in the lab, with a window. I go there on Saturdays and sit on the bed she never needed and I don't sign anything, and I've never in my life wanted so badly to have something to sign." }
      ] },
      { ifFlag: 'dead.shinjiro', then: [
        { s: 'mitsuru', f: 'sad', t: "And a chair by the kitchen door. I've written him on page nine as well. In pencil. In the kitchen. I can't make myself rub it out and I can't make myself write it in ink." }
      ] },
      { s: 'mitsuru', f: 'neutral', t: "Fuuka says the floor's louder. My floor. Since the first. She says it's started reading faster. She says it sounds pleased." },
      { s: 'mitsuru', f: 'serious', t: "Tonight. In the red. I said on the bridge I'd like you with me when we went down to it. I'm not asking. I'm telling you where I'll be." }, // Dec 13 2026 (review) (rank 6 can play in October)
      { s: 'mitsuru', f: 'neutral', t: "...I'm also telling you it would make a great deal of difference to me where you were. That's not asking. That's a figure." },
      { choose: [
        { t: "I'll be there. I'd already decided. On the stairs, days ago.", notes: 3, then: [ // Dec 13 2026 (review) (weekday pin)
          { s: 'mitsuru', f: 'neutral', t: "...Days ago. Before I'd said anything." }, // Dec 13 2026 (review) (weekday pin)
          { s: 'solar', f: 'neutral', t: "Before you'd said anything." },
          { n: "Mitsuru looked at her. Then she drank her coffee, holding the cup in both bare red hands, and set it down in its own ring exactly, and Solar watched her try not to look relieved, and fail, and decide, visibly, to let herself fail.", sfx: 'clink' }
        ] },
        { t: "Then I'll be standing next to you.", notes: 2, then: [
          { s: 'mitsuru', f: 'neutral', t: "Good. Left side. I'll want my sword arm." },
          { s: 'mitsuru', f: 'neutral', t: "...That was a joke. Mr. Ishida's influence. I'm told it's catching." }
        ] }
      ] },
      { ifFlag: 'eqx-mitsuru-noodles', then: [
        { n: "They went to the stall first. It was Thursday on the old man's calendar whatever day it was on everyone else's; he'd said so the second time, and the third." },
        { n: "Two bowls under the blue curtain with the monorail going over, one with spring onion, one with an egg, and Mitsuru held her own chopsticks now, red-knuckled, and broke her own yolk, and ate every bit, and the old man kept his back to them and washed a clean pot." },
        { n: "When they left he gave her a paper bag. Folded at the top." },
        { s: 'noodle-man', t: "For the stairs." },
        { n: "Mitsuru didn't open it. She knew by the weight. She put it inside her coat, against her chest, and kept her hand there all the way to the bike." }
      ] },

      { place: 'The Well · A Floor of Desks', time: 'The Red Hour', bg: 'eqx-well-office-floor', music: 'eerie' },
      // BG: eqx-well-office-floor — a vast dim office floor deep underground in a red half-light, rows of identical wooden desks going away into darkness, a green-shaded lamp lit on every desk over a single printed form, no walls in sight, the ceiling lost in shadow.
      { n: "Fuuka's voice in their ears, low and careful, the way she talked when she didn't want to say a thing and was saying it anyway." },
      { s: 'fuuka', f: 'sad', t: "It's this one. B-one-forty-two. It's... it's reading. Mitsuru-senpai, it's reading again. I'm sorry. I'll turn the gain down." },
      { n: "The stairs came down into an office.", sfx: 'steps-wood' },
      { n: "There was no other word for it. A floor, wooden, worn pale down a central aisle by feet, and desks. Rows of them. Identical, the old heavy kind with drawers down one side, going away in straight lines into the red dark further than the eye wanted to follow." },
      { n: "On every desk a lamp, green-shaded, lit, the same lamp as the one at the end of the command room table, and under every lamp, squared exactly to the edge of the desk, one sheet of paper." },
      { n: "And a voice. Everywhere at once, the way a voice is everywhere in a library when somebody reads aloud in the next room. Calm. Precise. Every consonant finished. A young woman's voice, reading forms." },
      { n: "*Residents will be accompanied at all times after dark. Doors will be secured at sixteen hundred hours. A roll will be taken at each hour of the night and recorded. Residents will not.*" },
      { n: "Mitsuru's voice. Exactly. The voice from the terrace, the voice that said *six forty-four*, the voice she used for budgets, reading in the passive voice from somewhere among the desks, and pausing between sentences the way she paused, to let a thing be understood, and going on." },
      { s: 'mitsuru', f: 'serious', t: "...Don't. Don't tell me it's very like. I know what it's like. I've been listening to it on Fuuka's recordings for two months." },
      { n: "She walked down the aisle. Not fast. The way she walked into a board meeting, chin level, eyes on the far wall that wasn't there. Solar went beside her, on the left." },
      { n: "The lamps went past on either side, desk after desk, and the forms under them, and Solar read them as they went, because you couldn't not." },
      { n: "Page two. *Hours of curfew.* Page three. *Roll call.* Page six. *Consolidation of residents.*", sfx: 'page' },
      { n: "The eleven pages, typed, single spaced, version number in the header, every one squared under its lamp; and then again, the same eleven, on the next eleven desks; and again; going away into the dark in sets, as if somebody had wanted to be absolutely sure there were enough." },
      { n: "And every one of them signed. Under every last paragraph, on the ruled line, in black ink, a signature. Small, upright, perfectly finished, the long stroke under the surname exactly the length it always was. *M. Kirijo.*" },
      { n: "Mitsuru stopped at a desk. She bent over it under the lamp and looked at the signature for a long time, with her red hands at her sides, not touching anything." },
      { s: 'mitsuru', f: 'sad', t: "...It's mine. That's the worst of it. It isn't a good forgery. It isn't a forgery. That's my hand. That's exactly how I sign when I've decided." },
      { s: 'mitsuru', f: 'sad', t: "It's how I'd sign them if I let myself. It's how I sign them every night in my head. It's been watching me do it." },
      { n: "The voice read on, a few desks away, pleased, unhurried. *Residents will be counted. Residents will be kept.* And then, in exactly the same tone, the tone for a minuted item, gentle: *You'll sleep through, Mitsuru. Every night. Isn't that what you wanted? Sign the rest and you'll sleep.*" },
      { n: "Mitsuru's hands closed. Solar saw the rope lines across her palms go white." },
      { ifChoice: { 'asks.mitsuru': 'yes' }, then: [
        { n: "On the desk beside them, under its lamp, was the dorm's renewal. Not the eleven pages; the real form, the one from the command room, with the Kirijo crest and the column of boxes down the side. *TERM:* and the box." }, // Dec 13 2026 (review) (rank 3 can play in July)
        { n: "And in the box, in her hand, *indefinitely*, the way she'd copied it in the summer. And under it, in another hand, heavier, pressed so hard the paper had split along the strokes, the same word again, gone over, like a child tracing a letter to learn it." }
      ], else: [ { ifChoice: { 'asks.mitsuru': 'no' }, then: [
        { n: "On the desk beside them, under its lamp, was the dorm's renewal. The real form, the crest, the boxes. *TERM:* and the box. *One year*, in her hand, as she'd filed it." },
        { n: "And a line through it. A ruled line, very neat. And under the line, in another hand, heavier, pressed so hard the paper had split, *indefinitely*." }
      ], else: [
        { n: "On the desk beside them, under its lamp, was the dorm's renewal. The real form, the crest, the boxes. *TERM:* and the box, empty, clean, the way she'd had it redrawn." },
        { n: "And folded on top of it in three, as if just taken from a jacket pocket, a page torn out along a ribbon; and Mitsuru put her hand flat on it, fast, before Solar could see, and kept it there." },
        { s: 'mitsuru', f: 'serious', t: "That's in my jacket. That's in my jacket right now. I can feel it. Don't look at it. It's the only thing in this room I wrote that it hasn't read." }
      ] } ] },
      { n: "At the end of the aisle the desks stopped. Not at a wall. They just stopped, the way a sentence stops, and beyond the last row there was red dark, and then, a little way off on its own in the dark, one more desk." },
      { n: "Smaller. A school desk, the kind with the lid. One lamp. One form." },
      { n: "Solar knew it from twenty paces. She'd seen it on the terrace the first evening, in the thin folder, the Group's form, not the school's, in English and Japanese. *Residency (Port Island).* A box for a surname. A line for a signature, and the signature had to be hers." }, // Dec 13 2026 (review) (rank 1 can play after April)
      { n: "The box {|}wasn't empty." },
      { n: "In it, in the heavy pressed hand that wasn't Mitsuru's, that wasn't anybody's, that Solar had seen on her own enrollment form and Mitsuru had laid beside a lease under a lamp in October with a ruler across them both, one word." },
      { n: "*stay*. And the signature line under it blank. And a pen beside it, laid exactly parallel to the edge of the desk, the way Mitsuru laid down pens." },
      { ifFlag: 'eqx-mitsuru-pending', then: [
        { n: "And in the corner of the form, very faint, brown, the color of coffee gone cold, a stamp that had been pressed once and then scrubbed at until the paper furred. You could still read it if you knew what it was. *PENDING.*" }
      ] },
      // CG: eqx-mitsuru-desks — endless rows of old wooden desks in a red underground dark, each with a green-shaded lamp lit over one sheet of paper, a red-haired young woman in a long coat standing in the central aisle with her bare reddened hands clenched at her sides, a second girl beside her looking ahead at one small school desk lit alone at the end.
      { cg: 'eqx-mitsuru-desks' },
      { n: "The voice was closer now. It had come down the aisle behind them while they walked, desk by desk. It stopped a few rows back, between two lamps, where nobody was standing." },
      { n: "It sounded kind. It sounded like Mitsuru at her kindest, which was very kind, which nobody but Solar and Ishida and maybe Ken had ever heard." },
      { n: "*Sign it, Solar. It's only a form. Then she can stop. Then she'll never have to sign anything again. Isn't that what you'd like for her? You could give her that.*" },
      { n: "Mitsuru turned round. She looked down the aisle at the place between the lamps where her own voice was standing, and her face was white, and very still, and there was nothing in it of the Group at all." },
      { s: 'mitsuru', f: 'serious', t: "I made a rule when you came back. I'd never ask you twice. *Saying it twice would be asking.*" }, // Dec 13 2026 (review) (the quote is one rank-1 choice)
      { s: 'mitsuru', f: 'sad', t: "That's me asking. That's me, Solar. That's what I sound like when I ask. I'd like you to know I'd never have used that voice on you. I'd like you to know I've wanted to every single day." },
      { cg: null },
      { choose: [
        { t: "(Pick up the pen. Sign it. So she can stop.)", notes: 2, flag: 'eqx-mitsuru-floor-signed', tally: { cakes: 1 }, then: [
          { n: "She picked up the pen. It was warm, as if someone had only just put it down." },
          { n: "She signed on the line under the word in the box, her first name, only that, the one name all three of her lives agreed on, and the nib went through the paper a little at the end, and somewhere down the aisle behind her the voice let out a breath, a long one, contented, the breath of somebody setting down something heavy at last." },
          { n: "The lamps went out. Desk by desk, from the far dark toward them, click, click, click, unhurried, each one with a small satisfied sound like a drawer being closed on something put away, until there was only the one over the school desk, and then not that." },
          { n: "In the dark Mitsuru made a sound Solar had never heard her make. Not crying. Smaller. The sound you make when you've been told the thing you wanted is yours, and you've only just understood what you paid." },
          { s: 'mitsuru', f: 'sad', t: "...I'll sleep tonight. I can feel it. I'll sleep all the way through and I'll wake at four." },
          { s: 'mitsuru', f: 'sad', t: "Thank you. I mean that. It's the thanks you owe someone for a thing you'll never be able to look at." },
          { n: "Solar's right hand ached all the way up the stairs. Not the fingers. The palm, across the middle, in a line, as if she'd been holding a rope that had gone taut." }
        ] },
        { t: "(Take out the stamp. Press it, once, square, in the box. PENDING.)", ifFlag: 'eqx-mitsuru-pending', notes: 3, flag: 'eqx-mitsuru-floor-pending', tally: { choose: 1 }, then: [
          { n: "She had it. She'd carried it since April, in the inside pocket of her bag with her handbook and a pen that didn't work, the small wooden stamp with the handle worn pale, and the pad long dry. She took it out. She didn't need ink. Everything here was red." },
          { n: "She pressed it once, square, over the word in the box, over *stay*, and lifted it, and it had come out red, bright, wet, perfectly legible, as red as it had ever been on council papers a lifetime ago. *PENDING.*" },
          { n: "{%The voice%} stopped reading." },
          { n: "For a long moment nothing on the floor made a sound at all, not the lamps, not the paper, not the voice between the desks. Then Mitsuru laughed. Out loud. Once. A short, cracked, helpless sound in the red dark, the snort from the lot, entirely undignified." }, // Dec 13 2026 (review) (rank 4 can play in August)
          { s: 'mitsuru', f: 'flustered', t: "That's— you've stamped a legal document with— it's the same stamp. In the Well. In front of— you've done it *again*.", cutin: 'flustered' }, // Dec 12 2026 (Kat): cut-in
          { s: 'solar', f: 'serious', t: "It's what we had." },
          { n: "One by one, from the far end, the lamps went out. Not satisfied, this time. The other way. The way lights go off in an office at the end of a day when nothing's been decided and everyone has simply gone home." }
        ] },
        { t: "(Pick up the pen. Hold it out to her. It's her floor.)", notes: 3, flag: 'eqx-mitsuru-floor-hers', tally: { choose: 1 }, then: [
          { n: "She picked it up, warm, and turned, and held it out to Mitsuru across the little school desk. Not to sign. Just to have it in the air between them, the way Mitsuru had held a pen out in the command room under the green lamp, to see if someone would take it." }, // Dec 13 2026 (review) (rank 3 can play in July)
          { n: "Mitsuru looked at it. At her own voice, waiting between the lamps behind her, kind, patient. At Solar." },
          { n: "She took the pen. She held it for a long time in her bare red hand with the rope line across the palm. Then she laid it down on the desk beside the form. Exactly parallel to the edge. And took her hand away." },
          { s: 'mitsuru', f: 'neutral', t: "...No." },
          { n: "She said it to the voice, not loudly. The way she said *no* to Legal on the telephone. A word with a full stop." },
          { s: 'mitsuru', f: 'neutral', t: "Not because it's wrong. It isn't. Every page of it is correct. No because I'd like to find out what I'm like when I don't." },
          { n: "The lamps went out from the far end, one by one, not in any hurry. Not pleased. Not displeased. The way lamps go out in a building that's been told there won't be a meeting." }
        ] }
      ] },
      { flag: 'eqx-floor-mitsuru-seen' },

      { place: 'Iwatodai Dorm · Command Room', time: 'Late Night', bg: 'iwatodaidorm-commandroom', soft: true },
      { n: "The command room at two in the morning, after the red. The monitors dark, the long table polished, the old terminal under its cover, and pushed against the wall under it, where the Group's men had put it, a heavy wooden desk that didn't belong there, with a drawer." },
      { n: "A couch with a folded blanket and a pillow that still had the crease of a suitcase in it." },
      { n: "Mitsuru sat on the end of the couch with her coat still on and her hands in her lap, palms up. She was looking at them." },
      { n: "Solar sat on the floor with her back against the couch, because there was nowhere else, and because it was where you'd sit if you were a child in a house where a dinner was going on very late." },
      { ifFlag: 'eqx-mitsuru-watch', then: [
        { s: 'mitsuru', f: 'neutral', t: "Your wrist. May I." },
        { n: "Solar held it up. The watch, too big, three holes past the crease, still ten hours and eleven minutes behind since September, because Mitsuru had asked her not to reset it, and she hadn't. Mitsuru looked at it. Then she took it off her, carefully, with her bare hands, and wound it. Twenty turns. Not more." },
        { n: "And then, while Solar watched, she pulled the crown out, and turned the hands, slowly, forward, ten hours and eleven minutes, until they said what the clock on the wall said, and pushed it in, and gave it back, and did the buckle herself.", sfx: 'buckle' },
        { s: 'mitsuru', f: 'sad', t: "...There. It's the right time. I'd like one thing in this town to be the right time. I find I don't need it to remember anymore. I'm doing the remembering." }
      ], else: [
        { n: "She took the small leather box out of her coat and opened it and wound the watch inside, twenty turns, and then, with Solar watching, pulled out the crown and turned the hands forward, ten hours and eleven minutes, to the right time, and closed the box." },
        { s: 'mitsuru', f: 'sad', t: "...There. I'd like one thing to be the right time. I'm doing the remembering now. It doesn't need to." }
      ] },
      { s: 'mitsuru', f: 'neutral', t: "I'd like to tell you something about my father. Only one thing. Then I'll stop." },
      { s: 'mitsuru', f: 'neutral', t: "He never asked anyone to stay. Not once in his life. He didn't need to. He had them on contracts. He had the night unit and the labs and my mother in a house with a fence round it, and he never said *stay* to a single person. He signed things. And they stayed." },
      { s: 'mitsuru', f: 'sad', t: "I always thought that was the difference between us. That I'd ask. That I'd at least have the decency to ask." },
      { s: 'mitsuru', f: 'sad', t: "Tonight I heard what I sound like asking. It sounded exactly like him signing." },
      { ifFlag: 'eqx-mitsuru-noodles', then: [
        { n: "She took the paper bag out of her coat, the old man's, folded at the top, and opened it, and took out one green sugar star, and held it out, down, over the arm of the couch, to where Solar sat on the floor." },
        { n: "Solar took it. Mitsuru took another, and put it in her own mouth, and cracked it between her back teeth, and closed her eyes for exactly one second.", sfx: 'crack' },
        { s: 'solar', f: 'tender', t: "Green." },
        { s: 'mitsuru', f: 'sad', t: "All of them. He's picked them out as well. Nobody asked him to. I seem to do that to people." }
      ] },
      { s: 'mitsuru', f: 'neutral', t: "It's two in the morning. I'm going to lie down. I'm not going to ask you anything. I'd like you to watch me not ask." },
      { n: "She lay down. On the couch under the terminal, on her side, in her coat, with her bare red hands together under her cheek like a child's, and looked at Solar on the floor, and didn't say anything, and didn't say anything, and Solar watched her not say it, which was harder to watch than anything on the floor of desks." },
      { choose: [
        { t: "(Stay. Sit right where you are till she's asleep.)", notes: 3, flag: 'eqx-mitsuru-stayed-up', then: [
          { n: "She stayed where she was, on the floor, her back against the couch, her head near Mitsuru's hands. She didn't say she was staying. Saying it would have made it something Mitsuru had been given, and she'd have had to carry it. She just didn't get up." },
          { n: "It took a long time. The monitors hummed. Fuuka was right; it was like a ship. Somewhere along the corridor, through two doors, a man coughed, and a woman said something in Korean, sleepily, and it stopped." },
          { n: "At three, Mitsuru's breathing changed. At ten past, one bare hand slid off the couch and came to rest on Solar's shoulder, heavy, asleep, the fingers curled, not holding, just there." },
          { n: "Solar didn't move it. She sat in the dark with Mitsuru Kirijo's sleeping hand on her shoulder and the watch on her wrist telling the right time for the first time since September, and at four, exactly four, she felt the hand tighten, once, and then, for the first time all year, let go, and stay asleep." }
        ] },
        { t: "Goodnight, Mitsuru. I'm going to bed. I'll be on the stairs at seven.", notes: 2, then: [
          { s: 'mitsuru', f: 'neutral', t: "...Seven. Good. That's a figure." },
          { n: "She went to the head of the stairs first. On the landing between the second floor and the third Ken was asleep on the step with his notebook open on his chest and a number written in it that she couldn't read in the dark.", sfx: 'steps-wood' },
          { n: "She went down and put his pencil back in the notebook's spine for him, very carefully, and came back up." },
          { n: "From her own door she looked back along the corridor to the line of green lamplight under the command room door. It was still on at four. Then it went out." }
        ] }
      ] }
    ] },
    // Rank 9 (after 1/11, Tuesday: the terrace in January, the Group's waterfront lot at night, an oil drum). Her "stop
    // keeping" turn, first half: the eleven-page plan comes out of the drawer and is burned. After 12/23 (she read the year's
    // dead aloud). Reads eqx-mitsuru-drawer-key (Solar has the key round her neck), eqx-mitsuru-floor-signed / -pending /
    // -hers, eqx-mitsuru-key, eqx-mitsuru-noodles, dead.shinjiro, dead.aigis. Sets eqx-mitsuru-plan-burned (all eleven pages)
    // or eqx-mitsuru-page-nine (she keeps page nine, the names, and burns the rest). Cosmetic. Ishida in narration only.
    { after: '1/11', title: '9: page nine', place: 'Port Island Station · Café Terrace', time: 'Evening', music: 'tender', scene: [
      { bg: 'eqx-cafe-terrace-winter' },
      { n: "January on the terrace was a different animal from December. December had stood in the street with its hands in its pockets; January sat down at your table. The heater glowed and did nothing." },
      { n: "The waiter had stopped coming out, and left a thermos of coffee and two cups on the table by the door with a note in careful English, *for Kirijo-san, please help yourself*, as if she were weather." },
      { n: "Mitsuru was wearing gloves. Wool ones. Pale gray, slightly uneven, the left thumb a little longer than the right. She saw Solar look at them and lifted one hand off the table and turned it over, palm up, so the uneven thumb showed." },
      { s: 'mitsuru', f: 'neutral', t: "Six forty-one. Sit down. Yes. Your Korean mother finished the second thumb. She gave them to me at New Year on the shrine steps and said something I didn't understand and Yunjin wouldn't translate it. She just laughed." },
      { s: 'mitsuru', f: 'neutral', t: "I've worn them to the board. Twice. Nobody said anything. One of the directors looked at them for the whole of item four. I think it was the best meeting the Group has had in a decade." },
      { s: 'solar', f: 'smirk', t: "What was item four?" },
      { s: 'mitsuru', f: 'neutral', t: "Depreciation of fixed assets. Nobody in the history of the Group has looked at anything for the whole of depreciation." },
      { n: "She poured two cups from the thermos without asking and pushed one across and sat with hers in both gray hands, not drinking it. The terrace was empty but for them." },
      { n: "Across the bay the bridge had its lamps on, the whole line, and she looked at it the way she always did, like someone across a room she'd decided not to speak to." },
      { s: 'mitsuru', f: 'serious', t: "I read their names. On the twenty-third. You were there." },
      { s: 'mitsuru', f: 'serious', t: "The Group asked me to say a few words for Theodore and I said the year's other names first. Then his. I hadn't planned to. I had a card. I didn't look at it. I'd known the names for months. I'd had them on page nine since the first one." }, // Dec 13 2026 (review) (the count is seven, eight or nine by path)
      { s: 'mitsuru', f: 'sad', t: "Page nine is the residents list. Of the plan. *Persons to be secured.* Every name, in order of arrival. I'd been adding to it all year. And I'd been taking them off. In pencil." },
      { s: 'mitsuru', f: 'sad', t: "And then in December I stopped taking them off and started writing the dates beside them instead, and I realized somewhere around the ninth that the list had turned into the other kind." },
      { ifFlag: 'dead.shinjiro', then: [
        { s: 'mitsuru', f: 'sad', t: "Aragaki's still on it in pencil. I told you. I can't rub it out and I can't write it in ink. He's the only name on page nine that's neither." }
      ] },
      { ifFlag: 'dead.aigis', then: [
        { s: 'mitsuru', f: 'sad', t: "Aigis is on it with no surname. I left a space for one. I've been leaving a space for one since the eighth of April last year. It's still there." }
      ] },
      { s: 'mitsuru', f: 'neutral', t: "I'd like to burn it. The plan. All eleven pages. Tonight. While I still want to." },
      { s: 'mitsuru', f: 'serious', t: "Not because it's wrong. Every page of it is correct. I'd like to burn it because if I don't I'll read it again on the couch at two in the morning, and one night I'll sign it, and I'll call it the right thing to do, and it will be, and I'll have become him." },
      { ifFlag: 'eqx-mitsuru-drawer-key', then: [
        { n: "She looked at Solar's collar. At the cord under it, the thin black one, and the small brass key that had lain against Solar's breastbone for months, warm, so long now that Solar only noticed it when she took a bath." }, // Dec 13 2026 (review) (rank 6 can play in November)
        { s: 'mitsuru', f: 'neutral', t: "You have the key. I gave it to you so I'd have to ask. I haven't asked. Not once. I'd like that noted." }, // Dec 13 2026 (review) (rank 6 can play in November)
        { s: 'mitsuru', f: 'neutral', t: "I'm asking now. It's the only thing I'll ask you for this year that I'm sure of." },
        { choose: [
          { t: "(Take the cord off over your head. Put the key in her gloved hand.)", notes: 3, then: [
            { n: "She took it off. The cord caught in her hair and she had to work it free, and Mitsuru watched her do it, and when Solar put the key in her gloved palm, still warm, Mitsuru closed her fingers on it and held it a long time without looking at it, the way you'd hold a stone somebody had carried for you up a hill." },
            { s: 'mitsuru', f: 'sad', t: "...It's warm. It's been in a person for months. I'd forgotten keys could be warm." } // Dec 13 2026 (review) (rank 9 can play into March)
          ] },
          { t: "I'll open it. You burn it. We both do a part.", notes: 3, then: [
            { s: 'mitsuru', f: 'neutral', t: "...Division of labor. Yes. That's sensible. That's a sensible proposal." }, // Dec 13 2026 (Kat's answers) (American spelling)
            { n: "She said it like she was accepting terms. She also, Solar saw, had to look away at the bridge for a moment before she could say anything else." }
          ] }
        ] }
      ], else: [
        { s: 'mitsuru', f: 'neutral', t: "I've had the key round my own neck for months. I've reached for it every night. I'm going to stop reaching for it. I'd like you to be there when I do." } // Dec 13 2026 (review) (rank 6 can play in November)
      ] },

      { place: 'Port Island · Kirijo Lot', time: 'Night', bg: 'eqx-kirijo-lot-evening', music: 'tender', soft: true },
      { n: "The Group's lot on the waterfront was empty at nine at night but for three company cars in a row under a sodium lamp and, by the chain-link at the water's edge, an oil drum. Mitsuru had had it brought. Of course she had." }, // Dec 13 2026 (review) (Mr. Ishida died at the equinox) // Dec 13 2026 (review) (Mr. Ishida died at the equinox)
      { n: "The Group's new driver had half filled it with dry wood, and laid a box of long kitchen matches on the lid, and then gone and sat in the farthest of the three cars with the engine off and the light off and his hat over his face, at a distance from which, he'd told Mitsuru on the phone, he would be unable to see anything at all." },
      { n: "Ishida would have done it exactly the same way." },
      { n: "She had the plan in a plain brown envelope. She'd brought it from the drawer in the command room in her inside pocket, against her chest, the whole way over on the bike, and Solar had felt the flat stiff shape of it against her own arms through Mitsuru's coat, as plain as a heartbeat." },
      { n: "She took the pages out under the lamp. Eleven. Typed, single spaced, version number in the header, *v.14*. Fourteen drafts. Solar hadn't known there'd been fourteen.", sfx: 'page' },
      { s: 'mitsuru', f: 'neutral', t: "Page two. Hours of curfew. Page three. Roll call. Page six. Consolidation of residents." },
      { n: "She said them the way she'd said the names at the funeral hall. Not reading. Knowing." },
      { s: 'mitsuru', f: 'neutral', t: "{!Page nine.!}" },
      { n: "She held it up to the light. The residents list." },
      { n: "Every name in the house, and the guesthouse, and the boarding house when there'd been one, and the fathers, and the mothers, and Koromaru, in her upright hand, in order of arrival, from the sixth of April: and beside some of them, in pencil, a date; and beside one or two, a pencil line that had been rubbed at and not rubbed out." },
      { n: "At the bottom, alone, last, under a space: *Solar.* The box for a surname left empty in the margin." },
      // CG: eqx-page-nine — a waterfront car park at night under one orange sodium lamp, Mitsuru Kirijo in a long dark coat and pale gray hand-knitted gloves holding a single typed page up to the light over a rusty oil drum with a small fire starting in it, Solar beside her with her hands in her coat pockets, the dark bay and a lit bridge behind them.
      { cg: 'eqx-page-nine' },
      { s: 'solar', f: 'neutral', t: "No surname." },
      { s: 'mitsuru', f: 'neutral', t: "I didn't have one I was sure of. I don't write down what I'm not sure of. You'll have noticed the pencil." },
      { choose: [
        { t: "Burn all of it. Page nine too.", notes: 3, flag: 'eqx-mitsuru-plan-burned', then: [
          { s: 'mitsuru', f: 'neutral', t: "...{_All of it._}" },
          { s: 'solar', f: 'serious', t: "The names aren't on paper. You said them out loud. They're in the room now. They don't need page nine." },
          { n: "Mitsuru looked at the page for a long time. Then she struck a match, and the flame went up blue and then yellow in the cold, and she touched it to the bottom corner of page nine first, before any of the others, under Solar's name, and held it while it caught." },
          { n: "She didn't drop it until it reached her gloves." },
          { n: "Then she dropped it into the drum, and then the other ten, one at a time, in order, two, three, six, the way she'd read them, and they went up in the drum with the wood under them and the fire stood up out of the rusty mouth of it, sudden and orange and loud, and threw their two shadows back across the lot, very long, all the way to the cars." }
        ] },
        { t: "Keep page nine. Burn the rest. The names are the only part that was ever yours.", notes: 3, flag: 'eqx-mitsuru-page-nine', then: [
          { n: "Mitsuru looked at her. Then at the page. Then, slowly, she folded page nine in half, and in half again, with her gloved fingers, very precisely, edge to edge, and put it in the inside pocket of her coat, against her chest, where the envelope had been." },
          { s: 'mitsuru', f: 'sad', t: "...Not as a plan. As a list. I'll copy the names into something with no header on it. Something that doesn't say *secured*." },
          { n: "Then she struck a match and burned the other ten. One at a time, in order. Two, three, six." },
          { n: "They went up in the drum with the wood under them and the fire stood up out of its rusty mouth, sudden and loud, and threw their shadows back across the lot, very long, all the way to the cars." }
        ] },
        { t: "(Hold out your hand for the matches. Let her decide which page goes first.)", notes: 2, then: [
          { n: "She held out her hand. Mitsuru put the box of matches in it, and then, without being asked, took them back, and struck one herself; and stood with it burning down toward her gloves, looking at the eleven pages in her other hand, for exactly as long as the match took.", sfx: 'scratch' },
          { n: "When it was nearly at her fingers she touched it to the corner of the whole stack at once, all eleven, and let them catch together, and dropped them in the drum together, and the fire stood up out of it sudden and loud, and Solar saw page nine go last, curling, her own name going brown and then black at the bottom of it and then gone." },
          { s: 'mitsuru', f: 'neutral', t: "...All of them at once. I find I didn't want to choose an order. I've chosen the order of everything for a year." }
        ] }
      ] },
      { cg: null },
      { n: "They stood at the drum and held their hands out to it, the way people stand at a fire on a building site at night, and for a long time neither of them spoke." },
      { n: "The bay slapped at the stones beyond the fence. A container ship went by out in the dark, lit up like a town, very slowly." },
      { s: 'mitsuru', f: 'neutral', t: "I'll draft it again. You know that. By spring. I'm very well prepared." },
      { s: 'mitsuru', f: 'neutral', t: "And I'll bring it here. And burn it. And draft it again. I think that may simply be what I'm like. I think I may have to burn a plan every few months for the rest of my life." },
      { s: 'mitsuru', f: 'sad', t: "...My father never burned one. Not one. He had every draft in a safe. I found them after. Thirty years of plans for things nobody wanted." },
      { choose: [
        { t: "Then this is the difference. Not that you don't write them. That you burn them.", notes: 3, then: [
          { n: "Mitsuru turned her head and looked at her across the drum, through the heat shimmer, with the fire on one side of her face." },
          { s: 'mitsuru', f: 'neutral', t: "...Yes. I'd like that to be the difference. I'll accept that as the difference. Provisionally." },
          { s: 'mitsuru', f: 'flustered', t: "That's a joke. Provisionally. Mr. Ishida always said I should signal them. I'm signalling." } // Dec 13 2026 (review) (Mr. Ishida died at the equinox)
        ] },
        { t: "Call me when you've drafted it. I'll bring the matches.", notes: 3, then: [
          { s: 'mitsuru', f: 'neutral', t: "...You might not be here. In spring. I don't know where you'll be. I'm not asking." },
          { s: 'solar', f: 'happy', t: "Then call your driver. He'll bring the drum." }, // Dec 13 2026 (review) (Mr. Ishida died at the equinox)
          { n: "From the farthest car, a long way off, with its windows shut and its light off and a hat over a face that could see nothing at all, there came, very faintly, the sound of a man coughing in a way that was almost certainly a laugh." }
        ] }
      ] },
      { ifFlag: 'eqx-mitsuru-noodles', then: [
        { n: "On the way home she stopped at the stall under the monorail. It was Thursday on the old man's calendar, whatever day it was on everyone else's. Two bowls under the blue curtain, steaming, with the trains going over.", sfx: 'plate' },
        { n: "She ate all of hers, and the egg, and drank the broth, holding the bowl in both gray gloves, and the old man watched her do it and said nothing. When she'd finished he took the bowl." },
        { s: 'noodle-man', t: "Good." },
        { n: "Just that, as if to a child who had finished something hard." }
      ] },
      { n: "At the dorm she went up to the command room, and Solar went with her to the door and stopped there. The old desk against the wall under the terminal. The drawer." },
      { n: "She pulled it open. It was empty but for the lease and Solar's enrollment form, side by side, the same heavy pressed hand on both, and a pen that didn't work." },
      { n: "She looked at it empty for a while. Then she shut it, and didn't lock it, and lay down on the couch in her coat with her gloves still on, on her back, with her hands folded on her chest, and looked at the ceiling." },
      { s: 'mitsuru', f: 'neutral', t: "...It's unlocked. I'd like you to know I'm lying here knowing it's unlocked." },
      { s: 'solar', f: 'tender', t: "I know. I'm standing here knowing it too." },
      { s: 'mitsuru', f: 'neutral', t: "Good. Then there are two of us. That's a quorum." },
      { s: 'mitsuru', f: 'neutral', t: "Goodnight, Solar. I'm not going to wake at four. I've decided. I'll let you know next time whether it worked." } // Dec 13 2026 (review) (weekday pin)
    ] },
    // Rank 10, MAX (after 2/22, Tuesday: after the 2/18 op; the terrace on the first evening it's warm enough to sit out
    // without the heater, the dorm at night, Moonlight Bridge on the bike). Her "stop keeping" turn, second half: the
    // dorm's renewal is due to the Group by the end of February; she files it, and she rewrites the house rules: the 16:00
    // lock comes off, every resident gets a key. Then the ride: she doesn't ask Solar where to go; for once she says where
    // she wants to go. Reads eqx-mitsuru-floor-signed / -pending / -hers, asks.mitsuru, eqx-mitsuru-plan-burned / -page-nine,
    // eqx-mitsuru-key, eqx-mitsuru-pending, dead.junpei, dead.shinjiro, dead.aigis, eqx-aki-let-go / eqx-her-call. Sets one of
    // eqx-mitsuru-term-blank / -term-year / -term-pending (what she writes in TERM), and eqx-mitsuru-ride (cosmetic).
    { after: '2/22', title: '10: residents may', place: 'Port Island Station · Café Terrace', time: 'Evening', music: 'tender', scene: [
      { bg: 'eqx-cafe-terrace-evening' },
      { n: "The heater was off. {|}That was the first thing." },
      { n: "The first evening since September that the terrace's one patio heater had stood cold over its table, a tall dead lamp, because the air coming up from the bay at six had something soft in it, wet earth and salt and the faint green smell of the plane trees round the station thinking about it." },
      { n: "Mitsuru was at the table under it anyway, from habit. No gloves. Her hands bare on the metal, the knuckles still a little rough but not red any more, and between them, flat, squared to the table's edge, a form." },
      { ifFlag: 'eqx-bd-mitsuru-folder', then: [ // Nov 28 2026 (sweep 2): remembered
        { n: "Since her birthday Solar had done the Thursday forms with her, side by side at the long table on the fourth floor, the slow half, the names copied a stroke at a time from the list clipped to the front." },
        { n: "Neither of them had ever mentioned it. That was how Mitsuru said thank you for things she'd already said thank you for once." }
      ] },
      { ifFlag: 'eqx-bd-mitsuru-roof', then: [ // Nov 28 2026 (sweep 2): remembered
        { n: "Since her birthday, since the roof and the six of them at the rail in their coats without a word, Mitsuru had stopped working past eight. Not every night. Most." },
        { n: "At eight she'd close whatever was in front of her and look up, as if waiting to see who'd come and stand at a rail with her, and somebody always did." }
      ] },
      { ifFlag: 'dead.junpei', then: [
        { n: "She looked tired. Not the old tiredness, the four-in-the-morning kind. Something underneath it, newer, that hadn't been there in January. She'd been on the rope on the eighteenth, two people above Akihiko. She'd heard all of it on the comms." },
        { n: "She'd been the one, at dawn, in the courtyard, who'd said his name first, *Iori*, out loud, to the frozen paving, before anyone else could, because she'd decided at the funeral hall in December that she would always be the one who said them." },
        { s: 'mitsuru', f: 'sad', t: "Six forty. Sit down. I'm sorry. I'm going to be poor company for the first few minutes. I've just come from the stone." },
        { s: 'mitsuru', f: 'sad', t: "His father's beside him. Or he's beside his father. I had them put in the same row. I don't know if that was right. Nobody was left to ask." }
      ], else: [
        { s: 'mitsuru', f: 'neutral', t: "Six forty. Sit down. No heater. I asked them not to light it. I'd like to find out what this terrace is like when it's simply evening." }
      ] },
      { n: "She turned the form round so it faced Solar. The dorm's renewal, next year's. The real one, from the Group, with the crest at the top and the column of boxes down the side. Every box filled in, in her small upright hand, except one." }, // Dec 13 2026 (Kat's answers) (rank 3/4 filed this year's renewal in June; this is next year's)
      { n: "*TERM:* and the box." },
      { s: 'mitsuru', f: 'neutral', t: "It's due on the twenty-eighth. To the board. I've had it in my folder since it came, with that box empty. It's the longest I've ever left a form." }, // Dec 13 2026 (Kat's answers) (rank 3/4 filed this year's renewal in June; this is next year's)
      { ifFlag: 'eqx-mitsuru-floor-signed', then: [
        { s: 'mitsuru', f: 'sad', t: "You signed the one in the Well for me. Under *stay*. I slept through every night after. I woke at four, every morning, exactly, rested, and lay there feeling the shape of what you'd paid." }, // Dec 13 2026 (review) (rank 8 can play in January)
        { s: 'mitsuru', f: 'sad', t: "I'm not going to let you sign this one. I'd like you to know that's not a punishment. It's the opposite. I'd like to pay for one thing myself." }
      ] },
      { ifFlag: 'eqx-mitsuru-floor-pending', then: [
        { s: 'mitsuru', f: 'neutral', t: "In the Well you stamped it. {!PENDING.!} In red. On a legal document. I've thought about that every day since. I've decided it was the most correct thing anybody has ever done to paperwork in my presence." }
      ] },
      { ifFlag: 'eqx-mitsuru-floor-hers', then: [
        { s: 'mitsuru', f: 'neutral', t: "In the Well you gave me the pen. I put it down. I said no. I've been finding out what I'm like when I don't. It turns out I'm a person who sleeps badly and is sometimes, briefly, quite happy. I hadn't known that about myself." }
      ] },
      { s: 'mitsuru', f: 'serious', t: "And there's this." },
      { n: "She took a second sheet out of the folder. Not a Group form. Plain paper, one page, typed, with no crest and no version number and a title at the top in capitals.", sfx: 'page' },
      { n: "*IWATODAI DORMITORY. HOUSE RULES. (DRAFT.)*" },
      { n: "There were three of them." },
      { n: "*1. The front door is not locked before midnight.*" },
      { n: "*2. Every resident will be given a key. Residents may come and go.*" },
      { n: "*3. Anyone who leaves the building after dark will tell one other person where they are going. Any other person. Not necessarily the chair.*" },
      { s: 'mitsuru', f: 'neutral', t: "The old ones were eleven pages. You burned them. With me. These are one. I've had forty keys cut. The driver collected them this morning. He says the locksmith asked if we were opening a hotel." }, // Dec 13 2026 (review) (Mr. Ishida died at the equinox)
      { s: 'solar', f: 'smirk', t: "What did he tell him?" },
      { s: 'mitsuru', f: 'neutral', t: "That it was a household. The locksmith said that was worse." },
      { s: 'mitsuru', f: 'sad', t: "I've locked that door at four o'clock every afternoon since September. Every afternoon. I've stood in the hall with the key and turned it and listened to the bolt go and felt, every single time, *there, now they're safe*." },
      { s: 'mitsuru', f: 'sad', t: "And it was true. And it was the tiger's sentence, word for word. I read it on a floor of desks in my own voice." },
      { ifBefore: '3/5', then: [
        { s: 'mitsuru', f: 'serious', t: "It's gone now. The Well. There's no floors. Chenle says there's only the rope and the field. On the fifth there's one more night and then, one way or another, there isn't a Dark Hour to lock a door against." },
        { s: 'mitsuru', f: 'neutral', t: "So I'd like to find out what it's like to leave a door open for the nights that are left. While it's still a little dangerous. While it still costs something." }
      ], else: [
        { s: 'mitsuru', f: 'serious', t: "It's gone now. The Well. The hour. I locked that door every afternoon against a thing with a time on it, and the time's gone. I went on locking it anyway. I'd like that on the record." },
        { s: 'mitsuru', f: 'neutral', t: "So I'd like to find out what it's like to leave a door open when nothing makes me shut it. I'd expected that to be easy. It still costs something." }
      ] },
      { choose: [
        { t: "Rule three's the best rule anybody's ever written.", notes: 3, then: [
          { s: 'mitsuru', f: 'neutral', t: "...It took me nine days. Rule three. The first draft said *will inform the chair*. The second said *will inform a senior resident*. It got shorter every draft. I kept taking myself out of it." },
          { s: 'mitsuru', f: 'sad', t: "*Not necessarily the chair.* I wrote that at four in the morning. I cried a little. I'm telling you because rule three applies to that as well." }
        ] },
        { t: "Forty keys. You counted us.", notes: 2, then: [
          { s: 'mitsuru', f: 'neutral', t: "Of course I counted you. I'll always count you. I've accepted that. Counting isn't keeping. I'm learning to tell them apart. It's like learning to tell two of Mrs. Kim's soups apart. They taste identical until suddenly they don't." }
        ] }
      ] },
      { n: "She took the cap off her pen. The good one. She held it over the empty box on the renewal, *TERM:*, and her hand was steady, and she didn't write." },
      { s: 'mitsuru', f: 'neutral', t: "I'm not going to ask you what to put. I want you to watch me decide. That's all. That's the whole request. Sit there and watch Mitsuru Kirijo fill in a box." },
      // CG: eqx-term — a café terrace table at dusk with a cold patio heater overhead, Mitsuru Kirijo bare-handed holding an uncapped fountain pen over a single empty box on an official form, a plain typed page beside it headed HOUSE RULES, and Solar across the table watching her, chin in her hand, a lit station behind them.
      { cg: 'eqx-term' },
      { choose: [
        { t: "(Watch. Say nothing at all.)", notes: 3, then: [
          { n: "She watched. She put her chin in her hand and watched Mitsuru Kirijo fill in a box, and said nothing at all, and it was, she thought afterward, one of the hardest things she'd done all year, because she wanted very badly to say something, and every possible thing would have been a hand on the pen." }
        ] },
        { t: "(Watch. And when she looks up, smile.)", notes: 3, then: [
          { n: "She watched. Mitsuru didn't look up for a long time. When she did, once, quickly, over the pen, the glance she gave clocks, Solar smiled at her; not encouragement, not anything; just a smile, the kind you'd give someone across a table on an ordinary evening. Mitsuru looked down again, and her ear had gone pink." }
        ] }
      ] },
      { ifChoice: { 'asks.mitsuru': 'yes' }, then: [
        { n: "She wrote. *One year.* The way she'd always filed it, every year until this one." },
        { n: "Then she stopped, and looked at it, and drew a single neat ruled line through it, the way the Well had shown her, and under it, smaller, in the same hand, wrote: *Until the last resident leaves. Then one day more, to air the rooms.*" }, // Dec 13 2026 (Kat's answers) (rank 3/4 filed this year's renewal in June; this is next year's)
        { flag: 'eqx-mitsuru-term-year' },
        { s: 'mitsuru', f: 'sad', t: "...You said *indefinitely*, under the green lamp. To the dorm. I've kept it on file ever since. I'm keeping it. I'm just adding a date it ends. Everything I keep from now on has a date it ends. I'm told that's how other people keep things." } // Dec 13 2026 (review) (rank 3 can play in July; she didn't say stay)
      ], else: [ { ifChoice: { 'asks.mitsuru': 'no' }, then: [
        { n: "She wrote, small, upright, in the box: *As required.* And then, after a long moment, crossed out *required* and wrote above it, very neatly, *wanted*." },
        { flag: 'eqx-mitsuru-term-blank' },
        { s: 'mitsuru', f: 'neutral', t: "*As wanted.* The board will hate it. Legal will send it back. I'll send it back to Legal. That's a fight I'd like to have." }
      ], else: [
        { ifFlag: 'eqx-mitsuru-pending', then: [
          { n: "She didn't write. She opened her bag and took out a small wooden stamp with the handle worn pale, a stamp that wasn't hers, Solar realized. Solar's. The one from the council. She must have taken it out of Solar's bag in the command room, at some point, and kept it." }, // Dec 13 2026 (review) (it was Solar's, carried in Solar's bag)
          { n: "She had a flat tin of the Group's red ink in the bag as well. She pressed the stamp into it, and then once, square, in the box. *PENDING.* In red." },
          { flag: 'eqx-mitsuru-term-pending' },
          { s: 'mitsuru', f: 'flustered', t: "...I borrowed it. From your bag. I'll give it back tonight. I'd like it noted that I borrowed it. Not kept. I'm not keeping anything without a date it ends." } // Dec 13 2026 (review) (rank 8 can play in January)
        ], else: [
          { n: "She didn't write anything. She looked at the empty box for a long time with the pen over it." },
          { n: "Then she capped the pen, and signed the bottom of the form, her full name, the long stroke under the surname exactly the length it always was, and left *TERM:* empty, clean, and squared the form in the folder.", sfx: 'scratch' },
          { flag: 'eqx-mitsuru-term-blank' },
          { s: 'mitsuru', f: 'neutral', t: "...Empty. The board will send it back. I'll file it again. Empty. Until somebody tells me what goes in it, and I'd like that somebody to be the residents, and I'd like them to tell me by leaving or not leaving, and not by being asked." }
        ] }
      ] }] },
      { cg: null },
      { s: 'mitsuru', f: 'neutral', t: "There. That's done. It took ten months {|}and four seconds." },
      { s: 'solar', f: 'happy', t: "How does it feel?" },
      { s: 'mitsuru', f: 'neutral', t: "Like signing for a parcel. I'd expected more. I'm told that's usual." },

      { place: 'Moonlight Bridge', time: 'Night', bg: 'moonlightbridge-night', music: 'night', soft: true },
      { n: "She had the bike in the station's staff lot, which the station still didn't allow, and the spare helmet was strapped on the back with Solar's name engraved small and neat in the shell, the way it had been in another year." },
      { n: "She took it off the strap and held it out at arm's length, the way she always had." },
      { s: 'mitsuru', f: 'neutral', t: "I've driven you everywhere this year. Home, mostly. The long way and the short way and over this bridge more times than I'd like to count, and I've counted." },
      { s: 'mitsuru', f: 'serious', t: "Tonight I'd like to drive somewhere I want to go. For no reason. Not to get anybody home. I'd like you to come. I'm not asking where you'd like to go. I'm telling you where I'm going." },
      { s: 'mitsuru', f: 'neutral', t: "...That's a request. Not an order. I've been practicing the difference on the new driver. He says I'm improving." }, // Dec 13 2026 (review) (Mr. Ishida died at the equinox) // Dec 13 2026 (Kat's answers) (American spelling)
      { choose: [
        { t: "(Put the helmet on. Get on behind her.)", notes: 3, flag: 'eqx-mitsuru-ride', then: [
          { n: "She put it on. Mitsuru reached over and did the buckle under her chin, as carefully as for a child, out of a year's habit, and then stopped halfway, and took her hands back, and let Solar do the last of it herself.", sfx: 'buckle' }
        ] },
        { t: "Where are we going?", notes: 2, flag: 'eqx-mitsuru-ride', then: [
          { s: 'mitsuru', f: 'neutral', t: "The sea. The other side of the island. There's a place at the end of the old breakwater where you can see nothing at all but water. I used to go there when I was fourteen. I haven't been since my father died. I'd like to see if it's still there." }
        ] }
      ] },
      { n: "She took the bridge, and then not the turn for Iwatodai. She went on. Out across the island in the dark, past the station and the Group's tower lit up to the top, past the hospital, past the last streetlights." },
      { n: "Then a road along the water with nothing on one side but the bay and nothing on the other but reeds, and the bike's light going ahead of them along it, and Solar's arms round her waist and the wind coming soft off the water, almost warm." },
      { n: "At the end of the old breakwater she stopped the engine. The silence came down all at once. There was nothing. Water in front, black, going out to a line where it turned into sky. No lights. No bridge. No town. The sound of the sea against the concrete under them, slow, and their two breaths." },
      { n: "Mitsuru took her helmet off and sat on the bike with it in her lap and looked at nothing." },
      { s: 'mitsuru', f: 'neutral', t: "...It hasn't moved. I'd wondered. It's exactly the same. It doesn't care about any of it. I used to find that very comforting." },
      { s: 'mitsuru', f: 'neutral', t: "I'd come here and sit for an hour and nobody knew where I was. Not Ishida. Not my father. It was the only hour of the week that wasn't on anybody's form." },
      { s: 'mitsuru', f: 'sad', t: "I haven't had one of those since. Not one hour in four years that wasn't on a form somewhere. I'd forgotten I used to want them." },
      { ifFlag: 'dead.junpei', then: [
        { s: 'mitsuru', f: 'sad', t: "Iori asked me once, the first spring he lived in the dorm, what I did for fun. I said I read the minutes of other companies' board meetings. He thought it was a joke." },
        { s: 'mitsuru', f: 'sad', t: "He laughed for about a minute. I didn't correct him. I'd like to have told him about this place. I'd like to have had something to tell him." }
      ] },
      { ifFlag: 'eqx-her-call', then: [
        { s: 'mitsuru', f: 'neutral', t: "Iori wrote *IT'S HER CALL* on the inside of my front door. The command room's. In marker. On the eighteenth, at dawn, when we got back. I haven't had it cleaned. It's the first graffiti I've ever approved." }
      ] },
      { choose: [
        { t: "Then this hour's not on any form. I won't tell anyone where you were.", notes: 3, then: [
          { s: 'mitsuru', f: 'neutral', t: "...Rule three. I have to tell one other person where I'm going after dark." },
          { s: 'solar', f: 'happy', t: "You told me. I'm the other person." },
          { s: 'mitsuru', f: 'flustered', t: "...So I did. So I'm in compliance. That's— yes. That's very satisfying, actually. I've written a rule I can keep by sitting on a breakwater." }
        ] },
        { t: "(Don't say anything. Sit on the bike and look at nothing with her.)", notes: 3, then: [
          { n: "She didn't say anything. She sat on the back of the bike with her helmet in her lap and her arms loose round Mitsuru's waist and looked at nothing with her, the black water, the line where it turned into sky, and after a long time Mitsuru leaned back, very slightly, against her, as against a wall she'd only just noticed was there, and didn't straighten up again." }
        ] }
      ] },
      { s: 'mitsuru', f: 'neutral', t: "I'm going to say something and then I'm going to start the engine and we're not going to discuss it." },
      { s: 'mitsuru', f: 'serious', t: "I don't know where you'll be when it's over. I've stopped trying to find out. If it's here, there's a key with your name on it on the hook by the door. If it isn't, there's a key with your name on it on the hook by the door." }, // Dec 13 2026 (review) (rank 10 can play in March)
      { s: 'mitsuru', f: 'sad', t: "It's the same key either way. That's the only thing about it I've decided. Everything else is yours." },
      { n: "She put her helmet on. She started the engine." },
      { n: "The light went out ahead of them along the breakwater, and the sea went back to being a sound behind them, and she drove home the long way, by the river, which none of them had taken since the autumn, slowly, the whole length of it, without once looking in her mirror to see if Solar was still holding on." },
      { place: 'Iwatodai Dorm · Front Hall', time: 'Late Night', bg: 'iwatodaidorm-front-night', soft: true },
      { n: "The front door was unlocked. It was eleven-forty. Mitsuru put her hand on the handle and stopped, and Solar saw her do it: the year's whole reflex, the key coming up in her other hand toward a lock that didn't need it. She stood like that for a second." },
      { n: "Then she put the key back in her pocket, and opened the door, and went in, and left it on the latch behind her for whoever was still out.", sfx: 'door-open' },
      { n: "On the wall inside, by the shoe shelf, there was a new board. Forty hooks in four rows, screwed in very straight, with a key on each, and a name on a strip of white tape above each key in Mitsuru's upright hand." },
      { n: "The household. The guesthouse. The parents. Koromaru, whose key was on a hook at dog height, which was absurd, which she had clearly done on purpose." },
      { s: 'solar', f: 'laughing', t: "Koromaru has a key." },
      { s: 'mitsuru', f: 'neutral', t: "He's a resident. I wasn't going to start with an exception." },
      { n: "At the end of the bottom row, a hook with a key on it, and above it on its strip of tape, no surname, just the one name all three of her lives agreed on." }
    ] }
  ],
  // After MAX. Shown in order, then rotated (Tuesday and Thursday evenings, the terrace).
  afterMax: [
    { place: 'Port Island Station · Café Terrace', time: 'Evening', scene: [
      { bg: 'eqx-cafe-terrace-evening', music: 'city' },
      { n: "Mitsuru had a book. Not a folder. A novel, a fat paperback with a cracked spine and a woman on the cover looking out to sea, open face down on the table beside her coffee, and when Solar sat down she put her hand flat on it as if it might get away." },
      { s: 'mitsuru', f: 'flustered', t: "Saori recommended it. From the library. I asked her for something with no useful information in it whatsoever. She thought about it for a long time and came back with this. It's about a lighthouse. Nothing happens. I'm on page two hundred. I'm furious about how much I care." },
      { s: 'solar', f: 'smirk', t: "You're furious at a lighthouse." },
      { s: 'mitsuru', f: 'serious', t: "They haven't gone to it. A boy was promised the lighthouse on page one and the weather won't do. I've started checking the weather every chapter. On his behalf." },
      { choose: [
        { t: "What happens on page two hundred?", notes: 2, then: [
          { s: 'mitsuru', f: 'neutral', t: "A woman knits a stocking. For forty pages. I'd have had Legal look at it. I couldn't put it down." }
        ] },
        { t: "(Order two more coffees. Let her read.)", notes: 3, then: [
          { n: "She ordered two more coffees and sat with hers while Mitsuru read, the terrace emptying round them and the lights coming on in the station, and every few pages Mitsuru made a small sound through her nose, at a sentence, and once turned the book round without a word and pointed at a line, and it was a line about somebody waiting for a boat, and Solar read it and gave the book back, and neither of them said anything about it.", sfx: 'page' }
        ] }
      ] }
    ] },
    { place: 'Iwatodai Dorm · Front Hall', time: 'Night', scene: [
      { bg: 'iwatodaidorm-front-night', music: 'dorm' },
      { n: "Mitsuru was in the front hall at eleven with a cup of tea, standing by the board of keys, not counting them. She said so, when Solar came down the stairs, without turning round." },
      { s: 'mitsuru', f: 'neutral', t: "I'm not counting them. I'd like that understood. I'm looking at them." },
      { n: "Four hooks were empty. Hanni and Hyein, at the late film in Paulownia Mall, Hyein had written it on the pad by the board under rule three, *cinema, back by 12, HANNI WILL BE LOUD ON THE STAIRS, sorry in advance*. Jaehyun, at the guesthouse with his father. Akihiko, running." },
      { s: 'mitsuru', f: 'neutral', t: "Four out. In the dark. Of their own accord. With a note. I've been standing here for twenty minutes trying to decide how I feel about it." },
      { s: 'solar', f: 'neutral', t: "How do you feel about it?" },
      { s: 'mitsuru', f: 'sad', t: "...Terrified. And something else. Something with no name on the form. I think it may be what people mean by proud." },
      { s: 'solar', f: 'smirk', t: "You counted them." },
      { s: 'mitsuru', f: 'flustered', t: "Once. On arrival. That's an inventory. It isn't a habit." },
      { n: "At five to twelve there was a crash on the front step, and Hanni's voice, loud, on the stairs, exactly as promised, and Hyein hushing her, and the door opening on its latch.", sfx: 'door-open' },
      { n: "And Mitsuru turned round to the stairs with her tea, very quickly, so they wouldn't see her standing by the board, and went up ahead of them, and Solar heard her say, on the landing, to nobody, *four*, very softly, like a sigh." }
    ] }
  ]
});
