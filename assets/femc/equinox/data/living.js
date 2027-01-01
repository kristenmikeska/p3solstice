/* Persona 3: Equinox · the living world's phone (Nov 27 2026; Kat: "are there still text hang out invites and things like
   that"). Data only, through window.FEMC_GAME_LINK_EXTRAS (core.js indexLinks merges each field into the link it names; a
   holidays object is merged key by key with the link's own, so customs.js's dates stay). Loads after the link files (and after
   customs.js), before core.js.
   What it adds, per link (formats: core.js "Links" header, maybeInvite / answerInvite, the "Life sim" dayInvite block,
   holidayInvites, homeOf):
     invite      { ask, ok, no }       the "free right now?" text, when a met friend isn't at their spot this slot.
     dayInvite   { ask, ok, no, sad }  the morning "free later?" text (rank 2+); yes books their home slot today.
     summerHome / winterHome           where they are on Summer Break (7/21-8/31) and Winter Break (12/24-1/7).
     holidays    { 'M/D': { … } }      a holiday invitation that morning, and its scene if Solar spends the slot with them.
   Kat's ruling (Nov 27, EQUINOX-PLAN.md "Everyone's days"): every arrival from the novels is a Kirijo exchange student at
   Gekkoukan; 3-F is Solar, Haechan, Yukari, Junpei, Fuuka, Aigis, Hanni, Hyein, Minji (no other class is named here); the
   LE SSERAFIM five rehearse after school and at weekends; Mitsuru and Akihiko are at university; Shinjiro works once he's out
   of hospital; the parents work; Ken has his own school; Mrs. Oka keeps the boarding house. Their map spots are where they go
   after the day, so the invites are after-class, the walk home, homework, rehearsal, a shift ending.
   Who's here:
     - Every Equinox link but two: `unknown` (the hidden link, skipped as asked) and Elizabeth (her link file sets invite: null:
       no phone; she writes on red cards, so she gets nothing here, and an invite field would override that null).
     - Group links text as the group, in one voice: Ken & Koromaru (Ken), Fuuka & Chenle (both, "we"), Rio & Saori (Rio types,
       Saori corrects), Jaemin & Sunoo (Jaemin), the trio and the Hate Club ("we"), the parents (Solji for the Lees, Miseon for
       the Incheon parents, Mrs. Kim for the Kims).
     - Dead links: core.js already stops invites and day invites for a dead.<id> link (linkStatus 'dead', goneLink), and for a
       closed one (Mrs. Oka after 12/21). Holidays don't check dead.<id>, so every holiday here falls before its host's
       possible death, or is gated on the flag that means they lived (Shinjiro 1/1: eqx-shinji-lived; Aigis 1/1:
       eqx-aigis-lived). Nobody who can die is named in a holiday scene after their date unless a flag line guards it
       (Akihiko 1/1 reads dead.shinjiro).
   Break homes (same area, spot and slot as their term spot unless noted, so no rank scene plays at the wrong time of day; more
   days, since nobody has class): everyone at Gekkoukan, plus Akihiko (university) and Ken (his own school). Yukari, Rio &
   Saori and Jungwon already have a summerHome in their link files (left alone); they get a winterHome here, off the school
   grounds. No break home: Haechan (the laundry room every night already), Mitsuru (she runs the Kirijo side through the
   breaks), Shinjiro (work), the parents (work), Mrs. Oka (closes 12/21).
   Holidays (date · slot · hosts; none on a link + date customs.js already uses; none in a slot a story event takes that day):
     5/4  Greenery Day · after: Minji · evening: Haechan
     5/5  Children's Day · after: Ken & Koromaru   (5/3 after and 5/5 evening are the story's)
     7/19 Marine Day · after: Yunjin, Rio & Saori, Akihiko
     8/14 the festival day · after: Hyein, Jaemin & Sunoo, Eunchae, Jungwon   (the festival itself, 8/14 evening, is the story's)
     12/31 New Year's Eve · after: Mitsuru, Fuuka & Chenle, Jihoon   (12/31 evening is customs.js's: Haechan, Jungwon)
     1/1  New Year's Day · evening: Haechan, Akihiko, Shinjiro (eqx-shinji-lived), Aigis (eqx-aigis-lived)   (1/1 after is the story's)
     1/3  · evening: the trio, the Hate Club   (1/3 after is the story's)
   Winter scenes keep Mitsuru's rule from 12/21 (nobody goes anywhere in less than six) and stay near the dorm or in company.
   Romance variants ({ ifRoute: 'romance' }) on the romance links: Haechan, Minji, Akihiko, Jungwon, Jihoon, Shinjiro.
   Flags: none set or read here, except the two gates above and dead.shinjiro in one line.
   [INVENTED — confirm]: Minji filming the azaleas' shadows at Seaside Park; Haechan's dorm-roof cider on 5/4; Ken's paper carp
   for Koromaru; Yunjin's two cans on Marine Day; Rio's ten-serve bet; Akihiko timing the tide; Hyein's festival hair clip;
   Jaemin and Sunoo stringing the shrine's lanterns for a stallholder; Eunchae's roll of film; Jungwon's yukata-folding lesson
   from a library book; Mitsuru's toshikoshi soba errand (her "Soba at eleven" text is texts.js's); Fuuka and Chenle's last
   recording of the year; Jihoon's crane game on the year's last afternoon; Haechan's first-night tea; Akihiko's new year's
   run on the steps; Shinjiro's ozoni; Aigis's count from the roof; Jay's tteokguk at the guesthouse; the Hate Club's first
   game of the year. */
