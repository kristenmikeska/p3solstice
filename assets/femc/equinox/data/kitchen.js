/* Persona 3: Equinox · who stays up (side life, Nov 22 2026; Kat's pick, Nov 16). Late-slot kitchen nights at the dorm, where
   Solar lives all year: on some nights the light's on in the kitchen and one or two of the house are still up, and she can go
   in instead of going to sleep (or go back to bed; the night is spent either way).
   Mechanism: core.js link `lateNights` (header "Late nights"): at most every third night, never on a trip, a full moon, a rest
   night or a night a story scene took the late slot; people rotate night to night; each scene plays once. This file runs after
   the link files and before core.js and appends `lateNights` to the written link objects (never a stub). `kind: 'dorm'` = the
   owner lives at the dorm (links' `lodging`); 'visit' = a guesthouse resident who came over. No `when` = not after a night in
   the Well; `when: 'tartarus'` = only after one.
   Rewards: ♪ toward the owner's next rank from the choices (core.js finishLateNight caps a late night at 2); a second person in
   the room gets { bond: { id: 1 } } on the "go in" branch. Going back to bed gives nothing.
   Deaths: lateNightFits doesn't read `dead.<id>`, so every entry carries `noFlags` for the owner and anyone else on the page who
   can die (Shinjiro, Aigis, Junpei, Mitsuru, Fuuka, Ken, Chenle), and windows close before a possible death where that's
   simpler. Mentions of the dead are ifFlag-guarded.
   Canon echoed (not invented here): Hanni's midnight rota (story-opening 4/12), the mothers' table at the dorm from 1/2
   (parents' ranks 7-10), Yunjin's red grit till 1/20 (her ranks 9-10), Shinjiro's lived path (eqx-shinji-lived), Jungwon's
   door inspection (4/13).
   [INVENTED — confirm]: the dorm fridge stops mid-hum in the red hour and starts again mid-note; Akihiko boils eggs at night for
   the morning run; Junpei's betting book's midnight odds; Aigis warms her hands on tea she doesn't drink; Hyein hems at the
   dining table because the light's better; Fuuka's radio.
   Art (every bg exists):
   // CG: eqx-up-kitchen — the dorm kitchen at 23:59 under the red, Solar and whoever's up at the table, the kettle's steam stopped in the air
   // BG: eqx-dorm-kitchen-redhour (in, art batch 203: KR below) — the dorm kitchen in the Red Hour, the fridge door ajar and dark, steam frozen over the kettle */
