/* Persona 3: Equinox · the flip phone's texts (femc-equinox-game.html; loads before core.js). Solstice's texts stay in
   assets/femc/game/data/texts.js and are never loaded here.
   Sent photos (Dec 1 2026, EQUINOX-ART-TODO 66P): a message's img: 'tp-equinox-<name>' (textphotos.js; art/texts/equinox/)
   makes it a photo bubble, the text its caption. Here: eq-0422-jihoon (crane), eqa-haechan-r4's 'sing it to me' reply (recorder).
   Dec 13 2026 (wiring): eq-0615-rota (rain-strip), eq-1003-kims (monorail), eqa-minji-light (seawall), eqa-shinjiro-r3 (dinner),
   eqa-ken (koromaru), eqa-chenle (vending), eqa-parents-s's 'tuna mayo' reply (snacks), and two new texts written for their
   photos: eqa-hanni-stamp (stampcard), eqa-hyein-window (mannequin).
   Format: core.js "Phone" block (dated `texts`, `ambient` windows, `groups`, `threads`, `handles`). Gates used: date / slot,
   `events` (story events that have played), `flag` / `noFlag` (story flags, including dead.<id>), `rank` ({ link: n }).
   Dead characters never text after their death: every text where someone who can die writes, or is spoken of as alive,
   after the night they can die carries noFlag 'dead.<id>' (shinjiro 10/23, aigis 11/22, cherry / chaewon / sakura / kazuha /
   eunchae / mark 1/20, junpei 2/18). A few grief texts read the same flags.
   Threads (Kat's design, Nov 16: three family threads beside the dorm chat):
     dorm          the dorm group (S.E.E.S. and everyone who lives there); Junpei runs it.
     rota          Hanni's midnight rota (dorm and guesthouse).
     sisters       Hanni, Hyein, Solar.            girls   LE SSERAFIM and Solar (from 6/26).
     home-r / home-s / home-h   the three homes (New York, Incheon, Seoul). Every message Solar sends goes out and comes
                   back read, never answered (story-act5.js eqx-three-phones, 3/2, is the one night anything comes back).
                   Each arrives as a read receipt (`sys`) and offers what she writes next; she may close the phone.
                   Dec 29 2026 (Kat: "why text home if they're here"): from 8/26 the parents here write from the phones
                   they were given in town (lees / leehouse / kims, new numbers); the home threads stay the numbers at
                   home, which still come back read. In every entry from 8/26 on Solar says why she keeps writing there
                   (a `then` line from 'solar' is a second bubble of her own). `home` below lists the three threads for
                   the phone UI, which is to give them their own place, apart from her everyday messages.
     lees / leehouse / kims     the parents here, from 8/26 (they arrive in the Personaverse 8/25), with Jaehyun / Haechan.
                   Mothers are silent 9/23 → 11/23 (taken; back, seamed, from eqx-seams), fathers carry on.
     1:1 threads by speaker id (haechan, akihiko, jungwon, jihoon, minji, hanni, hyein, yunjin, jaehyun, junpei, yukari,
                   mitsuru, shinjiro, fuuka, ken, aigis, cherry, mark, chenle, jaemin, danielle, mrsoka).
   Red Hour glitches (rare; six in the year): a message may carry `glitch: true` and `stamp: '<text>'` (a wrong-day stamp,
   "Returned · unread"); a `sys: true` message is a phone line (a read receipt), not a person. The engine copies these
   fields onto the saved message and ignores them; equinox/ui.js (the "Flip phone" watcher) finds those bubbles by their
   text and styles them (equinox/game.css .eqx-glitch / .eqx-sys). So keep every glitch and receipt text unique.
   Glitches, in order: 4/13 the rota's rule stamped 4/6 11:59 PM · 6/18 her first message home comes back, cut off,
   "Returned · unread" · 10/8 Solji's number asks her to supper (Solji is gone) · 12/20 a message from Solar she never sent ·
   1/27 Mrs. Oka's number after the eclipse · 2/25 Akihiko's dot at twelve stamped 4/6.
   Dec 29 2026 (Kat): bring nana. The Kims' dog is in Iwatodai from 8/28 (story-between-5.js eqx-nana-door) and lives at the
   dorm, so the Kim chat is "KIM FAMILY (+ nana)". New: eq-0830-dorm, eq-0907-kims, eq-0912-jihoon, eq-1016-kims, eq-1206-kims,
   eqa-nana-walk. Photo keys wired ahead of their art (plain text until listed): tp-equinox-nana-door, -two-dogs, -nana-road,
   -nana-two, -shrine-wait. The 4/11 home text ("is nana okay") stays: he is still at home then.
   Group texts never start "name: " (read as a handle) or "name left/added/…" (read as a notice) unless meant.
   Invented here (all [INVENTED — confirm]; also in DO-NOT-OPEN-equinox-plot.md "Invented in the texts pass (Nov 22)"):
   the dorm chat's name DORM: SEASON TWO; Hanni's rota group; the read-receipt times for each home; Jaehyun keeping
   Solji's phone in his desk drawer from 9/24; Mr. Kim waiting at the shrine on his days while the mothers are gone;
   Mrs. Oka texting in full sentences; the parents' group chats and who made them; Haechan calling Taejoon's "." a paragraph. */