(() => {
  const X = (window.FEMC_GAME_LINK_EXTRAS ||= {});
  const put = (id, o) => {
    const x = (X[id] ||= {});
    Object.entries(o).forEach(([k, v]) => { x[k] = k === 'holidays' ? { ...(x[k] || {}), ...v } : v; });
  };
  const ALL = [0, 1, 2, 3, 4, 5, 6];
  const SIX = [1, 2, 3, 4, 5, 6];

  /* ── S.E.E.S. ── */

  put('akihiko', {
    invite: {
      ask: ["Lecture's done. Pier?", "You free? I need someone to time me.", "I'm on the pier. The light's good for another hour. Come.", "Hagakure. I'm buying. I need protein and a witness.", "Got out early. Walk with me. Not a run. Probably."],
      ok: ["Good. Bring water.", "Meet you at the rail.", "Knew you would."],
      no: ["Next time. I'm holding you to it.", "Fine. I'll do your laps.", "Understood. Text me when you're home."]
    },
    dayInvite: {
      ask: ["Pier later? I've got a new interval. You'll hate it.", "Later. The pier. I'll be the one running.", "Free later? I want someone there when I check the time."],
      ok: ["Good. Stretch first.", "I'll wait at the rail."],
      no: ["Understood.", "Another day."],
      sad: ["That's three. I'm not counting. I'm counting.", "The rail's still there. So am I. No pressure."]
    },
    summerHome: { area: 'port', spot: 'Pier', slot: 'after', days: SIX,
                  hint: 'Summer break: every day but Sunday on the pier, running before the heat and after it.' },
    winterHome: { area: 'port', spot: 'Pier', slot: 'after', days: SIX,
                  hint: 'Winter break: the pier in the afternoons, in a hat somebody made him wear.' },
    holidays: {
      '7/19': { rank: 3, title: 'marine day', place: 'Port Island · Pier', time: 'Daytime', bg: 'port-island-pier', music: 'day',
        ask: "Marine Day. The tide turns at two. I want to see if I can run the pier before it does. Come and hold the watch.", yes: 'i can hold a watch', ok: "One-thirty. At the rail. Don't be late, the tide won't wait.", sorry: 'cant today, im sorry', no: "Fine. I'll race it alone. I'll lose.",
        scene: [
          { n: "The pier was full of families for Marine Day, kids with nets and grandfathers with folding stools and somebody's radio playing an old song about the sea, and Akihiko had marked a line on the boards at the landward end with a strip of white tape, very straight, like a man who'd done this before in a life with more tape in it." },
          { s: 'akihiko', f: 'neutral', t: "When the water touches the third post, it's turned. I run to the end and back before then. That's all. It's not a real race. The sea doesn't know it's racing." },
          { s: 'akihiko', f: 'neutral', t: "I just like knowing something's going to happen at a time. Exactly. And then it does." },
          { n: "He handed her the watch. It was warm from his wrist. Out past the end of the pier the bay was flat and bright and very ordinary, and she found herself looking at it for longer than she meant to, the way everybody in the dorm looked at water now." },
          { choose: [
            { t: "(Say go. Watch him the whole way.)", notes: 3, stat: { courage: 1 }, then: [
              { n: "She said go and he went, the boards drumming, the kids scattering and shrieking, a grandfather lifting his stool out of the way without looking up. He touched the last post and turned and came back with his whole face in it, and the water touched the third post two seconds after he crossed the tape.", sfx: 'run-wood' },
              { s: 'akihiko', f: 'happy', t: "Two seconds. Two. I'll take it. Tell me the time again. {_Say it slower._}" },
              { ifRoute: 'romance', then: [{ n: "She said it slower. He took the watch back and his fingers stayed on hers a moment longer than it needed, sweaty and warm, and he looked at her instead of the number." }] }
            ] },
            { t: "Run it with me.", notes: 2, then: [
              { n: "She ran it with him. He let her stay level until the last post and then didn't, and she lost by a body length and the tide beat them both, and he laughed so hard at the third post that he had to sit down on the boards." },
              { s: 'akihiko', f: 'happy', t: "Didn't make it. Neither of us. Good. Next year." }
            ] },
            { t: "(Don't look at the water. Look at the families.)", notes: 2, then: [
              { n: "She timed him without watching the sea at all. She watched the kids with their nets and the old men and a girl asleep on her father's shoulder with her mouth open, and when he came back, panting, he followed where she was looking and was quiet for a second." },
              { s: 'akihiko', f: 'neutral', t: "...Yeah. That's what I'm running for. I don't say it.{|} I'm saying it." }
            ] }
          ] }
        ] },
      '1/1': { rank: 6, slot: 'evening', title: 'the first night', place: 'Iwatodai Dorm · Front Steps', time: 'Evening', bg: 'iwatodaidorm-front-winter', music: 'tender',
        ask: "Everything's shut. Mitsuru says the steps count as inside if the door's open. I'm sitting on them. Come sit.", yes: 'coming. coat on', ok: "Bring the good coat. I've got two cans of corn soup.", sorry: 'not tonight. im sorry', no: "Okay. Happy new year. Get some sleep.",
        scene: [
          { n: "The front door was propped open on its chain behind them, and the lounge light fell down the steps in a long yellow strip, and Akihiko sat in the exact middle of it with two cans of hot corn soup, as if the light were a rule and he was keeping it." },
          { n: "The street was empty for the holiday. Every shutter down. A kite somebody had lost that morning was caught on the wires over the corner, and the wind kept lifting it and dropping it." },
          { s: 'akihiko', f: 'neutral', t: "First year I can remember where I didn't want it to end. And it ended anyway. That's how it works, I know." },
          { ifFlag: 'dead.shinjiro', then: [
            { n: "He turned his can round in his hands. He didn't say the name. He looked at the second step down, where somebody used to sit with his coat on and his collar up, and the step was empty, and they both looked at it." },
            { s: 'akihiko', f: 'sad', t: "...He'd have said it's just a date. {.He'd have said get inside..}" }
          ] },
          { choose: [
            { t: "And this year?", notes: 3, then: [
              { s: 'akihiko', f: 'neutral', t: "This year I'm going to keep track of every day. Not the times.{|} The days." },
              { ifRoute: 'romance', then: [
                { n: "He said it to the street, and then he turned and said it again to her, quieter, and she put her head on his shoulder, and his hand came up to the back of her head very lightly, and stayed, and the kite on the wire lifted and fell." }
              ], else: [
                { n: "He said it to the street, and knocked his can against hers, and that was the whole speech, and it was a good one.", sfx: 'can' }
              ] }
            ] },
            { t: "(Drink the soup. Sit in the light with him.)", notes: 2, then: [
              { n: "They drank the soup and didn't talk, and the corn sank to the bottom of the cans the way it always did so you had to tap it out, and he showed her the trick, two knocks on the base and tip, as if he'd been waiting all year to teach somebody something that small.", sfx: 'tap' }
            ] }
          ] }
        ] }
    }
  });

  put('shinjiro', {
    invite: {
      ask: ["you eat yet", "i'm bored out of my skull. come or don't", "come by. don't bring anything", "made too much. come get it before aki does", "you look like you skipped lunch. i can tell from here"],
      ok: ["k.", "good. don't be late, it gets cold"],
      no: ["fine.", "k. i'll put some aside"]
    },
    dayInvite: {
      ask: ["later. you know where. don't bring anything", "come by later. i need someone to taste this", "you free later. i'm not asking twice"],
      ok: ["good.", "k. eat something before. not too much"],
      no: ["fine.", "k. bowl's in the fridge"],
      sad: ["tch. third time. still putting a bowl aside", "not asking again this week. bowl's in the fridge. lid's on"]
    },
    holidays: {
      '1/1': { rank: 6, slot: 'evening', flag: 'eqx-shinji-lived', title: 'ozoni', place: 'Iwatodai Dorm · Kitchen', time: 'Evening', bg: 'iwatodaidorm-kitchen-night', music: 'tender',
        ask: "everyone ate the mothers' soup at lunch and went to bed. i made ozoni anyway. kitchen", yes: 'coming. dont let anyone else in', ok: "nobody else is up. bowls are out", sorry: "can't tonight. save me one?", no: "k. there's one with your name on the lid",
        scene: [
          { n: "The kitchen was the only lit room on the ground floor. The rest of the dorm had gone to bed early, full and tired and quiet in the way New Year makes people quiet, and Shinjiro was at the stove in a sweater with the sleeves pushed up, and there were two bowls on the counter and not three." },
          { s: 'shinjiro', f: 'neutral', t: "Kanto style. Clear broth. Square mochi, grilled first. My mom's was round mochi and white miso. I don't make hers. I don't know why." },
          { s: 'shinjiro', f: 'neutral', t: "...I do know why.{|} Eat." },
          { n: "He put the bowl in front of her and stood with his back against the counter with his own, not sitting, the way he always ate, as if he might have to leave. The mochi stretched. The broth was clean and hot and tasted of the sea, and of somebody being careful.", sfx: 'set-down' },
          { choose: [
            { t: "Make hers next year.", notes: 3, then: [
              { s: 'shinjiro', f: 'neutral', t: "{_...Next year._}" },
              { n: "He said it like a word he was testing to see if it'd hold his weight. Then he sat down, finally, on the stool across from her, and ate the rest sitting." },
              { ifRoute: 'romance', then: [{ n: "When she got up to wash the bowls he caught her wrist, not hard, and took the bowl out of her hand, and said *I'll do it*, and didn't let go of her wrist for a while after the bowl was in the sink.", sfx: 'plate' }] }
            ] },
            { t: "(Eat it all. Hold the bowl out for more.)", notes: 2, then: [
              { n: "She held out the bowl. He looked at it, and at her, and something at the corner of his mouth gave way. He filled it to the top. He put the last grilled square in it, the one he'd been keeping for himself, and didn't say so." }
            ] }
          ] }
        ] }
    }
  });

  put('mitsuru', {
    invite: {
      ask: ["My seminar finished early. I'm on the café terrace, if you'd like company.", "Are you free? I have an hour that nobody has claimed.", "I'm at the station café. There's a second chair. That isn't an order.", "The Group meeting ended. I'd like to sit with someone who isn't in it."],
      ok: ["Good. I'll order for you.", "Excellent. Take the monorail, not the street."],
      no: ["Understood. Another time.", "Of course. Get home before dark."]
    },
    dayInvite: {
      ask: ["If you have time this evening, the café terrace. I'd like to hear about your day. Truly.", "Are you free this evening? I'll be on the terrace between a lecture and a call.", "This evening, the terrace. Your company would be welcome."],
      ok: ["Good. I'll keep the chair.", "Excellent. I've written it down."],
      no: ["Understood.", "Of course. Another evening."],
      sad: ["That's three. I'm told this is the point at which one stops asking.", "I won't ask again this week. The chair stays where it is, however."]
    },
    holidays: {
      '12/31': { rank: 6, title: 'the last errand', place: 'Iwatodai Strip', time: 'Daytime', bg: 'iwatodai-strip-night', music: 'tender',
        ask: "I'm going to the Strip for the soba. Enough for the whole house. I need five more people and one of them should be you.", yes: 'yes. ill bring four', ok: "Two o'clock, at the door. Coats. Gloves. Six of us, or nobody goes.", sorry: 'cant today, im so sorry', no: "Understood. I'll take Yukari. She'll complain the entire way.", // Dec 13 2026 (Kat's answers) (head count loosened)
        scene: [
          { n: "They went in six, because that was the rule now, and the rule was Mitsuru's, and she kept it as if her own life were the one in the balance: Mitsuru at the front with a list, Solar beside her, Ken and Koromaru, and Junpei, Fuuka and Yukari at the back carrying the empty bags." }, // Dec 13 2026 (review) (the old man counts six of them and a dog: five people were named)
          { n: "The Strip on the last afternoon of the year was half shut and half frantic. The noodle shop at the end had a queue out the door of people buying soba for the night, and the old man behind the counter was wrapping bundles in paper as fast as his hands would go, and Mitsuru stood in the queue with her list like a woman at a shareholders' meeting." },
          { s: 'mitsuru', f: 'neutral', t: "Toshikoshi soba. You eat it before midnight, so that the year's troubles are cut off with the noodles. It's a superstition. I've eaten it every year of my life." },
          { s: 'mitsuru', f: 'sad', t: "I'd like very much for it to work {_this once_}." },
          { n: "She said it to the list. Then she ordered soba for the whole house, and the old man looked at her, and at the six of them, and at the dog, and added one more bundle to the pile without being asked." }, // Dec 13 2026 (Kat's answers) (head count loosened)
          { choose: [
            { t: "It'll work. We'll all eat it. Every one.", notes: 3, then: [
              { s: 'mitsuru', f: 'neutral', t: "...Every one.{|} Yes. I'll make sure of it." },
              { n: "On the walk back she gave Solar the list to hold, the one with every name on it, and Solar carried it home in her glove, and Mitsuru looked over at it at every corner, and said nothing." }
            ] },
            { t: "(Carry the heaviest bag. Walk on her street side.)", notes: 2, stat: { kindness: 1 }, then: [
              { n: "She took the heaviest bag and walked on the street side of her, between Mitsuru and the road, the way somebody had walked between Mitsuru and the road her whole life for money. Mitsuru noticed. She didn't say anything. Halfway home she took the other handle of the bag, and they carried it together.", sfx: 'bag' }
            ] }
          ] }
        ] }
    }
  });

  put('yukari', {
    invite: {
      ask: ["you free? i need someone to tell me my form is fine", "range. now. i shoot, you sit. it's a whole system", "class was so long. crepes? i'm buying", "you left before me. turn around. ok i'm behind you", "can we just walk somewhere that isn't the dorm"],
      ok: ["yay. ok. don't be weird about it, i'll be weird about it", "ok good. bring snacks, i'm always starving after"],
      no: ["aw ok. next time!", "ok ok. text me when you're home. like actually"]
    },
    dayInvite: {
      ask: ["come by the range later? i'll buy the drinks after", "you free later? the bench by the range is yours", "later? i need a witness for a perfect shot. it's going to happen today. probably"],
      ok: ["ok good. don't be late", "yay. i'm writing it down so you can't escape"],
      no: ["aw. ok next time", "ok! text me if that changes"],
      sad: ["ok that's three. i'm choosing to believe your phone is broken", "still going to the range obviously. just saying the bench is open"]
    },
    winterHome: { area: 'mall', spot: 'Chagall Café', slot: 'after', days: [1, 3, 5],
                  hint: 'Winter break, with the range shut: Monday, Wednesday and Friday afternoons at Chagall Café, by the heater, in a group.' }
  });

  put('aigis', {
    invite: {
      ask: ["Are you available? I am on the roof. The view is unchanged. I would like it to be shared.", "I have completed my homework. I would like to walk with you. Is that acceptable?", "You left class before me. I am two minutes behind you. Please wait.", "I am on the roof. There is room for one more. I have checked."],
      ok: ["Thank you. I will count you in.", "Good. I will be at the door."],
      no: ["Understood. Please arrive home safely. I will check.", "That is alright. I will tell you the number later."]
    },
    dayInvite: {
      ask: ["This evening, the roof. I would like your company. I have practiced saying that.", "Will you come up to the roof this evening? There is nothing wrong. That is the reason.", "This evening. The roof. I have brought up a second chair."], // Dec 13 2026 (Kat's answers) (American spelling)
      ok: ["Thank you. I will be there before you.", "Good. The chair is facing the sea."],
      no: ["Understood.", "That is alright. The chair will keep."],
      sad: ["That is three evenings. I am not upset. I am noting it.", "The second chair is still on the roof. I have not moved it. That is a choice."]
    },
    summerHome: { area: 'dorm', spot: 'Rooftop', slot: 'evening', days: ALL,
                  hint: 'Summer break: every evening on the dorm roof, until the last of the light.' },
    winterHome: { area: 'dorm', spot: 'Rooftop', slot: 'evening', days: ALL,
                  hint: 'Winter break: every evening on the dorm roof, in a coat she says she doesn’t need.' },
    holidays: {
      '1/1': { rank: 5, slot: 'evening', flag: 'eqx-aigis-lived', title: 'the count', place: 'Iwatodai Dorm · Rooftop', time: 'Evening', bg: 'iwatodaidorm-roof-night-snow', music: 'tender',
        ask: "Happy new year. I am on the roof. I would like to count the windows of the house with you. It is a new tradition. I have just begun it.", yes: 'coming up', ok: "Thank you. Bring a coat. I have one, but you will want yours.", sorry: "can't tonight. im sorry", no: "Understood. I will count for both of us. The number will be correct.",
        scene: [
          { n: "There was snow on the planters from the week before, gone gray at the edges, and Aigis was standing at the rail in a coat Yukari had buttoned for her, looking down at the dorm's own windows on the floor below, the lit ones, the dark ones, the ones with a lamp left on." },
          { ifFlag: 'dead.shinjiro', then: [ // Dec 13 2026 (Kat's answers) (his window is dark on that path)
            { s: 'aigis', f: 'neutral', t: "Every window in this house but one has someone behind it tonight. I have counted them four times. {.I counted the dark one each time as well..} I wished to count them a fifth time with someone, so that it would not only be me who knows." }
          ], else: [
            { s: 'aigis', f: 'neutral', t: "Every window in this house has someone behind it tonight. I have counted them four times. I wished to count them a fifth time with someone, so that it would not only be me who knows." }
          ] },
          { s: 'aigis', f: 'neutral', t: "That is a strange thing to want. I am told it is a human thing to want." },
          { n: "She pointed, one by one. Junpei's, with the television flickering. Ken's, dark, and a dog-shaped lump on the sill inside it. The lounge, with the mothers in it. The kitchen, where somebody had left the light on over the stove." },
          { choose: [
            { t: "(Count them with her, out loud.)", notes: 3, then: [
              { n: "She counted out loud with her, every window, every name, and Aigis said each number a half-beat after her, as if checking her against it, and when they got to the end she said the total, and Aigis said it too, at the same time." },
              { s: 'aigis', f: 'happy', t: "Correct. It is correct. I will tell you every year." }
            ] },
            { t: "You forgot one. Yours.", notes: 3, then: [
              { s: 'aigis', f: 'surprised', t: "...Mine is dark. {.I am not in it..}" },
              { s: 'aigis', f: 'neutral', t: "But I am in the house. Then the number is one more than I had. I had it wrong, four times. Thank you." }
            ] }
          ] }
        ] }
    }
  });

  put('junpei', {
    invite: {
      ask: ["yo sol. u free?? i need a witness for my high score", "class was a CRIME. konbini. now. i'll buy u a melon pan", "ur walking home right. walk slower. i'm behind u", "lounge. i got chips and a game the cpu keeps cheating at", "u free? fuuka took my homework hostage. i need a negotiator"],
      ok: ["LETS GO", "yesss ok. couch is reserved"],
      no: ["noooo. ok. the cpu wins this round", "all good!! text me u got home tho"]
    },
    dayInvite: {
      ask: ["tonight. lounge. bring nothing, i have consommé", "u free tonight?? rematch. i've been practicing in my head", "lounge tonight? i have a theory about the vending machine and i need a witness"],
      ok: ["LETS GO", "yesss. couch is yours"],
      no: ["noooo. ok", "all good!! chips will keep. probably"],
      sad: ["3 for 3 on no's. thats a batting average man. a bad one", "its cool its cool. couch misses u tho. couch said that not me"]
    },
    summerHome: { area: 'dorm', spot: 'Lounge', slot: 'evening', days: ALL,
                  hint: 'Summer break: every evening on the lounge couch nearest the TV, in shorts, with the fan on him.' },
    winterHome: { area: 'dorm', spot: 'Lounge', slot: 'evening', days: ALL,
                  hint: 'Winter break: every evening on the lounge couch under a blanket that isn’t his.' }
  });

  // Dec 29 2026 (Kat): bring nana. The link is Ken, Koromaru & Nana from 8/28 (links/ken-koromaru.js; window.EqxNanaHere reads
  // the game day). An invite pool is a plain list of strings with no gates, and these texts go out all year, so `both(duo, trio)`
  // fills a list whose marked entries read the day when they're picked: the first line before Nana comes (and in the jsc
  // checker, where there is no game), the second once he's here. Everything else about the pools is as core.js expects (an
  // array, read by index; indexLinks keeps the same array objects).
  const both = (duo, trio) => ({ duo, trio });
  const dated = list => { const a = []; list.forEach((x, i) => { if (x && x.duo) Object.defineProperty(a, i, { enumerable: true, configurable: true, get: () => (window.EqxNanaHere && window.EqxNanaHere() ? x.trio : x.duo) }); else a[i] = x; }); return a; };
  put('ken-koromaru', {
    invite: {
      ask: dated([both("Are you free? Koromaru brought me your shoe. I think that means come to the playground.", "Are you free? Koromaru brought me your shoe. Nana brought me the other one, eventually. I think that means come to the playground."),
        both("My school finished early. We're at the shrine. Koromaru has the ball.", "My school finished early. We're at the shrine. Koromaru has the ball. Nana has the bench."),
        both("Koromaru is sitting by the gate looking at the road. I think he's waiting for you.", "Koromaru is sitting by the gate looking at the road. Nana is lying on the lead. I think they're both waiting for you, differently."),
        "Are you busy? I'm not. I did my homework already. All of it."]),
      ok: dated([both("Thank you! He heard me say your name. He's already wagging.", "Thank you! They heard me say your name. One of them is wagging. The other one opened an eye."), "We'll wait at the swings."]),
      no: ["That's okay. I'll tell him.", "Okay. Koromaru says next time. He didn't say it. But he would."]
    },
    dayInvite: {
      ask: dated(["Will you come to the playground later? Koromaru learned something. I won't say what.",
        both("Later, at the shrine? I'll bring the ball. Koromaru will bring Koromaru.", "Later, at the shrine? I'll bring the ball. Koromaru will bring Koromaru. I'll bring Nana. He doesn't bring himself."),
        both("Are you free later? I want to show you something Koromaru does now.", "Are you free later? I want to show you something Koromaru does now. It's about Nana. I won't say what.")]),
      ok: ["Thank you! We'll be at the swings.", "Okay! I'll tell him."],
      no: ["That's okay.", "Okay. Next time."],
      sad: dated([both("Koromaru sat by the gate again. I told him you were busy. He understood. He's very understanding.", "Koromaru sat by the gate again. I told him you were busy. He understood. He's very understanding. Nana didn't notice. He's very understanding too."), "We'll be at the playground anyway. Just so you know where."])
    },
    summerHome: { area: 'shrine', spot: 'Playground', slot: 'after', days: ALL,
                  hint: 'Summer break: every day at the Naganaki playground, in the shade of the big tree, one boy, one dog, one ball.' },
    winterHome: { area: 'shrine', spot: 'Playground', slot: 'after', days: ALL,
                  hint: 'Winter break: the Naganaki playground in the daytime, frost on the slide, Koromaru in a scarf, Nana flat out in the frost.' }, // Dec 29 2026 (Kat): bring nana (winter break is after he comes)
    holidays: {
      '5/5': { rank: 2, title: "children's day", place: 'Naganaki Shrine · Playground', time: 'Daytime', bg: 'eqx-shrine-playground', music: 'day',
        ask: "It's Children's Day. I'm a child, so it's mine. I'd like to spend it at the playground with you. Koromaru agrees.", yes: 'i accept', ok: "Thank you! One o'clock. I'm bringing something. Don't ask.", sorry: "can't today, im sorry", no: "That's okay. I'll send you a picture of what I made.",
        scene: [
          { n: "Every house on the hill below the shrine had its carp streamers up, black and red and blue, and the wind off the bay filled them so that they swam all together over the roofs, all facing the same way." },
          { n: "Ken was on the swings with something rolled up in his lap, and when he saw her he stood up too fast and unrolled it with great seriousness: a carp streamer, small, made of a paper shopping bag, painted white and orange with poster paint, with two big uneven eyes." },
          { s: 'ken', f: 'neutral', t: "It's for Koromaru. The carp are for the children of the house. The black one's for the father. My mother put one up for me every year. We never had a black one." },
          { s: 'ken', f: 'neutral', t: "Koromaru's part of the dorm. So I think he should have one. I think it's allowed." },
          { n: "Koromaru sniffed the paper carp, gravely, from one end to the other, and sneezed, and sat down beside it as if he'd been assigned to guard it." },
          { choose: [
            { t: "(Help him tie it to the top of the climbing frame.)", notes: 3, then: [
              { n: "They tied it to the highest bar of the climbing frame with Ken's shoelace, and the wind found it at once, and the little paper fish filled out and swam over the playground, a bit lopsided, a bit torn at the tail, and Ken stood under it with his hands in his pockets and didn't say anything for a long time." },
              { s: 'ken', f: 'happy', t: "{^It's flying.^} He's got one. Koromaru, look. That's yours." }
            ] },
            { t: "Then make one for you too.", notes: 3, then: [
              { s: 'ken', f: 'surprised', t: "For me? I'm...{|} I'm almost too old." },
              { n: "She tore the other half of the bag and they painted it together on the bench, badly, with Koromaru's nose in the paint, and Ken painted the eyes very carefully, the same as his mother used to, he said, and then didn't say anything else about her, and didn't need to.", sfx: 'bag' }
            ] },
            { t: "(Throw the ball for Koromaru until he's tired.)", notes: 2, stat: { courage: 1 }, then: [
              { n: "Koromaru was never tired. She threw until her arm ached and Ken was laughing on the swings, and in the end it was Koromaru who decided they were done, by lying down on the ball under the paper carp and refusing to give it back." }
            ] }
          ] }
        ] }
    }
  });

  put('fuuka-chenle', {
    invite: {
      ask: ["Are you free? We're in the command room. Chenle found a new sound.", "hi it's chenle. fuuka says ask nicely. are you free. nicely", "We're listening to the town. It's quiet today. Come and be quiet with us?", "there's a vending machine that hums in A and we want you to hear it. now. it might stop"],
      ok: ["Thank you! I'll put the kettle on.", "ok good. bring headphones. or don't, we have six"],
      no: ["That's alright! We'll tell you what you missed.", "ok. we'll save you the recording"]
    },
    dayInvite: {
      ask: ["Will you come up to the command room this evening? We'd like to play you something.", "this evening. command room. fuuka made a playlist of the town. i made it better", "Are you free this evening? Chenle and I have a question only you can answer. It's about a sound."],
      ok: ["Thank you!", "ok. headphones are on the chair"],
      no: ["That's alright! Next time.", "ok. we'll keep it for you"],
      sad: ["We saved three recordings for you. That's alright. I've labeled them.", "fuuka keeps a chair for you. i keep telling her you'll come. you'll come"] // Dec 13 2026 (Kat's answers) (American spelling)
    },
    summerHome: { area: 'dorm', spot: 'Command Room', slot: 'evening', days: [0, 1, 3, 5, 6],
                  hint: 'Summer break: most evenings up in the command room, with the window open and the town coming in.' },
    winterHome: { area: 'dorm', spot: 'Command Room', slot: 'evening', days: [0, 1, 3, 5, 6],
                  hint: 'Winter break: most evenings in the command room, with tea and the heater and two pairs of headphones.' },
    holidays: {
      '12/31': { rank: 4, title: 'the last recording', place: 'Iwatodai Dorm · Command Room', time: 'Daytime', bg: 'iwatodaidorm-commandroom', music: 'tender',
        ask: "We're making one last recording of the year. The whole town, the last afternoon. We'd like you to be in it.", yes: 'yes. what do i do', ok: "Nothing! You just sit with us. That's what you do. Two o'clock.", sorry: "can't today. im sorry", no: "That's alright. We'll leave a gap for you on the tape. Chenle says that's sentimental. He's smiling.",
        scene: [
          { n: "The command room had become, sometime in the autumn, less a command room than a listening room: a blanket over the back of the big chair, a kettle on the console, Chenle's headphones hung on the corner of a monitor, and a notebook in Fuuka's neat hand that just said *THE TOWN* on the cover." },
          { s: 'fuuka', f: 'neutral', t: "We record the town for an hour, every day. Not for anything. Just so there's a record. Of what it sounded like, when it was ordinary." },
          { s: 'chenle', f: 'neutral', t: "Today's the last one of the year. So we want it to be good. And you're the good part. Don't make it weird." },
          { n: "They sat her between them and gave her a pair of headphones and pressed record, and the town came in: the station announcements far off, a scooter, the temple a few streets over testing its bell once for tonight, a woman calling a child in, the vending machine on the corner humming its one note. Hers too. Her breathing, close, on the tape.", sfx: 'bell' },
          { choose: [
            { t: "(Say something into the microphone, for next year.)", notes: 3, then: [
              { n: "She leaned in and said it quietly, not to them, to the tape, to whoever listened to it next December: {.*we were here. all of us. it was a good afternoon.*.} Fuuka put a hand over her mouth. Chenle looked at the monitor for a long time." },
              { s: 'chenle', f: 'neutral', t: "...ok. that's the best one. that's the best one we have. i'm putting it first." }
            ] },
            { t: "(Say nothing. Just listen, the whole hour.)", notes: 2, then: [
              { n: "She said nothing. None of them did, for an hour. At the end Fuuka pressed stop and wrote the date in the notebook and, under it, after a moment, *three of us*, and underlined it twice.", sfx: 'click' }
            ] }
          ] }
        ] }
    }
  });

  put('rio-saori', {
    invite: {
      ask: ["courts. now. i need someone to serve at me who isn't saori. sorry saori", "are you free? we're by the courts. saori says ask if you've eaten. have you eaten", "class is OVER. come watch me lose to the wall", "Saori here. Rio says come. I say only if you want to. We both mean come."],
      ok: ["yes!! ok. bring water", "good. Saori saved you the bench"],
      no: ["ok next time. Saori says get home safe. me too", "fine. the wall wins today"]
    },
    dayInvite: {
      ask: ["courts later? i'll go easy. i won't go easy", "later? the bench by the courts. Saori brought a book for you", "are you free later? we want to ask you something. it's not serious. it's a bit serious"],
      ok: ["yes!!", "ok. Saori says thank you. me too"],
      no: ["ok!", "ok next time"],
      sad: ["that's three. Saori says don't say that's three. that's three", "the bench is still there. we're still on it. just saying"]
    },
    winterHome: { area: 'port', spot: 'Seaside Park', slot: 'after', days: [2, 4, 6],
                  hint: 'Winter break, with the school courts shut: Tuesday, Thursday and Saturday afternoons at Seaside Park, one running the sea wall in a scarf, one reading on the bench in two.' },
    holidays: {
      '7/19': { rank: 3, title: 'ten serves', place: 'Port Island · Municipal Courts', time: 'Daytime', bg: 'eqx-municipal-courts', music: 'joy',
        ask: "marine day!! the school courts are locked. the public ones aren't. come be my opponent. Saori refuses, she says she's reading", yes: 'i cant play tennis', ok: "PERFECT. you'll be great. 1pm. Saori's bringing barley tea", sorry: "can't today, sorry!", no: "ok. i'll serve at Saori. she'll hold up the book like a shield",
        scene: [
          { n: "The public courts by the water were half full of old men in white playing very slowly and very seriously, and Rio took the far one and stood on the baseline bouncing a ball as if she'd been waiting for this all term, and Saori was on the bench outside the fence with a cloth-spined book and a big flask and a face that said she had seen this before." },
          { s: 'rio', f: 'happy', t: "Ten serves. If you return one, I buy you shaved ice. If you return none, you buy me shaved ice. If you return all ten, I quit tennis forever." },
          { s: 'saori', f: 'neutral', t: "She's not going to quit tennis. She said that to me last year. I returned one by accident and she cried." },
          { s: 'rio', f: 'flustered', t: "It was the sun. It was in my eyes. Saori, whose side are you on." },
          { choose: [
            { t: "(Try. Really try. All ten.)", notes: 3, stat: { courage: 1 }, then: [
              { n: "She tried. Nine of them went past her like they'd been fired. The tenth she got a racket on by pure terror, and it went up, and up, and came down on Rio's side of the net, on the line, and the old men on the next court stopped playing and applauded, slowly, very seriously.", sfx: 'hit' },
              { s: 'rio', f: 'happy', t: "{^...ONE.^} Shaved ice. I'm buying. I'm not crying. Saori, I'm not crying." }
            ] },
            { t: "(Swap. Make Saori play one.)", notes: 3, then: [
              { n: "She handed the racket to Saori through the fence. Saori looked at it like a live fish. Then she came round, and stood on the baseline in her sandals, and Rio served, gently, much more gently than she had to Solar, and Saori hit it straight back past her with her eyes shut.", sfx: 'hit' },
              { s: 'saori', f: 'happy', t: "...Oh. That's twice now. In two years." },
              { s: 'rio', f: 'flustered', t: "{^Write it down.^} Somebody write it down." }
            ] },
            { t: "(Sit on the bench with Saori. Watch Rio play the old men.)", notes: 2, then: [
              { n: "Rio played the old men. She lost, twice, to a man of eighty with a two-handed backhand, and was delighted about it, and Saori read the same page for an hour and told Solar, quietly, that this was her favorite day of the year, the one where Rio forgets to be worried." }
            ] }
          ] }
        ] }
    }
  });

  /* ── Haechan ── */

  put('haechan', {
    invite: {
      ask: ["you left class without me. turn around", "konbini. i'll buy the bad melon bread. the one you like", "i'm walking you home. that wasn't a question", "free? good. i'm at the gate", "you had that face all through last period. come here", "walk with me. the long way. i don't want to go in yet"],
      ok: ["knew you would", "mm. i'm at the corner", "k. don't run, i'm not going anywhere"],
      no: ["ok. text me when you're in", "fine. i'll talk to the vending machine", "ok. lock your door"]
    },
    dayInvite: {
      ask: ["laundry room tonight. i'm not asking", "tonight. dryer's warm. come sit", "you're coming down tonight. i found a song you need to hear", "tonight? i'll be on the dryer. bring the blanket"],
      ok: ["k. door's open", "mm. good"],
      no: ["ok. sleep. actually sleep", "fine. i'll save you the warm side"],
      sad: ["three nights. the dryer misses you. i don't. i do", "i'm still down here every night. you know that. that's all"]
    },
    holidays: {
      // Dec 19 2026: the day is the Golden Week outing now (data/trips/garden.js, the early and after slots); this is its evening, home again. The ask arrives that morning.
      '5/4': { rank: 2, slot: 'evening', title: 'greenery day', place: 'Iwatodai Dorm · Roof', time: 'Evening', bg: 'iwatodaidorm-roof-evening', music: 'tender',
        ask: "holiday. after the garden everyone's still out till late. i'll be on the roof with two ciders and nothing to do. come do nothing", yes: 'coming. dont drink mine', ok: "already opened yours. it's fine. it's better open", sorry: "can't tonight. sorry", no: "ok. i'll drink both. it's a holiday",
        scene: [
          { n: "Somebody had planted the roof's planters in April and nobody had admitted to it, and now on Greenery Day they'd come up, a row of little green shoots in each box that might be tomatoes or might be weeds, and Haechan was sitting on the edge of the biggest one with two bottles of cider sweating beside him and his feet up on the rail." },
          { s: 'haechan', f: 'neutral', t: "Greenery Day. I looked it up. You're meant to appreciate nature. I'm appreciating it. That's a plant. I think." },
          { n: "He held out the cider without looking at her, the cap already off, and she took it, and sat down next to him on the edge of the planter, and the town went orange below them, the river, the station, the strip, and the bay going pink at the far end." },
          { s: 'haechan', f: 'neutral', t: "In Syracuse it'd still be snowing, probably. In Incheon it'd be the yellow dust. Here it's just. Nice. {_I don't trust it._} I'm going to sit here and not trust it with you." },
          { choose: [
            { t: "(Sit closer. Don't say anything.)", notes: 3, then: [
              { n: "She moved over until their shoulders were touching. He didn't look at her. He moved his foot on the rail so it was against hers, and they watched the light go off the bay, and neither of them said anything for a long time, and it was the best conversation they'd had all week." },
              { ifRoute: 'romance', then: [{ n: "When the light was all the way gone he turned his head and put his mouth against her hair, just there, not a kiss, a place to rest, and said into it, *see. nice*, like he'd won an argument." }] }
            ] },
            { t: "Trust it a little. For tonight.", notes: 3, then: [
              { s: 'haechan', f: 'happy', t: "...For tonight. Ok. A little. {.Don't tell anyone..}" },
              { n: "He clinked his bottle against hers, and drank, and made a face, because it had gone warm, and laughed at the face he'd made, and for one evening the roof was just a roof.", sfx: 'glass' }
            ] },
            { t: "(Name the plants. Make them all up.)", notes: 2, stat: { charm: 1 }, then: [
              { n: "She named them. Every one, with great authority. *That's a Junpei. That's a small Mitsuru. That one's you, it's leaning.* He laughed so hard he had to put the bottle down, and then he named one after her, the smallest one at the end, and said it was going to be the tallest by summer, wait and see.", sfx: 'set-down' }
            ] }
          ] }
        ] },
      '1/1': { rank: 6, slot: 'evening', title: 'the first night of the year', place: 'Iwatodai Dorm · Laundry Room', time: 'Night', bg: 'iwatodaidorm-laundryroom-night', music: 'tender',
        ask: "first night of the year. laundry room. i made tea. it's bad tea. come", yes: 'coming. its always bad tea', ok: "it's worse this time. i'm proud of it", sorry: "can't tonight. im sorry", no: "ok. happy new year. i'll be down here. i'm always down here",
        scene: [
          { n: "The laundry room was warm because somebody had run the dryer empty to make it warm, and that somebody was sitting on top of it in a sweater with two mugs, his heels knocking against the door, and the little window behind him black and cold and full of the reflection of the room.", sfx: 'thud' },
          { s: 'haechan', f: 'neutral', t: "First night of the year. Somebody told me once whatever you do the first night, you do all year. So." },
          { s: 'haechan', f: 'neutral', t: "So I'm sitting here. And you're coming in.{|} That's the year." },
          { n: "He gave her the tea. It was bad. It was barley tea made with too much barley, and he watched her drink it with great interest, and when she made the face he wanted, he looked pleased with himself, and moved over on the dryer to make room." },
          { choose: [
            { t: "Then I'm sitting here all year.", notes: 3, then: [
              { ifRoute: 'romance', then: [
                { n: "She climbed up next to him. He put his arm round her without making anything of it, the way he did it in other lives on other back steps, and she put her head on his shoulder, and the dryer ticked under them as it cooled, and he said *good* into her hair, and nothing else, because nothing else was needed.", sfx: 'tick' }
              ], else: [
                { n: "She climbed up next to him. He knocked his mug against hers. The dryer ticked under them as it cooled. *Good*, he said. *That's settled, then.*", sfx: 'clink' }
              ] }
            ] },
            { t: "(Take his mug too. Drink both.)", notes: 2, then: [
              { n: "She drank both. He watched her do it in total disbelief, and then laughed, the real one, the one that bends him over, and said she was insane, and that it was the most romantic thing anyone had ever done with bad tea, and that he was writing it down." }
            ] }
          ] }
        ] }
    }
  });

  /* ── Syracuse ── */

  put('minji', {
    invite: {
      ask: ["are you free. the light's good", "seaside park. now. i want you in a shot. not your face. just you", "school's done. i'm filming. come stand somewhere", "you're free. i can tell. come"],
      ok: ["ok. don't dress up", "good. i'm by the rail"],
      no: ["ok.", "ok. i'll film it anyway. you can see it later"]
    },
    dayInvite: {
      ask: ["later. seaside park. the light will be right at five", "free later? i need someone to hold the reflector. it's a piece of cardboard", "later? i want to show you something on the tape"],
      ok: ["ok. good", "ok. bring a jacket, it's windy by the water"],
      no: ["ok.", "ok. another day"],
      sad: ["that's three. i'm not keeping score. i'm keeping footage", "i'm still at the park. the light's still good. that's all"]
    },
    summerHome: { area: 'port', spot: 'Seaside Park', slot: 'after', days: ALL,
                  hint: 'Summer break: every afternoon at Seaside Park, filming whatever the light is doing, in a cap.' },
    winterHome: { area: 'port', spot: 'Seaside Park', slot: 'after', days: [0, 2, 3, 4, 6],
                  hint: 'Winter break: most afternoons at Seaside Park, in gloves with the fingertips cut off, filming the cold.' },
    holidays: {
      // Dec 19 2026: moved from 5/4 to Sun 5/2 (5/4's daytime is the Golden Week outing, data/trips/garden.js)
      '5/2': { rank: 2, title: 'shadows', place: 'Port Island · Seaside Park', time: 'Daytime', bg: 'port-island-seaside-park', music: 'day',
        ask: "golden week. the trees in seaside park have leaves now. i want to film their shadows. come be in the shadows", yes: 'ok. in the shadows', ok: "two. don't wear white, it blows out", sorry: "cant today. sorry", no: "ok. i'll send you the tape",
        scene: [
          { n: "Seaside Park had filled with families for the holiday, picnic sheets under every tree, and Minji had found the one row of trees nobody was sitting under, along the path by the wall, and set up her camera on a little tripod facing not the trees but the ground." },
          { s: 'minji', f: 'neutral', t: "Leaf shadows. On the path. When the wind goes, they all move together. Like water. I've been filming it for a week. It's never the same twice." },
          { s: 'minji', f: 'neutral', t: "In Syracuse the trees don't have leaves till the middle of May. I used to wait for this. I'd forgotten I used to wait for it." }, // Dec 13 2026 (review) (it is already May; Dec 19: the day is 5/2 now)
          { n: "She had her eye to the viewfinder. She didn't look up. She said *walk through it*, and Solar did, slowly, down the path through the moving shadows, and back, and Minji said *again*, and *slower*, and *don't look at me*, and *ok*, very softly, at the end." },
          { choose: [
            { t: "Let me film you.", notes: 3, then: [
              { s: 'minji', f: 'surprised', t: "...{.Nobody films me..} That's not how it works." },
              { n: "She let her. She stood in the leaf shadows with her hands in her pockets, stiff as a post, and then the wind came and the whole path moved round her feet, and she looked down at it, and forgot, and smiled at the ground, and that was the shot." },
              { ifRoute: 'romance', then: [{ n: "When Solar gave the camera back, Minji watched it twice on the little screen, and then put her forehead against Solar's shoulder for a second, just a second, and said *delete it*, and didn't let her." }] }
            ] },
            { t: "(Walk it again. And again. Until she says it's right.)", notes: 2, stat: { proficiency: 1 }, then: [
              { n: "She walked it eleven times. On the twelfth Minji took her eye from the camera and didn't say anything, and that was how Solar knew it was right. They sat on the wall after and watched it back on the tiny screen, the shadows going over her like water, and Minji said she'd never show it to anyone, and then showed it to Solar three more times." }
            ] }
          ] }
        ] }
    }
  });

  put('hanni', {
    invite: {
      ask: ["hi!!! r u free. chagall. i already ordered u a drink", "class is done and i'm STARVING. come eat w me", "where r u. i'm at chagall. ur drink is getting cold. that's a threat", "free?? i need to plan something and i plan better with u"],
      ok: ["yay!!! window table", "ok good. i'm putting u on the rota as 'here'"],
      no: ["ok!! text me when ur home. i mean it", "aw ok. i'll drink both. for u"]
    },
    dayInvite: {
      ask: ["chagall later?? i'll order for u", "later? window table. i have news. it's small news. it's good news", "free later? i made a list of things to talk about. it's long"],
      ok: ["yay!!!", "ok. ur on the list. the good list"],
      no: ["ok!! next time", "aw. ok"],
      sad: ["that's three!! i'm not mad. i'm making a rota for u", "window table's still ours. just so u know"]
    },
    summerHome: { area: 'mall', spot: 'Chagall Café', slot: 'after', days: ALL,
                  hint: 'Summer break: every afternoon at Chagall Café, at the window table, with the rota on a napkin.' },
    winterHome: { area: 'mall', spot: 'Chagall Café', slot: 'after', days: ALL,
                  hint: 'Winter break: every afternoon at Chagall Café, two drinks ordered, counting who comes in.' }
  });

  put('hyein', {
    invite: {
      ask: ["r u free. i'm at the mall judging mannequins and i need a second opinion", "class is done. i'm bored. entertain me", "come to the mall. there's a coat in a window that's an insult. u have to see it", "free? i'm walking. walk with me"],
      ok: ["ok. shop windows. i'm the one pointing", "yay. come judge"],
      no: ["ok fine. i'll judge alone", "ok. text me ur home"]
    },
    dayInvite: {
      ask: ["mall later? new window display. i have notes", "later? i need u to tell me if something's ugly or if i'm tired", "free later? i want to walk and not talk. or talk. ur choice"],
      ok: ["ok. good", "yay"],
      no: ["ok", "ok next time"],
      sad: ["that's three. i'm keeping a list of windows u missed", "the mannequins miss u. i'm making that up. i miss u"]
    },
    summerHome: { area: 'mall', spot: 'Shop Windows', slot: 'after', days: ALL,
                  hint: 'Summer break: every afternoon along the Paulownia shop windows, in the air conditioning, judging.' },
    winterHome: { area: 'mall', spot: 'Shop Windows', slot: 'after', days: ALL,
                  hint: 'Winter break: every afternoon along the shop windows, the sale signs up, judging them all.' },
    holidays: {
      '8/14': { rank: 3, title: 'the hair clip', place: 'Paulownia Mall · Shop Windows', time: 'Daytime', bg: 'clothing-store', music: 'joy',
        ask: "festival tonight. i need something for my hair and i trust nobody but u. mall. now", yes: 'on my way', ok: "ok. i'm at the third window. the one with the ugly hats", sorry: "can't today. sorry", no: "ok. i'll pick the ugliest one. it's ur fault",
        scene: [
          { n: "The accessory shop on the second floor had put out a whole rack for the festival, combs and pins and clips with little paper flowers on them, and Hyein stood in front of it with her arms folded like a judge at a show, picking things up and putting them down." },
          { s: 'hyein', f: 'neutral', t: "My mom bought me one every summer. For the night market. Every year, a new one. She'd put it in herself. She'd pull my hair too hard." },
          { s: 'hyein', f: 'neutral', t: "I'm not sad. I'm just picking a clip. Don't look at me like that." },
          { n: "She held up two. One was small and red, a single paper camellia. The other was large and yellow and had a dragonfly on a spring that bobbed when she moved, and it was the ugliest thing on the rack, and she was clearly in love with it." },
          { choose: [
            { t: "The dragonfly. Obviously.", notes: 3, then: [
              { s: 'hyein', f: 'happy', t: "{^RIGHT?^} It's terrible. It's so terrible. I love it." },
              { n: "She bought it. She made Solar put it in for her, right there in the shop, in front of the mirror, and Solar did it gently, not pulling, and Hyein watched her do it in the glass and didn't say anything, and her eyes were very bright, and the dragonfly bobbed.", sfx: 'coins' }
            ] },
            { t: "(Buy her the red one. Put it in yourself.)", notes: 3, stat: { kindness: 1 }, then: [
              { n: "She bought the red camellia and turned Hyein round by the shoulders and put it in, carefully, behind her ear, and Hyein stood very still for it." },
              { s: 'hyein', f: 'sad', t: "...You didn't pull. {.She always pulled..}" },
              { s: 'hyein', f: 'happy', t: "Ok. It's perfect. Shut up. I'm wearing it forever." }
            ] }
          ] }
        ] }
    }
  });

  put('jaehyun', {
    invite: {
      ask: ["Are you free? I'm on the shrine steps.", "Class is finished. I'm running the steps. Come and count for me.", "If you're free, the shrine. I'd like company. I don't say that often.", "I've been on the steps an hour. I'd like to stop. Come make me stop."],
      ok: ["Good. I'll be at the bottom.", "Thank you. Bring water."],
      no: ["Understood. Get home safe.", "Alright. Another day."]
    },
    dayInvite: {
      ask: ["Later, at the shrine steps? I'm trying to beat a time.", "Are you free later? I'd like to walk after. Just walk.", "Later, the steps. I'll run. You can sit. That's fair."],
      ok: ["Good.", "Thank you. I'll be at the bottom."],
      no: ["Understood.", "Alright."],
      sad: ["That's three. I noticed. I'm not saying anything else.", "I'm still on the steps most days. You know where."]
    },
    summerHome: { area: 'shrine', spot: 'The Steps', slot: 'after', days: SIX,
                  hint: 'Summer break: every day but Sunday on the Naganaki steps, early, before the heat.' },
    winterHome: { area: 'shrine', spot: 'The Steps', slot: 'after', days: SIX,
                  hint: 'Winter break: the Naganaki steps every afternoon but Sunday, in a running jacket, his breath going up white.' }
  });

  put('mark', {
    invite: {
      ask: ["hey!! are you free? i'm at the station piano. nobody's here. i mean that in a good way", "hi. it's mark. are you free. sorry. hi", "class is done and i learned a new song in my head during math. can i play it at you", "the piano at the station is in tune today. that never happens. come"],
      ok: ["ok!! cool. great. ok", "yes. ok. i'll start it when you get here"],
      no: ["no worries!! seriously. another time", "ok. i'll play it anyway. you'll hear it someday"]
    },
    dayInvite: {
      ask: ["are you free tonight? the station piano. i'll play you the new one", "tonight? i'm playing at the concourse. it's not a gig. it's just me. and you, if you come", "hey. free tonight? i want you to tell me if it's sad or if it's just slow"],
      ok: ["ok!! great", "yes. cool. ok"],
      no: ["no worries!!", "ok. totally fine"],
      sad: ["that's three!! it's fine. i'm fine. i'm playing to the seagulls painted on it", "still at the piano most nights. just so you know. no pressure"]
    },
    summerHome: { area: 'portisland', spot: 'Central Concourse', slot: 'evening', days: [0, 1, 3, 5, 6],
                  hint: 'Summer break: most evenings at Port Island Station, at the public piano with the seagulls painted on it.' },
    winterHome: { area: 'portisland', spot: 'Central Concourse', slot: 'evening', days: [0, 1, 3, 5, 6],
                  hint: 'Winter break: most evenings at the concourse piano, in a scarf, playing with gloves off.' }
  });

  put('danielle', {
    invite: {
      ask: ["you're free. i can see you from the overpass", "come up to the overpass. the light's doing something", "mm. class is out. come watch the station with me", "you look bored. i'm bored. let's be bored up here"],
      ok: ["mm. good", "i'll save you the good side of the rail"],
      no: ["mm. ok", "fine. i'll watch for both of us"]
    },
    dayInvite: {
      ask: ["overpass later. i want to show you someone", "later? the overpass. it's the best seat in town. i'll share it", "free later? i'm posting a picture of the station and i need someone in it"],
      ok: ["mm. good", "cute. see you"],
      no: ["mm.", "ok. another day"],
      sad: ["three. i noticed. i notice everything. it's my best quality", "the rail's still there. so am i. mm"]
    },
    summerHome: { area: 'station', spot: 'The Overpass', slot: 'after', days: [0, 1, 3, 4, 6],
                  hint: 'Summer break: most afternoons on the overpass above the ticket gates, in sunglasses, watching who leaves.' },
    winterHome: { area: 'station', spot: 'The Overpass', slot: 'after', days: [0, 1, 3, 4, 6],
                  hint: 'Winter break: most afternoons on the overpass, in a long coat, watching who comes home.' }
  });

  put('jaemin-sunoo', {
    invite: {
      ask: ["my lady. are you free. office hours are open. the office is karaoke", "sunoo says hi. sunoo says are you free. i say the same but cooler", "we got out of class early. bad teacher. good timing. come", "the big booth is ours tonight. it needs you in it"],
      ok: ["excellent. we'll order for ten", "yes!! sunoo's doing a dance about it"],
      no: ["ok. office hours are canceled. tragic", "ok. we'll sing your song without you. badly"] // Dec 13 2026 (Kat's answers) (American spelling)
    },
    dayInvite: {
      ask: ["tonight. karaoke. we have a new duet and it's illegal", "are you free tonight? sunoo wants to sing you something. he's nervous. i'm not", "tonight? the big booth. we've booked three hours. two of them are for you"],
      ok: ["yes!!", "excellent. we'll warm up"],
      no: ["ok!! next time", "tragic. ok"],
      sad: ["that's three. sunoo made a chart. it's a very sad chart", "big booth's still ours. we keep a mic for you. it's the good mic"]
    },
    summerHome: { area: 'mall', spot: 'Karaoke', slot: 'evening', days: [0, 2, 3, 5, 6],
                  hint: 'Summer break: most evenings at Mandragora karaoke, in the biggest booth, which is somehow theirs.' },
    winterHome: { area: 'mall', spot: 'Karaoke', slot: 'evening', days: [0, 2, 3, 5, 6],
                  hint: 'Winter break: most evenings in the big booth at Mandragora, with the heater on and the door shut.' },
    holidays: {
      '8/14': { rank: 1, title: 'four hundred lanterns', place: 'Naganaki Shrine', time: 'Daytime', bg: 'naganaki-shrine-summer', music: 'joy',
        ask: "my lady. we've been hired. unpaid. a nice man at the shrine needs the lanterns strung for tonight and we said yes before he finished the sentence. help", yes: 'how many lanterns', ok: "four hundred. sunoo says three hundred and ninety. bring a hat", sorry: "can't today, sorry!!", no: "ok. we'll do your share. sunoo will do your share. i'll supervise",
        scene: [
          { n: "The shrine grounds were a mess of crates and ropes and ladders, men in headbands shouting at each other cheerfully about poles, and in the middle of it Jaemin was standing on a stepladder with a lantern in each hand and Sunoo was holding the ladder and laughing too hard to hold it properly." },
          { s: 'jaemin', f: 'happy', t: "My lady. You came. We are in over our heads. He said *a few lanterns*. He meant every lantern in Japan." },
          { s: 'sunoo', f: 'happy', t: "He told the man he's very good with his hands. He's not. I'm good with my hands. He's good with his mouth." },
          { n: "They worked through the hot afternoon, stringing them eave to eave, red and white, and the man in charge brought them barley tea in paper cups, and every time a string went up and swung into place Jaemin announced it to the whole shrine like a ring announcer, and the men in headbands started cheering him on." },
          { choose: [
            { t: "(Climb the ladder. Hang the last one at the very top.)", notes: 3, stat: { courage: 1 }, then: [
              { n: "She went up the tallest ladder with the last lantern while both of them held it and argued about who was holding it better, and hung it at the top of the torii, and from up there she could see the whole hill and the bay, and the two of them below looking up at her, and the light just starting to change.", sfx: 'creak' },
              { s: 'sunoo', f: 'happy', t: "That one's yours. Tonight, when they're lit.{|} That one's yours. We'll know." }
            ] },
            { t: "(Hold the ladder for Sunoo, so he gets a turn.)", notes: 3, then: [
              { n: "She took the ladder and sent Sunoo up, and he went up slowly, holding on with both hands and then only one, and hung a lantern, and turned round at the top and looked down at Jaemin with an expression of pure astonishment, as if he hadn't known he could." },
              { s: 'jaemin', f: 'neutral', t: "...Look at him. Look at him go. Don't tell him I said that." }
            ] }
          ] }
        ] }
    }
  });

  /* ── Hanlim ── */

  put('jungwon', {
    invite: {
      ask: ["Are you free? The meeting ended. I'm still in the council room.", "I've finished the agenda. I'd like to walk. With you, specifically.", "The council room is empty. I'm not. Come if you'd like.", "Are you free right now? I have a question. It isn't about the council."],
      ok: ["Good. I'll wait by the door.", "Thank you. I'll put the kettle on."],
      no: ["Understood. Get home before dark.", "Alright. Another time."]
    },
    dayInvite: {
      ask: ["Later, the council room? I'll have finished by four.", "Are you free later? There's a list I want to show you.", "Later? I'll be in the council room. I've kept a chair."],
      ok: ["Good.", "Thank you. I've written it down."],
      no: ["Understood.", "Alright. Another day."],
      sad: ["That's three. I've noted it. I'm not upset. I've noted it.", "The chair's still there. I'm not going to say that again."]
    },
    winterHome: { area: 'station', spot: 'Kirijo Guesthouse', slot: 'after', days: ALL,
                  hint: 'Winter break, with the council room locked: afternoons at the Kirijo Guesthouse by the station, in Room 4 with the heater on.' },
    holidays: {
      '8/14': { rank: 4, title: 'how to fold it', place: 'Kirijo Guesthouse · Roof', time: 'Daytime', bg: 'eqx-guesthouse-roof-summer', music: 'tender',
        ask: "Everyone at the guesthouse needs their festival clothes folded properly before tonight. I've read how. I need a second pair of hands. Yours.", yes: 'i dont know how either', ok: "That's alright. I've marked the pages. The roof, at two. It's the only place with room.", sorry: "can't today, sorry", no: "Understood. I'll do it alone. It'll take twice as long, which is fine.",
        scene: [
          { n: "He'd laid them out on the guesthouse roof on a clean sheet, in a row, every borrowed piece of festival clothing the guesthouse owned, and a library book open at a diagram, held flat with a stone, and he was kneeling in front of the first one with his sleeves rolled up and his face doing the council face, the one where he was deciding how much to put on the agenda." },
          { s: 'jungwon', f: 'neutral', t: "There's a correct way. Seam to seam. The collar folds in. If you do it wrong, it creases where everyone can see. I don't want anyone walking round tonight with a crease where everyone can see." },
          { s: 'jungwon', f: 'neutral', t: "...{.That's not about the clothes..} I know that. Hold that corner." },
          { n: "She held the corner. They did one, slowly, following the book, and it came out crooked, and he looked at it for a long moment and then unfolded it and started again without a word, and the second one came out right, and he let out a breath as if he'd been holding it since April.", sfx: 'cloth' },
          { choose: [
            { t: "(Fold one wrong on purpose. Make him laugh.)", notes: 3, stat: { charm: 1 }, then: [
              { n: "She folded the next one into a perfect small square, collar out, sleeves tucked in like a parcel, and held it up. He looked at it. He looked at her. And he laughed, out loud, on the roof, surprised into it, his hand over his mouth, and couldn't stop." },
              { s: 'jungwon', f: 'happy', t: "That's not in the book. That's not anywhere. Do another one." }
            ] },
            { t: "It's alright if one's creased.", notes: 3, then: [
              { s: 'jungwon', f: 'sad', t: "{_...Is it?_}" },
              { n: "He looked at the row of them. Then he left the crooked one where it was, crooked, at the end of the row, and didn't fix it, and it was the hardest thing she'd seen him do all summer." },
              { ifRoute: 'romance', then: [{ n: "When they'd finished he sat back on his heels and leaned, just slightly, until his shoulder was against hers, and stayed there, and said *thank you* to the sheet, very quietly, and then to her, once, properly." }] }
            ] }
          ] }
        ] }
    }
  });

  put('jihoon', {
    invite: {
      ask: ["come lose money with me", "game panic. now. the claw is in a good mood today", "homework will still be there. the claw will not", "class is over and i'm not going back to the guesthouse yet. come"],
      ok: ["yes. bring coins", "ok. i'm at the claw. obviously"],
      no: ["ok. i'll lose alone", "fine. text me when you're in"]
    },
    dayInvite: {
      ask: ["game panic later? i have a strategy. it's bad", "later. the claw. i've been watching it. i know its weaknesses", "free later? i want you to watch me win something. it'll happen. today"],
      ok: ["good. bring coins", "ok. i'll warm it up"],
      no: ["ok", "ok. tomorrow then"],
      sad: ["that's three. the claw and i are both hurt", "still at game panic most days. losing. you know"]
    },
    summerHome: { area: 'mall', spot: 'Game Panic', slot: 'after', days: ALL,
                  hint: 'Summer break: every afternoon at Game Panic, in the air conditioning, losing to the same crane.' },
    winterHome: { area: 'mall', spot: 'Game Panic', slot: 'after', days: ALL,
                  hint: 'Winter break: every afternoon at Game Panic, in his hood, feeding the crane his New Year money.' },
    holidays: {
      '12/31': { rank: 6, title: 'the last coin', place: 'Paulownia Mall · Game Panic', time: 'Daytime', bg: 'gamepanic-inside', music: 'joy',
        ask: "last afternoon of the year. i've got one coin left from this year and i'm not taking it into the next one. game panic. mitsuru says six. i've got five. you're six", yes: 'im six', ok: "good. two o'clock. cherry's already there. she's already annoyed", sorry: "can't today. sorry", no: "ok. i'll find a sixth. it won't be as good",
        scene: [
          { n: "Game Panic on the last afternoon of the year was half empty and loud, the machines all singing to nobody, and the six of them took up the whole row in front of the crane: Jihoon, Cherry, Jungwon, Jay, Niki, Solar, and Jihoon at the front with one coin held up between finger and thumb like a magic trick." },
          { s: 'jihoon', f: 'neutral', t: "One coin. Last one from this year. If I win, next year's good. If I lose, it's not the coin's fault. It's the year's." },
          { s: 'cherry', f: 'neutral', t: "He's been saying that since noon. He's had four last coins." },
          { n: "He put it in. The claw went down slow and sure over a pink rabbit with one ear inside out, and took it by the inside-out ear, and lifted, and swung, and everyone in the row leaned with it like a crowd at a horse race.", sfx: 'coins' },
          { choose: [
            { t: "(Put your hand on his back. Don't say anything.)", notes: 3, then: [
              { n: "She put her hand flat on his back between his shoulders. He went very still under it. The claw opened. The rabbit dropped. Into the chute. Cherry screamed. Jay said a word in Korean that made Jungwon close his eyes.", sfx: 'thud' },
              { s: 'jihoon', f: 'happy', t: "...Next year's good. You heard it. {^Everyone heard it.^} It's on the record." },
              { ifRoute: 'romance', then: [{ n: "He gave her the rabbit without looking, shoved it into her arms, and then while everybody was shouting he kissed the side of her head, fast, and pretended he hadn't, and Cherry saw, and said nothing, which was its own miracle." }] }
            ] },
            { t: "(Look away. Let him have it to himself.)", notes: 2, then: [
              { n: "She looked away, at Cherry, who was looking away too, at Jungwon, who was watching the claw with the council face. They heard it before they saw it: the thump in the chute, and then Jihoon, very quietly, *oh*, like somebody had handed him something he hadn't asked for.", sfx: 'thud' }
            ] }
          ] }
        ] }
    }
  });

  put('cherry', {
    invite: {
      ask: ["wild-duck. now. i'm stealing ur fries", "r u free. i need fries and gossip and u", "class was so boring i saw god. come eat", "jihoon bailed on me. ur promoted. wild-duck"],
      ok: ["yay ok. corner booth", "ur a saint. i'm ordering"],
      no: ["ok fine. i'll steal a stranger's fries", "ok. text me ur home"]
    },
    dayInvite: {
      ask: ["wild-duck later? i'll order ur fries so i can eat them", "later?? i have gossip. it's about jihoon. it's not even good", "free later? corner booth. it's ours now"],
      ok: ["yay", "ok. booth's ours"],
      no: ["ok!!", "ugh fine"],
      sad: ["that's three. i'm eating ur fries in ur memory", "booth's still ours. i'm still here. hint"]
    },
    summerHome: { area: 'strip', spot: 'Wild-Duck Burger', slot: 'after', days: ALL,
                  hint: 'Summer break: every afternoon at Wild-Duck Burger, in the corner booth, eating other people’s fries in the air conditioning.' },
    winterHome: { area: 'strip', spot: 'Wild-Duck Burger', slot: 'after', days: ALL,
                  hint: 'Winter break: every afternoon in the corner booth at Wild-Duck, in a coat she won’t take off.' }
  });

  put('trio', {
    invite: {
      ask: ["hagakure. now. niki's paying. niki doesn't know", "we got out early. you're free. we checked", "three bowls and an empty stool. it's yours", "are you free. sunghoon says that's too forward. are you free"],
      ok: ["good. stool's yours", "ok. jay's ordering for you. don't argue with him"],
      no: ["ok. next time. niki's sad. he says he isn't", "fine. we'll eat yours"]
    },
    dayInvite: {
      ask: ["tonight. hagakure. the long counter", "tonight? we're at hagakure. jay has opinions about the broth", "free tonight? we saved you the end stool"],
      ok: ["good", "ok. we'll be there first"],
      no: ["ok", "next time"],
      sad: ["that's three. sunghoon counted. sunghoon counts everything", "the end stool's still yours. jay won't let anyone sit on it"]
    },
    summerHome: { area: 'strip', spot: 'Hagakure Ramen', slot: 'evening', days: [1, 3, 5, 6],
                  hint: 'Summer break: most evenings at Hagakure’s long counter, three bowls and one argument.' },
    winterHome: { area: 'strip', spot: 'Hagakure Ramen', slot: 'evening', days: [1, 3, 5, 6],
                  hint: 'Winter break: most evenings at Hagakure’s long counter, steam on the windows.' },
    holidays: {
      '1/3': { rank: 4, slot: 'evening', title: 'tteokguk', place: 'Kirijo Guesthouse · Kitchen', time: 'Evening', bg: 'kirijo-guesthouse-night', music: 'tender',
        ask: "jay's making tteokguk. you can't eat new year's without it. it's a rule. guesthouse kitchen. we're five with you", yes: 'coming. ill bring a coat', ok: "good. jungwon's walking you over. he insisted. he's already outside", sorry: "can't tonight. sorry", no: "ok. jay's putting yours in a box. he says it's not the same. it isn't", // Dec 13 2026 (review) (trio + Jungwon + Solar is five)
        scene: [
          { n: "The guesthouse kitchen was small and too bright and full of steam, and Jay was at the stove with a wooden spoon and an apron tied the way he tied it, and Niki was slicing rice cakes into thin ovals at the counter with enormous concentration, and Sunghoon was sitting on the counter watching both of them like a supervisor nobody had hired.", sfx: 'slice' },
          { s: 'jay', f: 'neutral', t: "Rice cake soup on the new year. You eat it, you're a year older. That's how it works at home. Both homes. It's the one thing that's the same in both." },
          { s: 'niki', f: 'happy', t: "So if you don't eat it you stay the same age forever. I'm not eating it. I'm staying this age forever." },
          { s: 'sunghoon', f: 'neutral', t: "He's eating it. He's had two." },
          { n: "Jay ladled it out into five bowls, the broth clear and the egg ribboned through it and the seaweed on top, and Jungwon took his to the window and stood there with it, watching the street, the way he did now, and nobody said anything about that." }, // Dec 13 2026 (review) (five at the table)
          { choose: [
            { t: "(Eat it. Ask for the recipe.)", notes: 3, then: [
              { s: 'jay', f: 'neutral', t: "...There isn't one. {.You just do what your mom did..} I'll show you. Next year. Stand on the chair." },
              { n: "He said it like it was nothing. Sunghoon looked at him over his bowl. Niki stopped chewing. And Jay turned back to the stove before anybody could see his face, and said the broth needed salt, and it didn't." }
            ] },
            { t: "Now we're all a year older. Together.", notes: 3, then: [
              { s: 'sunghoon', f: 'neutral', t: "...Together. Yeah. Write that down somewhere." },
              { n: "Niki raised his bowl like a toast. They all did, even Jungwon at the window, five bowls of soup in a too-bright kitchen, and drank to it, and it was too hot, and Niki burned his tongue, and that was the new year.", sfx: 'clink' } // Dec 13 2026 (review) (five at the table)
            ] }
          ] }
        ] }
    }
  });

  put('hateclub', {
    invite: {
      ask: ["SOLAR. are u free. the arcade. we're losing and we need someone to lose WITH", "emergency meeting. agenda: you come here", "we got out of class and came straight here. like adults. come", "are you free. hyunsuk says don't be needy. are you free"],
      ok: ["SHE SAID YES. guys. guys", "ok!! we'll save you a machine"],
      no: ["ok. meeting postponed. tragic", "ok. text us u got home. hyunsuk's asking. we're all asking"]
    },
    dayInvite: {
      ask: ["tonight. arcade. the club has a new member. it's you. you didn't get a vote", // Dec 16 2026 (Kat): play notes (they don't call themselves the hate club)
            "free tonight?? we found a game nobody can beat. we need to not beat it together", "tonight? arcade. asahi is going to try the dance machine. you have to see it"],
      ok: ["YES", "ok!! we'll be loud. louder"],
      no: ["ok", "tragic. ok"],
      sad: ["three no's. junkyu is writing a song about it. it's bad", "we still save you a machine. it's the broken one. it's tradition now"]
    },
    summerHome: { area: 'mall', spot: 'Arcade', slot: 'evening', days: [0, 2, 4, 5, 6],
                  hint: 'Summer break: most evenings in the Paulownia arcade, four of them losing at everything, loudly.' },
    winterHome: { area: 'mall', spot: 'Arcade', slot: 'evening', days: [0, 2, 4, 5, 6],
                  hint: 'Winter break: most evenings in the arcade, four of them and a pile of coats on the floor.' },
    holidays: {
      '1/3': { rank: 4, slot: 'evening', title: 'first game', place: 'Paulownia Mall · Game Panic', time: 'Evening', bg: 'gamepanic-inside', music: 'joy',
        ask: "the club's first meeting of the year. first game of the year. we're five with jihoon. you're six. come", yes: 'im six. coming', ok: "SHE'S SIX. ok. seven o'clock. jihoon's walking you. he's pretending he isn't", sorry: "can't tonight. sorry", no: "ok. we'll play the first game in your honor. we'll lose in your honor",
        scene: [
          { n: "The arcade had just opened again after the holiday, and was nearly empty, and the four of them were standing in a row in front of the old fighting cabinet in the corner with their coats in a pile on the floor and Jihoon a little apart, hood up, pretending he'd come by accident." },
          { s: 'junkyu', f: 'happy', t: "First game of the year decides the year. We all agreed. It's in the minutes. Hyunsuk wrote the minutes." },
          { s: 'hyunsuk', f: 'neutral', t: "I wrote *Junkyu says the first game decides the year*. That's all I wrote. I'm not endorsing it." },
          { s: 'asahi', f: 'neutral', t: "...Solar plays. Against Jihoon. Then it's fair." },
          { n: "So she played Jihoon, with the four of them crowded behind like a crowd at a boxing match, Junkyu commentating, Jaehyuk shouting advice that was all wrong, and Jihoon playing with his whole face, as if the year really did depend on it.", sfx: 'tap' },
          { choose: [
            { t: "(Win. Properly.)", notes: 3, stat: { courage: 1 }, then: [
              { n: "She won. The last round, by a sliver. The Hate Club went off like a firework, all four of them at once, and Jihoon put both hands over his face and said *it's a good year for her, then, that's fine, that's fine*, and Asahi patted him on the back very gravely, once." },
              { s: 'jaehyuk', f: 'happy', t: "{^It's HER year.^} Write it down. Hyunsuk, write it down." }
            ] },
            { t: "(Lose on purpose. Let him have it.)", notes: 2, then: [
              { n: "She let him have the last round. He knew. He looked at her sideways when the screen said WIN, and didn't say anything, and his ears went red, and the Hate Club booed him with total love, and Junkyu declared it a good year for everybody, which wasn't in the rules, and Hyunsuk wrote it down anyway." }
            ] }
          ] }
        ] }
    }
  });

  /* ── LE SSERAFIM ── */

  put('chaewon', {
    invite: {
      ask: ["rehearsal's done. roll call. where are you", "are you free? escapade. i'm at the door. i'll count you in", "free right now? come. i want everyone in one room", "out of class. are you safe? good. come anyway"],
      ok: ["good. counting you", "six. good. see you"],
      no: ["ok. text me when you're in. i'm counting", "ok. you're still on the list"]
    },
    dayInvite: {
      ask: ["tonight. escapade. i'll be at the door", "free tonight? come watch the girls run the new set", "tonight? i want to count everyone at once. that includes you"],
      ok: ["good. counting you in", "six. good"],
      no: ["ok", "ok. text me you're home"],
      sad: ["that's three. i'm still counting you. every night", "the door's still mine. you're still on the list"]
    },
    summerHome: { area: 'mall', spot: 'Club Escapade', slot: 'evening', days: [3, 4, 5, 6],
                  hint: 'Summer break: Wednesday to Saturday evenings at Club Escapade, at the door, counting everybody in.' },
    winterHome: { area: 'mall', spot: 'Club Escapade', slot: 'evening', days: [3, 4, 5, 6],
                  hint: 'Winter break: Wednesday to Saturday evenings at Club Escapade, in her coat at the door, counting.' }
  });

  put('sakura', {
    invite: {
      ask: ["rehearsal finished. i'm at game panic commentating a stranger. come help", "free? there's a boy losing at the rhythm game and i need a co-host", "out of class. bored. game panic. now", "are you free. i'm narrating the arcade and it needs a second voice"],
      ok: ["ok. you're on color commentary", "good. i'll introduce you"],
      no: ["ok. the stranger loses without you", "fine. i'll narrate alone. tragic"]
    },
    dayInvite: {
      ask: ["tonight. game panic. i'll commentate you. you'll love it", "free tonight? new rhythm machine. i need a witness", "tonight? i want to play you at something you're bad at"],
      ok: ["good", "ok. warming up the voice"],
      no: ["ok", "ok. next time"],
      sad: ["three. in the commentary booth we call that a slump", "still at game panic. still narrating. still saving you the mic"]
    },
    summerHome: { area: 'mall', spot: 'Game Panic', slot: 'evening', days: [0, 2, 4, 6],
                  hint: 'Summer break: Sunday, Tuesday, Thursday and Saturday evenings at Game Panic, commentating.' },
    winterHome: { area: 'mall', spot: 'Game Panic', slot: 'evening', days: [0, 2, 4, 6],
                  hint: 'Winter break: four evenings a week at Game Panic, scarf on, commentating everybody.' }
  });

  put('kazuha', {
    invite: {
      ask: ["are you free? i'm stretching at the shrine. the stones are warm", "rehearsal's over and my feet are gone. come sit with what's left of me", "the flat stones. now. it's quiet", "out of class. i want to be somewhere slow. with you"],
      ok: ["good. bring nothing", "ok. i'll save you a warm stone"],
      no: ["ok. next time", "ok. get home safe"]
    },
    dayInvite: {
      ask: ["later, the flat stones? i'll show you a stretch", "free later? the shrine. i want to sit and not talk", "later? the stones are warm by four"],
      ok: ["good", "ok. barefoot is fine"],
      no: ["ok", "ok. another day"],
      sad: ["three. it's ok. i'm still on the stones", "the warm stone's still yours. no pressure"]
    },
    summerHome: { area: 'shrine', spot: 'Flat Stones', slot: 'after', days: [0, 2, 4, 6],
                  hint: 'Summer break: Sunday, Tuesday, Thursday and Saturday afternoons, stretching on the flat stones at Naganaki, in the shade.' },
    winterHome: { area: 'shrine', spot: 'Flat Stones', slot: 'after', days: [0, 2, 4, 6],
                  hint: 'Winter break: four afternoons a week on the flat stones at Naganaki, in leg warmers, in the sun.' }
  });

  put('eunchae', {
    invite: {
      ask: ["sol!!! r u free. i'm at the concourse taking pictures of pigeons", "out of class!!! come be in a picture", "r u free?? i found the best light in the whole station", "rehearsal's done and i'm buzzing. come walk with me"],
      ok: ["YAY", "ok!!! i'm by the big clock"],
      no: ["aw ok!!", "ok!! next time. get home safe!!"]
    },
    dayInvite: {
      ask: ["later?? the concourse. i have a new lens", "free later?? i want to take ur picture. not posed. ok a little posed", "later?? i found a pigeon with one white foot and i need u to see him"],
      ok: ["YAY", "ok!!! see u"],
      no: ["aw ok!!", "ok!!"],
      sad: ["that's three!! i'm not sad!! i'm a little sad", "still at the concourse. still taking pictures. one of them could be u"]
    },
    summerHome: { area: 'portisland', spot: 'Central Concourse', slot: 'after', days: [0, 1, 3, 5, 6],
                  hint: 'Summer break: most afternoons on the Port Island concourse, in the air conditioning, taking pictures of everything.' },
    winterHome: { area: 'portisland', spot: 'Central Concourse', slot: 'after', days: [0, 1, 3, 5, 6],
                  hint: 'Winter break: most afternoons on the concourse, by the big clock, in mittens, taking pictures.' },
    holidays: {
      '8/14': { rank: 1, title: 'one roll', place: 'Paulownia Mall · Photo Booth', time: 'Daytime', bg: 'paulownia-photo-booth', music: 'joy',
        ask: "sol!!! festival tonight!!! i bought one roll of real film for it and i want the first picture to be us. before. so we remember what we looked like before", yes: 'yes!! where', ok: "the photo booth at the mall first!! for practice!! then the roll!! 2pm!!", sorry: "can't today, im sorry!!", no: "aw ok!! the first picture will be a pigeon then",
        scene: [
          { n: "Eunchae had a camera older than she was round her neck, borrowed from somebody's uncle through somebody at the guesthouse, and a single roll of film in her palm like a sweet, and she was so excited she couldn't stand still in the queue for the photo booth." },
          { s: 'eunchae', f: 'happy', t: "Twenty-four pictures. Only twenty-four. You can't delete them. You have to choose. Every one. I've never had to choose before. Phones let you have everything." },
          { s: 'eunchae', f: 'neutral', t: "I want to choose. I want to see what I choose." },
          { n: "The photo booth was practice. Four pictures in a strip, both of them pulling faces and then, in the last one, caught not pulling one, mid-laugh, Eunchae's head on Solar's shoulder. Then out on the mall floor she loaded the roll with her tongue between her teeth and held the camera up, and pointed it, and stopped." },
          { choose: [
            { t: "(Take the camera. Make her first picture one of her.)", notes: 3, then: [
              { n: "She took the camera and turned it round and took Eunchae, just Eunchae, in the middle of the mall with her mouth open in protest and the light from the atrium coming down on her. Click. One of twenty-four, gone.", sfx: 'click' },
              { s: 'eunchae', f: 'flustered', t: "{^That was MINE.^} That was my first one. You used my first one on ME." },
              { s: 'eunchae', f: 'happy', t: "...Ok. Ok. That's the right one. I'd have chosen that." }
            ] },
            { t: "(Hold her arm out with her. Both of you in it.)", notes: 3, then: [
              { n: "They held the camera out at arm's length together, both their hands on it, the way you'd hold a phone, and couldn't see what they were taking, and took it anyway. Click. Eunchae wound the film on with a little crunch, and looked at the counter, which said one, and said *one* out loud, like a promise.", sfx: 'click' }
            ] }
          ] }
        ] }
    }
  });

  put('yunjin', {
    invite: {
      ask: ["harbor. two coffees. one's yours", "are you free. i'm on the seawall. it's nice. i hate that it's nice", "rehearsal's done. i'm out. come sit", "out of class. need to not be inside. harbor"],
      ok: ["good. sugar's in it", "ok. i'm on the wall"],
      no: ["ok. i'll drink both", "ok. get home"]
    },
    dayInvite: {
      ask: ["harbor later. i'll get the coffees", "later? the seawall. two cans", "free later? i want to sit with someone who doesn't need me to talk"],
      ok: ["good", "ok. two cans"],
      no: ["ok", "ok. another day"],
      sad: ["three. i drank all three of yours. it's fine", "still on the wall. still buying two"]
    },
    summerHome: { area: 'port', spot: 'Harbor', slot: 'after', days: [0, 1, 3, 5, 6],
                  hint: 'Summer break: most afternoons on the harbor seawall, two cans of vending-machine coffee going warm in the sun.' },
    winterHome: { area: 'port', spot: 'Harbor', slot: 'after', days: [0, 1, 3, 5, 6],
                  hint: 'Winter break: most afternoons on the harbor seawall, two hot cans of coffee, one in each pocket.' },
    holidays: {
      '7/19': { rank: 3, title: 'marine day', place: 'Port Island · Harbor', time: 'Daytime', bg: 'eqx-harbor-high-tide-summer', music: 'tender',
        ask: "it's marine day. a day off for the sea. i'm going to sit with it. two cans. come", yes: 'coming. sugar in mine', ok: "already in. the wall by the third bollard", sorry: "cant today. sorry", no: "ok. i'll tell the sea you said hi",
        scene: [
          { n: "The harbor was high tide and flat and bright, and there were flags out on the boats for the holiday, strings of little triangles snapping in the wind, and Yunjin was sitting on the seawall by the third bollard with her legs hanging over the water and two cans of coffee beside her, one already open." },
          { s: 'yunjin', f: 'neutral', t: "Marine Day. A whole day off just to be grateful to the sea. I like that. In Incheon nobody's grateful to the sea. They're scared of it, or they're fishing it." },
          { s: 'yunjin', f: 'neutral', t: "I used to sit like this at home. On the wall.{|} Before. Somebody was always yelling at me to get off it." },
          { n: "She didn't say anything else. She handed Solar the closed can. They sat with their legs over the water and drank, and a ferry went out, and its wake came in and slapped the wall under their feet, and Yunjin didn't flinch, and Solar noticed her not flinching, and noticed how hard it was.", sfx: 'can' },
          { choose: [
            { t: "(Thank the sea. Out loud. For both of you.)", notes: 3, then: [
              { n: "She stood up on the wall, which somebody in Incheon would have yelled about, and said it out loud to the water, *thank you*, feeling stupid, and Yunjin looked up at her with the can halfway to her mouth, and laughed, short, and then got up too, and said it as well, louder, and then something in Korean after it, quieter, that Solar didn't ask about." }
            ] },
            { t: "(Sit closer. Get off the wall when she does.)", notes: 2, then: [
              { n: "She shifted over until their shoulders touched. They sat until the cans were empty and the tide had started to go. When Yunjin swung her legs back over and got down, Solar got down too, without being asked, and Yunjin looked at her and said *you heard her too*, and Solar said she had." }
            ] }
          ] }
        ] }
    }
  });

  /* ── The parents (they arrive 8/25; no holidays here: the mothers' winter is the story's) ── */

  put('parents-runners', {
    invite: {
      ask: ["sweetheart!! are you free? your father and i are walking. come walk with us ♡", "hi sweetheart. we're by the fountain. your father bought too many taiyaki", "are you done with school? come say hi. just for a minute ♡", "sweetheart your father wants to show you something. it's a bench. he likes the bench"],
      ok: ["♡♡♡ we're by the fountain", "yay!! your father is pretending he isn't happy"],
      no: ["that's ok sweetheart!! get home safe ♡", "ok!! wear a coat"]
    },
    dayInvite: {
      ask: ["sweetheart are you free tonight? we're walking after supper ♡", "tonight? the fountain. your father has news. it's about the bicycle", "come walk with us tonight? just a little walk ♡"],
      ok: ["♡♡♡", "yay!! see you tonight sweetheart"],
      no: ["ok sweetheart!! next time ♡", "that's ok!! get some rest"],
      sad: ["we missed you on our walk sweetheart ♡ that's all. no pressure!!", "your father keeps looking at the bench. i told him you're busy. he says he knows ♡"]
    }
  });

  put('parents-strangers', {
    invite: {
      ask: ["Sol-ah. Are you free.", "Sol-ah. Did you eat. Come.", "We are on the Strip. Your father wants something from the konbini and won't say what. Come.", "Come. I have a pin for your hair."],
      ok: ["Good.", "We are by the bathhouse."],
      no: ["Eat something.", "Go home. Lock the door."]
    },
    dayInvite: {
      ask: ["Tonight. The Strip. Come.", "Sol-ah. Tonight. Your father is buying something. He needs a witness.", "Come tonight. I made too much."],
      ok: ["Good.", "Wear a coat."],
      no: ["Eat.", "Fine."],
      sad: ["Three times. I am not counting. Your father is counting.", "We are on the Strip on Tuesdays and Fridays. You know."]
    }
  });

  put('parents-hoax', {
    invite: {
      ask: ["Are you free? We're at the shrine. Your father is reading nothing again.", "Your father wants to know if you're free. I want to know too.", "Come to the shrine. There's a sign I can't read and your father is guessing.", "Are you done with school? Eat first. Then come."],
      ok: ["Good. We're by the gate.", "Your father says good. He said it twice."],
      no: ["Fine. Eat dinner.", "Alright. Text when you're home."]
    },
    dayInvite: {
      ask: ["Tonight, the shrine? Your father has a question about a fox.", "Come tonight. We'll walk. Bring the umbrella. You always forget one.", "Free tonight? Your father learned another station. He wants to tell you."],
      ok: ["Good.", "Bring the umbrella."],
      no: ["Fine.", "Alright. Eat dinner."],
      sad: ["That's three. I'm not saying anything. Your father is saying something.", "We're at the shrine Wednesdays and Saturdays. He still waits."]
    }
  });

  /* Dec 13 2026 (Kat's answers) (invites at impossible times: the mothers are gone 9/23-11/22, so the parents' invite and
     dayInvite texts come in the fathers' voices then, the way MOM() gives the hangouts the fathers' lines. Data only: each
     text list is a Proxy that reads the save's story events when the engine picks a line (core.js keeps the list object as
     is), so Solstice and core.js are untouched.) */
  const momsGone = () => { const ev = (window.FemcGame && window.FemcGame.S && window.FemcGame.S.events) || []; return ev.includes('eqx-equinox') && !ev.includes('eqx-1122'); };
  const byMom = (here, gone) => new Proxy(here, { get: (t, k) => Reflect.get(momsGone() ? gone : t, k) });
  const FATHERS = {
    'parents-runners': {
      invite: {
        ask: ["Solar. Are you free. I'm at the fountain. I'd like the company.", "I'm walking your mother's route. Come if you can.", "Are you done with school? I bought taiyaki. Too many. I don't know how she always got the number right."],
        ok: ["Good. The fountain.", "Thank you. I'll wait."],
        no: ["Of course. Get home safe.", "Wear a coat. She'd say so."]
      },
      dayInvite: {
        ask: ["Are you free tonight? I'm keeping the walk going after supper.", "Tonight, the fountain. I'd rather not walk it alone."],
        ok: ["Good.", "Thank you."],
        no: ["Next time.", "That's fine. Rest."],
        sad: ["I walked it anyway. I kept her pace. I'm told it's too fast.", "I'll be at the bench. No pressure. That's what she'd write, so I'm writing it."]
      }
    },
    'parents-strangers': {
      invite: {
        ask: ["Sol-ah. Free.", "Did you eat. Come.", "The Strip. Come."],
        ok: ["Good.", "By the bathhouse."],
        no: ["Eat something.", "Go home. Lock the door."]
      },
      dayInvite: {
        ask: ["Tonight. The Strip.", "Come tonight. I bought too much. I don't know how much she used to buy."],
        ok: ["Good.", "Wear a coat."],
        no: ["Eat.", "Fine."],
        sad: ["I am not counting.", "Tuesdays and Fridays. Still."]
      }
    },
    'parents-hoax': {
      invite: {
        ask: ["Solar-ya! Free? I'm at the shrine. I can't read a single sign without your mother. Come and guess with me.", "Are you done with school? Come to the shrine. I brought the umbrella. I remembered it myself.", "Free? I learned another station. Come and let me tell you about it."],
        ok: ["Good! I'm by the gate.", "Wonderful. I'll save you the bench."],
        no: ["Okay! Eat dinner. Your mother would say eat dinner, so I'm saying it.", "Alright. Text when you're home."]
      },
      dayInvite: {
        ask: ["Tonight, the shrine? I have a question about a fox and nobody here will answer it.", "Come tonight? We'll walk. I'll bring the umbrella."],
        ok: ["Good!", "I'll bring the umbrella."],
        no: ["Okay!", "Alright. Eat dinner."],
        sad: ["That's three. Your mother would say something. I'm saying it for her.", "Wednesdays and Saturdays. I still wait. She'd laugh at me."]
      }
    }
  };
  Object.entries(FATHERS).forEach(([id, g]) => Object.entries(g).forEach(([k, lists]) => Object.entries(lists).forEach(([f, gone]) => {
    const x = X[id] && X[id][k]; if (x && Array.isArray(x[f])) x[f] = byMom(x[f], gone);
  })));

  /* ── Iwatodai ── */

  put('mrsoka', {
    invite: {
      ask: ["Good afternoon, child. This is Oka. The kettle is on.", "Child, are you free? I've made too much again.", "I'm at the gate, child. Just in case.", "Are you nearby? The house would like the company."],
      ok: ["There. That wasn't so hard, was it.", "Come in out of the cold, child."],
      no: ["Another time, child. There's always another time.", "Of course. I'll keep it warm."]
    },
    dayInvite: {
      ask: ["Child, will you come by later? I've aired the front room.", "Come for tea later, child. You look thin.", "Later, child. The kettle will be on. It's always on."],
      ok: ["Such good manners.", "I'll set a place."],
      no: ["Another time.", "Of course, child."],
      sad: ["Three times, child. I've kept a place each time. Isn't that silly of me.", "The place is still set. I don't mind. A house is patient."]
    }
  });
})();

