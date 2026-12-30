/* Persona 3: Equinox · the flip phone's Voicemail (Nov 28 2026; demo 18 "After midnight", mockups/equinox-ideas/bond-phone.html).
   Read by assets/femc/equinox/phone.js (loaded only by femc-equinox-game.html). Solstice never loads this file.
   Kat's choices: voicemails from links AND from the parents here (a few short ones each), dated, in their own voices, Equinox
   mood (ordinary on top, something under it). Read as transcripts (no audio); sounds and pauses in (parentheses).
   Each entry is a missed call that left a message. It arrives (into the box, and the Calls log as a missed call) on its date,
   at its slot or later, if every gate passes on the day phone.js checks (each field paint and each time the phone opens):
     id        unique, never reused (heard / kept state is saved by id: S.eqxPhone.vm)
     from      speaker id (portrait; config.js faces)        name   how her phone lists them
     link      the Social Link that must be met (and whose rank / romance is read); met: false = no met check (the parents
               arrive by story event instead)
     d         'M/D' first day       slot   first slot that day (early / after / evening)       at   the time it shows ('22:47')
     until     'M/D' last day it can still arrive (after it, never)
     rank      the link's rank at least       romance   true = only on that link's romance route
     flag / noFlag    a story flag set / not set (string or list; dead.<id> and eqx-kept-<id> are read here)
     events / noEvents   story events played / not yet played
   Gates kept (texts.js header): nobody who can die calls after the night they can (shinjiro 10/23, aigis 11/22, cherry /
   mark 1/20, junpei 2/18; noFlag dead.<id> as well); Hanni / Hyein / Minji stop before 1/20 (noFlag eqx-kept-<id>);
   Shinjiro calls from the ward before 5/29; Mrs. Oka is only a kind landlady here, so hers stop 12/20; the parents from the
   morning after the long table (events eqx-three-breakfasts, 8/26); the mothers not between eqx-equinox (9/23) and
   eqx-seams (11/23), and what they leave after it is slightly wrong; the fathers stop before 10/22 (eqx-fathers-go).
   ghost / answer: the Dark Hour's 0:00 call (phone.js "The 0:00 call"). Kat's ruling: it stays just creepy. No scene, no hint,
   never a named voice: static, a breath, silence. answer = what she hears when she picks up (rotating); ghost = the nameless
   voicemail a call she lets ring leaves behind (only listed while the clock isn't counting; it can't be kept or deleted). */