(function () {
  'use strict';
  const RD = (thread, t) => ({ from: thread, t, sys: true });
  const close = { t: '(Close the phone.)', silent: true };
  const LATER = ['dead.cherry', 'dead.chaewon', 'dead.sakura', 'dead.kazuha', 'dead.eunchae', 'dead.mark'];

  window.FEMC_GAME_TEXTS = {
    groups: ['dorm', 'rota', 'sisters', 'girls', 'lees', 'leehouse', 'kims'],
    home: ['home-r', 'home-s', 'home-h'], // the three homes: one-way threads (receipts only), first entry 4/9; not read by the engine yet
    threads: {
      dorm: 'DORM: SEASON TWO', rota: 'midnight rota', sisters: 'hanni, hyein', girls: 'le sserafim + sol',
      'home-r': 'Mom · New York', 'home-s': '엄마 · Incheon', 'home-h': 'Mom · Seoul',
      lees: 'Lee family', leehouse: '우리 집', kims: 'KIM FAMILY (+ nana)' // Dec 29 2026 (Kat): bring nana (was '(no nana)'; he arrives 8/28, story-between-5.js eqx-nana-door)
    },
    handles: { haechan: 'haechanah', minji: 'minjibear', jihoon: 'jihoney', cherry: 'cherryblossoms' },

    texts: [
      // ── April: the house too full ──
      { id: 'eq-0408-dorm', thread: 'dorm', date: '4/8', slot: 'evening', msgs: [
        { from: 'junpei', t: 'junpei created the group DORM: SEASON TWO' },
        { from: 'junpei', t: 'WELCOME BACK. new cast. bigger budget. same dog' },
        { from: 'yukari', t: "it's the same chat junpei. you renamed it" },
        { from: 'hanni', t: 'hi!!! who has the bathroom schedule' },
        { from: 'mitsuru', t: 'It is on the whiteboard. Under ARRIVALS.' }
      ], reply: [
        { t: 'good to be back', then: [{ from: 'junpei', t: 'SHE SPEAKS' }, { from: 'hyein', t: 'she speaks in lowercase. like a normal person' }] },
        { t: '(Leave it on read.)', silent: true, then: [{ from: 'junpei', t: 'season two sol is so mysterious' }] }
      ] },
      { id: 'eq-0409-haechan', thread: 'haechan', date: '4/9', slot: 'early', msgs: [
        { from: 'haechan', t: 'you up' },
        { from: 'haechan', t: "i'm in the hall. not knocking. don't open it. just so you know someone's there" }
      ], reply: [
        { t: "i know. i heard you sit down", link: 'haechan', notes: 2, then: [{ from: 'haechan', t: "floor's cold. worth it" }] },
        { t: 'go to bed hyuck', link: 'haechan', notes: 1, then: [{ from: 'haechan', t: 'in a minute' }, { from: 'haechan', t: "(he didn't go to bed)" }] }
      ] },
      { id: 'eq-0409-home-r', thread: 'home-r', date: '4/9', slot: 'late', msgs: [RD('home-r', 'Not delivered · No service')], reply: [
        { t: "mom it's me. i'm okay. i can't explain where. i'm okay" },
        { t: "mom it's me. i'm sorry about the dinner. i'm sorry about all of it" },
        close
      ] },
      { id: 'eq-0410-home-s', thread: 'home-s', date: '4/10', slot: 'late', msgs: [RD('home-s', 'Not delivered · No service')], reply: [
        { t: "엄마. it's me. i'm okay. tell appa to sleep" },
        { t: "엄마. it's me. i'm sorry i didn't come down for breakfast" },
        close
      ] },
      { id: 'eq-0411-home-h', thread: 'home-h', date: '4/11', slot: 'late', msgs: [RD('home-h', 'Not delivered · No service')], reply: [
        { t: "mom it's me. i'm fine. don't call the school" },
        { t: 'mom is nana okay. is he sleeping by the door' },
        close
      ] },
      { id: 'eq-0411-jungwon', thread: 'jungwon', date: '4/11', events: ['eqx-guesthouse'], msgs: [
        { from: 'jungwon', t: "The guesthouse kitchen locks at nine. I've written it on a card for everyone." },
        { from: 'jungwon', t: "You're welcome before nine. That isn't on the card." }
      ], reply: [
        { t: "what's on my card", link: 'jungwon', notes: 2, then: [{ from: 'jungwon', t: "Yours doesn't have a time on it." }] },
        { t: "8:59 then", link: 'jungwon', notes: 1, then: [{ from: 'jungwon', t: 'That is technically before nine.' }, { from: 'jungwon', t: "...Fine." }] }
      ] },
      { id: 'eq-0412-shinjiro', thread: 'shinjiro', date: '4/12', slot: 'after', events: ['eqx-shinjiro'], msgs: [
        { from: 'shinjiro', t: "they gave me a phone. aki's idea" },
        { from: 'shinjiro', t: 'finished the bowl' }
      ], reply: [
        { t: 'the whole thing?', link: 'shinjiro', notes: 2, then: [{ from: 'shinjiro', t: "whole thing. don't make it a thing" }] },
        { t: 'proud of you', link: 'shinjiro', notes: 2, then: [{ from: 'shinjiro', t: "...it was hospital rice. it doesn't count" }, { from: 'shinjiro', t: 'it counts a little' }] }
      ] },
      // Glitch 1: the rule is stamped the night she was taken.
      { id: 'eq-0413-rota', thread: 'rota', date: '4/13', slot: 'evening', events: ['eqx-first-midnight'], msgs: [
        { from: 'hanni', t: 'hanni created the group midnight rota' },
        { from: 'hanni', t: 'one person awake every night 11:50 to 12:30. dorm AND guesthouse. nobody alone' },
        { from: 'hanni', t: 'nobody opens a door in the red', glitch: true, stamp: '4/6 · 11:59 PM' },
        { from: 'jihoon', t: 'what if its a pizza' },
        { from: 'jungwon', t: 'It is never a pizza.' }
      ], reply: [
        { t: 'put me down for thursdays', then: [{ from: 'hanni', t: 'ur down. thank u. ur the only one who volunteered and didnt negotiate' }] },
        { t: 'hanni when are YOU sleeping', then: [{ from: 'hanni', t: "in between!!! it's fine" }] }
      ] },
      { id: 'eq-0415-sisters', thread: 'sisters', date: '4/15', msgs: [
        { from: 'hyein', t: 'hanni is sleeping in the HALLWAY' },
        { from: 'hanni', t: 'my room is cold' },
        { from: 'hyein', t: "it's by the boiler" },
        { from: 'hanni', t: 'cold' }
      ], reply: [
        { t: "i'll bring her a pillow", link: 'hanni', notes: 2, then: [{ from: 'hanni', t: 'u will not. ok u can' }] },
        { t: 'hyein let her', link: 'hyein', notes: 2, then: [{ from: 'hyein', t: "i'm LETTING her. i'm just reporting it" }] }
      ] },
      { id: 'eq-0417-hanni', thread: 'hanni', date: '4/17', flag: 'eqx-supper-stayed', msgs: [
        { from: 'hanni', t: 'next time just text me' },
        { from: 'hanni', t: "one word. 'here.' that's all. i don't need where" }
      ], reply: [
        { t: 'here', link: 'hanni', notes: 3, then: [{ from: 'hanni', t: '...ok. good. like that' }] },
        { t: "i'm sorry. i don't remember the time going", link: 'hanni', notes: 2, then: [{ from: 'hanni', t: "i know. that's the part that scares me" }] }
      ] },
      { id: 'eq-0418-junpei', thread: 'junpei', date: '4/18', msgs: [
        { from: 'junpei', t: 'WHO GETS CAUGHT FIRST: SEASON TWO. odds are posted' },
        { from: 'junpei', t: "you're 4 to 1. not saying with who. the book says with who" }
      ], reply: [
        { t: 'take me off the board', then: [{ from: 'junpei', t: "can't. the book is a living document" }] },
        { t: 'what are YOUR odds', then: [{ from: 'junpei', t: "i'm not on the board. i'm the HOUSE" }] }
      ] },
      { id: 'eq-0419-yukari', thread: 'yukari', date: '4/19', slot: 'early', msgs: [
        { from: 'yukari', t: "i'm leaving at 7:40" },
        { from: 'yukari', t: "if you're at the door you're at the door. not a big deal" }
      ], reply: [
        { t: "i'm at the door", link: 'yukari', notes: 2, then: [{ from: 'yukari', t: "...you're early. ok" }] },
        { t: "it's a little bit of a big deal", link: 'yukari', notes: 2, then: [{ from: 'yukari', t: 'shut up. 7:40' }] }
      ] },
      { id: 'eq-0421-fuuka', thread: 'fuuka', date: '4/21', msgs: [
        { from: 'fuuka', t: "I made a list of everyone's allergies. The whole house." }, // Dec 13 2026 (Kat's answers) (head count loosened)
        { from: 'fuuka', t: "Junpei put 'homework'." }
      ], reply: [
        { t: "he's not wrong", link: 'fuuka-chenle', notes: 1, then: [{ from: 'fuuka', t: "I've written it down. In pencil." }] },
        { t: 'what did aigis put', link: 'fuuka-chenle', notes: 2, then: [{ from: 'fuuka', t: "'Seawater, in quantity.'" }, { from: 'fuuka', t: "I don't think she was joking." }] }
      ] },
      { id: 'eq-0422-jihoon', thread: 'jihoon', date: '4/22', msgs: [
        { from: 'jihoon', t: 'the claw machine at game panic is rigged in a way i respect', img: 'tp-equinox-crane' },
        { from: 'jihoon', t: 'come lose money with me' }
      ], reply: [
        { t: 'on my way', link: 'jihoon', notes: 2, then: [{ from: 'jihoon', t: "bring coins. i've spent all mine on dignity" }] },
        { t: 'i have homework', link: 'jihoon', notes: 1, then: [{ from: 'jihoon', t: 'homework will still be there. the claw will not' }] }
      ] },
      { id: 'eq-0423-cherry', thread: 'cherry', date: '4/23', msgs: [
        { from: 'cherry', t: 'does the dorm have a toaster' },
        { from: 'cherry', t: "asking for jihoon. he's crying. the guesthouse one makes everything taste like the night manager's fish" }
      ], reply: [
        { t: 'we have two. come over', link: 'cherry', notes: 2, then: [{ from: 'cherry', t: 'ur a saint. hes bringing bread. a whole loaf' }] },
        { t: 'tell him to toast it on a radiator', link: 'cherry', notes: 1, then: [{ from: 'cherry', t: "he's doing it. i hate it here" }] }
      ] },
      { id: 'eq-0425-jungwon', thread: 'jungwon', date: '4/25', events: ['eqx-night-manager'], msgs: [
        { from: 'jungwon', t: 'Tanabe-san gave Jihoon extra rice again.' },
        { from: 'jungwon', t: "He talks about his wife like she's in the next room. I don't know what to say to that, so I just eat the rice." }
      ], reply: [
        { t: "that's the right thing to say", link: 'jungwon', notes: 2, then: [{ from: 'jungwon', t: 'Eating?' }, { from: 'jungwon', t: '...Alright.' }] },
        { t: 'did he keep the card', link: 'jungwon', notes: 2, then: [{ from: 'jungwon', t: 'He put it in his pocket. Politely.' }] }
      ] },
      // Dec 19 2026: the Golden Week outing (data/trips/garden.js, Tue 5/4) is set up here, on 5/2 and on 5/3 (EQUINOX-PLAN).
      { id: 'eq-0426-dorm', thread: 'dorm', date: '4/26', slot: 'evening', msgs: [
        { from: 'yukari', t: "the wisteria garden two stops up is free on greenery day. the 4th. who's in" },
        { from: 'fuuka', t: "I'll make onigiri. Tell me fillings by Sunday." },
        { from: 'junpei', t: 'is wisteria the purple one' },
        { from: 'yukari', t: "these ones are white. you'll see" }
      ], reply: [
        { t: "i'm in", then: [{ from: 'hanni', t: "me too. i'll tell the guesthouse" }] },
        { t: '(Thumbs up.)', then: [{ from: 'hyein', t: "that's a yes. i speak thumb" }] }
      ] },
      { id: 'eq-0427-mrsoka', thread: 'mrsoka', date: '4/27', slot: 'after', msgs: [
        { from: 'mrsoka', t: 'Good afternoon, child. This is Oka. I have made too much again.' },
        { from: 'mrsoka', t: "Tell the others. There's always plenty here." }
      ], reply: [
        { t: 'thank you, mrs. oka', link: 'mrsoka', notes: 1, then: [{ from: 'mrsoka', t: 'Such good manners. Your mother raised you well. All of them did.' }] },
        { t: '(Leave it.)', silent: true }
      ] },
      { id: 'eq-0429-dorm', thread: 'dorm', date: '4/29', slot: 'evening', events: ['eqx-tanabe'], msgs: [
        { from: 'mitsuru', t: 'Everyone is accounted for.' },
        { from: 'mitsuru', t: "Stay in tonight. Hanni's rule stands." },
        { from: 'junpei', t: 'yeah' },
        { from: 'yukari', t: 'ok' }
      ], reply: [
        { t: "i'm in", then: [{ from: 'ken', t: 'Koromaru is sleeping by the front door. He did it by himself.' }] },
        { t: '(Leave it on read.)', silent: true }
      ] },
      { id: 'eq-0430-jungwon', thread: 'jungwon', date: '4/30', events: ['eqx-tanabe'], msgs: [
        { from: 'jungwon', t: "I'm alright." },
        { from: 'jungwon', t: 'I keep thinking about the card. I watched him put it in his pocket.' }
      ], reply: [
        { t: 'you did everything right', link: 'jungwon', notes: 3, then: [{ from: 'jungwon', t: "Then why doesn't it feel like it." }] },
        { t: "come to the dorm. you don't have to talk", link: 'jungwon', notes: 3, then: [{ from: 'jungwon', t: "I'm already walking." }] }
      ] },
      { id: 'eq-0430-minji', thread: 'minji', date: '4/30', slot: 'late', events: ['eqx-tanabe'], msgs: [
        { from: 'minji', t: 'i deleted it' },
        { from: 'minji', t: "i didn't send it anywhere. i just need someone to know i deleted it" }
      ], reply: [
        { t: 'i know. thank you', link: 'minji', notes: 3, then: [{ from: 'minji', t: "i still see it. deleting doesn't do that part" }] },
        { t: 'are you sleeping', link: 'minji', notes: 2, then: [{ from: 'minji', t: "no. i'm filming the window. it's just the window. it helps" }] }
      ] },

      // ── May ──
      { id: 'eq-0501-junpei', thread: 'junpei', date: '5/1', events: ['eqx-tanabe'], msgs: [
        { from: 'junpei', t: 'i put tanabe-san in the roll call. last week. he made me a salmon onigiri' },
        { from: 'junpei', t: 'i keep erasing the boxes after the 28th and drawing them back in' }
      ], reply: [
        { t: 'leave them in', link: 'junpei', notes: 3, then: [{ from: 'junpei', t: 'ok. yeah. leaving them in' }] },
        { t: 'i can do it with you', link: 'junpei', notes: 3, then: [{ from: 'junpei', t: "nah. it's my book. but. thanks" }] }
      ] },
      { id: 'eq-0502-dorm', thread: 'dorm', date: '5/2', events: ['eqx-tanabe'], msgs: [ // Dec 19 2026: the Golden Week outing
        { from: 'hanni', t: 'are we still doing the garden tuesday' },
        { from: 'yukari', t: 'yes. especially now' },
        { from: 'fuuka', t: "I've bought the rice." }
      ], reply: [
        { t: 'good. i need it', then: [{ from: 'yukari', t: 'me too' }] },
        { t: '(Leave it on read.)', silent: true }
      ] },
      { id: 'eq-0503-dorm', thread: 'dorm', date: '5/3', slot: 'evening', events: ['eqx-golden-week'], msgs: [ // Dec 19 2026: the Golden Week outing
        { from: 'junpei', t: 'tomorrow better not rain' },
        { from: 'fuuka', t: 'Clear all day. I checked three forecasts.' }
      ], reply: [
        { t: "i'll bring the cards", then: [{ from: 'hanni', t: 'NO MORE CARDS' }] },
        { t: '(Leave it on read.)', silent: true }
      ] },
      { id: 'eq-0504-dorm', thread: 'dorm', date: '5/4', events: ['eqx-golden-week'], msgs: [
        { from: 'hyein', t: 'who has the beach photos. the frisbee ones' },
        { from: 'akihiko', t: "We weren't fighting." },
        { from: 'haechan', t: 'we were fighting' },
        { from: 'akihiko', t: 'It was a friendly contest.' },
        { from: 'haechan', t: 'it was a war and i won' }
      ], reply: [
        { t: 'nobody won. the frisbee is in the sea', then: [{ from: 'junpei', t: "next to jaehyun's umbrella. rip" }] },
        { t: '(Post the photo where they both fell over.)', then: [{ from: 'hanni', t: 'FRAMING THIS' }, { from: 'akihiko', t: 'Delete that.' }] }
      ] },
      { id: 'eq-0506-ken', thread: 'ken', date: '5/6', events: ['eqx-tale'], msgs: [
        { from: 'ken', t: 'Mrs. Oka told us a story about a sun and a moon. She stopped in the middle.' },
        { from: 'ken', t: 'She said it was not that sort of night. Do you know the end?' }
      ], reply: [
        { t: "i know it. it's got a tiger in it. ask me in the daytime", link: 'ken-koromaru', notes: 2, then: [{ from: 'ken', t: 'In the daytime. Okay. That makes sense somehow.' }] },
        { t: "the children get away. that's the end that matters", link: 'ken-koromaru', notes: 2, then: [{ from: 'ken', t: 'Good. Koromaru was worried.' }] }
      ] },
      { id: 'eq-0507-jaehyun', thread: 'jaehyun', date: '5/7', slot: 'early', msgs: [
        { from: 'jaehyun', t: "Dad's call didn't come." },
        { from: 'jaehyun', t: 'I set the alarm for 7:16 anyway. Habit.' }
      ], reply: [
        { t: "i'll call you at 7:16. every day", link: 'jaehyun', notes: 3, then: [{ from: 'jaehyun', t: "You don't have to." }, { from: 'jaehyun', t: "...Don't be late." }] },
        { t: 'he never called on time anyway', link: 'jaehyun', notes: 2, then: [{ from: 'jaehyun', t: '7:15. Every day. He was very on time about not calling on time.' }] }
      ] },
      { id: 'eq-0508-home-r', thread: 'home-r', date: '5/8', slot: 'late', events: ['eqx-read'], msgs: [RD('home-r', 'Read · 2:12 AM')], reply: [
        { t: 'you read it. mom? you read it' },
        { t: "it's spring here. there's a dog. you'd say he sheds" },
        close
      ] },
      { id: 'eq-0509-home-s', thread: 'home-s', date: '5/9', slot: 'early', events: ['eqx-read'], msgs: [RD('home-s', '읽음 · 4:51 AM')], reply: [
        { t: "you read it at five. you're always up at five" },
        { t: 'is the light still on' },
        close
      ] },
      { id: 'eq-0509-hyein-choose', thread: 'hyein', date: '5/9', flag: 'eqx-choose-hyein', msgs: [
        { from: 'hyein', t: "you said you'd walk me to it" },
        { from: 'hyein', t: "nobody's ever said that. everybody says don't go. i keep thinking about it" }
      ], reply: [
        { t: 'i meant it', link: 'hyein', notes: 3, then: [{ from: 'hyein', t: 'i know. that is SO annoying' }] },
        { t: "i'd hate it. i'd still walk you", link: 'hyein', notes: 3, then: [{ from: 'hyein', t: 'ok stop i am in the konbini line' }] }
      ] },
      { id: 'eq-0509-hyein', thread: 'hyein', date: '5/9', noFlag: 'eqx-choose-hyein', events: ['eqx-read'], msgs: [
        { from: 'hyein', t: 'thank you for last night' },
        { from: 'hyein', t: "hanni says it was her hand. it was both. i'm not telling her that" }
      ], reply: [
        { t: "it'll always be both", link: 'hyein', notes: 3, then: [{ from: 'hyein', t: "ok don't make me cry over the rice cooker" }] },
        { t: "i'm telling her", link: 'hyein', notes: 2, then: [{ from: 'hyein', t: 'traitor. i love u' }] }
      ] },
      { id: 'eq-0510-home-h', thread: 'home-h', date: '5/10', slot: 'evening', events: ['eqx-read'], msgs: [RD('home-h', 'Read · 6:07 PM')], reply: [
        { t: 'you read it at dinner time. is there rice in the cooker' },
        { t: "i'm eating. i promise i'm eating" },
        close
      ] },
      { id: 'eq-0510-minji', thread: 'minji', date: '5/10', events: ['eqx-read'], msgs: [
        { from: 'minji', t: '11,402. it froze there' },
        { from: 'minji', t: 'the last comment has no picture. no name. the time on it is 00:00. nobody posts at 00:00' }
      ], reply: [
        { t: 'take it down', link: 'minji', notes: 2, then: [{ from: 'minji', t: "i can't. there's no bar. it's just stuck up there forever" }] },
        { t: "it's a pretty picture. that's all it is", link: 'minji', notes: 3, then: [{ from: 'minji', t: "it's the prettiest thing i ever made and they think a computer did it" }] }
      ] },
      { id: 'eq-0514-dorm', thread: 'dorm', date: '5/14', msgs: [
        { from: 'fuuka', t: 'Study group on Sunday. The lounge, ten o\'clock. Midterms start Monday.' },
        { from: 'fuuka', t: 'Junpei, that means you.' },
        { from: 'junpei', t: 'how did you know i was reading this' },
        { from: 'fuuka', t: 'I can hear you laughing at the dog through the ceiling.' }
      ], reply: [
        { t: "i'll bring snacks", link: 'fuuka-chenle', notes: 2, then: [{ from: 'junpei', t: 'NOW i\'m coming' }] },
        { t: '(Thumbs up.)', then: [{ from: 'yukari', t: 'sol sent a thumbs up. she means it' }] }
      ] },
      { id: 'eq-0520-junpei', thread: 'junpei', date: '5/20', slot: 'after', msgs: [
        { from: 'junpei', t: 'EXAMS ARE OVER' },
        { from: 'junpei', t: "i don't remember my own name. it's iori i think" }
      ], reply: [
        { t: 'it was iori last week', link: 'junpei', notes: 1, then: [{ from: 'junpei', t: 'ok good. iori. junpei iori. ladies man' }] },
        { t: 'ramen?', link: 'junpei', notes: 2, then: [{ from: 'junpei', t: 'RAMEN. hagakure. i will carry u there' }] }
      ] },
      { id: 'eq-0524-yukari', thread: 'yukari', date: '5/24', slot: 'after', msgs: [
        { from: 'yukari', t: 'did you see the board' },
        { from: 'yukari', t: "you're above me. i'm not mad. i'm a little mad" }
      ], reply: [
        { t: 'i had help. you helped', link: 'yukari', notes: 2, then: [{ from: 'yukari', t: "i know. i'm mad at me for helping" }] },
        { t: 'crepes on me', link: 'yukari', notes: 2, then: [{ from: 'yukari', t: '...strawberry. ok. i forgive you' }] }
      ] },
      { id: 'eq-0529-dorm', thread: 'dorm', date: '5/29', slot: 'evening', events: ['eqx-discharge'], msgs: [
        { from: 'mitsuru', t: 'Shinjiro is home.' },
        { from: 'junpei', t: 'SENPAI!!!!!!' },
        { from: 'shinjiro', t: "don't" },
        { from: 'akihiko', t: 'Welcome back.' },
        { from: 'shinjiro', t: 'i said don\'t' }
      ], reply: [
        { t: 'welcome home', then: [{ from: 'shinjiro', t: '...yeah' }, { from: 'ken', t: 'He smiled. I saw it. He\'s in the kitchen.' }] },
        { t: '(Send a bowl of rice.)', then: [{ from: 'shinjiro', t: 'funny' }] }
      ] },
      { id: 'eq-0529-haechan-smiled', thread: 'haechan', date: '5/29', slot: 'early', flag: 'eqx-hill1-smiled', msgs: [
        { from: 'haechan', t: 'you smiled at it' },
        { from: 'haechan', t: 'the thing with the lights. i saw your face. you did your camera smile' }
      ], reply: [
        { t: 'it asked so nicely', link: 'haechan', notes: 2, then: [{ from: 'haechan', t: "that's how they get you. nicely" }] },
        { t: "i didn't mean to", link: 'haechan', notes: 3, then: [{ from: 'haechan', t: 'i know. you never do. that\'s the part i hate' }] }
      ] },
      { id: 'eq-0529-haechan', thread: 'haechan', date: '5/29', slot: 'early', noFlag: 'eqx-hill1-smiled', events: ['eqx-first-hill'], msgs: [
        { from: 'haechan', t: "you didn't smile at it" },
        { from: 'haechan', t: "i've seen you smile for a camera a hundred times. that was the first time i saw you not" }
      ], reply: [
        { t: 'it felt good', link: 'haechan', notes: 3, then: [{ from: 'haechan', t: 'it looked good' }] },
        { t: 'stop watching my face', link: 'haechan', notes: 2, then: [{ from: 'haechan', t: 'no' }] }
      ] },
      { id: 'eq-0530-shinjiro', thread: 'shinjiro', date: '5/30', events: ['eqx-discharge'], msgs: [
        { from: 'shinjiro', t: 'who moved the pan' },
        { from: 'shinjiro', t: 'the good one. who moved it' }
      ], reply: [
        { t: 'aigis organized the kitchen', link: 'shinjiro', notes: 2, then: [{ from: 'shinjiro', t: 'by WHAT' }, { from: 'shinjiro', t: 'found it. by weight. unbelievable' }] }, // Dec 13 2026 (Kat's answers) (American spelling)
        { t: 'it missed you', link: 'shinjiro', notes: 2, then: [{ from: 'shinjiro', t: "it's a pan" }, { from: 'shinjiro', t: '...it was in the wrong drawer for two months. yeah' }] }
      ] },

      // ── June: one rice cake ──
      { id: 'eq-0604-cherry', thread: 'cherry', date: '6/4', events: ['eqx-violinist'], msgs: [
        { from: 'cherry', t: 'ok has everyone heard about the violin lady on the bridge' },
        { from: 'cherry', t: "jihoon says he's not scared. he's sleeping with the light on and the tv on and me on the phone" }
      ], reply: [
        { t: "it's a viola. someone told me it's a viola", link: 'cherry', notes: 1, then: [{ from: 'cherry', t: "omg that's worse. why is that worse" }] },
        { t: 'tell him i said goodnight', link: 'cherry', notes: 2, then: [{ from: 'cherry', t: 'he says "tell her im not scared." hes scared' }] }
      ] },
      { id: 'eq-0606-haechan', thread: 'haechan', date: '6/6', events: ['eqx-door-strangers'], msgs: [
        { from: 'haechan', t: 'you came back quiet' },
        { from: 'haechan', t: "you don't have to say. i know that gate too" }
      ], reply: [
        { t: 'the tide was out', link: 'haechan', notes: 3, then: [{ from: 'haechan', t: 'yeah. it always is, in there' }] },
        { t: 'tell me something stupid', link: 'haechan', notes: 2, then: [{ from: 'haechan', t: 'junpei tried to microwave a boiled egg' }, { from: 'haechan', t: 'there was a noise' }] }
      ] },
      { id: 'eq-0608-mitsuru', thread: 'mitsuru', date: '6/8', slot: 'evening', msgs: [
        { from: 'mitsuru', t: 'Fuuka tells me your light is on at three.' },
        { from: 'mitsuru', t: 'I am not asking you to sleep. I am asking whether there is something I should know.' }
      ], reply: [
        { t: "nothing new. i just can't", link: 'mitsuru', notes: 2, then: [{ from: 'mitsuru', t: 'Then I will leave the lounge lamp on. That is all I can think to do.' }] },
        { t: "you're up at three too", link: 'mitsuru', notes: 2, then: [{ from: 'mitsuru', t: '...Fuuka tells you things as well, I see.' }] }
      ] },
      { id: 'eq-0613-jungwon', thread: 'jungwon', date: '6/13', events: ['eqx-door-hoax'], msgs: [
        { from: 'jungwon', t: 'Are you alright?' },
        { from: 'jungwon', t: "You looked like you'd been home." }
      ], reply: [
        { t: 'i was. sort of', link: 'jungwon', notes: 3, then: [{ from: 'jungwon', t: 'Was I there?' }, { from: 'jungwon', t: "Don't answer that. I'm sorry." }] },
        { t: "i'm alright now", link: 'jungwon', notes: 2, then: [{ from: 'jungwon', t: "'Now' is doing a lot of work." }] }
      ] },
      { id: 'eq-0615-rota', thread: 'rota', date: '6/15', msgs: [
        { from: 'hanni', t: 'rain all week. new rule. nobody opens a WINDOW in the red either', img: 'tp-equinox-rain-strip' }, // Dec 13 2026 (wiring)
        { from: 'jihoon', t: 'what about a sunroof' },
        { from: 'hanni', t: 'jihoon u do not have a car' },
        { from: 'akihiko', t: "I'll take Friday." },
        { from: 'hanni', t: 'u took friday LAST week' }
      ], reply: [
        { t: "i'll take friday", then: [{ from: 'hanni', t: 'ok ur on friday. akihiko-senpai ur on SLEEP' }] },
        { t: '(Leave it on read.)', silent: true }
      ] },
      // Glitch 2: her first message home comes back, cut off.
      { id: 'eq-0618-home-r', thread: 'home-r', date: '6/18', slot: 'late', msgs: [
        { from: 'solar', t: "mom it's me. i'm", glitch: true, stamp: 'Returned · unread' }
      ] },
      { id: 'eq-0620-akihiko', thread: 'akihiko', date: '6/20', events: ['eqx-bridge'], msgs: [
        { from: 'akihiko', t: 'You were faster on the second length.' },
        { from: 'akihiko', t: "I'm not telling you that to coach you. I'm telling you because it's true." }
      ], reply: [
        { t: 'you were counting', link: 'akihiko', notes: 2, then: [{ from: 'akihiko', t: 'Seventeen seconds. Of course I was counting.' }] },
        { t: 'thank you for running it with me', link: 'akihiko', notes: 3, then: [{ from: 'akihiko', t: 'Any night. That one I will say.' }] }
      ] },
      { id: 'eq-0622-junpei', thread: 'junpei', date: '6/22', events: ['eqx-bridge'], msgs: [
        { from: 'junpei', t: 'ok so the violin lady is REAL' },
        { from: 'junpei', t: "not saying i'm scared. i moved my bed away from the window. for feng shui" }
      ], reply: [
        { t: "she didn't look at us", link: 'junpei', notes: 1, then: [{ from: 'junpei', t: "THAT'S WORSE. why does everyone keep saying the worse thing" }] },
        { t: 'good feng shui', link: 'junpei', notes: 1, then: [{ from: 'junpei', t: 'thank u. finally someone gets it' }] }
      ] },
      { id: 'eq-0627-yunjin', thread: 'yunjin', date: '6/27', events: ['eqx-stage'], msgs: [
        { from: 'yunjin', t: "they're here. all of them" },
        { from: 'yunjin', t: 'chaewon counted me twice. i let her' }
      ], reply: [
        { t: 'are you okay', link: 'yunjin', notes: 3, then: [{ from: 'yunjin', t: "no. yes. i don't know which. come to the harbor tomorrow" }] },
        { t: 'let her count you as many times as she wants', link: 'yunjin', notes: 3, then: [{ from: 'yunjin', t: "she's on eleven. it's fine. it's nice actually" }] }
      ] },
      { id: 'eq-0628-girls', thread: 'girls', date: '6/28', events: ['eqx-stage'], msgs: [
        { from: 'chaewon', t: 'chaewon created the group le sserafim + sol' },
        { from: 'chaewon', t: 'roll call. 1' },
        { from: 'sakura', t: '2' },
        { from: 'kazuha', t: '3' },
        { from: 'eunchae', t: '4!!!!' },
        { from: 'yunjin', t: '5' }
      ], reply: [
        { t: '6', then: [{ from: 'chaewon', t: 'six. good. everyone. good' }, { from: 'eunchae', t: 'she does this every night now. we love it' }] },
        { t: 'why am i in this', then: [{ from: 'sakura', t: 'because you were in all of ours' }] }
      ] },

      // ── July ──
      { id: 'eq-0701-mark', thread: 'mark', date: '7/1', events: ['eqx-piano'], msgs: [
        { from: 'mark', t: "hey. it's mark. haechan gave me your number" },
        { from: 'mark', t: 'he said i should ask first so. asking. is this ok' }
      ], reply: [
        { t: "it's ok mark", link: 'mark', notes: 2, then: [{ from: 'mark', t: 'ok. cool. great. ok' }] },
        { t: 'you knew the fifth note', link: 'mark', notes: 2, then: [{ from: 'mark', t: "no. YOU knew it. i've been playing four for a year" }] }
      ] },
      { id: 'eq-0701-haechan', thread: 'haechan', date: '7/1', slot: 'late', events: ['eqx-piano'], msgs: [
        { from: 'haechan', t: "mark's here" },
        { from: 'haechan', t: "he's asleep on my floor. he snores in a key. i'm not telling him" }
      ], reply: [
        { t: 'which key', link: 'haechan', notes: 2, then: [{ from: 'haechan', t: 'e flat. obviously' }] },
        { t: "you're happy he's here", link: 'haechan', notes: 2, then: [{ from: 'haechan', t: "don't tell him that either" }] }
      ] },
      { id: 'eq-0705-dorm', thread: 'dorm', date: '7/5', msgs: [
        { from: 'yukari', t: 'tanabata wednesday. naganaki. bring a pen that works' },
        { from: 'junpei', t: 'what are we wishing for' },
        { from: 'yukari', t: "you can't SAY it junpei that's the whole thing" }
      ], reply: [
        { t: "i'll bring pens", then: [{ from: 'hyein', t: 'i have pens. i always have pens' }] },
        { t: '(Leave it on read.)', silent: true }
      ] },
      { id: 'eq-0708-dorm', thread: 'dorm', date: '7/8', events: ['eqx-tanabata'], msgs: [
        { from: 'junpei', t: 'ok WHO wrote stay on the back of every single wish' },
        { from: 'yukari', t: 'nobody' },
        { from: 'junpei', t: 'ok but WHO' },
        { from: 'mitsuru', t: 'Nobody. I have photographs of every strip, front and back. Go to sleep, Junpei.' }
      ], reply: [
        { t: '(Say nothing.)', silent: true },
        { t: 'it was nobody here', then: [{ from: 'junpei', t: "that's what i'm WORRIED about" }] }
      ] },
      { id: 'eq-0708-danielle', thread: 'danielle', date: '7/8', events: ['eqx-tanabata'], msgs: [
        { from: 'danielle', t: "you're on my grid now. don't worry. it's only the steps" },
        { from: 'danielle', t: "everyone at home says it's AI. i'm letting them" }
      ], reply: [
        { t: 'take it down', link: 'danielle', notes: 1, then: [{ from: 'danielle', t: 'mm. no. it\'s a nice picture of you. you look like you live here' }] },
        { t: 'what else have you got', link: 'danielle', notes: 2, then: [{ from: 'danielle', t: 'lip gloss. 40% battery. and a very good memory' }] }
      ] },
      { id: 'eq-0711-fuuka', thread: 'fuuka', date: '7/11', msgs: [
        { from: 'fuuka', t: "Finals Monday. I'm making flashcards for everyone." },
        { from: 'fuuka', t: "Please don't tell Junpei his set is the big one." }
      ], reply: [
        { t: 'my lips are sealed', link: 'fuuka-chenle', notes: 2, then: [{ from: 'fuuka', t: 'Yours is the medium one. With a drawing of Koromaru.' }] },
        { t: 'fuuka, sleep', link: 'fuuka-chenle', notes: 2, then: [{ from: 'fuuka', t: "After this one. And this one. And Ken's." }] }
      ] },
      { id: 'eq-0714-chenle', thread: 'chenle', date: '7/14', events: ['eqx-thirteenth'], msgs: [
        { from: 'chenle', t: "hi it's chenle. i have your number. obviously" },
        { from: 'chenle', t: 'i called it 13 times' },
        { from: 'chenle', t: "sorry. that's not a joke. i don't know what it is" }
      ], reply: [
        { t: 'you can call it a 14th time. any time', link: 'fuuka-chenle', notes: 3, then: [{ from: 'chenle', t: "ok but i'm going to text. calling is ruined for me" }] },
        { t: "i'm glad you're here", link: 'fuuka-chenle', notes: 2, then: [{ from: 'chenle', t: 'me too. weirdly. fuuka says hi. she\'s next to me. she can hear me typing apparently' }] }
      ] },
      { id: 'eq-0715-jaemin', thread: 'jaemin', date: '7/15', events: ['eqx-thirteenth'], msgs: [
        { from: 'jaemin', t: 'thank you for the other night' },
        { from: 'jaemin', t: "he's asleep. first time. i'm sitting on the end of his bed like a dad. don't tell anyone" }
      ], reply: [
        { t: 'you are a dad', link: 'jaemin-sunoo', notes: 2, then: [{ from: 'jaemin', t: "i'm twenty. i'm a cool dad" }] },
        { t: 'go to sleep too, jaemin', link: 'jaemin-sunoo', notes: 2, then: [{ from: 'jaemin', t: "after. somebody's got to be the one who's up" }] }
      ] },
      { id: 'eq-0717-junpei', thread: 'junpei', date: '7/17', slot: 'after', msgs: [
        { from: 'junpei', t: 'RESULTS' },
        { from: 'junpei', t: 'i passed everything. EVERYTHING. fuuka i owe u my life. sol i owe u like a dollar' }
      ], reply: [
        { t: 'proud of you', link: 'junpei', notes: 2, then: [{ from: 'junpei', t: 'stop. ok keep going' }] },
        { t: 'i want the dollar', link: 'junpei', notes: 1, then: [{ from: 'junpei', t: "it's in the book. under 'debts (emotional)'" }] }
      ] },
      // Dec 19 2026 (trip audit): the beach (data/trips/beach.js, Thu 7/22) is planned the Saturday before, not sprung on the day.
      { id: 'eq-0717-dorm', thread: 'dorm', date: '7/17', slot: 'evening', msgs: [
        { from: 'junpei', t: 'BEACH. thursday. the real one down the coast, not port island' },
        { from: 'hanni', t: 'the noon train?? i have a new swimsuit and nowhere to put it' },
        { from: 'akihiko', t: "I'll run there." },
        { from: 'yukari', t: "it's two hours on the train, akihiko-senpai" },
        { from: 'akihiko', t: 'I know.' }
      ], reply: [
        { t: "i'm in", then: [{ from: 'junpei', t: 'SOL IS IN. thursday. bring a towel' }] },
        { t: '(Thumbs up.)', then: [{ from: 'hyein', t: "she means yes. i've learned the thumb" }] }
      ] },
      { id: 'eq-0719-jungwon', thread: 'jungwon', date: '7/19', events: ['eqx-two-lives'], msgs: [
        { from: 'jungwon', t: 'Jay asked which school I go to. I said both.' },
        { from: 'jungwon', t: "He said 'same'. Niki laughed for a full minute. Sunghoon didn't, then did." }
      ], reply: [
        { t: 'all three of them, both of you', link: 'jungwon', notes: 2, then: [{ from: 'jungwon', t: 'The guesthouse is very loud now.' }, { from: 'jungwon', t: "I don't mind." }] },
        { t: 'which of you is texting me', link: 'jungwon', notes: 3, then: [{ from: 'jungwon', t: 'Both. Always both.' }] }
      ] },
      { id: 'eq-0720-home-r', thread: 'home-r', date: '7/20', slot: 'late', msgs: [RD('home-r', 'Read · 4:04 PM')], reply: [
        { t: "jaehyun's here. he's okay. he's taller somehow" },
        { t: "i'm graduating in march. here. you'd come if you could" },
        close
      ] },
      { id: 'eq-0721-home-s', thread: 'home-s', date: '7/21', slot: 'late', msgs: [RD('home-s', '읽음 · 6:30 AM')], reply: [
        { t: "there's sea here. it doesn't smell like ours" },
        { t: "haechan says appa would like the fish market. he wouldn't. he'd complain the whole time and like it" },
        close
      ] },
      { id: 'eq-0721-dorm', thread: 'dorm', date: '7/21', slot: 'after', msgs: [
        { from: 'junpei', t: 'SUMMER BREAK' },
        { from: 'junpei', t: 'ur all invited to do absolutely nothing with me' },
        { from: 'aigis', t: 'I accept. I will do nothing efficiently.' }
      ], reply: [
        { t: "i'm in", then: [{ from: 'junpei', t: 'roof. 2pm. bring nothing' }] },
        { t: '(Leave it on read.)', silent: true }
      ] },
      { id: 'eq-0722-home-h', thread: 'home-h', date: '7/22', slot: 'late', msgs: [RD('home-h', 'Read · 10:41 PM')], reply: [
        { t: 'jungwon says hi. he says it very formally. you would like that' },
        { t: "it's summer. i'm wearing sunscreen. you can stop" },
        close
      ] },
      { id: 'eq-0724-jihoon', thread: 'jihoon', date: '7/24', events: ['eqx-hate-club'], msgs: [
        { from: 'jihoon', t: 'the hate club is here. all four' },
        { from: 'jihoon', t: "they made a sign. i'm fine. this is fine" }
      ], reply: [
        { t: 'what does the sign say', link: 'jihoon', notes: 2, then: [{ from: 'jihoon', t: 'it says bestay central (personaverse chapter). all lowercase' }, { from: 'jihoon', t: "it's laminated" }] }, // Dec 16 2026 (Kat): play notes (their sign is the chat name)
        { t: "you're happy", link: 'jihoon', notes: 3, then: [{ from: 'jihoon', t: '...shut up' }] }
      ] },
      { id: 'eq-0728-ken', thread: 'ken', date: '7/28', events: ['eqx-last-grain'], msgs: [
        { from: 'ken', t: "I don't want rice cakes anymore." },
        { from: 'ken', t: 'Is that okay.' }
      ], reply: [
        { t: "that's okay. you don't have to eat anything you don't want", link: 'ken-koromaru', notes: 3, then: [{ from: 'ken', t: 'Okay.' }, { from: 'ken', t: 'Koromaru is asleep on my feet. He knows.' }] },
        { t: 'come find me. we can get something crunchy', link: 'ken-koromaru', notes: 3, then: [{ from: 'ken', t: "Something crunchy. Yes. I'm coming down." }] }
      ] },
      { id: 'eq-0728-dorm', thread: 'dorm', date: '7/28', slot: 'evening', events: ['eqx-last-grain'], msgs: [
        { from: 'mitsuru', t: 'Nobody goes anywhere alone this week. That includes the konbini, Junpei.' },
        { from: 'junpei', t: 'yeah' },
        { from: 'junpei', t: 'he lent me 300 yen once and said keep it' }
      ], reply: [
        { t: "i'll go with you", then: [{ from: 'junpei', t: 'ok. thanks sol' }] },
        { t: '(Say nothing.)', silent: true }
      ] },

      // ── August: the long table ──
      { id: 'eq-0803-haechan', thread: 'haechan', date: '8/3', slot: 'after', msgs: [
        { from: 'haechan', t: "it's 34 degrees" },
        { from: 'haechan', t: "i'm sitting in front of the dorm fridge. come sit in front of the fridge" }
      ], reply: [
        { t: 'coming', link: 'haechan', notes: 2, then: [{ from: 'haechan', t: 'bring ice. i ate the ice' }] },
        { t: "shinjiro's going to kill you", link: 'haechan', notes: 1, then: [{ from: 'haechan', t: "he already tried. i'm too sweaty to hold" }] }
      ] },
      { id: 'eq-0805-jaehyun', thread: 'jaehyun', date: '8/5', msgs: [
        { from: 'jaehyun', t: "Dad would hate this town. Everything's on time and nobody's watching him." },
        { from: 'jaehyun', t: 'I think I like it.' }
      ], reply: [
        { t: 'me too', link: 'jaehyun', notes: 2, then: [{ from: 'jaehyun', t: "Don't tell him I said that." }] },
        { t: "he'd find something to fix", link: 'jaehyun', notes: 2, then: [{ from: 'jaehyun', t: 'The vending machines. He would write to the vending machines.' }] }
      ] },
      // Dec 19 2026 (trip audit): lake camp (data/trips/camp.js, 8/18-8/19) is booked a week ahead; Hanni's rota covers the tents.
      { id: 'eq-0810-rota', thread: 'rota', date: '8/10', msgs: [
        { from: 'mitsuru', t: 'I have booked pitches at a lake in the mountains for the 18th. One night. The first bus is at seven.' },
        { from: 'hanni', t: 'CAMP. ok tent rota. two to a tent. nobody sleeps alone. not a joke' },
        { from: 'junpei', t: 'not with akihiko-senpai. he does push-ups at 5am' },
        { from: 'akihiko', t: 'Six.' }
      ], reply: [
        { t: 'put me down', then: [{ from: 'hanni', t: "ur down. ur in my tent. hyein's in my tent. it's a big tent" }] },
        { t: '(Leave it on read.)', silent: true }
      ] },
      // Dec 19 2026 (trip audit): the stalls on the last day of Obon (data/trips/lanterns.js, 8/16 afternoon); home before dark.
      { id: 'eq-0813-dorm', thread: 'dorm', date: '8/13', slot: 'after', msgs: [
        { from: 'ken', t: 'There are stalls along the river on Monday afternoon, for the last day of Obon. Is anyone going?' },
        { from: 'junpei', t: 'takoyaki. say no more' },
        { from: 'yukari', t: "afternoon only. we're home before dark. all of us" }
      ], reply: [
        { t: "i'll come", then: [{ from: 'ken', t: "Good. I'll make a list of the stalls." }] },
        { t: '(Leave it on read.)', silent: true }
      ] },
      { id: 'eq-0813-yunjin', thread: 'yunjin', date: '8/13', events: ['eqx-incheon'], msgs: [
        { from: 'yunjin', t: 'there was no house. i looked' },
        { from: 'yunjin', t: "there's a car park where the gate should be. i stood in it like an idiot" }
      ], reply: [
        { t: 'i stood there too', link: 'yunjin', notes: 3, then: [{ from: 'yunjin', t: 'i know. i saw you. i pretended i didnt' }] },
        { t: "it's not ours. ours is still there", link: 'yunjin', notes: 3, then: [{ from: 'yunjin', t: '...yeah. ours is still there' }] }
      ] },
      { id: 'eq-0815-minji', thread: 'minji', date: '8/15', events: ['eqx-festival'], msgs: [
        { from: 'minji', t: "i filmed the fireworks. you're in like every frame" },
        { from: 'minji', t: 'by accident. mostly' }
      ], reply: [
        { t: 'send me one', link: 'minji', notes: 2, then: [{ from: 'minji', t: "no. you'll look at yourself. look at the fireworks" }] },
        { t: "you're allowed to point it at me", link: 'minji', notes: 3, then: [{ from: 'minji', t: "i know. that's new" }] }
      ] },
      // Dec 19 2026 (trip audit): the river fireworks (data/trips/lanterns.js `fireworks`, Sun 8/22). Rio & Saori's rank 5 (after 7/29) has
      // them cancelled in the paper; this brings them back, smaller and upriver, so the two agree whichever Solar saw first.
      { id: 'eq-0819-dorm', thread: 'dorm', date: '8/19', slot: 'evening', msgs: [
        { from: 'yukari', t: "the river fireworks are back on. sunday. they moved them upriver" },
        { from: 'junpei', t: 'i thought they got cancelled' },
        { from: 'yukari', t: 'they did. then the shopping street complained for three weeks. there are posters on every pole' },
        { from: 'fuuka', t: "Paper boats at dusk, fireworks at nine. I'll find us a spot." }
      ], reply: [
        { t: 'save me a spot', then: [{ from: 'fuuka', t: 'One spot, saved.' }] },
        { t: '(Leave it on read.)', silent: true }
      ] },
      { id: 'eq-0820-rota', thread: 'rota', date: '8/20', msgs: [
        { from: 'hanni', t: 'rota for the rest of summer is up' },
        { from: 'hanni', t: 'akihiko-senpai u CANNOT take every night' },
        { from: 'akihiko', t: 'I can.' },
        { from: 'jungwon', t: 'He physically can. I think that is the problem.' }
      ], reply: [
        { t: "i'll split his nights with him", then: [{ from: 'hanni', t: 'deal. ur both on half. go to sleep both of u' }] },
        { t: '(Leave it on read.)', silent: true }
      ] },
      { id: 'eq-0823-mrsoka', thread: 'mrsoka', date: '8/23', slot: 'after', msgs: [
        { from: 'mrsoka', t: "Child, I've aired the eight rooms today. Something tells me we'll have guests." },
        { from: 'mrsoka', t: 'I have made up all the beds. Isn\'t that silly of me.' }
      ], reply: [
        { t: 'guests?', link: 'mrsoka', notes: 1, then: [{ from: 'mrsoka', t: 'A house knows. Mine always has.' }] },
        { t: '(Leave it.)', silent: true }
      ] },
      { id: 'eq-0826-lees', thread: 'lees', date: '8/26', slot: 'evening', events: ['eqx-table-op'], msgs: [
        { from: 'jaehyun', t: 'jaehyun added jaesang, solji and you to the group' },
        { from: 'jaehyun', t: 'Mom asked for a group. This is the group.' },
        { from: 'solji-runners', t: 'hi sweetheart!! is this how' },
        { from: 'solji-runners', t: 'can everyone see this' },
        { from: 'jaesang-runners', t: 'Yes.' }
      ], reply: [
        { t: 'hi mom. hi dad', link: 'parents-runners', notes: 2, then: [{ from: 'solji-runners', t: '♡♡♡' }, { from: 'jaehyun', t: 'She found the hearts.' }] },
        { t: '(Send a photo of the fountain.)', link: 'parents-runners', notes: 1, then: [{ from: 'jaesang-runners', t: 'We were there an hour ago. Your mother threw a coin in.' }] }
      ] },
      // Dec 29 2026 (Kat): why text home if they're here
      { id: 'eq-0826-home-r', thread: 'home-r', date: '8/26', slot: 'late', events: ['eqx-table-op'], msgs: [RD('home-r', 'Read · 7:00 AM')], reply: [
        { t: "mom. you're asleep down by the river and this still came back read. 7:00 am", then: [{ from: 'solar', t: "the phone they gave you here is a different number. this one's still the one at home. so somebody's up in new york" }, { from: 'solar', t: "if that's you, on some other morning: i'm okay. i'm going to keep telling you" }] },
        { t: "i know you're here. this isn't for the you here", then: [{ from: 'solar', t: "there's still a you at home reading these. she gets the news" }, { from: 'solar', t: 'dad asked what i like for breakfast. he was right' }] },
        close
      ] },
      { id: 'eq-0827-leehouse', thread: 'leehouse', date: '8/27', slot: 'evening', events: ['eqx-table-op'], msgs: [
        { from: 'haechan', t: 'haechan added appa, eomma and you to the group' },
        { from: 'miyeon-strangers', t: 'Sol-ah. Did you eat.' },
        { from: 'taesang-strangers', t: '.' },
        { from: 'haechan', t: 'appa sent a period. for him that\'s a paragraph' }
      ], reply: [
        { t: 'i ate, eomma', link: 'parents-strangers', notes: 2, then: [{ from: 'miyeon-strangers', t: 'What.' }, { from: 'haechan', t: 'she means what did you eat. tell her it was rice or she\'ll come over' }] },
        { t: '.', link: 'parents-strangers', notes: 2, then: [{ from: 'taesang-strangers', t: '.' }, { from: 'haechan', t: 'oh no there are two of them' }] }
      ] },
      // Dec 29 2026 (Kat): why text home if they're here
      { id: 'eq-0827-home-s', thread: 'home-s', date: '8/27', slot: 'late', events: ['eqx-table-op'], msgs: [RD('home-s', '읽음 · 8:15 PM')], reply: [
        { t: "엄마. you asked if i ate. tonight. from the phone they gave you here. and this one still says 읽음", then: [{ from: 'solar', t: "8:15 at night, whatever night it is at home. somebody's still up reading. i'm not going quiet on her" }] },
        { t: "i know you're across the river. the you here can see i ate. the one at home can't. so she gets told", then: [{ from: 'solar', t: 'appa asked if the light was on. i said yes. i lied' }] },
        close
      ] },
      { id: 'eq-0828-kims', thread: 'kims', date: '8/28', slot: 'evening', events: ['eqx-table-op'], msgs: [
        { from: 'kim-dad', t: 'dad created the group KIM FAMILY (+ nana)' }, // Dec 29 2026 (Kat): bring nana (this whole entry)
        { from: 'kim-dad', t: 'He is asleep at your door again. I have taken eleven pictures. This is the best one.', img: 'tp-equinox-nana-door' },
        { from: 'kim-mom', t: 'Is this the group. Your father made it.' },
        { from: 'kim-dad', t: 'I made it. I named it after everyone.' },
        { from: 'kim-mom', t: 'He made it. What is ohagi. The landlady keeps giving me ohagi.' },
        { from: 'kim-mom', t: 'Your father took one up the hill for the dog. The dog looked at it and left the room. That dog eats socks.' },
        { from: 'kim-mom', t: 'He will not come down to the house. He sits down in the road at the corner. Your father carried him three steps and had to lie down.' },
        { from: 'kim-dad', t: 'Twenty-seven kilos. I am fine. He stays with you. He has decided.' }
      ], reply: [
        { t: "it's rice and red bean. you'll like it", link: 'parents-hoax', notes: 2, then: [{ from: 'kim-mom', t: "I don't like it. I've had four." }] },
        { t: 'why does the name say + nana', link: 'parents-hoax', notes: 1, then: [{ from: 'kim-dad', t: 'Because he is here. It is a celebration.' }, { from: 'kim-mom', t: 'He ate. Before you ask. Twice.' }] }
      ] },
      // Dec 29 2026 (Kat): why text home if they're here
      { id: 'eq-0828-home-h', thread: 'home-h', date: '8/28', slot: 'late', events: ['eqx-table-op'], msgs: [RD('home-h', 'Read · 7:45 AM')], reply: [
        { t: "mom. you're here, and you already don't believe a word i say. so the true version goes to this number", then: [{ from: 'solar', t: "it still comes back read. 7:45 am. somebody's at the house. i'd rather she heard it from me" }] },
        { t: "you'd say why text the house, i'm right down the road. because the house still reads it. that's why", then: [{ from: 'solar', t: "dad made a group chat. he named it after the dog. the dog's here, mom. he was at my door" }] }, // Dec 29 2026 (Kat): bring nana
        close
      ] },
      // Dec 29 2026 (Kat): bring nana (two dogs in the dorm chat)
      { id: 'eq-0830-dorm', thread: 'dorm', date: '8/30', slot: 'evening', events: ['eqx-table-op'], msgs: [
        { from: 'junpei', t: 'SEASON TWO UPDATE. there are TWO dogs now. i said same dog. i was WRONG. bigger budget', img: 'tp-equinox-two-dogs' },
        { from: 'yukari', t: 'the new one is asleep on my shoes. i need my shoes' },
        { from: 'ken', t: 'Koromaru showed him the whole building. It took an hour. Nana walks slowly.' },
        { from: 'mitsuru', t: 'He may stay. I have added him to the walking rota. I have added all of you to the walking rota.' }
      ], reply: [
        { t: 'koromaru is being so polite about it', then: [{ from: 'ken', t: 'He is being a host. He takes it seriously.' }] },
        { t: 'yukari just lift him', then: [{ from: 'yukari', t: 'i tried. he sighed at me' }, { from: 'junpei', t: 'he sighed at me too. i felt judged. 10/10 dog' }] }
      ] },
      { id: 'eq-0829-jaehyun', thread: 'jaehyun', date: '8/29', events: ['eqx-three-dads'], msgs: [
        { from: 'jaehyun', t: 'Dad asked me what my major is.' },
        { from: 'jaehyun', t: 'He knew. He asked anyway. I think that was him trying.' }
      ], reply: [
        { t: 'it was. take it', link: 'jaehyun', notes: 3, then: [{ from: 'jaehyun', t: "I'm taking it. I don't know where to put it." }] },
        { t: 'what did you tell him', link: 'jaehyun', notes: 2, then: [{ from: 'jaehyun', t: 'The truth. He nodded. Twice.' }] }
      ] },

      // ── September ──
      { id: 'eq-0901-lees', thread: 'lees', date: '9/1', events: ['eqx-three-dads'], msgs: [
        { from: 'solji-runners', t: 'your father bought a bicycle' },
        { from: 'jaesang-runners', t: 'It was practical.' },
        { from: 'jaehyun', t: 'He bought the most expensive bicycle in Iwatodai.' },
        { from: 'jaesang-runners', t: 'It was practical and well made.' }
      ], reply: [
        { t: 'what color', link: 'parents-runners', notes: 1, then: [{ from: 'solji-runners', t: 'navy. he said "a sensible navy"' }] }, // Dec 13 2026 (Kat's answers) (American spelling)
        { t: 'dad, can i ride it', link: 'parents-runners', notes: 2, then: [{ from: 'jaesang-runners', t: 'Wear a helmet.' }, { from: 'jaesang-runners', t: 'Yes.' }] }
      ] },
      { id: 'eq-0904-kims', thread: 'kims', date: '9/4', events: ['eqx-table-op'], msgs: [
        { from: 'kim-mom', t: 'Your teacher stopped me at the gate to ask who I was.' },
        { from: 'kim-mom', t: 'I told him. He looked frightened. Good.' }
      ], reply: [
        { t: 'mom you cannot frighten my teachers', link: 'parents-hoax', notes: 2, then: [{ from: 'kim-mom', t: 'I can. I did.' }] },
        { t: 'thank you', link: 'parents-hoax', notes: 3, then: [{ from: 'kim-mom', t: 'Eat lunch.' }] }
      ] },
      // Dec 29 2026 (Kat): bring nana (the corner; Koromaru stops there too)
      { id: 'eq-0907-kims', thread: 'kims', date: '9/7', slot: 'evening', events: ['eqx-table-op'], msgs: [
        { from: 'kim-mom', t: 'Your dog sat down in the road again. At the corner by the old steps. I stood there holding the lead for ten minutes.', img: 'tp-equinox-nana-road' },
        { from: 'kim-dad', t: 'I took the picture. Both of them looked very dignified.' },
        { from: 'kim-mom', t: 'Then he barked at the gate. He has never barked at a gate. He barks at the squeegee.' }
      ], reply: [
        { t: 'koromaru stops at that corner too', link: 'parents-hoax', notes: 2, then: [{ from: 'kim-dad', t: 'Then they have discussed it.' }] },
        { t: "it's fine. he can stay with me", link: 'parents-hoax', notes: 2, then: [{ from: 'kim-mom', t: 'He already does. He has taken your door. Not the bed.' }] }
      ] },
      // Dec 29 2026 (Kat): bring nana (Jihoon's plush meets the real one; he wins it in rank 2 and it has its name by rank 3)
      { id: 'eq-0912-jihoon', thread: 'jihoon', date: '9/12', rank: { jihoon: 3 }, events: ['eqx-table-op'], msgs: [
        { from: 'jihoon', t: 'introduced nana to nana two', img: 'tp-equinox-nana-two' },
        { from: 'jihoon', t: 'he sniffed him once and put his whole head on him. my son is a pillow now' },
        { from: 'jihoon', t: 'best day of my life. tell no one' }
      ], reply: [
        { t: 'which one is your son', link: 'jihoon', notes: 3, then: [{ from: 'jihoon', t: 'BOTH. dont make me pick in front of them' }] },
        { t: 'are you crying', link: 'jihoon', notes: 2, then: [{ from: 'jihoon', t: 'no' }, { from: 'jihoon', t: 'its allergies. to joy' }] }
      ] },
      { id: 'eq-0905-leehouse', thread: 'leehouse', date: '9/5', events: ['eqx-table-op'], msgs: [
        { from: 'miyeon-strangers', t: "The kimchi here is sweet. I am making our own." },
        { from: 'miyeon-strangers', t: 'Tell your friends not to touch the jar on the porch.' },
        { from: 'haechan', t: "eomma it's a boarding house. everyone touches everything" },
        { from: 'miyeon-strangers', t: 'Not the jar.' }
      ], reply: [
        { t: "i'll guard the jar", link: 'parents-strangers', notes: 2, then: [{ from: 'taesang-strangers', t: 'Good.' }, { from: 'haechan', t: 'appa used a WORD' }] },
        { t: 'save me some', link: 'parents-strangers', notes: 2, then: [{ from: 'miyeon-strangers', t: 'It is all yours. That is why nobody touches it.' }] }
      ] },
      { id: 'eq-0908-shinjiro', thread: 'shinjiro', date: '9/8', events: ['eqx-table-op'], msgs: [
        { from: 'shinjiro', t: 'your Incheon mom came into the dorm kitchen and looked at my rice for a full minute' },
        { from: 'shinjiro', t: 'then she fixed it. then she nodded at me. i think i passed something' }
      ], reply: [
        { t: 'you passed everything', link: 'shinjiro', notes: 2, then: [{ from: 'shinjiro', t: "she took the lid off my pot without asking. nobody does that. i let her" }] },
        { t: "she doesn't nod at anyone", link: 'shinjiro', notes: 3, then: [{ from: 'shinjiro', t: '...yeah. i got that' }] }
      ] },
      { id: 'eq-0915-junpei', thread: 'junpei', date: '9/15', events: ['eqx-moon-ask'], msgs: [
        { from: 'junpei', t: 'moon viewing on the 23rd!!! mitsuru-senpai got the whole park' },
        { from: 'junpei', t: "i'm bringing dango. 40 dango. don't ask where i got 40 dango" }
      ], reply: [
        { t: 'where did you get 40 dango', link: 'junpei', notes: 1, then: [{ from: 'junpei', t: 'I SAID DONT ASK' }] },
        { t: 'save me the green ones', link: 'junpei', notes: 2, then: [{ from: 'junpei', t: 'noted in the book' }] }
      ] },
      { id: 'eq-0921-kims', thread: 'kims', date: '9/21', events: ['eqx-table-op'], msgs: [
        { from: 'kim-mom', t: 'Mrs. Oka is teaching us to fold songpyeon tomorrow. All three of us.' },
        { from: 'kim-mom', t: 'Your other mothers are very good at it. I am also very good at it.' },
        { from: 'kim-dad', t: 'She has been practicing on dumplings since Sunday.' } // Dec 13 2026 (Kat's answers) (American spelling)
      ], reply: [
        { t: "you'll be the best one", link: 'parents-hoax', notes: 2, then: [{ from: 'kim-mom', t: 'Obviously.' }] },
        { t: 'dad stop telling on her', link: 'parents-hoax', notes: 1, then: [{ from: 'kim-dad', t: 'Someone has to.' }] }
      ] },
      { id: 'eq-0922-lees', thread: 'lees', date: '9/22', slot: 'evening', events: ['eqx-songpyeon'], msgs: [
        { from: 'solji-runners', t: 'we made 300 half moons' },
        { from: 'solji-runners', t: 'your father ate 30' },
        { from: 'jaesang-runners', t: 'Twenty-six.' }
      ], reply: [
        { t: 'save me one of yours, mom', link: 'parents-runners', notes: 2, then: [{ from: 'solji-runners', t: 'already in the fridge with your name on it ♡' }] },
        { t: 'dad', link: 'parents-runners', notes: 1, then: [{ from: 'jaesang-runners', t: 'Twenty-nine.' }] }
      ] },
      // After the equinox: the mothers are gone (9/23 → 11/23). No mother writes in this stretch except the glitch below.
      // Dec 29 2026 (Kat): why text home if they're here
      { id: 'eq-0925-home-r', thread: 'home-r', date: '9/25', slot: 'late', events: ['eqx-shoes'], msgs: [RD('home-r', 'Read · 12:00 AM')], reply: [
        { t: "mom. the you here is gone. the number they gave you doesn't answer. this one still says read", then: [{ from: 'solar', t: 'are you there. is it the same you' }] },
        { t: 'mom' },
        close
      ] },
      { id: 'eq-0926-jaehyun', thread: 'jaehyun', date: '9/26', events: ['eqx-house-without'], msgs: [
        { from: 'jaehyun', t: "Dad's sitting in the hall in his coat." },
        { from: 'jaehyun', t: "He's been there since six. He says he's going out. He doesn't say where." }
      ], reply: [
        { t: "i'm coming over", link: 'jaehyun', notes: 3, then: [{ from: 'jaehyun', t: 'Bring a coat. He won\'t take mine.' }] },
        { t: 'sit with him', link: 'jaehyun', notes: 3, then: [{ from: 'jaehyun', t: "I am. On the floor. He hasn't noticed. Or he has." }] }
      ] },
      // Dec 29 2026 (Kat): why text home if they're here
      { id: 'eq-0926-home-s', thread: 'home-s', date: '9/26', slot: 'late', events: ['eqx-shoes'], msgs: [RD('home-s', '읽음 · 12:00 AM')], reply: [
        { t: '엄마. your shoes were facing home', then: [{ from: 'solar', t: "your number here doesn't answer. this one still says 읽음. so this is where i'm looking" }] },
        { t: '엄마' },
        close
      ] },
      // Dec 29 2026 (Kat): why text home if they're here
      { id: 'eq-0927-home-h', thread: 'home-h', date: '9/27', slot: 'late', events: ['eqx-shoes'], msgs: [RD('home-h', 'Read · 12:00 AM')], reply: [
        { t: "mom. the you here isn't picking up. so i'm asking the you there. come home. either one. any one" },
        { t: "dad's still saying good morning to your chair here. somebody at the house should know that" },
        close
      ] },
      { id: 'eq-0928-haechan', thread: 'haechan', date: '9/28', events: ['eqx-shoes'], msgs: [
        { from: 'haechan', t: 'appa ate. two spoons' },
        { from: 'haechan', t: "i'm counting it" }
      ], reply: [
        { t: 'count it twice', link: 'haechan', notes: 3, then: [{ from: 'haechan', t: 'four spoons. look at him go' }] },
        { t: 'did you eat', link: 'haechan', notes: 3, then: [{ from: 'haechan', t: '...counting that as a no from me' }, { from: 'haechan', t: "i'll eat. you sound like her" }] }
      ] },
      { id: 'eq-1001-leehouse', thread: 'leehouse', date: '10/1', slot: 'evening', events: ['eqx-shoes'], msgs: [
        { from: 'taesang-strangers', t: '밥.' },
        { from: 'haechan', t: 'he means did you eat. he means you, sol' }
      ], reply: [
        { t: 'i ate, appa. did you', link: 'parents-strangers', notes: 3, then: [{ from: 'taesang-strangers', t: '.' }, { from: 'haechan', t: "he did. i watched him. that's a yes" }] },
        { t: "i'm coming over. we'll eat together", link: 'parents-strangers', notes: 3, then: [{ from: 'taesang-strangers', t: 'Good.' }] }
      ] },
      { id: 'eq-1003-kims', thread: 'kims', date: '10/3', events: ['eqx-timetables'], msgs: [
        { from: 'kim-dad', t: 'Jungwon is teaching me the train lines. I have learned four stations.', img: 'tp-equinox-monorail' }, // Dec 13 2026 (wiring)
        { from: 'kim-dad', t: "I wait at the shrine on Wednesdays and Saturdays still. She'd be annoyed if nobody waited." }
      ], reply: [
        { t: "i'll wait with you saturday", link: 'parents-hoax', notes: 3, then: [{ from: 'kim-dad', t: 'Bring the umbrella. She always forgets one.' }] },
        { t: "she'd be so annoyed. she'd love it", link: 'parents-hoax', notes: 3, then: [{ from: 'kim-dad', t: 'Yes. Both.' }] }
      ] },
      // Dec 29 2026 (Kat): bring nana (the dogs wait with him)
      { id: 'eq-1016-kims', thread: 'kims', date: '10/16', events: ['eqx-timetables'], msgs: [
        { from: 'kim-dad', t: 'Nana comes up to the shrine with me in the afternoons now. He is better at waiting than I am.' },
        { from: 'kim-dad', t: 'Koromaru came too today. One on each side. I have never been so well guarded.', img: 'tp-equinox-shrine-wait' }
      ], reply: [
        { t: "she'd be annoyed the dog waits better than you", link: 'parents-hoax', notes: 3, then: [{ from: 'kim-dad', t: 'She will say so. Loudly. I am looking forward to it.' }] },
        { t: 'scratch their ears for me. all four', link: 'parents-hoax', notes: 2, then: [{ from: 'kim-dad', t: 'Done. Koromaru accepted it formally.' }] }
      ] },
      // Glitch 3: Solji's number asks her to supper. Solji is gone.
      // Dec 19 2026 (trip audit): the sports festival (data/trips/sports.js, Mon 10/11) is still on; Hyein's banner is the trip's red sun.
      { id: 'eq-1005-dorm', thread: 'dorm', date: '10/5', slot: 'evening', msgs: [
        { from: 'yukari', t: "sports festival's still on. monday. the school says it's good for morale" },
        { from: 'junpei', t: 'whose morale' },
        { from: 'hyein', t: "i'm painting 3-F's banner. it's a sun. that's all i'm saying" },
        { from: 'hanni', t: 'put a bird on it' }
      ], reply: [
        { t: "i'll run the relay", then: [{ from: 'yukari', t: 'good. aigis wants to anchor. somebody tell her she can\'t lap them' }] },
        { t: '(Leave it on read.)', silent: true }
      ] },
      { id: 'eq-1008-lees', thread: 'lees', date: '10/8', slot: 'evening', events: ['eqx-shoes'], msgs: [
        { from: 'solji-runners', t: "come for supper, sweetheart. i'm making the soup. there's plenty", glitch: true },
        { from: 'jaehyun', t: "Mom's phone is in my desk drawer." },
        { from: 'jaehyun', t: 'I put it there on the 24th.' }
      ] },
      { id: 'eq-1012-dorm', thread: 'dorm', date: '10/12', msgs: [
        { from: 'yukari', t: 'midterms monday. the lounge, 8, if anyone wants to study' },
        { from: 'yukari', t: 'nobody has to talk' },
        { from: 'fuuka', t: "I'll bring the flashcards. I made Junpei's smaller this time." }
      ], reply: [
        { t: "i'll be there", then: [{ from: 'yukari', t: 'ok. good. bring a blanket. the lounge is cold now' }] },
        { t: '(Leave it on read.)', silent: true }
      ] },
      { id: 'eq-1019-shinjiro', thread: 'shinjiro', date: '10/19', slot: 'evening', msgs: [
        { from: 'shinjiro', t: "eat something. it's in the fridge with your name on it" },
        { from: 'shinjiro', t: "the second one's for aki. don't let him take yours" }
      ], reply: [
        { t: 'thank you, shinji', link: 'shinjiro', notes: 3, then: [{ from: 'shinjiro', t: "it's just food" }, { from: 'shinjiro', t: 'eat it hot. i mean it' }] },
        { t: 'did YOU eat', link: 'shinjiro', notes: 3, then: [{ from: 'shinjiro', t: "i'm the one who asks that" }] }
      ] },
      { id: 'eq-1025-ken', thread: 'ken', date: '10/25', flag: 'dead.shinjiro', msgs: [
        { from: 'ken', t: 'His apron is still on the hook.' },
        { from: 'ken', t: "I didn't move it. Akihiko-san didn't either." }
      ], reply: [
        { t: "we'll leave it there", link: 'ken-koromaru', notes: 3, then: [{ from: 'ken', t: 'Okay.' }, { from: 'ken', t: 'Koromaru keeps sitting under it.' }] },
        { t: "i'm coming down", link: 'ken-koromaru', notes: 3, then: [{ from: 'ken', t: "I'm in the kitchen. I don't know why." }] }
      ] },
      { id: 'eq-1025-shinjiro', thread: 'shinjiro', date: '10/25', noFlag: 'dead.shinjiro', events: ['eqx-1023'], msgs: [
        { from: 'shinjiro', t: "you're staring at me at breakfast" },
        { from: 'shinjiro', t: "i'm fine. eat" }
      ], reply: [
        { t: "i'll stop staring when you stop limping", link: 'shinjiro', notes: 3, then: [{ from: 'shinjiro', t: 'then stare. whatever' }] },
        { t: "you're here", link: 'shinjiro', notes: 3, then: [{ from: 'shinjiro', t: '...yeah. i\'m here' }] }
      ] },
      { id: 'eq-1024-jaehyun', thread: 'jaehyun', date: '10/24', slot: 'evening', events: ['eqx-1023'], msgs: [
        { from: 'jaehyun', t: "Dad's asleep. First time since September." },
        { from: 'jaehyun', t: "I'm sitting outside his door." }
      ], reply: [
        { t: "i'll sit with you", link: 'jaehyun', notes: 3, then: [{ from: 'jaehyun', t: 'Bring the blanket from the lounge.' }] },
        { t: "you can sleep too. i'll take the door", link: 'jaehyun', notes: 3, then: [{ from: 'jaehyun', t: 'One hour. Then wake me.' }] }
      ] },
      { id: 'eq-1027-dorm', thread: 'dorm', date: '10/27', events: ['eqx-empty-chair'], msgs: [
        { from: 'mitsuru', t: 'The third floor is the fathers\' now. Quiet in the halls.' },
        { from: 'mitsuru', t: 'Junpei. Your music.' },
        { from: 'junpei', t: 'ok' },
        { from: 'junpei', t: '(quietly)' }
      ], reply: [
        { t: 'thank you, junpei', then: [{ from: 'junpei', t: "mr. lee said good morning to me. in japanese. i almost cried. it's fine" }] },
        { t: '(Leave it on read.)', silent: true }
      ] },
      { id: 'eq-1031-girls', thread: 'girls', date: '10/31', events: ['eqx-culture-stage'], msgs: [
        { from: 'chaewon', t: 'we did it. everyone was there. i counted from the stage' },
        { from: 'eunchae', t: 'five six seven EIGHT' },
        { from: 'kazuha', t: 'my feet are gone. i have no feet' },
        { from: 'sakura', t: 'sol was in the front row crying' }
      ], reply: [
        { t: 'i was not', then: [{ from: 'yunjin', t: 'she was. i was next to her. so was i' }] },
        { t: 'you were all so good', then: [{ from: 'chaewon', t: 'six of us. counting you. always counting you' }] }
      ] },
      // Dec 19 2026 (trip audit): the school trip (data/trips/school.js, 11/4-11/6): the room lists go up the Monday before.
      { id: 'eq-1101-sisters', thread: 'sisters', date: '11/1', slot: 'after', msgs: [
        { from: 'hanni', t: 'kyoto room lists are up on the board' },
        { from: 'hanni', t: "we're together. i asked. ok i begged" },
        { from: 'hyein', t: "minji, yukari, fuuka and aigis too. and yunjin says she's sneaking in from 3-B. the teacher is brave" }
      ], reply: [
        { t: "good. i didn't want to sleep anywhere without you two", then: [{ from: 'hanni', t: "we know. that's why i begged" }] },
        { t: '(Leave it on read.)', silent: true }
      ] },
      { id: 'eq-1107-yunjin', thread: 'yunjin', date: '11/7', events: ['eqx-low-tide'], msgs: [
        { from: 'yunjin', t: 'i said no to it. out loud' },
        { from: 'yunjin', t: "i didn't know i was allowed" }
      ], reply: [
        { t: "you're allowed", link: 'yunjin', notes: 3, then: [{ from: 'yunjin', t: 'say it again' }, { from: 'yunjin', t: 'ok. got it. harbor tomorrow. two coffees' }] },
        { t: 'i heard you', link: 'yunjin', notes: 3, then: [{ from: 'yunjin', t: 'i know. you were the only one i said it in front of' }] }
      ] },
      { id: 'eq-1114-jihoon', thread: 'jihoon', date: '11/14', events: ['eqx-door-hoax-3'], msgs: [
        { from: 'jihoon', t: "u good? ur doing the face" },
        { from: 'jihoon', t: "the 'i went somewhere and came back wrong' face" }
      ], reply: [
        { t: "i'm doing the face", link: 'jihoon', notes: 3, then: [{ from: 'jihoon', t: 'ok. game panic. i will lose on purpose. not on purpose' }] },
        { t: "you'd know the face", link: 'jihoon', notes: 3, then: [{ from: 'jihoon', t: 'i invented the face' }] }
      ] },
      { id: 'eq-1123-lees', thread: 'lees', date: '11/23', slot: 'evening', events: ['eqx-seams'], msgs: [
        { from: 'jaehyun', t: "Mom's awake. She asked for you." },
        { from: 'jaehyun', t: 'Tatsumi. The Kirijo ward. Dad hasn\'t left the chair.' }
      ], reply: [
        { t: "i'm on my way", link: 'parents-runners', notes: 3, then: [{ from: 'jaehyun', t: "Don't run. She'll hear you running and worry." }] },
        { t: 'what did she say', link: 'parents-runners', notes: 2, then: [{ from: 'jaehyun', t: "'Where's Sol.' Then 'Where are my shoes.'" }] }
      ] },
      { id: 'eq-1124-leehouse', thread: 'leehouse', date: '11/24', events: ['eqx-seams'], msgs: [
        { from: 'miyeon-strangers', t: '솔아.' },
        { from: 'haechan', t: 'she typed it herself. took her a while' }
      ], reply: [
        { t: '엄마', link: 'parents-strangers', notes: 3, then: [{ from: 'miyeon-strangers', t: 'Eat.' }, { from: 'haechan', t: "she's fine. she's her" }] },
        { t: "i'm coming tomorrow. early", link: 'parents-strangers', notes: 3, then: [{ from: 'taesang-strangers', t: 'Early.' }] }
      ] },
      { id: 'eq-1124-kims', thread: 'kims', date: '11/24', slot: 'evening', events: ['eqx-seams'], msgs: [
        { from: 'kim-mom', t: "I'm fine. Stop making that face at your phone." },
        { from: 'kim-mom', t: 'I can feel it from here.' }
      ], reply: [
        { t: "i'm not making a face", link: 'parents-hoax', notes: 2, then: [{ from: 'kim-mom', t: 'You are. Your father is making the same one. Stop it, both of you.' }] },
        { t: 'i love you', link: 'parents-hoax', notes: 3, then: [{ from: 'kim-mom', t: 'I know. Eat.' }] }
      ] },
      // Dec 29 2026 (Kat): bring nana (he changes shift at midnight)
      { id: 'eq-1206-kims', thread: 'kims', date: '12/6', slot: 'evening', events: ['eqx-seams'], msgs: [
        { from: 'kim-mom', t: 'Your dog has been on my feet since supper. I cannot feel them.' },
        { from: 'kim-dad', t: 'She has not moved in case she wakes him.' },
        { from: 'kim-mom', t: 'That is not why.' }
      ], reply: [
        { t: 'that is why', link: 'parents-hoax', notes: 3, then: [{ from: 'kim-mom', t: 'Go to sleep.' }] },
        { t: 'he comes up to my door at midnight', link: 'parents-hoax', notes: 2, then: [{ from: 'kim-dad', t: 'We know. He changes shift. Koromaru has the front.' }] }
      ] },
      // Dec 29 2026 (Kat): why text home if they're here
      { id: 'eq-1125-home-r', thread: 'home-r', date: '11/25', slot: 'late', events: ['eqx-seams'], msgs: [RD('home-r', 'Read · 3:13 AM')], reply: [
        { t: "she's back. the you here. i held her hand the whole way up", then: [{ from: 'solar', t: "i can't say any of it to her yet. so it comes to you" }] },
        { t: "the you here is sewn shut down her back and the first thing she asked about was her shoes", then: [{ from: 'solar', t: "that's how i know she's you" }] },
        close
      ] },
      { id: 'eq-1126-aigis', thread: 'aigis', date: '11/26', noFlag: 'dead.aigis', events: ['eqx-1122'], msgs: [
        { from: 'aigis', t: "Hyein's vital signs are stable. I am sitting outside her room." },
        { from: 'aigis', t: 'I have been asked to go to bed four times. I am not tired. I am staying here.' }
      ], reply: [
        { t: 'thank you, aigis', link: 'aigis', notes: 3, then: [{ from: 'aigis', t: 'You do not need to thank me. I knew what I was for, in the water. That is a rare thing to know.' }] },
        { t: "i'll bring you a chair", link: 'aigis', notes: 2, then: [{ from: 'aigis', t: 'I am already in a chair. Bring yourself.' }] }
      ] },
      { id: 'eq-1128-hyein-aigis', thread: 'hyein', date: '11/28', flag: 'dead.aigis', msgs: [
        { from: 'hyein', t: 'they gave me my phone back' },
        { from: 'hyein', t: "i have her ribbon. i don't know who to give it to" }
      ], reply: [
        { t: 'keep it', link: 'hyein', notes: 3, then: [{ from: 'hyein', t: "ok. i'll keep it. i'll keep it nice" }] },
        { t: "i'm coming to sit with you", link: 'hyein', notes: 3, then: [{ from: 'hyein', t: "hanni's here. come anyway. the chair's still warm from her" }] }
      ] },
      // Dec 29 2026 (Kat): why text home if they're here
      { id: 'eq-1126-home-s', thread: 'home-s', date: '11/26', slot: 'late', events: ['eqx-seams'], msgs: [RD('home-s', '읽음 · 5:00 AM')], reply: [
        { t: "엄마. the you here flinched at my gloves. i took them off. i'm never wearing gloves again", then: [{ from: 'solar', t: "i can't ask her why. so i'm telling the one who still reads" }] },
        { t: "appa hasn't let go of your hand. the one here. the nurses work around it", then: [{ from: 'solar', t: 'somebody at home should know that about him' }] },
        close
      ] },
      // Dec 29 2026 (Kat): why text home if they're here
      { id: 'eq-1127-home-h', thread: 'home-h', date: '11/27', slot: 'late', events: ['eqx-seams'], msgs: [RD('home-h', 'Read · 4:20 AM')], reply: [
        { t: "she sleeps sitting up now. the you here. i sat up with her", then: [{ from: 'solar', t: "if i said i was scared she'd tell me to stop it. you can't. so you get it" }] },
        { t: "dad brought the umbrella to the ward. the you here was annoyed. it was the best thing i ever saw", then: [{ from: 'solar', t: "you'd have been annoyed too" }] },
        close
      ] },

      // ── December ──
      { id: 'eq-1201-dorm', thread: 'dorm', date: '12/1', slot: 'evening', events: ['eqx-seams'], msgs: [
        { from: 'mitsuru', t: 'The mothers move to the third floor today.' },
        { from: 'mitsuru', t: 'Quiet in the halls. Nobody wears gloves inside this house. That means everyone.' },
        { from: 'akihiko', t: 'Understood.' },
        { from: 'ken', t: 'I put Koromaru\'s bed at the top of the stairs. He wanted it there.' }
      ], reply: [
        { t: "i'll help carry", then: [{ from: 'junpei', t: 'me too. i carry gently now. i practiced on the betting book' }] },
        { t: '(Leave it on read.)', silent: true }
      ] },
      { id: 'eq-1205-lees', thread: 'lees', date: '12/5', events: ['eqx-healing'], msgs: [
        { from: 'solji-runners', t: 'is it always this cold here' },
        { from: 'jaehyun', t: "Mom it's December." },
        { from: 'solji-runners', t: 'i know what month it is' },
        { from: 'jaesang-runners', t: "I've put the heater on in your room. Don't turn it off." }
      ], reply: [
        { t: "i'll bring you my blanket, mom", link: 'parents-runners', notes: 3, then: [{ from: 'solji-runners', t: 'the red one? ♡' }, { from: 'solji-runners', t: 'only to my front, sweetheart. not round my back' }] },
        { t: 'dad, you too', link: 'parents-runners', notes: 2, then: [{ from: 'jaesang-runners', t: "I'm not cold." }, { from: 'jaehyun', t: "He's wearing two coats." }] }
      ] },
      { id: 'eq-1210-dorm', thread: 'dorm', date: '12/10', events: ['eqx-persimmon'], msgs: [
        { from: 'junpei', t: "school's closed tomorrow" },
        { from: 'yukari', t: 'i know' },
        { from: 'fuuka', t: "I'm making tea in the lounge if anyone can't be in their room." }
      ], reply: [
        { t: "i'm coming down", then: [{ from: 'hyein', t: 'me too' }, { from: 'hanni', t: 'all of us. bring the blankets' }] },
        { t: '(Say nothing.)', silent: true }
      ] },
      { id: 'eq-1213-jungwon', thread: 'jungwon', date: '12/13', slot: 'early', msgs: [
        { from: 'jungwon', t: "Finals start today. I've made you a sheet. It's under your door." },
        { from: 'jungwon', t: "I didn't knock." }
      ], reply: [
        { t: 'thank you for not knocking', link: 'jungwon', notes: 3, then: [{ from: 'jungwon', t: "I'll never knock again. I'll text from the hall like Haechan. It's undignified, but it works." }] },
        { t: "it's color coded", link: 'jungwon', notes: 2, then: [{ from: 'jungwon', t: 'Of course it is.' }] }
      ] },
      { id: 'eq-1216-dorm', thread: 'dorm', date: '12/16', slot: 'evening', msgs: [
        { from: 'junpei', t: 'BONENKAI. saturday. the lounge' },
        { from: 'junpei', t: "we're forgetting the WHOLE year" },
        { from: 'yukari', t: 'not the whole year' },
        { from: 'junpei', t: 'ok. the bad parts' }
      ], reply: [
        { t: "i'll bring the good parts", then: [{ from: 'junpei', t: 'SOL WITH THE GOOD PARTS' }] },
        { t: '(Thumbs up.)', then: [{ from: 'hanni', t: "sol's thumbs up is legally binding" }] }
      ] },
      // Glitch 4: a message from Solar that she never sent.
      { id: 'eq-1220-dorm', thread: 'dorm', date: '12/20', slot: 'late', msgs: [
        { from: 'solar', t: "i'll stay", glitch: true, stamp: '0:00' },
        { from: 'hyein', t: 'sol?' },
        { from: 'hanni', t: "she's asleep. her door's open. i'm looking at her. she's asleep" },
        { from: 'haechan', t: 'who sent that' }
      ] },
      { id: 'eq-1222-dorm', thread: 'dorm', date: '12/22', slot: 'evening', events: ['eqx-tin'], msgs: [
        { from: 'mitsuru', t: 'Throw out anything from that house. Everything. Bring it to me.' },
        { from: 'mitsuru', t: 'Do not open it. Bring it to me.' }
      ], reply: [
        { t: 'ok', then: [{ from: 'yukari', t: "i'm bringing the tea she gave me. the whole tin. i don't want to touch it" }] },
        { t: '(Say nothing.)', silent: true }
      ] },
      { id: 'eq-1225-ken', thread: 'ken', date: '12/25', events: ['eqx-christmas-eve'], msgs: [
        { from: 'ken', t: 'Koromaru got a present from everyone. He has eleven presents.' },
        { from: 'ken', t: "He's asleep on them. He looks like a dragon." }
      ], reply: [
        { t: 'send a photo', link: 'ken-koromaru', notes: 2, then: [{ from: 'ken', t: "He woke up. He's guarding them now. I'm not allowed near." }] },
        { t: 'merry christmas, ken', link: 'ken-koromaru', notes: 2, then: [{ from: 'ken', t: 'Merry Christmas. Koromaru says it too. He licked the phone.' }] }
      ] },
      // Dec 19 2026 (trip audit): the hot-spring inn (data/trips/onsen.js, 1/4-1/6), booked a week ahead; Mitsuru's rule from 12/21
      // (nobody goes anywhere in fewer than six) holds because everyone goes together.
      { id: 'eq-1227-dorm', thread: 'dorm', date: '12/27', slot: 'evening', msgs: [
        { from: 'mitsuru', t: 'I have taken rooms at an inn in the mountains from the fourth to the sixth. There is room for everyone. The guesthouse too.' },
        { from: 'mitsuru', t: 'All of us together, so my rule holds.' },
        { from: 'junpei', t: 'HOT SPRING' },
        { from: 'yukari', t: 'is this an order, senpai' },
        { from: 'mitsuru', t: 'It is a suggestion I have already paid for.' }
      ], reply: [
        { t: "i'll pack", then: [{ from: 'akihiko', t: "Good. I hear there's a table tennis room." }] },
        { t: '(Leave it on read.)', silent: true }
      ] },
      { id: 'eq-1228-kims', thread: 'kims', date: '12/28', msgs: [
        { from: 'kim-dad', t: "I have learned the Japanese for 'mother-in-law'. To complain to Mr. Lee." },
        { from: 'kim-mom', t: 'I am not his mother-in-law.' },
        { from: 'kim-dad', t: 'He laughed. Mr. Lee laughed. I have never seen it.' }
      ], reply: [
        { t: 'dad you made jaesang laugh??', link: 'parents-hoax', notes: 2, then: [{ from: 'kim-dad', t: 'Once. I will not risk it again.' }] },
        { t: 'mom, let him have this', link: 'parents-hoax', notes: 2, then: [{ from: 'kim-mom', t: 'Fine. Once.' }] }
      ] },
      { id: 'eq-1231-dorm', thread: 'dorm', date: '12/31', slot: 'evening', noFlag: 'dead.shinjiro', msgs: [
        { from: 'junpei', t: 'toshikoshi soba at 11!!!' },
        { from: 'shinjiro', t: "bowls for everyone. nobody's late" }, // Dec 13 2026 (Kat's answers) (head count loosened)
        { from: 'junpei', t: 'yes chef' }
      ], reply: [
        { t: "i'll set the table", then: [{ from: 'shinjiro', t: 'chopsticks this time. not forks. looking at you hyuck' }] },
        { t: 'save me a big one', then: [{ from: 'shinjiro', t: 'they\'re all the same size. yours is bigger' }] }
      ] },
      { id: 'eq-1231-dorm-b', thread: 'dorm', date: '12/31', slot: 'evening', flag: 'dead.shinjiro', msgs: [
        { from: 'mitsuru', t: 'Soba at eleven. Everyone, please.' },
        { from: 'akihiko', t: "I'll be there." }
      ], reply: [
        { t: "i'll be there", then: [{ from: 'ken', t: 'I\'m helping. I know how. He showed me.' }] },
        { t: '(Say nothing.)', silent: true }
      ] },

      // ── January ──
      { id: 'eq-0102-lees', thread: 'lees', date: '1/2', events: ['eqx-new-year'], msgs: [
        { from: 'solji-runners', t: 'three fortunes on one branch' },
        { from: 'solji-runners', t: "don't tell your father what mine said" },
        { from: 'jaesang-runners', t: 'What did it say.' }
      ], reply: [
        { t: 'my lips are sealed', link: 'parents-runners', notes: 2, then: [{ from: 'solji-runners', t: '♡' }] },
        { t: "it said you'll be happy, dad", link: 'parents-runners', notes: 3, then: [{ from: 'jaesang-runners', t: '...' }, { from: 'jaesang-runners', t: 'Good.' }] }
      ] },
      { id: 'eq-0103-kims', thread: 'kims', date: '1/3', slot: 'late', events: ['eqx-new-year'], msgs: [
        { from: 'kim-mom', t: "We're at the table. The lamp's on." },
        { from: 'kim-mom', t: "Come down if you can't sleep. Bring socks." }
      ], reply: [
        { t: 'coming. three pairs of socks', link: 'parents-hoax', notes: 3, then: [{ from: 'kim-mom', t: 'Four. Mrs. Lee from Incheon has cold feet and won\'t say.' }] },
        { t: "i'm asleep", link: 'parents-hoax', notes: 1, then: [{ from: 'kim-mom', t: 'You are typing.' }] }
      ] },
      // Dec 19 2026 (trip audit): the ski weekend (data/trips/ski.js). Dec 23 2026 (Kat's trip spacing): the trip moved to
      // Sat 1/15-Sun 1/16 (school shut for the entrance tests), so this moved from 1/7 to Wed 1/12, the day after the first snow.
      { id: 'eq-0112-dorm', thread: 'dorm', date: '1/12', slot: 'evening', msgs: [
        { from: 'mitsuru', t: "The school is closed on Saturday for the entrance tests. The Kirijo lodge is open for the weekend. The bus leaves Saturday at six. We'll be back for Sunday supper." },
        { from: 'junpei', t: 'we were JUST at the inn' },
        { from: 'akihiko', t: 'Snow.' },
        { from: 'junpei', t: "that's not a sentence senpai" }
      ], reply: [
        { t: "i'll find my gloves", then: [{ from: 'mitsuru', t: 'There are spares at the lodge. Bring your own anyway.' }] },
        { t: '(Leave it on read.)', silent: true }
      ] },
      // Dec 29 2026 (Kat): why text home if they're here
      { id: 'eq-0109-home-r', thread: 'home-r', date: '1/9', slot: 'late', events: ['eqx-new-year'], msgs: [RD('home-r', 'Read · 1:00 AM')], reply: [
        { t: "happy new year, mom. i don't know what day it is where you are", then: [{ from: 'solar', t: "here all three moms tied their fortunes to one branch. the you here laughed" }] },
        { t: "the you here sits up at night with the other moms now. under a lamp. it's the safest i've felt all year", then: [{ from: 'solar', t: "i can't tell her that. it'd sound like i was glad about why" }] },
        close
      ] },
      // Dec 29 2026 (Kat): why text home if they're here
      { id: 'eq-0110-home-s', thread: 'home-s', date: '1/10', slot: 'late', events: ['eqx-new-year'], msgs: [RD('home-s', '읽음 · 2:02 AM')], reply: [
        { t: "happy new year, 엄마. whatever night it is there", then: [{ from: 'solar', t: "appa fell asleep at the table here with his hand on hers. on yours" }] },
        { t: "appa brings the you here tea at two in the morning now. he thinks nobody sees", then: [{ from: 'solar', t: "you'd pretend not to see either" }] },
        close
      ] },
      { id: 'eq-0111-home-h', thread: 'home-h', date: '1/11', slot: 'late', events: ['eqx-new-year'], msgs: [RD('home-h', 'Read · 9:09 PM')], reply: [
        { t: "nana's here with us, mom. he lies down in the snow and won't get up. if the house is too quiet that's why" }, // Dec 29 2026 (Kat): bring nana
        { t: "you do the tiger's voice better than anyone. you always did" },
        close
      ] },
      { id: 'eq-0110-jungwon', thread: 'jungwon', date: '1/10', msgs: [
        { from: 'jungwon', t: "I've stopped making lists." },
        { from: 'jungwon', t: "That's a lie. I've made one list." }
      ], reply: [
        { t: "what's on it", link: 'jungwon', notes: 3, then: [{ from: 'jungwon', t: 'Names. Everyone who is here.' }, { from: 'jungwon', t: 'I read it in the morning. That\'s all it\'s for.' }] },
        { t: 'am i on it', link: 'jungwon', notes: 3, then: [{ from: 'jungwon', t: 'First. Then everyone else. Then me, at the bottom, in pencil.' }] }
      ] },
      { id: 'eq-0115-rota', thread: 'rota', date: '1/15', msgs: [
        { from: 'hanni', t: "rota's back on. i'm putting everyone on twice. don't argue" },
        { from: 'jihoon', t: 'arguing' },
        { from: 'hanni', t: 'jihoon ur on three times now' }
      ], reply: [
        { t: 'put me on three times too', then: [{ from: 'hanni', t: "ur on two and ur SLEEPING the third. that's a rule" }] },
        { t: '(Leave it on read.)', silent: true }
      ] },
      { id: 'eq-0118-cherry', thread: 'cherry', date: '1/18', msgs: [
        { from: 'cherry', t: 'jihoon bought me fries' },
        { from: 'cherry', t: "he NEVER buys fries. he eats mine. i'm scared. it was nice" }
      ], reply: [
        { t: 'let him be nice', link: 'cherry', notes: 3, then: [{ from: 'cherry', t: "ok but i'm keeping the receipt. evidence" }] },
        { t: 'save me one', link: 'cherry', notes: 2, then: [{ from: 'cherry', t: 'lol no. come get ur own. wild duck. corner booth' }] }
      ] },
      { id: 'eq-0119-mark', thread: 'mark', date: '1/19', slot: 'evening', msgs: [
        { from: 'mark', t: 'played the station piano tonight' },
        { from: 'mark', t: "somebody clapped. there was nobody there. i'm choosing to think it was nice" }
      ], reply: [
        { t: "it was nice. come home, mark", link: 'mark', notes: 3, then: [{ from: 'mark', t: "walking. it's cold. i'm walking fast" }] },
        { t: 'play it again for me sometime', link: 'mark', notes: 2, then: [{ from: 'mark', t: 'all five notes. promise' }] }
      ] },
      { id: 'eq-0122-jungwon-cherry', thread: 'jungwon', date: '1/22', flag: 'dead.cherry', msgs: [
        { from: 'jungwon', t: "Jihoon hasn't eaten since Thursday." },
        { from: 'jungwon', t: "Could you come to the guesthouse. He'll let you in. He won't let me." }
      ], reply: [
        { t: 'on my way', link: 'jungwon', notes: 3, then: [{ from: 'jungwon', t: "I'll leave the door open. I'll be on the stairs." }] },
        { t: "i'll bring fries", link: 'jungwon', notes: 3, then: [{ from: 'jungwon', t: '...Yes. That.' }] }
      ] },
      { id: 'eq-0122-haechan-mark', thread: 'haechan', date: '1/22', flag: 'dead.mark', msgs: [
        { from: 'haechan', t: 'his keys are on the table at the guesthouse' },
        { from: 'haechan', t: "nobody's moved them. i keep thinking he'll come back for them" }
      ], reply: [
        { t: "i'll sit with you", link: 'haechan', notes: 3, then: [{ from: 'haechan', t: "i'm at the station. at the piano. don't make me say anything" }] },
        { t: 'leave them there', link: 'haechan', notes: 3, then: [{ from: 'haechan', t: 'yeah. leaving them' }] }
      ] },
      { id: 'eq-0123-yunjin-chaewon', thread: 'yunjin', date: '1/23', flag: 'dead.chaewon', msgs: [
        { from: 'yunjin', t: 'chaewon counted us every night' },
        { from: 'yunjin', t: 'nobody counts now. i tried. i lost count at four' }
      ], reply: [
        { t: "i'll count with you", link: 'yunjin', notes: 3, then: [{ from: 'yunjin', t: 'ok. you start. i cant do one' }] },
        { t: "i'm coming to the harbor", link: 'yunjin', notes: 3, then: [{ from: 'yunjin', t: 'two coffees. i already bought them' }] }
      ] },
      { id: 'eq-0124-yunjin-sakura', thread: 'yunjin', date: '1/24', flag: 'dead.sakura', msgs: [
        { from: 'yunjin', t: "sakura's things are all folded" },
        { from: 'yunjin', t: 'she always folded everything. i keep opening the drawer to check they still are' }
      ], reply: [
        { t: 'they still are', link: 'yunjin', notes: 3, then: [{ from: 'yunjin', t: 'yeah' }] },
        close
      ] },
      { id: 'eq-0125-yunjin-kazuha', thread: 'yunjin', date: '1/25', flag: 'dead.kazuha', msgs: [
        { from: 'yunjin', t: "kazuha's ballet shoes are by the door" },
        { from: 'yunjin', t: 'i moved them into the light. i dont know why' }
      ], reply: [
        { t: "she'd like them in the light", link: 'yunjin', notes: 3, then: [{ from: 'yunjin', t: 'yeah. she would' }] },
        close
      ] },
      { id: 'eq-0126-yunjin-eunchae', thread: 'yunjin', date: '1/26', flag: 'dead.eunchae', msgs: [
        { from: 'yunjin', t: "eunchae's recording is still on my phone" },
        { from: 'yunjin', t: "i can't play it and i can't delete it" }
      ], reply: [
        { t: "you don't have to do either", link: 'yunjin', notes: 3, then: [{ from: 'yunjin', t: 'ok. then i wont' }] },
        close
      ] },
      { id: 'eq-0122-hanni', thread: 'hanni', date: '1/22', noFlag: LATER, events: ['eqx-0120'], msgs: [
        { from: 'hanni', t: "everyone's here. i counted" },
        { from: 'hanni', t: 'twice. then hyein made me stop' }
      ], reply: [
        { t: 'count again. i want to hear it', link: 'hanni', notes: 3, then: [{ from: 'hanni', t: 'ok. everyone. EVERYONE. ok' }] },
        { t: 'go to sleep, hanni', link: 'hanni', notes: 2, then: [{ from: 'hanni', t: "after one more count. ok two" }] }
      ] },
      // Glitch 5: Mrs. Oka's number, after the eclipse.
      { id: 'eq-0127-mrsoka', thread: 'mrsoka', date: '1/27', slot: 'late', events: ['eqx-tin'], msgs: [
        { from: 'mrsoka', t: 'The tin is full again, child. Come home for supper.', glitch: true, stamp: 'Oka · 0:00' }
      ] },

      // ── February: the rope ──
      { id: 'eq-0202-junpei', thread: 'junpei', date: '2/2', msgs: [
        { from: 'junpei', t: 'setsubun tomorrow!!! i bought a tiger mask' },
        { from: 'junpei', t: "too soon? too soon. i'm wearing it anyway. somebody has to throw beans at it" }
      ], reply: [
        { t: "i'll throw the first bean", link: 'junpei', notes: 3, then: [{ from: 'junpei', t: "THAT'S my girl. aim for the face" }] },
        { t: 'junpei', link: 'junpei', notes: 2, then: [{ from: 'junpei', t: 'i know. i know. but we gotta laugh at it or it wins' }] }
      ] },
      { id: 'eq-0210-fuuka', thread: 'fuuka', date: '2/10', slot: 'late', msgs: [
        { from: 'fuuka', t: 'Chenle and I listened to the whole town tonight.' },
        { from: 'fuuka', t: "It's quiet. It's never been this quiet. I don't know if that's good." }
      ], reply: [
        { t: "let's say it's good", link: 'fuuka-chenle', notes: 3, then: [{ from: 'fuuka', t: "Alright. It's good. Chenle says that's 'cope'. He's smiling though." }] },
        { t: 'come up and listen to nothing with me', link: 'fuuka-chenle', notes: 3, then: [{ from: 'fuuka', t: "I'm bringing tea. And Chenle. He won't come up the stairs alone anymore." }] }
      ] },
      { id: 'eq-0213-hyein', thread: 'hyein', date: '2/13', slot: 'evening', msgs: [
        { from: 'hyein', t: 'tomorrow is valentines' },
        { from: 'hyein', t: "i made chocolate. it's ugly. it's yours. don't look at it" }
      ], reply: [
        { t: "i'll eat it with my eyes shut", link: 'hyein', notes: 3, then: [{ from: 'hyein', t: 'good. thats the correct way' }] },
        { t: 'i made you one too. also ugly', link: 'hyein', notes: 3, then: [{ from: 'hyein', t: 'ok we are swapping ugly chocolate. this is the best day of my life' }] }
      ] },
      { id: 'eq-0220-junpei', thread: 'junpei', date: '2/20', noFlag: 'dead.junpei', events: ['eqx-0218'], msgs: [
        { from: 'junpei', t: "i'm never climbing anything again" },
        { from: 'junpei', t: 'not stairs. not ladders. not the social ladder' }
      ], reply: [
        { t: 'you were so loud down there. thank you', link: 'junpei', notes: 3, then: [{ from: 'junpei', t: 'somebody had to say it' }] },
        { t: "i'll carry you up the stairs", link: 'junpei', notes: 2, then: [{ from: 'junpei', t: 'deal. piggyback. every day till graduation' }] }
      ] },
      { id: 'eq-0221-yukari', thread: 'yukari', date: '2/21', flag: 'dead.junpei', msgs: [
        { from: 'yukari', t: 'i keep typing in the group and deleting it' },
        { from: 'yukari', t: "it's so quiet in there" }
      ], reply: [
        { t: 'type it to me', link: 'yukari', notes: 3, then: [{ from: 'yukari', t: 'stupid. it was just stupid. something he would have laughed at' }] },
        { t: "i'm coming up", link: 'yukari', notes: 3, then: [{ from: 'yukari', t: "door's open" }] }
      ] },
      { id: 'eq-0222-akihiko', thread: 'akihiko', date: '2/22', slot: 'late', flag: 'dead.junpei', msgs: [
        { from: 'akihiko', t: "I can't sleep." },
        { from: 'akihiko', t: 'Are you up.' }
      ], reply: [
        { t: "i'm up. come here", link: 'akihiko', notes: 3, then: [{ from: 'akihiko', t: "I'm already outside your door. I didn't knock." }] },
        { t: "i'll come to the roof", link: 'akihiko', notes: 3, then: [{ from: 'akihiko', t: 'Bring a coat. Please.' }] }
      ] },
      // Glitch 6: Akihiko's dot at twelve, stamped the night she was taken.
      { id: 'eq-0225-akihiko', thread: 'akihiko', date: '2/25', slot: 'late', rank: { akihiko: 1 }, msgs: [
        { from: 'akihiko', t: '.\u2060', glitch: true, stamp: '4/6 · 0:00' }
      ] },
      { id: 'eq-0226-kims', thread: 'kims', date: '2/26', msgs: [
        { from: 'kim-dad', t: 'Your mother asked me to send this.' },
        { from: 'kim-dad', t: 'She says: wear the scarf.' },
        { from: 'kim-mom', t: 'I can type. Wear the scarf.' }
      ], reply: [
        { t: "i'm wearing it", link: 'parents-hoax', notes: 2, then: [{ from: 'kim-mom', t: 'Good.' }, { from: 'kim-dad', t: 'She smiled. I am reporting it.' }] },
        { t: 'which scarf', link: 'parents-hoax', notes: 1, then: [{ from: 'kim-mom', t: 'You know which scarf.' }] }
      ] },
      { id: 'eq-0228-haechan', thread: 'haechan', date: '2/28', slot: 'late', msgs: [
        { from: 'haechan', t: 'march tomorrow' },
        { from: 'haechan', t: "doesn't feel like march. feels like the night before something" }
      ], reply: [
        { t: "stay up with me", link: 'haechan', notes: 3, then: [{ from: 'haechan', t: "i'm in the hall. obviously" }] },
        { t: 'it is the night before something', link: 'haechan', notes: 3, then: [{ from: 'haechan', t: 'then we do it awake' }] }
      ] },
      { id: 'eq-0302-yukari', thread: 'yukari', date: '3/2', slot: 'after', noFlag: 'dead.junpei', msgs: [
        { from: 'yukari', t: "we graduate friday. all of us. me and you and fuuka and junpei" },
        { from: 'yukari', t: "i'm going to cry. i'm telling you now so you can't be smug about it" }
      ], reply: [
        { t: "i'll cry first. then you're safe", link: 'yukari', notes: 3, then: [{ from: 'yukari', t: 'deal. you go first. you always do the brave stuff first' }] },
        { t: 'i will be extremely smug', link: 'yukari', notes: 2, then: [{ from: 'yukari', t: 'i hate you. i love you. 7:40' }] }
      ] },
      { id: 'eq-0302-yukari-b', thread: 'yukari', date: '3/2', slot: 'after', flag: 'dead.junpei', msgs: [
        { from: 'yukari', t: 'we graduate friday' },
        { from: 'yukari', t: "i asked if his name could be read. they said yes. i'm going to cry. i'm telling you now" }
      ], reply: [
        { t: "i'll stand next to you", link: 'yukari', notes: 3, then: [{ from: 'yukari', t: 'ok. left side. like always' }] },
        { t: 'we all will', link: 'yukari', notes: 3, then: [{ from: 'yukari', t: 'ok. 7:40' }] }
      ] },
      { id: 'eq-0304-fuuka', thread: 'fuuka', date: '3/4', slot: 'evening', events: ['eqx-graduation'], msgs: [
        { from: 'fuuka', t: 'Thank you for listening to my speech.' },
        { from: 'fuuka', t: 'I could hear you, the whole time. Not like that. Just with my ears. It helped.' }
      ], reply: [
        { t: 'it was perfect', link: 'fuuka-chenle', notes: 3, then: [{ from: 'fuuka', t: 'It was shaking. But thank you.' }] },
        { t: 'we graduated, fuuka', link: 'fuuka-chenle', notes: 3, then: [{ from: 'fuuka', t: 'We did. All of us that are here.' }] }
      ] },
      // ── Sweep 2 (Nov 28): the calendar's own days (the uniform changes, the last night of the summer homework, the first
      // snow, the entrance tests). Dated, so the dated-text order above isn't disturbed; each one is its date's only text in
      // that slot.
      { id: 'eq-0601-sisters', thread: 'sisters', date: '6/1', slot: 'early', msgs: [
        { from: 'hanni', t: 'SUMMER UNIFORM DAY' },
        { from: 'hyein', t: 'i have been up since 5 ironing collars. do not speak to me' },
        { from: 'hanni', t: 'she did mine too. the crease could cut bread' }
      ], reply: [
        { t: 'iron mine?', link: 'hyein', notes: 1, then: [{ from: 'hyein', t: "already did. it's on your door handle" }] },
        { t: '(Send a picture of your bare elbows.)', link: 'hanni', notes: 1, then: [{ from: 'hanni', t: 'ELBOWS' }, { from: 'hyein', t: 'put those away' }] }
      ] },
      { id: 'eq-0831-dorm', thread: 'dorm', date: '8/31', slot: 'evening', msgs: [
        { from: 'junpei', t: 'status report. summer homework' },
        { from: 'junpei', t: 'i have written my name on the front' },
        { from: 'yukari', t: "it's due TOMORROW" },
        { from: 'junpei', t: 'and tomorrow my name will be there. ready' }
      ], reply: [
        { t: 'dining room. bring the workbook', then: [{ from: 'junpei', t: 'sol is my hero. sol has answers' }, { from: 'fuuka', t: 'She has HER answers. Bring a pen, Junpei.' }] },
        close
      ] },
      { id: 'eq-0930-hyein', thread: 'hyein', date: '9/30', slot: 'evening', msgs: [
        { from: 'hyein', t: 'leave your blazer on the laundry room door tonight' },
        { from: 'hyein', t: "winter uniform tomorrow. they've been in a cupboard since june. they smell like a cupboard" }
      ], reply: [
        { t: "you don't have to do everyone's", link: 'hyein', notes: 2, then: [{ from: 'hyein', t: 'i know. i want my hands busy. leave it on the door' }] },
        { t: 'hanging it now', link: 'hyein', notes: 2, then: [{ from: 'hyein', t: "good. go to sleep. i'll be up" }] }
      ] },
      { id: 'eq-1219-dorm', thread: 'dorm', date: '12/19', slot: 'early', msgs: [
        { from: 'junpei', t: "IT'S SNOWING" },
        { from: 'ken', t: "Koromaru has been out in the yard for ten minutes. He won't come in." },
        { from: 'haechan', t: "it's six in the morning junpei" },
        { from: 'junpei', t: "IT'S SNOWING AT SIX IN THE MORNING" }
      ], reply: [
        { t: 'coming down', then: [{ from: 'junpei', t: "bring gloves. bring everyone's gloves" }] },
        close
      ] },
      { id: 'eq-0115-jaehyun', thread: 'jaehyun', date: '1/15', slot: 'early', events: ['eqx-sd-cram'], msgs: [
        { from: 'jaehyun', t: "Six of us walked Hirano to the test center. Mitsuru's rule. He thinks we're insane." }, // Dec 13 2026 (Kat's answers) (American spelling)
        { from: 'jaehyun', t: 'He said B at the gate. To himself. For luck.' }
      ], reply: [
        { t: 'tell him good luck from me', link: 'jaehyun', notes: 2, then: [{ from: 'jaehyun', t: 'I did. He asked who you were. I said a friend who knows when to say B.' }] },
        { t: "you're a good tutor", link: 'jaehyun', notes: 2, then: [{ from: 'jaehyun', t: "I'm a nervous tutor. We're standing out here till noon. All six of us." }] }
      ] }
    ],

    // Daytime texts and small talk: one may arrive on a day inside its window (at most one a day).
    ambient: [
      { id: 'eqa-akihiko-dot-1', from: '4/13', to: '4/27', slot: 'late', thread: 'akihiko', rank: { akihiko: 1 }, msgs: [
        { from: 'akihiko', t: '.' }, { from: 'akihiko', t: 'Nobody at the door.' }
      ], reply: [{ t: '.', link: 'akihiko', notes: 2, then: [{ from: 'akihiko', t: 'Good. Goodnight.' }] }, close] },
      { id: 'eqa-akihiko-dot-2', from: '7/1', to: '7/20', slot: 'late', thread: 'akihiko', rank: { akihiko: 1 }, msgs: [
        { from: 'akihiko', t: '.' }
      ], reply: [{ t: 'nobody at the door', link: 'akihiko', notes: 2, then: [{ from: 'akihiko', t: "That's my line." }] }, close] },
      { id: 'eqa-akihiko-dot-3', from: '11/24', to: '12/12', slot: 'late', thread: 'akihiko', rank: { akihiko: 1 }, msgs: [
        { from: 'akihiko', t: '.' }, { from: 'akihiko', t: "I've stopped checking the door. I check your light now." }
      ], reply: [{ t: "it's on", link: 'akihiko', notes: 2, then: [{ from: 'akihiko', t: 'I can see. Turn it off and sleep.' }] }, close] },
      { id: 'eqa-yunjin-coffee', from: '5/10', to: '5/27', thread: 'yunjin', msgs: [
        { from: 'yunjin', t: 'harbor. 4. two coffees' }, { from: 'yunjin', t: "one's yours if you come. mine if you don't" }
      ], reply: [{ t: 'coming', link: 'yunjin', notes: 2, then: [{ from: 'yunjin', t: 'the black one. i know' }] }, { t: 'drink both', link: 'yunjin', notes: 1, then: [{ from: 'yunjin', t: 'i was going to anyway' }] }] },
      { id: 'eqa-minji-light', from: '4/14', to: '4/26', slot: 'early', thread: 'minji', msgs: [
        { from: 'minji', t: '6:02', img: 'tp-equinox-seawall' }, { from: 'minji', t: 'the light here comes up red for one second. then it\'s normal. has anyone else seen that' } // Dec 13 2026 (wiring)
      ], reply: [{ t: "i've seen it", link: 'minji', notes: 2, then: [{ from: 'minji', t: 'ok. good. i thought it was the lens' }] }, { t: 'go back to sleep minji', link: 'minji', notes: 1, then: [{ from: 'minji', t: 'i never went' }] }] },
      { id: 'eqa-haechan-r1', from: '4/20', to: '5/15', thread: 'haechan', rank: { haechan: 1 }, msgs: [
        { from: 'haechan', t: 'what are you doing' }, { from: 'haechan', t: "nothing? same. let's do nothing in the same room" }
      ], reply: [{ t: 'your room or mine', link: 'haechan', notes: 2, then: [{ from: 'haechan', t: "lounge. we're not giving junpei material" }] }, { t: 'roof', link: 'haechan', notes: 2, then: [{ from: 'haechan', t: 'roof' }] }] },
      { id: 'eqa-haechan-r4', from: '6/20', to: '7/31', thread: 'haechan', rank: { haechan: 4 }, msgs: [
        { from: 'haechan', t: 'wrote something' }, { from: 'haechan', t: "it's bad. don't ask. ask" }
      ], reply: [{ t: "what's it about", link: 'haechan', notes: 3, then: [{ from: 'haechan', t: "a girl who climbs out of a well. it's fiction. it's extremely fiction" }] }, { t: 'sing it to me', link: 'haechan', notes: 3, then: [{ from: 'haechan', t: 'tonight. if you stay up', img: 'tp-equinox-recorder' }] }] },
      { id: 'eqa-haechan-r8', from: '10/27', to: '12/15', thread: 'haechan', rank: { haechan: 8 }, msgs: [
        { from: 'haechan', t: 'i keep forgetting which language i dream in here' }, { from: 'haechan', t: "last night it was yours. whichever one that is" }
      ], reply: [{ t: 'all of them', link: 'haechan', notes: 3, then: [{ from: 'haechan', t: "yeah. that tracks" }] }, { t: 'what did i say', link: 'haechan', notes: 3, then: [{ from: 'haechan', t: "my name. three ways. don't laugh" }] }] },
      { id: 'eqa-jungwon-r2', from: '5/1', to: '6/30', slot: 'after', thread: 'jungwon', rank: { jungwon: 2 }, msgs: [
        { from: 'jungwon', t: "I'm in the council room." }, { from: 'jungwon', t: "I won't look up when you come in. I'll know it's you." }
      ], reply: [{ t: 'coming', link: 'jungwon', notes: 2, then: [{ from: 'jungwon', t: "There's a croissant in your bag. Don't ask how." }] }, { t: 'look up for once', link: 'jungwon', notes: 2, then: [{ from: 'jungwon', t: "If I look up I'll stop working. That's the problem with you." }] }] },
      { id: 'eqa-jungwon-r6', from: '9/1', to: '10/20', thread: 'jungwon', rank: { jungwon: 6 }, msgs: [
        { from: 'jungwon', t: "I wrote your name on the council attendance by accident. Both of them." }, { from: 'jungwon', t: "I didn't cross either out." }
      ], reply: [{ t: 'good', link: 'jungwon', notes: 3, then: [{ from: 'jungwon', t: 'Good.' }] }, { t: 'which one came first', link: 'jungwon', notes: 3, then: [{ from: 'jungwon', t: "That's a dangerous question to ask a man with a pen." }] }] },
      { id: 'eqa-jihoon-r2', from: '5/5', to: '7/10', thread: 'jihoon', rank: { jihoon: 2 }, msgs: [
        { from: 'jihoon', t: 'what does the sign with the cat holding a fish mean' }, { from: 'jihoon', t: "i'm in a shop. i've been in here twenty minutes. send help" }
      ], reply: [{ t: "it's a sale on tuna", link: 'jihoon', notes: 2, then: [{ from: 'jihoon', t: 'i bought a tuna. i have a whole tuna' }] }, { t: 'where are you', link: 'jihoon', notes: 2, then: [{ from: 'jihoon', t: "i don't know. that's the help i need" }] }] },
      { id: 'eqa-jihoon-r6', from: '9/10', to: '11/10', slot: 'late', thread: 'jihoon', rank: { jihoon: 6 }, msgs: [
        { from: 'jihoon', t: 'up?' }, { from: 'jihoon', t: "don't say anything smart. just say up" }
      ], reply: [{ t: 'up', link: 'jihoon', notes: 3, then: [{ from: 'jihoon', t: 'ok. me too. ok' }] }, { t: '(Call him.)', link: 'jihoon', notes: 3, then: [{ from: 'jihoon', t: "didn't pick up. i'm not a phone guy. i'm a typing-and-then-deleting guy" }] }] },
      { id: 'eqa-minji-r3', from: '6/1', to: '7/31', thread: 'minji', rank: { minji: 3 }, msgs: [
        { from: 'minji', t: 'took the camera out of the drawer' }, { from: 'minji', t: "it's on the desk now. that's as far as it got" }
      ], reply: [{ t: "that's far", link: 'minji', notes: 3, then: [{ from: 'minji', t: 'it is. thanks for not making it a thing' }] }, { t: 'film me something nice', link: 'minji', notes: 2, then: [{ from: 'minji', t: 'the kitchen at 7am. shinjiro and the steam. it was nice' }] }] },
      { id: 'eqa-minji-r7', from: '10/26', to: '12/18', thread: 'minji', rank: { minji: 7 }, msgs: [
        { from: 'minji', t: "i'm in the frame now. on purpose. tripod" }, { from: 'minji', t: 'i look weird. i look like me' }
      ], reply: [{ t: 'you look like you', link: 'minji', notes: 3, then: [{ from: 'minji', t: 'ok. i heard it. stop' }] }, { t: 'put me in it too', link: 'minji', notes: 3, then: [{ from: 'minji', t: 'already did. left side. you blinked' }] }] },
      { id: 'eqa-shinjiro-r3', from: '6/10', to: '8/20', slot: 'evening', thread: 'shinjiro', rank: { shinjiro: 3 }, noFlag: 'dead.shinjiro', msgs: [
        { from: 'shinjiro', t: 'made too much again', img: 'tp-equinox-dinner' }, { from: 'shinjiro', t: "don't tell aki. he'll eat it all standing up" } // Dec 13 2026 (wiring)
      ], reply: [{ t: "on my way. i won't tell", link: 'shinjiro', notes: 2, then: [{ from: 'shinjiro', t: "he's already here. he smelled it. unbelievable" }] }, { t: "i'll bring bowls", link: 'shinjiro', notes: 2, then: [{ from: 'shinjiro', t: 'bring two. one for the dog. he\'s been good' }] }] },
      { id: 'eqa-shinjiro-r6', from: '9/1', to: '10/20', thread: 'shinjiro', rank: { shinjiro: 6 }, noFlag: 'dead.shinjiro', msgs: [
        { from: 'shinjiro', t: 'you ever think about after' }, { from: 'shinjiro', t: "forget it. eat something" }
      ], reply: [{ t: 'i think about after', link: 'shinjiro', notes: 3, then: [{ from: 'shinjiro', t: "...yeah. me too. lately. it's new" }] }, { t: 'tell me about after', link: 'shinjiro', notes: 3, then: [{ from: 'shinjiro', t: 'later. in person. i want to see your face when i say it' }] }] },
      { id: 'eqa-aigis', from: '5/10', to: '6/20', thread: 'aigis', msgs: [
        { from: 'aigis', t: 'I have counted the people in this house again. The number is correct.' }, { from: 'aigis', t: 'I am telling you because you count them too. I have seen you.' }
      ], reply: [{ t: 'thank you, aigis', link: 'aigis', notes: 2, then: [{ from: 'aigis', t: 'I will tell you every day the number is correct.' }] }, { t: "how many", link: 'aigis', notes: 2, then: [{ from: 'aigis', t: 'All of them.' }] }] },
      { id: 'eqa-aigis-2', from: '9/1', to: '11/15', thread: 'aigis', noFlag: 'dead.aigis', msgs: [
        { from: 'aigis', t: 'I am learning to sit in a room without scanning it.' }, { from: 'aigis', t: 'I lasted forty seconds. Hyein says that is a personal best.' }
      ], reply: [{ t: 'try fifty', link: 'aigis', notes: 2, then: [{ from: 'aigis', t: 'Fifty. I will report back.' }] }, { t: "you don't have to stop", link: 'aigis', notes: 2, then: [{ from: 'aigis', t: 'I know. I want to know what it is like. To just be in the room.' }] }] },
      { id: 'eqa-hanni-rota', from: '5/12', to: '6/10', slot: 'evening', thread: 'hanni', msgs: [
        { from: 'hanni', t: 'ur on tonight. 11:50' }, { from: 'hanni', t: "i'll be up anyway. i'm always up anyway. but ur ON" }
      ], reply: [{ t: "i've got it. sleep", link: 'hanni', notes: 3, then: [{ from: 'hanni', t: 'ok. ok. sleeping. 20 minutes' }] }, { t: 'sit with me then', link: 'hanni', notes: 2, then: [{ from: 'hanni', t: 'lounge. i have cocoa. i have TWO cocoas' }] }] },
      // Dec 13 2026 (wiring): two short texts written for photos no message used (art 66P, tp-equinox-stampcard / -mannequin).
      { id: 'eqa-hanni-stamp', from: '9/8', to: '10/4', slot: 'after', thread: 'hanni', msgs: [
        { from: 'hanni', t: "one more stamp and the next one's free. come", img: 'tp-equinox-stampcard' }, { from: 'hanni', t: "i'm not drinking the free one alone. that's sad" } // Dec 13 2026 (wiring)
      ], reply: [{ t: 'coming. save me the window', link: 'hanni', notes: 2, then: [{ from: 'hanni', t: 'saved. and half the cake. ok a third' }] }, { t: 'that card is yours hanni', link: 'hanni', notes: 1, then: [{ from: 'hanni', t: 'it is OURS. i wrote ur name on the back' }] }] },
      { id: 'eqa-hyein-window', from: '10/10', to: '11/10', slot: 'after', thread: 'hyein', msgs: [
        { from: 'hyein', t: 'review: no. two stars for the hat', img: 'tp-equinox-mannequin' }, { from: 'hyein', t: 'hanni says three. hanni is wrong' } // Dec 13 2026 (wiring)
      ], reply: [{ t: 'the scarf though', link: 'hyein', notes: 2, then: [{ from: 'hyein', t: "the scarf can stay. the hat has to go. i'm telling the window" }] }, { t: 'four. i like the hat', link: 'hyein', notes: 2, then: [{ from: 'hyein', t: "ok you and hanni are banned from paulownia" }] }] },
      { id: 'eqa-sisters', from: '8/1', to: '8/24', thread: 'sisters', msgs: [
        { from: 'hyein', t: 'hanni is ironing my school blouse in august' }, { from: 'hanni', t: 'it was creased' }, { from: 'hyein', t: "school isn't till SEPTEMBER" } // Dec 13 2026 (review) (window opens 8/1: school is a month off, not two weeks)
      ], reply: [{ t: 'iron mine too', link: 'hanni', notes: 2, then: [{ from: 'hanni', t: 'bring it down. already plugged in' }] }, { t: 'let her iron', link: 'hyein', notes: 2, then: [{ from: 'hyein', t: 'i am LETTING her. this family' }] }] },
      { id: 'eqa-sisters-2', from: '12/2', to: '12/16', thread: 'sisters', msgs: [
        { from: 'hanni', t: "hyein's asleep. first night she didn't wake up at 12" }, { from: 'hanni', t: "i'm not moving. i'm just going to sit here and watch it happen" }
      ], reply: [{ t: "i'll bring you a blanket", link: 'hanni', notes: 3, then: [{ from: 'hanni', t: "the hallway is my home now. it's fine" }] }, { t: 'sleep too, hanni', link: 'hanni', notes: 2, then: [{ from: 'hanni', t: 'in a min. ok. two mins' }] }] },
      { id: 'eqa-cherry-fries', from: '8/1', to: '9/15', slot: 'after', thread: 'cherry', msgs: [
        { from: 'cherry', t: 'wild duck. corner booth' }, { from: 'cherry', t: "bring fries. i won't eat yours. i will eat yours" }
      ], reply: [{ t: 'large fries. coming', link: 'cherry', notes: 2, then: [{ from: 'cherry', t: 'u understand me' }] }, { t: 'no', link: 'cherry', notes: 1, then: [{ from: 'cherry', t: "ok but you're coming" }] }] },
      { id: 'eqa-junpei-book', from: '6/1', to: '6/25', thread: 'junpei', msgs: [
        { from: 'junpei', t: 'odds update. aigis catching hanni in the kitchen at 3am is now 2 to 1' }, { from: 'junpei', t: 'akihiko-senpai put money on himself. for what. he wouldn\'t say' }
      ], reply: [{ t: 'take my money too', link: 'junpei', notes: 1, then: [{ from: 'junpei', t: 'on WHAT' }, { from: 'junpei', t: "ok i'll just write 'sol: yes'" }] }, { t: 'junpei go to sleep', link: 'junpei', notes: 1, then: [{ from: 'junpei', t: 'the book never sleeps' }] }] },
      { id: 'eqa-mitsuru', from: '7/22', to: '8/8', slot: 'evening', thread: 'mitsuru', msgs: [
        { from: 'mitsuru', t: 'I am on the terrace by the station. I have two cups of tea and one of them was ordered by mistake.' }, { from: 'mitsuru', t: 'That is not true. I ordered it for you.' }
      ], reply: [{ t: 'coming', link: 'mitsuru', notes: 3, then: [{ from: 'mitsuru', t: "It's still hot. Hurry." }] }, { t: 'mitsuru are you asking me out', link: 'mitsuru', notes: 2, then: [{ from: 'mitsuru', t: 'I am asking you to sit down for twenty minutes. It amounts to the same.' }] }] },
      { id: 'eqa-ken', from: '10/1', to: '10/20', slot: 'after', thread: 'ken', msgs: [
        { from: 'ken', t: 'Koromaru wants to walk past the river.', img: 'tp-equinox-koromaru' }, { from: 'ken', t: "He won't go near the boarding house. We'll go the long way. Can you come?" } // Dec 13 2026 (wiring)
      ], reply: [{ t: 'long way. coming', link: 'ken-koromaru', notes: 2, then: [{ from: 'ken', t: "He's wagging. He knows it's you." }] }, { t: 'take akihiko too', link: 'ken-koromaru', notes: 1, then: [{ from: 'ken', t: "He's already putting his shoes on. He heard me ask." }] }] },
      { id: 'eqa-fuuka', from: '5/20', to: '6/15', slot: 'late', thread: 'fuuka', msgs: [
        { from: 'fuuka', t: "I'm listening to the dorm. Everyone's asleep." }, { from: 'fuuka', t: "Except you. Sorry. I can't turn it off." }
      ], reply: [{ t: "it's okay. i like being heard", link: 'fuuka-chenle', notes: 3, then: [{ from: 'fuuka', t: "Then I'll keep listening. Goodnight, Solar." }] }, { t: 'what do i sound like', link: 'fuuka-chenle', notes: 2, then: [{ from: 'fuuka', t: 'Like three radios on very low. All playing the same song.' }] }] },
      { id: 'eqa-mrsoka', from: '5/15', to: '6/20', slot: 'after', thread: 'mrsoka', msgs: [
        { from: 'mrsoka', t: "I've left something on your step, child. Wrapped. Still warm." }, { from: 'mrsoka', t: "You needn't come in. Though you could." }
      ], reply: [{ t: 'thank you, mrs. oka', link: 'mrsoka', notes: 1, then: [{ from: 'mrsoka', t: "There. That wasn't so hard, was it." }] }, { t: '(Leave it.)', silent: true }] },
      { id: 'eqa-mrsoka-2', from: '10/1', to: '10/20', slot: 'evening', thread: 'mrsoka', msgs: [
        { from: 'mrsoka', t: 'Your fathers have eaten well tonight. I made sure.' }, { from: 'mrsoka', t: 'There is a place laid for you, child. There always will be.' }
      ], reply: [{ t: 'thank you', link: 'mrsoka', notes: 1, then: [{ from: 'mrsoka', t: 'Such a good girl.' }] }, { t: '(Leave it.)', silent: true }] },
      { id: 'eqa-girls', from: '7/10', to: '8/20', thread: 'girls', noFlag: LATER, msgs: [
        { from: 'eunchae', t: 'who wants to learn a dance in the boarding house hallway at 10pm' }, { from: 'kazuha', t: 'me. barefoot' }, { from: 'sakura', t: "mrs. oka said we can. she said 'stay up as late as you like, girls'" }
      ], reply: [{ t: 'me', then: [{ from: 'chaewon', t: 'six. good. 10pm' }] }, { t: 'we should practice at the dorm', then: [{ from: 'yunjin', t: 'yeah. dorm. the hallway there is better' }, { from: 'chaewon', t: 'dorm then. counting everyone at the door' }] }] },
      { id: 'eqa-trio', from: '8/1', to: '9/20', slot: 'evening', thread: 'jungwon', msgs: [
        { from: 'jungwon', t: "Hagakure. Jay, Niki and Sunghoon. Three bowls and one argument. I'm the fourth stool." }, // Dec 16 2026 (Kat): play notes (the trio is three; Jungwon is beside them)
        { from: 'jungwon', t: 'The argument is about you. Come and settle it.' }
      ], reply: [{ t: "what's the argument", link: 'jungwon', notes: 2, then: [{ from: 'jungwon', t: "Whether you'd order the extra egg. I said yes. Niki has money on it." }] }, { t: 'coming. extra egg', link: 'jungwon', notes: 2, then: [{ from: 'jungwon', t: 'I won.' }] }] },
      { id: 'eqa-parents-r', from: '9/2', to: '9/20', thread: 'lees', msgs: [
        { from: 'jaesang-runners', t: 'Your mother and I walked to the fountain. We saw the girl from your class with the bow.' }, { from: 'solji-runners', t: 'yukari!! she bowed to us. your father bowed back too low' }
      ], reply: [{ t: 'dad, the bow', link: 'parents-runners', notes: 2, then: [{ from: 'jaesang-runners', t: 'I am learning.' }] }, { t: "she's my best friend here", link: 'parents-runners', notes: 2, then: [{ from: 'solji-runners', t: "then she's coming to dinner ♡" }] }] },
      { id: 'eqa-parents-r-2', from: '1/5', to: '2/10', thread: 'lees', msgs: [
        { from: 'jaesang-runners', t: "Your mother laughed at breakfast. At something Junpei said. I don't know what it was." }, { from: 'jaesang-runners', t: 'Thank him for me.' }
      ], reply: [{ t: "i'll thank him", link: 'parents-runners', notes: 3, then: [{ from: 'jaehyun', t: 'It was about eggs. It doesn\'t matter. She laughed.' }] }, { t: 'thank him yourself, dad', link: 'parents-runners', notes: 3, then: [{ from: 'jaesang-runners', t: '...Alright.' }] }] },
      { id: 'eqa-parents-s', from: '9/6', to: '9/20', thread: 'leehouse', msgs: [
        { from: 'haechan', t: 'appa found the konbini. he has been in the konbini for 40 minutes' }, { from: 'haechan', t: 'he is reading the back of every onigiri' }
      ], reply: [{ t: 'tell him tuna mayo', link: 'parents-strangers', notes: 2, then: [{ from: 'taesang-strangers', t: 'Bought.', img: 'tp-equinox-snacks' }] }, { t: 'let him read', link: 'parents-strangers', notes: 2, then: [{ from: 'haechan', t: "he's on the sandwiches now. we live here now" }] }] }, // Dec 13 2026 (wiring)
      { id: 'eqa-parents-s-2', from: '1/5', to: '2/12', thread: 'leehouse', msgs: [
        { from: 'miyeon-strangers', t: 'Your hair is in your eyes.' }, { from: 'miyeon-strangers', t: 'Come. I have a pin.' }
      ], reply: [{ t: 'coming, eomma', link: 'parents-strangers', notes: 3, then: [{ from: 'haechan', t: "she's already holding the pin. she's been holding it since she typed" }] }, { t: 'i like it in my eyes', link: 'parents-strangers', notes: 2, then: [{ from: 'miyeon-strangers', t: 'No.' }] }] },
      { id: 'eqa-parents-h', from: '9/5', to: '9/20', thread: 'kims', msgs: [
        { from: 'kim-mom', t: 'Your father says the shrine has a sign about foxes. He will not tell me what it says.' }, { from: 'kim-dad', t: 'It says do not feed the foxes.' }, { from: 'kim-mom', t: 'Why wouldn\'t you tell me that.' }
      ], reply: [{ t: 'dad, were you feeding the foxes', link: 'parents-hoax', notes: 2, then: [{ from: 'kim-dad', t: 'One fox. Once.' }] }, { t: '(Laughing.)', link: 'parents-hoax', notes: 1, then: [{ from: 'kim-mom', t: 'Do not encourage him.' }] }] },
      // Dec 29 2026 (Kat): bring nana (Junkyu gets his walk back)
      { id: 'eqa-nana-walk', from: '9/9', to: '9/21', slot: 'early', thread: 'kims', msgs: [
        { from: 'kim-dad', t: 'Junkyu was at the dormitory door at 6:25 for the six-thirty walk. Shoes on. With a list.' }, { from: 'kim-mom', t: 'He cried on the dog. The dog allowed it.' }
      ], reply: [{ t: 'let him hold the lead', link: 'parents-hoax', notes: 2, then: [{ from: 'kim-dad', t: 'He holds it with both hands.' }] }, { t: 'who walks who', link: 'parents-hoax', notes: 1, then: [{ from: 'kim-mom', t: 'The small white one walks all three of them.' }] }] },
      { id: 'eqa-jaehyun', from: '11/28', to: '12/20', slot: 'early', thread: 'jaehyun', msgs: [
        { from: 'jaehyun', t: '7:16.' }, { from: 'jaehyun', t: "Dad came in at 7:15 and said good morning. In person. I didn't know what to do with my face." }
      ], reply: [{ t: 'did you say it back', link: 'jaehyun', notes: 3, then: [{ from: 'jaehyun', t: 'Eventually. He waited.' }] }, { t: "i'm so glad", link: 'jaehyun', notes: 3, then: [{ from: 'jaehyun', t: 'Me too. Don\'t tell him.' }] }] },
      { id: 'eqa-danielle', from: '8/1', to: '9/10', thread: 'danielle', msgs: [
        { from: 'danielle', t: 'cute that you think i came through with nothing' }, { from: 'danielle', t: 'relax. i like you better here. you have nobody to perform for' }
      ], reply: [{ t: "i'm not performing", link: 'danielle', notes: 2, then: [{ from: 'danielle', t: "i know. that's what's so interesting" }] }, { t: '(Leave it on read.)', silent: true, then: [{ from: 'danielle', t: 'mm. that too' }] }] },
      { id: 'eqa-chenle', from: '8/5', to: '9/20', thread: 'chenle', msgs: [
        { from: 'chenle', t: 'fuuka taught me to listen to the town' }, { from: 'chenle', t: "it's mostly vending machines. one of them hums in A. i love it", img: 'tp-equinox-vending' } // Dec 13 2026 (wiring)
      ], reply: [{ t: 'which one', link: 'fuuka-chenle', notes: 2, then: [{ from: 'chenle', t: "outside the station. don't tell anyone. it's ours" }] }, { t: 'mark would love that', link: 'fuuka-chenle', notes: 1, then: [{ from: 'chenle', t: "he already found it. he's been sitting next to it" }] }] },
      { id: 'eqa-mark', from: '9/1', to: '11/20', thread: 'mark', noFlag: 'dead.mark', msgs: [
        { from: 'mark', t: 'haechan and i played the station piano. four hands' }, { from: 'mark', t: "nobody clapped. it was perfect" }
      ], reply: [{ t: 'next time i want to hear', link: 'mark', notes: 2, then: [{ from: 'mark', t: "thursday. we'll save you the bench" }] }, { t: 'i love that', link: 'mark', notes: 2, then: [{ from: 'mark', t: 'me too. weirdly' }] }] },
      // Sweep 2 (Nov 28): was a 1/12-2/8 window that could say "it snowed" on any dry day; calendar.js now fixes 1/11 as snow.
      { id: 'eqa-dorm-winter', from: '1/11', to: '1/12', thread: 'dorm', noFlag: ['dead.junpei'], msgs: [
        { from: 'junpei', t: 'it snowed. who wants to build a snow koromaru' }, { from: 'ken', t: 'Koromaru is already outside eating it.' }, { from: 'junpei', t: 'he is building HIMSELF' }
      ], reply: [{ t: 'coming', then: [{ from: 'akihiko', t: "I'll make the base. Properly." }, { from: 'haechan', t: "it's a snow dog not a gym" }] }, { t: '(Leave it on read.)', silent: true }] },
      // Dec 28 2026 (EQUINOX-ART-TODO 103A-G): seven sent photos from people who never sent one, each with a new text of its own.
      { id: 'eqa-mark-piano', from: '7/12', to: '8/25', slot: 'evening', thread: 'mark', events: ['eqx-piano'], noFlag: 'dead.mark', msgs: [
        { from: 'mark', t: 'there is a piano in the concourse. just sitting there. nobody plays it', img: 'tp-equinox-piano' }, { from: 'mark', t: "my jacket's guarding it. come do chopsticks with me" }
      ], reply: [{ t: 'on my way', link: 'mark', notes: 2, then: [{ from: 'mark', t: "ok. i'll warm it up. it's very out of tune. i love it" }] }, { t: 'you left your jacket?', link: 'mark', notes: 1, then: [{ from: 'mark', t: "it's fine. it's on a break" }] }] },
      { id: 'eqa-jaehyun-steps', from: '9/1', to: '10/10', slot: 'early', thread: 'jaehyun', msgs: [
        { from: 'jaehyun', t: 'Shrine steps. 112.', img: 'tp-equinox-shrine-steps' }, { from: 'jaehyun', t: "Nine times up. Did the last one in socks. Don't ask." }
      ], reply: [{ t: 'why socks', link: 'jaehyun', notes: 2, then: [{ from: 'jaehyun', t: 'Wanted to feel how many there were.' }] }, { t: 'nine??', link: 'jaehyun', notes: 2, then: [{ from: 'jaehyun', t: 'Ten tomorrow.' }] }] },
      { id: 'eqa-cherry-buns', from: '9/20', to: '11/15', slot: 'after', thread: 'cherry', noFlag: 'dead.cherry', msgs: [
        { from: 'cherry', t: 'station bakery does cream buns on thursdays', img: 'tp-equinox-cream-buns' }, { from: 'cherry', t: "reserved one for u. there's a card with ur name on it. i wrote it. don't be weird about it" }
      ], reply: [{ t: 'coming', link: 'cherry', notes: 2, then: [{ from: 'cherry', t: "it has ur name on it. it's legally yours" }] }, { t: 'you have it', link: 'cherry', notes: 1, then: [{ from: 'cherry', t: 'absolutely not. i have my own. i have two' }] }] },
      { id: 'eqa-danielle-bucket', from: '9/15', to: '10/31', thread: 'danielle', events: ['eqx-tanabata'], msgs: [
        { from: 'danielle', t: 'someone left a bucket on the pier', img: 'tp-equinox-bucket' }, { from: 'danielle', t: "i've watched it for twenty minutes. nobody's coming back for it. i respect that" }
      ], reply: [{ t: 'are you ok', link: 'danielle', notes: 2, then: [{ from: 'danielle', t: "i'm wonderful. it's a very good bucket" }] }, { t: '(Leave it on read.)', silent: true, then: [{ from: 'danielle', t: 'mm. the bucket gets it' }] }] },
      { id: 'eqa-eunchae-ice', from: '8/21', to: '9/12', slot: 'after', thread: 'girls', events: ['eqx-stage'], noFlag: LATER, msgs: [
        { from: 'eunchae', t: 'STRAWBERRY', img: 'tp-equinox-shaved-ice' }, { from: 'eunchae', t: "the place by the river does it with condensed milk!! who's coming. i'm on my second" }, { from: 'chaewon', t: 'second??' }
      ], reply: [{ t: 'me!', then: [{ from: 'eunchae', t: 'yay!! window seat!!' }] }, { t: 'save me one', then: [{ from: 'eunchae', t: "can't promise. it's melting. i'm helping it" }] }] },
      { id: 'eqa-chaewon-stamp', from: '10/1', to: '10/28', slot: 'evening', thread: 'girls', events: ['eqx-stage'], noFlag: LATER, msgs: [
        { from: 'chaewon', t: 'got us the back room at the live house. saturdays', img: 'tp-equinox-hand-stamp' }, { from: 'chaewon', t: "the stamp's how they know we're on the list. everyone gets one at the door. i'll be counting" }
      ], reply: [{ t: "i'll be there", then: [{ from: 'chaewon', t: 'six stamps. good' }] }, { t: 'can i just watch', then: [{ from: 'chaewon', t: "you can do the stamping. you're management now" }, { from: 'sakura', t: 'management!!' }] }] },
      { id: 'eqa-jungwon-folders', from: '11/1', to: '11/30', slot: 'after', thread: 'jungwon', msgs: [
        { from: 'jungwon', t: "The guesthouse office. I have finished this year's lost-property log.", img: 'tp-equinox-folders' }, { from: 'jungwon', t: 'I bought two coffees out of habit. One is yours, if you come before it is cold. It is already a little cold.' }
      ], reply: [{ t: 'coming now', link: 'jungwon', notes: 2, then: [{ from: 'jungwon', t: 'I will put it on the radiator.' }] }, { t: 'drink both', link: 'jungwon', notes: 1, then: [{ from: 'jungwon', t: 'I considered it. It felt rude.' }] }] }
    ]
  };
})();