/* Solar's own replies to the people she'd answer differently (Nov 27 2026; core.js SOLAR_REPLY is everyone else's pool).
   invite.yes / invite.sorry, dayInvite.yes / dayInvite.sorry ({when} = tonight / after school / later). */
(function () {
  const X = window.FEMC_GAME_LINK_EXTRAS || {};
  const own = {
    haechan: { yes: ['coming. don’t be weird about it', 'omw. save me a spot', 'ok. but you’re buying', 'already putting my shoes on'],
      sorry: ['can’t. don’t sulk', 'not right now. later?? i mean it', 'i can’t, i’m sorry. text me something stupid'],
      dayYes: ['{when}. it’s a date. (it’s not a date.)', 'yes. {when}. don’t be late for once', '{when}. obviously'], daySorry: ['i can’t today. i’m sorry. tomorrow?', 'not today. don’t make that face'] },
    jungwon: { yes: ['coming. you can stop counting', 'on my way. two minutes', 'yes. stay there'], sorry: ['i can’t right now. i’m sorry, won', 'not now. later, i promise'],
      dayYes: ['{when}. i’ll find you', 'yes. {when}. bring the good pen'], daySorry: ['i can’t today. i’m sorry. another day?'] },
    akihiko: { yes: ['coming. no laps.', 'on my way. you’re timing it, aren’t you', 'yes. don’t start without me'], sorry: ['can’t right now. go easy without me', 'not now. tomorrow? i mean it'],
      dayYes: ['{when}. you’re buying', 'yes. {when}. and you’re eating something'], daySorry: ['i can’t today. don’t overdo it'] },
    jihoon: { yes: ['coming. don’t touch my high score', 'omw. order for me', 'ok ok. where'], sorry: ['can’t. next time i win', 'not right now. later?'],
      dayYes: ['{when}. you’re on', 'yes. {when}. loser pays'], daySorry: ['i can’t today. don’t replace me'] },
    minji: { yes: ['coming. is the light good?', 'on my way. don’t film me running', 'yes. where are you standing'], sorry: ['can’t right now. keep the shot for me?', 'not now. later, ok?'],
      dayYes: ['{when}. bring the camera', 'yes. {when}. i’ll hold the reflector'], daySorry: ['i can’t today. i’m sorry. tomorrow?'] },
    shinjiro: { yes: ['coming. leave the pot on', 'omw. don’t say anything', 'yeah. i’m hungry anyway'], sorry: ['can’t right now. save me some', 'not now. later'],
      dayYes: ['{when}. i’ll do the dishes', 'yes. {when}'], daySorry: ['i can’t today. eat something anyway'] }
  };
  Object.entries(own).forEach(([id, o]) => {
    const x = (X[id] ||= {});
    if (x.invite) Object.assign(x.invite, { yes: o.yes, sorry: o.sorry });
    if (x.dayInvite) Object.assign(x.dayInvite, { yes: o.dayYes, sorry: o.daySorry });
  });
})();

