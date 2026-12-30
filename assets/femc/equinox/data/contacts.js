/* Persona 3: Equinox · phone Contacts cards (Nov 27 2026). FEMC_GAME_CONTACTS[link id], one card per Equinox link in links.js
   (33: group, duo and couple links get one card keyed by the link id, as core.js contactCard reads it; the Tower link is 'unknown').
   Format: core.js "Life sim" header: birthday / food / hobbies (string, or { t, rank } shown from the rank whose scene establishes
   it), learned { 2, 4, 6, 8, 10 (+ 12, 14 for the six 15-rank romances) } (string, or { t, romance } for romance-route wording).
   New field `days`: what their days are now, per Kat's "Everyone's days" ruling (EQUINOX-PLAN.md): every novel arrival is a Kirijo
   exchange student at Gekkoukan (3-F: Solar, Haechan, Yukari, Junpei, Fuuka, Aigis, Hanni, Hyein, Minji; Eunchae and Niki second-
   years; the rest third-years); Mitsuru and Akihiko at university; parents, Mrs. Oka, Shinjiro work; Ken his own school.
   core.js / ui.js don't show `days` yet (contactCard would need `days: field(c.days)` and ui.js a 'Their days' fact row).
   Sources: each card's comment names the ranks its lines come from; nothing invented beyond the link files (and Solstice's
   living-contacts-1..4.js where a fact still holds a year later). No invites (dayInvite) here. Loads after links.js. */
