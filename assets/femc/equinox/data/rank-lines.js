/* Persona 3: Equinox · rank-up lines (Nov 28 2026; mockups/equinox-ideas/bond-rankup.html, Kat's picks: a line in the link's
   voice on ranks 5, 10 and 15 only). Read by equinox/rankup.js, which shows the line in a box on the rank-up card. Nothing
   else reads this file; it adds no flags and changes no link.
   Format: window.FEMC_EQX_RANK_LINES = { <link id>: { s: '<speaker id>', 5: line, 10: line, 15: line } }
     line   'text'  |  { t, s, note }  |  [ { t, ...condition }, …, { t } ]  (a list: the first whose condition holds; keep a
            plain last entry so something always shows). A condition is any one scene.js condition key (ifFlag, ifRoute,
            ifRomance, ifAfter, …: core.js branch, read in the link's own context, so ifRoute is this link's route) and/or
            noFlag: 'id' | ['id', …] (none of them set).
     s      the speaker (a cast id: the label is its cast name, the face beside the thread is its portrait). Default: the link.
     note   true: written, not said (Hanne: she has no portrait and talks in notes); shown in italics.
   Who: every link in data/links/*.js. Rank 15 only for the six maxRank-15 links (akihiko, shinjiro, haechan, minji, jungwon,
   jihoon); everyone else's MAX is 10. Lines stand on their own: no other person's name, no date, nothing that a branch,
   a death (dead.<id>) or an away mother could make wrong. Parents' rank 5 is the father (mothers are away for part of the
   window). Rank 15 has a romance-route line for the six (ifRoute 'romance') and a plain one for everyone else.
   [INVENTED — confirm]: every line here (mood, not story facts). */