/* ── Time together between ranks (Nov 27 2026 sweep, life sim) ──
   Every Equinox link but Haechan (haechan-presence.js gives him his own) had no `hangouts`, so whenever a rank scene left the
   meter short, time with them played the engine's one generic line ("They talked about nothing in particular"). These are
   their own: two each, at their map spot, in their home slot. They're written to hold on any date the link can be met, so
   nothing seasonal unless an { ifAfter } / { ifBefore } guards it; nobody who can die is named in somebody else's hangout;
   the parents' lines for the mothers sit behind MOM() (shown before the equinox, and again once they're back on 11/22).
   Merged through FEMC_GAME_LINK_EXTRAS (core.js indexLinks concatenates arrays onto the link's own).
   Also here: afterMax for Haechan, Akihiko and Jungwon (they had none, so between rank 10 and the next rank's February date,
   and after rank 15, core.js linkStatus hid them as 'max': the main romance vanished from the map for up to two weeks in late
   January). Flags: none set; reads eqx-equinox / eqx-1122 (events) only.
   [INVENTED — confirm]: everything in these scenes that isn't already in the link files (Junpei's couch rules, Aigis's
   tomato log, the Hagakure cook's spare stool, Jaehyun's step counts, Danielle's coffee tab card, Chaewon's spare counter,
   Mrs. Oka's button tin, etc.). */
