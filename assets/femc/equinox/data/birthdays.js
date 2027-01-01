/* Persona 3: Equinox · Birthdays (Nov 27 2026; Kat set everyone's birthdays, contacts.js window.EQX_BIRTHDAYS, and: "we can make
   them matter"). Data only. Loads after living.js (and customs.js), before core.js (femc-equinox-game.html).
   What it adds, for every birthday inside the year (4/6-3/6) that falls on or after the person's arrival:
     1. A morning text on the day (texts.js format, pushed onto FEMC_GAME_TEXTS.texts; no slot, so it arrives in the first free
        slot): from the household or the friends who'd know (dorm, sisters, rota, girls, lees, leehouse, kims, a group link's
        own thread, or a 1:1). Gated `met` for people met through their link, `events` for the mothers' return, and noFlag
        dead.<id> on the ones who can die later (all of these dates fall before any possible death).
     2. A birthday invite (`holidays`, through FEMC_GAME_LINK_EXTRAS, merged key by key: no link + date clashes with living.js or
        customs.js, and no other link invites in the same date + slot): rank 1, the ask that morning, the scene if Solar says
        yes. What they want on the day, in character; small gifts are cosmetic flags only. No asks, no tallies, nobody asked to
        stay. Holidays can't read dead.<id> (core.js holidayInvites), so every host here is alive on their date on every route;
        nobody who can be gone by then is named in a scene unless a flag line guards it (Fuuka 11/3 reads dead.shinjiro; Jaehyun
        2/21 reads dead.junpei).
     3. Two story events where a holiday can't reach: 6/6 late (Haechan's last ten minutes; plays either way, reads whether she
        spent the day with him) and 7/23 late (Jaehyuk's birthday is his first day here, the night of eqx-hate-club, which ends
        on the guesthouse roof at eleven; nobody could have invited her that morning).
   Slots: none takes a slot a story event takes that day (acts, prologue, opening, story-between-1..6, haechan-school.js), none
   is a full moon. School days after school or evening; weekends / holidays / breaks daytime unless the day is the story's.
     date   who                    link / slot           place
     4/21   Hyein                  hyein · after         Paulownia shop windows → Chagall
     4/30   Aigis                  aigis · after         the dorm roof (the day after Mr. Tanabe)
     5/7    Minji                  minji · evening       guesthouse roof (after school is eqx-hs-gate)            romance
     5/19   Rio                    rio-saori · after     the tennis courts (exam day)
     5/24   Cherry                 cherry · after        Wild-Duck Burger (rankings day)
     6/6    Haechan                haechan · after       dorm kitchen → lounge / his room                          romance
            + eqx-bd-haechan-late  story · late          the laundry room, 11:50 to the red
     6/15   Junpei                 junpei · evening      Hagakure → the lounge
     7/14   Yukari                 yukari · after        the archery range (exam day; her mother's text)
     7/23   Jaehyuk                story eqx-bd-jaehyuk · late   the guesthouse kitchen (after eqx-hate-club)
     8/1    Chaewon                chaewon · after       Seaside Park beach → the boarding-house gate
     8/2    Mark                   mark · evening        the seagull piano → the pier
     8/13   Jaemin                 jaemin-sunoo · after  Mandragora (Obon's welcome fire; the evening is customs.js's)
     8/15   Kazuha (8/9, kept)     kazuha · after        the flat stones (her day fell during the Incheon trip)
     8/15   Shinjiro (8/11, kept)  shinjiro · evening    the dorm kitchen (his day fell on the Incheon seawall)   romance
     8/29   Asahi                  hateclub · after      Game Panic, the white dog
     9/9    Junkyu                 hateclub · after      the guesthouse roof (Chrysanthemum Day: Aigis has the evening)
     9/16   Ken (and Koromaru)     ken-koromaru · after  the shrine playground, the walk, the treat
     9/22   Akihiko                akihiko · evening     the pier (after school is eqx-songpyeon)                 romance
     9/27   Miseon (taken)         parents-strangers · evening   the boarding-house gate → the river steps (after school is eqx-pencil)
     10/6   Hanni                  hanni · after         Chagall (late is eqx-seventh-stair)
     10/8   Yunjin                 yunjin · after        the harbor seawall at low tide
     10/9   Jaesang (Solji taken)  parents-runners · evening   the Paulownia fountain (the day is eqx-lease). No cake on any branch
                                                         (parents-runners rank 5: "I said your brother had. He hadn't.")
     11/3   Fuuka                  fuuka-chenle · after  the dorm kitchen (Culture Day; late is eqx-door-runners-3)
     11/10  Eunchae                eunchae · evening     Port Island Station, the clock (after school is eqx-every-hill)
     11/20  Chenle                 fuuka-chenle · evening   the command room (after school is eqx-bt2-stretchers)
     11/27  Jaeseok                parents-hoax · after  Tatsumi ward (Mrs. Kim on the ward until 12/1; late is eqx-held-too-long)
     12/8   Sunghoon               trio · evening        the Seaside Park rink (late is eqx-bt6-not-tired)
     12/9   Niki                   trio · evening        Hagakure (the morning is eqx-persimmon)
     1/8    Taejoon                parents-strangers · after   the dorm kitchen → dining room (Miseon back, seamed)
     1/26   Mitsuru                mitsuru · evening     the dorm's fourth floor / roof (after the Kept)
     2/9    Jungwon                jungwon · after       the council room (lunch is eqx-hs-rehearsal)              romance
     2/15   Saori                  rio-saori · after     the school library
     2/21   Jaehyun                jaehyun · after       the Naganaki steps, six of them (dawn is eqx-bt3-stone on dead.junpei)
   Romance: `dating(id, then, else)` as story-act4.js (the link's route, or a kiss flag from the ranks / acts; routes lock
   late), on Haechan (both his scenes; the not-yet versions are written in full), Minji, Shinjiro, Akihiko, Jungwon. Cut away
   before anything explicit. Jihoon's 3/14 is out of range.
   After 12/21 the scenes keep Mitsuru's rule (nobody goes anywhere in less than six) or stay at the dorm / school.
   Skipped (no day): Solar 6/24 (birthday.js); Mrs. Oka (she won't say); Elizabeth (none set); Danielle 4/11, Hyunsuk 4/23,
   Jay 5/10, Sunoo 6/3, Solji 5/15, Soyeon 7/2 (before they arrive: a wistful line each for Jay, Sunoo, Hyunsuk, Solji and
   Mrs. Kim inside other scenes); Jihoon 3/14, Koromaru 3/10, Sakura 3/19 (after 3/6: Cherry and Jungwon remember Jihoon's,
   Ken gives Koromaru half of his, Sakura says hers is "after").
   Flags set (all cosmetic, flags.js `cosmetic` under "Birthdays"; nothing outside this file reads them; eqx-bd-hc-day is read
   by eqx-bd-haechan-late): eqx-bd-hyein-meter · eqx-bd-aigis-candles · eqx-bd-minji-burned | -filmed · eqx-bd-rio-serve ·
   eqx-bd-cherry-first · eqx-bd-hc-day, eqx-bd-hc-cooked | -taught, eqx-bd-hc-receipt | -sang, eqx-bd-hc-late-clock | -late-said ·
   eqx-bd-junpei-bet · eqx-bd-yukari-kept | -typed · eqx-bd-jaehyuk-sang · eqx-bd-chaewon-none · eqx-bd-mark-unheard | -fifth ·
   eqx-bd-jaemin-bought · eqx-bd-kazuha-barre · eqx-bd-shinji-taste · eqx-bd-asahi-dog · eqx-bd-junkyu-ticked · eqx-bd-ken-shared ·
   eqx-bd-aki-lap · eqx-bd-miseon-leaned | -garlic · eqx-bd-hanni-counted · eqx-bd-yunjin-word | -mud · eqx-bd-jaesang-key ·
   eqx-bd-fuuka-egg · eqx-bd-eunchae-candid | -both · eqx-bd-chenle-everyone · eqx-bd-kim-sang · eqx-bd-sunghoon-ice ·
   eqx-bd-niki-ate | -sang · eqx-bd-taejoon-stirred | -carried · eqx-bd-mitsuru-folder | -roof · eqx-bd-jungwon-off | -can ·
   eqx-bd-saori-read | -three · eqx-bd-jaehyun-ran | -counted.
   Reads: the kiss flags (KISS below), dead.shinjiro (11/3), dead.junpei (2/21), eqx-minji-frame1-both (2/21: the thumb photo
   minji.js promises him "for his birthday"), and the texts' met / events / noFlag gates.
   Invented here [INVENTED — confirm]: Hyein's mother's "one meter of anything" birthday at the fabric district; Aigis's one
   candle ("today is one"); Minji letting a candle burn down on tape; Saori's list in Rio's shoe ("4. Next year too"); Cherry's
   napkin medal; Miseon's seaweed soup for Haechan last June in Incheon and his Syracuse birthday parties at the house; Hanni's
   cake note; Junpei paying on his birthday (his father's rule); Yukari's mother's 6:02 text asking "is that all right";
   Jaehyuk's konbini roll cake lit with Jihoon's lighter; Mrs. Oka's ribboned tin for Chaewon; Mark's unfinished piece; the
   piped sun on Sunoo's cake for Jaemin; Kazuha keeping her birthday till Solar was back, the castella on the lantern; Shinjiro
   tasting his own food; Asahi's white dog plush; Junkyu's five-page list; Ken's schedule and the biscuits for Koromaru (the
   shrine priest's date); Mitsuru's watch for Akihiko ("For the lap after the last one"); Mrs. Oka's seaweed soup and a place
   set for Miseon on 9/27, the cup wakame on the river steps; Taejoon's "Saengil chukha hae"; Hanni's week off the rota and
   Hyein's dropped-stitch scarf; Yunjin's birthday walks on the Incheon mud; Solji's burned one-candle cake and wrong-key
   song, her "Item one: be home for dinner" card; Fuuka's omurice off Shinjiro's index card, Chenle's housekeeper lessons;
   Eunchae's flea-market film camera and the one picture of her; Chenle's dolphins on every screen; the hospital-shop cake and
   Mrs. Kim saying the date out loud in the field; Sunghoon skating Wednesdays since October, Jay's May birthday; the old cook
   opening Hagakure for Niki; Miseon's soup for Taejoon and his "Good."; Mitsuru's father's birthday dinners, the six on the
   roof; Jungwon doing the minutes on his birthday, Jihoon's can; Rio borrowing the cloth-bound book in Saori's name; Jaehyun's
   reservoir loop and his father saying the number.
   Art: stand-ins only (existing bgs). Wanted: // BG: a guesthouse kitchen at night (eqx-bd-jaehyuk uses the lobby). */