(() => {
  const romance = (t, plain) => [{ ifRoute: 'romance', t }, { t: plain }];
  window.FEMC_EQX_RANK_LINES = {
    /* ── the dorm ── */
    akihiko: {
      5: 'Same time next week. I already put it on the wall. In pen.',
      10: "My hands still don't like letting go of things. I'm working on it. Not with you, though.",
      15: romance("I've timed everything for a year. Not this. I don't want to know how long this lasts. I just want it to.",
        "I've timed everything for a year. Not this. I don't want to know how long this lasts.")
    },
    shinjiro: {
      5: "...You ate? Good. Don't jinx it. It's growing.",
      10: "Sit. Don't help. Just stay where I can see you. That's the help.",
      15: romance("Low flame. All night. You don't have to say anything. Just come in out of the cold.",
        "Somebody comes in out of the cold, there's something on. That's all. ...It's on for you.")
    },
    mitsuru: {
      5: "It's nothing. It's what I ought to have done all along. ...You may tell me it's something. Once.",
      10: "There's a box on the form with no name for this. I've left it empty on purpose. I'd like to keep it that way."
    },
    yukari: {
      5: "Text me when you're home. Every time. I mean it. I'm not being weird, I'm being me.",
      10: "You're late again. You're always late. Don't you dare stop showing up."
    },
    aigis: {
      5: 'I have started counting the minutes you are here. It is not a mission. I checked.',
      10: 'I have filed this under things I will keep. It is a short list. You are at the top of it.'
    },
    junpei: {
      5: "Okay, that was a good night. Don't make it weird. I'm putting a check on the grid. Not a question mark.",
      10: "Everybody makes it to March. I bet the house on it. You're the part I'm surest about."
    },
    'ken-koromaru': { s: 'ken',
      5: "Koromaru waits by the door on your nights. I didn't teach him that. He worked it out.",
      10: "I'm practising. For when it's just us. However many us is. Koromaru's in. Nana's in; he sat on the list. I'd like you to be in it." // Dec 29 2026 (Kat): bring nana (rank 10 is February)
    },
    'fuuka-chenle': {
      5: { s: 'chenle', t: "That's a good chair. That chair's yours now. I'm not taking questions." },
      10: { s: 'fuuka', t: "I don't need to listen for you any more. I can just look. Sorry. That came out strange." }
    },
    elizabeth: {
      5: "I've started reading your page more slowly. I'm told that's called savouring. It's dreadful. I adore it.",
      10: "Your page is still open. I've checked. I intend to keep checking, if you'll let me."
    },
    'rio-saori': {
      5: { s: 'saori', t: "You came. I'm writing it down. With the time. Sorry. I like having it." },
      10: { s: 'rio', t: "I'm just a girl with a racket now. And a senpai who shows up. That's the whole list." }
    },
    mrsoka: {
      5: "You have to leave them out in the dark too, dear. That's the part nobody likes. You came anyway.",
      10: "I've laid a place for you. I always will. Whoever comes, whoever doesn't, yours is laid."
    },
    unknown: { // Hanne: a note passed back over her shoulder (her notes never carry a question mark)
      5: { note: true, t: 'Same step tomorrow' },
      10: { note: true, t: 'You held the other end. I felt it the whole time' }
    },

    /* ── Syracuse ── */
    haechan: {
      5: "Nothing knocked tonight. I listened anyway. That's just the job now.",
      10: "Don't make it weird. I'm just saying you're here, and I noticed. That's all.",
      15: romance("Any world. I'd still be on that dryer at midnight, waiting to see if you'd show.",
        "Whatever you pick, I'm the guy on the roof. Somebody has to be. I want it to be me.")
    },
    minji: {
      5: "I'm filming the sea because it stays. Now it's got you in it. Better shot.",
      10: "I don't get to choose the location. But you're in every frame. That was always the shot.",
      15: romance("Don't move. No, move, do whatever you want. Ugh. Stay. Just stay in the shot.",
        "I didn't film it. I just looked. I'm going to remember it wrong, and bluer, and I don't care.")
    },
    hanni: {
      5: "Now you're on my list. In pen. Not the rota. The other list. The good one.",
      10: "My name's not in any box tonight. I'm just here. With you. Is that allowed? It's allowed."
    },
    hyein: {
      5: "Don't laugh. I didn't check my phone once tonight. You're the reason. That's so annoying.",
      10: "I sound like me again around you. I don't know when that started. Don't fix it."
    },
    jaehyun: {
      5: "I didn't time it tonight. Any of it. I don't know how long you were here. That's the point.",
      10: "I stopped counting. Mostly. I still always know where you are, though. That one I'm keeping."
    },
    mark: {
      5: "I played the whole thing through. No stopping. You were the only one listening. That's why.",
      10: "You've been walking me home for a while. I noticed. I'm saying thanks now. Out loud."
    },
    danielle: {
      5: "I'm adding this to your tab. Sitting with me. That's rent.",
      10: "I'm still horrible. Just not to you. Don't spread it around."
    },
    'jaemin-sunoo': {
      5: { s: 'jaemin', t: 'My lady. No pitch tonight. Just the two of us not selling anything. It’s terrifying.' },
      10: { s: 'sunoo', t: "You're always in the middle. It's your seat. It'll still be your seat after." }
    },
    'parents-runners': {
      5: { s: 'jaesang-runners', t: "Go home. Twos. Eat something. ...That's what I say now. Instead of the other thing." },
      10: { s: 'solji-runners', t: 'You always knew where to start. I just never said it out loud. I am now.' }
    },

    /* ── Incheon and Seoul ── */
    yunjin: {
      5: "I'm so tired of counting, Sol. You're the one I don't have to count. You're just here.",
      10: "Somebody's got to keep both sides. You keep this one with me. Deal?"
    },
    jungwon: {
      5: "Noted. You stayed past curfew again. I'm not writing it down. I'm remembering it.",
      10: "I'd hold on again. Every time. I'm telling you so it's on the record.",
      15: romance("Off the record, you're the only thing I never once needed to write down.",
        "Near. Whatever door. You'll know exactly where I am, so you never have to look.")
    },
    trio: { s: 'jay',
      5: "Two cooks in this town not crazy. Three, with you. Don't let it go to your head.",
      10: "I just kept it warm. That's the job. Somebody always comes in out of the cold. Glad it's you."
    },
    'parents-strangers': {
      5: { s: 'taesang-strangers', t: "...Sol-ah. Eat something. Then go to bed. I'll be up a while." },
      10: { s: 'miyeon-strangers', t: "Come here. Your collar's wrong. ...There. Now you look like ours." }
    },
    jihoon: {
      5: "This is so much worse. You being nice to me. It's going to wreck me. Keep doing it.",
      10: "Oldest friend. Lifetime contract. I read the fine print. There's no way out. Good.",
      15: romance("I've never wanted anybody watching me before. I invited you on purpose. Just you.",
        "I usually do things where nobody's looking. I did this one on purpose. With you watching.")
    },
    cherry: {
      5: "Fine. Sit. You're not holding up the line. You're the line.",
      10: "Some days buns, some days doors. Today's you. That's allowed now, right?"
    },
    hateclub: { s: 'jaehyuk',
      5: 'Let the minutes show the guest stayed for the whole meeting. Again. Motion carried.',
      10: 'The chair notes, for the record, that this club is better with you in it. No objections. Good.'
    },
    'parents-hoax': {
      5: { s: 'kim-dad', t: "Solar-ya! Eat. I'm not leaving till you eat. I learned that from a professional." },
      10: { s: 'kim-mom', t: "Eat. ...Hm. You came back. I always know. I'll have the rice on tomorrow too." }
    },

    /* ── the arrivals ── */
    chaewon: {
      5: 'Hold on. Hanger. Same number as last time. I keep it for you.',
      10: 'I counted everyone out tonight. Me too. You were the one I checked twice.'
    },
    sakura: {
      5: "Dead air is the only sin. You've never once given me dead air. That's a veteran move.",
      10: 'Everybody’s on tape this year. You’re on it the most. Call it. Out loud. I want to hear you call it.'
    },
    kazuha: {
      5: 'My feet are mine. I keep telling them. Tonight they believed me. You were here, that’s why.',
      10: "Hold this. Gently. You've had a very long year too. I noticed."
    },
    eunchae: {
      5: "Stand still. No, really still. I want one of you not doing anything. Just staying.",
      10: "You're on every roll. Nobody else has got that many of you. I'm keeping them all."
    }
  };
})();