(() => {
  const X = (window.FEMC_GAME_LINK_EXTRAS ||= {});
  const add = (id, key, list) => { const x = (X[id] ||= {}); x[key] = [...(x[key] || []), ...list]; };
  const N = n => ({ n });
  const T = (s, f, t) => (f ? { s, f, t } : { s, t });
  const C = (...opts) => ({ choose: opts });
  const O = (t, notes, then) => ({ t, notes, then: then || [] });
  // The mothers are taken on 9/23 (eqx-equinox) and come back on 11/22 (eqx-1122): their lines only while they're here.
  const MOM = (lines, gone) => ({ ifEvent: 'eqx-equinox', then: [{ ifEvent: 'eqx-1122', then: lines, else: gone || [] }], else: lines });

  /* ── S.E.E.S. ── */
  add('akihiko', 'hangouts', [
    [ { n: "Akihiko was stretching against the rail at the end of the pier with his stopwatch hanging off his wrist by its cord, and it was beeping, every few seconds, a thin electronic complaint nobody had asked for, and he was ignoring it with the whole of his face.", sfx: 'beep' },
      T('akihiko', 'neutral', "It does that. It's been doing that since Thursday. I've pressed every button. I think it's beeping at me personally."),
      N("The bay behind him was flat and gray and very wide, and the gulls stood on the bollards facing the wind, and Solar caught herself counting the boards between her shoes and the edge, the way everybody in the dorm counted things now."),
      C(O("(Take the watch and fix it.)", 3, [
          N("It took her about four seconds. There was a little button on the side he had clearly never noticed, and when she pressed it the beeping stopped and the pier went very quiet, only the water slapping the posts underneath."),
          T('akihiko', 'surprised', "{_...What did you do._}"),
          T('akihiko', 'happy', "Don't tell me. I don't want to know. Time me. One length. You're the watch now."),
          { ifRoute: 'romance', then: [N("When he came back he didn't take the watch. He took her wrist, the one with the watch on it, and turned it over to read the time, and then forgot to let go.")] }
        ]),
        O("Maybe it's telling you to stop.", 2, [
          T('akihiko', 'neutral', "Everything's telling me to stop. The doctor. Mitsuru. My knees, a little. It's a very popular opinion this year."),
          T('akihiko', 'happy', "I'll stop when it's right. One more. Count me in.")
        ])) ],
    [ N("He wasn't running. He was sitting on the end of the pier with his legs over the edge and two bottles of water beside him, one already open, one for her, as though he'd been sure enough that she'd come that he'd bought it before he knew."),
      T('akihiko', 'neutral', "Sit. I'm doing nothing. I'm told it's good for me. I'm very bad at it, so I need a witness."),
      N("They sat. The sun went down behind the city and turned the windows on the far shore into a row of little fires, and for a while nobody said anything, and it was, she noticed, the longest he'd stayed still in front of her all year."),
      C(O("(Do nothing with him. Properly.)", 3, [
          { n: "She lay back on the warm boards. After a minute he did too, stiffly, like a man lowering himself into cold water, and they looked at the sky until it went from gold to the dark blue that came before the stars, and his breathing slowed, and slowed, and evened out.", sfx: 'soft' },
          T('akihiko', 'neutral', "...Huh. {.That's what that's like..}")
        ]),
        O("You're tapping your foot.", 2, [
          T('akihiko', 'surprised', "I'm not."),
          N("He was. He looked down at it as if it belonged to somebody else, and stopped it with his hand, and laughed, short, at himself."),
          T('akihiko', 'happy', "Okay. Ten more minutes. Then I'm running home and you're not stopping me.")
        ])) ]
  ]);

  add('shinjiro', 'hangouts', [
    [ { ifBefore: '5/29', then: [
        N("The ward smelled of disinfectant and somebody's oranges, and Shinjiro was sitting up in the bed by the window with a tray across his knees and a plastic spoon in his right hand, eating rice one grain at a time, on purpose, because the therapist had said it was good for his grip and he'd decided to hate her about it slowly."),
        T('shinjiro', 'neutral', "Don't watch. It's not a show."),
        T('shinjiro', 'neutral', "...Fine. Watch. Tell me if it's getting faster. Nobody else in here tells me anything.")
      ], else: [
        { n: "The kitchen was hot and the window was fogged and something was going in the big pot that made the whole first floor smell like garlic and patience, and Shinjiro was at the stove with his sleeves pushed up, stirring with his right hand, and not with his left, which she noticed, and didn't say.", sfx: 'pot' },
        T('shinjiro', 'neutral', "You're here. Good. Cut the scallions. Thin. Thinner than that. Okay, that."),
        T('shinjiro', 'neutral', "Nobody in this house eats when they should. I'm not saying I'm fixing it. I'm saying there's a pot.")
      ] },
      C(O("(Stay and keep him company. Don't help unless he asks.)", 3, [
          N("She sat in the chair by the door with her knees up and didn't help, and after a while he stopped glancing at her to check whether she was about to, and talked instead, a little, about nothing, in that low voice that sounded like it was always coming from the next room."),
          T('shinjiro', 'neutral', "...{.You're all right to have around..} Don't let it go to your head."),
          { ifRoute: 'romance', then: [N("When she got up to go he caught the end of her sleeve between two fingers, very briefly, the way you'd check a thread was still attached, and let it go.")] }
        ]),
        O("You're doing better.", 2, [
          T('shinjiro', 'neutral', "Tch. Says who."),
          T('solar', null, "Says the spoon."),
          N("He looked at it. Then at her. The corner of his mouth went somewhere it didn't usually go."),
          T('shinjiro', 'neutral', "...Spoon talks too much.")
        ])) ],
    [ { ifBefore: '5/29', then: [ // Dec 13 2026 (Kat's answers) (hangout 2 on the ward before his 5/29 discharge, like hangout 1)
        N("He was in the chair by the ward window with his coat round his shoulders, even in the warm, even in here, and his eyes shut, and she thought he was asleep until he said her name without opening them."),
        T('shinjiro', 'neutral', "I can hear you thinking. Sit down or go."),
        { n: "She sat on the end of the bed. Down the ward somebody's television was arguing with itself and a trolley went past with one wheel squeaking, and the ward sounded the way a ward sounds at that hour, everybody pretending they weren't listening to everybody else.", sfx: 'creak' },
        C(O("(Sit with him and say nothing at all.)", 3, [
            N("They said nothing for a long time. It was, she thought, his favorite kind of conversation, and he was good at it, better than anyone, and when he finally opened his eyes he looked at her the way he'd look at a pot that had come out right."),
            T('shinjiro', 'neutral', "...Yeah.{|} That.")
          ]),
          O("Can't sleep?", 2, [
            T('shinjiro', 'neutral', "Nobody sleeps in here. Something's always beeping. The guy by the door beeps when he breathes."),
            T('shinjiro', 'neutral', "Go eat something. Aki says there's a plate in the dorm fridge with your name on it. He wrote it. Badly. I can tell from here.")
          ]))
      ], else: [
    N("He was in the chair by the door with his coat on and his collar up, even indoors, even in the warm, and his eyes shut, and she thought he was asleep until he said her name without opening them."),
      T('shinjiro', 'neutral', "I can hear you thinking. Sit down or go."),
      { n: "She sat. Somewhere upstairs somebody was arguing with the television and Koromaru's claws went past on the landing, tick tick tick, and the house sounded the way a house was supposed to sound, which in this town was its own small miracle.", sfx: 'tap' },
      C(O("(Sit with him and say nothing at all.)", 3, [
          N("They said nothing for a long time. It was, she thought, his favorite kind of conversation, and he was good at it, better than anyone, and when he finally opened his eyes he looked at her the way he'd look at a pot that had come out right."),
          T('shinjiro', 'neutral', "...Yeah.{|} That.")
        ]),
        O("Can't sleep?", 2, [
          T('shinjiro', 'neutral', "I sleep fine. It's the waking up. This place is louder than the hospital. Better, but louder."),
          T('shinjiro', 'neutral', "Go eat something. There's a plate in the fridge with your name on it. Literally. Aki wrote it. Badly.")
        ])) ] } ]
  ]);

  add('mitsuru', 'hangouts', [
    [ { n: "Mitsuru had a folder open on the café table and a pen uncapped and a cup of coffee going cold at exactly the rate she'd planned for, and she closed the folder when Solar sat down, not quickly, the way you close a door on a room you'd rather not have a guest see untidy.", sfx: 'book-close' },
      T('mitsuru', 'neutral', "Group business. Very dull. Tell me something that isn't."),
      N("Down on the concourse the evening crowd went past under the terrace, commuters and students and a man with a cello case, and Mitsuru watched them all the way to the gates, every one, as if she were keeping a register in her head that no one had asked her to keep."),
      C(O("(Tell her something small and stupid that happened today.)", 3, [
          N("She told her about the vending machine at school that gave out two cans if you kicked it in the right place, and the whole dorm's theory about it, and Mitsuru listened with total gravity, and asked which place, and wrote it down in the margin of a Kirijo report in very small handwriting."),
          T('mitsuru', 'happy', "For the maintenance budget. Obviously.")
        ]),
        O("You don't have to close it for me.", 2, [
          T('mitsuru', 'serious', "I know. I close it for me. One hour a week I'd like to be {_somebody who isn't reading that_}."),
          T('mitsuru', 'neutral', "Drink your coffee. I ordered it before you arrived. I'm told that's presumptuous. It's also correct.")
        ])) ],
    [ N("She was looking at her watch. Not checking the time: looking at it, the face of it, the second hand going round, with a small line between her eyebrows that Solar had learned meant Mitsuru was having a feeling and filing it."),
      T('mitsuru', 'neutral', "It loses four seconds a day. I had it serviced. It still loses four seconds a day. The man says there's nothing wrong with it."),
      T('mitsuru', 'neutral', "I don't like things I can't account for. You'll have noticed."),
      C(O("(Set yours four seconds slow, to match.)", 3, [
          { n: "She did it right there at the table, fiddling with the crown of her own cheap watch, and held it up beside Mitsuru's, and they ticked together, exactly, wrong together, and Mitsuru looked at the two of them for a long moment without saying anything at all.", sfx: 'tick' },
          T('mitsuru', 'happy', "...That's not a solution. That's sabotage."),
          T('mitsuru', 'happy', "Leave it.")
        ]),
        O("Some things just run a little behind.", 2, [
          T('mitsuru', 'serious', "Not this year. This year I'd like everything {_exactly on time_}."),
          N("She said it lightly, and drank her coffee, and the line between her eyebrows didn't go anywhere.")
        ])) ]
  ]);

  add('yukari', 'hangouts', [
    [ { ifAfter: '12/24', then: [{ ifBefore: '1/8', then: [N("The range was locked for the break, but Yukari had the captain's key on a ribbon round her wrist, and she finished her coffee at Chagall and walked Solar up the hill to the empty school, six of them in a knot the way the rule said, with her bow case over her shoulder, and let the two of them in, and switched the lights on.")] }] }, // Dec 13 2026 (Kat's answers) (winter break: she's at Chagall Café, the hangout is at the range)
      { n: "The range smelled of cut grass and wax and the dry wood of the bows on the rack, and Yukari was shooting alone, the last of her club gone home, every arrow going into the target with a sound like somebody closing a book, and she didn't turn round when Solar came in, she just said, \"Sit,\" and drew again.", sfx: 'thud' },
      T('yukari', 'neutral', "Three more. Then I'm done. Then you can tell me whatever face that is."),
      C(O("(Sit on the step and watch her shoot.)", 3, [
          N("She watched. Yukari was good, she'd always been good, but this year there was something else in it, a stillness at full draw that went on a fraction too long, as though she were waiting for something to step in front of the target, and then the arrow went, clean, dead center."),
          T('yukari', 'happy', "...Okay.{|} That one was for you. Don't let it go to your head.")
        ]),
        O("Can I try?", 2, [
          T('yukari', 'surprised', "You? Last time you tried you hit the netting. The netting's still got a dent in it."),
          { n: "She handed over the bow anyway and stood behind her and fixed her elbow, and her feet, and her shoulders, and her elbow again, and the arrow went into the netting, and Yukari laughed so hard she had to sit down.", sfx: 'soft' },
          T('yukari', 'happy', "There it is. Welcome back. It missed you.")
        ])) ],
    [ { ifAfter: '12/24', then: [{ ifBefore: '1/8', then: [N("The range was locked for the break, but Yukari had the captain's key on a ribbon round her wrist, and she finished her coffee at Chagall and walked Solar up the hill to the empty school, six of them in a knot the way the rule said, with her bow case over her shoulder, and let the two of them in, and switched the lights on.")] }] }, // Dec 13 2026 (Kat's answers) (winter break: she's at Chagall Café, the hangout is at the range)
      { n: "Yukari was sitting on the edge of the range's veranda with her phone in her hand and her thumb hovering, and she put it face down on the boards the moment she saw Solar, too fast, and then looked annoyed at herself for doing it too fast.", sfx: 'set-down' },
      T('yukari', 'neutral', "It's nothing. It's my mom. She texted. I'm deciding whether to be a person about it."),
      T('yukari', 'neutral', "She's fine. She's always fine. That's the thing about her. She's fine in a way that makes you want to throw your phone in a lake."),
      C(O("(Sit beside her. Let her decide.)", 3, [
          N("She sat. Yukari turned the phone over, and read the text again, and typed something, and deleted it, and typed something shorter, and sent it before she could stop herself, and then put her head on Solar's shoulder for exactly one second, hard, like a headbutt, and sat up."),
          T('yukari', 'neutral', "...{.I said thanks..} That's all. That's a lot, for me.")
        ]),
        O("You don't have to answer tonight.", 2, [
          T('yukari', 'sad', "I know. That's the problem. I never have to. And then a year goes by."),
          T('yukari', 'neutral', "Okay. Tomorrow. Remind me. Don't actually remind me.")
        ])) ]
  ]);

  add('aigis', 'hangouts', [
    [ N("Aigis was crouched by Fuuka's planters at the edge of the roof with a notebook open on her knee, looking at the plants with the same unblinking attention she gave the street at night, and writing something down after every leaf."),
      T('aigis', 'neutral', "Solar-san. I am logging the planters. Fuuka-san did not ask me to. I decided it was a thing that should be watched."),
      T('aigis', 'neutral', "Nothing on this roof has changed in four days. That is good. I like a thing that does what it did yesterday."),
      C(O("(Crouch down and help her log them.)", 3, [
          N("They logged them together. Aigis read out heights to the millimeter and Solar wrote them in, and when she got bored she started adding little notes, *looks happy*, *needs a friend*, and Aigis read them over her shoulder and said nothing, and then, on the next line, in her own perfect upright hand, wrote *is being watched over*."),
          T('aigis', 'neutral', "That is also data.")
        ]),
        O("What happens if one changes?", 2, [
          T('aigis', 'serious', "Then I will write that down too. And I will tell you. That is our arrangement."),
          { n: "She closed the notebook. The wind came across the roof and the laundry lines swung, and Aigis put her hand flat on the notebook's cover as though it might blow away, and kept it there.", sfx: 'book-close' }
        ])) ],
    [ N("She was standing at the rail with her hands folded in front of her, looking out over Iwatodai the way she always did, as if the town were a sentence she was reading very carefully for mistakes, and when Solar came to stand next to her she said, without looking round, \"Two hundred and six windows lit.\""),
      T('aigis', 'neutral', "I count them. Every evening. It is not a census. It is a habit. Hanni-san says everyone needs a habit that does not help anyone."),
      C(O("Count them with me.", 3, [
          N("They counted. Aigis was faster, obviously, but she slowed for Solar without being asked, and waited at each block for her to catch up, and when they got to the end Solar was eleven short and Aigis said that was within tolerance, and then, after a moment, that she was glad not to be counting alone."),
          T('aigis', 'neutral', "Two hundred and six. And one on the roof. That is me.{|} And one beside it.")
        ]),
        O("(Just stand there with her.)", 2, [
          N("She stood. The windows went on and off below them, one by one, like a slow switchboard, and Aigis didn't count them out loud anymore, but Solar could see her lips move, very slightly, every time one changed."),
          T('aigis', 'neutral', "Thank you. It is easier with company. I do not know why. I am logging that as well.")
        ])) ]
  ]);

  add('junpei', 'hangouts', [
    [ { n: "Junpei had the couch, all of it, his feet on one arm and his head on the other and a bag of consommé chips on his chest rising and falling with his breathing, and the baseball was on with the sound down, and he was narrating it himself, badly, in a commentator's voice that kept cracking.", sfx: 'bag' },
      T('junpei', 'happy', "And Iori steps up. The crowd goes wild. The crowd is one girl in the doorway. The crowd is judging him. Sit down, crowd, you're blocking the strike zone."),
      C(O("(Lift his feet, sit down, put them back on your lap.)", 3, [
          N("She lifted his feet and sat and put them back on her lap, and he let her, and went on commentating, and around the seventh inning he stopped doing the voice and just talked, about the game, about his dad's team, about how the bullpen was a disaster and how he'd loved this exact disaster since he was six."),
          T('junpei', 'neutral', "...This is nice. Don't make it a thing. It's a nice thing. It's not a thing.")
        ]),
        O("Who's winning?", 2, [
          T('junpei', 'surprised', "Winning? Sol. Sol. Nobody's winning. It's the Tigers. Nobody's been winning since 1985. That's not the point of baseball."),
          T('junpei', 'happy', "The point is you show up anyway. Every night. That's the whole sport. Here. Have a chip. Have two. I'm generous in defeat.")
        ])) ],
    [ { n: "The notebook was open on his knee, the spiral one, and he had a pen in his teeth and was drawing a grid, lines and lines of it, very straight for Junpei, with initials down the side, and he slapped it shut when she came in, and then opened it again, because it was her, and shrugged.", sfx: 'book-close' },
      T('junpei', 'neutral', "Who's in, who's out. Every night. It's dumb. It's just, if I write it down I sleep better. Don't tell Yuka-tan. She'll be nice about it. I can't handle nice."),
      C(O("(Sit next to him and check the grid for tonight.)", 3, [
          N("They went down it together, name by name, room by room, everybody in, everybody home, and he ticked each box with a little flourish, and at the bottom, in the last row, she saw her own initial and a tick that had already been made, darker than the others, gone over twice."),
          T('junpei', 'neutral', "...{.Did yours first..} Obviously. You're the one who goes missing. No offense.")
        ]),
        O("It's not dumb.", 2, [
          T('junpei', 'neutral', "It's a little dumb. It's dumb and it works. That's my whole brand, Sol. That's the Iori method."),
          { n: "He clicked the pen. Clicked it again. Looked at the grid for a long second and then at the front door, as though it might have something to say about it.", sfx: 'click' }
        ])) ]
  ]);

  add('ken-koromaru', 'hangouts', [
    [ { n: "Koromaru saw her first, the way he always did, and came across the playground at a dead run with the ball in his mouth and his whole back half going, and dropped it at her feet and sat, very correctly, and looked up at her with an expression of complete and unshakable faith.", sfx: 'run-grass' },
      { ifAfter: '8/28', then: [N("Nana saw her second. He got up off the foot of the bench, in two stages, and came across the playground at a walk, trailing the blue lead, and arrived, and sat down on her foot.")] }, // Dec 29 2026 (Kat): bring nana
      T('ken', 'neutral', "He's been waiting. He doesn't wait for me like that. I'm trying not to be hurt. I'm a little hurt."),
      C(O("(Throw the ball. As far as you can.)", 3, [
          N("She threw it. It went, by her standards, a very long way, over the swings and into the long grass by the shrine wall, and Koromaru went after it like he'd been fired out of something, and Ken watched him go with his hands in his pockets and smiled the smile he didn't do in front of adults."),
          T('ken', 'happy', "That was a good one. That was better than Akihiko-san. Don't tell him I said that.")
        ]),
        O("(Give the ball to Ken instead.)", 2, [
          N("She held it out to Ken. He looked at it, and then at her, and then took it and threw it, a tidy, sensible throw, and Koromaru went after it anyway as though it were the best throw ever made."),
          T('ken', 'neutral', "...Thank you. He likes it more when it's you. But I like throwing it. I didn't know that till now.")
        ])) ],
    [ N("Ken was on the bench doing homework with the textbook balanced on his knees and Koromaru lying across his feet like a warm rug, and he looked up with the particular relief of somebody who has been stuck on question seven for twenty minutes and is too proud to say so."),
      { ifAfter: '8/28', then: [N("Nana had the other end of the bench, all of it, and his chin on the pencil case.")] }, // Dec 29 2026 (Kat): bring nana
      T('ken', 'neutral', "Solar-san. Hypothetically. If a train leaves Iwatodai at four and another leaves Port Island at a quarter past. Hypothetically."),
      C(O("(Sit down and work it out with him.)", 3, [
          N("They worked it out. It took longer than it should have, because Solar got it wrong first and had to admit it, and Ken was very gracious about it in a way that made it worse, and Koromaru put his chin on the textbook halfway through and refused to move it."),
          T('ken', 'happy', "Four thirty-eight. We got it. You can tell Akihiko-san you helped. He says you're bad at math. I'll say you're medium.") // Dec 13 2026 (Kat's answers) (American spelling)
        ]),
        O("Have you asked anyone at the dorm?", 2, [
          T('ken', 'serious', "Everyone's busy. Everyone's always busy now. It's okay. I'm good at doing things myself."),
          N("He said it the way he said everything, very sensibly, and Koromaru lifted his head off Ken's feet and looked at Solar, and she could have sworn the dog looked worried."),
          T('ken', 'neutral', "...But if you're not busy. {.I wouldn't mind..}")
        ])) ],
    // Dec 29 2026 (Kat): bring nana (a third hangout: the trio's once Nana is here, a plain duo one before)
    [ { ifAfter: '8/28', then: [
        N("Ken was coming down the shrine path with the blue lead wound twice round his fist and Nana on the end of it, at Nana's speed, which was the speed of a parade, and Koromaru loose on the other side of him, stopping at every post until they'd caught up."),
        T('ken', 'neutral', "Solar-san. Good. Would you hold him? I need both hands to throw properly, and he won't be left. He doesn't pull. He just becomes very heavy."),
        C(O("(Take the blue lead.)", 3, [
            { n: "She took it. Nana looked up at her along the length of it, placidly, and then walked round behind her and lay down on her feet, both of them, and that was her for the afternoon. Ken threw. Koromaru fetched. And every time the ball came back he carried it past the big dog's nose first, slowly, in case today was the day.", sfx: 'soft' },
            T('ken', 'happy', "He shows it to him. Every single time. Nana's never wanted it once. Koromaru hasn't given up. I think that's the nicest thing I've ever seen anybody do.")
          ]),
          O("(Throw the ball for Nana.)", 2, [
            N("She threw it for Nana, underarm, gently, a few meters. Nana watched it land. Then he looked at her, with great kindness, the way you'd look at somebody who had dropped something. Koromaru went and got it, and brought it back to her, and gave her a look as well."),
            T('ken', 'neutral', "He doesn't fetch. Mr. Kim says he's never fetched. At home they throw things and then go and get them themselves, and Nana thinks that's the game.")
          ]))
      ], else: [
        N("Ken was on the swings, not swinging, reading a Featherman magazine out loud, and Koromaru was sitting in front of him with his head on one side, listening to every word as if there'd be a test."),
        T('ken', 'neutral', "Solar-san. I'm reading him the episode guide. He missed the first season. It isn't his fault. He was busy."),
        C(O("(Sit on the other swing and listen.)", 3, [
            N("She sat on the other swing and listened to a boy explain, with footnotes, why the red one had been right all along, and Koromaru looked at her once, sideways, to check she was following."),
            T('ken', 'happy', "...You stayed for all of episode six. Nobody stays for episode six. It's the one where they ran out of money.")
          ]),
          O("Who's his favorite?", 2, [
            T('ken', 'neutral', "He hasn't said. But he wags at the blue one. I've tested it with the pictures."),
            { n: "He held up two pages. Koromaru wagged at the blue one. Ken looked at Solar as though a point had been proved in court.", sfx: 'page' }
          ]))
      ] } ]
  ]);

  add('fuuka-chenle', 'hangouts', [
    [ { n: "The command room was dark except for the screens, and the two of them were sitting side by side in the glow, Fuuka with her headphones round her neck and Chenle with one ear in and one ear out, and they were eating the same bag of rice crackers without looking at it, reaching in at the same time and not colliding, which was, Solar thought, its own kind of radar.", sfx: 'bag' },
      T('chenle', 'neutral', "Don't talk. We're listening. Okay. You can talk. We're always listening, it's fine. Fuuka, say the thing."),
      T('fuuka', 'neutral', "...The house sounds nice tonight. Everybody's in their rooms. That's all. That's the thing."),
      C(O("(Sit on the floor between their chairs and listen too.)", 3, [
          N("She sat on the carpet with her back against the desk and shut her eyes and listened to the dorm the way they did, the pipes, a door, somebody laughing two floors down, the tick of the old radiator, and Chenle narrated it under his breath like a nature program, and Fuuka laughed, quietly, every time he got one wrong."),
          T('fuuka', 'happy', "That was Yukari-chan's door, not Akihiko-senpai's. Chenle. Honestly.")
        ]),
        O("What does it sound like when it's not nice?", 2, [
          { n: "They looked at each other. Neither of them answered for a second, and in that second the radiator ticked, and something on the street went past that might have been a car.", sfx: 'tick' },
          T('chenle', 'serious', "Quieter. {_It goes quieter._} That's how you know."),
          T('fuuka', 'neutral', "But not tonight. Tonight it's loud. Have a cracker.")
        ])) ],
    [ N("Chenle had his feet up on the desk and a dorm map spread across his knees, the one Fuuka kept in pencil, and he was adding to it, small careful arrows, and Fuuka was leaning over his shoulder correcting the arrows with an eraser almost as fast as he made them."),
      T('fuuka', 'neutral', "He keeps drawing the stairs on the wrong side. Every time."),
      T('chenle', 'neutral', "They're on the wrong side in my head. In my head this is a different building. A bigger one. With worse carpet."),
      C(O("(Take the pencil and draw the stairs where they are.)", 3, [
          { n: "She drew them where they were, and then, because it felt right, drew three little figures on the landing, one with headphones, one with an ear out, one in between, and Fuuka went pink and Chenle took a picture of the map with his phone before anybody could rub it out.", sfx: 'click' },
          T('chenle', 'happy', "That's the official version now. That's in the archive. Nobody touch it.")
        ]),
        O("Maybe it's both buildings.", 2, [
          T('chenle', 'neutral', "...Yeah. Maybe. That's worse, though. Then which stairs do I run down."),
          T('fuuka', 'serious', "Whichever ones I tell you. That's what I'm for.")
        ])) ]
  ]);

  add('rio-saori', 'hangouts', [
    [ { n: "Rio was serving at nothing, ball after ball into the empty far court, the hard flat sound of it going off the fence like a door slamming over and over, and Saori was on the bench under the eaves with her gray notebook open, writing something down after every serve without looking up.", sfx: 'hit' },
      T('rio', 'neutral', "She's counting my faults. She says she's not. She's counting my faults."),
      T('saori', 'neutral', "I'm counting the good ones. There are fewer. It's quicker."),
      C(O("(Pick up a racket and return one.)", 3, [
          N("She didn't return it. She got a racket on it, which was something, and it went straight up into the air and came down on the bench next to Saori, who didn't flinch, just turned the page and wrote something, and Rio laughed so hard she had to put her hands on her knees."),
          T('rio', 'happy', "Okay. Okay, that's going in the notebook. Write that down, Saori. Write *senpai has one serve and it's for birds*.")
        ]),
        O("(Sit with Saori and watch.)", 2, [
          N("She sat on the bench. Saori tilted the notebook very slightly toward her, an invitation, and Solar saw that it wasn't faults at all, it was dates and times and the weather, every day since April, in tiny neat columns, and at the bottom of each day the same word: *here*."),
          T('saori', 'neutral', "In case. You know. {.In case anybody forgets again..}")
        ])) ],
    [ N("They were sharing a can of something warm from the machine by the gym, passing it back and forth on the bench, and stopped talking the second Solar came round the corner, the way two people stop when they've been talking about you."),
      T('rio', 'neutral', "We weren't talking about you."),
      T('saori', 'neutral', "We were. A little. Good things. Mostly."),
      C(O("Mostly?", 3, [
          T('rio', 'neutral', "She said you look tired. I said you always look tired. She said not like this."),
          { n: "Saori held out the can without a word. Solar drank from it. It was corn soup, which she hadn't expected, and it was too sweet, and it was the warmest thing she'd had all day.", sfx: 'can' },
          T('saori', 'neutral', "We could walk you home. We were going that way anyway. We weren't. We are now.")
        ]),
        O("(Sit down between them and steal the can.)", 2, [
          N("She sat between them and took the can and drank most of it, and Rio objected loudly on principle and Saori didn't object at all, and for a while the three of them sat looking at the empty courts in the late light, three girls on a bench, which was the most ordinary thing in the world."),
          T('rio', 'happy', "You owe me a can. I'm writing it down. Saori, write it down.")
        ])) ]
  ]);

  /* ── The Syracuse crowd ── */
  add('minji', 'hangouts', [
    [ N("Minji was lying on her stomach on the grass at Seaside Park with the camera propped on her bag and her eye to the viewfinder, absolutely still, the way she went still when the light was doing something she didn't want to miss, and she lifted one hand off the grass without looking and patted the space beside her."),
      T('minji', 'neutral', "Don't talk. Don't move. Okay. Move a little. Get down here. Look."),
      N("Solar got down. Through the little screen the sea was the same sea, gray and gold, and a man was walking a very small dog along the wall, and the dog had stopped to look back at something, and the shot held on it, the dog looking back, the man not."),
      C(O("(Look at what the dog is looking at.)", 3, [
          N("She turned her head. {_There was nothing there._} Just the path, and the lamps not on yet, and the long grass moving. Minji didn't look up from the camera, but her hand found Solar's sleeve on the grass and held on to it, lightly, and didn't let go until the man and the dog were gone."),
          T('minji', 'neutral', "...Yeah. I know. I've got it on tape. I've got everything on tape. That's the point."),
          { ifRoute: 'romance', then: [N("She let go of the sleeve eventually. She took Solar's hand instead, as if that were simply the next thing, and kept filming one-handed.")] }
        ]),
        O("It's a good shot.", 2, [
          T('minji', 'happy', "It's a great shot. It's a great shot because you're not in it. Don't take that the wrong way."),
          T('minji', 'happy', "Okay, take it a little the wrong way. Now turn round. You're in the next one.")
        ])) ],
    [ N("She was sitting on the sea wall with the camera in her lap, not filming, scrolling back through what she'd shot that week on the little screen, frame by frame, with her thumb, and she turned it so Solar could see when she sat down: the dorm lounge, Hanni asleep, Hyein mid-sentence, a hand that was Solar's, holding a cup."),
      T('minji', 'neutral', "I go through it every night. In case something's in it that wasn't in the room. So far it's just you all being idiots. Which is good. That's the good result."),
      C(O("(Lean on her shoulder and watch the whole week.)", 3, [
          N("They watched the whole week, start to finish, on a screen the size of a playing card, and Minji did the voices for the silent parts, and at the end she stopped on a frame of Solar laughing at something off camera and didn't skip past it."),
          T('minji', 'neutral', "That one's mine. {.I'm keeping that one..}"),
          { ifRoute: 'romance', then: [N("She said it to the screen, not to Solar, which was how Solar knew she meant it.")] }
        ]),
        O("What if something is in it?", 2, [
          T('minji', 'serious', "Then I'll have it. Then it can't be a thing that didn't happen. Then I'll show it to you, and you'll tell me I'm not crazy."),
          T('minji', 'neutral', "You'd tell me. Right? Even if I was a little crazy.")
        ])) ]
  ]);

  add('hanni', 'hangouts', [
    [ { n: "Hanni had the window table at Chagall and two drinks already on it, one hers, one Solar's, the straws already in, and she was writing in a little planner with a pink pen, crossing things off very hard, the way you cross things off when the list has been getting longer than you like.", sfx: 'scratch' },
      T('hanni', 'neutral', "Sit. Drink. That one's yours. I know your order. I know everybody's order. It's a curse."),
      T('hanni', 'neutral', "I'm doing the week. Who's on what night. Who needs reminding. Who needs reminding twice. You're a twice. Sorry."),
      C(O("(Take the pink pen and cross off one thing for her.)", 3, [
          N("She took the pen and found the item at the bottom, *buy Hyein the shampoo she likes*, and crossed it off, and then wrote *Solar will do it* next to it, and Hanni stared at it and then at her and her shoulders came down about two centimeters, which on Hanni was a whole holiday."),
          T('hanni', 'happy', "...Okay. Okay. You're a once. You're promoted.")
        ]),
        O("Who reminds you?", 2, [
          T('hanni', 'surprised', "Me? Nobody. I don't need it. I'm the one who does the reminding. That's the system."),
          N("She stirred her drink with the straw. Went round once, twice."),
          T('hanni', 'neutral', "...You could. Sometimes. {.Just like, drink water, Hanni..} That sort of thing. I wouldn't hate it.")
        ])) ],
    [ N("For once Hanni wasn't working on anything. She was just sitting with her chin in her hand watching the mall go past the window, and when Solar sat down she didn't straighten up or start a sentence, she just slid the second drink across with one finger."),
      T('hanni', 'neutral', "I'm taking a break. I'm allowed one. I read it somewhere. Don't look at me like that, I'm allowed."),
      C(O("(Take a break with her. Don't say anything useful.)", 3, [
          N("They took a break. They rated the people going past on the escalator, out of ten, for no reason, and Hanni gave everybody a seven and then felt bad and gave them all eights, and a boy in a giant coat got a ten from both of them and never knew, and she laughed, really laughed, with her head back."),
          T('hanni', 'happy', "See? This is what breaks are for. I've been doing them wrong for years.")
        ]),
        O("Is Hyein okay?", 2, [
          T('hanni', 'neutral', "She's fine. She's at the windows. She's being rude to a mannequin. {_She's fine._}"),
          N("She said it twice, the second time to herself, and then took her phone out and checked it anyway, and put it away."),
          T('hanni', 'neutral', "Okay. My break's over. That was a very short break. Ask me something not about her.")
        ])) ]
  ]);

  add('hyein', 'hangouts', [
    [ N("Hyein was standing in front of a boutique window with her arms folded, glaring at a mannequin in a cream trench coat with the expression of a judge who has already decided on the sentence, and she started talking the moment Solar was close enough to hear, as if they'd been in the middle of something."),
      T('hyein', 'neutral', "Look at the belt. Look at it. Who did that. Who tied that belt and went home and slept at night."),
      C(O("(Agree with her, loudly, in front of the shop girl.)", 3, [
          { n: "She agreed, loudly. They took the belt apart together from the outside of the glass, the buckle, the length, the crime of the knot, until the girl inside the shop came to the window and looked at them, and then, very slowly, untied the belt and did it again, properly, and Hyein put both hands over her mouth.", sfx: 'buckle' },
          T('hyein', 'happy', "She heard us. {^She heard us!^} That's the best thing that's happened to me all week.")
        ]),
        O("It's fine. It's a belt.", 2, [
          T('hyein', 'surprised', "It's fine. It's *fine*. Solar. I'm going to pretend you didn't say that, for both our sakes."),
          T('hyein', 'happy', "Come on. Next window. I'm going to teach you. You're going to leave this mall a different person.")
        ])) ],
    [ N("She had a shopping bag at her feet and a sweater held up against herself in the reflection of a shop window, a big soft one the color of oatmeal, turning one way and then the other, and she didn't look happy, she looked like she was trying to see somebody through the glass who wasn't there yet."),
      T('hyein', 'neutral', "Is it me? Tell me if it's me. {.I can't tell anymore..} I've got too many closets in my head."),
      C(O("It's you. This one.", 3, [
          { n: "Hyein looked at her in the glass, not at herself, at Solar, for a long second, checking for the lie. There wasn't one. She lowered the sweater and folded it over her arm, very carefully, the way you'd carry something asleep.", sfx: 'cloth' },
          T('hyein', 'neutral', "...Okay. Okay. I'm buying it. If I hate it, it's your fault. If I love it, it was my idea.")
        ]),
        O("Which one would you pick at home?", 2, [
          T('hyein', 'sad', "At home I'd pick black. I always picked black. Black doesn't ask questions."),
          T('hyein', 'neutral', "...I'm getting the oatmeal. Don't say anything. If you say anything I'll get the black.")
        ])) ]
  ]);

  add('jaehyun', 'hangouts', [
    [ N("Jaehyun was at the top of the shrine steps, bent double with his hands on his knees and his breath going out of him in long steady clouds, and he held up a finger without lifting his head, *one minute*, the way he'd held it up at a hundred people in another life who wanted something from him before he was ready."),
      T('jaehyun', 'neutral', "Forty-one. That's forty-one times up. Don't tell me it's a lot. I know it's a lot. I'm going for fifty."),
      C(O("(Run the last nine with him.)", 3, [
          { n: "She ran them with him. By the fourth she hated him. By the seventh she hated the shrine, and the town, and the concept of stairs. On the ninth he slowed down, not much, just enough, so they came over the top together, and he dropped onto the top step beside her and laughed at the sky.", sfx: 'run-concrete' },
          T('jaehyun', 'happy', "Fifty. That's a loan, by the way. With interest. You owe me fifty more.")
        ]),
        O("What are you running from?", 2, [
          T('jaehyun', 'neutral', "Nothing. Everything. Pick one. It's a hundred and twelve steps either way."),
          N("He straightened up and looked down the steps at the town, the lamps coming on one by one along the road, and for a moment his face did the thing it never did in front of anyone, it stopped performing, and then it started again."),
          T('jaehyun', 'happy', "Come on. Walk down with me. Slowly. I've earned slowly.")
        ])) ],
    [ N("He wasn't running. He was sitting halfway down the steps with his knee up and an ice pack from the konbini held against it, and he made a face at Solar that said *don't*, before she'd said anything."),
      T('jaehyun', 'neutral', "It's fine. It's healing. I'm very good at healing. I just have to do it sitting still, which I'm bad at."),
      C(O("(Sit one step above him and hold the ice pack so he doesn't have to.)", 3, [
          N("She held it. He let her, after a second, and leaned his shoulder against her shin, and they sat on the cold stone while the crows argued in the cedars, and he talked about nothing, about a coach he'd had, about how in one life his knee hurt and in the other it didn't and he could never remember which one he was in until he stood up."),
          T('jaehyun', 'neutral', "...{.This one hurts..} Okay. Good to know. Thanks.")
        ]),
        O("You should get it looked at.", 2, [
          T('jaehyun', 'neutral', "I've had it looked at. In another country. By a very expensive man. He said rest."),
          T('jaehyun', 'happy', "I'm resting. Look at me. I'm a statue. Bring me offerings.")
        ])) ]
  ]);

  add('mark', 'hangouts', [
    [ N("Mark was at the seagull piano with his coat still on, playing something with his right hand only, the left one in his pocket, slow and simple, the kind of tune you'd play for a child, and two schoolgirls on their way to the gates had stopped to listen and were pretending not to."),
      T('mark', 'neutral', "Hey. Sol. Hey. Don't stop walking on my account. Okay, stop. Sit. There's room."),
      C(O("(Sit on the bench and play the bottom half.)", 3, [
          { n: "She sat on the end of the bench and found the bass under his tune with one finger, badly, then less badly, three notes going round, and he looked sideways at her and grinned the easy grin and slowed down so she could keep up, and the schoolgirls clapped, very quietly, and ran for their train.", sfx: 'pluck' },
          T('mark', 'happy', "See? Duet. We're a band now. We need a name. Don't say anything with *Lee* in it, there's way too many of us.")
        ]),
        O("Why only the right hand?", 2, [
          T('mark', 'neutral', "Oh. That? Nothing. That's just a thing I do. Left's lazy. Somebody told me that once. He was right."),
          N("He kept the hand in his pocket. He kept playing. The tune went round again and didn't quite come home, the way none of his tunes did."),
          T('mark', 'happy', "It's fine. It's a right-handed song. They exist. I'm pretty sure.")
        ])) ],
    [ N("He was sitting on the piano bench with the lid down, not playing, with a can of hot coffee in both hands and his breath steaming, and he looked up when she came across the concourse with the smile that had worked on a whole campus, and then, when she got close, a different one, smaller, that hadn't worked on anyone because he hadn't let anyone see it."),
      T('mark', 'neutral', "Just warming up. The keys are cold. You can't play on cold keys. That's a real thing, I didn't make that up."),
      C(O("(Sit beside him and share the coffee.)", 3, [
          { n: "He held out the can without a word and she drank from it and handed it back, and they did that, back and forth, until it was empty, watching the departure board flip over above the gates, cities going by in white letters, and he read them out under his breath like a list of people he owed calls to.", sfx: 'can' },
          T('mark', 'neutral', "...Okay. Keys are warm. You want a song? You get one song. Pick a good one.")
        ]),
        O("Is your coat still wet?", 2, [
          T('mark', 'neutral', "It's always a little wet. It's a coat thing. Don't worry about the coat."),
          T('mark', 'happy', "Worry about me instead. I'm very low maintenance. I just need, like, constant attention.")
        ])) ]
  ]);

  add('danielle', 'hangouts', [
    [ N("Danielle had the best seat on the overpass, the one at the rail above the ticket gates, and she had her elbows on the glass and her chin on her hands and her disposable camera on a string round her wrist, and she didn't look round, she just moved her bag off the next stretch of rail so Solar could lean there too."),
      T('danielle', 'neutral', "Red scarf. She's been back and forth four times. She keeps getting to the gate and turning round. I think she's going to go this time. I've got a hundred yen on it."),
      C(O("(Bet against her. Out loud.)", 3, [
          N("She bet against her. They watched. The woman in the red scarf got to the gate, and stopped, and stood there for a long time with her ticket in her hand, and then she put it through, and went, and didn't look back, and Danielle let out a breath like she'd been holding it since July."),
          T('danielle', 'happy', "Ha. Pay up. No, keep it. I like knowing somebody got where they were going.")
        ]),
        O("Do you ever just watch nobody?", 2, [
          T('danielle', 'neutral', "No. There's always somebody. That's the thing about a station. {_Somebody's always leaving._}"),
          { n: "She wound the camera on with her thumb without lifting it. Click, click, click, the little wheel.", sfx: 'click' },
          T('danielle', 'neutral', "...Except you. You keep coming back up the stairs. You're bad for my numbers.")
        ])) ],
    [ N("She was sitting on the floor of the overpass with her back to the glass and her legs straight out in front of her and a stack of photo envelopes in her lap, going through prints one at a time and sorting them into two piles that didn't seem to have any rule to them at all."),
      T('danielle', 'neutral', "Came back from the place by the station. One hour. Everything comes out a little yellow. I love it. It makes everyone look like they're already in the past."),
      C(O("(Sit down and help her sort.)", 3, [
          { n: "She sat down and Danielle handed her half the stack without explaining the piles, and Solar sorted them by feel, and got most of them right, apparently, because Danielle only moved two, and one of those was a photo of Solar herself on the overpass, from behind, looking at the gates.", sfx: 'page' },
          T('danielle', 'neutral', "That one's in the keep pile. Don't ask what the other pile is. Okay, I'll tell you. It's *maybe later*. Everything's maybe later. That's the good pile.")
        ]),
        O("What are the two piles?", 2, [
          T('danielle', 'neutral', "People who stayed. People who went. Mostly. Some of them I don't know yet."),
          T('danielle', 'happy', "You're in both. You're very confusing to file. It's one of your best qualities.")
        ])) ]
  ]);

  add('jaemin-sunoo', 'hangouts', [
    [ N("The biggest booth at Mandragora had a tambourine on every surface and the lights set to a purple that Jaemin insisted was *atmospheric*, and the two of them were halfway through a ballad neither of them knew the words to, reading off the screen a beat late, with total conviction."),
      T('jaemin', 'happy', "You're just in time. We need a third. The third is the harmony. Don't say you can't harmonize. Everybody can harmonize if they believe in themselves."),
      T('sunoo', 'happy', "He can't harmonize. Don't listen to him. Sit by me. I'm the one who's actually on key."),
      C(O("(Grab the third mic and take the high part.)", 3, [
          { n: "She took the high part. It was not a high part any of them could reach. They reached for it anyway, all three, and missed it together, spectacularly, and Sunoo laughed so hard he dropped his mic and Jaemin kept singing through it, eyes closed, a man committed.", sfx: 'thud' },
          T('jaemin', 'happy', "That was perfect. That was a ninety-four. The machine's going to say sixty. The machine has no soul.")
        ]),
        O("(Take the tambourine and stay out of it.)", 2, [
          { n: "She took the tambourine. It was, it turned out, the most important instrument in the room. Jaemin kept pointing at her during the chorus like she was the band, and Sunoo did a little dance on the seat, and the score came up at fifty-eight and nobody cared.", sfx: 'rattle' },
          T('sunoo', 'happy', "Best tambourine of the year. I'm putting it in the chart.")
        ])) ],
    [ N("They weren't singing. The screen was on the song list, cycling, and the two of them were lying on the long seats with their heads near each other and their feet at opposite ends, like a pair of parentheses, arguing gently about something with the lights off."),
      T('sunoo', 'neutral', "We're deciding the song. For the next time. It has to be the right one. It's taking a while."),
      T('jaemin', 'neutral', "It's been taking a while since we got here. We have very high standards. Sit. Help. Or lie down. Lying down helps."), // Dec 13 2026 (review) (hangout can play in July)
      C(O("(Lie down on the floor between the seats and help decide.)", 3, [
          N("She lay on the floor between the seats with the carpet smelling of old soda and listened to them argue, and suggested songs, and had every one of them rejected with great affection, and at some point the argument stopped being about songs and became about the two towns they'd come from, the ones that would never have let them meet, and the cafés in each, and she just listened."), // Dec 13 2026 (review) (they never met at home; they met here)
          T('jaemin', 'neutral', "...We'll pick it tomorrow. We always say that. Tomorrow."),
          T('sunoo', 'neutral', "Tomorrow's good. {_Tomorrow's still here._}")
        ]),
        O("Just pick one. Any one.", 2, [
          T('jaemin', 'surprised', "*Any one.* Sunoo. Did you hear what she said."),
          T('sunoo', 'happy', "I heard her. She's right. She's always right. It's annoying. Okay. Next one on the list. Whatever comes up. Go.")
        ])) ]
  ]);

  /* ── Incheon ── */
  add('yunjin', 'hangouts', [
    [ N("Yunjin was on the sea wall with two cans of vending-machine coffee, one open, one on the concrete beside her for whoever came, and the gulls had formed a semicircle around her at a respectful distance, the way they did, like an audience waiting for a set that was running late."),
      T('yunjin', 'neutral', "You're late. They were getting restless. I told them you were coming. They don't believe anything I say."),
      C(O("(Sit down, open the second can, toast the gulls.)", 3, [
          { n: "She sat and opened the can and held it up to the gulls, solemnly, and Yunjin did the same, and the gulls looked at the two of them with flat yellow eyes and one of them, the fat one, bowed its head, or seemed to, and Yunjin grabbed Solar's arm.", sfx: 'can' },
          T('yunjin', 'happy', "Did you see that? He bowed. We have a relationship now. I'm writing a song about him.")
        ]),
        O("Have you been here all afternoon?", 2, [
          T('yunjin', 'neutral', "Since the bell. It's the only place in this town where the sound is right. The water does something to the noise. Makes it go somewhere."),
          T('yunjin', 'neutral', "Sit down. Drink your sad coffee. It's getting sadder by the minute.")
        ])) ],
    [ N("She had a notebook on her knee and a pen in her mouth and was humming something with her eyes half shut, the same four bars, over and over, changing one note each time and then changing it back, and she didn't stop when Solar sat down, she just turned the notebook so she could see the words, all crossed out but one line."),
      T('yunjin', 'neutral', "Don't read it. Read it. Tell me if it's stupid. It's stupid. Tell me anyway."),
      C(O("(Hum the four bars back to her.)", 3, [
          N("She hummed them back. Not well. But she got the note Yunjin kept changing, the fourth one, and she put it where it had been the first time, and Yunjin stopped, and took the pen out of her mouth, and looked at her."),
          T('yunjin', 'surprised', "...That's it.{|} That's the one. I had it in April. I had it the whole time. Why do I always need somebody else to hand me my own note."),
          T('yunjin', 'happy', "Don't answer that. I know why. Sit still, I'm writing.")
        ]),
        O("It's not stupid.", 2, [
          T('yunjin', 'neutral', "It is a little stupid. Good songs are a little stupid. That's how you know they're true."),
          N("She went back to humming. After a while Solar realized the words she was trying out under her breath had her name in them, and decided not to say anything about it, and Yunjin decided not to notice that she'd noticed.")
        ])) ]
  ]);

  add('jungwon', 'hangouts', [
    [ N("The student council room was empty except for Jungwon, who was sitting at the end of the long table writing in a ledger in very small, very straight handwriting, and he finished his sentence before he looked up, which was the most Jungwon thing about him, and then smiled the small smile that he only did with his eyes."),
      T('jungwon', 'neutral', "The meeting ended an hour ago. I'm writing up the minutes. Nobody reads the minutes. I write them anyway. Somebody has to keep the record."),
      C(O("(Pull up a chair and read the minutes. Every word.)", 3, [
          N("She read every word. They were very good minutes. Exact and dry and, in one place, where the vice president had spent ten minutes arguing about the vending machine, unexpectedly funny, *(discussion continued at length; the chair noted the time)*, and she laughed out loud, and he went pink at the ears and pretended to be busy with his pen."),
          T('jungwon', 'neutral', "...You're the first person who's ever read that far. I'm going to have to write better jokes now."),
          { ifRoute: 'romance', then: [N("Under the table his knee came to rest against hers. He didn't look up from the ledger. Neither did she.")] }
        ]),
        O("You don't have to stay late.", 2, [
          T('jungwon', 'neutral', "I know. I like it. It's quiet. And if I'm here, {.I know where I am..}"),
          { n: "He said it to the ledger. Then he closed it, and capped the pen, and looked at her properly.", sfx: 'book-close' },
          T('jungwon', 'neutral', "Walk back with me? I'll stop talking about minutes. Probably.")
        ])) ],
    [ N("Jungwon was at the window with a can of barley tea, watching the field where the sports clubs were packing up, and he had his tie loosened, which she'd never once seen, not in either life, and he heard her come in and didn't turn round."),
      T('jungwon', 'neutral', "Don't tell anyone about the tie. I've had a long day. I'm allowed to be a person between four and five."),
      C(O("(Loosen yours too and stand beside him.)", 3, [
          { n: "She pulled her ribbon loose and stood beside him at the window, and he glanced at it and laughed, really laughed, quietly, through his nose, and they watched the baseball club drag the net back across the dirt, and for a few minutes nobody needed anything from either of them.", sfx: 'cloth' },
          T('jungwon', 'neutral', "...This is the best part of the day. {.I didn't know that until you were in it..}"),
          { ifRoute: 'romance', then: [N("He reached over without looking and straightened the ribbon she'd just undone, very carefully, and then undid it again, and left his hand there.")] }
        ]),
        O("Long day?", 2, [
          T('jungwon', 'neutral', "Every day's long. That's not a complaint. I'd just like one that was the right length."),
          T('jungwon', 'neutral', "Sit with me five minutes. Then I'll be the president again. Acting. Whatever I am here.")
        ])) ]
  ]);

  add('trio', 'hangouts', [
    [ N("The long counter at Hagakure had three bowls on it and one argument going over them, about whether you were supposed to eat the egg first or save it, and the old cook behind the counter was ignoring all three of them with the serenity of a man who had heard every argument about eggs there was."),
      T('jay', 'neutral', "Solar. Settle this. Egg first or egg last. There's a right answer. Sunghoon's wrong."),
      T('sunghoon', 'neutral', "I'm not wrong. I'm just not loud. It's different."),
      T('niki', 'happy', "I already ate mine. While they were arguing. Both of theirs too, almost. Sit here, noona."),
      C(O("Egg in the middle. Obviously.", 3, [
          { n: "There was a long silence. Jay put his chopsticks down. Sunghoon put his down too, slowly, as if in mourning. Niki said *ohhh* very quietly, and the old cook, without looking up from the pot, nodded once, and that settled it forever.", sfx: 'set-down' },
          T('jay', 'happy', "...The cook agrees. The cook has spoken. I hate this. Sit down, I'm buying.")
        ]),
        O("(Steal Jay's egg while he's arguing.)", 2, [
          N("She stole it. Jay noticed half a second too late and made a noise like a kettle, and Niki laughed so hard he had to hold on to the counter, and Sunghoon very calmly slid his own egg into Jay's bowl, as if he'd been waiting all evening for the chance."),
          T('sunghoon', 'neutral', "There. Now it's even. Now nobody's wrong.")
        ])) ],
    [ N("Only two of them were at the counter, Jay and Sunghoon, and there was a third bowl in front of the empty stool between them with a plate over it to keep it warm, and both of them kept glancing at the door every time it opened."),
      T('jay', 'neutral', "He's coming. He said he's coming. He's always ten minutes late. Ten minutes is normal."),
      T('sunghoon', 'neutral', "{_It's been twelve._}"),
      C(O("(Sit on the empty stool until he comes. Keep it warm.)", 3, [
          { n: "She sat on it. It helped, somehow, the stool not being empty, and they talked about school and nothing and Jay's knife skills, and at fourteen minutes the door banged open and Niki came in with his collar half up and his hair everywhere and three cans of soda in his arms, out of breath, saying *sorry, sorry, the machine was being weird*, and both of them breathed out at once.", sfx: 'door-open' },
          T('jay', 'neutral', "...Okay. Okay. Good. Move, Solar. That's his stool. You're next to me. You're always next to me.")
        ]),
        O("Text him.", 2, [
          { n: "Jay already had his phone out. He'd had it out the whole time, under the counter. He texted. It buzzed back almost at once and he read it and laughed, short and too loud, the laugh of somebody who'd been more scared than he'd let on.", sfx: 'beep' },
          T('jay', 'neutral', "Vending machine. He's at a vending machine. He's buying us sodas. Idiot. Sit down, Solar. Eat his noodles, he doesn't deserve them.")
        ])) ]
  ]);

  /* ── Seoul and Hanlim ── */
  add('jihoon', 'hangouts', [
    [ { ifBefore: '12/3', then: [ N("Jihoon was at the crane machine at Game Panic with his forehead against the glass and his hand on the joystick and a look of profound spiritual defeat on his face, and the stuffed animal at the bottom of the machine, a frog in a crown, sat exactly where it had sat for the last forty minutes, unmoved, smug."),
      T('jihoon', 'neutral', "Don't say anything. I'm in a relationship with this frog. It's complicated. It's been complicated since Tuesday."),
      C(O("(Take the joystick. You've always had the luck.)", 3, [
          { n: "She took it. She'd always had the luck, he'd been saying so since they were four, and she put the claw down in a place that made no sense at all, and it closed on the frog's crown, and lifted it, and the frog went up, and up, and dropped down the chute, and Jihoon made a sound that wasn't a word in any language.", sfx: 'thud' },
          T('jihoon', 'surprised', "No. No. {^NO.^} That's my frog. You stole my frog. You stole my frog with your stupid luck."),
          T('jihoon', 'happy', "...Give it here. I'm keeping it. It's ours. It's a custody situation."),
          { ifRoute: 'romance', then: [N("He held the frog against his chest with one arm and, with the other hand, without any fanfare at all, laced his fingers into hers, as if that were also simply a custody situation.")] }
        ]),
        O("Maybe the frog doesn't want to leave.", 2, [
          T('jihoon', 'neutral', "...Don't say that. That's a really sad way to look at a crane game."),
          T('jihoon', 'happy', "One more. One more. Stand behind me. Breathe on the glass. Give me your luck through the air.")
        ])) ], else: [
          // Nov 27 2026 (sweep): after rank 8 the crane is gone (links/jihoon.js)
          N("Jihoon was standing in front of the empty patch of floor at Game Panic where the crane machine used to be, four pale squares on the carpet where its feet had stood, his hands jammed in his hoodie pocket like he was visiting a grave."),
          T('jihoon', 'neutral', "Don't. I'm allowed a minute."),
          C(O("(Stand there with him for a minute.)", 3, [
              N("She stood beside him. Neither of them said anything. After a while he bumped her shoulder with his, which was as close as he ever came to thank you, and they went and lost at air hockey instead."),
              { ifRoute: 'romance', then: [N("On the way out he took her hand without looking at her, the way he'd once held on to a frog.")] }
            ]),
            O("It was rigged anyway.", 2, [
              T('jihoon', 'happy', "It was. It was so rigged. ...{.I liked it rigged..}")
            ])) ] } ],
    [ N("He was sitting on the floor of the arcade with his back against the side of the rhythm game, eating a convenience-store sandwich, still in his uniform, tie askew, and he lifted the sandwich at her in greeting like a man raising a glass."),
      T('jihoon', 'neutral', "Dinner. Gourmet. Sit. There's half. There's always half for you. I buy them in pairs out of habit, it's embarrassing."),
      C(O("(Sit on the floor next to him and eat the other half.)", 3, [
          N("She sat on the sticky arcade floor and ate the other half, and they talked about Seoul, about a place near the school that sold fish cakes on sticks and whether it was still there, and he did the voice of the ajumma who'd run it, perfectly, and she laughed with her mouth full."), // Dec 13 2026 (review) (Jihoon carries one life)
          T('jihoon', 'neutral', "...{.I miss it..} Is that weird? Missing the same place two years running?"), // Dec 13 2026 (review) (Jihoon carries one life: one Seoul)
          { ifRoute: 'romance', then: [N("He bumped his shoulder against hers and left it there, which in Jihoon's language was a full paragraph.")] }
        ]),
        O("You should eat real food.", 2, [
          T('jihoon', 'neutral', "This is real food. It has a label. Labels are a sign of reality."),
          T('jihoon', 'happy', "Fine. Fine. Tomorrow you can feed me real food. It's a date. It's not a date. It's a food appointment.")
        ])) ]
  ]);

  add('cherry', 'hangouts', [
    [ N("Cherry had the corner booth at Wild-Duck Burger and a tray of fries in front of her that were not hers, the boy who'd ordered them having gone to the counter for ketchup and not, from the look on Cherry's face, coming back to the same fries he'd left."),
      T('cherry', 'neutral', "Don't look at me like that. He left them. That's an abandonment. Sit. Help me. I can't eat all his fries alone, I'm not a monster."),
      C(O("(Sit and help her finish them before he gets back.)", 3, [
          N("They finished them. The boy came back with four packets of ketchup and stood at the end of the booth looking at the empty tray, and Cherry looked up at him with an expression of total innocence and said, in perfect polite Japanese, *they were like that when we got here*, and he believed her, and went away to buy more."),
          T('cherry', 'happy', "See? You're a natural. You're a bad influence. I love that for us.")
        ]),
        O("You could just buy your own.", 2, [
          T('cherry', 'neutral', "I could. Mine don't taste like this. Other people's fries taste like getting away with something."),
          T('cherry', 'neutral', "...Sit down. Your eyeliner's uneven again. I've got a pen. Hold still.")
        ])) ],
    [ N("Cherry was doing her makeup in the dark window beside the booth, using it as a mirror, and she had her compact open and her lip liner in her teeth and was frowning at her reflection with the concentration of somebody defusing a bomb."),
      T('cherry', 'neutral', "Don't sit on that side. You're in my light. Sit on this side. Okay. Now you're in my mirror. Stay there. You're useful."),
      C(O("(Hold the compact still for her.)", 3, [
          N("She held it. Cherry did her lips in two strokes and checked them and then, because Solar was right there, did Solar's too, without asking, firmly, with her thumb on Solar's chin to keep her still, and then turned her face toward the window so she could see."),
          T('cherry', 'happy', "There. Now you look like you know something. Everyone's going to wonder what. {.Don't tell them..}")
        ]),
        O("Big night?", 2, [
          T('cherry', 'neutral', "No. Nothing. I'm going home. I just like to look like I'm going somewhere. It confuses people. It's healthy."),
          { n: "She snapped the compact shut and looked at her own face in the dark window for a second longer than she needed to, as though checking all of it was still there.", sfx: 'click' }
        ])) ]
  ]);

  add('hateclub', 'hangouts', [
    [ N("The four of them were at four different machines at once, losing at all of them, and Junkyu was narrating his own defeat in the hushed voice of a wildlife documentary, and Jaehyuk saw Solar first and lifted one hand off his controls to wave, politely, and immediately died."),
      T('jaehyuk', 'happy', "Hello, Solar. It's good to see you. I've lost. That's fine. I'd rather say hello."),
      T('junkyu', 'neutral', "And the young male, distracted, falls. The herd does not mourn him. The herd is also losing."),
      C(O("(Take Jaehyuk's machine and avenge him.)", 3, [
          N("She took the machine. She lasted forty seconds longer than he had, which, judging by the noise the other three made, was a historic achievement, and Hyunsuk abandoned his own game to stand behind her and coach her in a whisper that got louder and louder until he was shouting, and Asahi, without a word, came and stood on her other side, which was its own kind of cheer."),
          T('hyunsuk', 'happy', "{^Forty seconds! Forty!^} That's a club record! That's going in the book!")
        ]),
        O("(Feed the change machine and keep them in coins.)", 2, [
          { n: "She got two thousand yen of change and went round the machines feeding coins into all four of them, one at a time, like somebody looking after parking meters, and they lost and lost and lost, happily, loudly, and Junkyu said thank you every single time, and kept count.", sfx: 'coins' },
          T('junkyu', 'neutral', "That's nineteen. Nineteen thank yous. I'm going to say all of them before we're old.")
        ])) ],
    [ N("They'd taken over the bench by the photo booth and were sharing a single enormous bag of popcorn from the stall downstairs, passing it down the line, and there was a space at the end that nobody was sitting in, the exact size of one more person."),
      T('hyunsuk', 'neutral', "That's your seat. We keep it. Don't make it weird. We just keep it."),
      C(O("(Sit in it.)", 3, [
          { n: "She sat. Asahi handed her the bag without looking at her, and she took a handful and handed it back, and it went down the line and came back again, and they talked about school and a teacher Junkyu was convinced was a vampire, and about nothing, and the photo booth's curtain moved a little in the draft from the doors, and nobody looked at it, on purpose.", sfx: 'cloth' },
          T('jaehyuk', 'neutral', "...This is what we wanted. {.Just this..} In case you were wondering.")
        ]),
        O("What if I don't come?", 2, [
          T('junkyu', 'neutral', "Then it's empty. That's fine. Empty's fine. Empty means you're somewhere else being fine."),
          T('hyunsuk', 'neutral', "But you came. So. Popcorn. Shut up and have some popcorn.")
        ])) ]
  ]);

  /* ── LE SSERAFIM ── */
  add('chaewon', 'hangouts', [
    [ { n: "Chaewon was at the rope outside Club Escapade with the chrome counter in her fist and the TEMP lanyard round her neck, and she clicked Solar in as she came up, *click*, without even looking at her face, and then looked, and smiled, and clicked the counter back one, carefully.", sfx: 'click' },
      T('chaewon', 'neutral', "You don't count. Not because you don't matter. Because you're with me. Different column."),
      C(O("(Stand beside her and count the next ten in your head.)", 3, [
          N("They counted the next ten, Chaewon with the counter and Solar in her head, and at the end Chaewon looked at her and said a number and Solar said the same number, and Chaewon nodded, very satisfied, as if they'd passed an exam together."),
          T('chaewon', 'happy', "Good. That's two of us who know. Two's better than one. I like two. Five's better.")
        ]),
        O("Does the doorman mind?", 2, [
          N("The doorman, hearing himself mentioned, lifted his rice ball in a small defeated salute without turning round."),
          T('chaewon', 'neutral', "He gave up in June. He says I'm better than the turnstile. I am better than the turnstile."),
          T('chaewon', 'happy', "Stand here. Out of the wind. Tell me when you want to go home and I'll walk you to the corner. It's a rule.")
        ])) ],
    [ N("It was early, the club not open yet, the street outside still lit gray, and Chaewon was sitting on the step by the rope with the counter on her knee, clicking it back to zero and up to five and back to zero, over and over, the little wheel spinning."),
      T('chaewon', 'neutral', "I'm practicing. It's a dumb thing. Five's the number I like. I count to it so my hand remembers what it feels like."),
      C(O("(Sit down and hold out your hand for a turn.)", 3, [
          { n: "She held out her hand. Chaewon looked at it, then put the counter in it, and Solar clicked it up to five, slowly, *one, two, three, four, five*, and Chaewon said the names under her breath as she went, quietly, the way you'd say grace, and the last one was her own.", sfx: 'click' },
          T('chaewon', 'neutral', "...Okay. Five. Give it back. That was good. You've got a good click.")
        ]),
        O("What happens at six?", 2, [
          T('chaewon', 'serious', "Nothing happens at six. {_I don't count to six._}"),
          { n: "She clicked it back to zero. The street was getting darker. A light came on over the club door, purple, and buzzed.", sfx: 'switch' },
          T('chaewon', 'neutral', "...{.Six is you..} I told you. Different column. Don't make me say nice things, it's not even eight.")
        ])) ]
  ]);

  add('sakura', 'hangouts', [
    [ N("Sakura was leaning on a fighting-game cabinet with her arms folded, commentating a match between two salarymen who had clearly not asked to be commentated, in a low even voice that cut through the arcade noise like a knife through bread."),
      T('sakura', 'neutral', "And the gentleman on the left has thrown the same punch nine times. Nine. That's not a strategy, that's a relationship. Oh. Oh, and there's our guest. Ladies and gentlemen."),
      C(O("(Take the mic. Do color commentary.)", 3, [
          N("There was no mic. Sakura handed her an invisible one anyway, and Solar took it and said the first stupid thing that came into her head about the man on the right's footwork, and Sakura snorted, a real one, undignified, and the man on the right lost, and turned round, and looked at both of them with enormous betrayal."),
          T('sakura', 'happy', "We're a booth now. You and me. Two-person booth. I've always wanted a co-caster who wasn't scared of me.")
        ]),
        O("Don't you ever play?", 2, [
          T('sakura', 'neutral', "Sometimes. Not here. Here I watch. Somebody has to say what happened. Otherwise it just happened and nobody knows."),
          T('sakura', 'neutral', "...Okay. One round. You and me. Don't let me win. I'll know.")
        ])) ],
    [ N("For once she wasn't talking. She was sitting on the little stool in front of the old rhythm cabinet at the back with her headphones on and her eyes shut, and the screen was on the attract loop, not a game, and she wasn't playing, she was just listening to something on her own phone with the arcade going on around her like weather."),
      T('sakura', 'neutral', "Hi. Sit. Don't talk. I'm listening to an old broadcast. Mine. I talk too fast on it. I'm listening anyway."),
      C(O("(Take one earbud and listen with her.)", 3, [
          N("She took one earbud. Sakura's voice came through it, younger, faster, a crowd roaring underneath, calling a play Solar remembered being in, and Sakura beside her mouthed along with her old self, every word, and stopped where the broadcast stopped, mid-sentence, and took the earbud back."),
          T('sakura', 'neutral', "...That's where it cuts out.{|} I don't know the end. Someday I'll know the end. Not today.")
        ]),
        O("Why listen if you talk too fast?", 2, [
          T('sakura', 'neutral', "Because it's the only recording of that night. Things you've got on tape don't wander off. I like having one thing that can't."),
          T('sakura', 'happy', "Okay. I'm done being deep. Ladies and gentlemen. Let's lose some money on the crane.")
        ])) ]
  ]);

  add('kazuha', 'hangouts', [
    [ N("Kazuha was on the third flat stone with one leg extended along the stone and her body folded over it, perfectly flat, her cheek on her knee, and the gray cat was on the fourth stone in its loaf shape, and the two of them looked at Solar at exactly the same time, with exactly the same unhurried patience."),
      T('kazuha', 'neutral', "Solar-ssi. The cat says you're late. I said you're not late, you're just on your own time. He accepted it."),
      C(O("(Sit on the second stone and try the stretch.)", 3, [
          N("She tried the stretch. Her body made it about a third of the way and filed a formal complaint, and Kazuha watched without laughing, which was worse, and then came over and put one cool hand flat between her shoulder blades and pressed, very gently, and Solar went another centimeter and said something in three languages."),
          T('kazuha', 'happy', "Good. That's one more than yesterday. Bodies like being asked nicely. Same as cats.")
        ]),
        O("(Pet the cat. Ask permission first.)", 2, [
          N("She held her hand out to the cat, low, and waited. The cat considered it for a long time, the way it considered everything, and then pushed its head into her fingers, once, hard, and went back to being a loaf."),
          T('kazuha', 'surprised', "Oh. He's never done that for me. I'm going to be jealous for about a week. Then it'll pass.")
        ])) ],
    [ N("She was standing in the middle of the shrine grounds in first position, heels together, toes out, arms in a low curve in front of her like she was holding a very large invisible bowl, not moving, and she didn't move when Solar came up the path, only her eyes, which smiled."),
      T('kazuha', 'neutral', "I'm standing. Just standing. It's harder than it sounds. Try it. Heels together. Like you're about to bow to someone you respect."),
      C(O("(Stand next to her in first position until she moves.)", 3, [
          { n: "She stood. Five minutes. Ten. The crows came down out of the cedars and walked about on the gravel, and a woman came to ring the bell and looked at them and decided not to ask, and Solar's legs started shaking, and Kazuha's didn't, and when Kazuha finally moved it was only to turn her head and say, quietly, *thank you*, as if Solar had done something kind.", sfx: 'bell' },
          T('kazuha', 'neutral', "It's nice not to stand alone. My feet like company. They forget where they are otherwise.")
        ]),
        O("What are you standing for?", 2, [
          T('kazuha', 'neutral', "So my body remembers it's mine. In one of me I stand like this every day. In the others I don't. If I stand like this here, I'm all of them, and I know it."), // Dec 13 2026 (review) (LE SSERAFIM carry three lives)
          T('kazuha', 'happy', "That's very deep for an afternoon. Let's get a drink from the machine. I've been standing for an hour. I'm thirsty in all three lives.") // Dec 13 2026 (review) (three lives; her break days aren't only Tuesdays)
        ])) ]
  ]);

  add('eunchae', 'hangouts', [
    [ N("Eunchae was lying on her back in the middle of the concourse at Port Island Station with her phone held up over her face in both hands, photographing the glass roof, and people were stepping over her, and she was saying sorry to every single one of them, cheerfully, without lowering the phone."),
      T('eunchae', 'happy', "Sorry! Sorry. Oh, Solar! Hi! Lie down. The light's doing a thing on the glass. You have to be down here to see it."),
      C(O("(Lie down next to her.)", 3, [
          { n: "She lay down on the cool tiles. Through the glass the clouds were moving fast, and the light came and went across the whole station in long soft sweeps, like breathing, and Eunchae took a picture of it, and then turned the phone and took one of the two of them, flat on the floor, squinting, and showed her.", sfx: 'click' },
          T('eunchae', 'happy', "That one's going on my wall. If I had a wall. I'll get a wall. For that one.")
        ]),
        O("(Stand guard so nobody steps on her.)", 2, [
          N("She stood over her like a bodyguard, and redirected the foot traffic with polite hands, and Eunchae laughed so hard the phone wobbled, and took about forty pictures of Solar from below, looking stern, against the sky."),
          T('eunchae', 'happy', "You look like a statue. Like a war memorial. *To Solar, who stood here.* It's very moving.")
        ])) ],
    [ N("She was sitting on the steps up to the monorail with her knees together and her phone in her lap, deleting photos, one at a time, very slowly, looking at each one for a long moment before she let it go, and she shifted over to make room without being asked."),
      T('eunchae', 'neutral', "My phone's full. I have to choose. I hate choosing. Everything looks like it might be {_the last one of something_}."),
      C(O("(Help her choose. Keep the funny ones.)", 3, [
          N("They went through them together. Solar voted to keep every photo of a pigeon and every blurry one where somebody was laughing, and Eunchae agreed with all of it, and deleted almost nothing, and in the end they freed up space for about six more pictures, and Eunchae said that was fine, six was plenty, she'd be careful."),
          T('eunchae', 'neutral', "...Thank you. You're a good keeper. Yunjin just says delete everything and start over. I can't. I'm not built like that.")
        ]),
        O("You don't have to keep everything.", 2, [
          T('eunchae', 'neutral', "I know. I keep them anyway. If I keep them, they don't wander off. Somebody told me that about tapes once. It's the same thing."),
          N("She deleted one. A blurry photo of a train door closing. She looked at the empty space where it had been for a second, and then put the phone away.")
        ])) ]
  ]);

  /* ── The parents ── */
  add('parents-runners', 'hangouts', [
    [ MOM([
        N("Solji was doing her loop round the fountain, slow, arm in arm with Jaesang, and she stopped when she saw Solar, and Jaesang stopped a beat later, the way he always did, half a step behind her decisions, and she unhooked her arm and held it out for Solar to take instead."),
        T('solji-runners', 'happy', "Walk with us. Two laps. Your father's counting. He pretends he isn't. He's been counting since 1989.")
      ], [
        N("Jaesang was doing the loop round the fountain on his own, at her pace, not his, with his hands in his pockets, and he slowed even further when he saw Solar, and took one hand out of his pocket, and then didn't know what to do with it, and put it back."),
        T('jaesang-runners', 'neutral', "Walk with me. Two laps. I've been doing them. It seems to help. I don't know what it helps.")
      ]),
      C(O("(Take the arm. Walk the laps.)", 3, [
          { n: "She walked the laps. Two, then three, the fountain going round on their left, the shop windows on their right, the same shoe shop, the same flowers, and nobody said anything important, and that was, she realized somewhere around the second lap, exactly what she'd wanted from a parent for most of her life.", sfx: 'steps-concrete' },
          T('jaesang-runners', 'neutral', "...Three. That's three. That's one more than planned. I'll allow it.")
        ]),
        O("How are you sleeping?", 2, [
          T('jaesang-runners', 'neutral', "Badly. Thank you for asking. Nobody asks me. I'm the one who asks."),
          T('jaesang-runners', 'neutral', "Walk with me anyway. It's better than sleeping. Most things are, this year.")
        ])) ],
    [ { n: "Jaesang was sitting on the rim of the fountain with a notebook open on his knee, graph paper, a pen in his hand, and nothing written on the page at all, and he closed it when she sat down next to him, with the slightly guilty look of a man caught not working.", sfx: 'book-close' },
      T('jaesang-runners', 'neutral', "The plan. I'm supposed to be writing the plan. I've written it nine times. It keeps coming out the same."),
      MOM([T('solji-runners', 'neutral', "He's been sitting there twenty minutes. I've been round eleven times. Tell him to come walk.")]),
      C(O("(Take the pen and draw something stupid in the corner.)", 3, [
          N("She took the pen and drew, in the bottom corner of the graph paper, a very small, very bad drawing of the three of them, stick figures, one with glasses, one with long hair, one in a Gekkoukan blazer that was mostly a triangle, and Jaesang looked at it for a long time."),
          T('jaesang-runners', 'neutral', "...That's the best item on the page. I'm keeping it. It's item one now. Everything else moves down.")
        ]),
        O("What does it say?", 2, [
          T('jaesang-runners', 'neutral', "It says *be here*. That's all. Every time I try to write something cleverer it comes back to that. {_Be here._}"),
          T('jaesang-runners', 'neutral', "I'm not very good at it. I'm practicing. Sit with me. Be here. That's practice.")
        ])) ]
  ]);

  add('parents-strangers', 'hangouts', [
    [ N("Taejoon was standing in front of the konbini by the bathhouse with a carton in his big square hand, reading the label with his glasses pushed up on his forehead, which meant he couldn't read it, which he knew, and was doing anyway, with tremendous dignity."),
      T('taesang-strangers', 'neutral', "Solar-ya. What is this. It's milk. It's coffee. It's both. Why is it both. Who decided."),
      MOM([T('miyeon-strangers', 'neutral', "He's been holding it for five minutes. He's going to buy it. He's going to love it. He's going to say it's terrible and buy six.")]),
      C(O("Try it. You'll like it, Appa.", 3, [
          { n: "He bought it. He drank it right there on the step, in two long swallows, and lowered it, and looked at the empty carton, and said it was too sweet, and went back in, and came out with two more, one of which he handed to her without a word.", sfx: 'coins' },
          T('taesang-strangers', 'neutral', "...It's terrible. Drink yours. {.Don't tell anyone..}")
        ]),
        O("(Read the label for him.)", 2, [
          N("She read it out, in Korean, every word, including the bits about calcium and the little cartoon cow's speech bubble, and he listened as if it were the evening news, nodding, and at the end bought it, solemnly, on her recommendation."),
          T('taesang-strangers', 'neutral', "Good. Now we know what it is. I don't like not knowing what things are.")
        ])) ],
    [ MOM([
        N("Miseon was sitting on the bench outside the bathhouse with her hair still damp and a towel round her neck, eating a popsicle with the focused, unsmiling enjoyment of someone who had decided a long time ago to like small things properly, and she held out a second one to Solar, already unwrapped, as if she'd known."),
        T('miyeon-strangers', 'neutral', "Sit. Eat. It's melting. Your father's still in there. He takes forty minutes. He thinks it's a competition with the old men.")
      ], [
        N("Taejoon was sitting alone on the bench outside the bathhouse with his hair still damp and two popsicles in his hand, one of them melting down his wrist, and he held it out to Solar as she came up, as if it had always been meant for someone and he'd just found out who."),
        T('taesang-strangers', 'neutral', "Sit. Eat. I bought two. Habit. Don't say anything.")
      ]),
      C(O("(Sit and eat it. Don't say anything.)", 3, [
          N("She sat and ate it and didn't say anything. Steam came out of the bathhouse vents in long white ribbons and the Strip went on around them, bikes, a dog, a boy with a guitar case, and the popsicle was some kind of melon and very cold and she finished it too fast and got a headache, and that was funny, apparently, to the person beside her."),
          T('solar', null, "...Ow."),
          { ifEvent: 'eqx-equinox', then: [{ ifEvent: 'eqx-1122', then: [T('miyeon-strangers', 'neutral', "Every time. Since you were five. You never learn.")], else: [T('taesang-strangers', 'neutral', "...Your mother would say every time. Since you were five.")] }], else: [T('miyeon-strangers', 'neutral', "Every time. Since you were five. You never learn.")] }
        ]),
        O("Do you like it here?", 2, [
          N("A long pause. A long, considered lick of the popsicle."),
          T('taesang-strangers', 'neutral', "I like the bath. I like the milk. I don't like the hour. Nobody likes the hour."),
          T('taesang-strangers', 'neutral', "I like that you're here.{|} That's the answer. The rest is weather.")
        ])) ]
  ]);

  add('parents-hoax', 'hangouts', [
    [ { n: "Mr. Kim was standing in front of a wooden sign at Naganaki Shrine with a small notebook, copying it down character by character with enormous care, the way he did every sign, every evening, and he didn't stop when she came up beside him, he just tilted the notebook so she could see the latest page.", sfx: 'scratch' },
      T('kim-dad', 'neutral', "This one's about the founding. Seven hundred years. I've copied it twice. I keep thinking I got a stroke wrong. I never do. I like checking."),
      MOM([T('kim-mom', 'neutral', "He's going to copy every sign in this town before we leave. I've stopped arguing. Solar. Tell him it's dark and his eyes are bad.")]),
      C(O("(Hold your phone up so he has light.)", 3, [
          N("She held up her phone and its little light, and he copied the rest of the sign by it, slowly, and at the end he read the whole thing back to her, the founding, the river, the priest who'd planted the camphor tree, and she realized she'd never once heard her father read anything aloud just because he liked it."), // Dec 13 2026 (review) (Mr. Kim is her father in one life only)
          T('kim-dad', 'neutral', "...Thank you. That's three hundred and something signs. I'll show you the book someday. It's very boring. It's the best thing I own.")
        ]),
        O("Why every sign?", 2, [
          T('kim-dad', 'neutral', "So I know where I am. Exactly. If I write it down, I know. Your mother has her lists. I have my signs."),
          T('kim-dad', 'neutral', "Walk me to the next one. It's by the steps. It's about a fox. I've been saving it.")
        ])) ],
    [ MOM([
        N("Mrs. Kim was sitting on the bench by the shrine's water basin with her bag in her lap and every button she had done up to the top, watching the gravel paths with the alert stillness of a woman who had raised a child in a city full of traffic, and she patted the bench beside her without looking round."),
        T('kim-mom', 'neutral', "Sit. You've got that face. The one you had when you were eleven and you'd lost a library book. What did you lose."),
        C(O("Nothing. I just wanted to sit with you, Mom.", 3, [
            { n: "Mrs. Kim looked at her sideways for a long time, the look that had seen through every lie Solar had ever told, all of them, since she could talk. Then she put an arm round her shoulders, briskly, the way you'd put a coat on a child, and pulled her in, and kept her there.", sfx: 'cloth' },
            T('kim-mom', 'neutral', "...That's allowed. That's always been allowed. Sit up straight.")
          ]),
          O("A lot of things. It's been a year.", 2, [
            T('kim-mom', 'serious', "Then we'll make a list. That's what we do. We write it down and we go through it."),
            T('kim-mom', 'neutral', "Not tonight. Tonight you sit here and you don't lose anything else. That's an order. I'm still your mother in this one.")
          ]))
      ], [
        N("Mr. Kim was sitting alone on the bench by the shrine's water basin with his notebook shut on his knee and his pen clipped to it, not copying anything, not reading anything, which she'd never seen, and he looked up when she came along the path with a face that tried to be his ordinary face and nearly managed."),
        T('kim-dad', 'neutral', "Sit. I'm not doing signs tonight. I've done them all. I've done all of them twice."),
        C(O("(Sit with him, close, the way she would.)", 3, [
            { n: "She sat close, the way her mother would have, with her shoulder against his, and he didn't say anything, and after a while he opened the notebook to the very back page, where in her mother's handwriting there was a list, *milk, stamps, call Solar*, and he looked at it, and closed it again.", sfx: 'book-close' },
            T('kim-dad', 'neutral', "...She'll want to know what the signs said. I've got them all. {.When she's back..} She hates missing a sign.")
          ]),
          O("She'll come back, Dad.", 2, [
            T('kim-dad', 'neutral', "I know. I'm keeping the engine running. In case. That's allowed."),
            T('kim-dad', 'neutral', "Walk me home. The long way. I'll show you the fox sign. I've been saving it for her. I'll show you instead. Don't tell her.")
          ]))
      ]) ]
  ]);

  /* ── New in town ── */
  add('mrsoka', 'hangouts', [
    [ { n: "The kitchen at the boarding house was warm and smelled of steamed rice and something sweet underneath it, and Mrs. Oka was at the long table in her white cotton gloves, sorting buttons from a biscuit tin into little piles by color, and she looked up and smiled the smile that was always already there when you came in, as if she'd put it on a moment before the door opened.", sfx: 'rattle' },
      T('mrsoka', 'neutral', "There you are. Sit, sit. The kettle's just gone. It's always just gone when someone comes. Funny, that."),
      T('mrsoka', 'neutral', "Buttons. Everyone loses buttons. I keep them. You never know whose coat is going to need one."),
      C(O("(Sit and help her sort them.)", 3, [
          N("She sat and sorted. Brown, black, white, the odd brass one from a uniform, a tiny pearl one from a child's cardigan. Mrs. Oka hummed while they worked, a little tune that went round and round and never came home, and she knew, without asking, which buttons were from which of the girls upstairs, and set those aside in their own small piles."),
          T('mrsoka', 'neutral', "There. Now everybody's got a spare. Nobody'll ever be missing anything. That's a nice feeling, isn't it."),
          N("It was a nice feeling.{|} Solar couldn't have said why the back of her neck had gone cold.")
        ]),
        O("Whose are these?", 2, [
          T('mrsoka', 'neutral', "Oh, everyone's. Everyone who's ever stayed. A house remembers. I just help it."),
          N("She held up a small plain black button between two gloved fingers, turned it to the light, and put it in the pile nearest Solar, by itself."),
          T('mrsoka', 'neutral', "That one's yours. {!You won't remember losing it.!} Keep it in your pocket, there's a good girl.")
        ])) ],
    [ N("Mrs. Oka was kneeling in the little garden by the kitchen door in her apron and gloves, pressing something into the soil with her thumbs, and she didn't get up when Solar came to the gate, she just turned her head and smiled, and waited, and Solar understood after a moment that she was waiting to be asked in, even into her own garden."),
      T('mrsoka', 'neutral', "Come through, dear. I don't like to presume. Old habit. My mother was very particular about doors."),
      C(O("(Come through and kneel beside her.)", 3, [
          N("She knelt beside her on the damp path. Mrs. Oka showed her how to press the seeds in, two to a hole, one for the ground and one for luck, and the earth was cold and smelled of iron, and when they'd done the row the old woman sat back on her heels and looked at it with deep satisfaction, and then at Solar's hands, black to the knuckle."),
          T('mrsoka', 'neutral', "Mending hands. I said so the first day. Everything you touch wants to grow. Come in and wash. I'll make tea. I remember how you take it.")
        ]),
        O("What are you planting?", 2, [
          T('mrsoka', 'neutral', "Oh, this and that. Whatever comes up. You plant things and you see who they turn out to be."),
          T('mrsoka', 'neutral', "Come inside, dear. It's getting dark. Nobody should be out at the gate after dark. You never know {_who's on the other side of it_}.")
        ])) ]
  ]);

  /* ── afterMax: Haechan, Akihiko, Jungwon (rank 10 onward, while the next rank waits for its date, and at rank 15) ── */
  add('haechan', 'afterMax', [
    { place: 'Iwatodai Dorm · Laundry Room', time: 'Late Night', music: 'night', scene: [
      { n: "The laundry room was warm from somebody's late load, the one dryer still turning with a soft rubber thump on every revolution, and Haechan was on top of the other one with his back against the wall and his eyes shut, and he didn't open them when she came in, he just moved over, the width of exactly one person.", sfx: 'thud' },
      T('haechan', 'neutral', "Don't say anything. I'm listening to the dryer. It's doing a thing. Four four, a little behind. Like it's tired."),
      N("She climbed up beside him. The metal was warm through her pajamas. He put his arm out along the wall behind her, not round her, just there, the way you'd leave a door open, and the dryer thumped, and the pipes ticked, and the house above them slept."),
      C(O("(Lean into the arm.)", 3, [
          N("She leaned. The arm came down round her, easy, like it had been waiting all winter for permission it didn't need, and he hummed something under his breath that went with the dryer, a little behind the beat, tired, perfect."),
          T('haechan', 'neutral', "...There. {.Now it's in time..}")
        ]),
        O("What happens when the load finishes?", 2, [
          T('haechan', 'neutral', "Then it stops. And it's quiet. And we sit here anyway. That's the plan. That's the whole plan."),
          T('haechan', 'neutral', "I'm very good at plans now. I've been practicing. They're all this one.")
        ])) ] },
    { place: 'Iwatodai Dorm · Laundry Room', time: 'Late Night', music: 'tender', scene: [
      { n: "He had the guitar on his knee and a pencil behind his ear and a sheet of music paper on the dryer lid with almost nothing on it, three bars, crossed out, written again, and he was playing them very softly, over and over, changing nothing, the way you'd say a name to yourself to get used to the sound of it.", sfx: 'pluck' },
      T('haechan', 'neutral', "{.It's yours..} Don't get excited. It's not done. It's three bars. Three bars is a start. Three bars is more than most people get."),
      C(O("(Sit on the floor with your back to the dryer and listen.)", 3, [
          N("She sat on the cold floor with the warm metal at her back and listened to the three bars go round, and round, and on the twentieth time through he added a fourth, without stopping, like he'd only just found it lying on the floor, and she didn't say anything, and he didn't either, and he wrote it down."),
          T('haechan', 'happy', "Four. Okay. That's your fault. You sat in the right place.")
        ]),
        O("Play it for me when it's done.", 2, [
          T('haechan', 'neutral', "When it's done. Yeah. Somewhere with a lot of people and bad lighting. You'll pretend you don't know it's about you."),
          T('haechan', 'neutral', "You'll be terrible at pretending. I'm counting on it.")
        ])) ] }
  ]);

  add('akihiko', 'afterMax', [
    { place: 'Port Island · Pier', time: 'After School', music: 'tender', scene: [
      N("The pier was white with frost at the edges and empty, the old fishermen gone home for the winter, all but the green umbrella at the far end, furled now, lashed to its bollard like a flag nobody had taken down, and Akihiko was walking, not running, with his hands in his coat pockets and his breath going up in clouds."),
      T('akihiko', 'neutral', "I'm not training. I'm walking. Somebody told me once, if you walk somewhere you actually see it. I'm testing the theory."),
      C(O("(Walk to the end with him. Slowly.)", 3, [
          { n: "They walked to the end. It took a very long time, by his standards, and he kept nearly speeding up and catching himself, and at the end he stood at the rail and looked at the sea, really looked at it, gray and wide and going nowhere, and then at her.", sfx: 'steps-concrete' },
          T('akihiko', 'neutral', "{_...It's bigger when you walk._} Huh. Don't tell anyone they were right."),
          { ifRoute: 'romance', then: [N("He took his hand out of his pocket and found hers, cold, and put them both back in his pocket together, as if that had been the plan all along.")] }
        ]),
        O("Race you back?", 2, [
          T('akihiko', 'happy', "...You just undid a whole theory. You know that?"),
          { n: "He was already grinning. He was already turning. He gave her a five-meter head start out of something like chivalry and caught her at the gate anyway.", sfx: 'run-concrete' }
        ])) ] },
    { place: 'Port Island · Pier', time: 'After School', music: 'day', scene: [
      { n: "He was sitting on the bench by the pier gate retaping his hands, very carefully, the white tape going round the knuckles and between the fingers in the same pattern he'd done ten thousand times, and he held one end out to her without looking up, the way he'd hand a teammate a towel.", sfx: 'cloth' },
      T('akihiko', 'neutral', "Hold that. Tight. Tighter. Good. You know how to do this now. When did that happen."),
      C(O("(Tape his other hand yourself.)", 3, [
          N("She taped his other hand. He let her, and watched, and corrected her only once, at the wrist, with his own thumb over hers, and when she was done he made a fist and opened it and made a fist again and looked at it as if it were a gift."),
          T('akihiko', 'happy', "...Better than mine. I'm not saying that again. Ever. Heard it once, that's your lot.")
        ]),
        O("Where are you going after this?", 2, [
          T('akihiko', 'neutral', "Nowhere. Here. I've been everywhere. I like here."),
          T('akihiko', 'neutral', "Stay till the light goes. You're good for my numbers.")
        ])) ] }
  ]);

  add('jungwon', 'afterMax', [
    { place: 'Gekkoukan High · Student Council Room', time: 'After School', music: 'tender', scene: [
      N("The council room had the radiator on full and the windows fogged and the long table cleared for once, nothing on it but Jungwon's ledger, shut, and two cans of barley tea from the machine, one each side, like a meeting with exactly two members."),
      T('jungwon', 'neutral', "I called a session. You're the quorum. Agenda item one: sit down. There isn't an item two. I couldn't think of one."),
      C(O("(Sit down and second the motion.)", 3, [
          { n: "She sat and seconded it, formally, and he wrote it down, formally, *motion carried*, in his small straight hand, and then closed the ledger and pushed it to the far end of the table where neither of them could reach it, and they drank their tea and talked about nothing until the radiator clanked and the window went dark.", sfx: 'clang' },
          T('jungwon', 'neutral', "...Meeting adjourned. Same time tomorrow. That's not on the record. That's just a request."),
          { ifRoute: 'romance', then: [N("At the door he stopped and straightened the collar of her blazer, which didn't need it, and left his hands there a moment, and let go.")] }
        ]),
        O("Any other business?", 2, [
          T('jungwon', 'neutral', "...No. There's never any other business when you ask. Funny how that works."),
          T('jungwon', 'neutral', "Stay anyway.{|} I'll find some.")
        ])) ] },
    { place: 'Gekkoukan High · Student Council Room', time: 'After School', music: 'day', scene: [
      N("He was at the window, writing something on the fogged glass with one finger, and rubbing it out with his sleeve before she could read it, and writing it again, and he turned round with his sleeve wet and his ears red and no explanation at all."),
      T('jungwon', 'neutral', "Nothing. I was practicing my handwriting. On the window. Like a normal person."),
      C(O("(Write something back on the next pane.)", 3, [
          N("She breathed on the next pane and wrote, with one finger, *you're the worst liar in two worlds*, and he read it and laughed, the real laugh, through his nose, and breathed on his own pane again, and this time didn't rub it out."),
          T('jungwon', 'neutral', "...Read it on the way out. {.Not now..} On the way out."),
          N("She read it on the way out.{|} It was her name. Only that, in his small straight hand, beginning to run at the edges as the glass warmed.")
        ]),
        O("What were you writing?", 2, [
          T('jungwon', 'neutral', "Minutes. Of nothing. Of today. I like keeping a record of days that were all right."),
          T('jungwon', 'neutral', "This one's going down as all right. You can sign it if you like.")
        ])) ] }
  ]);
})();