(() => {
  const C = (window.FEMC_GAME_CONTACTS ||= {});

  /* ── contacts-A ── */
  // akihiko: birthday/food from Solstice's card (living-contacts-1); hobbies ranks 1-2, 7; days per the ruling + rank 1 (lectures, then the pier);
  // learned 2 = rank 2, 4 = ranks 3-4 (the hand, the arrangement), 6 = ranks 5-6 (Jaesang at six), 8 = rank 7 (Kanda-san's key) / romance rank 8 (the inch),
  // 10 = rank 10, 12 = rank 12, 14 = rank 14.
  C['akihiko'] = {
    birthday: '9/22',
    food: 'Hagakure ramen, still. The egg is "protein" and still ends up in my bowl.',
    hobbies: 'Running the Port Island pier, gate to the last bollard and back, timed. Boxing.',
    days: 'Lectures at the university on Port Island, done by the afternoon. Then the pier until the light goes.',
    learned: {
      2: 'Runs the pier three times a week: three hundred and twelve meters, nobody on it. Times everything.',
      4: 'His hand closes on things by itself now. Rails, sheets. Haechan has the job of opening it.',
      6: 'Jaesang runs with him at six every morning. He runs at Jaesang\'s speed and says nothing about it.',
      8: { t: 'Kanda-san gave him the key to the boxing gym under the monorail. It shuts at six for supper.',
           romance: 'Left the last inch to me, on the roof in December. His call was my call.' },
      10: 'Locked Kanda-san\'s gym and posted the key back through the letterbox. "It was a really good gym."',
      12: 'Ticked one box on the program form and posted it. Won\'t tell anyone which. "Mine."',
      14: 'Jaesang has timed him every day since December. Finally said something to him that wasn\'t a number.'
    }
  };

  // shinjiro: hobbies Solstice (cooking) + ranks 5, 7 (roof garden, seed); food rank 8 (the persimmons); days per the ruling (home: ward till 5/29, then
  // the dorm kitchen evenings; the file names no job, so 'work and errands' is the ruling's words only);
  // learned 2 = rank 1 (putty), 4 = rank 4 (curry for nineteen, Mr. Kuroda), 6 = rank 6 (the pan), 8 = rank 8 (first snow) / romance rank 8 route,
  // 10 = rank 10 (his own sheet), 12 = rank 12 (the curry for Ken's book), 14 = rank 14 (small food for Aki). Ranks 9-15 only on the lived path.
  C['shinjiro'] = {
    food: { t: 'Persimmons he peeled and hung in the kitchen window himself. Ready "first snow, give or take."', rank: 8 },
    hobbies: 'Cooking. He\'d say it\'s just food. The roof garden: tomatoes, shiso, onions. Saves the seed.',
    days: 'On the ward at Tatsumi Memorial until late May. Now hand therapy, work and errands, and the dorm kitchen every evening.',
    learned: {
      2: 'Squeezes therapy putty on the ward like it owes him money. The right hand lags behind.',
      4: 'Made curry for nineteen in the big pot. I do the onions. Mr. Kuroda eats with us now.',
      6: 'Held a full pan for ten seconds with his right hand. I counted. He cooked something real.',
      8: { t: 'Slept through last winter. Wants to be awake for this one. Asked me to wake him for the first snow.',
           romance: 'Checks the window for snow every morning now. I promised to wake him for the first one.' },
      10: 'Wrote his own goal sheet with his right hand. A minute and a half. Not showing anyone till summer.',
      12: 'Dictated the one real curry for Ken\'s book. Five onions, cooked till you\'re bored, then angry, then halfway.',
      14: 'Makes food small enough to sit on an open hand, so Aki can tip it in. Aki ate eleven.'
    }
  };

  // mitsuru: food Solstice (nikuman) + rank 1 (the terrace coffee); hobbies Solstice + rank 4 (the bike, its spare key); days ranks 1 + home hint
  // ("between lectures and the Group"); learned 2 = ranks 1-2, 4 = rank 4, 6 = rank 5 (Mr. Ishida), 8 = rank 8 (leather gloves), 10 = rank 9 (the gray gloves).
  C['mitsuru'] = {
    food: 'Black coffee on the station terrace, left to go cold. Nikuman from a steamer, still the best item on the list.',
    hobbies: 'Her motorcycle, ridden precisely and much too fast. Lists. Fencing, when the Group allows it.',
    days: 'Seminars at the university on Port Island, then the Group. She leaves most seminars when it telephones.',
    learned: {
      2: 'Six forty-five means six forty-five. Keeps my figures from the house in a notebook, exactly as I remember them.',
      4: 'Agreed to stop trying, for one evening. I\'m supposed to tell her if she starts again.',
      6: 'Has asked Mr. Ishida every year for eleven years to call her Kirijo-san. He never does.',
      8: 'Doesn\'t wear her leather gloves in the house anymore. She\'s owned leather gloves since she was six.',
      10: 'Wears the gray gloves my Korean mother knitted her, uneven thumb and all. Wore them to the board twice.'
    }
  };

  // yukari: hobbies Solstice (archery) + rank 2 (the photo booth); no food fact in either file, so no food line; days per the ruling + her home
  // (the range Mon/Wed/Fri); learned 2 = rank 2, 4 = rank 3 (her mom's texts), 6 = rank 5 (Obon), 8 = ranks 6 and 8 (the hair), 10 = rank 9 (shooting lesson).
  C['yukari'] = {
    hobbies: 'Archery: back, not arms. Photo-booth strips at Paulownia, whenever she has a coupon.',
    days: 'Class 3-F with me at Gekkoukan, then archery club at the range on Monday, Wednesday and Friday.',
    learned: {
      2: 'Still mad at me for being gone. Accurately mad now, she says. It\'s a different skill.',
      4: 'Texts her mom twice a year, with a period. Hasn\'t told her she\'s still in the club.',
      6: 'Goes to her dad\'s grave at Obon, the temple on the hill behind the station. Usually alone.',
      8: 'Wanted to be the one who holds the hair next time. In December, she was.',
      10: 'Taught me to shoot with her hands on my back so I wouldn\'t look round. I didn\'t.'
    }
  };

  // aigis: no food (she doesn't eat; none in either file); hobbies ranks 1-2 (the file, the census, sunsets); days per the ruling + her home (the roof);
  // learned 2 = rank 2 (Junpei's notebook), 4 = rank 4 (one centimeter), 6 = rank 5 (the tomato), 8 = rank 7 ("today, nothing stopped"), 10 = rank 9 (standing).
  // Ranks 9-10 only if she lived 11/22.
  C['aigis'] = {
    hobbies: 'Keeps a file of every reading she can\'t place, and a census of the building. Reports the sunset.',
    days: 'Class 3-F with me at Gekkoukan. Evenings on the dorm roof, at the rail, very straight.',
    learned: {
      2: 'Junpei gave her a notebook. She doesn\'t need to hold a file. She finds she likes holding it.',
      4: 'Stands behind my left shoulder. Moved back one centimeter when I asked. A correction, not disobeying.',
      6: 'Grew a tomato. It went red on the eleventh of July, after nineteen days. Junpei ate it.',
      8: 'Stopped starting with the sunset. Now she starts with what didn\'t stop today.',
      10: 'Stood on the roof for four hours because people do that when they don\'t know what else to do.'
    }
  };

  // junpei: food Solstice + rank 1 ("still consommé"); hobbies ranks 1-2 (the TV, the book); days per the ruling + his home (the lounge couch);
  // learned 2 = rank 1 (the grid at seven), 4 = rank 3 (the frog notebook), 6 = rank 5 (his dad), 8 = rank 8 (the glove), 10 = rank 10 (asked the house).
  C['junpei'] = {
    food: 'Consommé chips. Still. He\'s a man of two principles, and this is one of them.',
    hobbies: 'Baseball on TV with the sound off, yelled at anyway. Running the house betting book.',
    days: 'Class 3-F with me at Gekkoukan. Evenings on the lounge couch nearest the TV, doing the grid.',
    learned: {
      2: 'Ticks the house grid every morning at seven. Mitsuru does two a.m. Between them, the clock\'s covered.',
      4: 'Bought the frog notebook because the other one said BELIEVE. He\'s not a BELIEVE guy.',
      6: 'Throws with his old man again, at the riverside ball park. It started with one phone call.',
      8: 'His dad gave him a glove. "A glove\'s for throwing, not for keeping under your arm."',
      10: 'Asked the whole house whether he\'s holding us up or holding us down. Mitsuru said up.'
    }
  };

  /* ── contacts-C ── */
  // haechan: hobbies R1-R5 (recorder, the song) + Solstice; food R2 (two cans from the machine at the bottom of the strip, ten past eleven); days per ruling (3-F) + home (laundry room, any night). learned: 2 R2 (the dryer, "a household"), 4 R2 (the gap in the song, not asking her to sing), 6 R5 (laundry-room booth, tape on the floor, "if anything knocks, we stop"), 8 R7 (song sent home to both numbers, both "Read"), 10 R9 (thirty versions of the fourth bar, all questions), 12 R12 (another hour, his first ask for himself), 14 R13 (palm out = "I've still got it"). No birthday in the file.
  C['haechan'] = {
    food: { t: 'Canned coffee from the machine at the bottom of the strip. Always two cans.', rank: 2 },
    hobbies: 'Making a song on a little silver recorder. Keeping every receipt.',
    days: 'Class 3-F at Gekkoukan with me. Nights, any night, up on the laundry room dryer.',
    learned: {
      2: "Lives on the laundry room dryer at an hour nobody does laundry. Calls it a household.",
      4: "His song has a gap in it. Won't ask me to sing; just tells me what shape it is.",
      6: 'Turned the laundry room into a studio. Tape on the floor. If anything knocks, we stop.',
      8: 'Sent our song home to both his old numbers. Both came back Read.',
      10: 'Thirty versions of the fourth bar, and every one comes out as a question.',
      12: 'Asked the karaoke clerk for another hour. His first ask ever just for himself.',
      14: "Palm out means he's still got it. Even if there's nothing on it."
    }
  };

  // minji: hobbies R3 ("I don't delete things") + Solstice; food R2 (Jaehyun's ginger tea every morning); days per ruling + home (Seaside Park after her day). learned: 2 R2 (films herself sleeping), 4 R3 (guesthouse roof every night at half eleven, Jaehyun's tea at quarter to twelve), 6 R6 (camera down for the 9/23 moonrise; the camera is how she holds on), 8 R7 (her thumb knows when someone's coming into a shot), 10 R10 (stops counting, not filming), 12 R11 (film camera, wind on every frame), 14 R13 (favourite thing: a print coming up; "a red I picked"). No birthday in the file.
  C['minji'] = {
    food: { t: 'Ginger tea Jaehyun leaves outside her door every morning, with three knocks.', rank: 2 },
    hobbies: "Filming whatever the light is doing. Never deletes anything. That's her whole problem.",
    days: 'Class 3-F with me at Gekkoukan. After school, the sea wall at Seaside Park, camera up.',
    learned: {
      2: 'Films herself sleeping now. Every night, in case something comes in.',
      4: 'Up on the guesthouse roof at half eleven every night, camera on the bridge.',
      6: "Put the camera down for one moonrise. The camera's how she holds on without touching.",
      8: "Her thumb knows someone's coming into a shot before she does. Nine years of practice.",
      10: "Stopped counting the frames of me. Not the filming. She'll film till she dies.",
      12: 'Shoots film now. You have to wind on every frame with your thumb, so you mean it.',
      14: 'Her favorite thing in the world is a print coming up in the tray, under a red she picked.'
    }
  };

  // hanni: hobbies R1 (she wrote the rota) / R4 (stamp cards); food R4 ("iced coffee in the day and the pink drink at night"; her first hot chocolate, at Chagall); days per ruling + home (Chagall Café). learned: 2 R2 (futon across Hyein's door, the shrine bell on the handle), 4 R4 (ten stamps; her name on the cup), 6 R5-R6 (no pictures since fourteen; laughs the real way here), 8 R7 (the Hanlim dream, 7:40 first bell), 10 R10 (the rota down, a card each, "call and I'll come"). No birthday in the file.
  C['hanni'] = {
    food: { t: 'Iced coffee by day, the pink drink at night. Her first hot chocolate ever was at Chagall.', rank: 4 },
    hobbies: 'Running the house rota in soft pencil. Filling stamp cards at Chagall.',
    days: 'Class 3-F with me at Gekkoukan. After school, the window table at Chagall Café.',
    learned: {
      2: "Sleeps on a futon across Hyein's door. Tied a shrine bell to the handle.",
      4: 'Ten stamps on her Chagall card. The man writes her name on the cup now.',
      6: "Hasn't done pictures since she was fourteen. Here she laughs the real way anyway.",
      8: "Dreams of a school she's never been to. Wakes at seven-forty for its first bell.",
      10: "Took the rota down. Gave everyone their own card instead: call and she'll come."
    }
  };

  // hyein: hobbies Solstice (still true: sewing, mannequins); food R9 (breakfast standing up at the station noodle stand, like a salaryman); days per ruling + home (Paulownia shop windows). learned: 2 R1-R2 (the dead phone's voicemail she won't play), 4 R4 (my festival yukata; measures the four girls by the fountain), 6 R6 (her first window, "Are You Home?"; one wrong thing on purpose: the red-thread button, R6), 8 R7 (her own coat, persimmon-red lining, the inside is hers), 10 R8-R9 (the three blouses with no seam down the back). No birthday in the file.
  C['hyein'] = {
    food: { t: 'Station noodles at seven, standing up, because she always wanted to eat like a salaryman.', rank: 9 },
    hobbies: 'Sewing. Sketching. Judging mannequins out loud, with names and backstories.',
    days: 'Class 3-F with me at Gekkoukan. After school, the shop windows at Paulownia Mall.',
    learned: {
      2: "Keeps a dead phone with one voicemail from her mom on it. Holds it at night; won't press play.",
      4: 'Made my festival yukata. Measures the four girls by the fountain, in public, like a crazy person.',
      6: 'Has her first window in a real shop now. Everything she makes has one wrong thing on purpose.',
      8: 'Made her own winter coat, lined in persimmon red. Nobody sees the inside but her.',
      10: 'Sewed the three mothers blouses with no seam down the back. Cut on the bias; it fights her.'
    }
  };

  // jaehyun: hobbies R1-R2 (the shrine steps, the count, the chalk) updating Solstice's (football dropped here); no food line (nothing in the file is clearly his favourite); days per ruling + home (the Naganaki steps on weekday/Saturday afternoons except Wednesday). learned: 2 R1 (the three-knock procedure), 4 R4 (four forty, Danielle), 6 R6 (Mom's notebook: whether he came home and ate), 8 R7 (his hand closed on air), 10 R9 (Dad asked "may I" and ran with him, no splits). No birthday in the file.
  C['jaehyun'] = {
    hobbies: 'Running the Naganaki Shrine steps, whatever the weather. Counting every one, out loud.',
    days: "Gekkoukan, a third-year on the Kirijo exchange. After school, the shrine steps: weekdays but Wednesday, and Saturdays.",
    learned: {
      2: 'Has a procedure for night visits: three knocks, both our names, then he stands at the gate.',
      4: "Gets to the top of the steps at four forty every day. Didn't know until Danielle noticed.",
      6: 'Mom never timed his runs. She wrote down whether he came home and whether he ate.',
      8: "Lunged for Dad's collar on the steps and his hand closed on air. Calls it missing his father.",
      10: 'Dad asked "may I come" for the first time in his life. They ran the steps. No splits.'
    }
  };

  // mark: hobbies R1 / R8 / R10 (the seagull piano, requests, "I'll fake it if I don't know it") updating Solstice's; food R3 (Mrs. Oka's tea on a saucer, "child"); days per ruling + home (Port Island Station concourse, Mon/Wed/Fri/Sat evenings). learned: 2 R1-R2 (the coat in July; Kōto-san), 4 R3-R4 (nights for the fathers at the boarding house; Mrs. Oka hummed his notes with his wrong fifth), 6 R5 (Haechan fixing his left hand with Jay's guitar), 8 R7 (his piece written out at Mrs. Oka's, wrong fifth and all), 10 R10 (his fifth was low, not up). No birthday in the file.
  C['mark'] = {
    food: { t: "Mrs. Oka's tea, on a saucer, from a woman who calls him child.", rank: 3 },
    hobbies: "The seagull piano at Port Island Station. Takes requests and fakes the ones he doesn't know.",
    days: 'Gekkoukan, a third-year on the Kirijo exchange. Evenings at the station piano, four nights a week.',
    learned: {
      2: "Won't take the coat off, even in July. A kid at the station calls him Kōto-san.",
      4: 'Plays nights for the fathers at the boarding house. Mrs. Oka hums his song back, wrong fifth and all.',
      6: "Haechan fixes his lazy left hand with Jay's guitar. Plays it so Mark hears how it goes.",
      8: "Found his piece written out at Mrs. Oka's, from memory. His wrong fifth written in too.",
      10: 'His fifth note was low the whole time. He was looking up. The piece is finished.'
    }
  };

  /* ── contacts-D ── */
  // danielle: food from r10 tab note / header (machine coffee, Solar's tab); hobbies Solstice + r1 list; days per ruling + home (overpass M/W/Th/Sat);
  // learned 2 = r1-2 (the river-street list, never goes in), 4 = r4 (¥600 disposable), 6 = r6 (Kazuha's heater, borrowed duvet),
  // 8 = r7 (Mr. Kim's coat, lent at breakfast, kept till r10), 10 = r10 (back to the river street, the short way)
  C['danielle'] = {
    food: 'Machine coffee on the overpass. On my tab, which she keeps to the yen.',
    hobbies: 'Photography, rationed. Lists of who comes and goes, kept on her phone.',
    days: 'Gekkoukan, a third-year on the Kirijo exchange. After school, the overpass above the station gates.',
    learned: {
      2: 'Keeps a list of everyone who goes down the river street for supper. Never goes herself.',
      4: "Bought a six-hundred-yen disposable camera. Says you can't wash chemistry.",
      6: 'Gave Kazuha her heater. Sat out December on the overpass in a borrowed duvet.',
      8: "Wears Mr. Kim's coat, lent at breakfast. Hasn't offered it back.",
      10: 'Turned her back on the river street. Walks the short way home now.'
    }
  };

  // jaemin-sunoo: food r1 (the booth table, ordered for ten); hobbies Solstice (karaoke; Sunoo bakes at five) + r3 napkin charts;
  // days per ruling (revised ruling: both Gekkoukan exchange third-years) + home (Mandragora Su/W/F/Sa);
  // learned 2 = r2 (NO UNTITLED SONGS), 4 = r3 (lunch boxes for Mr. Kim), 6 = r6 (guesthouse row on the chart, J + S in six),
  // 8 = r7 (their own song, Sunoo's five a.m. tune), 10 = r9 (sung a cappella, nothing in the wall)
  C['jaemin-sunoo'] = {
    food: 'Fried chicken and melon soda in the booth. Ordered for a party of ten, always.',
    hobbies: 'Jaemin: karaoke, and charts on napkins. Sunoo: baking at five, every group photo.',
    days: 'Gekkoukan, both of them third-years on the Kirijo exchange. Evenings, the biggest booth at Mandragora.',
    learned: {
      2: 'Jaemin taped a sticky note to the remote: NO UNTITLED SONGS. He means it.',
      4: "Sunoo packs lunch boxes for Mr. Kim, who doesn't eat. He packs them anyway.",
      6: "Jaemin's chart has a guesthouse row now. J + S in six: home base.",
      8: "They're writing a song of their own. Sunoo's five a.m. tune, with a real title coming.",
      10: 'Sang me their song a cappella in the booth. Nothing walked in the wall.'
    }
  };

  // yunjin: food r1 (two cans of the sad vending coffee) + story-opening rice cake she ate (r2 mentions it); hobbies Solstice;
  // days per revised ruling (Gekkoukan third-year; r3/r9 rehearsals with the girls) + home (harbor Su/M/W/F afternoons);
  // learned 2 = r1 (*up* every low tide, can't send it back), 4 = r2 (tide table, marine biology student), 6 = r6 (her ask said aloud),
  // 8 = r7 (Haechan's old jacket, faces the town), 10 = r9 (walks the townspeople home at six)
  C['yunjin'] = {
    food: 'Vending-machine coffee, the sad kind, two cans on the seawall. Still thinks about that rice cake.',
    hobbies: 'Singing to the gulls, loudly and badly. Reading tide tables like gossip.',
    days: 'Gekkoukan, a third-year on the Kirijo exchange. Rehearsals with the girls after school and weekends; the harbor seawall between.',
    learned: {
      2: "Texts me *up* at every low tide. I'm not allowed to send it back.",
      4: 'Got a tide table off the ferry office man. He thinks she studies marine biology.',
      6: 'Wants to stay somewhere nobody dies. Said it out loud, finally, in the rain.',
      8: "Wears Haechan's old jacket now. Sits facing the town instead of the sea.",
      10: 'Walks the townspeople home from the table at six. Every one of them, every night.'
    }
  };

  // jungwon (15 ranks, romance): food r3 (egg sandwiches at the konbini); hobbies Solstice baduk + r12 Taejoon's board;
  // days per ruling + home (council room after school); learned 2 = r1 (4/13 diary page), 4 = r3 (Mr. Ueda's tea at 4:30),
  // 6 = r5 (Room 4, two lists), 8 = r8 (tells Mrs. Kim it's mine to come; romance: r8 route line "Chosen" / "Carried"),
  // 10 = r9 (both lists in one folder, YANG JUNGWON), 12 = r11 (Mrs. Kim's crosswords, "near" 14 down),
  // 14 = r12 (Taejoon's baduk, two eyes; romance: r12 last train missed, announced in the minutes voice)
  C['jungwon'] = {
    food: { t: 'Egg sandwiches from the konbini. Admitted it like a confession.', rank: 3 },
    hobbies: 'Baduk, against himself, at night. Minutes, for everything.',
    days: 'Gekkoukan, a Kirijo exchange student on the student council. After school, the council room till six.',
    learned: {
      2: 'Wrote the thirteenth of April in his diary at six that morning. Then waited all day.',
      4: 'Takes Mr. Ueda at the gate his tea, every day at half past four.',
      6: 'Lives in Room 4 at the guesthouse. Keeps two lists there, one for each life.',
      8: { t: "Told my mother it's mine to come home. Politely. Meant every word.", romance: "Chosen, here too. He said carried, as the chair, and that was the vote." },
      10: 'Filed both his lists in one folder. Labeled it with his own name.', // Dec 13 2026 (Kat's answers) (American spelling)
      12: "Does my mother's crossword with her, Tuesdays and Thursdays. Near was 14 down.",
      14: { t: 'Plays baduk with Taejoon. One eye dies, two eyes live. Nobody mentions a table.', romance: "Announced he'd miss the last train, in his minutes voice. Then didn't move." }
    }
  };

  // trio: food r1 (Hagakure, three bowls) + Solstice Jay (rice); hobbies Solstice (Jay cooks, Niki Game Panic, Sunghoon skates);
  // days per ruling (all three Gekkoukan exchange) + home (Hagakure M/W/Sa evenings);
  // learned 2 = r2 (Jay's stock in the back kitchen), 4 = r4 (Sunghoon's nineteen steps, losing count),
  // 6 = r6 (Niki's strawberry-ramen Christmas, told not asked), 8 = r8 (Jungwon's letter paper, two letters each),
  // 10 = r10 (Sunghoon by choice; the third notebook)
  C['trio'] = {
    food: 'Hagakure, three bowls and one argument. Jay still swears by rice.',
    hobbies: 'Jay: cooking, for whoever is home. Niki: Game Panic high scores. Sunghoon: the ice, in secret.',
    days: 'Gekkoukan, all three, Kirijo exchange students. Evenings, the long counter at Hagakure.',
    learned: {
      2: "Jay makes stock for the guesthouse in Hagakure's back kitchen, after closing.",
      4: 'Sunghoon counts nineteen steps from the gate to the door. Lately he loses count.',
      6: 'Niki wants Christmas at the counter. Ramen with strawberries. Told me, not asked.',
      8: 'Jungwon gave them letter paper. Two letters each, one per life. None sent.',
      10: 'Sunghoon still says Sunghoon. By choice now. He gave me his third notebook.'
    }
  };

  // jihoon (15 ranks, romance): food r3 (honey-lemon cough drops like candy) + r9 (juk from Mrs. Kim), gated r9;
  // hobbies home hint + r2/r4 photo booths; days per ruling + home (Game Panic after school);
  // learned 2 = r1 (the crane game), 4 = r3 (cough-drop "date"), 6 = r6 (watched for, not watched),
  // 8 = r8 (visits Mrs. Kim with Cherry's melon bread, "Sit there. Where I can see you."; romance: r8 route line),
  // 10 = r10 (ten o'clock curfew from Mrs. Kim, l.1401), 12 = r12 (Kirijo car, eleven conditions; romance: lights off),
  // 14 = r13 (japchae lesson in the dorm kitchen)
  C['jihoon'] = {
    food: { t: 'Juk, the way my mother taught him. Honey-lemon cough drops, eaten like candy.', rank: 9 },
    hobbies: 'Losing to the crane game at Game Panic. Photo booths, in the right lighting.',
    days: 'Gekkoukan, a Kirijo exchange student. After school, Game Panic, losing to the crane.',
    learned: {
      2: 'Loses to the crane game on purpose. Not on purpose. Both, he says.',
      4: 'Took me to watch him buy cough drops. Called it the least romantic date ever.',
      6: "Never wanted an audience. Wants somebody watching for him. It's a different thing.",
      8: { t: 'Visits my mother with melon bread from the bakery. Sits where she can see him.', // Dec 13 2026 (Kat's answers) (present tense: no Cherry by name, she may be gone)
        romance: "Told him he's the one I'm watching for. In the right lighting, finally." },
      10: 'Has a ten o\'clock curfew from my mother. Keeps it, swearing about it.',
      12: { t: 'Drove my mother to her Friday check in a borrowed Kirijo car. Eleven conditions.', romance: 'Borrowed Mitsuru\'s car, eleven conditions, broke none. Parked with the lights off.' },
      14: 'Taking japchae lessons from my mother in the dorm kitchen.'
    }
  };

  /* ── contacts-B ── */
  // ken-koromaru: Solstice card (Koromaru's food, Featherman) + Equinox ranks 1 (front door / hall futon, the tennis ball),
  // 4 ("stay" from the book), 5 (Shinjiro's toast), 6 (every 10/4, next year's calendar), 8 (the count, "the same one twice"),
  // 9 (THINGS WE DID, pen on a string). Days: sixth grade (rank 1 uniform), shrine playground after school (home).
  // Dec 29 2026 (Kat): bring nana: learned 7 and 9 are Nana's (he joins the link in rank 6, after 10/3); the top fields stay the duo's (shown from April).
  C['ken-koromaru'] = {
    food: { t: "Koromaru: rice and egg, the plum end. Ken: Shinjiro's toast, burnt at the edges on purpose.", rank: 5 },
    hobbies: 'Ken: Featherman, still. Koromaru: bringing the tennis ball back faster than Ken can throw it.',
    days: 'Ken: sixth grade at his own school. After school, the shrine playground with Koromaru.',
    learned: {
      2: 'Koromaru sleeps across the front door now. Ken moved his futon into the hall to match.',
      4: "Ken's teaching Koromaru from a book. Stay is the big one. Koromaru already stays all night.",
      6: 'Ken wants every fourth of October to be a thing we do. It is already in next year\'s calendar.',
      7: "Ken walks Nana after school on Mr. Kim's blue lead. Koromaru goes loose, and checks on him at every corner.", // Dec 29 2026 (Kat): bring nana
      8: 'Ken counts everyone in the house at night. All he wanted was the same number twice.',
      9: 'Koromaru keeps the front door. Nana keeps mine. Ken says they shared it out themselves, the first night.', // Dec 29 2026 (Kat): bring nana
      10: 'Ken keeps a notebook on the kitchen table, THINGS WE DID. He tied the pen on a string.'
    }
  };

  // fuuka-chenle: Solstice cards (Fuuka's machines and numbered cooking; Chenle's games) + Equinox ranks 1 (callout map,
  // Jaemin's Home Base), 3 (Fuuka's madeleines; melon soda is rank 5, a soda can rank 1), 4 ("listen for the stopping"),
  // 6 (Kirijo report forms, "CHNL, confirmed"), 7-8 (the graduation speech asked in January; every draft a list of names),
  // 9 (fifty-three friend chocolates, the only C). Days: per Kat's ruling (revised: Fuuka 3-F; Chenle a Gekkoukan exchange third-year), home = command room.
  C['fuuka-chenle'] = {
    food: { t: "Fuuka: madeleines, or madeleine-adjacent. Chenle: melon soda, going warm on the desk.", rank: 3 },
    hobbies: 'Fuuka: taking machines apart, cooking in numbered attempts. Chenle: games, and a callout map of the whole town.',
    days: 'Fuuka: class 3-F with me. Chenle: Gekkoukan, a third-year on the Kirijo exchange. Nights: the command room.',
    learned: {
      2: 'Chenle names places on the map with callouts. Jaemin named the guesthouse Home Base.',
      4: "Fuuka asked Chenle to teach her his way of listening. Don't listen for things. Listen for the stopping.",
      6: 'Every night in the Well gets a Kirijo report. Fuuka fills it in. Chenle initials it: CHNL, confirmed.',
      8: 'Mitsuru asked Fuuka to give the graduation speech. Every draft turns into a list of names.',
      10: 'Fuuka made fifty-three friend chocolates. Only one has a C on it.'
    }
  };

  // elizabeth: no Solstice card exists (hidden frame link, invite: null: the card may never show on the phone). Equinox ranks
  // 2 (a door that closes properly), 4 (casting off the pier, the fish let go), 5 (Nozomi's cup and the Obon lantern),
  // 7 (2-B's haunted house, "a sort of rehearsal"), 8 (one gift for Theodore), 10 (Theodore's last request, "not white").
  // No food fact clear enough to state: field left out.
  C['elizabeth'] = {
    hobbies: { t: 'Learning to cast a line off the Port Island pier. She lets the fish go.', rank: 4 },
    days: 'The Velvet Room and its book. On Sundays she comes out into Iwatodai.',
    learned: {
      2: 'Her first request this year: a door that closes properly.',
      4: 'Learned to cast on the pier from the last fisherman. Let her first fish go.',
      6: 'Set a cup for Nozomi. Asked me to send him a lantern at Obon.',
      8: "Screamed for joy all through 2-B's haunted house. Says being frightened is a sort of rehearsal.",
      10: "Theodore's last request: find the first thing blooming. He told her it wouldn't be white."
    }
  };

  // rio-saori: Solstice cards (tennis, the library, Saori's stories) + Equinox ranks 1 (the only two who remember; a whole
  // lunch checking), 2 (Saori's gray notebook), 4 (Tanabata strips with stay on the back, taken down after Mitsuru),
  // 5 (Saori's rice crackers in the cool box) / 7 (taiyaki on the sea wall), 6 (Sapporo's scholarship letter),
  // 7 (Rio on Saori's floor; "exam study"), 10 (the photo by the gate a week early, her grandfather's camera).
  C['rio-saori'] = {
    food: { t: "Saori's rice crackers from the cool box. Taiyaki from the park gate, on the sea wall steps.", rank: 7 },
    hobbies: { t: 'Rio: tennis, serving out of the ball cart after the team goes. Saori: books, and the gray notebook.', rank: 2 },
    days: 'Gekkoukan, like me. Rio: the tennis courts after school. Saori: the library, or reading by the courts.',
    learned: {
      2: 'Outside the household, the only two at school who remember me. They spent a whole lunch checking.', // Dec 13 2026 (review) (the guesthouse arrivals at Gekkoukan remember her too)
      4: 'Their Tanabata strips had stay written on the back. Saori took them down after Mitsuru.',
      6: 'Rio got a scholarship letter from a university in Sapporo. Women\'s tennis team.',
      8: "Rio sleeps on Saori's floor, holding her hand shut all night. Saori's mom thinks it's exam study.",
      10: "We took the graduation photo at the gate a week early, on Saori's grandfather's camera."
    }
  };

  // unknown (links/hanne.js, Hanne): no Solstice card. Equinox ranks 1 (viola, notes on music paper), 2 (barley tea, no money
  // for the machine, thanks people for everything), 3 (the eight-fourteen at midnight last August), 4 ("rest in the day, for
  // the nights"), 6 (sitting where she can see me; gray eyes, the blue coat), 8 (the bow tied to her wrist with the coat's
  // lining), 10 (one note, low and held; Hanni's green blanket).
  C['unknown'] = {
    food: { t: 'Cold barley tea from the machine at the bottom of the steps. I buy two cans.', rank: 2 },
    hobbies: 'The viola. She writes to me on music paper, in pencil, pressed hard.',
    days: { t: 'Rests in the day, she says, for the nights. Evenings: the top step at the station.', rank: 4 },
    learned: {
      2: 'No money for the vending machine, or anything. Thanks people for everything, so they know she noticed.',
      4: 'Got on the eight-fourteen last August when it came at midnight. Nobody on the platform said wait.',
      6: 'Asked me to sit where she can see me now. Gray eyes. The blue coat buttoned to the throat.',
      8: "Can't hold the bow anymore, so she ties it to her wrist with a strip of her coat's lining.",
      10: 'Plays one note now, low and held. Hanni gave her a green blanket and meant it.'
    }
  };

  // mrsoka: no Solstice card. Equinox ranks 1 (white cotton gloves, the blazer button, "rough hands, my mother had them"),
  // 3 (her own rice flour), 4 (salting plums under river stones, shiso-red gloves), 6 (hoshigaki, "the sugar comes out white, like
  // flour"), 7 (new paper on every screen before the cold), 9 (mochitsuki in the garden, kagami mochi for the dorm).
  // Days per Kat's ruling (runs the boarding house).
  C['mrsoka'] = {
    food: { t: 'Rice cakes, from rice flour she grinds herself. The shop kind is coarse, she says.', rank: 3 },
    hobbies: 'Sewing and darning, always in white cotton gloves. The garden and its persimmon tree.',
    days: 'Runs the boarding house on the river side. The garden, the kitchen, the kettle always on.',
    learned: {
      2: 'Sewed a loose button back on my uniform. Rough hands, she says; her mother had them too.',
      4: 'Salts plums under river stones every July. The red shiso stains her gloves.',
      6: 'Hangs persimmons under the eaves to dry. The sugar comes out white, like flour.',
      8: 'New paper on every screen before the cold. The house sees the winter through new eyes.',
      10: 'Pounds mochi in the garden in December. Made a kagami mochi for the dorm.'
    }
  };

  /* ── contacts-E ── */
  // cherry: food r3 (melon bread, staff discount, canal) + r1 (the soccer boy's fries); hobbies r4 (practice cakes, "official taster");
  // days r3 (the bakery job) / r6-7 (Mr. Bakery to Osaka, opening at six); learned 2 = r2 (black since middle school, doorways),
  // 4 = r3 (the bread girl, "we communicate through bread"), 6 = r5-6 (the door since eighth grade; "Door. Mine."),
  // 8 = r7-8 (Jihoon first customer, the wrist; mint chocolate in the lent coat), 10 = r10 (sleeps past six, comes in the front).
  C['cherry'] = {
    food: { t: 'Other people\'s fries. Melon bread on her staff discount; won\'t share it, then does.', rank: 3 },
    hobbies: { t: 'Practice cakes, one after another, till one is perfect. I\'m the official taster.', rank: 4 },
    days: { t: 'Class at Gekkoukan, then the station bakery till closing. Wild-Duck when she\'s off.', rank: 3 },
    learned: {
      2: 'Has worn black since middle school, so nobody notices her standing in a doorway.',
      4: 'Walked into the station bakery and pointed at the sign. She and the old man talk in bread.',
      6: 'Has worked the door at parties since eighth grade. Keeps it now because she\'s the best.',
      8: 'Jihoon is her first customer every morning; she checks his wrist at the counter. Hates mint.',
      10: 'Sleeps past six on purpose now. Came in through the front door, like a customer.'
    }
  };

  // hateclub: food r2 (jam on the toast, "there were minutes") + r4 (whole eggs); hobbies r2 (Game Panic, the photo booth);
  // days = the ruling (Gekkoukan exchange students, arrived 7/22, school back 9/1) + home (arcade Sun/Tue/Fri/Sat evenings);
  // learned 2 = r2 (Junkyu's thank-you count), 4 = r3 (minding Cherry's bakery in twos), 6 = r5 (THE CLUB envelope, the odd jobs),
  // 8 = r7 (Hyunsuk's resolution five), 10 = r10 (Junkyu stops at nineteen, gives Solar the list to 100).
  C['hateclub'] = {
    food: { t: 'Junkyu: toast. Jam since September, which got minutes. Whole eggs by Halloween.', rank: 4 },
    hobbies: { t: 'Losing at everything at Game Panic, loudly. Then the photo booth, four to a strip.', rank: 2 },
    days: 'Gekkoukan on exchange, all four, since school started back. Evenings at the arcade.',
    learned: {
      2: 'Junkyu still counts every thank-you I say. Jaehyuk talks with punctuation.',
      4: 'They mind Cherry\'s bakery after school in twos, so she can nap on the flour sacks.',
      6: 'Paid for Cherry\'s strawberries with odd jobs. Jaehyuk tutors; Asahi wins bets at the drum game.',
      8: 'Hyunsuk\'s fifth resolution: every meeting, Sunday, Tuesday, Friday, Saturday, till March.',
      10: 'Junkyu stopped counting at nineteen and gave me the list. It goes to a hundred.'
    }
  };

  // parents-hoax: no Kirijo-arranged work shown in the file, so `days` stays general (home: shrine Wed/Sat evenings).
  // food r1 (vending-machine coffee, the purple Kit Kat from his fleece); hobbies r2 (the planner; the camcorder, eighteen New Years);
  // learned 2 = r2 (the cat planner), 4 = r4 (the letter to Kubo's mother in Kochi), 6 = r5 (the mended pink slippers),
  // 8 = r7 (she stops asking out loud at New Year; her hand on Solar's sleeve), 10 = r10 (she writes the ema herself).
  C['parents-hoax'] = {
    food: 'Dad: canned coffee from the vending machine, and purple Kit Kats in his fleece pocket.',
    hobbies: { t: 'Mom: her planner, and every sign at the shrine. Dad: the camcorder, every New Year.', rank: 2 },
    days: 'Work and errands Kirijo lines up for them. Wednesday and Saturday evenings, Naganaki Shrine.',
    learned: {
      2: 'Mom gave me a cat planner, so I can write down where I am. And when I\'m home.',
      4: 'Dad wrote to Kubo\'s mother in Kochi, because Mom asked if she knew where he was.',
      6: 'Dad sewed the hole in Mom\'s pink slippers. Big stitches, a finger apart.',
      8: 'Mom stopped asking out loud at New Year. Her hand on my sleeve still asks.',
      10: 'Mom wrote "Rice in the cooker. Don\'t wait up." on an ema herself.'
    }
  };

  // parents-runners: no Kirijo-arranged work shown (Jaesang talks of "my business" at home; asks Mitsuru every morning to go down),
  // so `days` stays general (home: the Paulownia fountain Sun/Mon/Thu evenings). birthday r5 (Jaesang's, 10/9: "anyone got him a
  // cake"); food r2 (Solji hungry all the time, says yes to everything); hobbies r1 (her after-dinner loop; his graph-paper plan);
  // learned 2 = r1 (the plan, item three MARCH), 4 = r4 (the eleven voicemails since '98), 6 = r5 ("1. Find your mother." crossed out),
  // 8 = r8 (the fountain the right way round; the tale in Manhattan avenues), 10 = r9 (he hands her the original, keeps a copy).
  C['parents-runners'] = {
    birthday: { t: 'Jaesang: 10/9. Solji asked if anyone got him a cake.', rank: 5 },
    food: { t: 'Solji is hungry all the time here, and says yes to everything.', rank: 2 },
    hobbies: 'Solji: the after-dinner walk round the fountain. Jaesang: plans, in graph paper he hates.',
    days: 'Work and errands Kirijo lines up for them; Dad plans the rest. Evenings at the mall fountain.',
    learned: {
      2: 'Dad\'s plan lives in a graph-paper notebook. Item three says MARCH.',
      4: 'Dad keeps eleven voicemails from Mom, moved phone to phone since \'98.',
      6: 'Dad\'s new notebook starts "1. Find your mother." He crossed it out once.',
      8: 'Mom walks the fountain the right way round again. Tells the tale in Manhattan avenues.',
      10: 'Dad gave Mom the original plan and didn\'t take it back. He kept a copy.'
    }
  };

  // parents-strangers: no Kirijo-arranged work shown, so `days` stays general (home: the bathhouse on the Strip, Tue/Fri evenings).
  // food r1 (Taejoon's coffee milk; Miseon's cabbages and the sweet kimchi); hobbies r3 (baduk with Mr. Goto in the front room) +
  // r2 (the bath, her pins); learned 2 = r2 (scrub towels from the Korean grocer), 4 = r3 (white and black since she was six),
  // 6 = r5 (Mr. Goto's late wife's pin), 8 = r7 (Taejoon asked to help with the year-end scrub), 10 = r9 (hair down, walks home).
  C['parents-strangers'] = {
    food: 'Appa: a bottle of coffee milk after the bath. Eomma: cabbages, and her sweet kimchi.',
    hobbies: { t: 'Appa: baduk with Mr. Goto in the bathhouse front room. Eomma: the bath, and her pins.', rank: 3 },
    days: 'Work and errands Kirijo lines up for them. Tuesday and Friday evenings, the bathhouse on the Strip.',
    learned: {
      2: 'Eomma buys scrub towels at the Korean grocer by the station. She does my back.',
      4: 'Appa plays white and I play black. Since I was six, at a desk under a lamp.',
      6: 'Eomma\'s long hairpin was lost. Mr. Goto gave her his late wife\'s, unasked.',
      8: 'Appa asked Mr. Goto if he could help scrub the bathhouse for the year\'s end.',
      10: 'Eomma takes her own pins out now. Walked home up the Strip with her hair down.'
    }
  };

  /* ── contacts-F ── */
  // chaewon: days per the Nov 27 ruling + home (Club Escapade W/F/Sa evenings, rank 1 lanyard); food rank 7 (rest-stop vending machine, peach soda "the one Chaewon liked"); hobbies rank 1; learned 2=r1 (headcount), 4=r3 (rest stop at nine), 6=r6 (zero), 8=r8 (spare counter), 10=r10 (last rule)
  C['chaewon'] = {
    food: { t: 'Peach soda, second row of the vending machine. Always the one sold out.', rank: 7 },
    hobbies: 'Keeping count. A clicker in her pocket, a roll call in her notebook.',
    days: 'Gekkoukan, a third-year on the Kirijo exchange. Rehearsals after school and weekends; Wednesday, Friday and Saturday nights on the door at Club Escapade.',
    learned: {
      2: 'Counts every single person into the club on a clicker. Nobody asked her to.',
      4: 'Got left at a rest stop at nine, in all three lives. The teacher still had the right number.',
      6: 'Never counts herself. The counter says zero with her standing right there.',
      8: "Gave me her spare counter. If she's ever not where she should be, I count her.",
      10: 'Wrote her last rule at the bottom of RULES: find each other. On purpose.'
    }
  };
  // sakura: days per ruling + home (Game Panic Tu/Th/Sa evenings; rehearsal from rank 4 "Kazu has to shake me for rehearsal"); food rank 2 ("Save me the burnt rice"); hobbies rank 1; learned 2=r2 (tells sheet, Mrs. Oka no tell), 4=r4 (eleven days on a team at fifteen), 6=r5 (mother, sound off), 8=r8 (top ten, number one blank), 10=r10 (the dictaphone; r8 hint "things on tape don't wander off")
  C['sakura'] = {
    food: { t: 'The burnt rice off the bottom of the pot. Asks Mrs. Oka to save it.', rank: 2 },
    hobbies: "Casting other people's games at Game Panic, out loud, whether they want it or not.",
    days: "Gekkoukan, a third-year on the Kirijo exchange. Rehearsals with the girls after school; evenings at Game Panic, calling other people's matches.",
    learned: {
      2: "Keeps a sheet of everyone's tells. Mrs. Oka is the one person she can't read.",
      4: 'Was on a team once, at fifteen. Eleven days, then they put her on the mic.',
      6: 'Her mother watches all her streams with the sound off.',
      8: 'Taped the top ten of the year with me. Left number one blank.',
      10: "Gave me her dictaphone. Says things you've got on tape don't wander off."
    }
  };
  // kazuha: days per ruling + home (flat stones at Naganaki Tu/Th/Sa afternoons + Sunday daytime); no food line (only branch-gated beats: Mrs. Arai's umeboshi r4 ifBefore 10/28, Cherry's rice ball r6 ifEvent eqx-persimmon); hobbies rank 1; learned 2=r1 (saucer of rice), 4=r3 (her ask, "in the middle"), 6=r5 (sprung floor, main path), 8=r8 (positions, second's her favourite), 10=r10 (maple at the fifth stone)
  C['kazuha'] = {
    hobbies: 'Stretching on the flat stones at Naganaki. In one life she never stopped ballet.',
    days: 'Gekkoukan, a third-year on the Kirijo exchange. Rehearsals after school; afternoons on the flat stones at Naganaki, teaching her feet where they are.',
    learned: {
      2: 'Leaves a saucer of rice out every night. A friend who follows you should eat.',
      4: "Says she's never been in the middle of anything. Here, she's in the middle.",
      6: 'Loves a sprung floor. The Gekkoukan gym stage gives under her and gives her back.',
      8: "Teaching me the positions, one a day. Second's her favorite: you take up more room.", // Dec 13 2026 (Kat's answers) (American spelling)
      10: 'Planted the maple by the fifth stone, where the morning sun comes first.'
    }
  };
  // eunchae: days per ruling + home (Port Island concourse Wed + weekend daytime); food rank 1 (melon sodas from the kiosk by the ticket gates); hobbies rank 1; learned 2=r2 (four-second stairwell), 4=r4 (thirty-second exposures), 6=r6 (Mrs. Oka's portrait, her first lie about a picture), 8=r7 (paper albums), 10=r8 (never late; the hint "come and find me")
  C['eunchae'] = {
    food: 'Melon soda from the kiosk by the ticket gates. Drinks it on the monorail steps.',
    hobbies: 'Photographing everything. One camera roll with three lives shuffled into it.',
    days: 'Gekkoukan, a second-year on the Kirijo exchange, the youngest of five. Rehearsals after school; Wednesdays and weekends on the Port Island concourse with her phone up.',
    learned: {
      2: 'Found an old stairwell with a four-second echo and asked me to sing into it.',
      4: 'Shoots thirty-second exposures now. Anything that moves goes. Only what stays still stays.',
      6: "Told Mrs. Oka her portrait didn't come out. Her first lie about a picture.",
      8: "Making paper albums for everyone, in case phones don't go through the door.",
      10: "Never late, in any of her lives. If she's late, it's something else. Come and find her."
    }
  };

})();