(() => {
  'use strict';
  const X = (window.FEMC_GAME_LINK_EXTRAS ||= {});
  // A birthday invite on a link (merged key by key with living.js / customs.js holidays; none of these dates is theirs).
  const bd = (id, md, h) => { const x = (X[id] ||= {}); x.holidays = { ...(x.holidays || {}), [md]: { rank: 1, ...h } }; };
  // Romance lines: the romance route, or a kiss from the ranks / acts (routes lock late), as story-act4.js `dating`.
  const KISS = {
    haechan: ['eqx-hc-roof-kiss', 'eqx-hc-stayed-night'],
    jungwon: ['eqx-jw-council-kiss', 'eqx-jw-summer-kiss', 'eqx-jw-room-four', 'eqx-jw-both-names', 'eqx-jw-last-train', 'eqx-jw-chosen'],
    akihiko: ['eqx-aki-lamp-kiss', 'eqx-aki-gate-kiss', 'eqx-aki-shallows-kiss', 'eqx-aki-room-kiss', 'eqx-aki-woke'],
    minji: ['eqx-minji-kiss'],
    shinjiro: ['eqx-shinji-sink-kiss', 'eqx-shinji-awning-kiss', 'eqx-shinji-stayed-night', 'eqx-shinji-seed-kiss']
  };
  const dating = (id, then, els) => ({ ifRomance: id, then, else: [{ ifCount: { of: KISS[id], min: 1 }, then, else: els || [] }] });

  /* ── The morning texts (dated, no slot: the first free slot that day; core.js delivers up to two days late). ── */
  const TX = window.FEMC_GAME_TEXTS;
  if (TX && TX.texts) TX.texts.push(
    { id: 'eqbd-0421-sisters', thread: 'sisters', date: '4/21', msgs: [
      { from: 'hanni', t: 'HAPPY BIRTHDAY HYEIN!!!!!' },
      { from: 'hanni', t: 'ur first one here. i made a list. the list is called HYEIN DAY' },
      { from: 'hyein', t: 'delete the list' },
      { from: 'hanni', t: 'the list has 11 things on it' }
    ], reply: [
      { t: 'happy birthday. what do you actually want', link: 'hyein', notes: 3, then: [{ from: 'hyein', t: 'to not be on a list' }, { from: 'hyein', t: 'and fabric. i want to go look at fabric. after school' }] },
      { t: "i'm number 12 on the list", link: 'hanni', notes: 2, then: [{ from: 'hanni', t: 'ur numbers 1 through 11 tbh' }, { from: 'hyein', t: 'i hate both of you. happily' }] }
    ] },
    { id: 'eqbd-0430-dorm', thread: 'dorm', date: '4/30', msgs: [
      { from: 'ken', t: "Today is Aigis-san's birthday. Hanni-san checked me twice." },
      { from: 'junpei', t: "wait robots get birthdays??" },
      { from: 'aigis', t: 'I was informed this morning. I have not decided what to do about it.' },
      { from: 'yukari', t: "you don't do anything about it. other people do it at you" }
    ], reply: [
      { t: 'happy birthday, aigis', link: 'aigis', notes: 3, then: [{ from: 'aigis', t: 'Thank you. I have recorded it.' }, { from: 'aigis', t: 'It is the first time anyone has said it to me. I am recording that also.' }] },
      { t: '(Send a cake emoji. Then a second one.)', link: 'aigis', notes: 2, then: [{ from: 'aigis', t: 'Two cakes. Understood. I will need assistance.' }] }
    ] },
    { id: 'eqbd-0507-rota', thread: 'rota', date: '5/7', msgs: [
      { from: 'jaehyun', t: "It's Minji's birthday." },
      { from: 'jaehyun', t: 'She said no cake. There is a cake. It is in the guesthouse fridge behind the night manager\'s fish.' },
      { from: 'minji', t: "i can see this chat jaehyun" },
      { from: 'jaehyun', t: 'I know.' }
    ], reply: [
      { t: 'happy birthday minji', link: 'minji', notes: 3, then: [{ from: 'minji', t: 'ok. thank you' }, { from: 'minji', t: "i'm going to the roof after dinner. if you're there you're in the shot" }] },
      { t: 'protect the cake from the fish', link: 'jaehyun', notes: 2, then: [{ from: 'jaehyun', t: 'I have moved the fish.' }] }
    ] },
    { id: 'eqbd-0519-rs', thread: 'rio-saori', date: '5/19', met: ['rio-saori'], msgs: [
      { from: 'saori', t: "It's Rio's birthday. She's in the middle of a math exam and will see this at 12:40." }, // Dec 13 2026 (Kat's answers) (American spelling)
      { from: 'saori', t: "Rio, happy birthday. I've written you a list. It isn't long. It's in your shoe." },
      { from: 'rio', t: 'WHY IS IT IN MY SHOE' }
    ], reply: [
      { t: 'happy birthday rio. good luck on the math', link: 'rio-saori', notes: 3, then: [{ from: 'rio', t: "thanks!! i'm going to fail it. birthday rules. nothing counts" }] }, // Dec 13 2026 (Kat's answers) (American spelling)
      { t: 'what does the list say', link: 'rio-saori', notes: 2, then: [{ from: 'saori', t: "Item one is: hit something after school. Item two is: let Solar watch." }] }
    ] },
    { id: 'eqbd-0524-rota', thread: 'rota', date: '5/24', msgs: [
      { from: 'jihoon', t: "it's cherry's birthday and the rankings go up at lunch" },
      { from: 'jihoon', t: "if she isn't first in something by tonight she's going to make it everybody's problem" },
      { from: 'cherry', t: "it IS everybody's problem" }
    ], reply: [
      { t: "happy birthday cherry. you're first in my heart", link: 'cherry', notes: 3, then: [{ from: 'cherry', t: 'gross. accepted. wild-duck after school. ur buying' }] },
      { t: 'first in what though', link: 'cherry', notes: 2, then: [{ from: 'cherry', t: "anything. i'm not picky. i'm extremely picky. wild-duck after school" }] }
    ] },
    { id: 'eqbd-0606-dorm', thread: 'dorm', date: '6/6', msgs: [
      { from: 'hanni', t: 'HAPPY BIRTHDAY HAECHAN!!!!!!!' },
      { from: 'junpei', t: "wait. WHAT. dude it's your birthday?? you didn't SAY" },
      { from: 'hyein', t: "he told nobody. hanni has a list" },
      { from: 'haechan', t: "i'm going back to sleep" },
      { from: 'hanni', t: "it's 11am" }
    ], reply: [
      { t: 'happy birthday', link: 'haechan', notes: 3, then: [{ from: 'haechan', t: 'yeah ok' }, { from: 'haechan', t: 'thanks' }] },
      { t: "he's not going back to sleep. he's in the hall", link: 'haechan', notes: 2, then: [{ from: 'junpei', t: 'GET HIM' }, { from: 'haechan', t: 'traitor' }] }
    ] },
    { id: 'eqbd-0615-dorm', thread: 'dorm', date: '6/15', msgs: [
      { from: 'yukari', t: "it's stupei's birthday. he's been telling everyone since saturday so now you know" },
      { from: 'junpei', t: 'the BOOK is open people. what does junpei get. odds on the board in the lounge' },
      { from: 'mitsuru', t: 'There is no board in the lounge.' },
      { from: 'junpei', t: 'there is now' }
    ], reply: [
      { t: 'happy birthday junpei', link: 'junpei', notes: 3, then: [{ from: 'junpei', t: 'THANK you. finally. a decent human' }] },
      { t: "i'm putting money on nothing", link: 'junpei', notes: 2, then: [{ from: 'junpei', t: "that's the safe bet. that's what a coward bets" }, { from: 'junpei', t: '...what are the odds on you though' }] }
    ] },
    { id: 'eqbd-0714-dorm', thread: 'dorm', date: '7/14', msgs: [
      { from: 'junpei', t: "it's yuka-tan's birthday and she has an exam and i'm not allowed to say anything" },
      { from: 'junpei', t: 'so im not' },
      { from: 'yukari', t: 'you just did' }
    ], reply: [
      { t: 'happy birthday yukari', link: 'yukari', notes: 3, then: [{ from: 'yukari', t: "thanks. ok. thank you. i'm at the range after if anyone needs me. nobody needs me" }] },
      { t: 'junpei you had one job', link: 'junpei', notes: 2, then: [{ from: 'junpei', t: 'i had ONE JOB and i did it LOUDLY' }] }
    ] },
    { id: 'eqbd-0801-girls', thread: 'girls', date: '8/1', met: ['chaewon'], noFlag: ['dead.chaewon'], msgs: [
      { from: 'eunchae', t: 'ITS CHAEWON UNNIES BIRTHDAY' },
      { from: 'sakura', t: 'she counted us at breakfast anyway. five. then she said "and me" and sat down' },
      { from: 'kazuha', t: 'it was very moving' },
      { from: 'chaewon', t: 'roll call. 1. thats me. thats all' }
    ], reply: [
      { t: '2. happy birthday', link: 'chaewon', notes: 3, then: [{ from: 'chaewon', t: 'ok. 2. good' }] },
      { t: 'what do you want to do today', link: 'chaewon', notes: 2, then: [{ from: 'chaewon', t: 'nothing with a door' }] }
    ] },
    { id: 'eqbd-0802-haechan', thread: 'haechan', date: '8/2', met: ['mark'], noFlag: ['dead.mark'], msgs: [
      { from: 'haechan', t: "it's mark's birthday" },
      { from: 'haechan', t: "he won't say. he never says. i'm saying" },
      { from: 'haechan', t: "don't tell him i said" }
    ], reply: [
      { t: 'are you going to say happy birthday to him', link: 'haechan', notes: 2, then: [{ from: 'haechan', t: "i'm going to buy him a can and put it on the piano and walk away" }, { from: 'haechan', t: "that's what we do. that's the whole thing" }] },
      { t: "i'll go by the piano tonight", link: 'mark', notes: 3, then: [{ from: 'haechan', t: 'ok. good. he plays better when you\'re there. he\'d hate that i said that too' }] }
    ] },
    { id: 'eqbd-0813-js', thread: 'jaemin-sunoo', date: '8/13', met: ['jaemin-sunoo'], msgs: [
      { from: 'sunoo', t: "it's jaemin hyung's birthday!!!!!" },
      { from: 'sunoo', t: "i'm making a cake in the guesthouse kitchen and he isn't allowed in. he keeps coming in" },
      { from: 'jaemin', t: "it's MY birthday. i should get to watch my own cake" }
    ], reply: [
      { t: 'happy birthday jaemin', link: 'jaemin-sunoo', notes: 3, then: [{ from: 'jaemin', t: 'thank you my lady. come to mandragora later. i have a birthday offer for you' }] },
      { t: 'sunoo lock the door', link: 'jaemin-sunoo', notes: 2, then: [{ from: 'sunoo', t: "it doesn't lock!!! jungwon put a card on it. he ignores the card" }] }
    ] },
    { id: 'eqbd-0815-girls', thread: 'girls', date: '8/15', met: ['kazuha'], noFlag: ['dead.kazuha'], msgs: [
      { from: 'chaewon', t: 'roll call' },
      { from: 'chaewon', t: "today is kazuha's birthday. it was the ninth. she was waiting till everyone was back" },
      { from: 'kazuha', t: 'a birthday kept is not spoiled. my grandmother says' },
      { from: 'sakura', t: 'her grandmother has a saying for everything and every one of them is about rice' }
    ], reply: [
      { t: 'happy birthday kazuha. sorry i was away', link: 'kazuha', notes: 3, then: [{ from: 'kazuha', t: "you're here now. the flat stones. after lunch. bring nothing" }] },
      { t: 'what does she say about cake', link: 'kazuha', notes: 2, then: [{ from: 'kazuha', t: 'she says cake is a kind of rice if you love it enough' }, { from: 'sakura', t: 'see' }] }
    ] },
    { id: 'eqbd-0815-akihiko', thread: 'akihiko', date: '8/15', noFlag: ['dead.shinjiro'], msgs: [
      { from: 'akihiko', t: "Shinji's birthday was the eleventh. On the seawall. He made me swear not to say anything." },
      { from: 'akihiko', t: "It's been four days. The oath has run out." },
      { from: 'akihiko', t: "He's cooking tonight. He won't let anyone cook for him. That's the only present he takes." }
    ], reply: [
      { t: "then i'll go and get in his way", link: 'shinjiro', notes: 3, then: [{ from: 'akihiko', t: "Good. Don't tell him I told you." }, { from: 'akihiko', t: 'He knows I told you.' }] },
      { t: 'you were on the seawall at midnight?', link: 'akihiko', notes: 2, then: [{ from: 'akihiko', t: 'In the red. Counting the boats. He said happy birthday to himself at 12:01. I heard.' }] }
    ] },
    { id: 'eqbd-0829-hc', thread: 'hateclub', date: '8/29', met: ['hateclub'], msgs: [
      { from: 'junkyu', t: "it's asahi's birthday!!!! he wants the dog" },
      { from: 'jaehyuk', t: 'the crane machine dog. the white one. it has been in that machine since july' },
      { from: 'asahi', t: 'it has been waiting' }
    ], reply: [
      { t: "happy birthday asahi. we'll get the dog", link: 'hateclub', notes: 3, then: [{ from: 'asahi', t: 'game panic. after lunch. bring coins' }] },
      { t: "isn't that machine broken", link: 'hateclub', notes: 2, then: [{ from: 'asahi', t: "it isn't broken. it's thinking" }] }
    ] },
    { id: 'eqbd-0909-hc', thread: 'hateclub', date: '9/9', met: ['hateclub'], msgs: [
      { from: 'hyunsuk', t: "junkyu's birthday. he has made a list of what he wants. it's four pages" },
      { from: 'junkyu', t: 'FIVE pages' },
      { from: 'jaehyuk', t: 'page five is just drawings of dogs' }
    ], reply: [
      { t: "happy birthday junkyu. i'll read all five", link: 'hateclub', notes: 3, then: [{ from: 'junkyu', t: 'SHE WILL READ ALL FIVE. after school. the guesthouse roof. bring a pen' }] },
      { t: 'what is on page one', link: 'hateclub', notes: 2, then: [{ from: 'junkyu', t: "page one is the good stuff. you have to come to find out. after school. roof" }] }
    ] },
    { id: 'eqbd-0916-dorm', thread: 'dorm', date: '9/16', msgs: [
      { from: 'junpei', t: "LITTLE MAN'S BIRTHDAY" },
      { from: 'ken', t: 'Please do not call me that on my birthday.' },
      { from: 'ken', t: "It is also a little bit Koromaru's. I will explain at the playground." }
    ], reply: [
      { t: 'happy birthday ken', link: 'ken-koromaru', notes: 3, then: [{ from: 'ken', t: 'Thank you, Solar-san. I have planned the afternoon. It has a schedule.' }] },
      { t: 'how is it a little bit koromaru\'s', link: 'ken-koromaru', notes: 2, then: [{ from: 'ken', t: "I said I will explain at the playground. It's a good reason. I thought about it." }] }
    ] },
    { id: 'eqbd-0922-dorm', thread: 'dorm', date: '9/22', msgs: [
      { from: 'mitsuru', t: "It is Akihiko's birthday. He has asked that nobody mention it." },
      { from: 'mitsuru', t: 'I am mentioning it.' },
      { from: 'akihiko', t: 'Mitsuru.' },
      { from: 'junpei', t: 'HAPPY BIRTHDAY SENPAI. protein shake on the counter. i put a candle in it' }
    ], reply: [
      { t: 'happy birthday akihiko', link: 'akihiko', notes: 3, then: [{ from: 'akihiko', t: "Thank you. Don't make it a thing." }, { from: 'akihiko', t: "I'll be on the pier tonight after the songpyeon. If anybody wants to run." }] },
      { t: 'did you drink the candle shake', link: 'akihiko', notes: 2, then: [{ from: 'akihiko', t: 'I took the candle out first.' }, { from: 'akihiko', t: 'Mostly.' }] }
    ] },
    { id: 'eqbd-0927-leehouse', thread: 'leehouse', date: '9/27', met: ['parents-strangers'], msgs: [
      { from: 'taesang-strangers', t: '.' },
      { from: 'haechan', t: "sol. it's eomma's birthday" },
      { from: 'haechan', t: "he's been up since four. he made the bed on her side too" }
    ], reply: [
      { t: "i know. i'll come tonight, appa", link: 'parents-strangers', notes: 3, then: [{ from: 'taesang-strangers', t: '.' }, { from: 'haechan', t: "that one means yes. that one means please. it's the same dot. i know" }] },
      { t: '(Type something. Delete it. Send a dot.)', link: 'parents-strangers', notes: 2, then: [{ from: 'taesang-strangers', t: '.' }] }
    ] },
    { id: 'eqbd-1006-sisters', thread: 'sisters', date: '10/6', msgs: [
      { from: 'hyein', t: "it's hanni's birthday and she's already made the rota for it" },
      { from: 'hyein', t: 'she put herself on dishes' },
      { from: 'hanni', t: "someone has to do dishes!!!!" },
      { from: 'hyein', t: 'not on ur birthday you lunatic' }
    ], reply: [
      { t: "happy birthday hanni. you're off the rota today", link: 'hanni', notes: 3, then: [{ from: 'hanni', t: "u can't take me off the rota i AM the rota" }, { from: 'hyein', t: 'watch us' }] },
      { t: "i've planned something. don't ask", link: 'hanni', notes: 3, then: [{ from: 'hanni', t: 'u planned something???? for ME?????' }, { from: 'hanni', t: 'oh no. i hate this. i love this. chagall after school??' }] }
    ] },
    { id: 'eqbd-1008-dorm', thread: 'dorm', date: '10/8', msgs: [
      { from: 'hanni', t: "happy birthday yunjin!!!!! ur on the rota as BIRTHDAY" },
      { from: 'yunjin', t: 'thank you hanni. i have been on the rota as birthday since 6am. i have done nothing' },
      { from: 'yunjin', t: "sol. harbor. after school. i'll bring the cans" }
    ], reply: [
      { t: "i'll be there. happy birthday", link: 'yunjin', notes: 3, then: [{ from: 'yunjin', t: 'ok. good. the seawall. the dry end' }] },
      { t: "it's your birthday. i'll bring the cans", link: 'yunjin', notes: 3, then: [{ from: 'yunjin', t: 'no. i bring the cans. that is the arrangement' }] }
    ] },
    { id: 'eqbd-1009-lees', thread: 'lees', date: '10/9', met: ['parents-runners'], msgs: [
      { from: 'jaehyun', t: "It's Dad's birthday." },
      { from: 'jaehyun', t: "Don't say anything to him. He doesn't want anything. He said so at breakfast. He said it twice." },
      { from: 'jaehyun', t: "Mom does the cake. Every year. He says so." }
    ], reply: [
      { t: "i won't get a cake. i'll go and sit with him tonight", link: 'parents-runners', notes: 3, then: [{ from: 'jaehyun', t: "Okay. Good. The fountain. He'll be there at seven. He's always there at seven now." }] },
      { t: 'are you okay', link: 'jaehyun', notes: 3, then: [{ from: 'jaehyun', t: 'Yes.' }, { from: 'jaehyun', t: "I'm running the steps. I'll be okay after the steps." }] }
    ] },
    { id: 'eqbd-1103-dorm', thread: 'dorm', date: '11/3', msgs: [
      { from: 'yukari', t: "it's fuuka's birthday. she's in the kitchen. she's cooking. for herself. on purpose" },
      { from: 'yukari', t: 'nobody panic' },
      { from: 'junpei', t: "i'm panicking" }
    ], reply: [
      { t: "happy birthday fuuka. i'll come help", link: 'fuuka-chenle', notes: 3, then: [{ from: 'fuuka', t: "Thank you! Chenle-kun is already here. He's holding the fire extinguisher. Just in case." }] },
      { t: "she's going to be fine", link: 'fuuka-chenle', notes: 2, then: [{ from: 'yukari', t: "she is. she is. i'm just going to stand near the door" }] }
    ] },
    { id: 'eqbd-1110-girls', thread: 'girls', date: '11/10', met: ['eunchae'], noFlag: ['dead.eunchae'], msgs: [
      { from: 'chaewon', t: 'roll call' },
      { from: 'chaewon', t: "and happy birthday to the baby" },
      { from: 'eunchae', t: "I'M NOT THE BABY" },
      { from: 'sakura', t: 'she cried at breakfast because kazuha did her hair. the baby' }
    ], reply: [
      { t: 'happy birthday eunchae', link: 'eunchae', notes: 3, then: [{ from: 'eunchae', t: 'unnie!!!! come to the station tonight. i want to take a picture of something. you will see' }] },
      { t: 'what did kazuha do to her hair', link: 'eunchae', notes: 2, then: [{ from: 'kazuha', t: 'two braids. one for each of my grandmothers' }, { from: 'eunchae', t: "SHE'S MAKING ME CRY AGAIN" }] }
    ] },
    { id: 'eqbd-1120-fc', thread: 'fuuka-chenle', date: '11/20', met: ['fuuka-chenle'], msgs: [
      { from: 'fuuka', t: "It's Chenle-kun's birthday." },
      { from: 'chenle', t: "it's my birthday!!!!!!!!!!" },
      { from: 'chenle', t: "i know everyone is sad. i'm being loud anyway. that's my present to everyone" }
    ], reply: [
      { t: 'happy birthday chenle. be as loud as you want', link: 'fuuka-chenle', notes: 3, then: [{ from: 'chenle', t: 'OK!!!!! command room. tonight. i have plans for the screens' }, { from: 'fuuka', t: "He does. I've seen them. I said yes." }] },
      { t: "the loudness is appreciated", link: 'fuuka-chenle', notes: 2, then: [{ from: 'chenle', t: 'thank you. i have been practicing. on myself. in the mirror' }] }
    ] },
    { id: 'eqbd-1127-kims', thread: 'kims', date: '11/27', met: ['parents-hoax'], events: ['eqx-seams'], msgs: [
      { from: 'kim-mom', t: 'It is your father\'s birthday.' },
      { from: 'kim-mom', t: 'He thinks I forgot. I was in a field. I did not forget.' },
      { from: 'kim-mom', t: 'Bring a cake to the ward. The hospital shop has one. It is bad. Bring it.' }
    ], reply: [
      { t: "i'll bring it. happy birthday dad", link: 'parents-hoax', notes: 3, then: [{ from: 'kim-dad', t: 'Thank you.' }, { from: 'kim-dad', t: 'Your mother remembered.' }, { from: 'kim-dad', t: 'I am going to cry in the corridor for a minute.' }] },
      { t: 'mom how are you', link: 'parents-hoax', notes: 3, then: [{ from: 'kim-mom', t: 'Sitting up. Bring the cake.' }] }
    ] },
    { id: 'eqbd-1208-trio', thread: 'trio', date: '12/8', met: ['trio'], msgs: [
      { from: 'niki', t: "it's sunghoon hyung's birthday" },
      { from: 'sunghoon', t: 'Sunghoon thanks his public.' },
      { from: 'jay', t: 'he wants to go skating. the rink at seaside park. tonight. we said yes before he finished asking' }
    ], reply: [
      { t: "happy birthday sunghoon. i'm coming to watch", link: 'trio', notes: 3, then: [{ from: 'sunghoon', t: "Sunghoon has an audience. Sunghoon will be insufferable." }, { from: 'niki', t: 'he was already insufferable' }] },
      { t: "i can't skate", link: 'trio', notes: 2, then: [{ from: 'sunghoon', t: 'Then Sunghoon will hold you up. In both lives Sunghoon is excellent at holding people up.' }] }
    ] },
    { id: 'eqbd-1209-trio', thread: 'trio', date: '12/9', met: ['trio'], msgs: [
      { from: 'jay', t: "niki's birthday" },
      { from: 'jay', t: "i know. i know what happened this morning. we're doing it anyway. small. hagakure. tonight" },
      { from: 'niki', t: "you don't have to" },
      { from: 'sunghoon', t: 'We have to.' }
    ], reply: [
      { t: "i'll be there. happy birthday niki", link: 'trio', notes: 3, then: [{ from: 'niki', t: 'ok. thank you noona' }] },
      { t: 'small is good', link: 'trio', notes: 2, then: [{ from: 'jay', t: 'small is all i can do today. small i can do' }] }
    ] },
    { id: 'eqbd-0108-leehouse', thread: 'leehouse', date: '1/8', met: ['parents-strangers'], msgs: [
      { from: 'miyeon-strangers', t: 'Sol-ah.' },
      { from: 'miyeon-strangers', t: "It is your father's birthday. I am making the soup. Come home after school." },
      { from: 'haechan', t: "she's been up since five. i've been sent to the supermarket twice" },
      { from: 'taesang-strangers', t: '.' }
    ], reply: [
      { t: "i'm coming straight home. happy birthday appa", link: 'parents-strangers', notes: 3, then: [{ from: 'taesang-strangers', t: '.' }, { from: 'haechan', t: "that was a happy dot. i've learned the dots" }] },
      { t: 'eomma how are your hands today', link: 'parents-strangers', notes: 3, then: [{ from: 'miyeon-strangers', t: 'Fine. Come home.' }] }
    ] },
    { id: 'eqbd-0126-dorm', thread: 'dorm', date: '1/26', msgs: [
      { from: 'akihiko', t: "It's Mitsuru's birthday." },
      { from: 'akihiko', t: "She's working. She'll work until someone makes her stop. I've tried. She looked at me." },
      { from: 'yukari', t: 'the look. ok. sol, you go. she lets you' }
    ], reply: [
      { t: "i'll go. happy birthday, mitsuru", link: 'mitsuru', notes: 3, then: [{ from: 'mitsuru', t: 'Thank you. I am fine. I have a meeting at six.' }, { from: 'mitsuru', t: 'It will be over by seven.' }] },
      { t: 'what does she want', link: 'akihiko', notes: 2, then: [{ from: 'akihiko', t: 'An hour nobody asks her anything.' }] }
    ] },
    { id: 'eqbd-0209-jihoon', thread: 'jihoon', date: '2/9', msgs: [
      { from: 'jihoon', t: "it's jungwon's birthday" },
      { from: 'jihoon', t: "he's going to spend it in the council room doing paperwork nobody asked for" },
      { from: 'jihoon', t: "stop him. i can't. he looks at me like i'm a form" }
    ], reply: [
      { t: "i'll stop him", link: 'jungwon', notes: 3, then: [{ from: 'jihoon', t: "good. don't let him make it about the minutes" }] },
      { t: 'did you say happy birthday', link: 'jihoon', notes: 3, then: [{ from: 'jihoon', t: 'i left a can on his desk' }, { from: 'jihoon', t: "that's the same thing. he knows it's the same thing" }] }
    ] },
    { id: 'eqbd-0215-rs', thread: 'rio-saori', date: '2/15', met: ['rio-saori'], msgs: [
      { from: 'rio', t: "SAORI'S BIRTHDAY" },
      { from: 'saori', t: "Thank you. Please don't plan anything." },
      { from: 'rio', t: "i planned something. it's the library. it's always the library. you'll love it" }
    ], reply: [
      { t: "happy birthday saori. the library's perfect", link: 'rio-saori', notes: 3, then: [{ from: 'saori', t: "It is. That's the problem with Rio. She's right about me." }] },
      { t: "what did you get her", link: 'rio-saori', notes: 2, then: [{ from: 'rio', t: 'a secret. come after school and see' }] }
    ] },
    { id: 'eqbd-0221-lees', thread: 'lees', date: '2/21', met: ['parents-runners'], msgs: [
      { from: 'solji-runners', t: 'happy birthday to my boy!!!!' },
      { from: 'solji-runners', t: '♡♡♡' },
      { from: 'jaesang-runners', t: 'Happy birthday, Jaehyun.' },
      { from: 'jaehyun', t: 'Thank you.' }
    ], reply: [
      { t: 'happy birthday jaehyun', link: 'jaehyun', notes: 3, then: [{ from: 'jaehyun', t: "Thanks. I'm going to the steps after school. You can come. You don't have to count." }] },
      { t: '(Send him a picture of the shrine steps.)', link: 'jaehyun', notes: 2, then: [{ from: 'jaehyun', t: 'Yes. There. After school.' }] }
    ] }
  );

  /* ── April-May ── */

  // Hyein, 4/21 (Wed): after school, the Paulownia shop windows and the fabric shop.
  bd('hyein', '4/21', { title: 'nobody else’s list', place: 'Paulownia Mall · Shop Windows', time: 'After School', bg: 'paulownia-mall', music: 'joy',
    ask: "it's my birthday and hanni has a list. i'm escaping the list. mall after school?", yes: 'yes. escaping. go', ok: 'ok. shop windows. come before hanni finds us', sorry: "can't today. happy birthday though. really", no: 'ok. i accept my fate. the list',
    scene: [
      { n: "Paulownia Mall at four on a Wednesday was mothers with strollers and boys from the other school in the arcade doorway and the smell of the crêpe stand going in waves down the atrium every time somebody opened its little glass door, and Hyein was standing in front of the boutique by the escalators with her arms crossed and her head tilted, looking at a mannequin in a lilac spring coat the way a judge looks at a dog that has done something unforgivable at a show." },
      { s: 'hyein', f: 'serious', t: "The lining's polyester. You can see it from here. It's going to sweat on her in May and she doesn't even know." },
      { s: 'solar', f: 'neutral', t: "Happy birthday." },
      { s: 'hyein', f: 'neutral', t: "...Thanks. Don't say it like that. Say it like it's normal." },
      { n: "So Solar said it like it was normal, which was harder than it sounded, because the last birthday she'd spent with Hyein had been in another year, in a world where they'd both been sure they would never see each other again and had been wrong about it in a way that still made Solar's chest go strange and tight when she looked at her too long. Hyein had grown her bangs out. That was new. Everything else was exactly where Solar had left it." },
      { n: "They went down the row. Hyein had a verdict for every window, delivered without slowing down, and Solar agreed with all of them, mostly to watch her pleased at being agreed with, which she never let her face show and which showed anyway, at the corner of her mouth. At the end of the row, past the flower shop, there was a narrow door with bolts of cloth stacked on their ends in the window like rolled-up maps." },
      { s: 'hyein', f: 'surprised', t: "Oh. Oh, no. Okay. We're going in. Don't let me buy anything." },
      { n: "She bought something. Of course she did. She walked the whole shop twice with her fingertips trailing along the bolts, the way you'd walk your hand along a fence, and stopped at a dark blue cotton with a white thread through it so fine you had to bend to see it, and stood there, and didn't touch it." },
      { s: 'hyein', f: 'neutral', t: "My mom used to take me to the fabric district on my birthday. Every year. Not to buy anything. Just to touch. She'd say *you can have one meter of anything*, and I'd take two hours, and she'd wait." },
      { s: 'hyein', f: 'neutral', t: "...{.Anyway.}." },
      { n: "Her hand went to her coat pocket. Solar knew what was in it. The phone from home, dead since April, which Hyein charged every night anyway on the outlet behind her bed and never turned on. Her hand rested on the pocket and didn't go in." },
      { choose: [
        { t: "(Ask the woman at the counter for one meter of the blue.)", notes: 3, flag: 'eqx-bd-hyein-meter', then: [
          { n: "Solar didn't say anything. She went to the counter and pointed, and the woman unrolled the blue on the long table and measured it against the brass rule set into the wood, one meter exactly, and cut it with shears so heavy they sounded like a door closing, and folded it into brown paper.", sfx: 'slice' },
          { n: "Hyein watched her do the whole thing without moving. When Solar put the parcel into her hands, she held it against her front with both arms, like something that might get away." },
          { s: 'hyein', f: 'sad', t: "...You can't do that. You can't just. That's not on the list." },
          { s: 'solar', f: 'happy', t: "I'm not on the list." },
          { s: 'hyein', f: 'flustered', t: "Shut up. {|}Thank you. Shut up." }
        ] },
        { t: "Take your two hours. I'll wait.", notes: 3, then: [
          { n: "She took an hour and forty minutes. Solar sat on the little stool by the cutting table and watched her go round and round the shop, touching, and the woman at the counter brought Solar a cup of green tea without being asked, the way you would for a husband in a dress shop, and Solar drank it and didn't mind." },
          { n: "In the end Hyein bought a meter of the blue with her own money and counted it out very carefully on the counter, coin by coin, and when they were outside she said, to the parcel, that she hadn't done that since she was twelve.", sfx: 'coins' }
        ] }
      ] },
      { place: 'Paulownia Mall · Chagall Café', time: 'Evening', bg: 'chagall-cafe-inside', music: 'tender', soft: true },
      { n: "Hanni found them at six. Of course she did. She came through the café door with her phone held up like a warrant and a paper bag of something from the bakery, and stopped at their table, and looked at the brown-paper parcel under Hyein's hand, and at Hyein's face, which was doing the thing it did when it had forgotten to hold itself up, and her whole expression went soft and wet at once.", sfx: 'chime' },
      { s: 'hanni', f: 'happy', t: "...Okay. Okay. I'm crossing off the whole list. You did a better one." },
      { s: 'hyein', f: 'neutral', t: "We did one thing." },
      { s: 'hanni', f: 'happy', t: "That's what I said." }
    ] });

  // Aigis, 4/30 (Fri): after school, the dorm roof. The day after Mr. Tanabe was found and the flour on the door.
  bd('aigis', '4/30', { title: 'counting something else', place: 'Iwatodai Dorm · Roof', time: 'After School', bg: 'iwatodaidorm-roof-planters', music: 'tender',
    ask: 'I have been told that people spend this day with someone. I have chosen. If you are free after school, I will be on the roof.', yes: "i'll come up", ok: 'Understood. I have obtained a cake. I do not know what to do next.', sorry: "i can't today, aigis. happy birthday", no: 'Understood. I will hold the cake until it is appropriate.',
    scene: [
      { n: "The roof was cold for the end of April, the wind coming off the bay in long flat pushes that made the planters' new leaves shiver, and Aigis was sitting on the low wall by the water tank with a konbini cake in its plastic dome on her knees, both hands flat on the lid, as if it might try to leave." },
      { n: "Nobody had slept much. Nobody was at the guesthouse's night desk yet, day or night, and the whole dorm had spent breakfast not looking at the front door handle, which Mitsuru had wiped twice herself with a cloth and then thrown the cloth away. Solar had come up the stairs with her shoulders round her ears, and stopped at the top, and let them down. It was hard to keep them up looking at Aigis and the cake." }, // Dec 13 2026 (Kat's answers) (a new night man comes later: 'yet')
      { s: 'aigis', f: 'neutral', t: "Thank you for coming. I have been sitting here for forty minutes. The cake is strawberry. The clerk asked how many candles. I said I did not know." },
      { s: 'aigis', f: 'neutral', t: "He gave me a packet of twenty and said, *just in case*. I have been thinking about what case." },
      { s: 'solar', f: 'neutral', t: "It's a number. People do one for every year." },
      { s: 'aigis', f: 'serious', t: "I know. I do not have a number that is only years. I was activated. I was asleep. I was activated again. The intervals are recorded, but they do not add up to an age. They add up to a schedule." },
      { n: "She lifted the dome off. She looked at the cake for a while, at the two strawberries and the piped cream going slightly soft at the edges in the wind, and then she looked down over the wall at the street, at the corner where the bins were, at the front gate, and Solar watched her do it and knew without asking that she was counting. Doors. Windows. Heartbeats in the houses below, one at a time, each in its place. She'd been doing it since four o'clock yesterday morning. She hadn't stopped." },
      { s: 'aigis', f: 'sad', t: "I counted his. Mr. Tanabe's. Three nights ago, from here. Sixty-two, at the guesthouse desk. I wrote it down. I did not know it would be {_the last time_} anyone wrote it down." },
      { s: 'aigis', f: 'neutral', t: "...I would like, today, for one hour, to count something else. I do not know what. That is what I wanted to ask you. Not to stay. Only what to count." },
      { choose: [
        { t: "Count the candles. Then I'll light them.", notes: 3, flag: 'eqx-bd-aigis-candles', then: [
          { n: "She chose one. She looked at the packet for a long time and then took out one candle, and pushed it into the middle of the cake between the strawberries, very carefully, perfectly upright, and said *one*, and seemed satisfied, the way you'd be satisfied finishing a long sum." },
          { s: 'aigis', f: 'happy', t: "One. For today. It is accurate. Everything else is a schedule; {|}today is one." },
          { n: "Solar lit it on the third match, her body between it and the wind. It was very small. Aigis watched it burn down a quarter of an inch without blinking, and when Solar told her she was supposed to blow it out and make a wish, she asked whether the wish had to be spoken, and Solar said no, and she blew it out, and said nothing, and Solar didn't ask.", sfx: 'scratch' }
        ] },
        { t: "Count the boats in the bay with me.", notes: 3, then: [
          { n: "They counted boats. Forty-one. A ferry going out, two tugs, a dozen fishing boats coming back with the gulls over them like a cloud of thrown paper. Aigis counted out loud and Solar counted under her breath and they disagreed about a buoy, and argued about it, seriously, for a whole minute, which was the most normal thing either of them had done in two days." },
          { s: 'aigis', f: 'happy', t: "Forty-one, if the buoy is not a boat. I will concede the buoy. As a birthday gift. To myself." }
        ] }
      ] },
      { n: "They ate the cake with the two plastic forks out of the bag, on the wall, in the wind. Aigis ate exactly half, with great concentration, and pronounced it *sweet*, which was the only thing she would say about it. When they took the dome back downstairs, Ken was in the lounge with a card he'd drawn, a girl with a ribbon and very long arms holding up the whole dorm like a box, and Aigis looked at it for a long time, and then put it in her pocket, flat, against her chest." }
    ] });

  // Minji, 5/7 (Fri): evening (after school is the story's 'the gate'), the guesthouse roof. Romance lines.
  bd('minji', '5/7', { slot: 'evening', title: 'the other side of the lens', place: 'Kirijo Guesthouse · Roof', time: 'Evening', bg: 'eqx-guesthouse-roof-summer', music: 'tender',
    ask: "roof. after dinner. jaehyun has a cake. i'm filming the candle. come be the hand holding the lighter", yes: "i'll be the hand", ok: 'ok. eight. bring a jacket', sorry: "can't tonight. happy birthday, minji", no: "ok. i'll film it anyway. there'll be a gap where you go",
    scene: [
      { n: "The guesthouse roof had a view of the whole bay and a broken deck chair and a rain gauge somebody had nailed to the railing years ago and nobody had read since, and at eight on a May evening it had Minji in a hooded sweatshirt sitting cross-legged on the concrete with her camera on its little tripod, pointed at a strawberry cake on an upturned crate, and Jaehyun standing over the cake with his arms folded like he was guarding it from the bay." },
      { s: 'jaehyun', f: 'neutral', t: "She said no cake. I said there would be a cake. Neither of us is going to discuss it." },
      { s: 'minji', f: 'neutral', t: "It's not about the cake. It's about the light. A candle on a roof at night is the hardest thing to film in the world. It's one point of light and everything else is nothing." },
      { n: "She'd been trying to get it right since six, Jaehyun said, without the cake, with a tea-light from the konbini, and he'd brought her ginger tea in a thermos at seven and she'd drunk it without looking at it, which was how he knew she was happy. Then he left. He did it carefully, the way he did everything, saying something about the stairs and the night manager, and closing the roof door behind him slowly, so it wouldn't bang, which was its own sentence.", sfx: 'door-close' },
      { n: "Minji looked at the closed door for a second and then back at the viewfinder, and didn't say anything about it, so Solar didn't either." },
      { s: 'minji', f: 'neutral', t: "Okay. Light it. Then take your hand away slow. Don't be in it. Be the reason it's there." },
      { n: "Solar lit it. One candle, pink, already a little bent. She cupped her hand round it against the wind off the water and took her hand away slowly, the way she'd been told, and the flame stood up straight for a second, two, and then leaned and fluttered and held, and the whole roof went dark around it, and Minji didn't breathe.", sfx: 'click' },
      { n: "When she took her eye from the viewfinder, there was something in her face Solar had only seen once before, in the other year, in a dark room at Syracuse at three in the morning when a shot she'd been chasing for a month finally came up in the developer the way she'd seen it in her head." },
      { s: 'minji', f: 'happy', t: "...Got it. I got it. That's the one." },
      { s: 'solar', f: 'neutral', t: "You haven't blown it out." },
      { s: 'minji', f: 'neutral', t: "I'm not going to. I'm going to let it go out on its own. On the tape. All the way down. I want to see {_how long a birthday lasts_}." },
      { choose: [
        { t: "(Sit down next to her and watch it burn.)", notes: 3, flag: 'eqx-bd-minji-burned', then: [
          { n: "It burned for eleven minutes. They sat shoulder to shoulder on the cold concrete with the camera's red light between them and watched the candle go down into the cream, and the cream go soft around it, and neither of them said anything, and somewhere below them the guesthouse kitchen door banged and Jaehyun's voice said something patient to someone, and the candle went out on its own, at the very end, with a little curl of smoke that the camera caught and the wind took.", sfx: 'slam' }
        ] },
        { t: "Let me film you. Just for a second. It's your birthday.", notes: 3, flag: 'eqx-bd-minji-filmed', then: [
          { s: 'minji', f: 'surprised', t: "...{.Nobody films me.}." },
          { n: "She let her. She sat in front of the cake with the candle burning and her hands in her sleeves and her face lit from underneath, and looked into the lens like it was a person she didn't trust yet, and then, for one second, like it was one she did. Solar caught that second. Minji watched it back on the little screen afterward three times without saying anything, and on the fourth she said *don't delete that*, very quietly, as if Solar ever would." }
        ] }
      ] },
      dating('minji', [
        { n: "Later, with the cake half gone and the candle long out and the camera finally, unbelievably, switched off, Minji leaned over and kissed her. It tasted of ginger and sugar. She did it like she framed things, very carefully, with all of her attention, and then less carefully, and then not carefully at all, her cold hand flat under Solar's jacket against her back, and the bay went on being black and enormous below them." },
        { s: 'minji', f: 'neutral', t: "...That wasn't on the tape." },
        { s: 'solar', f: 'happy', t: "I know." },
        { s: 'minji', f: 'happy', t: "Good. Some things I want to just have." }
      ], [
        { n: "Later, with the cake half gone, Minji leaned her head on Solar's shoulder and left it there, heavy, for a long time, and said, to the bay, that it was the best birthday she'd had in two years, and then, because she couldn't help it, that it was the best one she'd had on tape." }
      ])
    ] });

  // Rio (Rio & Saori), 5/19 (Wed, exam day): after school, the tennis courts.
  bd('rio-saori', '5/19', { title: 'item one', place: 'Gekkoukan High · Tennis Courts', time: 'After School', bg: 'gekkoukan-tennis-courts', music: 'joy',
    ask: "exam's done. i definitely failed. come to the courts!!! it's my birthday and saori says i'm allowed to hit things", yes: 'coming. hit things', ok: "ok!!! bring your arm. you're returning serves", sorry: "can't today. happy birthday rio", no: "ok!! saori will return them. badly. she's reading",
    scene: [
      { n: "The courts were empty because everyone else had gone home to cram for tomorrow's paper, and the nets sagged in the afternoon heat, and Rio was already on the baseline in her uniform skirt with her blazer thrown over the umpire's chair and a basket of balls at her feet, hitting serves into the empty far court one after another, hard, flat, every one of them in, the way you'd throw plates against a wall if you were the kind of person who didn't miss.", sfx: 'hit' },
      { n: "Saori was on the bench under the gym eaves with a book open on her knees that she wasn't reading. She looked up when Solar came round the fence and held up a folded square of paper, slightly crushed, with a sock print on it." },
      { s: 'saori', f: 'neutral', t: "The list. She found it at lunch. She read it out loud in the corridor. She cried a little. Don't tell her I told you." },
      { s: 'rio', f: 'flustered', t: "I can HEAR you. I didn't cry. There was dust. Solar! You came! Get on the other side!" },
      { n: "Solar couldn't return a Rio serve. Nobody at Gekkoukan could, except Rio, if there'd been two of her. But she went to the other side and stood there with Saori's spare racket, which was wrapped at the grip in library tape, and Rio served the first one gently, a lob practically, and Solar hit it into the net, and Rio laughed so hard she had to put her hand on her knee." },
      { s: 'rio', f: 'happy', t: "Okay! Okay. Item one: hit something. Done. Item two: let Solar watch. Item three is the best one. Saori, read item three." },
      { s: 'saori', f: 'neutral', t: "*Three. A three-person game, where nobody keeps score.*" },
      { s: 'rio', f: 'neutral', t: "She knows I can't not keep score. It's a cruel list. It's a beautiful list. Saori, get up. You're playing." },
      { n: "Saori said she couldn't, and then she did. She stood beside Solar on the near side with her skirt held flat against the wind with one hand and the racket in the other, holding it like a book she'd been asked to return, and Rio fed them balls from the basket, soft, one after another, and they hit them back however they could, into the net, over the fence, once, miraculously, into the far corner, where Rio ran it down anyway and sent it back with a little underhand flick, laughing, and nobody kept score, and Rio kept it out loud anyway, wrong, on purpose, giving the other side every point." },
      { choose: [
        { t: "(Ask her to serve one properly. Try to return it.)", notes: 3, flag: 'eqx-bd-rio-serve', then: [
          { s: 'rio', f: 'surprised', t: "...Properly properly? You'll die." },
          { n: "She served it properly. Solar saw it leave her racket and that was the last she saw of it until it was behind her against the fence. She'd got her racket out. That was all. She'd been in the right place with her racket out, and the ball had gone past the edge of the strings with a sound like a slap, and Rio threw her racket in the air and screamed.", sfx: 'hit' },
          { s: 'rio', f: 'happy', t: "{^YOU TOUCHED IT!^} You touched a real one! Saori! Did you see! Nobody touches it!" }
        ] },
        { t: "(Hand the racket to Saori. Sit on the bench and watch them.)", notes: 2, then: [
          { n: "She sat on the bench with Saori's book and watched the two of them, the one who couldn't miss and the one who couldn't hit, and Rio played the whole rally to her, softly, so Saori could reach every ball, for what had to be thirty shots, and when Saori finally hit one into the net Rio said *out* very seriously and gave her the point." }
        ] }
      ] },
      { n: "On the way out, Saori turned the list over. On the back, in pencil, very small, there was a fourth item, which Rio hadn't read out in the corridor. Solar saw it upside down: {|}*4. Next year too.* Saori folded it away before Rio could see her looking." }
    ] });

  // Cherry, 5/24 (Mon): after school, Wild-Duck Burger (the rankings went up at lunch).
  bd('cherry', '5/24', { title: 'who’s really in first', place: 'Iwatodai Strip · Wild-Duck Burger', time: 'After School', bg: 'wilduckburger', music: 'city',
    ask: "it's my birthday and i came 34th. wild-duck. corner booth. now. ur buying", yes: "on my way. i'm buying", ok: 'good. jihoon is already here. he got the booth. he did one thing right', sorry: "can't today. happy birthday cherry. you're first to me", no: 'ok. ur forgiven. eventually',
    scene: [
      { n: "The corner booth at Wild-Duck smelled of fryer oil and the lemon cleaner they used on the tables and, faintly, of whatever Jihoon had spilled on his hoodie that morning, and Cherry was in the inside seat with her back to the wall and her eyes on the door, the way she always was, and a tray of fries in front of her that she hadn't touched, which was unheard of." },
      { s: 'cherry', f: 'serious', t: "Thirty-fourth. Out of the whole year. Thirty-fourth. In Seoul I was never under fifth. I'm an exchange student. I'm exchanging myself for a worse version." },
      { s: 'jihoon', f: 'neutral', t: "I came a hundred and ninth." },
      { s: 'cherry', f: 'serious', t: "You don't count. You came a hundred and ninth on purpose so you'd have something to complain about." },
      { s: 'jihoon', f: 'happy', t: "I came a hundred and ninth because I didn't know what a cosine was in Japanese. Or Korean. Happy birthday. Eat your fries." },
      { n: "She didn't eat her fries. She ate one of Solar's instead, from Solar's tray, without looking, and then another, and the familiar theft of it settled something in her shoulders. Forty-eight days, she'd said in the text that morning, at five a.m., which was the hour she counted. Forty-eight. Solar knew what the number was. So did Jihoon. Neither of them said it. Jihoon slid his own fries across the table to Cherry's side without a word, and she took one of those too." },
      { s: 'cherry', f: 'neutral', t: "...I just want to be first at something. On my birthday. Is that so much. It's one day. In Seoul there's always something. The forum ranks you. Everybody's ranked. I hated it. I hate that I miss it." },
      { choose: [
        { t: "You're first in this booth. You've been first since the door opened.", notes: 3, flag: 'eqx-bd-cherry-first', then: [
          { s: 'cherry', f: 'surprised', t: "...That's the dumbest thing anybody's ever said to me." },
          { s: 'jihoon', f: 'neutral', t: "She's right, though. You were here at three forty. I was here at three forty-five. You beat me." },
          { s: 'cherry', f: 'happy', t: "I {^DID^} beat you. I beat you by five minutes. I'm first. Write it down. Somebody write it down." },
          { n: "Jihoon wrote it on a napkin, *CHERRY: 1ST*, in big letters, and Cherry took it and folded it and put it in her blazer pocket, and ate the rest of the fries, all three trays, while the two of them watched, and every so often touched the pocket, like a medal.", sfx: 'scratch' }
        ] },
        { t: "(Challenge her to see who can eat the most fries. Lose on purpose.)", notes: 3, then: [
          { n: "Solar lost on purpose. Jihoon lost by accident, because he started talking halfway through about the time in middle school when Cherry had beaten Junkyu at an eating contest with a broken wrist, and laughed, and choked, and Cherry won with her mouth full and both arms in the air, shouting *first*, so loudly the boy at the register dropped a tray.", sfx: 'clang' }
        ] }
      ] },
      { n: "When they left, it was getting dark, and the Strip's signs had come on, and Jihoon walked a step behind the two of them with his hands in his pockets the way he always did, like an escort nobody had hired. At the corner Cherry turned round and walked backward for a while, looking at him." },
      { s: 'cherry', f: 'neutral', t: "Yours is in March. Don't think I forgot. You're getting a cake with a number on it." },
      { s: 'jihoon', f: 'neutral', t: "March is a long way off." },
      { s: 'cherry', f: 'neutral', t: "So? I'll still be {_counting_}." }
    ] });

  /* ── Haechan, 6/6 (Sun): the daytime (the dorm kitchen, then the afternoon) as his invite, and the last ten minutes of
     his birthday in the laundry room (story event eqx-bd-haechan-late, below), which plays either way. Not an ask: he says
     where he'll be. Versions: dating (route or a kiss) / not yet. ── */
  bd('haechan', '6/6', { title: 'the soup', place: 'Iwatodai Dorm · Kitchen', time: 'Daytime', bg: 'iwatodaidorm-kitchen', music: 'tender',
    ask: "kitchen. noon. i'm attempting something. you don't have to come. i'm just saying where i'll be", yes: "i'll be there. don't touch the stove till i get there", ok: "too late. i've touched the stove", sorry: "i can't today. happy birthday. i mean it", no: "ok. it's fine. it's really fine. i'll save you some. if it's edible",
    scene: [
      { flag: 'eqx-bd-hc-day' },
      { n: "The kitchen at noon on a Sunday was the one hour it belonged to nobody, Shinjiro at the supermarket and Junpei still asleep and Mitsuru out at the Group, and when Solar came down the stairs with her hair still wet from the shower, Haechan was standing at the stove with his back to the door and a packet of dried seaweed in one hand, looking at the pot the way he looked at a sampler that had eaten a file.", sfx: 'steps-wood' },
      { n: "There was a bag from the supermarket on the counter. A small tray of beef. A bottle of soy sauce, the wrong kind, the dark kind, and a bottle of sesame oil, the right kind, and a single clove of garlic sitting alone on the board as if it had been brought in for questioning." },
      { s: 'haechan', f: 'neutral', t: "Don't say anything." },
      { s: 'solar', f: 'neutral', t: "I haven't said anything." },
      { s: 'haechan', f: 'serious', t: "You're saying it with your face. I can feel your face from here." },
      { n: "She came and stood beside him at the stove. He'd soaked the seaweed already, in Junpei's ramen bowl, and it had done what dried seaweed did, which was become about eleven times more seaweed than anybody expected, and it was rising over the rim of the bowl in a dark green wave, slowly, like something alive, and Haechan was looking at it with the specific horror of a man realizing he has made a decision he can't take back." },
      { s: 'haechan', f: 'neutral', t: "...It's for. It's a birthday thing. In Korea you have it on your birthday. You know that. Obviously you know that." },
      { s: 'haechan', f: 'neutral', t: "Last June your mom made it for me. In Incheon. The other one of you. Your eomma. She put it in front of me and said *eat* and stood there until I did. I didn't know it was going to be a thing. Nobody had done it since I was a kid." },
      { n: "He said it to the pot. He said it very flatly, the way he said everything that mattered, as if he was reading it off a receipt, and his hand with the seaweed in it had stopped moving." },
      { s: 'haechan', f: 'neutral', t: "And in Syracuse it was a party. At the house. Every year. Somebody's idea. I'd stand in the kitchen and hold a cup and watch everybody have a nice time at me." },
      { s: 'haechan', f: 'smirk', t: "So this year I thought, I'll make the soup. Myself. For myself. Like an adult. And then I bought the stuff and I realized I've never once watched how anybody makes it, I just ate it. So." },
      { choose: [
        { t: "(Take the seaweed out of his hand. Roll up your sleeves.)", notes: 3, flag: 'eqx-bd-hc-cooked', then: [
          { n: "She took it out of his hand. He let it go like it was hot. She cut it with the kitchen scissors into lengths you could get into a spoon, which was the thing nobody remembered to do, and put the pot on, and the sesame oil in, and the beef, and the garlic, crushed under the flat of the knife the way she'd seen it done in a kitchen in Incheon with the radio on and the window steamed, and he stood at her shoulder and watched every single step as if he was going to be tested on it.", sfx: 'chop' },
          { s: 'haechan', f: 'surprised', t: "You just *know* that." },
          { s: 'solar', f: 'happy', t: "I was there. Every birthday. Every one of mine. She'd let me do the garlic when I was six." },
          { s: 'haechan', f: 'neutral', t: "...Okay. Teach me the garlic." }
        ] },
        { t: "(Stand behind him. Talk him through it. Don't touch anything.)", notes: 3, flag: 'eqx-bd-hc-taught', then: [
          { n: "She talked him through it. She didn't touch anything. It was the hardest thing she'd done all week. He cut the seaweed too long and she said *shorter* and he cut it shorter, sulking, and he put the oil in and the beef and stood back from the spitting with his whole body, and she said *garlic* and he crushed it with the heel of his hand on the knife so hard the board jumped, and looked at her, and she said *perfect*, and his ears went pink.", sfx: 'chop' },
          { s: 'haechan', f: 'flustered', t: "Don't. Don't say perfect. I'm going to get a big head and burn the dorm down." }
        ] }
      ] },
      { n: "It took forty minutes. The kitchen filled up with the smell of it, sesame and beef and the sea, a smell from another country and another kitchen, and Solar's throat did something with it she didn't let it finish doing. Koromaru came and lay in the doorway with his nose on his paws. Junpei came down at one in his boxer shorts, smelled it, said *whoa*, looked at the two of them at the stove, said *WHOA*, and went straight back upstairs, which was the most tactful thing Junpei had done in two lives." },
      { n: "They ate it at the counter, standing, out of the two least chipped bowls, because sitting down at the table would have made it a meal and he wasn't ready for it to be a meal. He ate the whole bowl without stopping. Then he stood with the empty bowl in both hands and didn't put it down." },
      { s: 'haechan', f: 'neutral', t: "...It's good. It's really good. It tastes like hers. {_How does it taste like hers._}" },
      { s: 'solar', f: 'neutral', t: "It's her recipe." },
      { s: 'haechan', f: 'neutral', t: "No. I mean. I don't know what I mean." },
      { n: "He put the bowl down, finally, and stood there with his hands on the edge of the counter, and Solar watched him and knew, without anybody saying it, that it wasn't the soup. It was that somebody had stood beside him while it was made. That was the part nobody had done since he was a kid, and the part he'd come down at noon on his birthday without asking for.", sfx: 'set-down' },
      { choose: [
        { t: "(Give him the supermarket receipt. 6/6, printed along the bottom.)", notes: 3, flag: 'eqx-bd-hc-receipt', then: [
          { n: "It was in the bag. She smoothed it flat on the counter: seaweed, beef, sesame oil, the wrong soy sauce, one clove of garlic, the date and the time along the bottom in purple ink. She slid it across to him.", sfx: 'page' },
          { n: "He looked at it for a long time. He'd kept a receipt every night since April, one for each, pinned in rows above his desk, and he knew she knew; she'd stood in front of that wall and read every one of them. He folded this one very carefully along its own creases and put it in the breast pocket of his shirt, over his heart, where it made a small square." },
          { s: 'haechan', f: 'neutral', t: "...That's the one for today. Yeah. That's the one." }
        ] },
        { t: "Happy birthday, Haechan.", notes: 3, then: [
          { n: "She said it plainly. Not like a song, not like Hanni at eleven in the group chat with seven exclamation marks. Just his name, at the counter, with the soup steam still going up between them." },
          { s: 'haechan', f: 'happy', t: "...Yeah. Thanks. Say it again later. {|}I wasn't ready." }
        ] },
        { t: "(Hum it. Badly. On purpose. Wrong key.)", notes: 2, flag: 'eqx-bd-hc-sang', then: [
          { n: "She hummed the birthday song in a key that didn't exist. He winced through the whole first line. On the second he started laughing, the real laugh, the one that bent him over the counter, and on the third he came in underneath her in perfect harmony, out of reflex, because he couldn't physically stand to let a wrong note go by unfixed, and then he was humming his own birthday song in tune to her out of tune, and they both had to stop." }
        ] }
      ] },
      { place: 'Iwatodai Dorm · Lounge', time: 'Afternoon', bg: 'iwatodaidorm-livingroom', music: 'tender', soft: true },
      { n: "The afternoon went slow, the way only one afternoon a year can, the rain from the night before still dripping off the gutters and the light gray and soft through the big windows and the dorm full of the low noises of people being kind to someone by leaving him alone. Hanni had put a cake in the fridge with a note on it that said *HAECHAN — DO NOT OPEN UNTIL SIX — I MEAN IT — HANNI* and under that in Hyein's handwriting *she means it.*", sfx: 'drip' },
      dating('haechan', [
        { n: "They ended up in his room because the lounge kept filling up. The door was open the width of a hand and then it wasn't. He had the window open an inch on the wet street, and the T-shirt of hers still over the lamp, and the receipts on the wall, and he sat down on the end of the bed and pulled her by both wrists until she was standing between his knees and looked up at her, and didn't say anything, and the quarter-inch thing happened at the corner of his mouth and then the whole half." },
        { s: 'haechan', f: 'smirk', t: "This is my present. I've decided. I'm the birthday boy. I get to decide." },
        { s: 'solar', f: 'neutral', t: "You haven't said what it is." },
        { s: 'haechan', f: 'smirk', t: "I don't have to say. That's the other present." },
        { n: "He kissed her the way he played a song he knew by heart, not hurrying, all the way through, his hands at her waist and then under the hem of her shirt, warm against her back, and she put her fingers in his hair, which he'd cut for no reason that week and which she'd been wanting to put her hands in since, and he made a sound into her mouth she'd remember for a while, and pulled her down." },
        { n: "Somebody knocked at five, Hanni, at the door, very loud, saying *SIX O'CLOCK, CAKE, BOTH OF YOU, I KNOW*, and went away again before anyone could answer, and Haechan laughed into Solar's neck so hard the bed shook, and didn't let go of her, and didn't get up, and it was a good while yet before either of them did.", sfx: 'knock' }
      ], [
        { n: "They ended up on the lounge couch because it was the only place in the building nobody would ask them to move from. He sat at one end with his headphones round his neck and the recorder on his knee, not working, he said, it was his day off, he was allowed a day off, and she sat at the other end with her feet tucked under her and a book she didn't read, and somewhere in the third hour, without either of them deciding it, the space between them on the cushions closed." },
        { n: "He fell asleep first. He'd say later that he didn't, that he'd been resting his eyes, but his head came down on her shoulder at a quarter to five and stayed there, heavy and warm and smelling of sesame oil, and she sat very still with his hair against her cheek and the rain dripping off the gutters and didn't move for an hour, because she didn't want to, and that was its own kind of present, the kind you only notice you've given after." },
        { n: "Hanni came in at six with the cake, saw them, put her finger to her lips at Hyein behind her, and took one photo, very quietly, which she'd deny until the end of the year." }
      ])
    ] });

  /* ── Haechan's last ten minutes (story event, 6/6 late): plays whether or not she spent the day with him. ── */
  const HC_LATE = { id: 'eqx-bd-haechan-late', date: '6/6', slot: 'late', consumes: true, title: 'ten minutes', place: 'Iwatodai Dorm · Laundry Room', time: 'Late Night',
    cast: { solar: 'Solar', haechan: 'Haechan' },
    scene: [
      { bg: 'iwatodaidorm-laundryroom-night', music: 'night' },
      { n: "At ten to twelve the dorm had gone quiet the way it did now, every door shut and every window latched per the rota, Hanni's voice in the hall at half eleven doing the count like a flight attendant, and Solar came down the back stairs in her socks with her phone in her hand and the light of the laundry room under the door, warm, yellow, the way it always was at this hour, and the dryer going, thumping softly on the turn with nothing in it.", sfx: 'steps-carpet' },
      { n: "He was on top of it. Of course he was. Sitting on the lid of the running one with his knees up and his headphones round his neck and two cans from the machine at the bottom of the strip beside him, the barley tea and the grape one, one already open." },
      { ifFlag: 'eqx-bd-hc-day', then: [
        { n: "He'd changed his shirt since the afternoon. The receipt was in the pocket of the new one. She could see the square of it. He'd moved it over." },
        { s: 'haechan', f: 'neutral', t: "Ten minutes left. I've been counting. I've never counted one down before. You're supposed to count to them, not away from them." },
        { s: 'solar', f: 'neutral', t: "How was it?" },
        { s: 'haechan', f: 'neutral', t: "The day? It was a day. It was a whole one. I had soup and cake and a nap and Junpei tried to give me a bet slip as a present. It was a good day." },
        { s: 'haechan', f: 'neutral', t: "I'm not used to it. Having a whole one. I keep waiting for the bit where I have to say thank you to a room." }
      ], else: [
        { s: 'haechan', f: 'surprised', t: "...Oh. Hey. I didn't think you'd." },
        { s: 'haechan', f: 'neutral', t: "It's fine. I mean it. Hanni made a cake. Junpei gave me a bet slip as a present. It said *odds you cry: 4 to 1*. I didn't cry. He lost money. Good day." },
        { s: 'haechan', f: 'neutral', t: "I made the soup. Myself. It came out like dishwater with seaweed in. I ate the whole thing anyway. That's the rule. You eat it." },
        { n: "He said it lightly and looked at the can in his hand and not at her, and she stood in the doorway and felt the day she hadn't come down for go through her like cold water, all at once, all of it, the noon she'd spent somewhere else and the kitchen he'd stood in alone with a packet of seaweed and nobody at his shoulder." },
        { s: 'haechan', f: 'neutral', t: "Don't do the face. I can feel the face. It was a good day. Ten minutes left. Come and have the ten minutes." }
      ] },
      { n: "She climbed up beside him. The lid of the dryer was warm through her pajama pants, the whole machine humming against the backs of her legs like a big animal asleep, and he handed her the unopened can without looking, the grape one, and she opened it and it hissed, and they sat there.", sfx: 'can' },
      { choose: [
        { t: "(Put your head on his shoulder. Watch the clock over the door.)", notes: 3, flag: 'eqx-bd-hc-late-clock', then: [
          { n: "They watched the clock. The second hand went round. Eleven fifty-four. Eleven fifty-five. He breathed slow and even against her hair and once, at fifty-seven, he turned his head and put his mouth against the top of her head, not a kiss exactly, just there, and kept it there.", sfx: 'tick' }
        ] },
        { t: "Happy birthday. I wanted to say it before it stopped being today.", notes: 3, flag: 'eqx-bd-hc-late-said', then: [
          { s: 'haechan', f: 'neutral', t: "...Yeah. Okay. Yeah." },
          { s: 'haechan', f: 'happy', t: "That's the one I was waiting for. I didn't know I was waiting for it. Hanni's had seven exclamation marks. That one had none. That's how I know it's the good one." }
        ] },
        { t: "(Take his hand. Squeeze it three times.)", notes: 3, then: [
          { n: "She took his hand between them on the warm lid and squeezed it, three times, slow. He didn't look at her. He squeezed back, three, and then, after a second, a fourth, which wasn't anything, which wasn't a code anybody had agreed on, which he just did, and didn't explain." }
        ] }
      ] },
      dating('haechan', [
        { n: "At eleven fifty-nine he kissed her, slow, tasting of barley tea, with his hand on the back of her neck, and didn't stop when the minute changed." }
      ], [
        { n: "At eleven fifty-nine he leaned his head back against the shelf of detergent and closed his eyes and smiled at the ceiling, the whole smile, the one he didn't let anybody see, and she saw it, and didn't say so." }
      ]),
      { n: "Then it was twelve, and the dryer {_stopped_}." },
      { n: "Not wound down. Stopped, mid-turn, with a thump, and the light went red, the whole room at once, the yellow bulb gone the color of the inside of a closed eye, and the cans on the lid stood still in their own red shadows, and somewhere upstairs Koromaru gave one low thin note through a door and was quiet.", sfx: 'thud' },
      { s: 'haechan', f: 'neutral', t: "...There it goes. {|}Made it, though." },
      { n: "He didn't let go of her hand. Whatever he kept from tonight would have tomorrow's date on it now. He held her hand in the red with the dryer dead under them both and said, very quietly, that it had been a good one. The best in two lives. And then, because he couldn't help it, that she wasn't to tell anyone he'd said so." }
    ] };

  /* ── June-August ── */

  // Junpei, 6/15 (Tue): evening, Hagakure (rainy season).
  bd('junpei', '6/15', { slot: 'evening', title: 'the house always wins', place: 'Iwatodai Strip · Hagakure Ramen', time: 'Evening', bg: 'hagakure-ramen', music: 'city',
    ask: 'hagakure. 7. my birthday my treat. that is the bit. you have to let me do the bit', yes: "ok. i'm letting you do the bit", ok: 'YES. the bit lives', sorry: "can't tonight. happy birthday junpei", no: "the bit is wounded but it'll live",
    scene: [
      { n: "Hagakure in the rain was steam on the windows and the drip off the awning and the old cook's radio playing a baseball game nobody was listening to, and Junpei was at the long counter in his cap with two stools saved, one under his bag and one under his arm, and a laminated menu he was holding up in front of his face like a fan, as if he were incognito." },
      { s: 'junpei', f: 'happy', t: "Sit, sit, sit. Order whatever. Order the challenge bowl. Don't order the challenge bowl, you'll die and it'll be on me. Order the normal one. It's on me." },
      { s: 'solar', f: 'neutral', t: "It's your birthday. I'm supposed to get yours." },
      { s: 'junpei', f: 'neutral', t: "Nope. Nuh-uh. That's the bit. On my birthday I buy. Since I was a kid. My old man used to take me to a stand by the station and make me pay for both bowls out of my own allowance. He said *a man pays on his birthday so he knows what he's worth*. I was eight. I didn't know what that meant. I still don't." },
      { n: "He said it laughing and then the laugh went somewhere, the way it did with him, quick, into his cap, and he fiddled with the brim. His father lived ten minutes from here. Solar knew that, and knew he knew it, and knew he hadn't been, not once since April, not even to look at the building." },
      { n: "The bowls came. He paid. He made a whole show of paying, counting out coins on the counter one at a time and telling the old cook the odds on each of them, and then they ate, and it was good, and the rain went on, and somewhere around the bottom of the bowl he stopped talking, which was the thing to notice with Junpei.", sfx: 'coins' },
      { s: 'junpei', f: 'neutral', t: "...Last year I didn't do one. My birthday. You were sitting two desks over and I didn't tell you. I didn't tell anybody. I didn't figure there was anybody {_who'd want to know_}." }, // Dec 13 2026 (Kat's answers) (Solar sat with him in 2-F last June)
      { n: "He didn't say why. He turned his bowl on the counter a quarter turn, and another, and Solar didn't say anything either; she'd been two desks away from him last June and hadn't known, and that was hers to carry, not his." }, // Dec 13 2026 (Kat's answers) (no 'after': the timing didn't fit)
      { s: 'junpei', f: 'neutral', t: "This year everybody knows. Yuka-tan told the group chat. It's on Ken's calendar. There's a board in the lounge. I put the board there. I'm an idiot. I put up my own board." },
      { choose: [
        { t: "(Put a coin on the counter.) My bet: you get exactly what you wanted.", notes: 3, flag: 'eqx-bd-junpei-bet', then: [
          { s: 'junpei', f: 'surprised', t: "...What did I want?" },
          { s: 'solar', f: 'happy', t: "For everybody to know. And for nobody to make you say why." },
          { n: "He looked at the coin for a long time. Then he picked it up and put it in his breast pocket and buttoned the pocket over it." },
          { s: 'junpei', f: 'happy', t: "Paid out. House pays out. Don't tell anyone the house paid out, they'll all want in." }
        ] },
        { t: "(Order him a second bowl. Pay before he can stop you.)", notes: 2, then: [
          { s: 'junpei', f: 'flustered', t: "That's— you can't— that's against the {^BIT^}—" },
          { n: "He ate the second bowl too. All of it. Complaining the whole way down about the integrity of the bit, with his cap pushed back and his ears red, and the old cook put a second egg in it without being asked." }
        ] }
      ] },
      { n: "They walked back in the rain under one konbini umbrella because he'd left his at the dorm on purpose so he'd have to share. When they came in, the lounge had a banner over the TV that said *HAPPY BIRTHDAY STUPEI* in Yukari's handwriting, and Shinjiro had made a cake shaped, very approximately, like a baseball, and the odds board had been crossed out and rewritten by somebody, probably Aigis: *Junpei receives: everyone. Odds: 1 to 1.*", sfx: 'steps-concrete' }
    ] });

  // Yukari, 7/14 (Wed, exam day): after school, the archery range. Her mother's birthday text.
  bd('yukari', '7/14', { title: 'two texts a year', place: 'Gekkoukan High · Archery Range', time: 'After School', bg: 'gekkoukan-archery-range', music: 'tender',
    ask: "range after the exam? not a birthday thing. just shooting. you can watch. or not", yes: 'watching', ok: "ok. if you're there you're there", sorry: "can't today. happy birthday yukari", no: "ok. not a big deal",
    scene: [
      { n: "The range was supposed to be shut for exams, which meant Yukari had a key, because of course she did, and the targets at the far end were swimming a little in the heat coming off the sand, and she'd shot eleven already when Solar came in. Eleven in the gold. She didn't look round. She nocked the twelfth." },
      { s: 'yukari', f: 'neutral', t: "Don't say it yet. I'm counting." },
      { n: "The twelfth went in beside the eleventh with a sound like a book shut. Then she lowered the bow and turned round and there was a look on her face Solar knew from the other year, the look she'd had standing outside the Kirijo office with a folder pressed against her chest, braced for something nobody had said yet.", sfx: 'thud' },
      { s: 'yukari', f: 'neutral', t: "My mom texted. At 6:02 this morning. She does it every year at 6:02. I think she sets an alarm." },
      { s: 'yukari', f: 'neutral', t: "Two texts a year. New Year and my birthday. It's a system. It works. I told you that. It works fine." },
      { n: "She held the phone out. Solar didn't take it; Yukari didn't really want her to; she just wanted her to see that it existed. On the little screen, under her mother's name: *Happy birthday, Yukari. I'm coming on Saturday. Is that all right? I can stay at a hotel.*" },
      { s: 'yukari', f: 'sad', t: "...{_*Is that all right.*_} She's never asked me that. She's never asked me anything. She'd just come or not come." },
      { s: 'yukari', f: 'serious', t: "I haven't answered. It's been nine hours. I've shot a hundred and forty arrows. My shoulder's going to fall off." },
      { choose: [
        { t: "You don't have to answer today. Today you can just have it.", notes: 3, flag: 'eqx-bd-yukari-kept', then: [
          { n: "Yukari looked at her. Then at the phone. Then she put it face down on the bench, gently, the way you'd lay down something sleeping, and picked up the bow.", sfx: 'set-down' },
          { s: 'yukari', f: 'neutral', t: "...Okay. Today I just have it. Tomorrow I'll answer. Probably. Shut up." }
        ] },
        { t: "(Sit on the bench. Wait while she types.)", notes: 3, flag: 'eqx-bd-yukari-typed', then: [
          { n: "She typed for a long time. Deleted. Typed. Solar watched the sand and the targets and didn't watch her, which was what she'd want. In the end Yukari sent two words and put the phone in her bag fast, like it might bite, and didn't say what they were, and Solar didn't ask, and when Yukari picked the bow up again her hands were steady." }
        ] }
      ] },
      { n: "She shot three more. Then she handed Solar the bow, which she never did, and stood behind her with her hands flat on Solar's back between the shoulder blades, the way she'd been taught, *back, not arms*, and said nothing while Solar drew, and the arrow went into the sand two meters short of the target and stuck there, quivering, and Yukari laughed. {|}Out loud. It went across the empty range like something let out of a box.", sfx: 'soft' },
      { s: 'yukari', f: 'flustered', t: "That was terrible. That was the worst shot I've ever seen. Happy birthday to me. Thank you. Don't tell Junpei I laughed." }
    ] });

  /* ── Jaehyuk, 7/23 (story event, late): the night after they came through; follows eqx-hate-club (evening), which ends
     on the guesthouse roof at eleven with the crew loud in the kitchen. Not a holiday: on 7/23 nobody could have invited her. ── */
  const JAEHYUK = { id: 'eqx-bd-jaehyuk', date: '7/23', slot: 'late', consumes: true, title: 'one candle, two lives', place: 'Kirijo Guesthouse · Kitchen', time: 'Late Night',
    cast: { solar: 'Solar', jihoon: 'Jihoon', junkyu: 'Junkyu', jaehyuk: 'Jaehyuk', asahi: 'Asahi', hyunsuk: 'Hyunsuk' },
    scene: [
      { bg: 'kirijo-guesthouse-lobby', music: 'joy' },
      // BG: kirijo-guesthouse-lobby stands in for the guesthouse kitchen at night.
      { n: "At twenty to twelve Junkyu's voice came up the roof stairs, loud enough that Jihoon flinched, shouting that it was an emergency, a {^REAL^} one, everybody downstairs, NOW, and when they came down, the guesthouse kitchen had all its lights on and the four of them were standing round the little table by the rice cooker with a konbini roll cake on a plate in the middle of it and one candle stuck in it, unlit, leaning." },
      { s: 'hyunsuk', f: 'neutral', t: "It's his birthday. It's been his birthday since midnight last night. He didn't say. We were in a car and then we were on a curb in another country and he didn't say." },
      { s: 'jaehyuk', f: 'flustered', t: "It didn't come up! When would it come up! *Oh, by the way, the light went red and we're in Japan, also I'm a year older*—" },
      { s: 'junkyu', f: 'happy', t: "I remembered at eleven thirty! In the shower! I came out with shampoo in my hair! Asahi ran to the konbini in slippers!" },
      { s: 'asahi', f: 'neutral', t: "...They only had the roll cake. And one candle. The clerk said *only one?* I said *one is enough*. He looked at me like I was a poem." },
      { n: "Nobody had a lighter. They looked at the gas ring and at each other. Then Jihoon put his hand in the front pocket of his hoodie and took out a lighter, a cheap clear plastic one, half full, and everybody went quiet for one second, the specific quiet of four people who knew exactly what he used to carry it for." },
      { n: "He lit the candle. His hand was steady. He put the lighter back in the pocket and left his hand there, flat, and Cherry, asleep on the lounge couch through the doorway with her shoes on, didn't wake up.", sfx: 'click' },
      { s: 'jihoon', f: 'neutral', t: "Sing, then. Quick. Before twelve. The lights do a thing at {!twelve!}." },
      { n: "They sang. Badly, in Korean, the four of them and Jihoon and Solar, crowded round a roll cake in a borrowed kitchen in a town they'd been in for not quite twenty-four hours, and Jaehyuk stood over it with his arms crossed and his face going redder and redder, trying not to smile and failing on every line." },
      { choose: [
        { t: "(Sing the last line in Japanese, for luck.)", notes: 2, flag: 'eqx-bd-jaehyuk-sang', then: [
          { n: "She sang the last line in Japanese, alone, and Junkyu stared at her, and then demanded she teach it to him, right now, and got it wrong three times, and the candle had burned halfway down before anyone remembered it." }
        ] },
        { t: "Make a wish. A good one. You've had a long day.", notes: 2, then: [
          { s: 'jaehyuk', f: 'neutral', t: "...Yeah. I have." },
          { n: "He closed his eyes for a long time. Longer than you'd think. Long enough that Hyunsuk stopped grinning." }
        ] }
      ] },
      { n: "He blew it out at eleven fifty-eight. Junkyu cut the roll cake into five pieces with a butter knife and then into six when he saw Solar counting, and they ate it standing up with their fingers, and Jaehyuk said it was the worst cake he'd ever had and ate two pieces, and nobody asked him what he'd wished for, because it was obvious, and because none of them could have said whether they'd have wished the same thing.", sfx: 'slice' },
      { n: "At twelve the lights went red. {|}Junkyu screamed. Jihoon didn't. He stood very still by the rice cooker with the dead candle in his hand, the smoke still curling off it in the red, and said, quite calmly, *welcome to Japan*.", sfx: 'glitch' }
    ] };

  // Chaewon, 8/1 (Sun, summer break): daytime. The day after the wake.
  bd('chaewon', '8/1', { title: 'nothing with a door', place: 'Port Island · Seaside Park Beach', time: 'Daytime', bg: 'eqx-seaside-beach-august', music: 'tender',
    ask: "it's my birthday. i don't want to count anything today. the beach? there are no doors at the beach", yes: 'the beach. no doors', ok: 'ok. good. eleven. the steps by the lifeguard hut', sorry: "can't today. happy birthday chaewon", no: 'ok. i will count the waves. fine',
    scene: [
      { n: "The beach below Seaside Park on the first of August was the whole town at once, umbrellas and coolers and kids with buckets and somebody's radio playing the same summer song as everybody else's radio, and Chaewon was sitting on the concrete steps by the lifeguard hut with her sunglasses on her head and her knees pulled up and her hands flat on her shins, very still, the stillness of someone who has told herself not to do something and is doing it anyway, on the inside." },
      { s: 'chaewon', f: 'neutral', t: "Three hundred and twelve. On the sand. Between here and the pier. I counted on the way down. I said I wouldn't." },
      { s: 'solar', f: 'neutral', t: "Happy birthday." },
      { s: 'chaewon', f: 'happy', t: "...Thank you. Three hundred and thirteen. You." },
      { n: "Yesterday had been the funeral hall. The bowl of rice set out for a man who had eaten every supper at the long table all summer and been found at it. Chaewon had stood at the back of the hall and counted everybody in and everybody out, and there had been one more out than in, because Kazuha had stepped outside to be sick, and Chaewon had made Solar go and find her, and they'd come back, and the count had come right, and Chaewon had breathed out for the first time all afternoon." },
      { s: 'chaewon', f: 'neutral', t: "Mrs. Oka left a tin at the gate this morning. A ribbon on it. *For the girl who counts us in.* Eunchae cried. Sakura said it was the nicest thing anybody's ever done. Kazuha put a little of the rice from her saucer next to it on the gatepost, I don't know why." },
      { s: 'chaewon', f: 'neutral', t: "I didn't open it. I left it on the hall table. I don't know why either. I just didn't want anything with a lid today." },
      { choose: [
        { t: "Then we won't count anything. Not the waves. Not me.", notes: 3, flag: 'eqx-bd-chaewon-none', then: [
          { n: "She tried. She lasted eleven minutes, which Solar counted for her, silently, so she wouldn't have to. Then a little boy ran past them up the steps with a bucket and Chaewon's lips moved, *three hundred and fourteen*, and she heard herself, and put her face in her knees and laughed until her shoulders shook.", sfx: 'run-concrete' },
          { s: 'chaewon', f: 'happy', t: "I can't. I can't do it. I've been doing it in three lives. It's like breathing. I'm sorry. Count me, then. {.Just me.}. For today." }
        ] },
        { t: "(Get two ice creams from the stand. Hand her one. Count it out loud: one.)", notes: 3, then: [
          { s: 'solar', f: 'happy', t: "One." },
          { s: 'chaewon', f: 'surprised', t: "...One. Okay. One. That's a good number. That's a very small, very good number." },
          { n: "She ate it with her sunglasses down and her shoulders down and the melt running onto her wrist, and Solar watched the sand and didn't watch her, and for twenty minutes neither of them counted anything at all, or if they did, neither of them said." }
        ] }
      ] },
      { n: "When they went back up the hill at four, the others were waiting at the boarding-house gate with a cake on a tray, Eunchae holding it, Sakura holding Eunchae, Kazuha holding the gate, and Yunjin a little apart with her hands in her pockets, having come all the way across town from the dorm for this. Chaewon stopped on the path. Her lips moved. Four, Solar saw her count, and then five, and then, very small, six, the last one herself." },
      { s: 'chaewon', f: 'happy', t: "...Everybody. Good. {_Everybody._}" },
      { n: "On the walk to the gate Sakura caught Solar's sleeve and said, low, that hers was in March, and that March was after, and that they'd do it wherever they all were, on purpose, and then let go before Solar could ask what *after* meant to her." }
    ] });

  // Mark, 8/2 (Mon, summer break): evening, the seagull piano, then the pier.
  bd('mark', '8/2', { slot: 'evening', title: 'requests', place: 'Port Island Station · Central Concourse', time: 'Evening', bg: 'station-concourse-evening', music: 'tender',
    ask: "hey. you around tonight. no reason. i'm at the piano. there's a can on it. i didn't put it there", yes: "i'm around. i'll come", ok: 'ok. cool. great. ok', sorry: "can't tonight. but. happy birthday, mark", no: "ok. how did you. ok. haechan. ok. thanks",
    scene: [
      { n: "The seagull piano stood in the middle of Port Island Station's concourse with its painted birds flying across the lid and a can of iced coffee on top of it, sweating a ring onto the wood, and Mark was playing something slow with his coat on, in August, at seven in the evening, in the heat that came up off the tiles, with the commuters going round him like water round a post." },
      { n: "He saw her and didn't stop playing. He did the thing with his chin, the half nod, and kept going, and rubbed the back of his neck with one hand between phrases while the other kept the melody, which was a trick nobody else she'd ever known could do and which he'd never once admitted was a trick." },
      { s: 'mark', f: 'neutral', t: "He put it there at six. Walked past. Put it down. Walked away. Didn't look at me. That's what we do. That's like. That's a whole conversation." },
      { s: 'solar', f: 'neutral', t: "Happy birthday, Mark." },
      { s: 'mark', f: 'neutral', t: "Yeah. Thanks. Sol. It's not a big deal. I'm just playing. People are dropping coins. A kid asked me for the cartoon song with the cat. I did it. I don't know it. I faked it." },
      { s: 'mark', f: 'neutral', t: "...You want one? A request. Birthday rules, the birthday person plays requests. That's a rule. I just made it up." },
      { choose: [
        { t: "Play what you'd play if nobody was listening.", notes: 3, flag: 'eqx-bd-mark-unheard', then: [
          { n: "He thought about it for a long time with his hands on his knees. Then he played something she didn't know. Something with no tune you could hum, slow, with a lot of space in it, the kind of thing he'd have played at two in the morning in the practice rooms at home with the door shut and the lights off, and a woman with shopping bags stopped and stood and listened to the whole thing, and when it ended she put a thousand-yen note on the lid next to the can and walked off without a word." },
          { s: 'mark', f: 'neutral', t: "...Huh. I've never played that for anybody. It's not done. I didn't know it was any good." }
        ] },
        { t: "(Put your finger on the fifth note. Leave it there.)", notes: 3, flag: 'eqx-bd-mark-fifth', then: [
          { n: "She reached past him and put one finger on the key. She didn't press it. He looked at her finger, and then at her, and his hands stopped." },
          { n: "Then he played the four notes. The ones he'd been playing since the other year, the ones he couldn't finish. And she pressed hers, the fifth, and it rang out over the concourse into the noise of the trains, and he sat back on the bench and laughed, quietly, not his usual laugh, and rubbed the back of his neck, and didn't say anything at all for a while.", sfx: 'chime' }
        ] }
      ] },
      { place: 'Port Island · Pier', time: 'Night', bg: 'port-island-pier-night', music: 'night', soft: true },
      { n: "Afterward they walked to the end of the pier with the can, which he'd finally opened, and sat on the last bollard but one with their legs over the black water and the lights of the town strung along behind them. He kept his coat on. Something in the inside pocket made a stiff square against his side; he sat with his arm over it without seeming to notice he did.", sfx: 'can' },
      { s: 'mark', f: 'neutral', t: "Last year I was at home. It was a different kind of year. You know. You know better than anyone." },
      { s: 'mark', f: 'neutral', t: "This year there's a can on a piano. That's it. That's the whole present. And it's {_the best one I've had_}. That's so stupid. Don't say anything." },
      { n: "She didn't. They sat on the bollard until the last monorail went over, and when he walked her to the station he didn't take his coat off, and she didn't ask him to, and at the gate he said *thanks, Sol*, like he'd been saving it all evening and still hadn't found a better way to say it." }
    ] });

  // Jaemin (Jaemin & Sunoo), 8/13 (Fri, Obon's welcome fire): daytime, Mandragora karaoke.
  bd('jaemin-sunoo', '8/13', { title: 'buy one, get one', place: 'Paulownia Mall · Karaoke', time: 'Daytime', bg: 'paulownia-karaoke', music: 'joy',
    ask: "my lady. mandragora. 2pm. sunoo's bringing the cake he wouldn't let me see. it's my birthday and i'm told that means i get to sing first", yes: 'on my way. sing first', ok: 'excellent. the big booth. as always', sorry: "can't today. happy birthday jaemin", no: "a tragedy. i'll sing your part",
    scene: [
      { n: "The biggest booth at Mandragora smelled of fruit-flavored smoke from the machine they weren't supposed to use and the old vinyl of the benches and Sunoo's cake, which was sitting under a tea towel on the table in the middle of the room like something in a magic act, and Jaemin was standing on the bench in his socks with a microphone in each hand, mid-song, singing both parts of a duet very badly and very seriously." },
      { s: 'jaemin', f: 'happy', t: "My lady! You're just in time! I'm doing both parts! Sunoo won't sing with me until I've blown out the candles, he says it's bad luck—" },
      { s: 'sunoo', f: 'happy', t: "It IS bad luck! My grandmother says you don't sing over a cake till it's been wished on. Sit down. Sit down, Solar. Happy— he keeps— Jaemin, get {^DOWN^}—" },
      { n: "He got down. He sat between them on the bench and Sunoo lifted the tea towel, and under it was a cake so careful it hurt to look at, three layers, peaches on top in a fan, and a little piped sun in the middle in orange icing, with rays, and Jaemin looked at it and didn't say anything at all for a full five seconds, which Solar had never in her life seen him do.", sfx: 'cloth' },
      { s: 'jaemin', f: 'neutral', t: "...{.That's a sun.}." },
      { s: 'sunoo', f: 'neutral', t: "Because of the card. Your card. The Sun. Mine's the Sun too. So it's both of us. Is it stupid? It's stupid." },
      { s: 'jaemin', f: 'neutral', t: "It's not stupid." },
      { n: "He said it plainly. No pitch in it at all. No *my lady*, no deal, nothing to sell. And then, because he couldn't bear it, he picked up the knife and offered to auction the first slice." },
      { s: 'jaemin', f: 'happy', t: "Opening bid. One slice of Sunoo's sun. Buy one, get one free. Today only. Birthday pricing. My lady, I'll take a bid from you, I'll take anything, I'll take a smile—" },
      { choose: [
        { t: "I'll buy it. Then I'm giving it back to you. It's yours.", notes: 3, flag: 'eqx-bd-jaemin-bought', then: [
          { n: "She put a ten-yen coin on the table. He looked at it, and at her, and his salesman's face did something complicated and fell off, and underneath it he was just a boy who'd been given a cake.", sfx: 'coins' },
          { s: 'jaemin', f: 'neutral', t: "...You can't buy something and give it back. That's not how it works." },
          { s: 'solar', f: 'happy', t: "It's how it works today." },
          { s: 'sunoo', f: 'happy', t: "Eat the cake, hyung. Eat your sun." }
        ] },
        { t: "(Take the microphone. Sing the other part of the duet.)", notes: 3, then: [
          { n: "She took his second microphone and sang the girl's part, badly, and he sang his, worse, and Sunoo laughed until he had to lie down on the bench, and at the end Jaemin held the last note far too long, on purpose, with his eyes shut and his free hand on his heart, and when he opened them he was looking at the cake." }
        ] }
      ] },
      { n: "They ate it out of paper cups with plastic spoons, the whole thing between three of them, which shouldn't have been possible. Sunoo said his birthday had been in June. He'd been at home for it, in Seoul, at the café, on his own, and he'd made himself seaweed soup and burned his tongue on it. He said it lightly and then looked at the peaches for a while." },
      { s: 'sunoo', f: 'neutral', t: "...Next year I'll make yours again. Wherever. I'll mail it if I have to. I'll put it in a box with ice." },
      { s: 'jaemin', f: 'happy', t: "It'll arrive as soup." },
      { s: 'sunoo', f: 'happy', t: "Then you'll have soup. Birthday soup. That's a tradition too. Isn't it, Solar." },
      { n: "On the way out of the mall the shops were setting little bundles of hemp stalks in their doorways for the welcome fires, the ones you light at dusk on the first night of Obon so the dead can find the way home, and Jaemin stopped at one and looked at it for a moment longer than he looked at anything else, and didn't say why." }
    ] });

  // Kazuha, 8/15 (Sun): her 8/9 fell while Solar was in Incheon; she kept it. Daytime, the flat stones at Naganaki.
  bd('kazuha', '8/15', { title: 'a birthday kept', place: 'Naganaki Shrine · Flat Stones', time: 'Daytime', bg: 'eqx-naganaki-flat-stones', music: 'tender',
    ask: 'Solar-ssi. The flat stones, after lunch. My birthday was the ninth. I kept it for when you were back.', yes: "i'm back. i'll be there", ok: 'Good. Barefoot, if you can bear the stones. They are warm.', sorry: "i can't today. i'm sorry. happy birthday, kazuha", no: "That's all right. A birthday kept is not spoiled. It will keep another day.",
    scene: [
      { n: "The flat stones behind the main hall at Naganaki held the heat of the whole August afternoon and gave it back up through the soles of your feet, and the cicadas in the camphor tree were so loud they stopped being a sound and became a kind of weather, and Kazuha was standing at the stone lantern with one hand resting on it like a barre, her heel lifted, her other arm out, perfectly still, in a white T-shirt, barefoot." },
      { s: 'kazuha', f: 'happy', t: "Solar-senpai. You came. Take off your shoes. The stones are kind today." },
      { n: "There was a saucer on the lantern's base. A little white saucer of rice, the kind Kazuha left out every night at the boarding house, for whatever followed you, and beside it a second saucer with a single slice of castella on it, cut very neatly." },
      { s: 'kazuha', f: 'neutral', t: "One for the friend who follows. One for me. On the ninth I was at the house. Everyone was kind. Chaewon counted us. Mrs. Oka made red-bean rice. I ate a little. Then I came here alone and did my barre at the lantern and I thought, I'll keep the rest, until Solar-ssi is back from the sea." },
      { s: 'kazuha', f: 'neutral', t: "My grandmother says, a birthday kept is {_not spoiled_}. She was talking about rice cakes. She is always talking about rice." },
      { n: "She said it lightly, and her heel came down, and her arm came down, and for a second she looked at the saucer of rice with an expression Solar couldn't read, the look of someone checking whether a thing they'd left out had been touched. {|}It hadn't. The rice was dry and white and perfect. She seemed relieved, and then, faintly, not." },
      { choose: [
        { t: "(Take off your shoes. Stand at the lantern beside her.)", notes: 3, flag: 'eqx-bd-kazuha-barre', then: [
          { n: "Solar took off her shoes and the stones burned and then didn't, and she stood beside her with a hand on the lantern, and Kazuha put two fingers between her shoulder blades and pressed, gently, until she was straight, and said *plié*, and Solar went down, wobbling, and came up, and Kazuha said *good* in a voice so warm it was nearly a laugh." },
          { s: 'kazuha', f: 'happy', t: "Again. Slower. This is my present. Somebody else doing the barre with me. In Osaka nobody would. My feet were the only ones that knew." }
        ] },
        { t: "(Sit on the warm stone. Watch her do the whole barre for you.)", notes: 3, then: [
          { n: "She did the whole barre, all of it, start to finish, in the heat, for twenty minutes, with the cicadas and the camphor and the far-off traffic on the river road, and Solar sat on the stones with her knees up and watched every position the way you'd watch someone sing, and when it was over Kazuha curtsied to her, very low, with her eyes shut, like there was a whole theater there." }
        ] }
      ] },
      { n: "They ate the castella sitting on the stones with their feet in the sun. Kazuha divided it into exact halves with a borrowed plastic knife and then gave Solar the bigger half anyway. She didn't touch the saucer of rice. She left it on the lantern's base when they went, for the friend who follows, and on the steps down she turned and looked back at it once, and then took Solar's hand, as if she'd remembered something she didn't want to say, and held it all the way to the torii.", sfx: 'slice' }
    ] });

  // Shinjiro, 8/15 (Sun): his 8/11 fell on the Incheon seawall in the red. Evening, the dorm kitchen. Romance lines.
  bd('shinjiro', '8/15', { slot: 'evening', title: 'nobody cooks for me', place: 'Iwatodai Dorm · Kitchen', time: 'Evening', bg: 'iwatodaidorm-kitchen-night', music: 'tender',
    ask: "aki told you. course he did. i'm making dinner. you can cut onions. that's all you get", yes: "i'll cut onions", ok: "six. bring your own knife. no, don't. use the good one. i'll show you which", sorry: "can't tonight. happy birthday shinjiro", no: "good. less onions to fix",
    scene: [
      { n: "The dorm kitchen at six was Shinjiro's and nobody pretended otherwise. He'd put his name on nothing and everyone knew which drawer was his, which knife, which pan, the cast-iron one that lived on the back burner and that nobody else was allowed to wash, and when Solar came in he was standing at the board with his sleeves pushed up and his bad hand braced flat on the counter, cutting something very fast with the good one." },
      { s: 'shinjiro', f: 'neutral', t: "Onions. There. Small. Not like last time." },
      { s: 'solar', f: 'neutral', t: "Happy birthday." },
      { s: 'shinjiro', f: 'neutral', t: "...It was Wednesday. On a wall. {!In the red!}. Aki heard me say it to myself, which is the dumbest thing I've ever done, and now there's this." },
      { n: "*This* was the kitchen, full. Ken at the table with a schedule he'd written out for the evening on squared paper. Akihiko in the doorway with his arms folded, pretending to be passing. Koromaru underneath the table, nose up, tail going. A whole pot of something on the stove the size of a bathtub, because he couldn't cook for one person, he'd said in the hospital, he didn't know how, he'd never learned how to make anything small." },
      { s: 'shinjiro', f: 'neutral', t: "Nobody cooks for me. That's the deal. I make it, everybody eats it, nobody makes a speech. Aki. That means you." },
      { s: 'akihiko', f: 'neutral', t: "I wasn't going to make a speech." },
      { s: 'shinjiro', f: 'neutral', t: "You've got your speech face on." },
      { n: "She cut the onions small. He came and looked over her shoulder at them without a word and moved two pieces with the tip of his knife into a better place on the board, which was the highest praise she was going to get, and she knew it, and was stupidly pleased, and he could tell.", sfx: 'chop' },
      { choose: [
        { t: "(Hand him a spoon. Make him taste it before anyone else does.)", notes: 3, flag: 'eqx-bd-shinji-taste', then: [
          { n: "She held out the spoon. He looked at it like it was a trick. The whole year, she'd never once seen him taste his own food first; he'd watch everyone else eat and then eat what was left, standing, at the stove, when he thought nobody was looking." },
          { s: 'shinjiro', f: 'neutral', t: "...Fine. Fine. Since it's. Fine." },
          { n: "He tasted it. He stood there with the spoon in his mouth and his eyes shut and the steam going up past his face, and for a second he was somebody Solar had never met, a boy in a kitchen with nothing to carry, and then he opened his eyes and said it needed salt, and it didn't, and he added some anyway." }
        ] },
        { t: "(Set a place at the table for him. Make him sit first.)", notes: 3, then: [
          { n: "She set a place for him at the head of the table, where nobody ever sat, with a bowl and chopsticks and a glass of the barley tea he liked, and stood behind the chair. He looked at it for a long time from the stove. Ken looked at him. Akihiko looked at the ceiling. Then he took his apron off, slowly, and folded it, and sat down, and let her serve him, and kept his hands flat on the table the whole time like a man at a job interview.", sfx: 'plate' }
        ] }
      ] },
      dating('shinjiro', [
        { n: "Later, with everyone gone and the pot soaking and the kitchen dark but for the light over the stove, he caught her wrist at the sink. Just held it, wet, with soap on both of them. She turned round and he kissed her against the counter, slow and then not slow, his bad hand at her jaw, careful, the good one at the small of her back, hard, and the tap was still running and neither of them reached for it." },
        { s: 'shinjiro', f: 'neutral', t: "...That's the only present. Got it? {.That's the only one I'm taking.}." },
        { s: 'solar', f: 'happy', t: "Got it." },
        { s: 'shinjiro', f: 'happy', t: "Good. Turn the tap off. You're wasting it." }
      ], [
        { n: "Later, with everyone gone and the pot soaking, he stood at the sink drying the good knife and said, without looking at her, that it was the first birthday in a while he hadn't spent somewhere with a drip in his arm. Then he put the knife away in his drawer and said he was going to bed, and didn't go, and dried the same bowl three times, and she stayed and dried with him." }
      ])
    ] });

  // Asahi (the Hate Club), 8/29 (Sun): daytime, Game Panic, the white dog in the crane machine.
  bd('hateclub', '8/29', { title: 'the white dog', place: 'Paulownia Mall · Game Panic', time: 'Daytime', bg: 'gamepanic-inside', music: 'city',
    ask: "it's asahi's birthday!!! game panic. after lunch. bring coins. we are getting the dog", yes: 'bringing coins', ok: 'YES. we have 2000 yen between us and jaehyuk has a strategy', sorry: "can't today. happy birthday asahi", no: "ok!! we'll get the dog without u. we won't get the dog",
    scene: [
      { n: "The crane machine at the back of Game Panic had the white dog in it. It had had the white dog in it since July. The dog was a plush terrier the size of a loaf of bread with one ear up and one ear down, and it sat in the corner of the glass on a little hill of other plushes, facing out, and Asahi stood in front of it every evening with his hands in his pockets and watched it the way you'd watch a fish, and never played." },
      { s: 'junkyu', f: 'happy', t: "TODAY he plays. Today is the day. We've pooled our money. Jaehyuk's got a diagram." },
      { s: 'jaehyuk', f: 'serious', t: "It's not a diagram. It's an analysis. The claw is weak on the left. You grab under the arm on the right. I've been watching for a month." },
      { s: 'hyunsuk', f: 'neutral', t: "He's been watching for a month. He watched a twelve-year-old do it on Tuesday and wrote it down." },
      { n: "Asahi didn't say anything. He put the first coin in. The claw went over, and down, and closed on nothing, and came back up. He put the second coin in. Same. He did it eleven times, in total silence, while the other three shouted instructions and Jaehyuk held up his notebook like a hymn book, and on the eleventh the claw got the dog by the ear and lifted it, and it hung there in the glass for one long second, turning slowly, looking at them, and dropped.", sfx: 'coins' },
      { s: 'asahi', f: 'neutral', t: "...{.It doesn't want to come yet.}." },
      { n: "He said it so simply that nobody laughed. Hyunsuk said his own birthday had been in April, at home, before any of this, and that it had been raining, and that he'd spent it in a car, too, and Junkyu said *everything's a car with you*, and Hyunsuk said *yes*, and the claw sat in its corner of the glass over the dog, open, waiting." },
      { choose: [
        { t: "(Put your own coin in. Hand him the controls.)", notes: 3, flag: 'eqx-bd-asahi-dog', then: [
          { n: "She put a coin in and stood back. Asahi looked at her, and at the coin slot, and put both hands on the joystick, and moved the claw very slowly, not where Jaehyuk's notebook said, nowhere sensible at all, to the middle of the dog's back, and pressed the button.", sfx: 'coins' },
          { n: "It came up. Clean. The whole dog. It rode across the glass and dropped into the chute, and Asahi bent down and took it out and held it in front of his face, and the other three screamed so loud the attendant came over." },
          { s: 'asahi', f: 'happy', t: "...It came. It was waiting for you. Thank you." }
        ] },
        { t: "Leave it. Maybe it's happy there. Let's get cake.", notes: 2, then: [
          { s: 'asahi', f: 'neutral', t: "...Maybe it is." },
          { n: "He put his hand flat on the glass for a second, over the dog, and then took it away, and they went for cake at the crêpe stand, and he looked back at the machine once from the door. {_The claw had gone down by itself_}, in the glass, with nobody at the joystick. It came up empty. He nodded at it as if it had said something polite.", sfx: 'glass' }
        ] }
      ] },
      { n: "On the way out, Kazuha was by the fountain with the boarding-house girls, and she said good morning to Asahi, at three in the afternoon, the way she always did, and he said good morning back, and he walked home holding his bag strap with both hands, whatever was or wasn't in the bag, as if it were something that might try to leave." }
    ] });

  /* ── September-November ── */

  // Junkyu (the Hate Club), 9/9 (Thu, Chrysanthemum Day; Aigis's custom has the evening): after school, the guesthouse roof.
  bd('hateclub', '9/9', { title: 'five pages', place: 'Kirijo Guesthouse · Roof', time: 'After School', bg: 'eqx-guesthouse-roof-summer', music: 'joy',
    ask: "JUNKYU'S BIRTHDAY. guesthouse roof after school. he has the list. bring a pen", yes: 'bringing a pen', ok: 'he is so happy. he is already reading it to the pigeons', sorry: "can't today. happy birthday junkyu", no: 'ok!! he will read it to the pigeons',
    scene: [
      { n: "The list was five pages of lined paper torn out of a school notebook and held together with a hair clip of Cherry's, and Junkyu was standing on the guesthouse roof's low wall with it held up in front of him like a proclamation, in the hot end of the September afternoon, while Jaehyuk held the back of his shirt in one fist in case he went over." },
      { s: 'junkyu', f: 'happy', t: "Page one! Things I want for my birthday! One. A cake. Two. A different cake. Three. For Hyunsuk to admit his cousin doesn't know a guy in every city—" },
      { s: 'hyunsuk', f: 'neutral', t: "He knows a guy in most cities." },
      { s: 'junkyu', f: 'happy', t: "Four. For Asahi to say a whole sentence to a human person and not a machine—" },
      { s: 'asahi', f: 'neutral', t: "I'm saying one now. {|}This is it. Happy birthday." },
      { n: "It went on. Page two was food. Page three was things he wanted to see in Japan, a list of temples and ramen shops and one baseball stadium, each with a little box beside it to tick. Page four was things he wanted for other people, and he read that one more quietly: for Cherry to sleep, for Jihoon to stay at whatever number he was at and then the next one, for Jaehyuk's knee to stop clicking on the stairs, for his mom at home to know he was all right." },
      { n: "He stopped there. He stood on the wall with the paper in both hands and the bay behind him going gold, and for a second there was nobody on the roof but a boy a long way from home, holding a list of everything he couldn't do anything about." },
      { s: 'jaehyuk', f: 'neutral', t: "Page five's dogs. Read page five. Page five's the best one." },
      { s: 'junkyu', f: 'happy', t: "...Page five's dogs! I drew every dog I've seen in Iwatodai. There's Koromaru. There's the shiba at the bakery. There's a dog I think was a cat." },
      { choose: [
        { t: "(Take the pen. Tick a box on page three for him: 'Hagakure'. We're going tonight.)", notes: 3, flag: 'eqx-bd-junkyu-ticked', then: [
          { n: "She took the pen and ticked it. He watched her do it like she'd signed a contract. Then he took the pen back and ticked it again, harder, so it went through to page four.", sfx: 'scratch' },
          { s: 'junkyu', f: 'happy', t: "{^TONIGHT!^} Hagakure! The challenge bowl! Jaehyuk, you're doing the challenge bowl!" },
          { s: 'jaehyuk', f: 'serious', t: "I am absolutely not doing the challenge bowl." }
        ] },
        { t: "(Add a dog to page five. Draw it badly.)", notes: 3, then: [
          { n: "She drew a dog. It was terrible, a sausage with ears. Junkyu studied it for a long time with his head on one side, and then wrote underneath it, very neatly, *SOLAR'S DOG (IMAGINARY)*, and then *BEST ONE*, and underlined it twice.", sfx: 'scratch' }
        ] }
      ] },
      { n: "They ate the cake on the roof, both cakes, a strawberry one and a chestnut one because the bakery had been out of a second strawberry, and Cherry came up halfway through with her apron still on from her shift and ate Junkyu's chestnut right off his fork without asking, which he said was the best present on the whole list, and wrote it in at the bottom of page five, under the dogs." }
    ] });

  // Ken (Ken & Koromaru), 9/16 (Thu): after school, the shrine playground. Koromaru's 3/10 falls after the year, so he shares.
  bd('ken-koromaru', '9/16', { title: 'half for koromaru', place: 'Naganaki Shrine · Playground', time: 'After School', bg: 'eqx-shrine-playground-summer', music: 'joy',
    ask: 'Solar-san. The playground after school. It is my birthday and also, a little, Koromaru\'s. I will explain. I have a schedule.', yes: "i'll be there. i'll follow the schedule", ok: 'Thank you. The schedule begins at 15:30. Koromaru knows.', sorry: "i can't today. happy birthday ken", no: 'I understand. Koromaru understands also. He says it is all right.',
    scene: [
      { n: "The schedule was on squared paper, folded into eighths, and Ken unfolded it on the bench by the swings with great care while Koromaru sat at his feet and watched the paper the way he watched the ball, as if it might at any second be thrown.", sfx: 'page' },
      { s: 'ken', f: 'neutral', t: "15:30, arrival. 15:35, explanation. 15:40, walk. 16:10, treat. 16:20, cake for people. 16:40, ball. Open-ended." },
      { s: 'ken', f: 'neutral', t: "Nana isn't on the schedule. He's attending. I've got him after school now; Mr. Kim asked. He was told there'd be a walk, and he's come for the part before the walk." }, // Dec 29 2026 (Kat): bring nana
      { n: "Nana lay along the foot of the bench with the blue lead looped over the armrest and his eyes shut. He'd been in the town nineteen days. He looked as if he'd been issued with it." }, // Dec 29 2026 (Kat): bring nana
      { s: 'ken', f: 'neutral', t: "...The explanation. Koromaru's birthday is the tenth of March. Shinjiro-san says the shrine priest told him once. The tenth of March is {!after!}. After the year." },
      { n: "He said *after* the way the household said it now, carefully, the way you'd step round a wet patch on a floor. Nobody knew what came after. Ken had his calendar with every birthday on it and the calendar stopped at the first week of March, because that was where the year stopped, and he'd looked at the empty squares beyond it for a long time, Solar knew, because she'd caught him doing it on the dorm stairs." },
      { s: 'ken', f: 'serious', t: "So I've decided. He has his on mine. Half. Half the day is his. I am giving him half my birthday. I've thought about it and it's fair. He has given me more than half of a lot of things." },
      { s: 'koromaru', f: 'happy', t: "Arf!" },
      { n: "Nana did the first hundred meters of the walk and then sat down at the foot of the shrine steps, as he did, all at once, like a tent coming down. Ken looped the lead on the railing and told him how long they'd be. He was there when they came back, exactly as left, facing the other way." }, // Dec 29 2026 (Kat): bring nana
      { n: "The walk was the long one, down the shrine steps and along the river path past the boarding house's back fence, where Koromaru stopped dead and wouldn't go on, and stood with his hackles up and his nose to the gap in the boards, {_very still, not growling_}, until Ken said his name twice and turned him gently round the other way. Ken didn't say anything about it. He'd stopped saying anything about it in May. They went the long way round by the ball park instead, and Koromaru trotted ahead with his tail up as if the fence had never happened." },
      { n: "The treat was a dog biscuit shaped like a bone, from the pet shop at the mall, which Ken had bought with his own money and wrapped in a piece of a shopping bag tied with string. He made Koromaru sit. He made him wait. He made a short speech, in a low formal voice, about loyalty and the door and every night since April, and Koromaru waited through the whole thing with drool running off his chin, and then Ken said *okay*, and it was gone in one bite." },
      { choose: [
        { t: "(Hold the second biscuit. Let Ken give the command.)", notes: 3, flag: 'eqx-bd-ken-shared', then: [
          { n: "There was a second biscuit. Ken had bought two, in case. He gave it to Solar to hold and stood back and said, very seriously, *Koromaru, come*, not *stay*, and Koromaru came, and sat, and took it from Solar's hand so gently she barely felt his teeth, and Ken nodded once, satisfied, the way you'd nod at a sum that came out right." }
        ] },
        { t: "Happy birthday, both of you.", notes: 3, then: [
          { s: 'ken', f: 'happy', t: "...Both. Yes. Thank you. That's correct. That's what I wanted someone to say." },
          { s: 'koromaru', f: 'happy', t: "Arf! Arf!" }
        ] }
      ] },
      { n: "Nana got the string off the biscuit parcel. He'd wanted it more than anything on the schedule, and he carried it all the way home in the front of his mouth, very carefully, like a man with a telegram." }, // Dec 29 2026 (Kat): bring nana
      { n: "The cake for people was a little square one from the bakery with *KEN* on it in blue, and Ken cut it into exactly four, one for Solar, one for him, one wrapped in a napkin for Shinjiro, who'd taught him how to cut a cake straight, and one for Koromaru, who wasn't allowed cake, which Ken held under his nose for one long ceremonial second and then ate himself, apologizing. Then it was 16:40, and the ball, and the schedule said open-ended, and they stayed until the lamps came on.", sfx: 'slice' }
    ] });

  // Akihiko, 9/22 (Wed): evening (after school is the songpyeon at the boarding house), the pier. The night before the equinox.
  bd('akihiko', '9/22', { slot: 'evening', title: 'one more lap', place: 'Port Island · Pier', time: 'Evening', bg: 'port-island-pier-night', music: 'night',
    ask: "I'll be on the pier after the songpyeon. Running. You don't have to come. If you do, wear proper shoes.", yes: 'proper shoes. on my way', ok: 'Good. Eight. I\'ll be at the end.', sorry: "can't tonight. happy birthday, akihiko", no: 'Understood. Tomorrow, then. The equinox. Stay close to Mitsuru.',
    scene: [
      { n: "The pier at eight was the old wood smell and the diesel from the fishing boats and the moon coming up nearly full over the bay, so bright it laid a road on the water, and Akihiko was running it, the pier, end to end, out and back, in a gray T-shirt gone dark down the spine, his breath coming in short hard counts she could hear from the gate." },
      { n: "She'd come straight from the boarding house. Her fingers still smelled of sesame and pine needles from the steamer, and her stomach was full of half-moons, and the three mothers' voices were still in her ears, Solji's laugh and Miseon's *not like that* and Mrs. Kim's running commentary on the shape of everyone's songpyeon, all of them in one kitchen, all of them at once. She'd carried it the whole way across the bridge like something hot in her hands, and here it was, still warm." },
      { s: 'akihiko', f: 'happy', t: "You came. Proper shoes? Good. One lap. Then cake. Mitsuru made me promise to eat cake. She actually said *promise*. I've never heard her say it to anybody." },
      { n: "They ran. One lap, out to the last bollard and back, and he paced himself to her the whole way and pretended he wasn't, and she pretended she didn't notice, and at the end she was bent over with her hands on her knees and he was jogging in place, grinning, not even breathing hard, the bastard.", sfx: 'run-concrete' },
      { s: 'akihiko', f: 'neutral', t: "...Tomorrow's the {!equinox!}. Mitsuru's been on the phone all day. Three men at the bridge. Fuuka says the whole town feels like {_a held breath_}." },
      { s: 'akihiko', f: 'neutral', t: "I don't want to talk about it tonight. Is that all right? I want one night where it's just my birthday and I ran a lap and you were here." },
      { choose: [
        { t: "It's all right. One more lap?", notes: 3, flag: 'eqx-bd-aki-lap', then: [
          { s: 'akihiko', f: 'happy', t: "...Yeah. One more. Then cake. Then I'll walk you back over the bridge and we'll both pretend tomorrow's just Thursday." },
          { n: "The second lap she ran at his pace, or tried to, and he let her get ahead at the last bollard, she was nearly sure he let her, and he swore it wasn't true for the rest of the night.", sfx: 'run-concrete' }
        ] },
        { t: "(Sit down on the end of the pier. Pat the wood beside you.)", notes: 3, then: [
          { n: "He sat. He sat beside her on the edge with his legs over the dark water and the moon's road going out in front of them both, and they didn't talk about tomorrow, and after a while he took the little box Mitsuru had given him out of his pocket and opened it, a plain steel watch, and turned it so the moon lit the face, and read the inscription out loud without meaning to: *For the lap after the last one.*", sfx: 'click' }
        ] }
      ] },
      dating('akihiko', [
        { n: "He kissed her at the gate, with the moon behind him, hard, like it was a thing he'd decided on the first lap and had been running toward ever since. His hands were still hot from running. She could feel his pulse going in his palms against her jaw. He didn't say anything when he stopped. He put his forehead against hers and breathed, slow, slower, until it was just breathing." },
        { s: 'akihiko', f: 'blushing', t: "...That was the one I wanted. That's the only one I wanted." }
      ], [
        { n: "At the gate he stopped and looked back at the pier, at the moon on the water, as if he were memorizing the length of it, and said he'd run it every year on his birthday since he was fifteen, alone, and this was the first time anyone had run it with him, and then he looked embarrassed to have said it and started walking fast toward the bridge." }
      ])
    ] });

  // Miseon, 9/27 (Mon, rain): taken since 9/23. Taejoon's invite, evening (after school is the story's). The boarding house
  // gate, then the konbini and the river steps. Fence: her care only; nothing from home.
  bd('parents-strangers', '9/27', { slot: 'evening', title: 'the soup', place: 'The Oka Boarding House · Gate', time: 'Evening', bg: 'eqx-oka-gate', music: 'rain',
    ask: '.', yes: "i'll come, appa", ok: '.', sorry: "i can't tonight, appa. i'm sorry", no: '.',
    scene: [
      { n: "It had rained all day and was still raining at seven, a fine cold rain that didn't fall so much as hang, and Taejoon was standing outside the boarding-house gate under a black umbrella with Haechan beside him under no umbrella at all, both of them facing the street, neither of them facing the house." },
      { n: "Solar's right hand was {~shaking~}. It had been shaking since the café, since four o'clock, since the sound like a pencil. She'd held it under the tap in the dorm bathroom for ten minutes and it hadn't stopped, and she'd put it in her pocket and kept it there, and she kept it there now, and Haechan looked at the pocket, and then at her face, and didn't ask, and moved half a step closer so his shoulder was against hers in the rain." },
      { s: 'haechan', f: 'neutral', t: "She made soup. Mrs. Oka. Seaweed soup. For eomma's birthday. She asked him the date in September, at supper. He told her. She wrote it on the kitchen calendar." },
      { s: 'haechan', f: 'neutral', t: "It's on the stove. With a place set. Eomma's place. The bowl and the spoon and the little dish of kimchi, the way eomma does it. She said *she'd want it kept, wouldn't she*." },
      { n: "Taejoon said nothing. He said it very loudly. The rain ran off the edge of his umbrella in a fine bead curtain, and behind him the boarding house's kitchen window was lit and yellow and steamed, and you could see, through the steam, the shape of someone moving at the stove, patient, unhurried, ladling, humming, the sound coming through the glass so faintly it might have been the rain.", sfx: 'drip' },
      { s: 'taesang-strangers', f: 'neutral', t: "...{_Not in there_}." },
      { n: "Two words. He turned and walked away down the hill without looking back, and Haechan went after him, and Solar went after Haechan, and nobody looked at the window, and the humming didn't follow them, or if it did, it was the rain." },
      { place: 'Iwatodai · River Steps', time: 'Evening', bg: 'iwatodai-riverside-night', music: 'rain', soft: true },
      { n: "The konbini on the corner had cup soup. Wakame, in a little paper cup with a foil lid and a picture of a smiling cartoon seaweed on the side, a hundred and twenty yen. Taejoon bought three. He paid with the exact coins, counted out of his palm one at a time. The girl at the till put a spoon in the bag for each of them and said something kind in Japanese about the rain, and Haechan said *thank you* back in Japanese, and Taejoon bowed to her, very slightly, which Solar had never seen him do to anyone.", sfx: 'coins' },
      { n: "They ate it on the river steps under the overpass where the rain couldn't reach, the three of them in a row on the cold concrete, the cups too hot to hold so they held them anyway. It was terrible. It was salty and thin and the seaweed was the size of confetti. Taejoon ate all of his in silence and then sat holding the empty cup on his knee with both hands." },
      { choose: [
        { t: "(Put your cup down next to his. Lean on his arm.)", notes: 3, flag: 'eqx-bd-miseon-leaned', then: [
          { n: "She leaned on his arm. He let her. After a long time he moved, just slightly, so the weight of her was easier, and stayed like that, and the river went past them black and full of the lamps from the other bank, and Haechan on his other side was very quiet, and very still, the way he was in the laundry room at night." }
        ] },
        { t: "She'd say it needs more garlic.", notes: 3, flag: 'eqx-bd-miseon-garlic', then: [
          { n: "Taejoon turned his head and looked at her. For a long moment there was nothing in his face at all. Then something at the corner of his mouth moved, a quarter of an inch, the thing his face did instead of laughing." },
          { s: 'taesang-strangers', f: 'neutral', t: "...Garlic. Yes. She would." },
          { n: "Haechan put his face in his hands. His shoulders shook. Solar couldn't tell if he was laughing, and then she could tell that he was doing both." }
        ] }
      ] },
      { n: "At nine Taejoon stood up and put the three empty cups inside each other and the spoons inside the top one and carried them to the konbini's bin himself, and came back, and stood on the bottom step with his umbrella shut in his hand, looking at the water, and said one more thing, not to either of them, in a voice so low Solar only knew she'd heard it because Haechan's head came up." },
      { s: 'taesang-strangers', f: 'neutral', t: "{.Saengil chukha hae.}." },
      { n: "Then he walked them back up the hill to the dorm, both of them, and stood at the gate until they were inside, and walked on alone in the rain, the long way round, to the house where the kitchen light was still on, and the bowl was still at her place, and he would not eat from it." }
    ] });

  // Hanni, 10/6 (Wed): after school (late is the story's 'the seventh stair'), Chagall Café.
  bd('hanni', '10/6', { title: 'off the rota', place: 'Paulownia Mall · Chagall Café', time: 'After School', bg: 'chagall-cafe-inside', music: 'tender',
    ask: "it's my birthday!!! i'm told u planned something. i'm so scared. chagall after school??", yes: "chagall. don't order. i'm ordering", ok: "u can't order for me i ALWAYS order. ok. ok fine. i'm scared", sorry: "can't today. happy birthday hanni. ur still my favorite", no: "ok!!! i'll put u on the rota as 'loves hanni'",
    scene: [
      { n: "The window table at Chagall was Hanni's the way the laundry room was Haechan's, by occupation, and when Solar came in at four Hanni was already at it, of course, in her coat, with her phone face down and both her hands round a glass of water, sitting very upright, like someone in a waiting room who's been told the doctor will see her soon.", sfx: 'chime' },
      { s: 'hanni', f: 'flustered', t: "I didn't order. I didn't order! I sat here and didn't order for eleven minutes. It was the hardest thing I've ever done. A man asked if I was all right." },
      { n: "Solar ordered. Two drinks, the iced coffee Hanni had in the day and the pink one she had at night, both at once, because it was her birthday and the rules were off, and a slice of the cheesecake from the case that Hanni looked at every single time and never got because it was eight hundred yen and the rota had a budget." },
      { n: "Then she took a folded sheet of paper out of her bag and put it on the table between them. It was a rota. In Solar's handwriting, with Hyein's corrections in red pen down the side. Every slot of the next week filled in, the dishes and the midnight count and the bathroom schedule and the walk-home pairs and the latch checks on the third floor. Every slot. And not one of them said Hanni.", sfx: 'page' },
      { s: 'hanni', f: 'surprised', t: "...What is this. What did you do.", cutin: 'surprised' },
      { s: 'solar', f: 'neutral', t: "It's the rota. For a week. Hyein checked it. Mitsuru signed it. You're off." },
      { n: "Hanni looked at it for a long time. Her lips moved. She was reading every slot, Solar could see her doing it, checking the pairs, checking the hours, checking that nobody was alone at midnight, checking for the mistake she'd have to fix, and there wasn't one, because Hyein had been very thorough and very rude about it at one in the morning, and when Hanni got to the bottom of the page she put her hand flat on it and her face crumpled." },
      { s: 'hanni', f: 'sad', t: "...Since the bridge I've counted everybody every night. Every night. Twice. And they're still not all there. {_Three of them aren't there._} And I count them anyway. I count the empty places at the table." }, // Dec 13 2026 (Kat's answers) (the mothers slept at the boarding house)
      { s: 'hanni', f: 'sad', t: "I didn't know anybody could do it but me. I didn't know I'd let them." },
      { choose: [
        { t: "You're allowed to be counted too, you know. Just once.", notes: 3, flag: 'eqx-bd-hanni-counted', then: [
          { n: "Hanni put her face in her hands at the window table at Chagall in the middle of the afternoon and cried, quietly, efficiently, for about a minute, the way she did everything, and then wiped her face on her coat sleeve and pulled the cheesecake toward her and ate a huge forkful." },
          { s: 'hanni', f: 'happy', t: "Okay. Okay. {.One. I'm one.}. You can count me. Don't do it out loud, I'll cry again." }
        ] },
        { t: "(Push the cheesecake across. Eat it before it's on a budget.)", notes: 3, then: [
          { n: "She ate it. All of it. Slowly, with her eyes closed on every bite, with the rota folded under her drink like a coaster, and when she finished she put the fork down and said that was the best eight hundred yen anybody had ever spent, and that she was going to put it on the rota's budget anyway, as a line item, *birthday, mine, worth it*." }
        ] }
      ] },
      { n: "Hyein came at five with a scarf she'd knitted in the bad blue wool from the bargain bin, a scarf with three dropped stitches in it that she said were a design feature, and wound it round Hanni's neck right there at the table without asking, too tight, and Hanni let her. They walked home in a row, the three of them, Hanni in the middle in the scarf. She didn't count anyone on the way. Solar watched her not do it, the whole way back, and said nothing about it." }
    ] });

  // Yunjin, 10/8 (Fri): after school, the harbor seawall.
  bd('yunjin', '10/8', { title: 'the dry end', place: 'Port Island · Harbor', time: 'After School', bg: 'eqx-harbor-low-tide-evening', music: 'tender',
    ask: "harbor. after school. the dry end of the seawall. i'm bringing the cans. it's my birthday so you can't argue", yes: "i won't argue. i'll come", ok: 'good. the sweet one and the black one. you get the sweet one', sorry: "can't today. happy birthday yunjin", no: "ok. i'll drink both. it's allowed. it's my birthday",
    scene: [
      { n: "The tide was out at the harbor and the whole mudflat smelled of salt and weed and something rotting sweetly under the pilings, and the October light was going long and gold across the wet, and Yunjin was sitting on the dry end of the seawall with her legs hanging over and two cans of vending-machine coffee beside her, the sweet one and the black one, exactly where she always put them." },
      { s: 'yunjin', f: 'happy', t: "Sit. Sweet one's yours. Don't say happy birthday yet. Sit first. Then say it. That's how it's done." },
      { n: "Solar sat. She said it. Yunjin closed her eyes like someone being handed a warm thing and said *again*, and Solar said it again, and Yunjin said *okay, good, that's two*, and opened the black one and drank half of it in one go.", sfx: 'can' },
      { s: 'yunjin', f: 'neutral', t: "At home it was the harbor too. In Incheon. My birthday. Every year. I'd go down to the harbor at low tide and walk out as far as you could on the mud before it got soft. To see how far. You never know how far. It changes." },
      { s: 'yunjin', f: 'neutral', t: "Last year you came with me. In the other life. You walked out further than me. I was so annoyed." },
      { n: "She laughed. Then she looked out at the mud, at the long silver channels the water had left running back toward the sea, and the laugh went, and she held the can against her chest." },
      { s: 'yunjin', f: 'neutral', t: "...I keep seeing a thing. Since summer. Not a dream. A flash. A stage, a big one, lights, a crowd I can hear but not see, and you next to me in the same clothes as me. Matching. And I turn to say something to you and I {%don't know what the word is%}. I know it's a word I'd say. I can feel the shape of it." },
      { s: 'yunjin', f: 'neutral', t: "Wifey. That's it. That's the shape. Isn't that stupid. I've never called anybody that in my life." },
      { choose: [
        { t: "It's not stupid. Say it again.", notes: 3, flag: 'eqx-bd-yunjin-word', then: [
          { s: 'yunjin', f: 'flustered', t: "...{.Wifey.}." },
          { n: "She said it to the mud, and went red to the ears, and then said it again, louder, at Solar, laughing, and threw the empty can at her, gently, and missed, and it rolled down the seawall steps and into the mud, and they both watched it go and neither of them went to get it.", sfx: 'can' }
        ] },
        { t: "(Climb down the steps onto the mud. Hold your hand out to her.)", notes: 3, flag: 'eqx-bd-yunjin-mud', then: [
          { n: "Yunjin looked at the hand, and at the mud, and at Solar standing on it in her school shoes already sinking. Then she climbed down, and took the hand, and they walked out together, slowly, carefully, until the mud went soft and cold over their ankles and they had to stop, and Yunjin stood there and looked down at their four feet, sunk side by side, and said *that far. this year it's that far.*" }
        ] }
      ] },
      { n: "They walked back to the dorm with wet shoes, squelching, and the light going red over the bay behind them in the ordinary way, the sunset way, and at the corner of the dorm street Yunjin stopped and looked at the boarding house down the hill on the river side, at its kitchen window, lit, and then turned her back on it and took Solar's arm and didn't let go of it until they were inside with the door shut.", sfx: 'steps-concrete' }
    ] });

  // Jaesang (Jaesang & Solji), 10/9 (Sat): evening (the day is the story's), the Paulownia fountain. Solji is taken.
  // No cake, on any branch: his rank 5 (after 11/25) says nobody got him one.
  bd('parents-runners', '10/9', { slot: 'evening', title: 'she does the cake', place: 'Paulownia Mall · Fountain', time: 'Evening', bg: 'paulownia-mall-night', music: 'tender',
    ask: "I'll be at the fountain at seven. Not because of the date. I'm always at the fountain at seven now.", yes: "i'll come, dad", ok: 'Good. Bring nothing.', sorry: "i can't tonight, dad. i'm sorry", no: 'Understood. Another night.',
    scene: [
      { n: "The fountain in the middle of Paulownia Mall ran on a timer and at seven it did its big display, the jets going up in rings, and Jaesang was sitting on the rim with his good coat buttoned and a notebook open on his knee and a pen in his hand that he wasn't using, watching the water go up and come down like it was a deposition he didn't believe." },
      { n: "Solar sat down beside him. She'd brought nothing. She'd stood in the bakery on the Strip for ten minutes at half past six looking at the cakes in the case, at a small round one with white frosting and a single raspberry on top that would have been exactly right, and had walked out without it, because Jaehyun had said so, and because she'd known it before he said it." },
      { s: 'jaesang-runners', f: 'neutral', t: "...Your brother told you. He was very bad at not telling you. He stood in the kitchen at breakfast and said *nothing*, very firmly, twice, and then looked at his phone." },
      { s: 'solar', f: 'neutral', t: "Happy birthday, Dad." },
      { s: 'jaesang-runners', f: 'neutral', t: "Thank you." },
      { n: "He said it like a man signing for a package. Then he looked at the notebook on his knee, at the page. Solar could see it from where she sat. *1. Find your mother.* Not crossed out. {|}Underlined. The pen had been gone over the line so many times it had nearly torn through." },
      { s: 'jaesang-runners', f: 'neutral', t: "Every year she does the cake. Twenty-six years. She makes it herself, and it's never right, it's always a little burned on one side because she won't use a timer, she says a timer is for people who don't love their cake. She brings it in at breakfast with one candle. Just one. She says I'm too old to count." },
      { s: 'jaesang-runners', f: 'neutral', t: "And she sings. Wrong. Deliberately. In the wrong key. I've asked her not to for twenty-six years. She's never stopped." },
      { s: 'jaesang-runners', f: 'neutral', t: "...So no cake. Not this year. Not until she's back to do it. She does the cake. That's hers. {_Nobody else gets to have done it._}" },
      { n: "He said it to the fountain. The jets came down. A child ran past with a balloon, laughing, and his mother ran after him, and Jaesang watched them both all the way to the escalator, and Solar sat beside him and felt her throat close up and didn't let it, because he wasn't letting his." },
      { choose: [
        { t: "(Hum it. In the wrong key. On purpose. Badly.)", notes: 3, flag: 'eqx-bd-jaesang-key', then: [
          { n: "She hummed it. The birthday song. In the wrong key, the way Solji did it, she knew exactly how, she'd heard it every year of her life in that apartment at breakfast with the light coming in over the park. She was terrible. She did it on purpose." },
          { n: "Her father put his pen down on the notebook. He closed his eyes. He sat on the rim of the fountain with his eyes closed and his hands flat on his knees, and let her get all the way through it, every wrong note, and at the end he didn't open his eyes for a long time.", sfx: 'set-down' },
          { s: 'jaesang-runners', f: 'sad', t: "...That's not a cake. That doesn't count as a cake. She can't say anybody did the cake." },
          { s: 'solar', f: 'neutral', t: "No. Nobody did the cake." }
        ] },
        { t: "Tell me what she'd write on the card.", notes: 3, then: [
          { n: "He told her. The same thing every year, he said, in her round leaning handwriting, on the same kind of card, a plain cream one from the stationer on Lexington. *Item one: be home for dinner.* Every year, *item one*. Because he made lists of everything, and she'd decided, the first year, that if he was going to make lists she'd put herself at the top of one." },
          { n: "He looked down at his notebook. At the underlined line. *1. Find your mother.* He didn't say anything about it. He didn't have to. It was the same item. It had always been the same item." }
        ] }
      ] },
      { n: "When the fountain went off at eight he stood and put the notebook in his breast pocket and buttoned the coat over it, and walked her to the escalator, and at the top he stopped and said, not looking at her, that Solji's own birthday was in May, and that they'd been at home for it, and he'd booked a table, and she'd made him cancel it so they could eat noodles on the steps of the museum instead, and that he was going to book a table for May anyway, and she was going to make him cancel it, and that was the plan." }
    ] });

  // Fuuka (Fuuka & Chenle), 11/3 (Wed, Culture Day): daytime (late is the story's door), the dorm kitchen.
  bd('fuuka-chenle', '11/3', { title: 'something that comes out right', place: 'Iwatodai Dorm · Kitchen', time: 'Daytime', bg: 'iwatodaidorm-kitchen', music: 'tender',
    ask: "It's my birthday and I'm going to cook something and it's going to come out right. Chenle-kun is helping. Would you help too? We'll be in the kitchen after lunch.", yes: "i'll help. what are we making", ok: "Omurice! The flag kind. Chenle-kun found the flags.", sorry: "i can't today. happy birthday, fuuka", no: "That's all right! We'll save you some. If it comes out right.",
    scene: [
      { n: "Fuuka was standing at the dorm stove in an apron that went down to her shins with a pan in one hand and an egg in the other and her face set the way it set in the command room before a big night, and Chenle was standing beside her holding the fire extinguisher, upright, by the handle, like a flag bearer at a ceremony." },
      { s: 'chenle', f: 'happy', t: "Solar!! You're here! Fuuka's making omurice! I'm in charge of safety! I've read the instructions on this twice!" },
      { s: 'fuuka', f: 'neutral', t: "Chenle-kun, please. You make it sound like I'm going to set something on fire." },
      { s: 'chenle', f: 'neutral', t: "You set the toaster on fire in September." },
      { s: 'fuuka', f: 'flustered', t: "{^That was the toaster's fault!^}" },
      { ifFlag: 'dead.shinjiro', then: [
        { n: "There was an index card propped against the salt. Shinjiro's handwriting, square and heavy, the pen pressed so hard the letters stood up on the back. *Omurice. Low heat. Don't rush the egg. Don't rush anything.* Ken had found the box of them in the kitchen drawer after the funeral and hadn't let anyone throw them out. Fuuka had asked him for this one this morning. He'd given it to her without a word." },
        { s: 'fuuka', f: 'sad', t: "...He tried to teach me in June. I was terrible. He said I had *the hands of a navigator*. I thought it was a compliment. I asked him later. He said it wasn't." },
        { s: 'fuuka', f: 'neutral', t: "I want to get it right. Once. On my birthday. For him. Is that strange?" }
      ], else: [
        { n: "There was an index card propped against the salt, Shinjiro's handwriting, square and heavy: *Omurice. Low heat. Don't rush the egg. Don't rush anything.* He'd written it out for her that morning at breakfast without being asked, slid it across the table, and gone back to his rice. She'd held it all morning like a ticket." },
        { s: 'fuuka', f: 'neutral', t: "He said if it comes out wrong I'm not allowed to give it to him. He said it very seriously. I think it was a joke. I'm almost sure it was a joke." }
      ] },
      { n: "The rice was done already. Chenle had done the rice, with the ketchup and the chicken, and it was good, he said, because he'd made his family's housekeeper teach him over video call once when he was fourteen and bored, and he'd never told anyone that, and now he'd told everyone, and he looked faintly annoyed with himself. It was the egg Fuuka wanted. The omelet. The thin soft one you folded over the rice so it closed like a blanket." },
      { choose: [
        { t: "(Stand behind her. Put your hand over hers on the pan. Go slow.)", notes: 3, flag: 'eqx-bd-fuuka-egg', then: [
          { n: "She put her hand over Fuuka's on the handle. Fuuka's hand was cold and stiff and trembling a little. They tilted the pan together. The egg ran across it thin and yellow and began, very slowly, to set at the edges, and Fuuka didn't breathe, and Chenle didn't breathe, and the extinguisher stood between them like a third person holding its breath too.", sfx: 'pot' },
          { n: "It came out right. Nearly. A little torn at one corner. Fuuka slid it onto the rice and folded it over and it closed, and lay there, soft and gold and slightly lopsided, and she stood back from it with both hands over her mouth." },
          { s: 'fuuka', f: 'happy', t: "...It came out. {|}It came out right. Chenle-kun. It came out." }
        ] },
        { t: "You do it. I'll just watch. You've got this.", notes: 3, then: [
          { n: "She watched. Fuuka did it on her own. The first one tore. The second one stuck. The third one, with her lower lip between her teeth and her whole body bent over the pan like it was a monitor in the red, came out soft and whole, and she folded it over the rice so gently it might have been a sleeping thing, and Chenle put the extinguisher down for the first time all afternoon and clapped, loudly, with his whole arms, like a dolphin." }
        ] }
      ] },
      { n: "Chenle wrote her name on top in ketchup, in Korean, by mistake, and then in Japanese underneath, and then stuck one of the little paper flags in, and they ate it at the table, the three of them, with three spoons, from one plate. Fuuka said it was too salty. She ate most of it. Later, Solar saw her put the index card back in the drawer, flat, under the others, very carefully, the way you'd close a book you meant to open again." }
    ] });

  // Eunchae, 11/10 (Wed): evening (after school is the story's), Port Island Station's concourse clock.
  bd('eunchae', '11/10', { slot: 'evening', title: 'one of me', place: 'Port Island Station · Central Concourse', time: 'Evening', bg: 'station-concourse-evening', music: 'tender',
    ask: "unnie!!! it's my birthday!!!! station. the big clock. 7. i want to take a picture of something and i need you", yes: 'the big clock. seven', ok: "yay!!!! bring a coat it's cold. bring nothing else", sorry: "i can't tonight. happy birthday eunchae", no: "ok!! i'll take the picture anyway. it'll have a gap where you go",
    scene: [
      { n: "The concourse at Port Island Station at seven on a Wednesday in November was the evening rush going one way and the late shoppers going the other and the big clock over the ticket gates with its hands lit, and Eunchae was standing under it in a coat too big for her, Chaewon's coat, with two braids over her shoulders and her camera held against her chest with both hands, the old film one she'd found at the flea market in July." },
      { s: 'eunchae', f: 'happy', t: "Unnie! You came! Okay. Okay. This is going to sound stupid. I've taken eight hundred pictures since June. I counted. Every single one is of somebody else." },
      { s: 'eunchae', f: 'neutral', t: "I don't have any of me. Not one. Not here. At home I have a thousand, in three lives, and here I don't have one, and I keep thinking, what if somebody wants to remember me, after, and there's nothing. Just the gap where I was holding the camera." },
      { n: "She held it out. Solar took it. It was heavier than it looked and smelled of the old leather of its strap and faintly of the boarding house, of tea and something sweet, a smell that made the back of Solar's neck go cold before her mind caught up with why." },
      { s: 'eunchae', f: 'neutral', t: "One. That's my present. One of me. Under the clock. So it has the time on it. Then I'll know {_what time I was_}." },
      { choose: [
        { t: "(Tell her to stop posing. Wait. Take it when she isn't ready.)", notes: 3, flag: 'eqx-bd-eunchae-candid', then: [
          { n: "Eunchae posed. She did a peace sign, and then two, and then a heart with her hands over her head, and Solar didn't press the shutter for any of them, just held the camera up and waited, and Eunchae got impatient and dropped her hands and said *unnie, what are you—* and turned her head, half laughing, to look up at the clock, and Solar took it.", sfx: 'click' },
          { s: 'eunchae', f: 'surprised', t: "...Did you just— {^I wasn't ready!^} I wasn't even looking!" },
          { s: 'solar', f: 'happy', t: "That's the one people will want." }
        ] },
        { t: "(Hand the camera to a stranger. Get in the picture with her.)", notes: 3, flag: 'eqx-bd-eunchae-both', then: [
          { n: "An old man in a raincoat took it, solemnly, the way old men take cameras in stations, holding it far too high. Solar stood beside Eunchae under the clock with her arm round her, and Eunchae leaned into her side and held up one peace sign, small, and the old man counted *san, ni, ichi* and the shutter went, and he handed it back and bowed and said *happy birthday* in very careful English, which nobody had told him.", sfx: 'click' }
        ] }
      ] },
      { n: "She wound the film on with her thumb and held the camera against her chest again, both hands, the way you'd hold something alive. She said she'd get it developed at the shop by the bridge tomorrow and keep the print in her pocket. She said she'd keep it there until March. Then she hummed something under her breath on the way to the monorail, a little tune Solar half knew, a lullaby, slow, that she'd been humming for weeks without seeming to notice she did it, and Solar didn't ask her where she'd heard it, and walked a little closer to her the rest of the way." }
    ] });

  // Chenle (Fuuka & Chenle), 11/20 (Sat): evening (after school is the story's), the dorm's command room. The mothers still
  // gone; two nights before the full moon.
  bd('fuuka-chenle', '11/20', { slot: 'evening', title: 'loud on purpose', place: 'Iwatodai Dorm · Command Room', time: 'Evening', bg: 'iwatodaidorm-commandroom', music: 'joy',
    ask: "command room. 8. i'm being LOUD for my birthday. it's for everyone. fuuka said yes. mitsuru said 'within reason'. i don't know what reason is", yes: "i'll be there. be loud", ok: "YES. bring earplugs. don't bring earplugs", sorry: "can't tonight. happy birthday chenle", no: "ok!! i'll be loud enough that you hear it anyway",
    scene: [
      { n: "Every screen in the command room was showing a dolphin. Fuuka's screens, the big one over the console, the four little ones under it, the readout on the side that normally showed the Well's floors in a long descending column, all of them, a cartoon dolphin jumping through a hoop in a loop with the words HAPPY BIRTHDAY CHENLE scrolling underneath in rainbow letters, and Chenle was standing in the middle of the room with his arms out like a man who has conducted an orchestra and is waiting for applause." },
      { s: 'chenle', f: 'happy', t: "I hacked it! Not hacked! Fuuka helped! It's very respectful! Mitsuru said within reason and I asked Fuuka what reason was and she said dolphins were within reason!" },
      { s: 'fuuka', f: 'happy', t: "I said *one* dolphin was within reason." },
      { s: 'chenle', f: 'happy', t: "{^And then I made more!^}" },
      { n: "The lounge downstairs had been quiet for two months. Everybody spoke low now, as if somebody were asleep upstairs, and in a way somebody was: three places at the dorm's table set every evening by three men on the third floor who didn't speak about it. Chenle had come into the lounge on Thursday and looked at it, at all of them in it, and gone upstairs and come back with a plan." }, // Dec 13 2026 (review) (the fathers moved to the dorm on 10/26)
      { s: 'chenle', f: 'neutral', t: "...In Syracuse, on my birthday, everyone comes. Everyone. I make them. I rent the whole room. It's too loud and too much and everybody complains and everybody comes back next year. It's the only day I'm allowed to be the most." },
      { s: 'chenle', f: 'neutral', t: "And I know it's bad now. I know. Fuuka listens every night for the three of them, down there somewhere, and hears nothing she can use, and I sit next to her and listen too, and I can't do anything." },
      { s: 'chenle', f: 'happy', t: "So for one night I'm being the most. On purpose. It's my present to everybody. It's a terrible present. Nobody asked for it." },
      { choose: [
        { t: "(Go and get everyone from the lounge. Bring them up.)", notes: 3, flag: 'eqx-bd-chenle-everyone', then: [
          { n: "She went down and got them. Junpei first, who came at a run. Yukari, who came saying it was stupid and stood in the doorway and laughed out loud at the dolphins. Hanni with the rota, Hyein with her, Ken and Koromaru, Haechan who leaned in the frame and said *oh no* very softly and then didn't leave. Mitsuru, last, who stood at the top of the stairs and looked at her command room turned into an aquarium and said, very evenly, *within reason*, and then took a picture of it on her phone.", sfx: 'run-wood' },
          { n: "Chenle screamed. The dolphin scream, the one he did, high and joyful and absolutely unbearable. Fuuka put her hands over her ears and laughed until she cried, and nobody, for a whole hour, talked low." }
        ] },
        { t: "(Sit at the second console. Ask Fuuka to show you how to make more.)", notes: 3, then: [
          { n: "Fuuka showed her. It took eleven minutes and three wrong buttons, and at the end there was a second dolphin, smaller and slightly the wrong color, swimming the wrong way across the big screen against the first one, and Chenle saw it and stopped mid-sentence and put both hands on his heart." },
          { s: 'chenle', f: 'happy', t: "That's you. That's the you dolphin. It's going the wrong way. That's perfect. Leave it. Never fix it." }
        ] }
      ] },
      { n: "At eleven Fuuka switched the screens back. She did it gently, one by one, the dolphins going out and the Well's long column coming back in their place, floor by floor, down to {!the red at the bottom!}, and Chenle stood behind her chair with his hands on its back and watched the last dolphin go, and said, very quietly, *okay*, and then *thank you*, and then, *two more days*, and went to put his headset on.", sfx: 'beep' }
    ] });

  // Jaeseok (Mr. & Mrs. Kim), 11/27 (Sat): daytime (late is the story's), Tatsumi's ward. Mrs. Kim back since 11/22, seamed,
  // on the ward until 12/1. Her own birthday (7/2) was before they came.
  bd('parents-hoax', '11/27', { title: 'the hospital shop', place: 'Tatsumi Memorial Hospital · Ward', time: 'Daytime', bg: 'hospital-room', music: 'tender',
    ask: 'Your mother wants a cake. She is sitting up. Bring the bad one from the shop. I am not allowed to say anything else.', yes: "bringing the bad cake. happy birthday dad", ok: 'Thank you. Two o\'clock. She will be awake. She is always awake.', sorry: "i can't today. i'm so sorry. happy birthday dad", no: 'That is all right. She will be cross. She will forgive you. She will be cross first.',
    scene: [
      { n: "The cake in the hospital shop was a sponge in a plastic box with cream that had the texture of shaving foam and a single canned strawberry on top, sweating, and a price sticker that said 380 yen, and it was, as promised, very bad, and Solar carried it up four floors in the lift held level in both hands like it was something holy." },
      { n: "Mrs. Kim was sitting up. She was always sitting up. The nurse had stacked three pillows behind her, and she didn't lean on them; she sat a little forward of them, straight-backed, in the hospital gown with her own cardigan over it, buttoned at the front to the throat. Her hands were in her lap. She had her reading glasses on and the hospital's newsletter in Japanese, which she couldn't read, upside down." },
      { s: 'kim-mom', f: 'neutral', t: "There you are. Is that it? Let me see. Oh, that's terrible. Perfect. Put it on the tray. Jaeseok. Jaeseok, sit down, you're hovering." },
      { n: "Mr. Kim sat down. He'd been standing at the window since Solar came in, with his back to the room and his hands behind him, the way he'd been standing at it, the nurse said, most of every day since Monday. He sat on the edge of the visitor's chair with his knees together and looked at the cake and then at his wife and his face did something, and he put his hand over his mouth." },
      { s: 'kim-dad', f: 'sad', t: "...{_You remembered_}." },
      { s: 'kim-mom', f: 'neutral', t: "I was in a field, Jaeseok. I wasn't dead. Of course I remembered. I remembered it every day. I used to say it out loud. Down there. {.The twenty-seventh. The twenty-seventh.}. So I'd know when it was." },
      { n: "She said it briskly, the way she'd say she'd remembered to buy milk, and Solar saw her husband hear it, all of it, *down there*, *every day*, *out loud*, and saw him decide not to fall apart in front of her, and fail, and do it anyway, quietly, with his glasses off and his hand over his eyes in the visitor's chair while his wife watched him with an expression of enormous, patient, exasperated love." },
      { s: 'kim-mom', f: 'neutral', t: "He did this on our wedding day. And when you were born. And at every single school concert. He's a crier. I married a crier. Light the candle, Solar. There's a candle in my bag. I asked the nurse for a candle. She said no. I asked again." },
      { choose: [
        { t: "(Light it. Hold the cake out to him. Sing, all three of you.)", notes: 3, flag: 'eqx-bd-kim-sang', then: [
          { n: "They sang it, the three of them, in Korean, quietly because of the ward, Mrs. Kim's voice clear and strong and slightly flat, the way it always had been, Solar's under it, and Mr. Kim's coming in late and cracked and wet, and the old woman in the next bed woke and listened and clapped at the end with her thin hands, and Mr. Kim blew the candle out on the second go and laughed with his face all wet." },
          { s: 'kim-dad', f: 'happy', t: "...Best cake. Best cake I ever had. It's terrible." }
        ] },
        { t: "(Cut it. Give Mom the first piece.)", notes: 3, then: [
          { s: 'kim-mom', f: 'surprised', t: "Me? It's his birthday." },
          { s: 'solar', f: 'neutral', t: "You came back for it." },
          { n: "Her mother looked at her. For a moment the brisk face slipped, and under it was something very tired and very far away, standing in a field, saying a date out loud to nobody. Then she took the plate and ate the canned strawberry first, the way she always did, and handed the rest across to her husband without a word, and he ate it with her fork.", sfx: 'plate' }
        ] }
      ] },
      { n: "Later, when Mr. Kim had gone to find coffee and the ward was in its afternoon hush, Mrs. Kim said, looking out of the window, that she'd missed her own birthday too. July. Before they'd come. Jaeseok had bought her a cake at home and she'd been at a PTA meeting and come back late and he'd waited up with it, and she'd been cross. She said it like a confession. Then she said she was going to be cross about it again next year, on purpose, so he'd have something to wait up for, and took Solar's hand on the blanket and held it, and didn't lie back against the pillows, not once." }
    ] });

  /* ── December-February (after 12/21: near the dorm or in company, Mitsuru's rule of six) ── */

  // Sunghoon (the trio), 12/8 (Wed): evening (late is the story's), the Seaside Park rink.
  bd('trio', '12/8', { slot: 'evening', title: 'sunghoon on ice', place: 'Port Island · Seaside Park Rink', time: 'Evening', bg: 'seaside-park-rink-night', music: 'joy',
    ask: "Sunghoon's birthday. The rink at Seaside Park. Seven. Sunghoon will skate. You will watch. This is not negotiable. (This is Jay. He made me type it like that.)", yes: "i'll watch. tell him i'll watch", ok: "He's insufferable already. Thank you. Seven.", sorry: "can't tonight. happy birthday sunghoon", no: "He says Sunghoon forgives you. Posthumously.",
    scene: [
      { n: "The outdoor rink at Seaside Park was lit with strings of white bulbs looped between the lamp posts and the ice was scarred gray from the afternoon's families and the speakers were playing a Christmas song a fortnight early, tinny, on a loop, and Sunghoon was in the middle of it, alone, in a black coat and a scarf of Jay's, skating backward in long slow curves with his hands in his pockets, like it was nothing, like it was walking." },
      { n: "Jay and Niki were at the rail. Jay held a paper bag of hot sweet potatoes from the cart at the gate. Niki had his chin on his folded arms on the top of the rail and was watching Sunghoon with an expression Solar had only ever seen on him when Jay was cooking." },
      { s: 'niki', f: 'happy', t: "Noona! You came! He's been showing off for forty minutes. Nobody's watching. Two old ladies. A dog." },
      { s: 'jay', f: 'neutral', t: "He's been showing off for {_two lives_}. Here. Potato. You'll need your hands warm. He's going to make you go on." },
      { s: 'sunghoon', f: 'happy', t: "Solar! Sunghoon's audience has arrived! {^Sunghoon will now do the thing!^}" },
      { n: "He did the thing. He came round the far end of the rink building speed, and turned, and went up, and for a second he wasn't there, he was in the air over the scarred ice in the white bulb light with his scarf flying out behind him, and then he was down, clean, on one blade, gliding backward with his arms out, and the two old ladies at the far rail clapped, and the dog barked, and Niki whooped so loud the man at the skate rental looked up." },
      { s: 'jay', f: 'neutral', t: "...In the Seoul one he quit. Middle school. In the Incheon one he never had the money to start. He told me that on the hydrofoil. Both, at once, like it was one thing." },
      { s: 'jay', f: 'neutral', t: "He found the rink in October. He's been coming every Wednesday. I've never seen him happier. Don't tell him I said that either. Nobody tell anybody anything." },
      { choose: [
        { t: "(Rent skates. Go on. Let him hold you up.)", notes: 3, flag: 'eqx-bd-sunghoon-ice', then: [
          { n: "She went on. She lasted three seconds before her feet went in opposite directions, and Sunghoon was there, somehow, from the far end, catching her under both arms and holding her up with no effort at all, laughing, and towed her slowly round the whole rink, backward, holding both her hands, while she clung on and swore at him in three languages and Niki filmed it all on Jay's phone." },
          { s: 'sunghoon', f: 'happy', t: "Sunghoon is excellent at holding people up. Sunghoon said so in the text. Sunghoon is always right on his birthday." }
        ] },
        { t: "(Stay at the rail with Jay and Niki. Clap at every jump.)", notes: 3, then: [
          { n: "She stayed at the rail and clapped at every jump, loud, and so did Niki, and after the fourth one so did Jay, grudgingly, with a sweet potato in one hand, and Sunghoon got worse and worse at pretending he didn't love it, and on the last one he fell, hard, on purpose or not, and lay on his back on the ice with his arms out, laughing at the bulbs.", sfx: 'fall' }
        ] }
      ] },
      { n: "Afterward they ate the rest of the sweet potatoes on the bench by the rental hut with their breath going up white, and Niki said Jay's birthday had been in May, before they came, and that he'd had it at home, both homes, without anyone, and Jay said that was fine, and Niki said it wasn't, and Sunghoon said Sunghoon would skate for Jay's next year, wherever they were, whichever one, and Jay looked at the ice and didn't say anything for a while, and then said *okay*." }
    ] });

  // Niki (the trio), 12/9 (Thu): evening, Hagakure. That morning the story found Mr. Edogawa in the persimmon tree.
  bd('trio', '12/9', { slot: 'evening', title: 'small', place: 'Iwatodai Strip · Hagakure Ramen', time: 'Evening', bg: 'eqx-hagakure-ramen', music: 'tender',
    ask: "hagakure. 7. small. just us. niki said we don't have to. we have to", yes: "i'll be there. small", ok: 'ok. thank you. the old man is opening for us', sorry: "can't tonight. happy birthday niki. i'm sorry", no: "ok. we'll save you an egg",
    scene: [
      { n: "Hagakure had its shutter half down and the sign off and the old cook behind the counter in his white hat with the radio unplugged, which Solar had never seen, and the three of them were at the long counter in a row in their school coats with a bowl each in front of them that none of them had touched, and Niki in the middle, very small between the other two, with a single candle stuck in the egg on top of his ramen, unlit." },
      { n: "Nobody had said much all day. Nobody in town had. The garden by the river had been closed off since seven in the morning, and the girls from the boarding house had moved to the guesthouse with every last sock, and at school they'd said it was his heart." },
      { s: 'jay', f: 'neutral', t: "...He doesn't want to do it. I'm making him. That's my present. I'm a terrible person." },
      { s: 'niki', f: 'neutral', t: "You're not. I just. It feels wrong. Today. Mr. Edogawa set us the reading on Monday. I didn't do it." },
      { s: 'sunghoon', f: 'neutral', t: "Nobody did it, Niki." },
      { s: 'niki', f: 'sad', t: "I know. {|}That's worse." },
      { n: "The old cook put a fourth bowl down in front of the empty stool at the end, for Solar, before she'd sat, and an egg in it, the family egg, cut open so the yolk ran, and said something to Niki in Japanese that Solar caught half of, something about his grandmother, something about eating when it's hardest, and Niki nodded without understanding a word and his eyes filled.", sfx: 'plate' },
      { s: 'niki', f: 'neutral', t: "...In Seoul my birthday's a dance thing. The whole crew. The studio at midnight. In Incheon it's Jay-hyung's kitchen at two in the morning, the only thing hot I ever eat. Both. Every year. Both at once now." },
      { s: 'niki', f: 'neutral', t: "And today there's {!a man in a tree!}. And I'm eating ramen with a candle in it. I don't know what to do with that, noona." },
      { choose: [
        { t: "You don't have to do anything with it. Just eat. That's all today has to be.", notes: 3, flag: 'eqx-bd-niki-ate', then: [
          { n: "He looked at her for a long time. Then he picked up his chopsticks. Jay lit the candle with a match from the box by the register, and Niki blew it out right away, before anyone could sing, and then he ate, the whole bowl, fast, with his head down, and the old cook stood behind the counter with his arms folded and watched every mouthful go, and nodded at the end like a man whose work was done.", sfx: 'scratch' }
        ] },
        { t: "(Light the candle. Sing it very quietly. All four of you.)", notes: 3, flag: 'eqx-bd-niki-sang', then: [
          { n: "They sang it very quietly, in Korean, the four of them, and the old cook hummed along behind the counter not knowing the words, and on the last line Niki put his face in his hands and laughed, or didn't, and Sunghoon put an arm round his shoulders and Jay put an arm round his other shoulders and they sat like that, the three of them in one knot, while the candle burned down into the egg." }
        ] }
      ] },
      { n: "On the walk back Niki did one step on the empty Strip, under the streetlight outside the bookshop, one turn, the start of something, a move from a studio at midnight in a city a long way off, and stopped halfway, and stood there with his arms half up. Then he finished it. The whole thing. Eight counts, in his school coat, on the wet pavement, with nobody watching but the three of them, and when he came down out of it he was breathing hard and nearly smiling." }
    ] });

  // Taejoon (Taejoon & Miseon), 1/8 (Sat, third term): after school, the dorm kitchen and dining room. Miseon back since
  // November, seamed. Fence: her care only.
  bd('parents-strangers', '1/8', { title: 'the soup, again', place: 'Iwatodai Dorm · Kitchen', time: 'After School', bg: 'iwatodaidorm-kitchen', music: 'tender',
    ask: 'Sol-ah. Come straight home. I need your hands. Mine are slow today.', yes: "coming straight home, eomma", ok: 'Good. Wash them first.', sorry: "i can't today, eomma. i'm sorry. happy birthday appa", no: 'Then I will do it slowly. It will still be done.',
    scene: [
      { n: "The dorm kitchen at three on a Saturday in January smelled of sesame oil and the cold coming in under the back door, and Miseon was at the stove in a cardigan buttoned to the throat with a wooden spoon in her right hand and her left hand held against her side, flat, the way she held it now when the cold had got into the seams, which was most days." },
      { s: 'miyeon-strangers', f: 'neutral', t: "Wash. Then the garlic. You know how." },
      { n: "Solar knew how. She'd known how since she was six. She stood at the board beside her mother and crushed the garlic under the flat of the knife and her mother watched her do it without a word, and the seaweed swelled dark in its bowl on the counter, and somewhere in the house Haechan's voice was arguing with Junpei about a remote control, and Taejoon was sitting at the dining room table with the newspaper he couldn't read, holding it up, not turning the pages.", sfx: 'chop' },
      { s: 'miyeon-strangers', f: 'neutral', t: "...In September. On mine. He told me. The landlady made it. With a place set." },
      { n: "She said it into the pot. She stirred. She didn't say anything else about it, and Solar didn't, and the beef went in, and the oil spat, and her mother's hand on the spoon was very steady.", sfx: 'pot' },
      { s: 'miyeon-strangers', f: 'neutral', t: "He didn't eat it. He went to the shop on the corner and ate a cup of something from a machine. On the river. With the boy." }, // Dec 13 2026 (review) (Solar was there only if she took the 9/27 invite)
      { s: 'miyeon-strangers', f: 'neutral', t: "That's my husband. Thirty years. He won't eat {_what isn't mine_}." },
      { choose: [
        { t: "(Put your hand over hers on the spoon. Stir together.)", notes: 3, flag: 'eqx-bd-taejoon-stirred', then: [
          { n: "She put her hand over her mother's. Miseon's was cold, colder than it should have been at a stove, and stiff at the knuckles. She didn't pull it away. They stirred together, slowly, and the soup went round, and Miseon didn't say anything, and didn't need to, and after a while she leaned, very slightly, the way she never leaned, so that her shoulder was against Solar's arm." }
        ] },
        { t: "Let me carry it in. You sit down.", notes: 3, flag: 'eqx-bd-taejoon-carried', then: [
          { s: 'miyeon-strangers', f: 'serious', t: "No. I carry it. It's his. I carry it." },
          { n: "She carried it. Both hands, the bowl held level, across the kitchen and through the door, slow, careful, every step, her left side held stiff, and Solar walked beside her with her hands out and not touching, ready, the whole way." }
        ] }
      ] },
      { place: 'Iwatodai Dorm · Dining Room', time: 'Evening', bg: 'iwatodaidorm-diningroom', music: 'tender', soft: true },
      { n: "She put it down in front of him. The bowl, the spoon, the little dish of kimchi, the way she always had. Taejoon folded the newspaper. He looked at the bowl for a long time. Then he looked up at his wife standing over him with her hand flat against her side, and Solar, in the doorway, saw something go across his face that she had seen there once, in another life, and never again.", sfx: 'set-down' },
      { s: 'taesang-strangers', f: 'neutral', t: "...Sit." },
      { n: "Miseon sat. Haechan came in from the lounge and sat too, at the end, without being asked, and Solar sat beside him, and the dining room was quiet except for the spoon, and Taejoon ate the whole bowl, every mouthful, without stopping, with his wife watching, and at the end he put the spoon down in the empty bowl very gently, the way you'd lay something down that you meant to keep." },
      { s: 'taesang-strangers', f: 'neutral', t: "{_Good_}." },
      { n: "One word. Haechan, beside her, put his hand over his mouth. Miseon got up and took the bowl back to the kitchen to fill it again before anyone could stop her, and Solar went after her, and in the kitchen her mother stood at the stove with the ladle and her back to the door, and her shoulders were shaking, just slightly, and when Solar put a hand on her arm, carefully, nowhere near her back, she said *the garlic was right* in a voice that wasn't steady at all." }
    ] });

  // Mitsuru, 1/26 (Wed): evening, the dorm. After the Kept (1/20) and the funerals. No one named who can be gone.
  bd('mitsuru', '1/26', { slot: 'evening', title: 'an hour nobody asks', place: 'Iwatodai Dorm · Fourth Floor', time: 'Evening', bg: 'iwatodaidorm-commandroom', music: 'tender',
    ask: 'My meeting will be over by seven. I will be on the fourth floor. I have work. You may sit with me while I do it, if you like.', yes: "i'll come up at seven", ok: 'Very well.', sorry: "i can't tonight. happy birthday, mitsuru", no: 'Of course. Thank you for the message.',
    scene: [
      { n: "The fourth floor at seven was the command room with every light on and the long table under the window covered in folders, Group folders, the black ones with the red spines, stacked in piles that had a system to them Solar couldn't see, and Mitsuru at the head of it in a gray sweater with her hair pinned up and a pen in her hand, writing, not looking up." },
      { s: 'mitsuru', f: 'neutral', t: "Sit, please. I'm nearly finished. Forms for the ward. Forms for the temple. Letters to families {_who don't know yet_}." },
      { n: "She said it in the same voice she'd have used for a weather report. She'd said everything in that voice since the twentieth. She'd said the names in it at the temple on Monday. Solar sat down at the other end of the long table and watched her write, and the pen moved and stopped and moved, and once it stopped for a long time over a line and Mitsuru looked at the window, at the black glass with the room's reflection in it, and then went on." },
      { s: 'mitsuru', f: 'neutral', t: "...Akihiko has told you, I assume, that it's my birthday. He has told everyone. He believes it is his duty. He has believed that since I was fourteen." },
      { s: 'mitsuru', f: 'neutral', t: "My father used to take me to dinner. Every year. The same restaurant, the same table. He'd ask me what I'd learned that year, and I'd tell him, and he'd listen to all of it. It was the only hour of the year anyone asked me a question and wanted the answer more than they wanted something from it." },
      { n: "She put the pen down. She lined it up with the edge of the folder, very straight.", sfx: 'set-down' },
      { s: 'mitsuru', f: 'sad', t: "...Everyone wants something. It's not a complaint. It's what the work is. The Group wants. The town wants. The forms want. You all want, and you're right to, and I'll give it. But for one hour, {.I'd like nobody to ask me anything.}. I don't know how to ask for that. That's why I wrote *you may sit with me*. It was the closest I could get." },
      { choose: [
        { t: "(Say nothing. Take the next folder off the pile. Start on it with her.)", notes: 3, flag: 'eqx-bd-mitsuru-folder', then: [
          { n: "Solar took a folder off the top of the nearest pile and opened it. Ward forms. She couldn't read half the kanji. She began copying the names onto the lines anyway, slowly, carefully, from the list clipped to the front, and Mitsuru watched her do it for a while without a word, and then picked her own pen back up, and they worked side by side at the long table for an hour, and neither of them asked the other a single thing.", sfx: 'page' },
          { n: "At eight Mitsuru put her pen down and said, very quietly, *thank you*, and Solar didn't answer, because that would have been a question too, in a way." }
        ] },
        { t: "(Close the folder in front of her. Take her to the roof.)", notes: 3, flag: 'eqx-bd-mitsuru-roof', then: [
          { n: "Mitsuru looked at the closed folder. At Solar's hand on it. Then she stood up, and took her coat off the back of the chair, and followed her up the last flight of stairs and out onto the roof into the cold, where old snow was still in the corners by the water tank and the whole town was lit below them, quiet." },
          { n: "They stood at the rail. Nobody asked anything. After ten minutes the roof door opened behind them and it was Akihiko, with Yukari, and then Fuuka, and then Haechan with two cans, and none of them said a word, they just came and stood at the rail too, in a row, in their coats, until there were six of them, because that was the rule, and Mitsuru looked along the row of them in the dark and laughed, once, a small cracked sound, the first in a week.", sfx: 'door-open' }
        ] }
      ] },
      { n: "Before they went down, Fuuka put a small box on the folders. Inside was a slice of cake from the bakery on the Strip, plain sponge, white cream, and a card in six different handwritings that said only *happy birthday* six times, with no question mark anywhere on it, which Fuuka said Junpei had checked." }
    ] });

  // Jungwon, 2/9 (Wed): after school (lunch is the story's), the student council room. Romance lines.
  bd('jungwon', '2/9', { title: 'the minutes', place: 'Gekkoukan High · Student Council Room', time: 'After School', bg: 'gekkoukan-student-council', music: 'tender',
    ask: "I'll be in the council room after school. There are the minutes from the last three meetings. Nobody has typed them. I'll be typing them.", yes: "i'm coming to stop you typing them", ok: "You can try.", sorry: "i can't today. happy birthday, jungwon", no: "Thank you. I'll type them for you too.",
    scene: [
      { n: "The council room at four in February was the radiator ticking under the window and the smell of dust burning off it and the gray light coming flat across the long table, and Jungwon was at the end of it at the old word processor with three folders open beside him and his tie loosened exactly one notch, typing, with two fingers, fast, in a language that wasn't his own.", sfx: 'tick' },
      { s: 'jungwon', f: 'neutral', t: "...You came to stop me. Jihoon texted you. He told me he was going to. He thought that would make it sound like a joke." },
      { s: 'solar', f: 'neutral', t: "Happy birthday." },
      { s: 'jungwon', f: 'neutral', t: "Thank you." },
      { n: "He kept typing. On the corner of the desk by the machine there was a can of the coffee from the vending machine by the gate, unopened, cold, sweating a ring onto the wood. Jihoon's. Jungwon hadn't moved it. He'd typed around it all afternoon, his elbow just missing it, like a thing too important to touch and too obvious to mention." },
      { s: 'jungwon', f: 'neutral', t: "At Hanlim on my birthday I do the minutes. Every year. Nobody asks me to. It's the one day I know I'll get them done, because nobody's allowed to give me anything else to do." },
      { s: 'jungwon', f: 'neutral', t: "And in Incheon, my mother does a dinner. The whole family. Long. Everyone asks me about the future. Every year, the future." },
      { n: "He stopped typing. His fingers stayed on the keys. He looked at the black diary on the table by his elbow, the one he wrote the dates in, and Solar knew there was a date written in it that had passed in April with nothing happening, and another one at home that hadn't passed yet, and that he was thinking about both of them at once, the way he thought about everything, in two columns." },
      { s: 'jungwon', f: 'neutral', t: "...Here nobody asks me about {_the future_}. I've been trying to decide all day whether I like that." },
      { choose: [
        { t: "(Turn the machine off at the wall.)", notes: 3, flag: 'eqx-bd-jungwon-off', then: [
          { n: "She reached past him and turned it off at the wall. The screen went black with a little dying whine. He looked at the black screen, and at her, and for a moment his face did nothing at all, the council face, the one that had sat through a hearing without moving.", sfx: 'switch' },
          { s: 'jungwon', f: 'surprised', t: "...I hadn't saved." },
          { s: 'solar', f: 'happy', t: "I know." },
          { n: "He laughed. Out loud, in the empty council room, a real one, startled out of him, and put both his hands over his face, and laughed into them, and said *three meetings, three meetings* into his palms, and didn't seem sorry at all." }
        ] },
        { t: "(Open Jihoon's can. Put it in his hand.)", notes: 3, flag: 'eqx-bd-jungwon-can', then: [
          { n: "She opened it with a crack that was very loud in the room and put it in his hand. He held it. He looked at it for a long time. Then he drank, and put it down, exactly on its own wet ring, and said Jihoon would ask if he'd drunk it, tonight, at the guesthouse, without asking, by looking at the can in the bin, and that he'd have to say yes with his face.", sfx: 'can' },
          { s: 'jungwon', f: 'neutral', t: "His is in March. {!After!}. I've already bought the card. I don't know where I'll be when I give it to him." }
        ] }
      ] },
      dating('jungwon', [
        { n: "He got up and locked the door. He did it the way he did everything, quietly and completely, and turned round and leaned on it and looked at her across the long table with the gray light on half his face, and said that this was the only thing he wanted, and that he'd been trying all day to work out how to say so without it sounding like a motion.", sfx: 'latch' },
        { n: "He kissed her against the table with the folders sliding off it onto the floor, one after another, three meetings' worth, and didn't stop to pick them up. His hands were cold and then they weren't. His tie came the rest of the way loose. Somewhere down the corridor a club was practicing scales on a piano, over and over, the same eight notes going up and coming down, and neither of them heard most of them." },
        { s: 'jungwon', f: 'flustered', t: "...The minutes are on the floor." },
        { s: 'solar', f: 'happy', t: "They'll keep." },
        { s: 'jungwon', f: 'happy', t: "They'll keep. Yes. That's the motion. Seconded." }
      ], [
        { n: "They walked home the long way, past the station, with the other boys from the guesthouse a block ahead of them in a loud knot, because nobody went anywhere in less than six, and Jungwon walked beside her with his hands in his coat pockets and said, about halfway, that it had been a good birthday, and then, after a while, that he didn't know yet if he liked that nobody had asked about the future, but he thought he might." }
      ])
    ] });

  // Saori (Rio & Saori), 2/15 (Tue): after school, the school library.
  bd('rio-saori', '2/15', { title: 'the card in the back', place: 'Gekkoukan High · Library', time: 'After School', bg: 'school-library', music: 'tender',
    ask: "SAORI'S BIRTHDAY. library after school. she thinks we're just reading. we are not just reading", yes: "i'll be there. i'll pretend to read", ok: 'perfect!!! table by the window', sorry: "can't today. happy birthday saori", no: "ok!!! i'll read twice as loud",
    scene: [
      { n: "The library at four was the radiators clanking and the snow light coming white off the yard through the tall windows and the librarian asleep at the desk with her glasses on her forehead, and Saori was at the table by the window with a book open, actually reading, and Rio was opposite her with a book open upside down, very obviously not reading, kicking Saori's ankle under the table every thirty seconds to make her look up.", sfx: 'clang' },
      { s: 'saori', f: 'neutral', t: "...Rio. I know you've done something. You've been kicking me since lunch." },
      { s: 'rio', f: 'happy', t: "I haven't done anything. Solar! Hi! Sit! Read something! Read anything!" },
      { n: "Solar sat. Rio slid a book across the table to her. A cloth-bound book, old, its spine faded from blue to the gray of dust, that Solar knew before she touched it. The book of the sun and the moon. The one nobody had borrowed in eleven years before Solar, the other year, in April. The one Saori had stamped for her." }, // Dec 13 2026 (review) (borrowing it again this year is one rank-1 choice)
      { s: 'rio', f: 'neutral', t: "Open the back. Go on. The card." },
      { n: "The borrowing card in its paper pocket at the back. The dates going down it in the librarian's stamps, the eleven empty years, then Solar's name, in her handwriting. And under that, a new line. Rio's handwriting, big and round and pressing too hard. *Saori*. And a date stamp: today's.", sfx: 'page' }, // Dec 13 2026 (review) (one count: the second borrowing is one rank-1 choice)
      { s: 'rio', f: 'neutral', t: "...She's never borrowed it. She's read it a hundred times in here. She's never once taken it out. She says it's because it's not hers. So I took it out for her. In her name. {_It's hers for two weeks._} Happy birthday." },
      { n: "Saori looked at the card for a long time. At her own name in Rio's terrible handwriting, under Solar's. Her face didn't move at all. Then she put her hand flat on the card, over all three names, and left it there." }, // Dec 13 2026 (review) (one count: the second borrowing is one rank-1 choice)
      { s: 'saori', f: 'sad', t: "...You're not allowed to borrow books in other people's names. It's against the rules. I'll have to report you." },
      { s: 'rio', f: 'happy', t: "Report me. Go on. {|}I'll wait." },
      { choose: [
        { t: "(Read her the first page out loud. Quietly. Because of the librarian.)", notes: 3, flag: 'eqx-bd-saori-read', then: [
          { n: "She read the first page out loud, in a whisper, the beginning of the tale, the mother walking home over the hills with her basket, and Saori closed her eyes and listened, and Rio put her head down on her folded arms on the table and listened too, and the librarian slept on, and when Solar got to the first hill and the first rice cake she stopped, and nobody asked her to go on, and Saori opened her eyes and said *that's enough, that's the good part*, and closed the book.", sfx: 'page' }
        ] },
        { t: "(Take a pencil. Write all three names on a new line, together.)", notes: 3, flag: 'eqx-bd-saori-three', then: [
          { n: "She wrote them in pencil on the next line, in a row, no gaps: *Rio, Saori, Solar*. Saori watched her do it with an expression of mild horror, the face of a librarian's assistant watching someone deface a card, and then took the pencil out of her hand and went over all three names again, neatly, so they'd last.", sfx: 'scratch' }
        ] }
      ] },
      { n: "When they left, Saori carried the book against her chest the whole way to the gate, both arms round it, in the snow, and Rio walked beside her kicking at the drifts, pleased with herself, not saying so, and at the gate Saori said, very quietly, without turning round, that it was the first thing she'd ever borrowed that she didn't want to give back, and Rio stopped kicking the snow." }
    ] });

  // Jaehyun, 2/21 (Mon): after school, the Naganaki steps, in company (the rule of six). Three days after the rope.
  bd('jaehyun', '2/21', { title: 'a hundred and twelve', place: 'Naganaki Shrine · The Steps', time: 'After School', bg: 'eqx-shrine-steps-snow', music: 'tender',
    ask: "I'm running the steps after school. Mom and Dad are coming. Haechan's coming. Minji's bringing a camera. That's five. You'd make six.", yes: "i'll make six", ok: 'Good. Four o\'clock. Wear something warm. Mom will check.', sorry: "i can't today. happy birthday", no: "Okay. We'll count you anyway.",
    scene: [
      { n: "The hundred and twelve steps at Naganaki were swept, mostly, the snow from the weekend pushed into ridges at both edges and gone hard and gray, and the chalk marks Jaehyun had made all year on every tenth step were still there under the frost, faint, pale, a column of numbers going up into the trees, and he was standing at the bottom in his running jacket bouncing on his toes with his breath going up white, and their parents were on the bench by the water basin in coats and scarves, and Solji had a thermos." },
      { s: 'solji-runners', f: 'happy', t: "Sweetheart! You're the sixth! Now he can go. He wouldn't go till you got here. He said the rule's the rule." },
      { s: 'jaesang-runners', f: 'neutral', t: "The rule is the rule. Hello, Solar." },
      { ifFlag: 'dead.junpei', then: [
        { n: "Nobody had run anything since Friday. Nobody had done anything since Friday. Saturday had been the dorm, quiet, and Sunday the stone at dawn, with the snow coming down on all of them, and this morning Jaehyun had got up at six and laced his shoes at the front door and stood there with his hand on the latch for a long time, Haechan said, and then come back in." },
        { s: 'jaehyun', f: 'neutral', t: "...I almost didn't. Today. It felt wrong. Then I thought, he'd have bet on whether I'd do it. Under or over a minute. He'd have put money on under. He always put money on me." },
        { s: 'jaehyun', f: 'neutral', t: "So I'm doing it {_under_}." }
      ], else: [
        { s: 'jaehyun', f: 'neutral', t: "Junpei's put money on under a minute. Akihiko's put money on over. Akihiko's never bet on anything in his life. He said it was for the principle." }
      ] },
      { n: "Haechan was on the third step with his hands in his pockets, and Minji was halfway up with her camera on its strap and her gloves with the fingertips cut off, and Solar stood at the bottom beside her brother and watched him look up the steps, all hundred and twelve of them, the chalk numbers going up into the cold, the way he'd looked up them every afternoon since April, counting." },
      { s: 'jaehyun', f: 'neutral', t: "At home I ran on my birthday. Every year. The reservoir loop. Dad timed me. He'd stand at the gate with his watch. He never said well done. He'd say the number." },
      { s: 'jaesang-runners', f: 'neutral', t: "I said the number because the number was well done. You knew that." },
      { s: 'jaehyun', f: 'neutral', t: "...{_I know that now_}." },
      { choose: [
        { t: "(Run it with him.)", notes: 3, flag: 'eqx-bd-jaehyun-ran', then: [
          { n: "She ran it with him. She didn't make it. She made the fortieth step and her lungs gave out, and she stood there with her hands on her knees on the chalk mark that said 40 while her brother went on up past her without slowing, step after step, his breath going out in white puffs, and at the top he turned and put both arms in the air, and their father at the bottom looked at his watch and called up the number, and it was under, and Solji screamed, and Minji's shutter went, and Haechan on the third step started clapping, slow and loud and by himself, and then everybody was.", sfx: 'run-snow' }
        ] },
        { t: "(Stand at the bottom. Count every tenth step out loud, the chalk numbers, as he passes them.)", notes: 3, flag: 'eqx-bd-jaehyun-counted', then: [
          { n: "She counted. *Ten.* He passed it. *Twenty.* Her voice going up the steps after him into the trees. *Thirty, forty, fifty*, and their father beside her with the watch, not looking at it, looking at his son, and Solji with her hands clasped at her chin, and at *a hundred and ten* Solar's voice cracked and Haechan said the last two with her, *eleven, twelve*, and at the top Jaehyun turned round and stood there breathing in the cold with his hands on his hips and looked down at all of them, and their father called up the number, and it was under.", sfx: 'run-snow' }
        ] }
      ] },
      { ifFlag: 'eqx-minji-frame1-both', then: [
        { n: "At the top, Minji gave him a flat parcel in brown paper. He opened it on the top step with the others round him. The photograph from the guesthouse lobby, the two of them, Minji and Solar, laughing, a little crooked, and his thumb in the top corner, a pink blur like a sunrise, and Minji had drawn a circle round it on the glass in white marker.", sfx: 'page' },
        { s: 'minji', f: 'happy', t: "Your thumb. I said I'd frame it. It's the best part." },
        { s: 'jaehyun', f: 'neutral', t: "...It's a thumb." },
        { s: 'minji', f: 'neutral', t: "It's proof you were holding the camera. Somebody has to have been holding the camera." }
      ] },
      { n: "They drank Solji's barley tea out of the thermos lid, passing it round, six of them on the top step in the cold, and Jaehyun sat in the middle with his elbows on his knees and the steam going up off him and didn't say anything for a long time. Then he said, to the steps, that it was the first birthday in his life he'd had both of them watching him run at once. Solji put her hand on the back of his neck. Their father looked at his watch again, for no reason, and said the number one more time, quietly, to himself." }
    ] });

  /* ── The two story events (6/6 late, 7/23 late). ── */
  (window.FEMC_GAME_EVENTS ||= []).push(HC_LATE, JAEHYUK);
})();