/* ── Gifts for Equinox's own links (Nov 27 2026 sweep) ──
   core.js canGift needs FEMC_GAME_GIFTS.links[<link id>]; Solstice's gifts-links-*.js only know Solstice's solo ids, so the
   fourteen Equinox links with new ids never got "Give a gift?". Duo and group links take their members' Solstice reactions,
   merged (a gift is loved if any member loves it, else liked if any likes it, else disliked if any dislikes it; each member's
   own line plays for a gift only when their tier matches the merged one; the tier pools are pooled). Ken's "fifth grade"
   becomes sixth (Equinox: Ken is in sixth grade). The LE SSERAFIM four, the three parent couples and Mrs. Oka are new, below.
   The parents' mothers speak through MOM() (only while they're here: before 9/23 and after 11/22).
   [INVENTED — confirm]: every preference and reaction below. */
(() => {
  const G = window.FEMC_GAME_GIFTS;
  if (!G || !G.links) return;
  const L = G.links;
  const fix = v => JSON.parse(JSON.stringify(v).replace(/fifth grade/g, 'sixth grade'));
  const tierOf = (p, g) => (p.loved || []).includes(g) ? 'loved' : (p.liked || []).includes(g) ? 'liked' : (p.no || []).includes(g) ? 'no' : 'meh';
  function merge(ids) {
    const ps = ids.map(id => L[id]).filter(Boolean);
    const all = [...new Set(ps.flatMap(p => [...(p.loved || []), ...(p.liked || []), ...(p.no || [])]))];
    const out = { loved: [], liked: [], no: [], say: { loved: [], liked: [], meh: [], no: [] }, special: {} };
    all.forEach(g => {
      const ts = ps.map(p => tierOf(p, g));
      const t = ts.includes('loved') ? 'loved' : ts.includes('liked') ? 'liked' : ts.includes('no') ? 'no' : 'meh';
      if (t !== 'meh') out[t].push(g);
      const lines = ps.flatMap((p, i) => (ts[i] === t && p.say && p.say[g]) ? p.say[g] : []);
      if (lines.length) out.say[g] = lines;
      ps.forEach((p, i) => { if (ts[i] === t && p.special && p.special[g] && !out.special[g]) out.special[g] = p.special[g]; });
    });
    ['loved', 'liked', 'meh', 'no'].forEach(k => ps.forEach(p => out.say[k].push(...((p.say || {})[k] || []))));
    return fix(out);
  }
  const groups = { 'ken-koromaru': ['ken', 'koromaru'], 'fuuka-chenle': ['fuuka', 'chenle'], 'rio-saori': ['rio', 'saori'],
    'jaemin-sunoo': ['jaemin', 'sunoo'], trio: ['jay', 'niki', 'sunghoon'], hateclub: ['junkyu'] };
  Object.entries(groups).forEach(([id, ms]) => { if (!L[id]) L[id] = merge(ms); });
  // A Solstice-only line in Ken's reactions: Equinox's Ken is a year older everywhere they're shared.
  const T = (s, f, t) => ({ s, f, t });
  const N = n => ({ n });
  const MOM = (lines, gone) => ({ ifEvent: 'eqx-equinox', then: [{ ifEvent: 'eqx-1122', then: lines, else: gone || [] }], else: lines });

  L.chaewon ||= {
    loved: ['pocketwatch', 'notebook', 'daifuku'],
    liked: ['handcream', 'earcuff', 'coffeebeans', 'shortbread', 'ribbon'],
    no: ['huntgame', 'featherman', 'dogjerky'],
    say: {
      pocketwatch: [ { n: "Chaewon opened the lid and held it to her ear before she looked at the face, the way you'd check a sleeping baby was breathing.", sfx: 'click' },
        T('chaewon', 'surprised', "It loses time. A minute a day, it says. That's fine. I'll know exactly how much it's lost. That's better than a watch that lies."),
        T('chaewon', 'happy', "I'm going to wind it every night at the same time. That's a rule now. You made a rule. Thank you.") ],
      notebook: [ T('chaewon', 'happy', "A register. A real one. With a ribbon."),
        N("She was already writing in it, on the first page, in tidy capitals: five names, one under the other, and a line under them, and under the line, smaller, Solar's."),
        T('chaewon', 'neutral', "Different column. I told you. Don't argue with the book.") ],
      daifuku: [ T('chaewon', 'neutral', "Six. There are six in the box."),
        T('chaewon', 'happy', "Five and one. That's exactly right. You counted. You actually counted. Nobody counts for me."),
        N("She closed the lid very carefully, as if the number might fall out.") ],
      liked: [ [T('chaewon', 'happy', "For me? Okay. Thank you. I'm writing down that you did this. I write everything down."), T('chaewon', 'neutral', "That's a compliment. I promise.")],
        [T('chaewon', 'neutral', "{gift}. That's nice. That's really nice, Solar."), N("She held it with both hands, properly, the way she'd been taught in one life or another.")] ],
      meh: [ [T('chaewon', 'neutral', "Oh. Thank you. That's kind.")],
        [T('chaewon', 'neutral', "Thanks. I'll find somewhere for it. Somewhere I can see it.")] ],
      no: [ [T('chaewon', 'neutral', "...Thank you. I don't know what to do with it. I'll give it to someone who does. Is that a rule? I'm making it one.")] ]
    }
  };
  L.sakura ||= {
    loved: ['headphones', 'huntgame', 'tokencup'],
    liked: ['camera', 'mixcd', 'chocosticks', 'grapesoda', 'picktin'],
    no: ['castiron', 'sewingtin', 'poetry'],
    say: {
      headphones: [ T('sakura', 'surprised', "Closed-back. Oh. Oh no. These are the honest ones."),
        N("She put them on right there and stood very still with her eyes shut, listening to the arcade through them, and her whole face went soft in a way it never did when she was talking."),
        T('sakura', 'happy', "I can hear every mistake in this room. It's beautiful. Ladies and gentlemen, she's done it again.") ],
      huntgame: [ T('sakura', 'happy', "Four players. Four. I already know who. I already know who's going to die first, and it's going to be you, and I'm going to call it live."),
        T('sakura', 'neutral', "...Thank you. Really. Clear your weekend.") ],
      tokencup: [ { n: "She shook it once, next to her ear, the way a bartender checks a bottle.", sfx: 'coins' },
        T('sakura', 'happy', "Two hundred. That's one very good afternoon or two very bad ones. Let's find out which. You're first. I'm commentating.") ],
      liked: [ [T('sakura', 'happy', "And she comes in with {gift}. Nobody saw it coming. The crowd is me. The crowd approves.")],
        [T('sakura', 'neutral', "For me? Okay. That's going in the highlights. Thank you.")] ],
      meh: [ [T('sakura', 'neutral', "Oh. Thanks. That's a choice. I respect a choice.")],
        [T('sakura', 'neutral', "Thank you. I'll put it somewhere and remember who it's from. That's the important part.")] ],
      no: [ [T('sakura', 'neutral', "...Okay. On the record, I love you. Off the record, what is this."), T('sakura', 'happy', "Kidding. Mostly. Thank you.")] ]
    }
  };
  L.kazuha ||= {
    loved: ['poetry', 'bathsalts', 'sprayroses'],
    liked: ['darjeeling', 'succulent', 'handcream', 'ribbon', 'musclerub'],
    no: ['tokencup', 'consomme', 'huntgame'],
    say: {
      poetry: [ N("Kazuha opened it at the page with the penciled star and read the poem there without moving her lips, twice, and then closed the book on her finger to keep the place."), // Dec 13 2026 (Kat's answers) (American spelling)
        T('kazuha', 'neutral', "Somebody loved this one before me. You can tell from the star. I'll love it too. Then it's two of us. Thank you, Solar-ssi.") ],
      bathsalts: [ T('kazuha', 'happy', "Yuzu. For my feet. They've been confused all week. This will tell them where they are."),
        T('kazuha', 'neutral', "You noticed. Nobody notices feet. Thank you.") ],
      sprayroses: [ T('kazuha', 'surprised', "Oh. For me? After nothing? I haven't even danced."),
        N("She held them close to her face and breathed in, slowly, with her eyes closed, a long deliberate breath like the start of an exercise."),
        T('kazuha', 'happy', "I'll put them by the window. Where the light comes in first. They'll like that.") ],
      liked: [ [T('kazuha', 'happy', "{gift}. That's very kind. My body says thank you too. It's polite.")],
        [N("Kazuha bowed over it, a small exact bow, the kind she gave to her shoes."), T('kazuha', 'neutral', "Thank you, Solar-ssi.")] ],
      meh: [ [T('kazuha', 'neutral', "Thank you. I'll find a place for it.")],
        [T('kazuha', 'neutral', "Oh. That's nice. Thank you very much.")] ],
      no: [ [T('kazuha', 'neutral', "...Thank you. It's not quite me. I'll give it to Yunjin. She likes things that make noise.")] ]
    }
  };
  L.eunchae ||= {
    loved: ['camera', 'shibaplush', 'pudding'],
    liked: ['snowglobe', 'gelpens', 'grapesoda', 'foxstrap', 'daifuku'],
    no: ['castiron', 'gostones', 'fountainpen'],
    say: {
      camera: [ T('eunchae', 'surprised', "A real one! With film! You don't know what you got until you get it back!"),
        { n: "She wound it on at once and took a picture of Solar's face from about ten centimeters away, flash and all, and laughed at the noise it made.", sfx: 'click' },
        T('eunchae', 'happy', "Twenty-six left. I'm going to be so careful. I'm going to save them for the good ones.") ],
      shibaplush: [ T('eunchae', 'happy', "Its face! Look at its face! It knows what I did!"),
        N("She hugged it to her chest with both arms and rested her chin on its head and looked at Solar over it, very pleased."),
        T('eunchae', 'happy', "I'm naming him after you. No. After you, but secretly.") ],
      pudding: [ T('eunchae', 'happy', "The limited one! It's only on the shelf this month! I've walked past it every day!"),
        T('eunchae', 'neutral', "I'm going to eat it right now. In front of you. With the tiny spoon. Watch me.") ],
      liked: [ [T('eunchae', 'happy', "For me? Oh! Thank you! Sorry! Thank you!"), N("She took a picture of {gift} in her hands before she did anything else with it.")],
        [T('eunchae', 'happy', "You remembered I like things like this. Nobody remembers. Thank you, Solar.")] ],
      meh: [ [T('eunchae', 'neutral', "Oh, thank you! I'll keep it safe.")],
        [T('eunchae', 'neutral', "Thank you. That's really nice. Sorry, I don't know what to say. Thank you.")] ],
      no: [ [T('eunchae', 'neutral', "Oh. Um. Thank you. I think this is a grown-up present. I'll give it to Yunjin-unnie. She'll know what it's for.")] ]
    }
  };

  L['parents-runners'] ||= {
    loved: ['fountainpen', 'notebook', 'sprayroses'],
    liked: ['coffeebeans', 'shortbread', 'handcream', 'snowglobe', 'pocketwatch'],
    no: ['huntgame', 'tokencup', 'grapesoda'],
    say: {
      fountainpen: [ T('jaesang-runners', 'surprised', "A fountain pen. Repaired. Somebody looked after this for years."),
        { n: "He uncapped it and wrote a single line on the back of his hand, testing the nib, and looked at it: her name, in his tidy engineer's capitals.", sfx: 'scratch' },
        T('jaesang-runners', 'neutral', "...I'll write the plan with it. It'll be a better plan. Thank you, Solar.") ],
      notebook: [ T('jaesang-runners', 'neutral', "Not graph paper."),
        N("He opened it to the blank first page and looked at it for a long time, as if it were a window."),
        T('jaesang-runners', 'happy', "I don't know what you write in a notebook with no lines. I'll find out. That's the point, isn't it.") ],
      sprayroses: [ MOM([T('solji-runners', 'happy', "Oh, sweetheart. Oh, these smell like your halmeoni's garden. Exactly. How did you know."), N("Solji held them against her yellow coat and didn't let Jaesang carry them, not even for a minute.")],
          [T('jaesang-runners', 'neutral', "...Her favorite. You knew that. Of course you knew that."), N("He held them very carefully, the way you'd hold something for someone who'd stepped out of the room for a moment, and didn't put them down.")]) ], // Dec 13 2026 (Kat's answers) (American spelling)
      liked: [ [T('jaesang-runners', 'neutral', "For us? Thank you. That's very thoughtful."), MOM([T('solji-runners', 'happy', "He means he loves it. He says thoughtful when he means love.")])],
        [T('jaesang-runners', 'happy', "{gift}. Good. That's good. I'll put it on the list of good things. It's a short list this year. It just got longer.")] ],
      meh: [ [T('jaesang-runners', 'neutral', "Thank you, Solar. That's kind of you.")],
        [MOM([T('solji-runners', 'neutral', "Thank you, sweetheart. We'll find a place for it.")], [T('jaesang-runners', 'neutral', "Thank you. I'll find a place for it. Somewhere she'll see it.")])] ],
      no: [ [T('jaesang-runners', 'neutral', "...I don't think I know what this is for. I'll learn. Or I'll give it to someone younger. Thank you anyway.")] ]
    }
  };
  L['parents-strangers'] ||= {
    loved: ['gostones', 'castiron', 'daifuku'],
    liked: ['darjeeling', 'coffeebeans', 'bathsalts', 'handcream', 'sunflowers'],
    no: ['liptint', 'romancemanga', 'huntgame'],
    say: {
      gostones: [ { n: "Taejoon lifted the lid of one bowl and put his fingers in among the white stones and let them run through, clicking, like rain on a roof.", sfx: 'rattle' },
        T('taesang-strangers', 'neutral', "Clamshell. Real. My father had a set like this. He never let me touch it."),
        T('taesang-strangers', 'neutral', "...Sit down. You're playing. Black goes first. You're black. Don't argue.") ],
      castiron: [ MOM([T('miyeon-strangers', 'neutral', "Forty years of somebody's breakfasts. Good. I don't trust a new pan. A new pan hasn't learned anything."), T('miyeon-strangers', 'neutral', "Your father's going to try and cook in it. Don't let him.")],
          [T('taesang-strangers', 'neutral', "...She'd like this. She doesn't trust a new pan."), T('taesang-strangers', 'neutral', "I'll season it. I'll learn how. It'll be ready when she's back.")]) ],
      daifuku: [ T('taesang-strangers', 'neutral', "A whole strawberry. In each one. That's excessive."),
        N("He ate one in two bites and reached for a second and stopped himself and closed the box and then opened it again."),
        T('taesang-strangers', 'neutral', "They don't keep. That's what it says. So we have to eat them. That's just the rules.") ],
      liked: [ [T('taesang-strangers', 'neutral', "Hm. {gift}. Good."), N("From him, that was a speech.")],
        [MOM([T('miyeon-strangers', 'neutral', "You spent money on us. You shouldn't. Thank you.")], [T('taesang-strangers', 'neutral', "You shouldn't spend money on us. ...Thank you.")])] ],
      meh: [ [T('taesang-strangers', 'neutral', "Thank you.")],
        [MOM([T('miyeon-strangers', 'neutral', "Thank you, Solar-ya. Put it by the door, we'll take it home.")], [T('taesang-strangers', 'neutral', "Thank you. Put it by the door.")])] ],
      no: [ [T('taesang-strangers', 'neutral', "...What is it."), T('taesang-strangers', 'neutral', "Don't explain. It's fine. Thank you. I'll give it to the boy.")] ]
    }
  };
  L['parents-hoax'] ||= {
    loved: ['notebook', 'pencil', 'shortbread'],
    liked: ['coffeebeans', 'darjeeling', 'handcream', 'omamori', 'snowglobe'],
    no: ['huntgame', 'tokencup', 'liptint'],
    say: {
      notebook: [ T('kim-dad', 'surprised', "Leather. For the signs. Oh, this is much better than mine. Mine's from a bank."),
        N("He opened it and wrote, on the first page, very carefully, *Naganaki Shrine, the founding*, and then stopped and looked at it with enormous satisfaction."),
        T('kim-dad', 'happy', "I'm starting again. Properly. Thank you, sweetheart.") ],
      pencil: [ T('kim-dad', 'happy', "Metal. Knurled. You can feel every letter with this. You can feel the sign go in."),
        MOM([T('kim-mom', 'neutral', "He's going to lose it in a week. Get him a string for it. I'm serious.")]) ],
      shortbread: [ MOM([T('kim-mom', 'happy', "The tin. You know I keep the tins. Thirty years of tins, in Seoul, in the hall cupboard, your father's always complaining."), T('kim-mom', 'neutral', "Thank you, Solar. I'll eat one. The rest are for the tin.")],
          [T('kim-dad', 'neutral', "...She keeps the tins. Did you know? Thirty years of tins in the hall cupboard."), T('kim-dad', 'neutral', "I'll keep this one for her. We'll eat them together.")]) ],
      liked: [ [T('kim-dad', 'happy', "For us? You didn't have to. Thank you, sweetheart."), MOM([T('kim-mom', 'neutral', "She did have to. She's a good girl. Say thank you properly.")])],
        [T('kim-dad', 'neutral', "{gift}. Look at that. I'm writing down that you gave us this. Today's date. There.")] ],
      meh: [ [T('kim-dad', 'neutral', "Thank you. That's very kind.")],
        [MOM([T('kim-mom', 'neutral', "Thank you. Don't spend your money on us. Spend it on lunch.")], [T('kim-dad', 'neutral', "Thank you. Don't spend your money on us. Your mother would say spend it on lunch.")])] ],
      no: [ [MOM([T('kim-mom', 'neutral', "...Solar. What is this. No. Don't tell me. I'll pretend I know.")], [T('kim-dad', 'neutral', "...I don't know what this is. I'll ask your mother when she's back. She'll know.")])] ]
    }
  };

  L.mrsoka ||= {
    loved: ['sewingtin', 'darjeeling', 'castiron'],
    liked: ['sprayroses', 'shortbread', 'succulent', 'daifuku', 'pocketwatch'],
    no: ['omamori', 'dogjerky', 'camera'],
    say: {
      sewingtin: [ T('mrsoka', 'happy', "Oh, my dear. Oh, look at the thimbles. Brass. Somebody's mother had these."),
        N("She lifted out a wooden spool of red silk with two gloved fingers and held it up to the light, and turned it, and the thread caught and shone."),
        T('mrsoka', 'neutral', "There's nothing in this world that can't be mended, if you've the thread for it. I'll find a use for every inch. I always do.") ],
      darjeeling: [ T('mrsoka', 'happy', "First flush. Gone by June, they say. Isn't that sad. Isn't that lovely."),
        T('mrsoka', 'neutral', "I'll make a pot for the house. Everyone gets a cup. Everyone who comes. You'll have the first, of course. I remember how you take it.") ],
      castiron: [ N("She took the pan in both gloved hands and weighed it, and something in her face went very still and very pleased, the look of a woman meeting an old friend."),
        T('mrsoka', 'neutral', "Forty years of somebody's breakfasts. It remembers them all, you know. Iron remembers. That's why it's good."),
        T('mrsoka', 'happy', "I'll make you something in it. Something you'll want to come back for.") ],
      omamori: [ N("Mrs. Oka didn't take it. She looked at the little red bag in Solar's palm for a long moment with her smile exactly where it had been, and then she put her gloved hands together in her apron, and kept them there."),
        T('mrsoka', 'neutral', "That's very sweet, dear. You keep it. A girl your age should carry one. I've never had much luck with charms."),
        N("She went to see to the kettle. {_It hadn't been on._}") ],
      dogjerky: [ T('mrsoka', 'neutral', "Oh. For the dogs? That's kind. Dogs never like me, dear. Never have. I'll give it to the boy with the white one. He'll know what to do.") ],
      camera: [ T('mrsoka', 'neutral', "A camera. Oh, I don't photograph well. Never have. Always come out {%a little wrong%}."),
        T('mrsoka', 'happy', "You take it, dear. Take pictures of your friends. That's what they're for. Not of old ladies in kitchens.") ],
      liked: [ [T('mrsoka', 'happy', "For me? You shouldn't have. You should, of course. Thank you, dear. Sit, sit, I'll put the kettle on.")],
        [T('mrsoka', 'neutral', "{gift}. How thoughtful. I'll put it where everyone can see it. A house likes to be given things. It remembers who.")] ],
      meh: [ [T('mrsoka', 'neutral', "Thank you, dear. That's very kind.")],
        [T('mrsoka', 'neutral', "Isn't that nice. Thank you. I'll find a home for it. I always find homes for things.")] ],
      no: [ [T('mrsoka', 'neutral', "...Thank you, dear. I'll put it by the door. Someone will want it. Someone always does.")] ]
    }
  };
})();