(function () {
  'use strict';
  const L = (from, name, link, extra, list) => list.map(x => ({ from, name, link, ...extra, ...x }));
  const dead = id => ({ noFlag: [`dead.${id}`] });

  window.FEMC_EQX_VOICEMAIL = {
    list: [
      // ── Haechan (steadily there, all year) ──
      ...L('haechan', 'Haechan', 'haechan', {}, [
        { id: 'vm-hc-1', d: '4/12', slot: 'evening', at: '22:47', t: "It's me. You're not picking up, which, fine, you're probably asleep, which is the first smart thing you've done all week. ...I'm not calling for anything. Go back to sleep. Or don't, and call me." },
        { id: 'vm-hc-2', d: '5/19', slot: 'after', at: '17:20', rank: 3, t: "Hey. I'm at the gate. The school one. If you're still inside, I'm out here. If you already left, then I'm just a guy standing at a gate, so. Call me back so I can stop." },
        { id: 'vm-hc-3', d: '7/2', slot: 'evening', at: '23:12', rank: 4, t: "(A long breath out.) Nothing. I just wanted to hear the part where it says your name and then beeps. ...That's weird. Delete this." },
        { id: 'vm-hc-4', d: '10/9', slot: 'evening', at: '21:30', t: "It's cold out. I know you know it's cold out. I'm saying it so you take the jacket. The ugly one. The warm one. That's the whole message." },
        { id: 'vm-hc-5', d: '12/9', slot: 'evening', at: '22:05', romance: true, t: "(A train pulling out behind him.) I'm on the platform, and I'm calling to tell you I'm on the platform, which I'm realizing is a thing people only do when they're... yeah. Okay. Ten minutes." },
        { id: 'vm-hc-6', d: '1/31', slot: 'early', at: '07:05', t: "Wake up. Not in the annoying way. I just want to hear you say something. ...Okay. Text me. A dot is fine." },
        { id: 'vm-hc-7', d: '2/24', slot: 'evening', at: '22:40', romance: true, t: "You fell asleep on the call last night, so technically this is a continuation. Hi. You snore a little. I'm keeping that." }
      ]),
      // ── The dorm ──
      ...L('yukari', 'Yukari', 'yukari', {}, [
        { id: 'vm-yk-1', d: '4/21', slot: 'after', at: '17:40', t: "Hey, it's me. Junpei says you left your umbrella at the station. I have it. You owe me a crepe. A big one." },
        { id: 'vm-yk-2', d: '6/10', slot: 'evening', at: '21:15', rank: 3, t: "It's Yukari. Um. Nothing's wrong. I just walked past your door and the light was off, and it's never off this early, so. ...You're fine. I'm being stupid. Night." },
        { id: 'vm-yk-3', d: '11/3', slot: 'evening', at: '19:10', rank: 5, t: "Are you coming back for dinner? Mitsuru-senpai made us all sit down at the same time, it's a whole thing. There's a plate with your name on it. Literally. She labeled it." }
      ]),
      ...L('junpei', 'Junpei', 'junpei', dead('junpei'), [
        { id: 'vm-jp-1', d: '4/16', slot: 'evening', at: '22:10', t: "Yo! Emergency. Not a real one. Do we have ramen? Asking for me. ...And Koromaru. Mostly me." },
        { id: 'vm-jp-2', d: '7/28', slot: 'after', at: '16:30', rank: 3, t: "Sol. Sol. It's Junpei. The stand by the beach has the blue shaved ice, the one that turns your tongue. I'm buying you one. It's melting. ...It's melted. Never mind." },
        { id: 'vm-jp-3', d: '1/11', slot: 'evening', at: '21:45', until: '2/17', rank: 5, t: "Hey, it's me. I'm not calling about anything. The dorm's just really quiet tonight. Too quiet. Okay, that's a movie line. ...Call me back, okay?" } // Dec 19 2026 (trip audit) (moved off 1/9: that night they're both at the ski lodge)
      ]),
      ...L('akihiko', 'Akihiko', 'akihiko', {}, [
        { id: 'vm-ak-1', d: '4/24', slot: 'early', at: '06:12', t: "It's Akihiko. I'm at the bridge. You said you might run today. ...You didn't say that. I'm going without you." },
        { id: 'vm-ak-2', d: '8/17', slot: 'early', at: '06:05', rank: 3, t: "Akihiko. You weren't at breakfast yesterday either. Eat something. That's not a suggestion." }, // Dec 19 2026 (trip audit) (moved off 8/18: that morning they board the camp bus together)
        { id: 'vm-ak-3', d: '11/16', slot: 'evening', at: '22:20', romance: true, t: "It's me. I don't, uh. I don't really leave these. I wanted to say good night and it felt stupid to text it. ...Good night." }
      ]),
      ...L('mitsuru', 'Mitsuru', 'mitsuru', {}, [
        { id: 'vm-mt-1', d: '4/19', slot: 'after', at: '17:05', t: "This is Mitsuru. Hanni has put you on her rota for Thursday. I've approved it. ...I'd like you to sleep before it, if you can. That's all." },
        { id: 'vm-mt-2', d: '9/6', slot: 'evening', at: '20:40', rank: 4, t: "Mitsuru. I'm calling instead of writing, because I found I didn't want it on paper. Thank you, for today. You needn't call back." },
        { id: 'vm-mt-3', d: '12/12', slot: 'evening', at: '22:30', rank: 6, t: "It's late, and you aren't in your room, and Fuuka says you're safe, so I will trust Fuuka. Come home when you're ready. The door will be unlocked." }
      ]),
      ...L('shinjiro', 'Shinjiro', 'shinjiro', { ...dead('shinjiro'), until: '10/22' }, [
        { id: 'vm-sj-1', d: '5/11', slot: 'evening', at: '21:40', until: '5/28', t: "(A television, low. A cart going past.) ...It's Shinjiro. Aki made me. He's standing right here. ...He left. Okay. The food's bad. That's it." },
        { id: 'vm-sj-2', d: '8/30', slot: 'evening', at: '20:15', rank: 3, t: "You left your pot on the dorm stove with the lid on. It's fine, I turned it off. Don't do that again. ...It smelled good, though." }
      ]),
      ...L('aigis', 'Aigis', 'aigis', { ...dead('aigis'), until: '11/21' }, [
        { id: 'vm-ai-1', d: '5/6', slot: 'evening', at: '20:30', t: "This is Aigis. I am calling to test whether you will answer. You did not. The test is complete. Goodnight, Solar." },
        { id: 'vm-ai-2', d: '10/2', slot: 'evening', at: '23:20', rank: 4, t: "Aigis. I have been standing at the window for some time. Nothing is wrong. I wanted to tell you the moon is very bright, in case you are not looking at it." }
      ]),
      ...L('ken', 'Ken', 'ken-koromaru', {}, [
        { id: 'vm-kn-1', d: '5/2', slot: 'after', at: '17:25', t: "Um, hello, this is Ken Amada. Koromaru found your hair tie. He won't give it back. I'm sorry. He seems really happy about it." },
        { id: 'vm-kn-2', d: '9/19', slot: 'evening', at: '19:50', rank: 3, t: "It's Ken. I got all the homework you helped me with right except one, and the one was my fault. Koromaru says hi. (One bark, very close to the phone.) Nana says hi as well. (A second one, lower, further off, a little late.)" } // Dec 29 2026 (Kat): bring nana
      ]),
      ...L('fuuka', 'Fuuka', 'fuuka-chenle', {}, [
        { id: 'vm-fk-1', d: '4/27', slot: 'evening', at: '22:30', t: "Sorry, wrong button! ...Well, since I called. Goodnight, Solar." },
        { id: 'vm-fk-2', d: '10/16', slot: 'evening', at: '21:05', rank: 4, t: "It's Fuuka. I could tell where you were tonight, a little, the way I can. You were walking slowly. I hope that means you weren't in a hurry, and not the other thing. Call if you like." }
      ]),
      // ── The guesthouse, the harbor, the boarding house ──
      ...L('hanni', 'Hanni', 'hanni', { noFlag: ['eqx-kept-hanni'], until: '1/19' }, [
        { id: 'vm-hn-1', d: '4/14', slot: 'evening', at: '23:05', t: "Hiii, it's Hanni, you're on the rota tomorrow, eleven fifty, bring a blanket, the hallway's freezing. And nobody opens a door. Okay, love you, bye." },
        { id: 'vm-hn-2', d: '9/2', slot: 'evening', at: '22:50', rank: 3, t: "It's me. Hyein's asleep on my floor again and I don't have the heart to move her. Can I borrow your extra pillow? Don't text back, just leave it outside your door. I'll know." }
      ]),
      ...L('hyein', 'Hyein', 'hyein', { noFlag: ['eqx-kept-hyein'], until: '1/19' }, [
        { id: 'vm-hy-1', d: '5/27', slot: 'after', at: '17:10', t: "It's Hyein. Did you take the beach towels? Hanni says it was you. I said it wasn't. Prove me right." },
        { id: 'vm-hy-2', d: '11/9', slot: 'evening', at: '22:15', rank: 4, t: "Hi. It's Hyein. I'm in the laundry room and the dryer keeps stopping by itself at the same minute. It's probably nothing. Can you just stay on the phone while it finishes? ...Oh. You didn't pick up. That's fine. It finished." }
      ]),
      ...L('minji', 'Minji', 'minji', { noFlag: ['eqx-kept-minji'], until: '1/19' }, [
        { id: 'vm-mj-1', d: '5/14', slot: 'evening', at: '19:35', t: "It's Minji. I filmed the sunset off the roof and it came out all red. Every frame. Even the ones that shouldn't. Probably the camera. Want to see?" },
        { id: 'vm-mj-2', d: '8/7', slot: 'evening', at: '22:00', romance: true, t: "Hi. It's me. You don't have to call back. I'm on the roof with the camera off. That's new. I thought you'd want to know." }
      ]),
      ...L('jungwon', 'Jungwon', 'jungwon', {}, [
        { id: 'vm-jw-1', d: '5/2', slot: 'evening', at: '20:55', t: "It's Jungwon. The guesthouse kitchen closes at nine, so if you were planning to come by, it's now or not. ...Now is fine." }, // Dec 13 2026 (Kat's answers) (moved off 4/29, the night Mr. Tanabe is found)
        { id: 'vm-jw-2', d: '9/11', slot: 'evening', at: '23:52', romance: true, t: "It's Jungwon. I'm outside. Don't come down if you're tired. ...I'll wait anyway." },
        { id: 'vm-jw-3', d: '10/30', slot: 'after', at: '16:45', rank: 4, t: "It's Jungwon. Your class notes are in my bag. I copied them twice, in case one goes missing. Things do, here." }
      ]),
      ...L('jihoon', 'Jihoon', 'jihoon', {}, [
        { id: 'vm-jh-1', d: '5/22', slot: 'after', at: '16:50', t: "It's Jihoon. The claw machine at Game Panic moved six inches today. On its own. I'm not saying it's haunted. I'm saying come look at it with me." },
        { id: 'vm-jh-2', d: '7/13', slot: 'evening', at: '23:30', romance: true, t: "Hey. I wrote you something, and then I read it back and it was terrible, so I'm calling instead, which is worse. ...Call me. Don't read anything into the time." }
      ]),
      ...L('cherry', 'Cherry', 'cherry', { ...dead('cherry'), until: '1/19' }, [
        { id: 'vm-ch-1', d: '6/4', slot: 'evening', at: '20:10', t: "Cherry here. Jihoon burnt the toast in your dorm toaster and is pretending he didn't. The smoke alarm is on my side. Call me back so I have a witness." }
      ]),
      ...L('yunjin', 'Yunjin', 'yunjin', {}, [
        { id: 'vm-yj-1', d: '7/5', slot: 'evening', at: '22:30', t: "It's Yunjin. I'm at the harbor. I'm not sad, before you ask. I'm singing at the water, and it's better with someone there who won't clap. Come if you want." }
      ]),
      ...L('mark', 'Mark', 'mark', { ...dead('mark'), until: '1/19' }, [
        { id: 'vm-mk-1', d: '7/10', slot: 'evening', at: '21:50', t: "Hey, it's Mark. Haechan said you'd pick up. You didn't, so either he lied or you're busy. I found the station piano. It's out of tune in a really good way." }
      ]),
      ...L('jaehyun', 'Jaehyun', 'jaehyun', {}, [
        { id: 'vm-jh2-1', d: '9/8', slot: 'early', at: '07:16', rank: 2, t: "It's Jaehyun. Seven sixteen. I'm told I call people at the same time every day. I'm working on it." }
      ]),
      ...L('mrsoka', 'Mrs. Oka', 'mrsoka', { until: '12/20' }, [
        { id: 'vm-ok-1', d: '5/9', slot: 'after', at: '17:00', t: "Good afternoon, child. This is Oka. I have made too much again. Bring whoever is hungry. Bring whoever isn't, too." },
        { id: 'vm-ok-2', d: '11/28', slot: 'after', at: '16:20', rank: 3, t: "Child, it's Oka. I've left a pot of soup on the step for you. Take it in before dark, mind. Soup doesn't like the dark." }
      ]),
      // ── The parents here (from 8/26) ──
      ...L('jaesang-runners', 'Dad · Jaesang', 'parents-runners', { met: false, events: ['eqx-three-breakfasts'], until: '10/21' }, [
        { id: 'vm-js-1', d: '8/30', slot: 'evening', at: '21:00', t: "This is your father. ...Jaesang. I'm told a voicemail needs a reason. The reason is that your mother wants to know if you ate. I've said yes on your behalf. Please make it true." },
        { id: 'vm-js-2', d: '10/5', slot: 'evening', at: '19:15', t: "It's your father. I'm at the fountain. I'm not asking you to come. I'm telling you where I am, in case. ...That's all." }
      ]),
      ...L('solji-runners', 'Mom · Solji', 'parents-runners', { met: false, events: ['eqx-three-breakfasts'] }, [
        { id: 'vm-so-1', d: '9/4', slot: 'after', at: '17:30', until: '9/22', noEvents: ['eqx-equinox'], t: "Hi sweetheart! It's Mom! Is it recording? Your father says it's recording. We found a bakery with the little half moons. I bought too many. Come get some, okay? Love you, love you, bye!" },
        { id: 'vm-so-2', d: '12/1', slot: 'evening', at: '19:30', events: ['eqx-three-breakfasts', 'eqx-seams'], t: "Hi, sweetheart. It's Mom. ...I was going to say something and I've forgotten it. That keeps happening. It's nothing. Come for dinner Sunday. I'll remember by then." }
      ]),
      ...L('taesang-strangers', '아빠 · Taejoon', 'parents-strangers', { met: false, events: ['eqx-three-breakfasts'], until: '10/21' }, [
        { id: 'vm-tj-1', d: '9/1', slot: 'evening', at: '20:00', t: "(Breathing. A baseball game on a television in another room.) 밥. (He hangs up.)" },
        { id: 'vm-tj-2', d: '10/12', slot: 'evening', at: '21:20', t: "(A long pause.) ...Your mother would call. So I'm calling. (The line stays open a while longer. Then it ends.)" }
      ]),
      ...L('miyeon-strangers', '엄마 · Miseon', 'parents-strangers', { met: false, events: ['eqx-three-breakfasts'] }, [
        { id: 'vm-ms-1', d: '8/31', slot: 'evening', at: '19:40', until: '9/22', noEvents: ['eqx-equinox'], t: "Sol-ah. It's Eomma. Did you eat. Don't lie, I'll know. The jar on the porch is ready. Come and take some before your friends find it." },
        { id: 'vm-ms-2', d: '12/5', slot: 'evening', at: '19:05', events: ['eqx-three-breakfasts', 'eqx-seams'], t: "Sol-ah. ...Did you eat. I asked already? I asked already. Good. Then eat again." }
      ]),
      ...L('kim-dad', 'Dad', 'parents-hoax', { met: false, events: ['eqx-three-breakfasts'], until: '10/21' }, [
        { id: 'vm-kd-1', d: '9/7', slot: 'evening', at: '20:20', t: "Solar-ya, it's Dad. I learned two more stations today. That makes six. Jungwon says I'm a natural. I think he was being kind. Call your mother back. She's pretending she isn't waiting." },
        { id: 'vm-kd-2', d: '10/14', slot: 'after', at: '17:00', t: "Solar-ya. It's Dad. I'm at the shrine. Just on my days, you know. I'm not waiting for anything. I just like the bench." }
      ]),
      ...L('kim-mom', 'Mom', 'parents-hoax', { met: false, events: ['eqx-three-breakfasts'] }, [
        { id: 'vm-km-1', d: '8/28', slot: 'after', at: '16:40', until: '9/22', noEvents: ['eqx-equinox'], t: "It's your mother. The landlady gave me ohagi again. I don't like it. I've had six. Come and take the rest so I stop." },
        { id: 'vm-km-2', d: '12/8', slot: 'evening', at: '18:10', events: ['eqx-three-breakfasts', 'eqx-seams'], t: "It's your mother. Don't come by after dark. I mean it. I'll see you in the daytime. ...I love you. Go to bed." }
      ])
    ],

    // What answering the 0:00 call gives her (in turn; never a voice, never a name, nothing to follow).
    answer: [
      "(Static. Under it, very far off, something like rain on a window. Nobody says anything. The line holds exactly as long as she does.)",
      "(A breath. Slow, in and out, close to the mouthpiece. It doesn't speed up when she speaks. It doesn't stop when she does.)",
      "(Silence. Not a dead line: a room. She can hear the room. It sounds about the size of hers.)",
      "(Static, and inside it a tick, like a clock with nothing else to do. Then the tick stops, and the line goes on without it.)",
      "(A hiss that rises and falls the way breathing does. When she says hello, it stops, the way someone stops to listen.)"
    ],
    // The nameless voicemail a 0:00 call she lets ring leaves (in turn).
    ghost: [
      "(Twelve seconds of nothing. Then the sound of a phone being set down on something hard, and left there.)",
      "(Rain against glass. A drip, very close. The message runs to the end and keeps going after the end.)",
      "(Static, thirty-four seconds of it. If she listens long enough, it sounds like the inside of a shell.)",
      "(Someone breathing, slow, the way people breathe when they're trying not to be heard. It doesn't hang up. The box does.)"
    ]
  };
})();