/* Birthdays (Kat, Nov 27 2026: her list, then "use their real birthday unless there is just too much overlap"). Kat's own picks
   first; the rest are the face claims' real birthdays, moved only where a date was taken (Hyunsuk 4/21 is Hyein's → 4/23);
   the S.E.E.S. and parents' dates are Claude's picks, kept clear of each other, Solar's 6/24 and the full moons. Group cards
   list both. Mrs. Oka won't say. */
(function () {
  const C = window.FEMC_GAME_CONTACTS || (window.FEMC_GAME_CONTACTS = {});
  const B = {
    haechan: '6/6', jungwon: '2/9', yunjin: '10/8', hanni: '10/6', hyein: '4/21', shinjiro: '8/11', jaehyun: '2/21', mark: '8/2',
    danielle: '4/11', jihoon: '3/14', cherry: '5/24', minji: '5/7', chaewon: '8/1', sakura: '3/19', kazuha: '8/9', eunchae: '11/10',
    mitsuru: '1/26', akihiko: '9/22', yukari: '7/14', junpei: '6/15', aigis: '4/30',
    'jaemin-sunoo': 'Jaemin 8/13 · Sunoo 6/3', 'fuuka-chenle': 'Fuuka 11/3 · Chenle 11/20', trio: 'Jay 5/10 · Sunghoon 12/8 · Niki 12/9',
    hateclub: 'Junkyu 9/9 · Jaehyuk 7/23 · Asahi 8/29 · Hyunsuk 4/23', 'rio-saori': 'Rio 5/19 · Saori 2/15', 'ken-koromaru': 'Ken 9/16 · Koromaru 3/10',
    'parents-runners': 'Jaesang 10/9 · Solji 5/15', 'parents-strangers': 'Taejoon 1/8 · Miseon 9/27', 'parents-hoax': 'Jaeseok 11/27 · Soyeon 7/2',
    mrsoka: 'She won’t say. “Old enough, child.”'
  };
  Object.entries(B).forEach(([id, d]) => {
    const c = (C[id] ||= {});
    // a birthday a link already reveals at a rank keeps that gate (Jaesang's at rank 5)
    c.birthday = c.birthday && typeof c.birthday === 'object' ? { ...c.birthday, t: d } : d;
  });
  window.EQX_BIRTHDAYS = { solar: '6/24', haechan: '6/6', jungwon: '2/9', yunjin: '10/8', hanni: '10/6', hyein: '4/21', shinjiro: '8/11', jaehyun: '2/21',
    mark: '8/2', danielle: '4/11', jaemin: '8/13', chenle: '11/20', jihoon: '3/14', cherry: '5/24', sunoo: '6/3', jay: '5/10', sunghoon: '12/8', niki: '12/9',
    junkyu: '9/9', jaehyuk: '7/23', asahi: '8/29', hyunsuk: '4/23', chaewon: '8/1', sakura: '3/19', kazuha: '8/9', eunchae: '11/10', minji: '5/7',
    rio: '5/19', saori: '2/15', mitsuru: '1/26', akihiko: '9/22', yukari: '7/14', junpei: '6/15', fuuka: '11/3', aigis: '4/30', ken: '9/16', koromaru: '3/10',
    jaesang: '10/9', solji: '5/15', taejoon: '1/8', miseon: '9/27', jaeseok: '11/27', soyeon: '7/2' };
})();