/* ── First texts after rank 1 (Nov 27 2026 sweep) ──
   The quietest threads (LE SSERAFIM's four had none at all; Aigis, Danielle, Mark, the duos and groups one or two all year)
   get a text a day after their first rank, reacting to the scene, never to a choice in it (core.js afterRank). Solar texts
   in lowercase. [INVENTED — confirm]: the texts' contents. */
(() => {
  const X = (window.FEMC_GAME_LINK_EXTRAS ||= {});
  const ar = (id, n, t) => { const x = (X[id] ||= {}); x.afterRank = { ...(x.afterRank || {}), [n]: t }; };
  const M = (from, t) => ({ from, t });
  const R = (link, t, notes, then) => ({ t, link, notes, then });
  ar('chaewon', 1, { slot: 'late', msgs: [M('chaewon', 'Home?'), M('chaewon', "Say yes. I'm not sleeping till I've counted you.")],
    reply: [R('chaewon', 'yes. door locked. counted', 3, [M('chaewon', 'Good. Five and one.'), M('chaewon', 'Goodnight, Solar.')]),
      R('chaewon', 'almost. two minutes', 2, [M('chaewon', "I'll wait two minutes."), M('chaewon', "I'm actually waiting. I'm looking at the clock.")])] });
  ar('sakura', 1, { slot: 'evening', msgs: [M('sakura', 'post-match report: the kid with the jump won four more rounds after you left'), M('sakura', 'he credits you. I credit the jump')],
    reply: [R('sakura', 'tell him i said good jump', 3, [M('sakura', 'already did. he bowed. ladies and gentlemen')]),
      R('sakura', 'did you commentate all four', 2, [M('sakura', 'obviously. somebody has to say what happened')])] });
  ar('kazuha', 1, { slot: 'evening', msgs: [M('kazuha', 'The cat sat on the stone next to mine today. The one you had.'), M('kazuha', 'I think he was keeping it warm for you. Or he was just sitting. With cats you never know.')],
    reply: [R('kazuha', 'tell him thank you', 3, [M('kazuha', 'I did. He blinked. That means you are welcome.')]),
      R('kazuha', 'tell him i’m coming back', 2, [M('kazuha', 'He knows. He decided already. I don’t make the rules. He does.')])] });
  ar('eunchae', 1, { slot: 'evening', msgs: [M('eunchae', 'look!!'), M('eunchae', '[photo: the departure board at Port Island Station, from underneath, and the edge of somebody’s sleeve]'), M('eunchae', 'that’s your sleeve!! you’re in it. you’re in my collection now. sorry')],
    reply: [R('eunchae', 'send me that', 3, [M('eunchae', 'already did!! twice!! in case')]),
      R('eunchae', 'just my sleeve?', 2, [M('eunchae', 'next time all of you!! i’m saving a frame')])] });
  ar('aigis', 1, { slot: 'late', flag: 'eqx-aigis-log', msgs: [M('aigis', 'The file is open. Nothing new tonight.'), M('aigis', 'I am telling you anyway, as agreed. Nothing new is also a reading.')],
    reply: [R('aigis', 'thank you. keep telling me', 3, [M('aigis', 'I will. Every night. Goodnight, Solar-san.')]),
      R('aigis', 'go rest, aigis', 2, [M('aigis', 'I do not rest. I am on the roof. It is a very restful roof.')])] });
  ar('danielle', 1, { slot: 'evening', msgs: [M('danielle', 'you left at 5:52. through the gate. no looking back'), M('danielle', "that's a compliment. most people look back")],
    reply: [R('danielle', 'i was coming back tomorrow', 3, [M('danielle', "I know. I'm counting on it. I'm saving your seat")]),
      R('danielle', 'you watched me leave??', 2, [M('danielle', "I watch everyone leave. You're my favorite one to watch come back")])] });
  ar('mark', 1, { slot: 'late', msgs: [M('mark', 'hey sol'), M('mark', 'hung the coat on the radiator. still wet. it’s fine. it’s a coat thing')],
    reply: [R('mark', 'its a little weird mark', 3, [M('mark', 'it’s a lot weird'), M('mark', 'thanks for not saying that at the piano tho')]),
      R('mark', 'buy a new coat', 2, [M('mark', 'can’t. it’s my coat. you get it')])] });
  ar('jaemin-sunoo', 1, { slot: 'late', msgs: [M('jaemin', 'final score: 61. the machine has no soul'), M('sunoo', 'he means thank you for coming. he’s very proud of the 61')],
    reply: [R('jaemin-sunoo', 'it was at least a 90', 3, [M('jaemin', 'SEE. she gets it'), M('sunoo', 'we’re framing it')]),
      R('jaemin-sunoo', 'same booth next week?', 2, [M('jaemin', 'it’s our booth. it’s always our booth')])] });
  ar('trio', 1, { slot: 'late', flag: 'eqx-trio-phone', msgs: [M('jay', 'niki made it home. sunghoon made it home. i made it home'), M('niki', 'phone is at 100% noona. like you said')],
    reply: [R('trio', 'good. keep it there', 3, [M('niki', 'yes ma’am'), M('sunghoon', 'he’s going to say yes ma’am to everything now. thanks')]),
      R('trio', 'who finished the third bowl', 2, [M('jay', 'niki'), M('sunghoon', 'niki'), M('niki', 'it was getting cold. it was a rescue')])] });
  ar('hateclub', 1, { slot: 'evening', msgs: [M('junkyu', 'thank you for coming to the club meeting'), M('hyunsuk', 'it wasn’t a meeting. we lost at everything'), M('junkyu', 'that’s what the meetings are')],
    reply: [R('hateclub', 'best meeting ive been to', 3, [M('jaehyuk', 'That’s very kind. Junkyu’s writing it down.'), M('junkyu', 'that’s one')]),
      R('hateclub', 'same time next week?', 2, [M('hyunsuk', 'every week. that’s the club')])] });
  ar('fuuka-chenle', 1, { slot: 'late', msgs: [M('chenle', 'callout test. reply with one word'), M('fuuka', 'It’s for science. Sorry.')],
    reply: [R('fuuka-chenle', 'here', 3, [M('chenle', 'PERFECT. that’s the one'), M('fuuka', 'Thank you. Goodnight, Solar-chan.')]),
      R('fuuka-chenle', 'its 1am chenle', 2, [M('chenle', 'that’s four words. fail'), M('fuuka', 'He’s writing it down. Go to sleep.')])] });
})();