(function () {
  const L = id => (window.FEMC_GAME_LINKS || []).filter(l => l.id === id && l.status !== 'stub').pop();
  const add = (id, list) => { const l = L(id); if (!l) return; l.lateNights = [...(l.lateNights || []), ...list]; };
  const K = 'iwatodaidorm-kitchen-night', DR = 'iwatodaidorm-diningroom-night', KR = 'eqx-dorm-kitchen-redhour';
  // BG: eqx-dorm-kitchen-redhour (EQUINOX-ART-TODO 44C; in, art batch 203, Nov 28): KR, painted red. The kitchen visits stay on K
  // until the red comes in, then a { bg: KR } line switches to it (Junpei's kettle, Haechan's ramyeon, Jungwon's tea).
  // A door: the light under it, then go in (the scene) or go back to bed.
  const door = (opener, body, bed) => [
    { n: opener },
    { choose: [
      { t: '(Go in.)', notes: 2, then: body },
      { t: '(Go back to bed.)', then: [{ n: bed || "She stood on the stairs a moment longer, listening to the low voices, and then went back up, and lay awake for a while knowing someone else was awake too, which was nearly the same thing." }] }
    ] }
  ];
  const base = (id, after, until, more) => ({ id, after, until, kind: 'dorm', place: 'Iwatodai Dorm · Kitchen', time: 'Late Night', music: 'night', bg: K, ...more });

  add('junpei', [
    base('eqx-up-junpei-kettle', '4/14', '5/27', { scene: door(
      "There was a light under the kitchen door, and the sound of somebody opening every cupboard in the kitchen one after another, and then a muffled, triumphant *yes.*",
      [
        { n: "Junpei was standing at the counter in a T-shirt and boxer shorts with a cup of instant ramen in each hand and the kettle working itself up to a scream behind him. He looked at her the way a man looks at a witness.", sfx: 'pot' },
        { s: 'junpei', f: 'flustered', t: "This isn't what it looks like. It's exactly what it looks like. I got two. I always get two. One for me and one for whoever comes down. Somebody *always* comes down." },
        { n: "He poured. They sat at the end of the table with the lids weighed down by chopsticks and their phones as timers, and at eleven fifty-nine the fridge stopped humming in the middle of a breath and {!the light went red!} and the steam over the cups stopped where it was, hanging, a little white ghost of steam that wasn't going anywhere.", sfx: 'glitch' },
        { bg: KR },
        { s: 'junpei', f: 'serious', t: "...See, *this* is why I get two. Nobody should wait out the creepy hour with a three-minute noodle on their own." },
        { choose: [
          { t: "Thanks for always getting two.", notes: 1, then: [{ s: 'junpei', f: 'happy', t: "Hey. Somebody's gotta. It's like, my whole thing. Two cups, one dumb guy, zero problems." }] },
          { t: "(Poke the frozen steam.)", then: [{ n: "Her finger went through it. It closed up behind like it had been waiting. Junpei made a noise like a kettle himself and put his whole face in his hoodie, and they laughed until the hour let go." }] }
        ] }
      ]), noFlags: ['dead.junpei'] })
  ]);

  add('hanni', [
    base('eqx-up-hanni-rota', '4/20', '6/25', { bg: DR, place: 'Iwatodai Dorm · Dining Room', scene: door(
      "The dining room light was on. Through the gap in the door she could see Hanni at the long table with the whiteboard propped against the salt shaker and a ruler, and Hyein beside her, asleep, face down on her own folded arms.",
      [
        { n: "Hanni was redrawing next week's rota by hand on a sheet of graph paper before she put it on the board, because the board was public and she wanted it right first. Every midnight split into pairs and threes. Nobody alone. She'd written Hyein's name in a slightly bigger hand than everyone else's, and didn't seem to know she'd done it.", sfx: 'scratch' },
        { s: 'hanni', f: 'neutral', t: "She said she'd help. She lasted four minutes. That's a record." },
        { s: 'hanni', f: 'serious', t: "Thursday's a problem. Everyone's busy Thursday. I keep putting myself in twice and then it's not a rota, it's just me awake all week." },
        { choose: [
          { t: "Put me in Thursday. Both slots.", notes: 1, then: [
            { n: "Hanni looked at her for a moment, then wrote SOLAR on Thursday, in pen, twice, and drew a small box round it so it was official." },
            { s: 'hanni', f: 'happy', t: "Okay. Okay. I'm still going to come check on you." },
            { bond: { hyein: 1 } }
          ] },
          { t: "(Put your jacket over Hyein's shoulders.)", then: [
            { n: "Hyein didn't wake. She burrowed into it. Hanni watched her do it and her face did something tired and unguarded that she put away again almost at once, and she went back to Thursday." },
            { bond: { hyein: 1 } }
          ] }
        ] }
      ]) }),
    base('eqx-up-hanni-hyein', '11/23', '12/20', { rank: 5, scene: door(
      "Water running in the kitchen at half eleven. Not the tap left on: the stop-start of someone being careful.",
      [
        { n: "Hyein was sitting on a chair pulled up to the kitchen sink with a towel round her shoulders, and Hanni was washing her hair for her, in the sink, with a saucepan, a little warm water at a time.", sfx: 'drip' },
        { s: 'hanni', f: 'neutral', t: "She can't do the bath. Not since. {~The water's too—~} it's fine. We're doing it like this. It's fine." },
        { s: 'hyein', f: 'sad', t: "It's so stupid. It's a *bath.*" },
        { ifFlag: 'dead.aigis', then: [
          { n: "Nobody said Aigis's name. Hyein's coat hung on the back of the kitchen door, the square cut out of its back, and all three of them didn't look at it." }
        ], else: [
          { n: "Upstairs, somewhere, Aigis was walking the third-floor corridor on her rounds, and every time the footsteps passed over the kitchen Hyein's shoulders came down a little.", sfx: 'steps-wood' }
        ] },
        { choose: [
          { t: "(Take the saucepan so Hanni can sit down.)", notes: 1, then: [
            { n: "Hanni let her, which she never did, and sat on the counter with her knees up and watched Solar pour the water the way she'd poured it, slow, warm, one hand cupped over Hyein's forehead so none of it went near her eyes. Nobody hurried. The water ran and ran." },
            { bond: { hyein: 1 } }
          ] },
          { t: "It's not stupid. It's water. You're allowed.", then: [
            { s: 'hyein', f: 'neutral', t: "...Okay. Okay. Then I'm allowed. Hanni, do the back again. You missed a bit. You always miss a bit." },
            { bond: { hyein: 1 } }
          ] }
        ] }
      ]) })
  ]);

  add('akihiko', [
    base('eqx-up-akihiko-eggs', '5/1', '7/20', { scene: door(
      "The kitchen light was on, and somebody inside it was counting out loud, under their breath, steadily, in the low voice of a man timing something.",
      [
        { n: "Akihiko stood over a pan of boiling eggs with a stopwatch in one hand and his other hand flat on the counter, in a sleeveless shirt, watching the water like it might try something. Ten eggs. He was boiling ten eggs at eleven at night.", sfx: 'pot' },
        { s: 'akihiko', f: 'neutral', t: "For the run. Six minutes forty. Any longer and the yolk goes gray. Shinji used to say gray yolk was a moral failing." }, // Dec 13 2026 (Kat's answers) (American spelling)
        { s: 'akihiko', f: 'serious', t: "I can't sleep before the clock stops anyway. {_I lie there and wait for it._} So I boil eggs." },
        { choose: [
          { t: "(Take the stopwatch and call the time for him.)", notes: 1, then: [
            { n: "He let her. She called six forty and he had them out and into the cold water in one move, quick, neat, the move of a man who'd done this a thousand mornings, and then he peeled one and handed it to her, still warm, perfect." },
            { s: 'akihiko', f: 'happy', t: "See? Not gray. You've got a good clock in you." } // Dec 13 2026 (Kat's answers) (American spelling)
          ] },
          { t: "You could just lie there with someone.", then: [
            { s: 'akihiko', f: 'flustered', t: "That's— I— the eggs would boil over." },
            { n: "He looked at the pan very hard for the remaining two minutes, ears red." }
          ] }
        ] }
      ]) }),
    base('eqx-up-akihiko-late', '1/21', '2/28', { rank: 6, scene: door(
      "The kitchen light again. Somebody counting under their breath again. It had been a while.",
      [
        { n: "Akihiko was at the stove with the stopwatch and the pan, the same as the summer, but there were only four eggs this time, and he stood with his weight on the counter as if the counting had got heavier." },
        { n: "From the dining room next door came the low murmur of the mothers at their table, the lamp on, as every night since New Year: three women not sleeping, keeping the house." },
        { ifCount: { of: ['dead.shinjiro', 'dead.aigis', 'dead.junpei'], min: 1 }, then: [
          { s: 'akihiko', f: 'sad', t: "I bought ten. Out of habit. I stood in the shop and counted, and {.I put six back..}" }
        ], else: [
          { s: 'akihiko', f: 'sad', t: "I bought four. I don't know why. I stood in the shop and couldn't think who'd want one. {_Everyone's stopped eating breakfast._}" }
        ] },
        { choose: [
          { t: "(Stand beside him until six forty.)", notes: 1, then: [
            { n: "She stood with her shoulder against his arm and they watched the water together until he clicked the stopwatch, and he didn't take the eggs out right away. He just stood there a moment with his hand over hers on the counter.", sfx: 'click' },
            { s: 'akihiko', f: 'neutral', t: "...Okay. Okay. Four's a good number. Four's enough to start with." }
          ] },
          { t: "Make ten. We'll find people to eat them.", then: [
            { s: 'akihiko', f: 'surprised', t: "...Yeah? Yeah. Alright." },
            { n: "He made ten. In the morning every one of them was gone, and nobody owned up, and he looked at the empty bowl for a long time with an expression she would think about for days." }
          ] }
        ] }
      ]) })
  ]);

  add('shinjiro', [
    base('eqx-up-shinjiro-stock', '6/1', '10/19', { rank: 2, noFlags: ['dead.shinjiro'], scene: door(
      "The whole stairwell smelled of bones and onions and something green. There was a light in the kitchen and no sound at all.",
      [
        { n: "Shinjiro was sitting on a stool by the stove with his bad leg out straight and his coat on, watching a stockpot. Not doing anything to it. Just watching it, the way some people watch a fire.", sfx: 'pot' },
        { s: 'shinjiro', f: 'neutral', t: "Stock. Takes all night. You don't leave it. Somebody's gotta skim it." },
        { s: 'shinjiro', f: 'serious', t: "...Hospital, you lie there all night listening to machines. This is better. {_This one I can do something about._}" },
        { n: "He handed her the ladle without looking at her and moved over half a stool's width, which on that stool was a statement." },
        { choose: [
          { t: "(Skim it.)", notes: 1, then: [
            { n: "She skimmed it. He watched her do it with his arms folded and said *gentler* once and *good* once, and the second was worth more than the first was annoying." }
          ] },
          { t: "What's it for?", then: [
            { s: 'shinjiro', f: 'flustered', t: "Whoever's sick this week. Somebody's always sick. Don't make it a thing." }
          ] }
        ] }
      ]) }),
    base('eqx-up-shinjiro-lived', '11/1', '2/28', { rank: 8, flag: 'eqx-shinji-lived', noFlags: ['dead.shinjiro'], scene: door(
      "The kitchen light was on, and the stockpot smell was back. She hadn't known how much she'd been waiting for it until it was there.",
      [
        { n: "He was on the stool again. Thinner. A cane hooked over the back of the next chair that he didn't use when anyone was looking. Strings of persimmons hung in the kitchen window, peeled and drying in rows, orange going dark, like lanterns somebody had let go out slowly on purpose." },
        { s: 'shinjiro', f: 'neutral', t: "Hoshigaki. You hang 'em, you squeeze 'em every few days so they go soft. Takes weeks. You gotta be around for it." },
        { s: 'shinjiro', f: 'serious', t: "{....So I'm around for it..}" },
        { choose: [
          { t: "(Squeeze one, very gently, the way he shows you.)", notes: 1, then: [
            { n: "His hand came over hers to show her the pressure, rough and warm, and stayed a second after she'd got it, and then went back to his own knee like it had never been anywhere." }
          ] },
          { t: "You'd better be.", then: [
            { s: 'shinjiro', f: 'flustered', t: "Yeah, yeah. Skim the pot." }
          ] }
        ] }
      ]) })
  ]);

  add('yunjin', [
    base('eqx-up-yunjin-tea', '5/15', '8/20', { scene: door(
      "The back door clicked at twenty past eleven, and claws on the kitchen tiles, and someone saying *shh, shh* to a dog who was already being very quiet.",
      [
        { n: "Yunjin was back from walking Koromaru, cheeks red from the wind off the bay, and she was boiling barley tea in the little pan because she said the kettle made it taste like a kettle. Koromaru had already lain down across the doorway, the way he did, facing out.", sfx: 'pot' },
        { s: 'yunjin', f: 'neutral', t: "He likes the river at night. He stops at every gate. He's counting them, I think." },
        { s: 'yunjin', f: 'serious', t: "I sing to him on the way back. Don't tell anyone. He doesn't mind that my voice is wrecked. He's the only one I let hear it like this." },
        { choose: [
          { t: "Sing now. I won't tell.", notes: 1, then: [
            { n: "She sang a few lines into the steam over the pan, low and rough and very sure, and Koromaru's tail thumped once on the tiles without his head turning from the door.", sfx: 'soft' }
          ] },
          { t: "(Sit on the floor and scratch Koromaru's ears.)", then: [
            { n: "He leaned his whole head into her hand and kept watching the door. Yunjin poured three cups. She put the third on the floor by his nose and he ignored it with great dignity." }
          ] }
        ] }
      ]) }),
    base('eqx-up-yunjin-grit', '12/23', '1/19', { rank: 5, scene: door(
      "The tap in the kitchen was running at a quarter to midnight. It had been running a while.",
      [
        { n: "Yunjin was at the sink scrubbing her hands with the nail brush, both palms, hard, under water too hot to stand. The water ran off them faintly red. Not blood. Something gritty and fine, like brick dust, that wouldn't come out of the lines of her hands.", sfx: 'drip' },
        { s: 'yunjin', f: 'sad', t: "It doesn't come off. I've been doing this twenty minutes. {~It doesn't come off, Sol.~}" },
        { n: "Through the wall a lamp was on in the dining room. Somebody in there turned a page.", sfx: 'page' }, // Dec 13 2026 (review) (plays from 12/23; the mothers' table is nightly from 1/2)
        { choose: [
          { t: "(Turn the tap off and dry her hands in a towel, gently.)", notes: 1, then: [
            { n: "She let Solar do it. Her hands were raw and shaking and the red was still in every line of them, and Solar held them in the towel and didn't look at the red, only at her." },
            { s: 'yunjin', f: 'neutral', t: "...Okay.{|} Okay.{|} I'll stop. I'll stop for tonight." }
          ] },
          { t: "Then leave it. Let it be there. I'll hold them anyway.", then: [
            { n: "Yunjin looked at her for a long time. Then she held both red hands out, palms up, and Solar took them, grit and all, and held them until the clock stopped." }
          ] }
        ] }
      ]) })
  ]);

  add('hyein', [
    base('eqx-up-hyein-hem', '7/1', '9/15', { bg: DR, place: 'Iwatodai Dorm · Dining Room', scene: door(
      "The dining room light was on at half eleven, and a radio very low, and the small sharp sound of scissors.",
      [
        { n: "Hyein had colonized the whole end of the dining table: a pincushion shaped like a tomato, chalk, a tape measure, a pile of somebody's school trousers with the hems let down. She said the light in here was better than in her room. It was the same light. She just didn't like her room at this hour." }, // Dec 13 2026 (Kat's answers) (American spelling)
        { s: 'hyein', f: 'happy', t: "Junpei's. All of them. He keeps putting his heel through them. I said I'd do them if he stopped telling people I'm his seamstress. He said *tailor.* That's worse." },
        { s: 'hyein', f: 'neutral', t: "Hold this? Just pinch it. There. Don't move." },
        { choose: [
          { t: "(Hold the hem very still while she pins it.)", notes: 1, then: [
            { n: "She pinned it, quick and exact, and her shoulder pressed against Solar's while she worked, and she started humming without noticing, and Solar held the hem and didn't move, and didn't want to." }
          ] },
          { t: "Your room's the same light.", then: [
            { s: 'hyein', f: 'flustered', t: "...It's not the same *company.*" }
          ] }
        ] }
      ]), noFlags: ['dead.junpei'] })
  ]);

  add('haechan', [
    base('eqx-up-haechan-fridge', '4/16', '9/22', { scene: door(
      "The kitchen was dark, but the fridge door was open, and the light from it lay across the floor in a long cold slab with a shadow in the middle of it.",
      [
        { n: "Haechan was crouched in front of the open fridge eating cold rice out of the pot with a spoon, in a T-shirt she was fairly sure was Junpei's, lit up blue-white from inside like an apparition. He didn't even startle." },
        { s: 'haechan', f: 'smirk', t: "You didn't see this. This is the night version of me. {.He doesn't exist in daylight..}" },
        { s: 'haechan', f: 'neutral', t: "Both of me grew up eating standing up. This one's trying crouching. It's a step." },
        { choose: [
          { t: "(Crouch down next to him and hold out a hand for the spoon.)", notes: 1, then: [
            { n: "He looked at her hand. Then he gave her the spoon, and the pot, and sat back on the cold tiles with his arms round his knees and watched her eat his rice in the fridge light, with an expression that wasn't a smirk at all." }
          ] },
          { t: "Close the door. You're letting the cold out.", then: [
            { s: 'haechan', f: 'happy', t: "That's the most mom thing anybody's ever said to me. Do it again." }
          ] }
        ] }
      ]) }),
    base('eqx-up-haechan-ramyeon', '12/22', '2/16', { rank: 5, scene: door(
      "Somebody in the kitchen was cooking ramyeon at a quarter to midnight with the extractor fan on and the light off, which was the most Haechan thing she could imagine.",
      [
        { n: "He was at the stove in the dark with the pot, two packets, an egg cracked in at the last minute the way he liked it, and the blue gas flame lighting his face from underneath. He didn't turn round. He'd already put out two pairs of chopsticks.", sfx: 'crack' },
        { ifAfter: '1/2', then: [
          { n: "Through the wall the mothers' lamp was on. He'd turned the extractor fan up so they wouldn't have to hear him, or so he wouldn't have to hear them, and he didn't say which." }
        ] },
        { s: 'haechan', f: 'serious', t: "Can't sleep before it. Can't sleep after it. So, ramyeon in between. That's the system." },
        { s: 'haechan', f: 'neutral', t: "Eat from the lid. That's the rule. It tastes better off the lid, everyone knows this." },
        { choose: [
          { t: "(Eat off the lid, standing, shoulder to shoulder at the stove.)", notes: 1, then: [
            { ifRomance: 'haechan', then: [
              { bg: KR },
              { n: "At midnight the gas flame froze blue and still under the pot and he kissed her in the red with the taste of it on both of them, unhurried, like they had the whole stopped hour, which they did.", sfx: 'glitch' }
            ], else: [
              { bg: KR },
              { n: "At midnight the gas flame froze blue and still under the pot, and he looked at it, and then at her, and said *well, it'll stay warm, at least,* and it did.", sfx: 'glitch' }
            ] }
          ] },
          { t: "What happens after? When you can't sleep after it?", then: [
            { s: 'haechan', f: 'sad', t: "...{.I come and check your door..} It's shut. I go back. That's the rest of the system." }
          ] }
        ] }
      ]) })
  ]);

  add('aigis', [
    base('eqx-up-aigis-watch', '8/1', '11/21', { noFlags: ['dead.aigis'], scene: door(
      "The kitchen light was on and there was no sound at all, which in this house meant Aigis.",
      [
        { n: "She was sitting at the kitchen table in the exact center of her chair with a cup of green tea in front of her, both hands round it. She did not drink tea. She sat facing the back door." }, // Dec 13 2026 (Kat's answers) (American spelling)
        { s: 'aigis', f: 'neutral', t: "I am on watch. Hanni's rota has me on Tuesdays. I have assigned myself the other nights also. Nobody has objected, as nobody is awake to object." },
        { s: 'aigis', f: 'serious', t: "The tea is for my hands. I have read that people warm their hands on cups at night. I cannot feel it. I wanted to know what the shape of it was." },
        { choose: [
          { t: "(Sit across from her and put your hands round the cup over hers.)", notes: 1, then: [
            { n: "Aigis looked at their four hands on the cup for a long time." },
            { s: 'aigis', f: 'happy', t: "...I still cannot feel the heat. But now I know the shape. It is this shape. Thank you. I will remember the shape." }
          ] },
          { t: "Is anything out there?", then: [
            { s: 'aigis', f: 'serious', t: "Not tonight. {!Something knocked on the gate post at 22:14!} and then did not knock again. I logged it. You may go to sleep. I am here." }
          ] }
        ] }
      ]) })
  ]);

  add('ken-koromaru', [
    base('eqx-up-ken-milk', '8/17', '10/31', { scene: door(
      "The microwave beeped three times in the kitchen, very quietly, the way you'd make it beep if you'd taped a bit of cloth over the speaker.",
      [
        { n: "Ken was standing on a chair to reach the honey on the top shelf, in his pajamas, with a mug of warm milk going cold on the counter and Koromaru sitting directly underneath the chair as a precaution.", sfx: 'creak' },
        { ifAfter: '8/28', then: [{ n: "Nana had followed him down. He was lying across the kitchen doorway, so that the only way out was over him." }] }, // Dec 29 2026 (Kat): bring nana
        // Dec 13 2026 (Kat's answers) (American spelling)
        { s: 'ken', f: 'flustered', t: "I'm not— this isn't because I'm scared. I'm in sixth grade. I just woke up and then I couldn't stop thinking about the gate fire." },
        { s: 'ken', f: 'sad', t: "Do you think they found it? Mom and... everybody? It was a small fire. I keep thinking it should've been bigger." },
        { choose: [
          { t: "Every gate on the street had one. They'll have found the way.", notes: 1, then: [
            { s: 'ken', f: 'happy', t: "...There were a lot. I counted eleven. That's a lot of runway." },
            { n: "He climbed down with the honey and put too much in, and drank it at the table with his feet not quite reaching the floor, and Koromaru put his chin on Ken's knee until the mug was empty." }
          ] },
          { t: "(Get your own mug and sit with him till he's sleepy.)", then: [
            { n: "They drank warm milk with honey in it at the kitchen table at half eleven and talked about nothing, baseball and the cafeteria and whether Koromaru dreamed in color, until Ken's eyes started to close in the middle of his own sentences." } // Dec 13 2026 (Kat's answers) (American spelling)
          ] }
        ] }
      ]) })
  ]);

  add('yukari', [
    base('eqx-up-yukari-letter', '9/25', '12/20', { bg: DR, place: 'Iwatodai Dorm · Dining Room', scene: door(
      "The dining room lamp was on. Yukari's pink pen was going steadily, and every so often it stopped, and there was the sound of a page being torn out.",
      [
        { n: "She had a writing pad and a pile of crumpled pages beside her elbow and her hair tied up in the way that meant business. The top of the page said *Mom,* and then nothing, and then a lot of crossing out.", sfx: 'page' },
        { s: 'yukari', f: 'sad', t: "Your parents came. All six of them came through a *door,* Sol, and they're here, in this town, and mine is somewhere in Tokyo not knowing any of this is happening. And I'm glad. {_I'm *glad.*_} She's safe. I just..." }, // Dec 13 2026 (review) (plays from 9/25: the mothers are gone and the fathers leave the boarding house)
        { s: 'yukari', f: 'serious', t: "I'm writing to tell her I'm okay. Which I am. Which is a lie. Which is why I keep tearing it up." },
        { choose: [
          { t: "Then tell her you're not okay. And that you have people.", notes: 1, then: [
            { n: "Yukari looked at her. Then she wrote, quickly, before she could stop herself, three lines, and turned the pad face down on the table and put her hand flat on top of it, like holding something under.", sfx: 'set-down' },
            { s: 'yukari', f: 'neutral', t: "...I'm not reading it to you. But thanks. That's what I wrote." }
          ] },
          { t: "(Sit with her and smooth out the torn pages one by one.)", then: [
            { n: "They were all the same first line. *Mom, I'm fine.* Eleven times. Yukari watched her smooth them flat and stack them, and then she laughed, wetly, and took the stack and put it in the envelope too." }
          ] }
        ] }
      ]) })
  ]);

  add('mitsuru', [
    base('eqx-up-mitsuru-letters', '9/25', '11/15', { bg: DR, place: 'Iwatodai Dorm · Dining Room', events: ['eqx-equinox'], scene: door(
      "The dining room light. The fountain pen. A sound Solar remembered from last year, from another long night at this table: Mitsuru writing something by hand that a secretary could have typed.",
      [
        { n: "Three sheets of heavy cream paper, the Kirijo crest pressed at the top. Three envelopes. Three addresses in Mitsuru's upright hand. She'd written the first line on each and then stopped.", sfx: 'page' },
        { s: 'mitsuru', f: 'serious', t: "Their families. The men who were with me on the twenty-third. The Group will send its own letter. Typed. Signed by a department." },
        { s: 'mitsuru', f: 'sad', t: "I knew their names. I knew one of them took his coffee with far too much sugar, and the other two teased him for it. That should be in the letter. I can't find the register for it." },
        { choose: [
          { t: "Then write the sugar. That's the register.", notes: 1, then: [
            { n: "Mitsuru sat very still. Then she uncapped the pen and wrote, and kept writing, past the formal line and down the page, and didn't stop until the clock did, and in the red she sat with the pen above the paper and waited for the hour to give her the rest of the sentence.", sfx: 'scratch' }
          ] },
          { t: "(Make her a coffee. Far too much sugar.)", then: [
            { n: "She looked at the cup when Solar set it down. She took a sip. Her mouth twisted, and then her eyes did, and she put the cup down very carefully and pressed the back of her wrist to her mouth for a while.", sfx: 'clink' },
            { s: 'mitsuru', f: 'neutral', t: "{....It's terrible. Thank you..}" }
          ] }
        ] }
      ]) })
  ]);

  add('junpei', [
    base('eqx-up-junpei-odds', '10/24', '12/20', { rank: 4, noFlags: ['dead.junpei'], scene: door(
      "Somebody in the kitchen was doing arithmetic out loud and losing.",
      [
        { n: "Junpei had the betting book open on the table, the spiral notebook with the house's running bets in it, and a calculator, and a lot of crossed-out numbers. He wasn't betting on anything tonight. He was reading old ones.", sfx: 'book-open' },
        { s: 'junpei', f: 'neutral', t: "Midnight odds. I do 'em every night now. Who's up, who's asleep, who's gonna say something stupid at breakfast. I'm usually right about the stupid thing. It's usually me." },
        { ifFlag: 'dead.shinjiro', then: [
          { n: "There was a mug on the drying rack that nobody used anymore. He'd washed it anyway. He'd put it back upside down, the way its owner had, the way you'd leave a house you meant to come back to." },
          { s: 'junpei', f: 'sad', t: "...Had him at two-to-one for the stock-pot thing. Paying out. {_Didn't know who to pay._}" }
        ], else: [
          { s: 'junpei', f: 'happy', t: "Had Shinji at two-to-one for making stock at three in the morning again. Paid out. Easiest money of my life." }
        ] },
        { choose: [
          { t: "What are the odds on tonight?", notes: 1, then: [
            { s: 'junpei', f: 'serious', t: "Tonight? Tonight everyone makes it to breakfast. Evens. I put my whole allowance on it. Every night. Ain't lost yet." }
          ] },
          { t: "(Write a bet in the book: Junpei says something stupid at breakfast. Sol, 10 yen.)", then: [
            { s: 'junpei', f: 'flustered', t: "That's not a bet, that's a *certainty,* that's *insider trading*—" },
            { n: "He let it stand. In the morning he said something extremely stupid at breakfast, on purpose, and paid out ten yen with a bow.", sfx: 'coins' }
          ] }
        ] }
      ]) })
  ]);

  add('fuuka-chenle', [
    base('eqx-up-navigators', '7/26', '9/22', { // Dec 13 2026 (Kat's answers) (Chenle navigates from 7/26, the Third Hill)
      when: 'tartarus', scene: door(
      "Two laptop fans going in the kitchen at once, after a night in the Well, and two voices disagreeing very politely.",
      [
        { n: "Fuuka and Chenle had the kitchen table covered in printouts of tonight's floors: Fuuka's careful circles, Chenle's arrows, none of them agreeing about where the stairs had been. Chenle was supposed to have gone back to the guesthouse an hour ago.", sfx: 'page' },
        { s: 'fuuka', f: 'serious', t: "The floor plan changes when we're not looking at it. I *know* that's impossible. I've written that it's impossible three times." },
        { s: 'chenle', f: 'neutral', t: "And I keep telling her it's not the floor that changes. It's the counting. {%Something's counting us wrong on the way in.%}" },
        { choose: [
          { t: "(Lay your own memory of tonight's route on top of their maps.)", notes: 1, then: [
            { n: "She traced it with a finger, the turns she remembered, and they both leaned in, and for a moment the three versions lined up, almost, and Fuuka made a small sound like a bell.", sfx: 'chime' },
            { s: 'fuuka', f: 'happy', t: "There. *There.* Three people, one map. I'll draw it again in the morning before it moves." },
          ] },
          { t: "Go to bed, both of you. It'll still be wrong tomorrow.", then: [
            { s: 'chenle', f: 'happy', t: "That's the most comforting thing anyone's said to me in this whole world." }
          ] }
        ] }
      ]) }),
    base('eqx-up-fuuka-radio', '2/19', '3/2', { rank: 5, scene: door(
      "A radio in the kitchen, turned down to almost nothing, between stations.",
      [
        { n: "Fuuka was sitting alone at the kitchen table with a little transistor radio in front of her, turning the dial a hair at a time through the static, listening with her eyes shut, the way she listened in the Well.", sfx: 'glitch' },
        { s: 'fuuka', f: 'sad', t: "I keep thinking I'll hear something. In the static. I hear everyone else all day. In my head. The whole house. I wanted something that wasn't anybody." },
        { ifFlag: 'dead.junpei', then: [
          { n: "The betting book was on the table by her elbow, closed. Nobody had written in it since the eighteenth. Nobody had put it away either." }
        ] },
        { choose: [
          { t: "(Sit with her and listen to nothing.)", notes: 1, then: [
            { n: "They listened to the static together until it was just a sound, like rain, like the sea. Fuuka's hand found Solar's on the table and held it, and her eyes stayed shut, and for a while she wasn't hearing anybody at all except the one who was there." }
          ] },
          { t: "You can stop listening for tonight. I'll listen.", then: [
            { s: 'fuuka', f: 'neutral', t: "...Okay. Wake me if anything's in there." },
            { n: "She put her head down on her folded arms by the radio and was asleep in a minute. Nothing was in there. Solar kept listening anyway." }
          ] }
        ] }
      ]) })
  ]);

  add('jungwon', [
    { id: 'eqx-up-jungwon-doors', after: '5/1', until: '12/20', rank: 3, kind: 'visit', place: 'Iwatodai Dorm · Kitchen', time: 'Late Night', music: 'night', bg: K, scene: door(
      "A knock on the back door at twenty to midnight. Two knocks. Not a wrong-voice knock: knuckles, polite, the way a council president knocks.",
      [
        { n: "Jungwon on the back step with his uniform done up to the collar whatever the month, a torch in one hand. He'd walked over from the guesthouse to check the dorm's doors. He did it some nights, he said, the four doors where the knocks had been in April, front, back, side, the roof." },
        { s: 'jungwon', f: 'serious', t: "All shut. All four. I'd rather know than wonder. Wondering costs more." },
        { s: 'jungwon', f: 'neutral', t: "I'll go back before it stops. I've timed it. Eleven minutes, the way I walk." },
        { choose: [
          { t: "Come in. Have tea. Walk back after.", notes: 1, then: [
            { bg: KR },
            { n: "He looked at his watch. Then he came in and sat at the kitchen table with a cup in front of him, and at midnight his watch kept running in the red while every clock in the house stopped, and he sat across from her listening to it tick, the only clock in the city still going, and didn't seem to mind at all.", sfx: 'tick' }
          ] },
          { t: "(Walk the four doors with him once more.)", then: [
            { n: "Front, back, side, the roof. All shut. At the last one he tried the handle twice, the way she'd seen him check the same thing twice in another life, and then he turned round and looked at her and said, {.*all present,*.} very softly, like a roll call.", sfx: 'handle' }
          ] }
        ] }
      ]) }
  ]);
})();
