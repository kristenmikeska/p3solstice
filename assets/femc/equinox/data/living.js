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
       no phone; she writes on blue cards, so she gets nothing here, and an invite field would override that null).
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
              { n: "She said go and he went, the boards drumming, the kids scattering and shrieking, a grandfather lifting his stool out of the way without looking up. He touched the last post and turned and came back with his whole face in it, and the water touched the third post two seconds after he crossed the tape." },
              { s: 'akihiko', f: 'happy', t: "Two seconds. Two. I'll take it. Tell me the time again. Say it slower." },
              { ifRoute: 'romance', then: [{ n: "She said it slower. He took the watch back and his fingers stayed on hers a moment longer than it needed, sweaty and warm, and he looked at her instead of the number." }] }
            ] },
            { t: "Run it with me.", notes: 2, then: [
              { n: "She ran it with him. He let her stay level until the last post and then didn't, and she lost by a body length and the tide beat them both, and he laughed so hard at the third post that he had to sit down on the boards." },
              { s: 'akihiko', f: 'happy', t: "Didn't make it. Neither of us. Good. Next year." }
            ] },
            { t: "(Don't look at the water. Look at the families.)", notes: 2, then: [
              { n: "She timed him without watching the sea at all. She watched the kids with their nets and the old men and a girl asleep on her father's shoulder with her mouth open, and when he came back, panting, he followed where she was looking and was quiet for a second." },
              { s: 'akihiko', f: 'neutral', t: "...Yeah. That's what I'm running for. I don't say it. I'm saying it." }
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
            { s: 'akihiko', f: 'sad', t: "...He'd have said it's just a date. He'd have said get inside." }
          ] },
          { choose: [
            { t: "And this year?", notes: 3, then: [
              { s: 'akihiko', f: 'neutral', t: "This year I'm going to keep track of every day. Not the times. The days." },
              { ifRoute: 'romance', then: [
                { n: "He said it to the street, and then he turned and said it again to her, quieter, and she put her head on his shoulder, and his hand came up to the back of her head very lightly, and stayed, and the kite on the wire lifted and fell." }
              ], else: [
                { n: "He said it to the street, and knocked his can against hers, and that was the whole speech, and it was a good one." }
              ] }
            ] },
            { t: "(Drink the soup. Sit in the light with him.)", notes: 2, then: [
              { n: "They drank the soup and didn't talk, and the corn sank to the bottom of the cans the way it always did so you had to tap it out, and he showed her the trick, two knocks on the base and tip, as if he'd been waiting all year to teach somebody something that small." }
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
          { s: 'shinjiro', f: 'neutral', t: "...I do know why. Eat." },
          { n: "He put the bowl in front of her and stood with his back against the counter with his own, not sitting, the way he always ate, as if he might have to leave. The mochi stretched. The broth was clean and hot and tasted of the sea, and of somebody being careful." },
          { choose: [
            { t: "Make hers next year.", notes: 3, then: [
              { s: 'shinjiro', f: 'neutral', t: "...Next year." },
              { n: "He said it like a word he was testing to see if it'd hold his weight. Then he sat down, finally, on the stool across from her, and ate the rest sitting." },
              { ifRoute: 'romance', then: [{ n: "When she got up to wash the bowls he caught her wrist, not hard, and took the bowl out of her hand, and said *I'll do it*, and didn't let go of her wrist for a while after the bowl was in the sink." }] }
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
        ask: "I'm going to the Strip for the soba. Twenty-three portions. I need five more people and one of them should be you.", yes: 'yes. ill bring four', ok: "Two o'clock, at the door. Coats. Gloves. Six of us, or nobody goes.", sorry: 'cant today, im so sorry', no: "Understood. I'll take Yukari. She'll complain the entire way.",
        scene: [
          { n: "They went in six, because that was the rule now, and the rule was Mitsuru's, and she kept it as if her own life were the one in the balance: Mitsuru at the front with a list, Solar beside her, Ken and Koromaru, and Junpei and Fuuka at the back carrying the empty bags." },
          { n: "The Strip on the last afternoon of the year was half shut and half frantic. The noodle shop at the end had a queue out the door of people buying soba for the night, and the old man behind the counter was wrapping bundles in paper as fast as his hands would go, and Mitsuru stood in the queue with her list like a woman at a shareholders' meeting." },
          { s: 'mitsuru', f: 'neutral', t: "Toshikoshi soba. You eat it before midnight, so that the year's troubles are cut off with the noodles. It's a superstition. I've eaten it every year of my life." },
          { s: 'mitsuru', f: 'sad', t: "I'd like very much for it to work this once." },
          { n: "She said it to the list. Then she ordered twenty-three portions, and the old man looked at her, and at the six of them, and at the dog, and added a twenty-fourth bundle to the pile without being asked." },
          { choose: [
            { t: "It'll work. We'll all eat it. Every one.", notes: 3, then: [
              { s: 'mitsuru', f: 'neutral', t: "...Every one. Yes. I'll make sure of it." },
              { n: "On the walk back she gave Solar the list to hold, the one with every name on it, and Solar carried it home in her glove, and Mitsuru looked over at it at every corner, and said nothing." }
            ] },
            { t: "(Carry the heaviest bag. Walk on her street side.)", notes: 2, stat: { kindness: 1 }, then: [
              { n: "She took the heaviest bag and walked on the street side of her, between Mitsuru and the road, the way somebody had walked between Mitsuru and the road her whole life for money. Mitsuru noticed. She didn't say anything. Halfway home she took the other handle of the bag, and they carried it together." }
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
      ask: ["This evening, the roof. I would like your company. I have practised saying that.", "Will you come up to the roof this evening? There is nothing wrong. That is the reason.", "This evening. The roof. I have brought up a second chair."],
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
          { s: 'aigis', f: 'neutral', t: "Every window in this house has someone behind it tonight. I have counted them four times. I wished to count them a fifth time with someone, so that it would not only be me who knows." },
          { s: 'aigis', f: 'neutral', t: "That is a strange thing to want. I am told it is a human thing to want." },
          { n: "She pointed, one by one. Junpei's, with the television flickering. Ken's, dark, and a dog-shaped lump on the sill inside it. The lounge, with the mothers in it. The kitchen, where somebody had left the light on over the stove." },
          { choose: [
            { t: "(Count them with her, out loud.)", notes: 3, then: [
              { n: "She counted out loud with her, every window, every name, and Aigis said each number a half-beat after her, as if checking her against it, and when they got to the end she said the total, and Aigis said it too, at the same time." },
              { s: 'aigis', f: 'happy', t: "Correct. It is correct. I will tell you every year." }
            ] },
            { t: "You forgot one. Yours.", notes: 3, then: [
              { s: 'aigis', f: 'surprised', t: "...Mine is dark. I am not in it." },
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

  put('ken-koromaru', {
    invite: {
      ask: ["Are you free? Koromaru brought me your shoe. I think that means come to the playground.", "My school finished early. We're at the shrine. Koromaru has the ball.", "Koromaru is sitting by the gate looking at the road. I think he's waiting for you.", "Are you busy? I'm not. I did my homework already. All of it."],
      ok: ["Thank you! He heard me say your name. He's already wagging.", "We'll wait at the swings."],
      no: ["That's okay. I'll tell him.", "Okay. Koromaru says next time. He didn't say it. But he would."]
    },
    dayInvite: {
      ask: ["Will you come to the playground later? Koromaru learned something. I won't say what.", "Later, at the shrine? I'll bring the ball. Koromaru will bring Koromaru.", "Are you free later? I want to show you something Koromaru does now."],
      ok: ["Thank you! We'll be at the swings.", "Okay! I'll tell him."],
      no: ["That's okay.", "Okay. Next time."],
      sad: ["Koromaru sat by the gate again. I told him you were busy. He understood. He's very understanding.", "We'll be at the playground anyway. Just so you know where."]
    },
    summerHome: { area: 'shrine', spot: 'Playground', slot: 'after', days: ALL,
                  hint: 'Summer break: every day at the Naganaki playground, in the shade of the big tree, one boy, one dog, one ball.' },
    winterHome: { area: 'shrine', spot: 'Playground', slot: 'after', days: ALL,
                  hint: 'Winter break: the Naganaki playground in the daytime, frost on the slide, Koromaru in a scarf.' },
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
              { s: 'ken', f: 'happy', t: "It's flying. He's got one. Koromaru, look. That's yours." }
            ] },
            { t: "Then make one for you too.", notes: 3, then: [
              { s: 'ken', f: 'surprised', t: "For me? I'm... I'm almost too old." },
              { n: "She tore the other half of the bag and they painted it together on the bench, badly, with Koromaru's nose in the paint, and Ken painted the eyes very carefully, the same as his mother used to, he said, and then didn't say anything else about her, and didn't need to." }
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
      sad: ["We saved three recordings for you. That's alright. I've labelled them.", "fuuka keeps a chair for you. i keep telling her you'll come. you'll come"]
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
          { n: "They sat her between them and gave her a pair of headphones and pressed record, and the town came in: the station announcements far off, a scooter, the temple a few streets over testing its bell once for tonight, a woman calling a child in, the vending machine on the corner humming its one note. Hers too. Her breathing, close, on the tape." },
          { choose: [
            { t: "(Say something into the microphone, for next year.)", notes: 3, then: [
              { n: "She leaned in and said it quietly, not to them, to the tape, to whoever listened to it next December: *we were here. all of us. it was a good afternoon.* Fuuka put a hand over her mouth. Chenle looked at the monitor for a long time." },
              { s: 'chenle', f: 'neutral', t: "...ok. that's the best one. that's the best one we have. i'm putting it first." }
            ] },
            { t: "(Say nothing. Just listen, the whole hour.)", notes: 2, then: [
              { n: "She said nothing. None of them did, for an hour. At the end Fuuka pressed stop and wrote the date in the notebook and, under it, after a moment, *three of us*, and underlined it twice." }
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
              { n: "She tried. Nine of them went past her like they'd been fired. The tenth she got a racket on by pure terror, and it went up, and up, and came down on Rio's side of the net, on the line, and the old men on the next court stopped playing and applauded, slowly, very seriously." },
              { s: 'rio', f: 'happy', t: "...ONE. Shaved ice. I'm buying. I'm not crying. Saori, I'm not crying." }
            ] },
            { t: "(Swap. Make Saori play one.)", notes: 3, then: [
              { n: "She handed the racket to Saori through the fence. Saori looked at it like a live fish. Then she came round, and stood on the baseline in her sandals, and Rio served, gently, much more gently than she had to Solar, and Saori hit it straight back past her with her eyes shut." },
              { s: 'saori', f: 'happy', t: "...Oh. That's twice now. In two years." },
              { s: 'rio', f: 'flustered', t: "Write it down. Somebody write it down." }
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
      '5/4': { rank: 2, slot: 'evening', title: 'greenery day', place: 'Iwatodai Dorm · Roof', time: 'Evening', bg: 'iwatodaidorm-roof-evening', music: 'tender',
        ask: "holiday. everyone's at the mall. i'm on the roof with two ciders and nothing to do. come do nothing", yes: 'coming. dont drink mine', ok: "already opened yours. it's fine. it's better open", sorry: "can't tonight. sorry", no: "ok. i'll drink both. it's a holiday",
        scene: [
          { n: "Somebody had planted the roof's planters in April and nobody had admitted to it, and now on Greenery Day they'd come up, a row of little green shoots in each box that might be tomatoes or might be weeds, and Haechan was sitting on the edge of the biggest one with two bottles of cider sweating beside him and his feet up on the rail." },
          { s: 'haechan', f: 'neutral', t: "Greenery Day. I looked it up. You're meant to appreciate nature. I'm appreciating it. That's a plant. I think." },
          { n: "He held out the cider without looking at her, the cap already off, and she took it, and sat down next to him on the edge of the planter, and the town went orange below them, the river, the station, the strip, and the bay going pink at the far end." },
          { s: 'haechan', f: 'neutral', t: "In Syracuse it'd still be snowing, probably. In Incheon it'd be the yellow dust. Here it's just. Nice. I don't trust it. I'm going to sit here and not trust it with you." },
          { choose: [
            { t: "(Sit closer. Don't say anything.)", notes: 3, then: [
              { n: "She moved over until their shoulders were touching. He didn't look at her. He moved his foot on the rail so it was against hers, and they watched the light go off the bay, and neither of them said anything for a long time, and it was the best conversation they'd had all week." },
              { ifRoute: 'romance', then: [{ n: "When the light was all the way gone he turned his head and put his mouth against her hair, just there, not a kiss, a place to rest, and said into it, *see. nice*, like he'd won an argument." }] }
            ] },
            { t: "Trust it a little. For tonight.", notes: 3, then: [
              { s: 'haechan', f: 'happy', t: "...For tonight. Ok. A little. Don't tell anyone." },
              { n: "He clinked his bottle against hers, and drank, and made a face, because it had gone warm, and laughed at the face he'd made, and for one evening the roof was just a roof." }
            ] },
            { t: "(Name the plants. Make them all up.)", notes: 2, stat: { charm: 1 }, then: [
              { n: "She named them. Every one, with great authority. *That's a Junpei. That's a small Mitsuru. That one's you, it's leaning.* He laughed so hard he had to put the bottle down, and then he named one after her, the smallest one at the end, and said it was going to be the tallest by summer, wait and see." }
            ] }
          ] }
        ] },
      '1/1': { rank: 6, slot: 'evening', title: 'the first night of the year', place: 'Iwatodai Dorm · Laundry Room', time: 'Night', bg: 'iwatodaidorm-laundryroom-night', music: 'tender',
        ask: "first night of the year. laundry room. i made tea. it's bad tea. come", yes: 'coming. its always bad tea', ok: "it's worse this time. i'm proud of it", sorry: "can't tonight. im sorry", no: "ok. happy new year. i'll be down here. i'm always down here",
        scene: [
          { n: "The laundry room was warm because somebody had run the dryer empty to make it warm, and that somebody was sitting on top of it in a sweater with two mugs, his heels knocking against the door, and the little window behind him black and cold and full of the reflection of the room." },
          { s: 'haechan', f: 'neutral', t: "First night of the year. Somebody told me once whatever you do the first night, you do all year. So." },
          { s: 'haechan', f: 'neutral', t: "So I'm sitting here. And you're coming in. That's the year." },
          { n: "He gave her the tea. It was bad. It was barley tea made with too much barley, and he watched her drink it with great interest, and when she made the face he wanted, he looked pleased with himself, and moved over on the dryer to make room." },
          { choose: [
            { t: "Then I'm sitting here all year.", notes: 3, then: [
              { ifRoute: 'romance', then: [
                { n: "She climbed up next to him. He put his arm round her without making anything of it, the way he did it in other lives on other back steps, and she put her head on his shoulder, and the dryer ticked under them as it cooled, and he said *good* into her hair, and nothing else, because nothing else was needed." }
              ], else: [
                { n: "She climbed up next to him. He knocked his mug against hers. The dryer ticked under them as it cooled. *Good*, he said. *That's settled, then.*" }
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
      '5/4': { rank: 2, title: 'shadows', place: 'Port Island · Seaside Park', time: 'Daytime', bg: 'port-island-seaside-park', music: 'day',
        ask: "greenery day. the trees in seaside park have leaves now. i want to film their shadows. come be in the shadows", yes: 'ok. in the shadows', ok: "two. don't wear white, it blows out", sorry: "cant today. sorry", no: "ok. i'll send you the tape",
        scene: [
          { n: "Seaside Park had filled with families for the holiday, picnic sheets under every tree, and Minji had found the one row of trees nobody was sitting under, along the path by the wall, and set up her camera on a little tripod facing not the trees but the ground." },
          { s: 'minji', f: 'neutral', t: "Leaf shadows. On the path. When the wind goes, they all move together. Like water. I've been filming it for a week. It's never the same twice." },
          { s: 'minji', f: 'neutral', t: "In Syracuse the trees don't have leaves till May. I used to wait for this. I'd forgotten I used to wait for it." },
          { n: "She had her eye to the viewfinder. She didn't look up. She said *walk through it*, and Solar did, slowly, down the path through the moving shadows, and back, and Minji said *again*, and *slower*, and *don't look at me*, and *ok*, very softly, at the end." },
          { choose: [
            { t: "Let me film you.", notes: 3, then: [
              { s: 'minji', f: 'surprised', t: "...Nobody films me. That's not how it works." },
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
              { s: 'hyein', f: 'happy', t: "RIGHT? It's terrible. It's so terrible. I love it." },
              { n: "She bought it. She made Solar put it in for her, right there in the shop, in front of the mirror, and Solar did it gently, not pulling, and Hyein watched her do it in the glass and didn't say anything, and her eyes were very bright, and the dragonfly bobbed." }
            ] },
            { t: "(Buy her the red one. Put it in yourself.)", notes: 3, stat: { kindness: 1 }, then: [
              { n: "She bought the red camellia and turned Hyein round by the shoulders and put it in, carefully, behind her ear, and Hyein stood very still for it." },
              { s: 'hyein', f: 'sad', t: "...You didn't pull. She always pulled." },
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
      no: ["ok. office hours are cancelled. tragic", "ok. we'll sing your song without you. badly"]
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
              { n: "She went up the tallest ladder with the last lantern while both of them held it and argued about who was holding it better, and hung it at the top of the torii, and from up there she could see the whole hill and the bay, and the two of them below looking up at her, and the light just starting to change." },
              { s: 'sunoo', f: 'happy', t: "That one's yours. Tonight, when they're lit. That one's yours. We'll know." }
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
          { s: 'jungwon', f: 'neutral', t: "...That's not about the clothes. I know that. Hold that corner." },
          { n: "She held the corner. They did one, slowly, following the book, and it came out crooked, and he looked at it for a long moment and then unfolded it and started again without a word, and the second one came out right, and he let out a breath as if he'd been holding it since April." },
          { choose: [
            { t: "(Fold one wrong on purpose. Make him laugh.)", notes: 3, stat: { charm: 1 }, then: [
              { n: "She folded the next one into a perfect small square, collar out, sleeves tucked in like a parcel, and held it up. He looked at it. He looked at her. And he laughed, out loud, on the roof, surprised into it, his hand over his mouth, and couldn't stop." },
              { s: 'jungwon', f: 'happy', t: "That's not in the book. That's not anywhere. Do another one." }
            ] },
            { t: "It's alright if one's creased.", notes: 3, then: [
              { s: 'jungwon', f: 'sad', t: "...Is it?" },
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
          { n: "He put it in. The claw went down slow and sure over a pink rabbit with one ear inside out, and took it by the inside-out ear, and lifted, and swung, and everyone in the row leaned with it like a crowd at a horse race." },
          { choose: [
            { t: "(Put your hand on his back. Don't say anything.)", notes: 3, then: [
              { n: "She put her hand flat on his back between his shoulders. He went very still under it. The claw opened. The rabbit dropped. Into the chute. Cherry screamed. Jay said a word in Korean that made Jungwon close his eyes." },
              { s: 'jihoon', f: 'happy', t: "...Next year's good. You heard it. Everyone heard it. It's on the record." },
              { ifRoute: 'romance', then: [{ n: "He gave her the rabbit without looking, shoved it into her arms, and then while everybody was shouting he kissed the side of her head, fast, and pretended he hadn't, and Cherry saw, and said nothing, which was its own miracle." }] }
            ] },
            { t: "(Look away. Let him have it to himself.)", notes: 2, then: [
              { n: "She looked away, at Cherry, who was looking away too, at Jungwon, who was watching the claw with the council face. They heard it before they saw it: the thump in the chute, and then Jihoon, very quietly, *oh*, like somebody had handed him something he hadn't asked for." }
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
        ask: "jay's making tteokguk. you can't eat new year's without it. it's a rule. guesthouse kitchen. we're six with you", yes: 'coming. ill bring a coat', ok: "good. jungwon's walking you over. he insisted. he's already outside", sorry: "can't tonight. sorry", no: "ok. jay's putting yours in a box. he says it's not the same. it isn't",
        scene: [
          { n: "The guesthouse kitchen was small and too bright and full of steam, and Jay was at the stove with a wooden spoon and an apron tied the way he tied it, and Niki was slicing rice cakes into thin ovals at the counter with enormous concentration, and Sunghoon was sitting on the counter watching both of them like a supervisor nobody had hired." },
          { s: 'jay', f: 'neutral', t: "Rice cake soup on the new year. You eat it, you're a year older. That's how it works at home. Both homes. It's the one thing that's the same in both." },
          { s: 'niki', f: 'happy', t: "So if you don't eat it you stay the same age forever. I'm not eating it. I'm staying this age forever." },
          { s: 'sunghoon', f: 'neutral', t: "He's eating it. He's had two." },
          { n: "Jay ladled it out into six bowls, the broth clear and the egg ribboned through it and the seaweed on top, and Jungwon took his to the window and stood there with it, watching the street, the way he did now, and nobody said anything about that." },
          { choose: [
            { t: "(Eat it. Ask for the recipe.)", notes: 3, then: [
              { s: 'jay', f: 'neutral', t: "...There isn't one. You just do what your mom did. I'll show you. Next year. Stand on the chair." },
              { n: "He said it like it was nothing. Sunghoon looked at him over his bowl. Niki stopped chewing. And Jay turned back to the stove before anybody could see his face, and said the broth needed salt, and it didn't." }
            ] },
            { t: "Now we're all a year older. Together.", notes: 3, then: [
              { s: 'sunghoon', f: 'neutral', t: "...Together. Yeah. Write that down somewhere." },
              { n: "Niki raised his bowl like a toast. They all did, even Jungwon at the window, six bowls of soup in a too-bright kitchen, and drank to it, and it was too hot, and Niki burned his tongue, and that was the new year." }
            ] }
          ] }
        ] }
    }
  });

  put('hateclub', {
    invite: {
      ask: ["SOLAR. are u free. the arcade. we're losing and we need someone to lose WITH", "hate club emergency meeting. agenda: you come here", "we got out of class and came straight here. like adults. come", "are you free. hyunsuk says don't be needy. are you free"],
      ok: ["SHE SAID YES. guys. guys", "ok!! we'll save you a machine"],
      no: ["ok. meeting postponed. tragic", "ok. text us u got home. hyunsuk's asking. we're all asking"]
    },
    dayInvite: {
      ask: ["tonight. arcade. the hate club has a new member. it's you. you didn't get a vote", "free tonight?? we found a game nobody can beat. we need to not beat it together", "tonight? arcade. asahi is going to try the dance machine. you have to see it"],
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
        ask: "the hate club's first meeting of the year. first game of the year. we're five with jihoon. you're six. come", yes: 'im six. coming', ok: "SHE'S SIX. ok. seven o'clock. jihoon's walking you. he's pretending he isn't", sorry: "can't tonight. sorry", no: "ok. we'll play the first game in your honor. we'll lose in your honor",
        scene: [
          { n: "The arcade had just opened again after the holiday, and was nearly empty, and the four of them were standing in a row in front of the old fighting cabinet in the corner with their coats in a pile on the floor and Jihoon a little apart, hood up, pretending he'd come by accident." },
          { s: 'junkyu', f: 'happy', t: "First game of the year decides the year. We all agreed. It's in the minutes. Hyunsuk wrote the minutes." },
          { s: 'hyunsuk', f: 'neutral', t: "I wrote *Junkyu says the first game decides the year*. That's all I wrote. I'm not endorsing it." },
          { s: 'asahi', f: 'neutral', t: "...Solar plays. Against Jihoon. Then it's fair." },
          { n: "So she played Jihoon, with the four of them crowded behind like a crowd at a boxing match, Junkyu commentating, Jaehyuk shouting advice that was all wrong, and Jihoon playing with his whole face, as if the year really did depend on it." },
          { choose: [
            { t: "(Win. Properly.)", notes: 3, stat: { courage: 1 }, then: [
              { n: "She won. The last round, by a sliver. The Hate Club went off like a firework, all four of them at once, and Jihoon put both hands over his face and said *it's a good year for her, then, that's fine, that's fine*, and Asahi patted him on the back very gravely, once." },
              { s: 'jaehyuk', f: 'happy', t: "It's HER year. Write it down. Hyunsuk, write it down." }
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
              { n: "She took the camera and turned it round and took Eunchae, just Eunchae, in the middle of the mall with her mouth open in protest and the light from the atrium coming down on her. Click. One of twenty-four, gone." },
              { s: 'eunchae', f: 'flustered', t: "That was MINE. That was my first one. You used my first one on ME." },
              { s: 'eunchae', f: 'happy', t: "...Ok. Ok. That's the right one. I'd have chosen that." }
            ] },
            { t: "(Hold her arm out with her. Both of you in it.)", notes: 3, then: [
              { n: "They held the camera out at arm's length together, both their hands on it, the way you'd hold a phone, and couldn't see what they were taking, and took it anyway. Click. Eunchae wound the film on with a little crunch, and looked at the counter, which said one, and said *one* out loud, like a promise." }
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
          { s: 'yunjin', f: 'neutral', t: "I used to sit like this at home. On the wall. Before. Somebody was always yelling at me to get off it." },
          { n: "She didn't say anything else. She handed Solar the closed can. They sat with their legs over the water and drank, and a ferry went out, and its wake came in and slapped the wall under their feet, and Yunjin didn't flinch, and Solar noticed her not flinching, and noticed how hard it was." },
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
