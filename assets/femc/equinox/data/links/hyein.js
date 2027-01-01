/* Persona 3: Equinox · Hyein Lee (Lovers). Link data for femc-equinox-game.html; replaces her stub in ../links.js (same id).
   Format: link fields in assets/femc/game/core.js ("Links" header), scene lines in assets/femc/game/scene.js.
   Written: ranks 1-8. Rank 1 opens 4/13, a Tuesday, one of her home days; rank 2 opens 4/30, after The Knock, and reads
   her rank-1 flags and Hanni's rank. Rank 3 (from 6/8, shop windows, atrium, dorm front hall and stairs; reads
   eqx-hyein-hanni-cardigan, eqx-hyein-phone-kept) records her ask: tally asks.hyein (+ cakes / choose). Aigis speaks in
   it (the ribbon). Rank 4 (from 7/8, the festival-season shop window, then a yukata fitting in the dorm lounge at night):
   reads eqx-stage (the four girls' measurements), eqx-tanabata (her wish's answered back), asks.hyein (the phone: face up
   and charged / in the drawer / face down), eqx-hunted (she knows the hum from Haechan's tape); she hums the lullaby
   without knowing it. Rank 5 (from 8/18, summer break, the atrium rail at noon, then Solar's room at night): reads
   eqx-festival + eqx-fireworks-girls, eqx-three-breakfasts; at 12:01 p.m. the dead phone rings with *Mom*: asks.hyein yes
   = she answers, two seconds of her home kitchen (eqx-hyein-picked-up), no = she lets it ring, keeping her promise, choose
   = she lets it ring by her own choice (both eqx-hyein-let-ring); she sleeps over; the phone warms at 12:01. Rank 6 (from
   9/13; branches hard on eqx-equinox, also dead.shinjiro): her first shop window, "Are You Home?"; why she never picks up
   (her mother always asks when she's coming home); Chenle texts that a flooded corridor with a door lying in the water has
   opened on the Third Hill: her ask floor, flag eqx-floor-hyein. Her rank 6 (or Hanni's) by 11/22 is §14's Aigis
   condition (story-act4.js eqx-1122 reads ifRank hyein 6 / hanni 6): rank 6 is reachable by ~10/10. Ranks 9-10 to come.
   Rank 7 (from 10/16, her window still "Are You Home?" in October, then the lounge at nine, then the stairs at half eleven;
   reads eqx-1023 + dead.shinjiro (black ribbon / needle through her thumb), dead.aigis (if played late: the coat's cut square),
   eqx-equinox): her own winter coat, blue-black wool lined in persimmon-red silk; Aigis asks to help with the lining and
   sews a tiny A between the shoulders, her "one wrong thing" (this is the back Aigis's hand grabs on 11/22 on the death path);
   Solar tells her about the door in the water (told / kept / tells Aigis instead); she hums the lullaby with idle hands.
   Rank 8 (from 12/5, after 11/22 and the mothers' return 12/1; reads dead.aigis (the coat with the square gone, the frayed
   white ribbon, three latch checks) / else Aigis asked to be asked ("stay right there": was that an ask?), the mothers):
   thread drifts off her fingertips; blouses with a one-piece bias-cut back and front buttons, no seam on the spine, for the
   three mothers; she measures Solji from the front, Solar holds the tape in the air behind her back; Hyein hums and Solji
   asks what the pretty song is; the phone has gone cold since the tree.
   Rank 7 flags: eqx-hyein-aigis-stitch, eqx-hyein-coat-home, eqx-hyein-door-told | -kept | -aigis, eqx-hyein-other-song.
   Rank 8 flags: eqx-hyein-asked-aigis, eqx-hyein-held-tape | eqx-hyein-told-solji, eqx-hyein-cut-right | -own-voice |
   -phone-solar. No new tallies. Nothing reads them yet. Left for 9-10: stay.hyein, the voicemail, the blouses given.
   Rank 2 flags: eqx-hyein-phone-kept, eqx-hyein-hanni-cardigan. Rank 4 flags: eqx-hyein-yukata-navy | -red | -hers,
   eqx-hyein-hum-asked, eqx-hyein-matching. Rank 5 flags: eqx-hyein-picked-up, eqx-hyein-let-ring, eqx-hyein-slept-over.
   Rank 6 flags: eqx-hyein-two-person, eqx-floor-hyein (hook: her ask floor in the Well, §8). No new tallies. Nothing reads
   the cosmetic ones yet. Chenle texts in rank 6.
   Solstice's Hyein (assets/femc/game/links/hyein.js) is shared memory here: everyone remembers that year.
   Flags this file sets: eqx-hyein-dress-keep | eqx-hyein-dress-make (rank 1: what Solar tells her to do with the dress she
   arrived in), eqx-hyein-voicemail (rank 1: Solar listens to the saved message with her). Nothing reads them yet.
   Round 5 (Nov 20): ranks 9-10. Rank 9 (from 12/26, '9: three beds'): the three seamless blouses left on the mothers' beds at dawn, a
   day out, the mothers wearing them at dinner (Solji leans back); flag eqx-hyein-mom-blouse (she'll make her mom one, blue). Rank 10
   (MAX, from 2/5, the mall roof, '10: in my own voice'; reads eqx-kept-hyein (throat scars, ruined voice), eqx-hyein-picked-up,
   dead.aigis): deletes the two-second door voicemail, records 21 seconds "for Mom": "I'm coming home... not because you asked"; the
   eleven-second message's soft end is *Come home soon, okay?* afterMax: blue cloth bought here. Cast kim-mom. [INVENTED] the voice memo,
   the mall roof, the soft line's words. */
(window.FEMC_GAME_LINKS ||= []).push({
  id: 'hyein', name: 'Hyein Lee', short: 'Hyein', arcana: 'Lovers', numeral: '', from: 'Runners', kind: 'searcher',
  world: 'R', romance: null, starts: '4/8', lodging: 'dorm',
  home: { area: 'mall', spot: 'Shop Windows', slot: 'after', days: [0, 2, 4, 6],
          hint: 'Afternoons along the shop windows in Paulownia Mall, judging every mannequin out loud.' },
  approach: "Hyein is in front of a shop window in Paulownia Mall with a paper bag held against her chest in both arms, not judging the mannequin for once, just standing there, and she sees you in the glass and turns around already talking.",
  cast: { chenle: 'Chenle', aigis: 'Aigis', 'solji-runners': 'Solji', 'kim-mom': 'Mrs. Kim' },
  ranks: [
    { after: '4/13', title: '1: what she came in', place: 'Paulownia Mall · Shop Windows', time: 'After School', music: 'city', scene: [
      { bg: 'paulownia-mall' },
      { n: "Hyein was at the shop windows on the second floor, which was where Hyein always was, in front of the same mannequin she'd fought with all last autumn, and the mannequin was wearing something new, and Hyein wasn't saying anything about it." },
      { n: "That was how Solar knew something was wrong before she'd got to the top of the escalator. The mannequin had on a belted trench in a beige so committed it was almost a political position, over a pleated skirt, over tights with a seam up the back, and a year ago Hyein would have been halfway through a speech about it to anyone within thirty feet. Today she was just standing there in her borrowed Gekkoukan blouse and a cardigan Fuuka had lent her, holding a paper bag against her chest in both arms the way you'd hold a cat that didn't want to be held." },
      { n: "She saw Solar in the glass. Her whole face turned on, all at once, like a sign." },
      { s: 'hyein', f: 'happy', t: "{^SOL.^} Oh my God. Perfect. Okay. Don't say anything about the trench, I already know, I've been standing here with it for forty minutes, we've come to an understanding." },
      { s: 'hyein', f: 'serious', t: "I need you for something. It's a fashion thing. It's also not a fashion thing. Come here. Stand here. No. Here, where the light is." },
      { n: "She opened the bag. Inside, folded very carefully, with tissue paper between the folds the way a shop would do it, was a black dress. Thin black silk, a party dress, the kind you'd wear under a coat across a city at eleven at night on the last night of the year, and under it a pair of black tights, folded small, with a ladder running up one leg from the ankle like a crack in ice.", sfx: 'bag' },
      { n: "Solar knew the dress. She'd last seen it on the other side of an ocean, across a room full of people counting down, with Hyein inside it, laughing at something, her hair up, and then she'd seen it a minute after midnight from much closer, because Hyein's hand had been on her wrist, and then Hyein's other hand, and then both of them, and Hyein's voice, saying one word, over and over, very loud, the way she said everything." },
      { n: "{!*No.*!}" },
      { s: 'hyein', f: 'neutral', t: "This is what I came in. You know. On the steps. With the snow." },
      // Nov 27 2026 (Kat): the imported ending keeps surfacing (import-echoes.js)
      { ifFlag: 'eqx-from-runners-cover', then: [
        { s: 'hyein', f: 'serious', t: "I had your hand. In it. Hanni had the other one. We had you first, before anybody. I want that in the dress too, somehow." }
      ] },
      { ifFlag: 'eqx-from-runners-minji', then: [
        { s: 'hyein', f: 'neutral', t: "Minji filmed all of it. I asked her not to show me. She hasn't. She's good like that, in a scary way." }
      ] },
      { ifFlag: 'eqx-from-none', then: [ // Dec 23 2026 (Kat): a fresh start is a chosen one
        { s: 'hyein', f: 'neutral', t: "Hanni says she had you last. I say I did. Neither of us can prove it, so I'm putting it in the dress instead. Whoever wears it was there. That's the rule now." }
      ] },
      { s: 'hyein', f: 'neutral', t: "I haven't washed it. Hanni thinks that's gross. It's not gross, it's dry-clean only, and they don't have my dry cleaner here, and also I don't want to." },
      { s: 'hyein', f: 'sad', t: "It still smells like the party. Cold, and champagne, and that perfume you had on, the one I keep telling you is too old for you. Smell it. No. Don't. Okay, you can." },
      { choose: [
        { t: "(Smell the sleeve.)", notes: 3, then: [
          { n: "She bent her head and breathed in. Cold, under the silk, the clean metal cold of a December night in a city, and something fizzy and sweet gone flat, and under that, faint, almost gone, a perfume she'd stopped noticing on herself years ago. It went in under her ribs and sat there. She straightened up. Hyein was watching her face in the shop glass, very closely, the way you'd watch someone taste something you'd cooked." },
          { s: 'hyein', f: 'sad', t: "Right? It's leaving. Every day it's a bit less. I check." }
        ] },
        { t: "It's not gross.", notes: 2, then: [
          { s: 'hyein', f: 'happy', t: "THANK you. I'm telling Hanni you said so. You're the tiebreaker. You're always the tiebreaker." }
        ] },
        { t: "You kept the tights too?", notes: 1, then: [
          { s: 'hyein', f: 'serious', t: "I keep everything. You know I keep everything. I have a receipt from your first lunch at the dining hall. Don't ask me where. It's safe." }
        ] }
      ] },
      { n: "She folded the tissue back over the silk. Carefully, corner to corner. Her hands were the steadiest thing about her, they always had been; she could pin a hem on a moving person in a moving car. They were steady now. It was the rest of her that wasn't.", sfx: 'cloth' },
      { s: 'hyein', f: 'serious', t: "So here's the fashion thing. I could take it apart. The silk's really good, there's enough of it for a top, a nice one, something you could actually wear here, in April, in daylight, instead of a party dress in a bag. I've been drawing it. I've got three sketches. One of them's genius." },
      { s: 'hyein', f: 'neutral', t: "Or I don't. I leave it. I keep it in the bag, exactly how it is, with the snow-water stain on the hem and the ladder and everything, and I wear it home." },
      { n: "She said *home* the way you'd step on a stair in the dark, not sure it was going to be there." },
      { s: 'hyein', f: 'neutral', t: "And I can't decide. I always decide. I decide in, like, a second, I decide about other people's clothes for fun. And I've been standing here for forty minutes. Tell me what to do. Just this once. I'll do it. I promise I'll do it." },
      { choose: [
        { t: "Keep it the way it is.", notes: 3, flag: 'eqx-hyein-dress-keep', then: [
          { s: 'hyein', f: 'neutral', t: "...Yeah?" },
          { s: 'solar', f: 'happy', t: "It's what you came in. Wear it home." },
          { n: "Hyein looked at the bag in her arms for a long time. Then she nodded, once, the way you'd nod at a doctor, and held it a little tighter, and some knot in her shoulders that Solar hadn't even seen until it went, went." },
          { s: 'hyein', f: 'happy', t: "Okay. Okay. It stays a dress. I'm going to get it a garment bag. A nice one. With a zip. It deserves a zip." }
        ] },
        { t: "Make it into something. Something you can wear here.", notes: 3, flag: 'eqx-hyein-dress-make', then: [
          { s: 'hyein', f: 'surprised', t: "...Really? Okay. Okay. You're right. It's just fabric. It's just really, really good fabric." },
          { n: "She pulled the sketchbook out of her bag one-handed and flipped to the page, and it was the genius one, obviously, a cropped black top with a sharp square neck, and she held it up against the shop glass next to the mannequin's trench like evidence for the prosecution.", sfx: 'page' },
          { s: 'hyein', f: 'happy', t: "I'm going to make it so good. I'm going to make it so good that when I'm wearing it nobody's going to know it used to be anything." },
          { n: "She said it brightly. She said it at a volume meant for the whole second floor. Solar watched her in the glass and thought she might, a little, be talking to the dress." }
        ] },
        { t: "You don't have to decide yet.", notes: 2, then: [
          { s: 'hyein', f: 'serious', t: "Ugh. That's the Hanni answer. That's the most Hanni answer anybody's ever given me." },
          { s: 'hyein', f: 'neutral', t: "...It's a good answer. I hate it. Fine. It stays in the bag. For now. Not forever. For now." }
        ] }
      ] },
      { n: "Then, because one serious thing had never once in her life been enough for Hyein before she had to cover it with ten loud ones, she spun round, and grabbed Solar by both shoulders, and turned her to face the trench in the window." },
      { s: 'hyein', f: 'serious', t: "Okay, now say something about this. Say something mean. I need to hear you be mean to a coat. I've been nice to it for forty minutes and it's doing something to me." },
      { choose: [
        { t: "It looks like it's about to give a weather report.", notes: 3, then: [
          { s: 'hyein', f: 'happy', t: "It DOES. Oh my God. It's giving *light showers in the afternoon.* It's giving *and back to you in the studio.*" },
          { n: "She laughed so loud that a woman coming out of the shop with a bag jumped, and then looked at the trench, and then at the two of them, and then, for some reason, at her own coat, which was also beige, and walked off quite fast." }
        ] },
        { t: "ur so annoying.", notes: 2, then: [
          { s: 'hyein', f: 'laughing', t: "There she is. There she *is*. I missed that. I missed it so much it's embarrassing. Say it again in like a week. Ration it." }
        ] },
        { t: "I like the trench.", notes: 1, then: [
          { s: 'hyein', f: 'surprised', t: "You do *not*." },
          { s: 'solar', f: 'happy', t: "I'd wear it." },
          { s: 'hyein', f: 'serious', t: "Then I've failed. Then the whole year failed. Everything I've ever taught you. Gone. Washed away like a party dress you're not allowed to wash." }
        ] }
      ] },
      { n: "They walked the length of the second floor afterwards, slowly, window to window, Hyein narrating every mannequin like a sports commentator and Solar putting in a word every third window, and it was so much like last autumn that for a minute it wasn't like anything, it was just an afternoon. Hyein's phone was in her cardigan pocket. Not the pink folding one Mitsuru had handed out this week. The other one. The one from home, with its clock stuck on a minute past midnight on the first of January, which still lit up when you touched it and would not, under any circumstances, call anyone.", sfx: 'steps-concrete' },
      { n: "She kept touching it. Through the cardigan, every few windows, with two fingers, the way you'd touch a pocket to check your keys were there." },
      { n: "At the end of the floor, by the rail over the atrium, where the fountain went up and fell down three floors below them, she stopped, and took it out, and looked at the lock screen, and didn't open it." },
      { s: 'hyein', f: 'neutral', t: "Can I tell you a weird thing? You can't make it weird. You have to be normal about it." },
      { s: 'hyein', f: 'neutral', t: "I've got a voicemail on here. From my mom. From, like, the twenty-ninth. She called when I was in the shower and I didn't call back because I was going to call back on the first, after the party. To say happy new year. Properly. Not a text." },
      { s: 'hyein', f: 'sad', t: "So it's just on here. Her saying call me back. I listen to it at night. To go to sleep. It's eleven seconds. She sounds annoyed in it. She's always a bit annoyed. It's the nicest sound I know." },
      { choose: [
        { t: "Can I hear it?", notes: 3, flag: 'eqx-hyein-voicemail', then: [
          { n: "Hyein looked at her for a second, surprised, and then held the phone out between them on the flat of her hand, and pressed play, and they both leaned in over it by the rail with the fountain going under them." },
          { n: "A woman's voice. Warm and quick and a little put out, a voice in the middle of doing three other things, saying Hyein's name the way only one person in the world says your name, with a little lift at the end of it that meant *you, specifically, I'm talking to you*, and then *it's Mom, call me back, why do you never pick up*, and then a pause, and a breath, and something softer, too quick to catch, and then the click.", sfx: 'click' },
          { n: "Eleven seconds. Hyein's lips moved along with all of it, every word, without a sound. Including the soft part at the end. Especially that." },
          { s: 'hyein', f: 'neutral', t: "See? Annoyed." }
        ] },
        { t: "You'll call her back. When we go home.", notes: 2, then: [
          { s: 'hyein', f: 'neutral', t: "Yeah. Obviously. First thing. I'll say sorry I was in the shower for, like, a year." },
          { s: 'hyein', f: 'sad', t: "...She's going to be so annoyed. I can't wait." }
        ] },
        { t: "(Put your hand over hers on the phone.)", notes: 2, then: [
          { n: "She put her hand over Hyein's, over the phone, over the lock screen and its stuck clock. Hyein's hand was cold from the rail. She didn't move it. She stood there with Solar's hand over hers and looked down three floors at the fountain, and didn't say anything for a long time, which was the longest Solar had ever heard Hyein not say anything in daylight." }
        ] }
      ] },
      { s: 'hyein', f: 'neutral', t: "Here's the weird part. You promised to be normal." },
      { s: 'hyein', f: 'neutral', t: "At the house, at home, I'm the door girl. You know that. Someone knocks, I'm up. Pizza, Hanni's Ubers, the girl from downstairs who locks herself out twice a week. I'm up before they've finished knocking. I can't stand it. A knock and nobody going. It makes my whole skin itch." },
      { s: 'hyein', f: 'serious', t: "And on the roof. On Monday. When it knocked." },
      { s: 'hyein', f: 'sad', t: "I wanted to get up, Sol. I wanted to so badly. {%It was so polite.%} It sounded like somebody who'd come a really long way and was trying not to be a bother." },
      { n: "She laughed after she said it, short, embarrassed, and put the phone back in her pocket, and kept her hand on it." },
      { s: 'hyein', f: 'flustered', t: "Which is insane. Obviously. It's, like, an instinct. It's a door-girl instinct. I'm not going to *open* anything. Hanni's literally sleeping across my doorway. She thinks I don't know why. I know why." },
      { choose: [
        { t: "Promise me you won't. Not in the red.", notes: 2, then: [
          { s: 'hyein', f: 'serious', t: "I promise. Obviously. God. Pinky." },
          { n: "She held out her little finger. Solar hooked it. Hyein squeezed, hard, harder than a pinky promise needed, and held on a second too long, and let go, and looked away at the fountain, and said *okay* to nobody, quite quietly.", sfx: 'soft' }
        ] },
        { t: "If it knocks again, wake me. I'll go with you to not open it.", notes: 3, then: [
          { s: 'hyein', f: 'surprised', t: "...To *not* open it. Together." },
          { s: 'solar', f: 'happy', t: "We'll stand there and not open it so hard." },
          { s: 'hyein', f: 'happy', t: "Okay. Okay, that's actually so good. That's a plan. That's a two-person plan. I'll wake you. I'll be so annoying about it." }
        ] },
        { t: "It's not a door-girl instinct. It's because it sounded like somebody.", notes: 1, then: [
          { n: "Hyein went still. Not the way she went still for a hem. The other way." },
          { s: 'hyein', f: 'neutral', t: "...It didn't sound like anybody. It was a knock. {_Knocks don't sound like people._}" },
          { s: 'hyein', f: 'serious', t: "Don't do that. You promised to be normal." },
          { n: "And then she was off again, louder than before, about a shoe in the next window, and Solar let her, and walked beside her, and watched her hand stay on the pocket the whole way to the escalator." }
        ] }
      ] },
      { n: "They took the monorail back. Hyein sat across the aisle with the paper bag on her knees and talked the whole way, about the trench, and a girl on the platform wearing a bucket hat like it was armor, and whether Mitsuru would let her have the old sewing machine again if she asked nicely or only if Hanni asked, and every so often, in the dark window behind Solar's head, Solar saw her stop in the middle of a sentence and look down at her own pocket." },
      { n: "At the dorm, somebody knocked on the front door just as they came up the path. Junpei, locked out, with a bag of konbini chicken, knocking with his elbow because his hands were full.", sfx: 'knock' },
      { n: "Hyein was up the steps and had the door open before he'd finished. She held it for him. She said *you're welcome* before he'd said thank you. Then she stood in the doorway with her hand still on the handle, and looked out past Solar at the street, at the dark coming down over the town toward the river, for one second, two, the way you'd look at a phone that had just stopped ringing." },
      { n: "Then she shut it. Solar heard her check the latch twice." }
    ] },
    { after: '4/30', title: '2: twelve seconds', place: 'Paulownia Mall · Shop Windows', time: 'After School', music: 'city', scene: [
      { bg: 'paulownia-mall' },
      { n: "The trench was gone from the window. Someone had put the mannequin in a sundress, yellow, with a straw bag over one wrist and a pair of sunglasses pushed up on its blank head, and Hyein was standing in front of it with her arms folded and her weight on one hip, and she was talking about it. Out loud. To nobody. At volume." },
      { n: "Solar heard her from the escalator, and something in her chest that had been held tight since the knock let go a notch." }, // Dec 13 2026 (review) (rank can play weeks later)
      { s: 'hyein', f: 'serious', t: "—like, who is she *for*. Who is the yellow sundress for. Is she going to a picnic? Is the picnic in 1994? Is she meeting a man called Gary?" },
      { s: 'hyein', f: 'happy', t: "{^SOL.^} Thank God. Come and look at Gary's girlfriend. I've been alone with her for twenty minutes and I'm starting to respect her." },
      { choose: [
        { t: "She's going to leave Gary. Look at the bag.", notes: 3, then: [
          { s: 'hyein', f: 'happy', t: "She IS. Oh my God, she is. That's a getaway bag. That's a bag with a passport in it. Gary has no idea." },
          { n: "She laughed, loud and too high, and a man coming off the escalator looked round, and she didn't care, and Solar watched her laugh and saw the exact moment where it went on a second longer than the joke, and then stopped, the way a song stops when someone pulls the plug." }
        ] },
        { t: "(Stand next to her. Fold your arms the same way.)", notes: 2, then: [
          { n: "She came and stood beside her and folded her arms and put her weight on the same hip, and they stood there side by side judging the yellow sundress like two critics at an opening, and Hyein's shoulder came over and leaned against hers and stayed." }
        ] },
        { t: "How are you?", notes: 1, then: [
          { s: 'hyein', f: 'neutral', t: "Don't. Not here. Here's for clothes." },
          { s: 'hyein', f: 'neutral', t: "Ask me about the sundress. The sundress I can do." }
        ] }
      ] },
      { n: "She looked all right. That was the trick of it, with Hyein. Her hair was done, really done, pinned up off her neck in a way that had taken half an hour and two of Yunjin's clips; her lip was done; she'd taken one of Fuuka's plain blouses and done something to the collar with a needle and a ribbon so it looked like it cost money. She'd made herself into a girl who was fine. It was beautifully done. Solar had seen her do it to other people a hundred times. She'd never seen her need it this badly herself." },
      { s: 'hyein', f: 'neutral', t: "Hanni's wearing cardigans. It's warm out. She's wearing cardigans buttoned up to here and holding her coffee with her sleeve." }, // Dec 13 2026 (review) (rank can play in May)
      { s: 'hyein', f: 'serious', t: "I'm not stupid. I know what's under it. {.I know I did it..} I don't remember doing it, but I know." },
      { s: 'hyein', f: 'sad', t: "...She thinks I think she fell. So I'm letting her think that. That's what we're doing. That's the system now. Everybody pretending for everybody so nobody has to say it." },
      { choose: [
        { t: "She'd do it again. She'd do it every night.", notes: 3, then: [
          { s: 'hyein', f: 'sad', t: "I know. That's the worst part. That's so much worse than if she was mad." },
          { s: 'hyein', f: 'neutral', t: "...I bought her a thing. A balm. For scars. It's in her drawer. She hasn't said anything. She smells of it at breakfast." }
        ] },
        { t: "You could tell her you know.", notes: 2, then: [
          { s: 'hyein', f: 'serious', t: "And then what? Then she has to talk about it. Then she has to say *it's fine* to my face, and she's so bad at saying it to my face, she gets this little line between her eyebrows." },
          { s: 'hyein', f: 'neutral', t: "No. I'll just be really, really good. For a while. That's how I'll say it." }
        ] },
        { t: "(Don't say anything. Take her hand.)", notes: 2, then: [
          { n: "She took her hand. Hyein let her for exactly as long as it took to blink twice, and then squeezed, hard, and let go, and pointed at the sundress with the same hand, as if that had been the plan all along." }
        ] }
      ] },
      { ifFlag: 'eqx-hyein-dress-keep', then: [
        { n: "She had a garment bag over her arm. Charcoal gray, long, with a zip, the expensive kind from the department store on the third floor. Solar knew without asking what was in it.", sfx: 'bag' },
        { s: 'hyein', f: 'neutral', t: "I got it a zip. Like I said. It deserves a zip." },
        { s: 'hyein', f: 'neutral', t: "I carry it everywhere now. I know. Don't. It's not that I think someone'll take it. It's that I think if I leave it in my room I'll come back and it'll smell like here." }
      ] },
      { ifFlag: 'eqx-hyein-dress-make', then: [
        { n: "She was wearing it. Solar didn't see it at first under Fuuka's cardigan, and then Hyein moved and the cardigan fell open and there it was: the black silk, cut down and made into a top with a sharp square neck, beautifully finished, the seams so neat you couldn't have found them with a magnifying glass. The genius sketch, made real." },
        { s: 'hyein', f: 'happy', t: "Right? Right? I did the whole thing in three nights on Mitsuru's machine. Nobody would ever know it used to be anything." },
        { n: "She said it brightly. And then she put her hand flat on her own chest, on the silk, the way you'd put a hand on a pocket to check your keys were there, and left it there a second too long." }
      ] },
      { ifCount: { of: ['eqx-hyein-dress-keep', 'eqx-hyein-dress-make'], max: 0 }, then: [
        { n: "The paper bag was in her other arm, still, the same one, the tissue paper showing at the top. She hadn't decided. She'd said *for now* and *not forever* and it was still *for now*." },
        { s: 'hyein', f: 'neutral', t: "Don't look at the bag. The bag and I are in a period of reflection." }
      ] },

      { place: 'Paulownia Mall · Atrium', time: 'After School', bg: 'paulownia-atrium', soft: true },
      { n: "They ended up at the rail over the atrium again, where they'd been last time, with the fountain going up and falling three floors down. Hyein put her elbows on the rail. She didn't look at Solar. She looked down at the water." }, // Dec 13 2026 (review) (rank gap isn't fixed)
      { s: 'hyein', f: 'neutral', t: "You know what it said. At the door. You were there after, you heard me say it knew the end." },
      { s: 'hyein', f: 'neutral', t: "I'm not telling you what the end is. Don't ask. I'm not telling anyone. If I say it out loud it'll be in the air, and then it'll be the thing's words and not hers." },
      { s: 'hyein', f: 'sad', t: "...But I haven't played the voicemail since. Not once. I lie there at night and I hold the phone and I don't press it. Because what if it's different now. What if I play it and it's the door's voice." },
      { choose: [
        { t: "Then don't play it.", notes: 2, then: [
          { s: 'hyein', f: 'neutral', t: "That's the Hanni answer again. You keep doing that. It's like she's got a hand up your back." },
          { s: 'hyein', f: 'serious', t: "...I have to, though. I have to know. If I don't know I'll never play it again, and then I won't have her at all. Stay here while I do it. That's all. Just be here." }
        ] },
        { t: "Play it now. I'm here.", notes: 3, then: [
          { s: 'hyein', f: 'neutral', t: "...Yeah. Okay. Yeah. Now, while you're here and it's daytime and there's a fountain." },
          { s: 'hyein', f: 'flustered', t: "If I cry don't look at me. Look at the fountain. Count the coins in it." }
        ] },
        { t: "(Put your arm round her. Let her decide.)", notes: 3, then: [
          { n: "She put her arm round Hyein's shoulders on the rail and didn't say anything. Hyein stood in the arm for a while. Then she reached into her pocket and took out the phone, the one from home, with the clock stuck at a minute past midnight." }
        ] }
      ] },
      { n: "She held it flat on her palm between them over the rail, the way she had before, and pressed play.", sfx: 'click' },
      { n: "The voice. Warm and quick and a little put out, a woman in the middle of three other things, saying Hyein's name with that lift at the end that meant *you, specifically*. *It's Mom, call me back, why do you never pick up.* The pause. The breath. The soft part at the end." },
      { ifFlag: 'eqx-hyein-voicemail', then: [
        { n: "Solar had heard it once, at this rail, and she'd remembered it the way you remember a song: by its length. She knew where the click came. She was waiting for it." },
        { n: "It didn't come. The soft part went on, still too quick to catch, a little longer than it had. And then, after it, before the click, something else." }
      ], else: [
        { n: "Hyein's lips moved with all of it, without a sound, every word, the way they must have moved four hundred times. And then, at the end, they stopped moving, and her face changed, because the voicemail hadn't." }, // Dec 13 2026 (review) (only ~4 months of nights since New Year)
        { n: "The soft part went on a little longer than her lips did. And then, after it, before the click, something else." }
      ] },
      { n: "Very faint. Two small sounds, close together, like a knuckle on wood. Or a phone being put down on a kitchen table. Or nothing; the kind of noise a line makes.", sfx: 'knock-2' },
      { n: "Then the click." },
      { s: 'hyein', f: 'serious', t: "...{!Twelve.!}" },
      { s: 'hyein', f: 'serious', t: "It was eleven. It's always been eleven. I've listened to it four hundred times, Sol, I know it the way I know my own name, it is *eleven seconds*." },
      { s: 'hyein', f: 'sad', t: "And that. At the end. That wasn't there. {~That was never there.~}" },
      // CG: eqx-twelve-seconds — two girls leaning on a mall balcony rail over a fountain, one holding an old phone flat on her palm between them, the other's arm round her shoulders, both looking down at the lit screen.
      { cg: 'eqx-twelve-seconds' },
      { choose: [
        { t: "It's the phone. It's been stuck since New Year's. It's glitching.", notes: 1, then: [
          { s: 'hyein', f: 'neutral', t: "Yeah." },
          { s: 'hyein', f: 'neutral', t: "Yeah, it's the phone. Mitsuru said all our phones are weird. Minji's are weird. It's the phone." },
          { n: "She said it three times, like a girl checking a latch, and Solar let her, and neither of them believed it, and both of them pretended, which was the system now." }
        ] },
        { t: "Give it to me. I'll keep it tonight. You don't have to hold it.", notes: 3, flag: 'eqx-hyein-phone-kept', then: [
          { s: 'hyein', f: 'surprised', t: "...Keep it?" },
          { s: 'solar', f: 'serious', t: "Just tonight. You can have it back at breakfast. It'll still be eleven seconds of her. I'll just be the one holding it." },
          { n: "Hyein looked at the phone on her palm for a long time. Then she put it in Solar's hand, carefully, the way you'd hand someone a baby bird, and folded Solar's fingers over it, and held them folded for a second." },
          { s: 'hyein', f: 'sad', t: "Don't play it. Promise. Don't listen to it without me." },
          { s: 'solar', f: 'serious', t: "I promise." }
        ] },
        { t: "Did you hear the end? The soft part? Is it still the same?", notes: 2, then: [
          { s: 'hyein', f: 'neutral', t: "I'm not telling you." },
          { s: 'hyein', f: 'sad', t: "...It's the same. It's the same words. {%It's just slower.%} Like she's taking her time over them. Like she's got all the time in the world now." }
        ] }
      ] },
      { cg: null },

      { place: 'Iwatodai Dorm · Lounge', time: 'Night', bg: 'iwatodaidorm-livingroom-night-spring', soft: true },
      { n: "That night Hyein sewed. She'd got Mitsuru's old machine set up on the lounge table on a towel, the heavy black one with the gold lettering that Mitsuru had used for exactly one costume in her entire life, and she sat at it in her pajamas with her hair down and a mouthful of pins and fed something through it under the lamp, fast, the needle chattering, her foot on the pedal, not talking.", sfx: 'rattle' },
      { n: "It wasn't anything. Solar sat on the couch with her knees up and watched and couldn't work out what it was going to be. A long strip of plain cotton, a sheet Mitsuru had found in a cupboard, hemmed on both edges, then turned and hemmed again, then turned. Rows and rows of straight stitching, perfectly even, going nowhere." },
      { s: 'hyein', f: 'neutral', t: "It's not anything. Don't ask what it is. I just need my hands to go." },
      { s: 'hyein', f: 'neutral', t: "When I was little and I couldn't sleep my mom gave me her button tin and I'd sort it. By color. Then size. Then sort it again. My hands would go and my head would stop." },
      { n: "She went on stitching. The needle went up and down. Her hands were perfectly steady, the steadiest thing about her; it was the rest of her that wasn't, the shoulders, the jaw, the foot on the pedal going a fraction too hard." },
      { choose: [
        { t: "(Sit on the floor by her chair. Hand her pins when she reaches.)", notes: 3, then: [
          { n: "She slid off the couch and sat on the floor beside the chair with the pincushion in her lap, and every time Hyein's hand came down without looking, she put a pin in it. Hyein didn't say thank you. On the fourth one she took it and then, without looking, put her other hand on top of Solar's head for a second, the way you'd touch a dog lying by your feet, and went on." }
        ] },
        { t: "Make something for Hanni. A cardigan. One that's not hot.", notes: 3, flag: 'eqx-hyein-hanni-cardigan', then: [
          { n: "The needle stopped. Hyein sat with her foot off the pedal and the pins in her mouth and looked at the strip of cotton, and then at Solar, and then took the pins out one at a time and put them back in the cushion." },
          { s: 'hyein', f: 'happy', t: "...Linen. Cropped sleeves. So she can push them up and still be covered. With pockets, she loves a pocket." },
          { s: 'hyein', f: 'serious', t: "You're a genius. Don't tell anyone, it'll go to your head. Get me a pencil." }
        ] },
        { t: "(Watch. Don't talk.)", notes: 2, then: [
          { n: "She watched. She didn't talk. The machine chattered and stopped and chattered, and the lamp hummed, and at some point Yunjin came down for water and stood in the doorway and watched too, and didn't talk either, and went back up.", sfx: 'rattle' }
        ] }
      ] },
      { ifRank: { hanni: 2 }, then: [
        { s: 'hyein', f: 'neutral', t: "There's a bell on my door. On the inside handle. A little one, on a red string." },
        { s: 'hyein', f: 'sad', t: "Hanni thinks I don't know it's there. I heard her tie it on. Four times. She's so bad at knots." },
        { s: 'hyein', f: 'neutral', t: "...I haven't touched it. I go out the door really carefully now, so it doesn't ring. So she can sleep." }
      ] },
      { s: 'hyein', f: 'neutral', t: "Sol. Can I tell you one thing about the end. Not the words. Just one thing." },
      { s: 'hyein', f: 'sad', t: "When she said it. Through the door. It wasn't to the me I am now. It was how she'd say it if I was really little. Like when I had a fever and she'd sit by the bed. Like she'd come a long way to say it to the little one." },
      { s: 'hyein', f: 'serious', t: "And {.I wanted to be the little one so badly..} Just for a second. Just to be the one somebody came a long way for." },
      { choose: [
        { t: "Somebody did come a long way for you. Hanni. Me. All of us.", notes: 3, then: [
          { s: 'hyein', f: 'sad', t: "...I know." },
          { s: 'hyein', f: 'neutral', t: "It's not the same. You know it's not the same. But I know." }
        ] },
        { t: "That's what it wanted you to want.", notes: 2, then: [
          { s: 'hyein', f: 'serious', t: "I know *that*, too. God. I know everything. I know it all and I still lie there holding a phone." }
        ] },
        { t: "(Don't answer. Lean your head on her knee.)", notes: 3, then: [
          { n: "She didn't answer. She leaned her head sideways against Hyein's knee, and Hyein's hand came down and stayed this time, in her hair, and the machine was quiet, and they sat like that under the lamp for a long time, two girls in pajamas in a lounge in the wrong country, and nobody came a long way, and nobody knocked." }
        ] }
      ] },
      { ifFlag: 'eqx-hyein-phone-kept', then: [
        { n: "She slept with Hyein's phone under her pillow, the one with the clock stuck at a minute past midnight. She didn't play it. She'd promised. She lay in the dark with her hand on it." },
        { n: "At some point in the red, for one second, {!it was warm.!} Warm like a hand had been holding it. Then it wasn't. In the morning at breakfast she gave it back, and Hyein took it without a word and pressed it to her chest and then put it in her pocket, and neither of them asked the other how they'd slept." }
      ], else: [
        { n: "When Solar went up at eleven, Hyein was still at the machine. She came down at one, after the red, for water, and Hyein was still there, at the table, with the lamp on and the long strip of cotton finished and folded in a perfect square beside her, and the phone face down on top of it, and her hand on the phone, asleep sitting up." }
      ] }
    ] },
    { after: '6/8', title: '3: one new', place: 'Paulownia Mall · Shop Windows', time: 'After School', music: 'city', scene: [
      { bg: 'paulownia-mall' },
      { n: "The mannequin was in a raincoat. Of course it was; the rains had come, and the whole of Paulownia Mall had gone into rainy-season mode overnight, umbrella stands at every door and a display of clear plastic boots by the escalator arranged in a pyramid like fruit. The raincoat was transparent. Under it the mannequin had on a white slip dress and nothing else, and it was holding a clear umbrella over its blank head, indoors, and Hyein was standing in front of it with her hands on her hips." }, // Dec 13 2026 (review) (rank can play in July)
      { s: 'hyein', f: 'serious', t: "She's wearing a shower curtain. Sol. Look at me. She is wearing a *shower curtain* over a *nightie*, and holding an umbrella *inside a building*, and somebody was paid to do this." },
      { s: 'hyein', f: 'happy', t: "I love her. I've decided. She's insane and I love her. She's the first one all year who looks like she knows what town she's in." },
      { choose: [
        { t: "She's dressed for the red hour. Everything's see-through, nothing's dry.", notes: 3, then: [
          { s: 'hyein', f: 'surprised', t: "...Oh my God. Oh my God, she is. That's so dark. That's the darkest fashion opinion you've ever had." },
          { s: 'hyein', f: 'happy', t: "I'm so proud of you. I'm stealing it. I'm telling Yunjin it was mine." }
        ] },
        { t: "(Hold an imaginary umbrella over your own head. Strike the pose.)", notes: 2, then: [
          { n: "She held an imaginary umbrella over her own head and turned her face to the same blank angle as the mannequin, and Hyein made a noise like a kettle and grabbed her arm and they had to walk away from the window for a minute because a woman with a pushchair was staring." }
        ] },
        { t: "You're in a good mood.", notes: 1, then: [
          { s: 'hyein', f: 'neutral', t: "I'm in a *mood*. Don't call it good, you'll jinx it. It's a mood. I've been in it since breakfast. Let me have it." }
        ] }
      ] },
      { ifFlag: 'eqx-hyein-hanni-cardigan', then: [
        { n: "She was carrying a paper bag again. Not the old one. A new one, from the fabric shop on the first floor, and when Solar looked at it Hyein opened it without being asked and tipped it toward her: linen, oatmeal-colored, folded, with a long row of tiny shell buttons down the front and the sleeves cut short, to the elbow, so you could push them up and still be covered.", sfx: 'bag' },
        { s: 'hyein', f: 'happy', t: "It's done. It's *done*. Pockets. Look at the pockets. She's going to put her hands in them and lose her mind." },
        { s: 'hyein', f: 'neutral', t: "...I'm going to leave it on her futon. Folded. Not say anything. If I hand it to her she'll cry and then I'll cry and then we'll have to talk about why there's a cardigan." }
      ], else: [
        { n: "Her nails were done. Pale green, very glossy, and on the left hand, the ring finger, a tiny white bell painted on, with a red line for a cord. She saw Solar see it and closed her hand." },
        { s: 'hyein', f: 'neutral', t: "Don't. It's a joke. It's my joke. She's going to see it and she's going to know I know, and she won't be able to say anything, and neither will I. That's how we talk now." }
      ] },

      { place: 'Paulownia Mall · Atrium', time: 'After School', bg: 'paulownia-atrium', soft: true },
      { n: "They ended up at the rail again. They always ended up at the rail. The fountain went up and fell three floors down, and somebody's toddler was throwing coins in one at a time with enormous ceremony, and Hyein leaned on her elbows and watched the coins go and didn't say anything for long enough that Solar knew.", sfx: 'coins' },
      { n: "She took the phone out of her pocket. The one from home, the one with the clock stuck at a minute past midnight on the first of January. She didn't play anything. She held it flat on her palm between them and turned it so Solar could see the screen." },
      { n: "The little voicemail icon in the corner had a number on it. A red dot with a *1* in it." },
      { s: 'hyein', f: 'neutral', t: "It's been there since the full moon. The last one. I woke up and it was there." },
      { s: 'hyein', f: 'neutral', t: "It doesn't have signal. It's never had signal, not once since we got here, it doesn't even do the one-bar thing at seven like Hanni's does. It can't *get* a voicemail. And it's got one." },
      { n: "She thumbed into the list. Two entries. The old one, *Mom*, *12/29*, *0:11*, which was the number it had always said even when it played twelve. And above it, new, bold, unplayed." },
      { n: "{!*Mom.*!} *12:01 AM.* *0:02.*" },
      { n: "Two seconds. Timed at the minute the clock had stopped. Solar looked at it and something cold and small went down the back of her neck and sat at the base of her spine, and she didn't let it reach her face." },
      { s: 'hyein', f: 'serious', t: "I haven't played it. I'm not going to play it. Don't ask me to and don't ask me not to." },
      { s: 'hyein', f: 'sad', t: "Two seconds, Sol. What do you say in two seconds. {.*Hyein-ah.*.} That's two seconds. That's exactly two seconds. I've timed it. I've said it to myself in the mirror with a stopwatch like a crazy person." },
      // CG: eqx-one-new — a girl's hand holding an old smartphone flat on her palm over a mall balcony rail, the screen showing a voicemail list with one unplayed message, a fountain blurred far below.
      { cg: 'eqx-one-new' },
      { ifFlag: 'eqx-hyein-phone-kept', then: [
        { s: 'hyein', f: 'neutral', t: "You said it was warm. That night you kept it. You thought I didn't hear you say it at breakfast, under your breath, to Hanni. *It was warm for a second.*" },
        { s: 'hyein', f: 'sad', t: "...It's warm every full moon now. I sleep with it on my chest and {_at twelve it gets warm_}, like a hand, for a second. That's when it came. The second time it got warm, it came." }
      ] },
      { cg: null },
      { choose: [
        { t: "Give it to me. I'll put it somewhere you can't reach in the night.", notes: 2, then: [
          { s: 'hyein', f: 'neutral', t: "No." },
          { s: 'hyein', f: 'sad', t: "...Sorry. No. It's the only thing I've got of hers. Even if one of the things on it isn't her. I'm not giving her to anybody, even you." }
        ] },
        { t: "(Put your hand over the phone. Over hers.)", notes: 3, then: [
          { n: "She put her hand over Hyein's, over the phone, so the screen was covered, and the red dot with it. Hyein let her. Her hand under Solar's was cold, and then it wasn't, and they stood like that at the rail with the fountain going and the toddler throwing coins, and Hyein's breathing slowed down by itself, a breath at a time." }
        ] },
        { t: "Tell Mitsuru. Tell Aigis. Somebody should look at that phone.", notes: 2, then: [
          { s: 'hyein', f: 'serious', t: "And say what? *Hi, my dead phone got a voicemail from my mom, can you put it in a bag and take it away from me?*" },
          { s: 'hyein', f: 'neutral', t: "...Aigis already knows something. She looks at my pocket. When I walk past. Like she can hear it in there." }
        ] }
      ] },

      { place: 'Iwatodai Dorm · Front Hall', time: 'Late Night', bg: 'iwatodaidorm-front-night', soft: true },
      { n: "The dorm at a quarter past eleven, the lounge emptying, somebody's music going upstairs. Hyein did the latch the way she did it every night: down the hall in her slippers, hand on the brass, turn, check, turn back, check. Twice. Then she stood with her forehead nearly on the door for a second, listening, the way you'd listen at a door for someone you'd been told wasn't coming.", sfx: 'latch' },
      { n: "Solar was on the stairs. She'd come down for water and stopped, because she'd seen it before and never this close." },
      { n: "Then Aigis came out of the kitchen. Light, even, every step the same length. She went past Hyein without a word, put her hand on the latch, turned it, checked it, turned it back. Once. Then she looked down at Koromaru, who was lying across the mat with his chin on his paws, and Koromaru thumped his tail once on the boards, and Aigis nodded to him as if he'd signed something." },
      { s: 'hyein', f: 'surprised', t: "...Are you checking my latch?" },
      { s: 'aigis', f: 'neutral', t: "I am checking the latch. It is everyone's latch." },
      { s: 'hyein', f: 'serious', t: "You're checking it *after* me. You're doing a third one. How long have you been doing a third one?" },
      { s: 'aigis', f: 'neutral', t: "Since the twelfth of April. I did not want you to know. It is not a thing you need to carry." },
      { n: "Hyein looked at her. In the low hall light her face went through four things very fast, the way it did, offended and embarrassed and touched and then, last, something softer that she covered by folding her arms." },
      { s: 'hyein', f: 'neutral', t: "Wait there. Don't move. Don't check anything." },
      { cg: 'eqx-ribbon' },
      { n: "She went upstairs and came back with something in her fist, and stood in front of Aigis and held it up: a ribbon. Plain white cotton, the edges hemmed so fine and even you couldn't see the stitches, a long strip cut from the plain sheet she'd sat up hemming at the lounge table one night in the spring and wouldn't say what it was for.", sfx: 'steps-wood' },
      { s: 'hyein', f: 'neutral', t: "Turn around. I'm doing your hair. You've had the same headband since the dawn of time and you deserve a moment." },
      { n: "Aigis turned around. She stood perfectly still in the front hall while Hyein tied the white ribbon into her hair at the back, in a bow, and retied it, and retied it, three times, the way Hanni did knots, until it sat exactly right." },
      { s: 'hyein', f: 'happy', t: "There. Now if I'm ever looking for you in a crowd I'll know which one's you. You're the one with my ribbon. That's how this works." },
      { s: 'aigis', f: 'happy', t: "...Thank you. I will not take it off." },
      { s: 'hyein', f: 'flustered', t: "You can take it off to *wash*, Aigis, my God.", cutin: 'flustered' }, // Dec 12 2026 (Kat): cut-in
      { s: 'aigis', f: 'neutral', t: "I will think about it." },
      // CG: eqx-ribbon — a dim dormitory front hall at night, a girl in pajamas tying a plain white ribbon into the hair of a still, straight-backed blonde girl, a white dog lying across the mat by the front door.
      { cg: null },

      { place: 'Iwatodai Dorm · Stairs', time: 'Late Night', bg: 'iwatodaidorm-stairs-night', soft: true },
      { n: "They sat on the stairs after, the two of them, on the fourth step from the top, which was the one you could see the front door from. Hyein had her knees up in her pajama pants and the phone in her lap, face up. The red dot. The *1*." },
      { s: 'hyein', f: 'neutral', t: "Can I ask you something and you just answer it? Not the Hanni answer. Not the smart answer. Just yours." },
      { s: 'hyein', f: 'neutral', t: "At home it never rings. Her phone. I mean she never calls back. I call and it goes to voicemail and I leave one and she never calls back for like a week, and then it's eleven seconds of *why do you never pick up*. That's my mom. That's what she is at home. She's the voicemail." },
      { s: 'hyein', f: 'sad', t: "Here she's *trying*. Here something's trying so hard. It came all this way. It knows the end of the message. It sat outside my door." },
      { n: "She turned the phone over in her hands. Over. Over." },
      { s: 'hyein', f: 'serious', t: "So if it ever rings. It won't. It can't. But if it does, and it's daytime, and it's her voice, really her, the real one, not the door one, if I can tell, and I'm going to be able to tell—" },
      { s: 'hyein', f: 'sad', t: "So say *pick up*. Two words. That's all I want. I'll keep them. You know I keep everything." },
      { choose: [
        { t: "If it's really her, pick up. She's your mom.", notes: 3, tally: { cakes: 1, 'asks.hyein': 'yes' }, then: [
          { n: "Hyein's whole face opened. She didn't cry. She put both arms round her knees and her forehead on them and made a sound like laughing, muffled, and when she lifted her head again she looked lighter than Solar had seen her since New Year's, as if someone had untied something heavy from her ankle." },
          { s: 'hyein', f: 'happy', t: "...Okay. Okay. Thank you. {.*Pick up.*.} Got it. Keeping it. I'm going to be so careful, I promise. I'll know. I'll know if it's her." },
          { n: "She went up to bed with the phone held against her chest in both hands. Solar sat on the fourth step from the top for a long time after, looking at the front door, the brass latch checked three times, the dog across the mat, and she couldn't work out why she'd said the kindest thing she could think of and felt, the moment it was out, like she'd left a window open in a house she couldn't get back to." }
        ] },
        { t: "Don't. Not that phone. Not any voice, not any door. Promise me.", notes: 2, tally: { 'asks.hyein': 'no' }, then: [
          { s: 'hyein', f: 'serious', t: "You don't get to—" },
          { n: "She stopped. She looked at Solar's face. Whatever she saw on it made her close her mouth, and look down at the phone, and nod, once, the way you'd nod at a nurse." },
          { s: 'hyein', f: 'neutral', t: "...Okay. Fine. I promise. Not that phone." },
          { s: 'hyein', f: 'sad', t: "That's the system, right? Everybody promising everybody. I'll be so good. I'll be so, so good." },
          { n: "She went up without saying goodnight, and Solar heard her door, carefully, the way she shut it now.", sfx: 'door-close' } // Dec 13 2026 (review) (the bell is Hanni's rank 2 (gated at :298))
        ] },
        { t: "I can't answer that for you. It's yours. Whatever you do with her voice, I'll be right there either way.", notes: 2, tally: { choose: 1, 'asks.hyein': 'choose' }, then: [
          { n: "Hyein looked at her for a long time. Solar watched it not be what she'd wanted. Watched her want to be angry about it and not quite manage, the anger going round and round in her like a paper boat in a canal, not sinking, not getting anywhere." }, // Dec 13 2026 (review) (the canal boat is Yukari's link scene)
          { s: 'hyein', f: 'sad', t: "...That's worse. You know that's so much worse. If you'd said yes I could've blamed you." },
          { s: 'hyein', f: 'neutral', t: "Mine. Okay. It's mine. God. Okay." },
          { n: "She looked down at the phone in her lap. At the red dot. She didn't play it. She held her thumb over it for a long moment, and then, slowly, she turned the phone face down on her knee, and put her hand flat on top of it, and left it there." },
          { s: 'hyein', f: 'neutral', t: "Then I'm keeping it. Unplayed. Till I know what I want. That's allowed, right? Not deciding yet. That can be mine too." },
          { s: 'solar', f: 'neutral', t: "That can be yours too." }
        ] }
      ] },
      { n: "At twelve the hall went red, and the hum came up through the floor, and down at the bottom of the stairs Koromaru lifted his head off his paws and looked at the front door, and didn't growl, and didn't put his head back down for the whole of the hour.", sfx: 'glitch' },
      { n: "{_Nothing knocked._} In the morning, at breakfast, Aigis came down with Hyein's white ribbon in her hair, tied in a perfect bow, and sat down in her usual place, and Junpei looked at it, and opened his mouth, and Hyein said *don't* from across the table so fast and so loud that he shut it again, and nobody mentioned the ribbon after that, and Aigis didn't take it off." }
    ] },
    { after: '7/8', title: '4: fitting', place: 'Paulownia Mall · Shop Windows', time: 'After School', music: 'city', scene: [
      { bg: 'paulownia-mall' },
      { n: "The mannequin was in a yukata. Navy, with white morning glories climbing up from the hem, a yellow obi tied in a bow so big and so stiff it looked like it could take off, and somebody had put a paper fan in its blank hand and tilted its blank head as if it were listening to something nice a long way off. The whole second floor had gone like that overnight. Summer festival season. Goldfish on the posters, lanterns in the shop windows, a display of geta by the escalator lined up in pairs like a school photo." },
      { n: "Hyein was in front of it with her arms folded and her weight on one hip, and she wasn't talking. She was looking at the obi the way a mechanic looks at an engine." },
      { ifFlag: 'eqx-bd-hyein-meter', then: [ // Nov 28 2026 (sweep 2): remembered
        { n: "The blue from April was in her school bag. Solar could see the corner of the brown paper sticking out past the zip, gone soft and furred from three months of being carried everywhere, still folded the way the woman at the counter had folded it. Hyein hadn't cut it. She said the first cut was the one you couldn't take back, and she didn't know yet what it was for, and she wasn't going to waste it on something she only liked." }
      ] },
      { s: 'hyein', f: 'serious', t: "It's tied wrong. Sol. The bow. They've tied it like a present. It's not a present, it's a *knot*, it has a whole history, I watched a video about it at three in the morning." },
      { s: 'hyein', f: 'happy', t: "I love her, though. I want to be her. I want to be standing in a window being listened to by something nice a long way off." },
      { choose: [
        { t: "She's waiting for someone who's late.", notes: 3, then: [
          { s: 'hyein', f: 'happy', t: "She IS. Look at the fan. That's a waiting fan. That's a fan you hold when you've been at the shrine gate for twenty minutes and you're pretending you just got there." },
          { s: 'hyein', f: 'neutral', t: "...He's not coming. She knows. She's going to stand there being beautiful at him anyway. Iconic." }
        ] },
        { t: "You could tie it better.", notes: 3, then: [
          { s: 'hyein', f: 'flustered', t: "I could tie it so much better. I could tie it with my eyes shut. I'm going to come back at night and break in and retie it." },
          { s: 'hyein', f: 'serious', t: "Don't put that in the group chat. Mitsuru reads the group chat." }
        ] },
        { t: "(Tilt your head the same way as the mannequin.)", notes: 2, then: [
          { n: "She tilted her head, the same angle, listening to the same nothing, and Hyein looked at the two of them side by side in the glass and made the kettle noise and had to hold the rail." }
        ] }
      ] },
      { n: "She had her sketchbook under her arm, the big one, and a cloth tape measure round her neck like a doctor's stethoscope, the yellow one with the numbers worn off the first twenty centimeters, and Solar knew before she asked that she'd been measuring somebody." },
      { ifEvent: 'eqx-stage', then: [
        { s: 'hyein', f: 'neutral', t: "The girls. At the boarding house. They came through in whatever they were wearing, Sol, in four different rooms' clothes. Chaewon's in somebody's pajama top. Kazuha came through in tights and a school blazer." },
        { s: 'hyein', f: 'serious', t: "So they come to the mall now, and I measure them, by the fountain, in public, like a crazy person. I've got four new pages. I'm making them things. Real things. Things that fit." },
        { s: 'hyein', f: 'sad', t: "...They each wake up with three lives and not one of them came with a coat. That's the part I can't stop thinking about. Three lives and not one coat." }
      ] },
      { s: 'hyein', f: 'neutral', t: "Okay. Here's the thing. Don't make it weird. I want to make you a yukata. For the festival. In August. I've already bought half the fabric so you can't say no, the man at the shop on the first floor knows me now, he calls me *sensei* as a joke and I've decided it's not a joke." },
      { choose: [
        { t: "(The navy one, with the morning glories.)", notes: 3, flag: 'eqx-hyein-yukata-navy', then: [
          { s: 'hyein', f: 'happy', t: "Like her. Like the girl in the window. Okay, but *better*, and tied right. You're going to look like somebody waiting at a gate who's actually going to get met." }
        ] },
        { t: "(The red one, with the goldfish.)", notes: 3, flag: 'eqx-hyein-yukata-red', then: [
          { s: 'hyein', f: 'happy', t: "*Red.* Oh my God. Bold. Loud. I've raised you so well. Red with goldfish and a white obi and you're going to be the only thing anybody looks at all night." },
          { s: 'hyein', f: 'neutral', t: "...Wait. Do you want that? Being the only thing anybody looks at? We can do navy. Navy's a hiding color." }
        ] },
        { t: "You choose. You always know.", notes: 3, flag: 'eqx-hyein-yukata-hers', then: [
          { s: 'hyein', f: 'surprised', t: "...Really? Just like that?" },
          { s: 'hyein', f: 'happy', t: "Okay. Okay, I'm going to choose something you'd never have picked and you're going to love it and you're going to have to say so in front of Hanni. It's going to be green. Don't argue." }
        ] }
      ] },
      { ifEvent: 'eqx-tanabata', then: [
        { n: "On the way down the escalator she said it, not looking at Solar, looking at the goldfish on the posters going past." },
        { s: 'hyein', f: 'neutral', t: "I know what mine said. On the back. At the shrine. Everybody's said it. {%Stay.%}" },
        { s: 'hyein', f: 'sad', t: "I wished for Hanni to sleep in her own bed. That's all. That's what I put on the front, in my nicest writing. And in the morning I went up the steps before school and found mine on the bamboo, and on the back someone had answered it." },
        { s: 'hyein', f: 'serious', t: "That's what it felt like, Sol. Not a word. {!An answer.!} Like I'd asked for something and someone said, sure, sweetheart. If you stay." }
      ] },

      { place: 'Iwatodai Dorm · Lounge', time: 'Night', bg: 'iwatodaidorm-livingroom-night-summer', music: 'tender', soft: true },
      { n: "The fitting was at nine, in the lounge, with the sewing machine on its towel on the low table and the lamp pulled over and every window open because it was high summer and the air in the dorm sat in the rooms like warm water. Hyein had the half-made thing pinned together on a hanger on the curtain rail. Unhemmed, the sleeves only tacked on, a ghost of a yukata in the lamplight.", sfx: 'rattle' }, // Dec 13 2026 (review) (rank can play in August)
      { n: "She put it on Solar over her T-shirt and shorts and stood back and looked, and then came in close and started pinning, and didn't talk, because her mouth was full of pins." },
      { n: "Solar stood very still. Hyein's hands went over her the way they'd gone over the black silk in April, quick and certain, pinch, fold, pin, the cool head of a pin against her collarbone and then gone. Her hands were the steadiest thing about her. They always had been. Up close Solar could smell her shampoo and the chalk off the tailor's chalk and, under it, the faint sour edge of somebody who hadn't been sleeping." },
      { ifChoice: { 'asks.hyein': 'yes' }, then: [
        { n: "The phone was on the low table beside the machine. The one from home. Face up. Plugged into a fat travel adaptor Jaehyun had found her, though it couldn't charge anything that didn't want charging, and its clock still said a minute past midnight on the first of January, and the little red dot with the *1* was still in the corner." },
        { n: "Every few pins Hyein's eyes went to it. Not long. The way you'd check a pot." },
        { s: 'hyein', f: 'neutral', t: "In case. You said I could. If it's her, really her, in the daytime, I'm allowed. So I'm keeping it where I can get to it. That's all." }
      ], else: [
        { ifChoice: { 'asks.hyein': 'no' }, then: [
          { n: "The phone wasn't on the table. Solar noticed that. For three months it had been wherever Hyein was, in a pocket, in a hand, on a pillow; tonight it wasn't anywhere." },
          { s: 'hyein', f: 'neutral', t: "It's in my drawer. Under the sweaters. I promised. I don't even hold it at night now. I hold Hanni's old hoodie instead. It smells like her fruity candle." },
          { s: 'hyein', f: 'sad', t: "I'm being so good. I want that on the record. I'm being *so* good." }
        ], else: [
          { n: "The phone was on the low table beside the machine. Face down. It had been face down, as far as Solar could tell, since the night on the stairs; Hyein turned it over to look at it sometimes, the red dot and the *1*, and turned it back." },
          { s: 'hyein', f: 'neutral', t: "Still not playing it. Still not deciding. It's been a month. I'm the most undecided person in Japan." }
        ] }
      ] },
      { n: "And then she started humming." },
      { n: "Round the pins, through her nose, the way people hum when their hands are busy and their head's gone somewhere else. Not a song from the house speaker. Not anything from the radio. Three notes up, two down, and then a long one, held, that went on past where your breath should have run out." },
      { n: "Solar knew it. She knew it from the bottom of the Well with the sky under her feet in April, and from Mrs. Oka's front room in May with the carp streamers hanging straight in no wind, and from somewhere further back than either, a bed, a dark room, a voice. Every hair on her arms stood up under the cotton." },
      { n: "Hyein went on pinning. Three up. Two down. The long one." },
      { choose: [
        { t: "Hyein. What's that song?", notes: 2, flag: 'eqx-hyein-hum-asked', then: [
          { s: 'hyein', f: 'neutral', t: "Mm? What song?" },
          { s: 'solar', f: 'surprised', t: "You were humming." },
          { s: 'hyein', f: 'surprised', t: "Was I? Oh. I don't know. It's a— my mom used to—" },
          { n: "She stopped, with a pin halfway in. She stood with her hand on Solar's shoulder and the pin in her fingers and her eyes on nothing." },
          { s: 'hyein', f: 'neutral', t: "...No. She didn't. My mom never sang anything. She can't sing. She sings in the car and Dad turns the radio up." },
          { s: 'hyein', f: 'serious', t: "I don't know where that's from. Isn't that weird? It's so in my head. It's like it's been in there forever." }
        ] },
        { t: "(Put your hand over hers. Stop the pin.)", notes: 3, flag: 'eqx-hyein-hum-asked', then: [
          { n: "She put her hand over Hyein's on her own shoulder, over the pin, and Hyein stopped, and the humming stopped with her hands, as if it had been coming out of them." },
          { s: 'hyein', f: 'surprised', t: "What? Did I stick you?" },
          { s: 'solar', f: 'serious', t: "You were humming." },
          { s: 'hyein', f: 'neutral', t: "...Was I? I don't hum. I'm a talker. Ask anyone. I'm a talker, not a hummer." },
          { n: "She took her hand back and looked at it, at her own steady fingers, and put the pin in, very carefully, and didn't hum again, and Solar watched her not hum for the rest of the fitting the way you'd watch somebody not scratch a bite." }
        ] },
        { t: "(Don't say anything. Let her finish.)", notes: 1, then: [
          { n: "She didn't say anything. She stood still and let Hyein pin, and the hum went on, three up, two down, the long one, round and round like a shuttle, and Solar counted it, and it went round eleven times before Hyein ran out of pins and stopped to get more and didn't start it again." },
          { n: "She didn't seem to know she'd been doing it. She came back from the sewing box talking about sleeves." }
        ] }
      ] },
      { ifEvent: 'eqx-hunted', then: [
        { n: "Then Hyein's face changed. All at once, like a light going out in a window. She sat down on the arm of the couch with the pincushion in her lap and her hand flat on her stomach." },
        { s: 'hyein', f: 'sad', t: "...{~That's the tape.~} Isn't it. That's what was on Haechan's tape. Under the hum. That's the bit I couldn't— that's why I was sick." },
        { s: 'hyein', f: 'serious', t: "How is it in my mouth, Sol? {~How is it in my *mouth*?~}" }
      ] },
      { n: "When it was pinned all over she turned Solar round to the black window so she could see herself, a girl in a half-made yukata in a dark pane of glass with the lamp behind her, and stood beside her in the reflection with the tape measure round her neck." },
      { s: 'hyein', f: 'happy', t: "There. See? There you are. You're going to be so pretty I'll have to stand next to you in something ugly so nobody gets hurt." },
      { n: "In the glass, Hyein's reflection smiled {%a second after Hyein did%}. Or Solar thought it did. She looked again, and they were together, both of them smiling, and she put it down to the lamp, and the late hour, and the pins, and didn't say anything.", sfx: 'glitch' },
      { choose: [
        { t: "Thank you. I mean it.", notes: 2, then: [
          { s: 'hyein', f: 'flustered', t: "Ew. Don't mean it at me. Say it like a normal person, with a joke on top." }
        ] },
        { t: "Make yourself one too. We'll match.", notes: 3, flag: 'eqx-hyein-matching', then: [
          { s: 'hyein', f: 'surprised', t: "...Match? Like, twin outfits? Like the girls from my floor who do the matching pajamas at Christmas and I make fun of them?" },
          { s: 'hyein', f: 'happy', t: "...Yeah. Okay. Yeah. Matching. I'll do the obis the same and the fabric different. That's the tasteful way. Hanni gets one too, she's going to cry." }
        ] },
        { t: "(Hug her. Mind the pins.)", notes: 3, then: [
          { n: "She hugged her, carefully, and got stuck anyway, twice, and Hyein shrieked and laughed and pulled them out of her one by one going *hold still, hold still, you're a pincushion, this is your fault*, and Yunjin came to the door to see what the noise was and went away again shaking her head." }
        ] }
      ] },
      { n: "Afterward, upstairs, Solar lay in the dark and didn't sleep, and at some point, very far off, down the river, a long way past the post office, she heard someone humming. Three up. Two down. The long one." },
      { n: "She put the pillow over her head. When she took it off it was quiet, and she couldn't have said, by then, whether she'd heard it outside, or only in herself." }
    ] },
    { after: '8/18', title: '5: twelve-oh-one', place: 'Paulownia Mall · Atrium', time: 'Daytime', music: 'city', scene: [
      { bg: 'paulownia-atrium' },
      { n: "The mall in the middle of August had given up on air. The air conditioning ran so hard it made the glass roof drip on the inside, and the atrium smelled of chlorine from the fountain and sugar from the crêpe stand, and every bench round the water had a grandmother on it fanning a grandchild, and the grandchildren, in a line, had their feet in the fountain, and nobody was stopping them.", sfx: 'drip' },
      { n: "Hyein was at the rail on the second floor. Their rail. Elbows on it, chin on her fists, watching the grandchildren's feet. She had her hair up in a clip shaped like a shark and she was wearing a top Solar had never seen, white, square-necked, with tiny goldfish embroidered along the hem in orange thread, one of them upside down." },
      { s: 'hyein', f: 'neutral', t: "Don't look at the upside-down one. That's on purpose. That's my signature now. Every piece I make has one thing wrong in it on purpose so I know it's mine." },
      { ifEvent: 'eqx-festival', then: [
        { ifFlag: 'eqx-fireworks-girls', then: [
          { s: 'hyein', f: 'happy', t: "I've been thinking about the fireworks. The step. The three of us. Hanni holding your arm like you were going to float off." },
          { s: 'hyein', f: 'sad', t: "...It was the first night since New Year's I didn't hold my phone at all. I didn't even think about it. Isn't that crazy? Somebody had to set off five thousand fireworks for me to forget my phone." }
        ], else: [
          { s: 'hyein', f: 'happy', t: "I saw you at the festival. In it. My yukata. Walking around with everybody looking. I nearly cried into the takoyaki. I didn't. Hanni did, but that was the smoke." }
        ] }
      ] },
      { ifEvent: 'eqx-three-breakfasts', then: [
        { s: 'hyein', f: 'neutral', t: "And your *mom*. Your New York mom. Here. In a cardigan. She saw me in the dorm kitchen and she said *Hyein, oh my goodness, the tall one*, like she'd been waiting all year to say it." },
        { s: 'hyein', f: 'sad', t: "...She hugged me, Sol. Right there by the fridge. She smelled like a department store. I had to go upstairs for a minute after." }
      ] },
      { choose: [
        { t: "You went upstairs and held your phone.", notes: 3, then: [
          { s: 'hyein', f: 'neutral', t: "...I went upstairs and held my phone." },
          { s: 'hyein', f: 'sad', t: "Not to play anything. Just to hold. It's like holding a hand that's gone to sleep. You can't feel it but you know it's yours." }
        ] },
        { t: "The goldfish is a good signature.", notes: 2, then: [
          { s: 'hyein', f: 'happy', t: "Right? Right? Forty years from now there's going to be a museum of my work and every single piece has one wrong thing and the curators are going to fight about it." }
        ] },
        { t: "(Lean on the rail next to her. Watch the kids.)", notes: 2, then: [
          { n: "She leaned on the rail beside her and they watched the grandchildren, the row of small feet going up and down in the water, a little boy in a bucket hat solemnly trying to catch a coin as it sank.", sfx: 'coins' }
        ] }
      ] },
      { n: "The clock over the atrium was a big round one, white, with black hands, hung from the roof on chains above the fountain so the whole mall could see it, and it said two minutes to twelve. Noon. The middle of the day." },
      { n: "Hyein had the phone out. She'd got it out without Solar seeing her do it; it was in her hand on the rail between them, face up, the way it used to be, the screen lit, the frozen clock in the corner of it saying what it always said. *12:01.*" },
      { s: 'hyein', f: 'neutral', t: "Watch this. This is a thing I found. Watch the big clock." },
      { n: "They watched. The big black minute hand went over. Twelve. And then over again." },
      { n: "{!*12:01.*!}" },
      { n: "For one minute, the clock over the fountain in Paulownia Mall and the clock on Hyein's dead phone said the same thing. The only minute in the whole day they could." },
      { s: 'hyein', f: 'happy', t: "See? Twice a day it's right. Well, once. At midnight I'm not looking. But every day at lunch for one minute my phone's on time. I come and watch it. It's so stupid. It makes me so happy." },
      { n: "The phone rang.", sfx: 'beep' },
      // CG: eqx-twelve-oh-one — a crowded summer mall atrium at noon, a big white clock on chains over a fountain, a girl at a balcony rail staring at an old phone ringing in her open hand while the girl beside her reaches toward her wrist.
      { cg: 'eqx-twelve-oh-one' },
      { n: "In her hand. On the rail. Loud. A ringtone neither of them had heard in eight months, the default one, the marimba, bright and silly and enormous in the atrium, so loud a grandmother on the bench below looked up. The screen had gone white. Across the top, in plain letters, the word Hyein had seen on that screen ten thousand times in her life and not once since New Year's." },
      { n: "{!*Mom*!}" },
      { n: "Hyein didn't move. Solar watched her not move. Her hand open on the rail with the phone ringing in it like something alive, and her face completely empty, the way faces go in the second before they decide what they're going to be." },
      { cg: null },
      { ifChoice: { 'asks.hyein': 'yes' }, then: [
        { n: "And then she remembered. Solar saw her remember. Daytime. Her voice. *If it's really her, pick up. She's your mom.* Solar had said it. On the stairs. It was the kindest thing Solar could think of, and she'd said it, and Hyein had gone up to bed holding the phone against her chest." },
        { n: "Hyein's thumb went across the screen." },
        { s: 'hyein', f: 'neutral', t: "...{.Mom?.}" },
        { n: "Solar heard it. She was close enough. She'd leaned in the way you lean in without deciding to." },
        { n: "Nobody spoke. But the line was open, and it was full. A tap running, a long way off, into a steel sink. A radio, low, a man reading something, in English, in the voice of morning radio anywhere. The clatter of a spoon put down on a counter. A chair scraping on a tiled floor. Somebody in a kitchen in the morning, doing three other things, the way somebody always is.", sfx: 'drip' },
        { n: "Two seconds. Exactly two. And then the line went dead, and the screen went dark, and the clock in its corner said *12:01* again, and nothing in the list had changed at all." },
        { s: 'hyein', f: 'surprised', t: "...{~That's our kitchen.~}" },
        { s: 'hyein', f: 'sad', t: "That's our kitchen, Sol. That's our tap. It does that, it knocks when you turn it off, Dad's been going to fix it for six years. That's the radio. That's her spoon. I'd know that spoon." },
        { n: "She was smiling. That was the worst part. She was smiling with her whole face, wet, shaking, holding the dead phone against her chest in both hands as if she'd just been handed a baby, and Solar stood next to her with the atrium going on below them, the grandmothers, the feet in the fountain, and felt the cold come up through the soles of her shoes from somewhere very far down." },
        { flag: 'eqx-hyein-picked-up' },
        { s: 'hyein', f: 'happy', t: "She's there. She's *there*. She's just in the kitchen. She just didn't hear me." }
      ], else: [
        { ifChoice: { 'asks.hyein': 'no' }, then: [
          { n: "And then she remembered. Solar saw her remember. *Not that phone. Not any voice, not any door. Promise me.* Solar had said it. On the stairs. Hyein had promised, and gone up without saying goodnight, and had been so good since. So good." },
          { n: "She didn't move her thumb. She held the phone flat on her open hand and let it ring. It rang, and rang, the stupid marimba, over and over, and her hand began to shake under it, and then her arm, and then all of her, the whole tall body at the rail shaking like a struck wire, and she didn't close her hand." },
          { n: "Solar put both her hands round Hyein's wrist. Not to take it. Just to be there. Hyein's pulse was going under her fingers like something trying to get out." },
          { n: "It rang twelve times. Solar counted. Then it stopped, and the screen went dark, and the clock in its corner said *12:01* again. No voicemail. Nothing new in the list. As if it had never rung at all." },
          { s: 'hyein', f: 'sad', t: "...I was good. Sol. I didn't. I was so good." },
          { s: 'hyein', f: 'sad', t: "What if it was her. What if it was actually her, just once, in the daytime, and I was *good*." },
          { flag: 'eqx-hyein-let-ring' }
        ], else: [
          { n: "And then she looked at Solar. Not at the phone. At Solar. One look, fast, the way you look at somebody across a room for an answer." },
          { n: "Solar didn't give her one. She'd said on the stairs that it was Hyein's, and it was. She stood at the rail and kept her hands where they were and let Hyein see her face, which was frightened, and wasn't going to say anything, and was going to be right there either way." },
          { n: "Hyein looked back at the phone. It rang. The marimba, bright and stupid. She looked at the word on the screen for a long time, for five rings, six, with her thumb over it." },
          { s: 'hyein', f: 'serious', t: "...No. {!Not like this.!}" },
          { n: "She turned it face down on the rail. Under her palm. It went on ringing into the metal, muffled, a buzzing like something trapped under a cup, and she held it down.", sfx: 'beep' },
          { s: 'hyein', f: 'serious', t: "If she wants me, she can call when it's not a trick. When it's not twelve-oh-one and a stopped clock and a fountain. She can call like a person. She can leave a voicemail and be annoyed in it." },
          { n: "It stopped. She didn't lift her hand for a long time after." },
          { flag: 'eqx-hyein-let-ring' },
          { s: 'hyein', f: 'sad', t: "...That was mine. Right? That was me. Nobody told me." },
          { s: 'solar', f: 'sad', t: "That was you." }
        ] }
      ] },
      { n: "Below them, the grandmother who'd looked up had gone back to her fanning. Nobody else had noticed anything. The little boy in the bucket hat had caught his coin. He held it up, dripping, to show somebody, and nobody was looking, and he held it up anyway.", sfx: 'coins' },

      { place: 'Iwatodai Dorm · Solar’s Room', time: 'Night', bg: 'iwatodaidorm-hallway', music: 'night', soft: true },
      { n: "Hyein knocked on her door at eleven. Not a knock. A scratch, the way Koromaru asked to be let in, and then her voice through the wood, small for Hyein, which meant almost normal for anyone else.", sfx: 'knock' },
      { s: 'hyein', f: 'neutral', t: "...Can I sleep on your floor? Just tonight. Hanni's across my door and she'll do the face if I ask her to come in. I don't want the face. I want the floor." },
      { choose: [
        { t: "(Open the door. Throw her a pillow.)", notes: 3, flag: 'eqx-hyein-slept-over', then: [
          { n: "She opened the door and threw a pillow at her, and Hyein caught it against her chest and came in and lay down on the floor beside the bed with the pillow and Solar's spare blanket and her phone, face down, under the pillow, and Solar lay on the edge of the bed with her hand hanging down, and at some point Hyein's hand came up and found it in the dark, and held two of her fingers, the way little kids hold on, and didn't let go.", sfx: 'door-open' },
          { n: "Hanni, outside in the hall, on her futon across the wrong door now, moved hers across Solar's without a sound. Solar heard her do it. She didn't say anything. Neither did Hanni." }
        ] },
        { t: "(Open the door. Get in the bed with her.)", notes: 3, flag: 'eqx-hyein-slept-over', then: [
          { n: "She opened the door and went back to the bed and held the blanket up, and Hyein looked at her for a second as if she'd been offered something enormous, and then got in, the whole long length of her, and lay on her side facing the wall with her knees up and her back against Solar's, the way they'd slept on each other's beds at the house after parties, and was asleep before Solar had finished deciding whether she was.", sfx: 'door-open' },
          { n: "Hanni, in the hall, moved her futon across Solar's door without a sound. Solar heard her do it. She didn't say anything. Neither did Hanni." }
        ] },
        { t: "Go and get Hanni. We'll do it properly. All three.", notes: 3, flag: 'eqx-hyein-slept-over', then: [
          { s: 'hyein', f: 'surprised', t: "...A sleepover? Now? In the middle of— okay. Okay, yes. Wait there." },
          { n: "They did it properly. All three. Two futons pushed together on Solar's floor and Solar on the bed and the door open, and Hanni in the middle with an arm over each of them as if she thought one might roll away, and Hyein talking until nearly the red, about everything, about nothing, about the goldfish, and then stopping all at once, asleep, in the middle of a word." }
        ] }
      ] },
      { dark: true },
      { music: 'mystery' },
      { n: "At twelve the red came up through the window. Hyein was asleep. Really asleep; Solar could tell, now, she'd learned the difference." }, // Dec 13 2026 (review) (Hanni's grid is another link)
      { n: "At one minute past, under Hyein's pillow, the phone went warm. Solar felt it through the bedding, close as it was. Warm like a hand. For a second. And then not." }, // Dec 13 2026 (review) (the floor and the hand were one choice of three)
      { n: "Nothing rang. Nothing knocked. Hyein slept through the whole hour, and in the morning, when the light came, she woke and stretched and said *I slept*, in the voice of somebody saying *I won*, and Solar said *I know*, and didn't say anything about the minute past twelve." }, // Dec 13 2026 (review) (the held fingers were one choice of three)
      { n: "She'd tell her. She'd find the moment. There'd be a moment." }
    ] },
    { after: '9/13', title: '6: the door girl', place: 'Paulownia Mall · Shop Windows', time: 'After School', music: 'city', scene: [
      { bg: 'paulownia-mall' },
      { n: "The mannequin was gone from the window. The window was empty. Just the white board floor and the gray back wall and the little spotlights on their track pointing at nothing, and a sign taped to the glass in neat marker, *NEW DISPLAY COMING*, and on the other side of the glass, inside, on her knees on the white floor with a mouthful of pins and a staple gun, Hyein." },
      { n: "She saw Solar in the glass and waved the staple gun." },
      { ifFlag: 'eqx-bday-gift-sisters', then: [ // Nov 28 2026 (sweep 2): remembered
        { n: "The yellow sundress had been out of Solar's wardrobe every warm weekend since June, and Hyein checked it each time like a doctor, the hem first, then the buttons. She'd asked that morning at breakfast, very casually, whether the buttons were holding, which was how Hyein asked whether you were all right." }
      ] },
      { s: 'hyein', f: 'happy', t: "{^*SOL.*^} Come in! Round the side! I'm allowed! I'm *allowed*, they *let* me!" },
      { n: "The shop's manager, a thin woman in a black smock, had given her the window for the month after Hyein had come in every day for three weeks and stood in front of it saying things about the obi in two languages until the woman had said, in English, very tiredly, *you do it, then*. Hyein had taken it as a contract. She'd been in the window since ten." }, // Dec 13 2026 (Kat's answers) (rank 6 can play into October or later)
      { ifEvent: 'eqx-equinox', then: [
        { n: "That was the story she told, anyway. She told it fast and loud and twice. Solar let her. Since the bridge the whole household had gone loud or gone quiet, there was no middle; Junpei had gone quiet, Mitsuru had gone quiet, Hyein had gone into a shop window and wouldn't come out." },
        { s: 'hyein', f: 'serious', t: "If I don't do something with my hands I'll open something. That's not a joke. I'm telling you as a fact. I need my hands busy till I'm too tired to lift them." }
      ], else: [
        { s: 'hyein', f: 'serious', t: "My first window. My first ever. In a real shop. With a manager. Nobody's going to know whose it is and I don't care. I'll know. I'll walk past it and know." }
      ] },
      { n: "The display was a girl at a door. That was what she was making. A mannequin in a long autumn coat, oatmeal wool, the collar turned up, one hand raised in a fist to knock on a door Hyein had built out of plywood and painted white, with a brass knob she'd bought at the hardware store by the station. The fist was an inch from the wood. Frozen. Not knocking. About to." },
      { s: 'hyein', f: 'neutral', t: "It's called *Are You Home?* Isn't that good? It's fall, it's a coat, she's come to see somebody. Everybody's going to think it's romantic." },
      { choose: [
        { t: "It's not romantic.", notes: 3, then: [
          { s: 'hyein', f: 'neutral', t: "...No. It's not." },
          { s: 'hyein', f: 'sad', t: "But they'll think it is. That's the trick. That's what clothes are for, Sol. You make a thing that looks like one thing and is another, and if you do it right, nobody can tell." }
        ] },
        { t: "Who's behind the door?", notes: 3, then: [
          { s: 'hyein', f: 'neutral', t: "Nobody. It's plywood. There's the wall behind it." },
          { s: 'hyein', f: 'serious', t: "...That's the point. She doesn't know that. She's about to knock, and {.nobody's there.}, and she's going to stand there with her hand up forever. I'm going to light it so her face is hopeful." }
        ] },
        { t: "It's beautiful. It's horrible. It's both.", notes: 2, then: [
          { s: 'hyein', f: 'happy', t: "Thank you. That's the review I wanted. Can I put that on a card in the corner? *It's both. — a critic.*" }
        ] }
      ] },
      { n: "She'd made the coat. Of course she had. It had one thing wrong in it, on purpose: the last button on the left cuff was sewn on with red thread instead of oatmeal, a small bright stitch like a cut. You'd only see it if you were the girl wearing it." },
      { ifEvent: 'eqx-equinox', then: [
        { n: "Solar looked at the coat for a long time. It was cream, nearly; it was nearly the color of a cardigan she'd last seen on a picnic blanket on the night of the moon, on a woman who'd said *stay, stay, after all this*, and laughed, and nodded at something Mrs. Oka bent down to say." },
        { n: "Hyein saw her looking. She put the staple gun down.", sfx: 'set-down' },
        { s: 'hyein', f: 'sad', t: "...I didn't mean it to be. I didn't. I bought the wool in August. I'd already cut it. I'm so sorry. Do you want me to take it off her? I'll take it off her right now." },
        { choose: [
          { t: "Leave it on her.", notes: 3, then: [
            { s: 'hyein', f: 'neutral', t: "...Okay." },
            { n: "Hyein reached out and fixed the collar on the mannequin, very gently, turning it up a little more on one side, the way you'd fix the collar of somebody going out into the cold." }
          ] },
          { t: "(Take her hand. The one with the pins.)", notes: 3, then: [
            { n: "She took Hyein's hand, pins and all, and Hyein let her, and they knelt there in the window with the white floor and the white door and the oatmeal coat, two girls holding hands in a shop window on an ordinary afternoon with the mall going past outside, and a few people looked in, and decided it was part of the display, and walked on." }
          ] }
        ] }
      ] },

      { place: 'Paulownia Mall · Atrium', time: 'After School', bg: 'paulownia-atrium-evening', music: 'tender', soft: true },
      { n: "They sat on the edge of the fountain afterward, on the stone, with their backs to the water and the late light coming in long and amber through the glass roof. The grandmothers had gone home. The clock on its chains said ten past five." },
      { ifEvent: 'eqx-equinox', then: [
        { s: 'hyein', f: 'serious', t: "I've been thinking about the bridge. About how it did it. You heard what they were each asked. Everybody heard." },
        { s: 'hyein', f: 'sad', t: "*Hold my hand across.* *Carry this for me.* *Wait for me.* Tiny things. Tiny, nice things. The smallest things you can ask a person. And every one of them just. Did it. Because why wouldn't you? Who says no to *wait for me*?" },
        { s: 'hyein', f: 'serious', t: "That's how it does it, Sol. It doesn't break down doors. It asks you something tiny {_in a voice you'd do anything for_}. And you do it. And you're gone, and your shoes are in a row." },
        { s: 'hyein', f: 'sad', t: "And it already asked me. In April. Through the door. In her voice. And I turned the latch a quarter. For nothing. For *a voice*." }
      ], else: [
        { s: 'hyein', f: 'serious', t: "Mrs. Oka asked me something last week. At the gate. When I walked the girls back." },
        { s: 'hyein', f: 'neutral', t: "She's got an old kimono, her mother's, the hem's gone at the back. She asked if I'd come in one afternoon and look at it. *It's a tiny thing, dear. It'd take you an hour. You have such clever hands.*" },
        { s: 'hyein', f: 'sad', t: "And I wanted to. So much. My hands wanted to. A real silk hem, hand-rolled, on somebody's mother's kimono. I could have done it on the step." },
        { s: 'hyein', f: 'serious', t: "I said I'd think about it. I walked back up the river street so fast Kazuha thought I'd seen a dog. Everybody in that house gets asked for something tiny, Sol. Have you noticed? Everybody. Tiny, nice, *an hour*." }
      ] },
      { n: "She got the phone out. The one from home. She didn't look at it. She held it in her lap in both hands and turned it over, and over, the way she'd turned it on the stairs." }, // Dec 13 2026 (review) (rank 3 can play in July)
      { cg: 'eqx-door-girl' },
      { s: 'hyein', f: 'neutral', t: "Can I tell you why I never pick up? At home. The real why. Not the shower. I've never told anybody. Not even Hanni. Hanni thinks I'm just bad at phones." },
      { s: 'hyein', f: 'neutral', t: "Every time she calls, every single time, she asks when I'm coming home. That's it. That's the whole call. *How are you, are you eating, when are you coming home.* Thanksgiving, Christmas, spring break, a random weekend in October. *When are you coming home, Hyein-ah.*" },
      { s: 'hyein', f: 'sad', t: "And I never know what to say. I left first. Out of everybody in my family, I went the furthest, and I went the fastest, and I never once said why, because I don't know why. I just wanted to be somewhere where I was the one who got to decide." },
      { s: 'hyein', f: 'sad', t: "So I let it go to voicemail. And she leaves *call me back, why do you never pick up*, and I listen to it fifty times, and I love her so much, and I don't call. Because if I call she'll ask. And one day I'm going to say *now*. I'm going to say *I'm coming home now, Mom.* Just to make her happy. Just because she asked." },
      { s: 'hyein', f: 'serious', t: "That's what it knows, Sol. That thing at the door. {!That's the end of the voicemail.!} That's the soft part I could never catch. It's her asking. And I'm the door girl. I can't stand a knock with nobody going." },
      // CG: eqx-door-girl — two girls sitting on the stone edge of a mall fountain in amber evening light, one tall girl turning an old phone over and over in her lap, behind them through the glass a lit shop window with a mannequin in a cream coat about to knock on a white door.
      { cg: null },
      { ifChoice: { 'asks.hyein': 'yes' }, then: [
        { ifFlag: 'eqx-hyein-picked-up', then: [
          { s: 'hyein', f: 'sad', t: "I heard the kitchen. You were there. I heard our tap. And I've been waiting for it to ring again every day at lunch, at the clock, and it hasn't, and I keep thinking, next time she'll hear me. Next time I'll say it louder." }
        ], else: [
          { s: 'hyein', f: 'sad', t: "You said I could pick up. If it's her. I keep it charged, I keep it near me, all the time, so I'll be fast enough. I've been waiting so hard I can feel it in my teeth." }
        ] }
      ], else: [
        { ifChoice: { 'asks.hyein': 'no' }, then: [
          { s: 'hyein', f: 'sad', t: "I promised you. Not that phone. And I'll keep it. I'm so good at keeping it. I'm just telling you why it's so hard. Why it's so, so hard." }
        ], else: [
          { s: 'hyein', f: 'neutral', t: "It's still face down. The two seconds. Still unplayed. I keep it face down because I know exactly what's on it now. It's her asking. And I'm not ready to hear what I'd say back." }
        ] }
      ] },
      { choose: [
        { t: "Then when it knocks, wake me first. We'll stand there and not open it. Together.", notes: 3, flag: 'eqx-hyein-two-person', then: [
          { s: 'hyein', f: 'surprised', t: "...A two-person plan. Standing there not opening it. Together." }, // Dec 13 2026 (review) (the April two-person plan was one rank-1 choice)
          { s: 'solar', f: 'happy', t: "Together." }, // Dec 13 2026 (review) (follows the reworded line above)
          { s: 'hyein', f: 'sad', t: "...Okay. Okay. The two-person plan. I'll wake you. I'll be so annoying about it. You'll have to be right there. You'll have to be *in the building*, Sol." },
          { n: "She said that last part lightly, and then heard it, and didn't take it back." }
        ] },
        { t: "You don't have to know what you'd say. You just have to not say it to that.", notes: 3, then: [
          { s: 'hyein', f: 'neutral', t: "...To *that*. Not to her. To that." },
          { s: 'hyein', f: 'serious', t: "Yeah. Yeah. Say it again, slower. I'm going to write it on my hand." },
          { n: "She did. With the tailor's chalk from her pocket, on the inside of her wrist, in small white letters, *NOT TO THAT*, and looked at it for a while, and pulled her sleeve down over it." }
        ] },
        { t: "(Put your arm round her. Don't say anything.)", notes: 3, then: [
          { n: "She put her arm round her on the edge of the fountain, and Hyein leaned into it, all the long length of her folding down until her head was on Solar's shoulder, and the phone went still in her lap, and they sat like that until the clock on its chains said half past and the man from the crêpe stand pulled his shutter down with a long metal rattle, and neither of them said anything at all, which for Hyein was a kind of shouting.", sfx: 'rattle' }
        ] }
      ] },
      { ifFlag: 'dead.shinjiro', then: [
        { n: "On the way out, she stopped at a shop by the escalator and bought a black ribbon, and didn't say who it was for, and tied it round the wrist with the chalk on it." }
      ] },

      { place: 'Iwatodai Dorm · Front Hall', time: 'Late Night', bg: 'iwatodaidorm-front-night', music: 'night', soft: true },
      { n: "That night Hyein did the latch. Twice. Then she stood with her forehead nearly on the door, the way she always did, listening; and then, for the first time Solar had ever seen, she turned round and put her back against it instead. Flat. Like a girl holding a door shut in a film.", sfx: 'latch' },
      { ifFlag: 'dead.aigis', then: [ // Dec 13 2026 (Kat's answers) (rank 6 can play after Aigis is gone)
        { n: "Nobody came out of the kitchen to do the third check. Hyein turned and did it herself, a third time, slowly, and then put her back to the door again, flat, and stayed there, with a white ribbon round her own wrist now, beside the chalk." },
        { s: 'hyein', f: 'neutral', t: "...New procedure. It's called {!*not tonight*!}." }
      ], else: [
        { n: "Aigis came out of the kitchen and did the third check, and looked at Hyein leaning there, and at the white ribbon in her own hair in the hall mirror, and stood beside her at the door, shoulder to shoulder, and leaned on it too." },
        { s: 'aigis', f: 'neutral', t: "Is this a new procedure?" },
        { s: 'hyein', f: 'neutral', t: "Yeah. It's called {!*not tonight*!}." },
        { s: 'aigis', f: 'happy', t: "I would like to be on it." }
      ] },
      { dark: true },
      { music: 'mystery' },
      { n: "At twelve the red came, and the hum, and at twelve-oh-one Solar's phone buzzed on the stairs where she'd been sitting watching them. Chenle, from the command room.", sfx: 'beep' },
      { phone: [
        { from: 'chenle', t: "hey. third hill. theres a corridor off the lockers we never saw before" },
        { from: 'chenle', t: "its flooded. like an inch. still water. black" },
        { from: 'chenle', t: "and at the end theres a door lying flat in the water. like a front door. white. latch up" },
        { from: 'chenle', t: "fuuka says its someones. she says it sounds like hyein" },
        { from: 'chenle', t: "she says it sounds like someone humming at it" }
      ], contact: 'chenle' },
      { flag: 'eqx-floor-hyein' },
      { ifFlag: 'dead.aigis', then: [ // Dec 13 2026 (Kat's answers) (rank 6 can play after Aigis is gone)
        { n: "Solar looked down the stairs at her, Hyein, standing with her back flat against the front door in the red, the ribbon and the chalk on one wrist. She hadn't heard the phone. She didn't move." }
      ], else: [
        { n: "Solar looked down the stairs at the two of them, Hyein and Aigis, standing with their backs flat against the front door in the red, shoulder to shoulder, the white ribbon and the chalk on a wrist. Neither of them had heard the phone. Neither of them moved." }
      ] },
      { n: "She put it in her pocket. She'd go down and look at it. She'd look at it first, before anybody told Hyein there was a door with her name on it lying in the water at the bottom of the world." },
      { n: "She sat on the stairs and watched them hold the door until the hour ended, and then for a long while after, and didn't go to bed, because she'd said she'd be in the building, and she'd meant all of it." }
    ] },
    { after: '10/16', title: '7: lining', place: 'Paulownia Mall · Shop Windows', time: 'After School', music: 'city', scene: [
      { bg: 'paulownia-mall' },
      { ifBefore: '11/1', then: [ // Dec 13 2026 (Kat's answers) (rank 7 can play in November)
        { n: "The shop had given her October too. That was the first thing Hyein said, before hello, through the glass, with her mouth full of pins: she tapped the shop's paper calendar taped inside the glass, the page that said OCTOBER, and then pointed at the window, and then at herself, and Solar understood that it meant *the whole month* and *mine* and *don't you dare say anything about the pins*." }
      ], else: [
        { n: "The shop had given her the window again. That was the first thing Hyein said, before hello, through the glass, with her mouth full of pins: she pointed at the window, and then at herself, and Solar understood that it meant *mine* and *again* and *don't you dare say anything about the pins*." }
      ] },
      { n: "The girl at the door was still there. The mannequin in the oatmeal coat with her fist an inch from the white plywood door, about to knock. Hyein hadn't taken her down. She'd only changed the season round her: dry leaves now on the white floor, real ones, from the shrine, and a paper lantern hung at the door's shoulder, unlit, and the light on the mannequin's face moved lower and colder, so she looked as if she'd been standing there since afternoon and it was getting dark." },
      { s: 'hyein', f: 'neutral', t: "Don't. I know. I was going to do something cute for Halloween. I had a whole thing with a pumpkin. I couldn't take her away from the door. She's not finished knocking." },
      { s: 'hyein', f: 'serious', t: "The manager asked if I'd change the name. *Are You Home?* She said it's making people sad. I said good. I said that's what windows are for. She said that's not what windows are for. We're at a stalemate." },
      { ifEvent: 'eqx-1023', then: [
        { ifFlag: 'dead.shinjiro', then: [
          { n: "She had a black ribbon round her left wrist. It had been there since the hall. She didn't touch it, and didn't look at it, and every time she moved her hand Solar looked at it for her." } // Dec 13 2026 (review) (the chalk was one rank-6 choice)
        ], else: [
          { n: "She had a bandage on her thumb. She'd sewn through it on the night of the twenty-third, she said, at the lounge table, waiting; she'd been hemming the same tea towel for three hours while the household was down on the Road Home, and when Fuuka's voice came over the radio saying *everyone, everyone's coming up*, she'd put the needle straight through the pad of her thumb and not felt it until morning." }
        ] }
      ] },
      { choose: [
        { t: "Leave her knocking. She's the best thing in the mall.", notes: 3, then: [
          { s: 'hyein', f: 'happy', t: "*Thank* you. She is. She's the one honest thing in the whole place." },
          { s: 'hyein', f: 'neutral', t: "...Everybody else is a mannequin pretending to be at a party. She's a mannequin pretending to be at a door. That's the only difference. That's so dark. I'm so tired." }
        ] },
        { t: "You've got a pin in your mouth. You've had it in for a whole conversation.", notes: 2, then: [
          { s: 'hyein', f: 'flustered', t: "I've got *six* pins in my mouth. I'm a professional. Don't make me laugh, I'll swallow one and Hanni will have to do the thing." }
        ] },
        { t: "(Go round the side. Get in the window with her.)", notes: 3, then: [
          { n: "She went round the side and in through the little door at the back of the display, and knelt on the white floor beside Hyein among the shrine leaves, and Hyein spat the pins into her palm and grinned, and they sat there in the window together like two more mannequins, and a little boy outside stopped and stared at them with his mouth open until his father pulled him on.", sfx: 'door-open' }
        ] }
      ] },
      { n: "She'd made herself a coat. That was the other thing. It was over the back of the shop's stool, waiting, and she showed it to Solar the way she showed everything she made, holding it up by the shoulders and turning it slowly, back and front, as if it were a person she was introducing." },
      { n: "Dark wool. Not black; the blue-black of the sea under the bridge at night. Long, to below the knee, with a high collar you could turn up and hide in, and deep pockets, and big flat buttons made of horn. Plain. Heavy. A coat for walking home in the cold with your hands in your pockets and your chin down." },
      { s: 'hyein', f: 'neutral', t: "It's for winter. For me. I've never made myself a coat. Isn't that crazy? I've made everybody things. I made the girls coats in July. I never made me one." },
      { s: 'hyein', f: 'sad', t: "...Three lives and not one coat. I said that about the girls. And then I was in the window on Sunday and I looked down and I was in a cardigan Fuuka lent me in April. Still. Six months. I came through in a party dress on New Year's and I've been in other people's cardigans ever since." },
      { s: 'hyein', f: 'neutral', t: "So. A coat. Mine. It's not finished. The lining's not in. I'm doing the lining tonight." },

      { place: 'Iwatodai Dorm · Lounge', time: 'Night', bg: 'iwatodaidorm-livingroom-night-autumn', music: 'tender', soft: true },
      { n: "Nine o'clock, the sewing machine on its towel on the low table, the lamp pulled over, and the coat inside out across Hyein's knees, the wool rough side up and the lining laid over it: a dark red silk, the red of the inside of a persimmon, which she'd found on the remnant table at the shop for almost nothing because nobody wanted that color." },
      { s: 'hyein', f: 'neutral', t: "Don't say it. It's the red. I know it's the red. Everything's the red now, it got into the stock. It was this or a lime green and I'm not a monster." },
      { s: 'hyein', f: 'serious', t: "And it's on the inside. That's the point. It's the inside. Nobody sees the inside but me." },
      { ifFlag: 'dead.aigis', then: [
        { n: "She stopped there. With the silk in her hands. She looked at the cushion beside her on the couch, the left end, and Solar knew she was seeing somebody sitting in it." },
        { s: 'hyein', f: 'sad', t: "...Aigis was going to help with this part. The lining. She asked, back in October, if she could. She said she'd do the back. She said she'd always wanted to make something that went on the inside of something else." }, // Dec 13 2026 (Kat's answers) (a late rank 7: the lining isn't in yet, so Aigis never got to do it)
        { s: 'hyein', f: 'sad', t: "So I've done everything else. I can't do the back. It's the part that's hers." },
        { n: "The coat was across her knees, the red silk pinned in everywhere but one place: a square at the back, between the shoulder blades, where the wool showed through bare. She didn't put a pin in it. She wouldn't let anybody." }
      ], else: [
        { n: "Aigis came in at ten past. From the kitchen, with a cup of tea she'd made for Hyein without being asked, which she set down on the far side of the machine where it couldn't be knocked, exactly, as if she'd measured. Then she didn't leave. She stood beside the couch with her hands folded in front of her and the white ribbon in her hair and watched Hyein's hands.", sfx: 'clink' },
        { s: 'aigis', f: 'neutral', t: "Hyein. May I ask you something?" },
        { s: 'hyein', f: 'neutral', t: "You're going to anyway. You've got the asking face. You've had it on since the kitchen." },
        { s: 'aigis', f: 'neutral', t: "May I help? With the inside. I have watched you make eleven things since April. I have never made anything. I would like to make one thing that goes on the inside of something else. Where it's warm." },
        { n: "Hyein looked at her. Solar watched four things go across her face very fast, the way they did, and the last one stay." },
        { s: 'hyein', f: 'happy', t: "...Yeah. Okay. Sit. Not there, you'll sit on the pins. There. I'll show you a slip stitch. It's the one where you can't see it from either side. It's the best stitch. It's the shy one." },
        { n: "Aigis sat. Very straight, on the edge of the cushion, with the back of the coat across her knees and the needle Hyein threaded for her held between a finger and thumb that didn't shake, couldn't shake, and she watched Hyein do three stitches, close, slow, and then she did three, and they were perfect. Exactly the same length. Exactly the same depth. Hyein looked at them for a long time." },
        { s: 'hyein', f: 'flustered', t: "...That's so rude. That's so rude, Aigis. It took me four years to get them that even." },
        { s: 'aigis', f: 'happy', t: "I am very good at doing the same thing many times. I did not know it was useful for this." },
        { choose: [
          { t: "(Pull a chair over. Hold the lamp for them.)", notes: 3, then: [
            { n: "She pulled the chair over and took the lamp off its stand and held it over the coat, low, the way you'd hold a light for somebody doing surgery, and the two of them bent their heads under it, one dark and one fair with a white ribbon, and stitched the lining into the back of the coat between the shoulders without talking, and Solar's arm went numb, and she didn't put the lamp down." }
          ] },
          { t: "Teach me too.", notes: 2, then: [
            { s: 'hyein', f: 'neutral', t: "No. You'll bleed on it. You bled on the yukata. I found it. Little spot on the inside of the sleeve. I left it. It's your one wrong thing." },
            { s: 'hyein', f: 'happy', t: "...Sit there and talk to us. That's your job. We can't do the shy stitch in silence. It gets shy." }
          ] },
          { t: "(Sit on the floor by Hyein's feet. Watch.)", notes: 2, then: [
            { n: "She sat on the floor with her back against the couch by Hyein's shins and watched the two needles go, in and out, in the lamplight, one fast and a little uneven, one slow and perfect, and leaned her head back against Hyein's knee, and Hyein put a hand down on her hair between stitches without looking, absently, the way you'd touch a dog that had come to lie by you." }
          ] }
        ] },
        { n: "At the end Aigis turned the needle round and did something Solar didn't see. One stitch, small, in the silk, between where the shoulder blades would be, and tied it off, and bit the thread, which made Hyein make the kettle noise." },
        { s: 'hyein', f: 'serious', t: "What was that. What did you do. Show me." },
        { s: 'aigis', f: 'neutral', t: "Your one wrong thing. You said everything you make has one. This is mine. It is on the inside. You will not see it unless you look." },
        { s: 'aigis', f: 'neutral', t: "...{.It is an A..} Very small. So that if I am ever looking for you in a crowd, I will know which one is you. You are the one with my letter. That is how this works." },
        { n: "Hyein didn't say anything. She sat with the coat across her knees and looked at Aigis, at the ribbon she'd tied in her hair in the front hall, at her own words handed back to her in Aigis's level voice; and Solar watched her eyes go bright and her mouth go flat to stop them, which didn't work." }, // Dec 13 2026 (review) (rank 3 can play in July)
        { s: 'hyein', f: 'flustered', t: "...I'm not looking at it. I'm never looking at it. That's how you know it's there." },
        { flag: 'eqx-hyein-aigis-stitch' }
      ] },
      { n: "She ran the machine down the long side seams after that, loud, the needle chattering, the lamp shaking a little on the table, and turned the coat right side out, and stood up and put it on.", sfx: 'rattle' },
      { n: "It fit. Of course it fit. It came down to below her knees and the collar came up round her jaw and she turned it up and put her hands in the pockets and stood in the middle of the lounge in it, tall, dark, with the red just showing at the open front when she moved, like the lit inside of a house glimpsed through a door." },
      { s: 'hyein', f: 'neutral', t: "...Okay. That's mine. That's the first thing I've had since New Year's that I didn't borrow." },
      { choose: [
        { t: "You look like somebody walking home.", notes: 3, flag: 'eqx-hyein-coat-home', then: [
          { s: 'hyein', f: 'neutral', t: "...Yeah. I do, don't I. That's what I was going for. I didn't know that's what I was going for till you said it." },
          { s: 'hyein', f: 'sad', t: "{_Which home, though._} That's the thing with a coat. It doesn't tell you." }
        ] },
        { t: "You look like the girl in your window. The one at the door.", notes: 2, then: [
          { s: 'hyein', f: 'serious', t: "Don't. Don't, Sol." },
          { s: 'hyein', f: 'neutral', t: "...No, you're right. Same coat, nearly. Dark instead of cream. I didn't do that on purpose either. I've stopped believing I do anything on purpose." }
        ] },
        { t: "(Turn the collar up the last inch for her.)", notes: 3, then: [
          { n: "She reached up and turned the collar up the last inch on the left, where it had folded, and smoothed it, and Hyein stood very still and let her, with her hands in her new pockets and her chin up, the way she'd stood for Solar in the spring holding a black dress out in front of a shop window, asking what to do with it." } // Dec 13 2026 (review) (rank 1 can play in May)
        ] }
      ] },

      { place: 'Iwatodai Dorm · Stairs', time: 'Late Night', bg: 'iwatodaidorm-stairs-night', music: 'night', soft: true },
      { n: "The fourth step from the top, at half past eleven. The one you could see the front door from. Hyein was in the new coat, on the stairs, indoors, with the collar up and her knees up inside it, like a tent. She said she was breaking it in. She said a coat has to learn the shape of you." },
      { n: "Solar sat one step below. She had something to say, and she'd been carrying it since that night on the stairs, a phone face down in her pocket in the red, a flooded corridor on the Third Hill, and a door lying flat in black water with its latch turned up. She'd said she'd look at it first, before anybody told Hyein. She'd looked at it. She hadn't told her." }, // Dec 13 2026 (review) (rank 6 can play in October)
      { choose: [
        { t: "Hyein. There's a door. In the Well. Lying in water. A white one, latch up. Fuuka thinks it's yours.", notes: 3, flag: 'eqx-hyein-door-told', then: [
          { n: "Hyein didn't move. Inside the coat Solar heard her stop breathing, and start again, slower, on purpose, the way you breathe through something at the dentist." },
          { s: 'hyein', f: 'neutral', t: "...{!Latch up.!} Of course it's latch up. It's always latch up. That's how it gets you. It makes it so easy to reach." },
          { s: 'hyein', f: 'serious', t: "Thank you for telling me. I mean that. I'd rather know there's a door than walk into a room with one in it." },
          { s: 'hyein', f: 'sad', t: "{~I'm never going near it.~} Never. You hear me? If I'm ever standing over it, if I'm ever kneeling down, you get me off it. You don't ask. You take me to the floor like Hanni did." }
        ] },
        { t: "(Don't tell her. Not tonight. Sit closer.)", notes: 2, flag: 'eqx-hyein-door-kept', then: [
          { n: "She didn't tell her. She moved up a step and sat beside her instead, close, the new coat rough against her arm, and Hyein put her head down on her shoulder through the collar and said *what*, and Solar said *nothing*, and Hyein said *liar*, very fondly, and didn't push." }
        ] },
        { t: "(Tell Aigis instead. Tomorrow. Not Hyein.)", notes: 2, flag: 'eqx-hyein-door-aigis', then: [
          { n: "She didn't tell her. She told Aigis, the next morning, by the shoe rack, in a low voice, while Hyein was upstairs. Aigis listened to the whole of it without moving, and then nodded once." },
          { s: 'aigis', f: 'neutral', t: "Thank you. I have been in her building every full moon since April. I asked Mitsuru. She did not ask why. Now I know the floor." },
          { s: 'aigis', f: 'neutral', t: "If she is ever standing over it, I would like to be asked first. But I will not wait to be." }
        ] }
      ] },
      { n: "Hyein had the phone. Of course she did. In the coat's deep pocket, her hand round it, the shape of it showing through the wool. She took it out and held it in her lap, face down." },
      { ifEvent: 'eqx-equinox', then: [
        { s: 'hyein', f: 'neutral', t: "It hasn't rung. Not at noon. Not once since the bridge. I go to the clock every day at lunch and I stand at the rail and it doesn't. I don't know if that's good." },
        { ifEvent: 'eqx-1122', then: [ // Dec 13 2026 (Kat's answers) (rank 7 can play after the mothers are back)
          { s: 'hyein', f: 'sad', t: "Your moms came back. All three. From wherever that was. And they don't remember it, and they sleep sitting up. And mine's at home in a kitchen with a tap that knocks, and she's fine, she's completely fine, and I can't even call her. Isn't that the worst thing? That mine's the one that's fine?" }
        ], else: [
  { s: 'hyein', f: 'sad', t: "Your mom's gone. Your other two moms are gone. And mine's at home in a kitchen with a tap that knocks, and she's fine, she's completely fine, and I can't even call her. Isn't that the worst thing? That mine's the one that's fine?" }
        ] }
      ] },
      { choose: [
        { t: "It's not the worst thing. It's the only good thing.", notes: 3, then: [
          { s: 'hyein', f: 'neutral', t: "...Yeah. Okay. Say it again in the morning. Things stick better in the morning." }
        ] },
        { t: "(Put your hand on the back of the phone. Over hers.)", notes: 3, then: [
          { n: "She put her hand on it, on the back of the phone, over Hyein's. Hyein's hand under hers was warm from the pocket. The phone wasn't anything. Just glass." } // Dec 13 2026 (review) (the rail hand was one rank-3 choice)
        ] }
      ] },
      { dark: true },
      { music: 'mystery' },
      { n: "At twelve the red came up the stairwell from the hall, and the hum. Hyein didn't move. She sat in her coat on the fourth step with her knees up and her hands in the pockets and watched the front door, and it was only after a while, after the hum had settled into the boards, that Solar heard it.", sfx: 'glitch' },
      { n: "Not from the door. {!From Hyein.!} Inside the collar, very low, through her nose, the way people hum when their hands are busy, except her hands weren't doing anything at all. Three notes up. Two down. And the long one. Held past where breath should have run out." },
      { choose: [
        { t: "(Say her name. Stop it.)", notes: 3, then: [
          { n: "*Hyein.* She stopped. All at once, the way the sewing machine stopped when you took your foot off it. She looked at Solar inside the collar with her eyes very wide." },
          { s: 'hyein', f: 'serious', t: "...I was doing it again. Wasn't I. The thing. The song that isn't from anywhere." },
          { s: 'hyein', f: 'sad', t: "My hands weren't even busy, Sol. I don't even have the excuse." }
        ] },
        { t: "(Hum something else. Over it. Anything.)", notes: 3, flag: 'eqx-hyein-other-song', then: [
          { n: "She hummed something else. The first thing that came. It was a song from the Sigma Chi kitchen in another life, something from a phone propped against a toaster at two in the morning, and it didn't go with the other one at all, and she hummed it louder, badly, on purpose, over the top of three up and two down." },
          { n: "Hyein stopped. Listened. And then, after a second, under her breath, she picked up Solar's song instead, the second line of it, wrong, and they sat on the stairs in the red humming a song from a frat-house kitchen at each other, out of tune, until the other one was gone." }
        ] }
      ] },
      { n: "Nothing knocked. At forty past, somewhere very far off down the river, {%two small polite knocks%}, the way you'd knock on a neighbor's door, and then nothing. Hyein heard them. She took her hands out of her pockets and put them flat on the stair on either side of her, as if the stair might move." },
      { n: "When the lights came back she stood up in the new coat and went down to the front door and did the latch, twice, in the ordinary light, and stood with her back against the door, and waited, and Solar waited with her on the stairs, and nobody came to do a third, and Hyein did it herself, a third time, and looked at her own hand.", sfx: 'latch' },
      { ifFlag: 'dead.aigis', then: [], else: [
        { n: "Then Aigis came out of the kitchen, though it was past one and she had no reason to be in the kitchen, and did a fourth, and Hyein laughed out loud in the hall, once, and put her face in her new collar." }
      ] }
    ] },
    { after: '12/5', title: '8: no seam', place: 'Paulownia Mall · Shop Windows', time: 'After School', music: 'city', scene: [
      { bg: 'paulownia-mall-night' },
      { n: "The window was dark. Hyein's window. The shop had taken the girl at the door down at the end of November for the Christmas display, and the Christmas display wasn't in yet, so the window was only white boards and a gray wall and the little spotlights switched off on their track, and on the glass, low down, at the height of a fist, a smudge where somebody had knocked." },
      { n: "Hyein wasn't looking at it. She was across the corridor on the bench by the escalator in the dark coat with the collar up, with a sketchbook open on her knees and a pencil, and her fingers were doing something to the pencil that Solar didn't understand until she got close." },
      { n: "Thread was coming off them. Off her fingertips. Very fine, gold, one hair at a time, the way it had come off them on the lip of the well at dawn, and drifting, catching the escalator's warm air and going up with it, and Hyein was trying to draw through it, frowning, the way you'd try to write with a hair in your eye." },
      { s: 'hyein', f: 'neutral', t: "Hi. Don't touch it. It doesn't hurt, it's just annoying. It does it when I think too hard. It's like my hands are crying." },
      { s: 'hyein', f: 'flustered', t: "...That came out so much more dramatic than I meant. It's like dandruff. It's hand dandruff. Sit down." },
      { ifFlag: 'dead.aigis', then: [
        { n: "The coat was still the coat. With the square gone out of the back. The ribbon was on her left wrist, white gone gray, knotted with her teeth on the rope, and she hadn't untied it to wash, and it had started to fray at the ends, and she let it." },
        { s: 'hyein', f: 'sad', t: "Mitsuru came and asked for the coat. For the chapel. To put the square back with the rest of. With. You know." },
        { s: 'hyein', f: 'sad', t: "I said no. I said she's already got the square. The square's with her. That's where it goes. The rest of the coat's mine. I'm going to wear it with a hole in it till it falls off me." }
      ], else: [
        { n: "The coat was buttoned to the throat. Under the collar, at the back, between the shoulder blades, Solar knew, there was a red silk lining and somewhere in the red a letter you couldn't see unless you looked, and Hyein had never once looked, and she wore the coat every day now, everywhere, even indoors." },
        { s: 'hyein', f: 'neutral', t: "Aigis asked to be asked. At the tree. Did you hear her? *May I be asked now.* With her hand on my shoulder. And I said stay right there." },
        { s: 'hyein', f: 'sad', t: "...I said stay. Sol. I said {%*stay right there*%}. Out loud. Down there. I've been thinking about it every night. Was that a— is that one of the things? Is that how it gets in?" },
        { choose: [
          { t: "You didn't ask her to stay. You asked her to be next to you. That's different.", notes: 3, then: [
            { s: 'hyein', f: 'neutral', t: "...Is it?" },
            { s: 'solar', f: 'serious', t: "She'd asked you a question. You answered it. That's not the same as asking." },
            { s: 'hyein', f: 'neutral', t: "Okay. Okay. She asked. I answered. I'm going to hold on to that so hard." }
          ] },
          { t: "Ask her. Ask her what she wants. Then you'll know.", notes: 3, flag: 'eqx-hyein-asked-aigis', then: [
            { s: 'hyein', f: 'neutral', t: "...I did. On Tuesday. In the hall. I said *Aigis, do you want to be here? Not because I said. Because you do.*" },
            { s: 'hyein', f: 'happy', t: "She took eleven seconds. I counted. Then she said *yes, very much, thank you for asking*. And then she did the latch four times to make a point." }
          ] }
        ] }
      ] },
      { n: "She turned the sketchbook round. Pages of it, all the same shape, drawn over and over: a blouse. Soft, loose, long sleeves, a wide neck that closed at the front with a row of tiny buttons from collar to hem. And the back of it, drawn alone on its own page, from behind, with notes in her small sloping hand.", sfx: 'page' },
      { n: "One piece. The whole back of it, from the collar to the hem, cut in one piece of cloth, with nothing down the middle. No seam. Nothing to sit on the spine. Lined in silk, the note said. *Silk against skin. Nothing that rubs. Nothing that pulls when she lifts her arm. Buttons at the FRONT. She never has to reach behind.*" },
      { s: 'hyein', f: 'neutral', t: "It's for your mom. Mrs. Lee. Solji. She can't wear anything with a seam at the back. Did you know? Every top she owns has one. Every top anybody owns has one. That's how you make the back of a thing, you join two halves in the middle." },
      { s: 'hyein', f: 'serious', t: "So I'm making the back of a thing with no middle. It's harder. You have to cut it on the bias and it wants to twist. It took me nine tries on paper. But I've got it. I've got it, Sol." },
      { s: 'hyein', f: 'neutral', t: "...Three. One each. Mrs. Kim's wants to be warmer, she sleeps sitting up. Miseon-ssi's has to be plain, she won't wear anything that looks like she's being looked after." },
      { choose: [
        { t: "(Turn the pages slowly. Look at every one.)", notes: 3, then: [
          { n: "She turned them slowly. Nine backs, crossed out, and the tenth with a circle round it, and a page of nothing but buttons, and a page with three names at the top and three lists of measurements under them that Hyein must have taken in the ward, by eye, from the end of the beds, because she couldn't have taken them by hand." }
        ] },
        { t: "You're making three mothers' clothes. With your hands crying gold.", notes: 2, then: [
          { s: 'hyein', f: 'flustered', t: "*Hand dandruff.* I said hand dandruff." },
          { s: 'hyein', f: 'sad', t: "...Yeah. I am. I can't do anything else. I sewed a lake shut and three women came up out of it with their backs sewn shut, and I'm the only person in the building who knows how to sew. Somebody's got to make the backs right." }
        ] },
        { t: "She'll cry when you give it to her.", notes: 2, then: [
          { s: 'hyein', f: 'neutral', t: "Then I'll leave it on her bed. Folded. And I'll go out for the whole day and come back when it's over." } // Dec 13 2026 (review) (the cardigan for Hanni was one rank-2 choice)
        ] }
      ] },
      { s: 'hyein', f: 'serious', t: "I need to measure her. Properly. Shoulders. Tonight. And I can't touch her back. So you have to be there. You have to stand where she can see you, and I'll do it from the front, and if she flinches I stop." },

      { place: 'Iwatodai Dorm · Lounge', time: 'Evening', bg: 'iwatodaidorm-livingroom-night-winter', music: 'tender', soft: true },
      { n: "Solji was on the couch. On the edge of it, the way she sat now, never leaning back, a cushion behind her that she didn't touch, her hands folded in her lap over a blanket. She looked up when they came in and her whole face did what it did for Solar now every time, every single time, as if Solar had been away for a year and had just walked through the door." },
      { s: 'solji-runners', f: 'happy', t: "Honey. And the tall one. Hyein. Come here, come here. Jaesang's gone to buy oranges, he thinks oranges fix things, he's been buying oranges for a week." },
      { n: "Hyein knelt down on the floor in front of the couch with the tape measure round her neck. The yellow one, with the first twenty centimeters worn blank. She didn't explain. She held it up so Solji could see it." },
      { s: 'hyein', f: 'neutral', t: "Mrs. Lee. Can I measure you? For something. I won't go behind you. I'll do it all from here. You can watch my hands the whole time. If you want me to stop I'll stop." },
      { n: "Solji looked at her. At the tape, and at her hands, the long steady fingers with a gold hair coming off the end of one and drifting. Something moved in her face. Then she held her arms out a little from her sides, the way you'd hold them out for a child to put a coat on you, and nodded." },
      { s: 'solji-runners', f: 'neutral', t: "...From the front. Okay. Yes. From the front, sweetheart." },
      { n: "Hyein measured her. From the front. Shoulder point to shoulder point with the tape laid along the top of her collarbones, gently, the way you'd lay a ribbon on a cake. Across the bust. The waist. The arm from the shoulder to the wrist, turning Solji's hand over palm up to read the number, and holding the hand a moment longer than she needed to. She said the numbers out loud. Solar wrote them down in the sketchbook, kneeling beside her.", sfx: 'scratch' },
      { n: "For the back, the width across the shoulder blades, she didn't reach round. She held one end of the tape out to Solar and said *other side*, and Solar took it and walked it round behind the couch, behind her mother, and held it out level in the air a hand's width from Solji's back, not touching, and Hyein read the number off the gap. Off the air. Off the shape of something she couldn't touch." },
      { n: "And then {.she started humming..}" },
      { n: "Low. Through her nose. Her hands busy with the tape. Three notes up, two down, and the long one, held, round and round like a shuttle, the way she had at the yukata fitting with pins in her mouth and not known." }, // Dec 13 2026 (review) (rank 4 can play in August)
      { n: "Solar, behind the couch, with the end of the tape in her hand, went cold to the scalp." },
      { n: "Her mother turned her head. Not away. Toward it. Toward Hyein, kneeling in front of her, humming; and her face was soft and interested and puzzled, the way it was when a song came on in a shop that she half knew." },
      { s: 'solji-runners', f: 'neutral', t: "...That's pretty. What is that? I feel like I know it." },
      { s: 'hyein', f: 'surprised', t: "What? Oh— was I? I don't know. It's just a— I've always had it. It's not from anywhere." },
      { s: 'solji-runners', f: 'neutral', t: "It sounds like something you'd sing to a baby. In the dark. Doesn't it? It's so pretty. I wish I knew it." },
      // CG: eqx-no-seam — a dorm lounge at night, a tall girl in a long dark coat kneeling in front of a middle-aged woman on the edge of a couch, measuring her shoulders from the front with a yellow tape, while behind the couch another girl holds the far end of the tape level in the air a hand's width from the woman's back.
      { cg: 'eqx-no-seam' },
      { n: "Hyein looked up at her. Then past her, over the back of the couch, at Solar, standing behind her own mother with the end of a tape measure held out in the air; and whatever was on Solar's face, Hyein read it in one look, the way she read a hem." },
      { choose: [
        { t: "(Say nothing. Hold the tape steady.)", notes: 3, flag: 'eqx-hyein-held-tape', then: [
          { n: "She said nothing. She held the tape steady in the air behind her mother's back, level, not touching, a hand's width from the seam, and didn't let it shake, and Hyein read the number off it and wrote it down herself, and didn't hum again, and didn't look at Solar again until it was done." }
        ] },
        { t: "You sang it to me, Mom. When I was little. With the Korean names left in.", notes: 3, flag: 'eqx-hyein-told-solji', then: [
          { n: "Her mother turned round on the couch. Carefully, all of her at once, keeping her back away from the cushion. She looked at Solar for a long time with her soft puzzled face." },
          { s: 'solji-runners', f: 'sad', t: "...Did I? Oh, honey. Did I really?" },
          { s: 'solji-runners', f: 'sad', t: "I always meant to. I always meant to have a song. I'm so glad I did. I'm so glad one of us remembers it." },
          { n: "She smiled. She meant it. She put her hand out over the back of the couch and took Solar's hand, the one holding the end of the tape, and held it, and the tape fell to the floor between them, and Hyein picked it up and wound it, very slowly, round her fingers, with gold coming off them, and didn't look up.", sfx: 'soft' }
        ] },
        { t: "(Hum the next line. Then stop it there. Don't finish it.)", notes: 2, then: [
          { n: "She hummed the next line. Two notes. And stopped, before the long one, before it could go round again; and her mother waited for the rest, with her head tilted, the way you wait at the end of a lullaby for the last line, and it didn't come, and after a while she laughed, a little, uncertain." },
          { s: 'solji-runners', f: 'neutral', t: "...You two. Your secret song. Okay. I won't pry." }
        ] }
      ] },
      { cg: null },
      { n: "When it was done Solji said thank you three times and asked what it was for, and Hyein said *a secret*, and Solji said *oh, I love a secret*, and leaned back without thinking, and the cushion touched her, and she was up off the couch before anybody saw her move, standing, her hand flat at the small of her back, her face white, breathing through her teeth." },
      { n: "Nobody said anything. Hyein stood up too. She didn't touch her. She stood in front of her, close, tall in her coat, the way you'd stand in front of somebody in a crowd to keep them from being jostled; and when Solji could breathe again she was looking at Hyein's collar, and she reached up and turned it down the last inch on the left, where it had folded, and smoothed it." },
      { s: 'solji-runners', f: 'neutral', t: "...There. You're so tall. Somebody should do your collar." },

      { place: 'Iwatodai Dorm · Front Hall', time: 'Late Night', bg: 'iwatodaidorm-front-night', music: 'night', soft: true },
      { n: "Half past eleven. The latch. Hyein did it twice in her coat, and stood with her forehead nearly on the door, and Solar sat on the fourth step from the top and watched her the way she'd watched her since April." },
      { n: "Then Hyein came and sat beside her. The phone was in her hand. She held it out, face up. The clock in the corner said what it always said. *12:01.*" },
      { s: 'hyein', f: 'neutral', t: "It's gone cold. Since the tree. It used to go warm. Every full moon, at midnight, for a second, like a hand. I slept with it on my chest for it. Since the twenty-second, nothing. Not at noon at the clock. Not at midnight. It's just glass now." },
      { s: 'hyein', f: 'sad', t: "...I said no to it. Down there. I said *you're not her*, and I meant it, and I'd say it again. And it stopped. And I keep thinking, what if that was the only line there was. What if the thing at the door was the only thing in the whole world that was still trying to reach me from her kitchen, and I hung up on it." },
      { s: 'hyein', f: 'serious', t: "She's never going to call now. Is she. The real one. She leaves a voicemail and waits a week. She doesn't know I'm here. Nobody in that kitchen knows where I am." },
      { choose: [
        { t: "It wasn't a line to her. It was a line to you. You cut the right one.", notes: 3, flag: 'eqx-hyein-cut-right', then: [
          { s: 'hyein', f: 'neutral', t: "...The right one." },
          { s: 'hyein', f: 'sad', t: "I'm a tailor, Sol. You'd think I'd know which thread to cut. I've cut the wrong one a hundred times. You cut the wrong one and the whole sleeve comes off." },
          { s: 'hyein', f: 'neutral', t: "...But okay. The right one. I'll check it in the morning. Like a hem." }
        ] },
        { t: "When you go home, you can call her yourself. With your own voice. And say whatever you want.", notes: 3, flag: 'eqx-hyein-own-voice', then: [
          { s: 'hyein', f: 'neutral', t: "{!*When.*!} You said when." },
          { n: "She heard it. She held it, the word, the way she'd held the dress in the spring, out in front of her in both hands, and didn't decide anything about it." }, // Dec 13 2026 (review) (rank 1 can play in May)
          { s: 'hyein', f: 'neutral', t: "...She'd ask. When I'm coming home. She'll always ask." },
          { s: 'hyein', f: 'serious', t: "And maybe I'll answer. In my own voice. Maybe that's allowed. Saying it because it's true, not because she asked." }
        ] },
        { t: "(Take the phone. Put it in your own pocket for tonight.)", notes: 2, flag: 'eqx-hyein-phone-solar', then: [
          { n: "She held out her hand. Hyein looked at it, and at the phone, and for a long time Solar thought she'd say no." }, // Dec 13 2026 (review) (the no at the rail was one rank-3 choice)
          { n: "Then she put it in Solar's palm. Glass. Cold. {_Nothing._}" },
          { s: 'hyein', f: 'neutral', t: "...One night. You hold her. I'm going to try sleeping without a phone on my chest. Like a person. Give her back at breakfast." }
        ] }
      ] },
      { ifFlag: 'dead.aigis', then: [
        { n: "At the door, she did the latch again before she went up. Three times. Nobody came out of the kitchen to do a fourth. Hyein stood with her hand on the brass after the third and waited, the way she did every night now, in case; and then said *okay* to the door, softly, and went up the stairs past Solar in her coat with the square gone out of the back, and the red silk showing through it in the hall light like something under skin.", sfx: 'latch' }
      ], else: [
        { n: "At the door, she did the latch again before she went up. Twice. And Aigis came out of the kitchen and did the third, and then stood and looked at Hyein in the hall light with her hands folded.", sfx: 'latch' },
        { s: 'aigis', f: 'neutral', t: "Hyein. May I ask whether you would like me to do a fourth?" },
        { s: 'hyein', f: 'neutral', t: "...Yeah. I'd like that. Thanks for asking." },
        { n: "Aigis did a fourth. Hyein watched her do it with her hands in the pockets of her coat, and went up the stairs past Solar, and touched the top of Solar's head once in passing, lightly, the way you'd touch a newel post for luck." }
      ] },
      { n: "Solar sat on the fourth step from the top after they'd gone. Through the floor she could hear the sewing machine start, on the second floor, the needle chattering; Hyein at the low table in her room at midnight, cutting the back of something with no middle, on the bias, where it wanted to twist.", sfx: 'rattle' },
      { n: "She'd make three. She'd leave them folded on three beds. She'd go out for the whole day and come back when it was over. And none of the women who wore them would know the song she'd hummed while she measured them, and all three of them would ask her, one day, what it was." }
    ] },
    { after: '12/26', title: '9: three beds', place: 'Iwatodai Dorm · 2F Hallway', time: 'Early Morning', music: 'tender', scene: [
      { bg: 'iwatodaidorm-hallway' },
      { n: "Hyein knocked on her door at ten to six on the morning after Christmas, three times, soft, and when Solar opened it she was standing in the hall in her long dark coat with the collar up and her hair already done, holding three flat parcels against her chest in both arms. Brown paper. No ribbon. Folded at the corners so sharp they could have cut you.", sfx: 'knock' },
      { s: 'hyein', f: 'neutral', t: "They're done. I finished them on the twenty-first. In the afternoon. Before the party. And then." },
      { s: 'hyein', f: 'sad', t: "...And then everybody was sick for three days and I couldn't give anybody anything. You can't give someone a blouse while they're throwing up. It's rude. It's a rule." },
      { s: 'hyein', f: 'serious', t: "So it's today. Now. While they're asleep. And then you and me are going out, and we're not coming back till dinner. Get your coat. Don't wash your face, there's no time, you look fine, you look tragic, it's fine." },
      { choose: [
        { t: "(Get your coat.)", notes: 3, then: [
          { n: "She got her coat. She didn't wash her face. Hyein looked her up and down in the doorway, for layers, the way Jaehyun did, and reached out and turned her collar the right way out without comment." }
        ] },
        { t: "Can I see them first?", notes: 2, then: [
          { s: 'hyein', f: 'flustered', t: "No. Yes. No. On the bed. You can see them on the bed. If you see them now I'll want to take one back and fix the cuff." },
          { n: "She'd already fixed the cuff. Solar could tell. She'd fixed every cuff on all three of them about nine times." }
        ] }
      ] },
      { n: "They went up to the third floor in their socks, carrying their shoes. The dorm was asleep. The radiators ticked. At the top of the stairs Koromaru lifted his head off his paws on the landing, looked at the parcels, decided they were all right, and put it down again.", sfx: 'tick' },
      { n: "The mothers' rooms. Three doors. Fuuka had put the census numbers on a strip of tape beside each frame, in pencil, for the night shift, so whoever was up would know: the numbers were low and even, all three. Asleep. Properly asleep. For once." }, // Dec 13 2026 (review) (Aigis can be gone before the mothers come home)
      { ifFlag: 'dead.aigis', then: [
        { n: "There were no numbers. There hadn't been since November. Somebody had peeled the tape off and left the pale strips where it had been, and Hyein looked at the three bare strips beside the three doors and stood a moment longer than she needed to before she touched the first handle." }
      ] },
      { n: "Hyein went in first. Into Solji's room. Solar stood in the doorway." },
      { n: "Her mother was asleep on her front. The way she slept now, since November; face turned to the wall, one arm under the pillow, the covers pulled to her waist and no higher, never over her back. In the gray from the window Solar could see the line of the seam through her nightshirt, from the nape down, a ridge under the cotton like a cord under a rug." },
      { n: "Hyein didn't look at it. She laid the parcel on the end of the bed by Solji's feet, square to the edge of the mattress, and opened the brown paper back so the blouse lay folded on it face up. Soft. Pale gray. A wide neck that wouldn't touch anything. And on top, a card, in Hyein's careful print: *Front buttons. Nothing at the back. Promise. — H.*" },
      { n: "Then she backed out of the room, all the way to the door, without turning round, the way you'd leave a sleeping animal." },
      { n: "Miseon's: plain. Charcoal. No card. Hyein had decided Miseon wouldn't want a card; she'd want to find it and not be told what to feel about it. She laid it at the end of the bed, and Miseon didn't stir, and Taejoon, in the chair by the window where he slept sitting up, opened one eye and looked at the parcel and at Hyein, and shut it again, and the corner of his mouth moved." },
      { n: "Mrs. Kim's: thick, soft, a deep warm rust, with a little stand-up collar for the cold. Mrs. Kim was asleep sitting up against four pillows, the way Mrs. Oka had said she'd sleep, and Solar stood in the door and hated that she'd known. Mr. Kim was on the floor beside the bed on a futon with his hand up on the mattress near her hand, not touching it. Hyein laid the parcel down very gently by Mrs. Kim's knee, and tucked the card under the collar: *For sleeping sitting up. It's warm at the back without touching. — H.*" },
      { n: "On the landing Hyein let out a breath that went on for a very long time. Her hands were shaking. Gold was coming off her fingertips, one hair at a time, drifting down onto the floorboards in the gray." },
      { s: 'hyein', f: 'neutral', t: "...Okay.{|} Okay. {~Out. Now.~} Before anyone wakes up and I have to have a face." },
      { place: 'Paulownia Mall · Shop Windows', time: 'Daytime', bg: 'paulownia-mall', soft: true },
      { n: "They stayed out all day." },
      { n: "Hyein had a list. Of course she had a list. Breakfast at the station noodle stand at seven, standing up, because she'd always wanted to eat breakfast standing up like a salaryman. The after-Christmas sales at the mall at ten, where she didn't buy anything and touched everything. The fabric shop in the arcade behind the station that nobody knew about but her, where the old man let her sit in the back and look at the bolts. The monorail all the way to the end and back, twice, for no reason. Hot sweet potatoes from a truck by the canal at three, which she ate with her gloves off, in the cold, and said were the best thing she'd eaten since Syracuse." },
      { n: "She didn't look at her watch once. Solar did, for her, every hour, and didn't say anything, and Hyein knew she was doing it and didn't say anything either." },
      { choose: [
        { t: "What do you think they're doing right now?", notes: 2, then: [
          { s: 'hyein', f: 'serious', t: "No. We're not doing that. We're not imagining it. If we imagine it, I'll imagine it wrong, and then I'll be disappointed by the real thing." },
          { s: 'hyein', f: 'sad', t: "...She's holding it up to the window. Solji. She's holding it up to the window to see if the light comes through the back. It doesn't. I lined it. Okay, I imagined it. Shut up." }
        ] },
        { t: "(Don't ask. Buy her another sweet potato.)", notes: 3, then: [
          { n: "She bought her another one. Hyein took it in both bare hands and held it against her face for the heat, with her eyes shut, standing by the canal in the low sun, and didn't eat it for a long time." }
        ] },
        { t: "You made something that fits a wound. That's not nothing.", notes: 3, then: [
          { s: 'hyein', f: 'neutral', t: "...I made something that doesn't touch one. That's different. That's harder. Anybody can cover something. I made three things that go round it." },
          { s: 'hyein', f: 'sad', t: "That's the whole of tailoring, actually. That's the whole job. Nobody ever says it." }
        ] }
      ] },
      { n: "At four they ended up in front of her window. The one in the mall, on the second floor, where in September there'd been a girl at a door she'd dressed herself, and in December a Christmas display somebody else had done badly. It was bare now. Taken down. A white floor and a white wall and three naked mannequins standing in a row in the middle, waiting for New Year, bald and blank and turned slightly toward each other, as if they'd been in the middle of a conversation." },
      { n: "Hyein looked at them for a long time." },
      { s: 'hyein', f: 'neutral', t: "...I asked the manager. In November. If I could do New Year. She said a student can't do a window twice in a season, it's a rule." }, // Dec 13 2026 (review) (the manager is a woman (rank 6))
      { s: 'hyein', f: 'neutral', t: "I went home and made three blouses instead. For three people. Who are going to wear them in a kitchen. Where nobody's going to see them but us." },
      { s: 'hyein', f: 'happy', t: "It's the best window I've ever done. Nobody walks past it. That's how you know." },
      { place: 'Iwatodai Dorm · Dining Room', time: 'Evening', bg: 'iwatodaidorm-diningroom-night', soft: true },
      { ifFlag: 'dead.junpei', then: [ // Dec 13 2026 (Kat's answers) (rank 9 can play after 2/18; Junpei can be gone)
        { n: "They came back at six. Exactly six, because Hyein had said dinner and meant it. They stood outside the dining room door in their coats, the two of them, and could hear the house in there, plates and the radio, and the fathers arguing about rice." }
      ], else: [
        { n: "They came back at six. Exactly six, because Hyein had said dinner and meant it. They stood outside the dining room door in their coats, the two of them, and could hear the house in there, plates and the radio and Junpei, talking again, a little, and the fathers arguing about rice." }
      ] },
      { n: "Hyein had her hand on the door. She didn't push it." },
      { s: 'hyein', f: 'sad', t: "...What if they didn't. What if they're folded on the beds still. What if they looked at them and couldn't. What if it's a gray thing on a chair forever and every time she walks past it she thinks about her back." },
      { choose: [
        { t: "(Push the door open for her.)", notes: 3, then: [
          { n: "She put her hand over Hyein's on the door and pushed, and it opened, and the light and the noise and the smell of rice came out round them both, and Hyein's hand under hers went very still.", sfx: 'door-open' }
        ] },
        { t: "Then they're gray things on chairs. And you made them anyway.", notes: 2, then: [
          { s: 'hyein', f: 'neutral', t: "...Yeah. Yeah. I made them anyway." },
          { n: "She pushed the door herself.", sfx: 'door-open' }
        ] }
      ] },
      { n: "{_They were wearing them._}" },
      { n: "All three. At the long table, in a row, the way the mothers sat everywhere now, shoulder to shoulder. Solji in the pale gray with the wide neck, sitting back. Sitting *back*. In the chair. Her back against the slats, all the way, for the first time since November; with her eyes closed and a cup of tea in both hands and an expression on her face like someone in the first warm bath after a very long walk. Mrs. Kim in the rust, with the little collar turned up, upright, pink in the face, talking. Miseon in the charcoal, saying nothing, with her hand flat on the table by her cup, and on her other hand the ring, turned so the stone was on the inside, against her palm." },
      // CG: eqx-three-blouses — three middle-aged women sitting close in a row at a long dorm dining table on a winter evening, wearing three new soft hand-made blouses, pale gray, charcoal, and rust with a little stand-up collar; the one in gray leaning back in her chair with her eyes closed and a teacup in both hands; Solar and Hyein in their coats in the doorway.
      { cg: 'eqx-three-blouses' },
      { n: "Nobody said anything about it. That was the thing Hyein would talk about afterwards, for weeks, lying awake. Nobody made a fuss. Nobody stood up. Solji opened her eyes and saw them in the doorway and smiled, and said *there you are, girls, sit, sit, it's getting cold*, and moved her chair to make room, and leaned back in it again." },
      { n: "Only when Hyein was sitting down, with a bowl in front of her that somebody had saved, Mrs. Kim leaned across the table and took her wrist, not her hand, her wrist, and turned it over, and looked at the gold drifting off her fingertips, and held it.", sfx: 'plate' },
      { s: 'kim-mom', f: 'neutral', t: "It's warm at the back. Without touching. You wrote that. How did you know that's what I wanted? I didn't know that's what I wanted." },
      { s: 'hyein', f: 'flustered', t: "...I just— I measured. I watched how you sat. That's all. It's just measuring." },
      { s: 'kim-mom', f: 'happy', t: "Nobody's watched how I sit since I was a girl. Eat. You're thin. You're all thin. Eat." },
      { cg: null },
      { ifFlag: 'eqx-hyein-told-solji', then: [
        { n: "At the end of the table Solji hummed, under her breath, three notes up and two down. She stopped herself. She looked at Hyein and smiled, a little embarrassed, and didn't finish it, and Hyein didn't either." }
      ] },
      { n: "Later, in the hall, at the latch, half past eleven, Hyein did it twice and stood with her forehead nearly on the door. Then she took the phone out of her coat pocket. The dead one, the clock stuck at a minute past midnight on the first of January. She looked at it.", sfx: 'latch' },
      { s: 'hyein', f: 'neutral', t: "...I'm going to make her one. My mom. When I get home. A blouse. She'll hate it. She'll say it's too young for her. She'll wear it every day for a year." },
      { s: 'hyein', f: 'sad', t: "I've never made her anything. Two years at school for this and I've never once. I thought she'd say it's not proper work. I thought she'd ask when I'm going to get a real job. She would. She'll ask that too." },
      { choose: [
        { t: "Make it anyway. Let her ask.", notes: 3, flag: 'eqx-hyein-mom-blouse', then: [
          { s: 'hyein', f: 'neutral', t: "...Let her ask. Yeah. She's allowed to ask. I'm allowed to answer whatever I want." },
          { n: "She put the phone away. She did the latch a third time, quickly, almost carelessly, the way you'd touch a door for luck, and went up.", sfx: 'latch' }
        ] },
        { t: "What would you make her?", notes: 2, flag: 'eqx-hyein-mom-blouse', then: [
          { s: 'hyein', f: 'neutral', t: "Blue. She never wears blue, she says it makes her look sad. It doesn't. It makes her look like her. Long sleeves. Pockets, she always wants pockets, she puts her hands in her pockets when she's annoyed and she's always annoyed." },
          { s: 'hyein', f: 'happy', t: "...I've already drawn it. Twice. Don't tell anyone." }
        ] }
      ] }
    ] },
    { after: '2/5', title: '10: in my own voice', place: 'Paulownia Mall · Shop Windows', time: 'After School', music: 'tender', scene: [
      { bg: 'paulownia-mall' },
      { n: "She was in front of the window again. Her window. Somebody else's window; it had the spring display in it now, already, in February, pastel coats and a paper cherry tree, the kind of thing Hyein said looked like a cake that had given up." },
      { ifFlag: 'eqx-kept-hyein', then: [
        { n: "She had the scarf on. The long gray one, wound three times round her throat, up to the chin. She'd worn it every day since the ward. Under it, Solar knew, the skin of her neck was marked in thin pale lines going down, from under the jaw to the collarbone, like the veins of a leaf, where the roots had been in her throat. The doctors said they'd fade. Hyein said she'd had worse from a hem." },
        { n: "She didn't talk much now. She saved it. When she did, her voice came out low and scraped and strange, like a record played at the wrong speed, and stopped often, and she'd swallow, and go on. She'd been writing on a notepad for two weeks. The pad was in her coat pocket; the corner of it stuck out, dog-eared, full." },
        { s: 'hyein', f: 'neutral', t: "...Hi. Don't. I know. I sound like a haunted fax machine. It's coming back. A bit. Every day. The doctor says talk a little. So I'm— talking. A little." }
      ], else: [
        { s: 'hyein', f: 'neutral', t: "Look at it. A paper tree. In February. They've stuck the blossoms on with a glue gun, you can see the strings. It looks like a cake that gave up." }
      ] },
      { s: 'hyein', f: 'neutral', t: "Come up to the roof. Of the mall. There's a door at the back of the car park that doesn't lock. I've got something. I need you to hold it." },
      { place: 'Paulownia Mall · Rooftop', time: 'After School', bg: 'eqx-mall-roof-winter', soft: true },
      // BG: eqx-mall-roof-winter — the flat roof of a shopping mall on a clear cold February afternoon, a car-park ramp, ventilation ducts, a low wall, the town and the bay spread out beyond under a pale sky.
      { n: "The roof of the mall was a car park, mostly empty in February, and beyond the last row of spaces there was a low concrete wall and then the whole of Iwatodai laid out under a sky so clear and pale it looked washed: the station, the river, the dorm on its hill, the bay going silver to the horizon. The wind came across it with nothing in the way." },
      { n: "Hyein sat on the low wall with her back to the town. She took the phone out of her coat. The dead one. The clock still stuck. She'd charged it every night for ten months; it was the only thing it ever did." },
      { s: 'hyein', f: 'neutral', t: "Two things on it. The old one. Eleven seconds. *Mom, twelve twenty-nine.* And the other one. Two seconds. The one from the door." },
      { ifFlag: 'eqx-hyein-picked-up', then: [
        { s: 'hyein', f: 'sad', t: "I answered it. In August. You told me to, and I did, and it was two seconds of our kitchen and I've never been so happy and I've never been so wrong. I've thought about that every day. That I'd have answered anything. Any voice. If it sounded like her." }
      ], else: [
        { s: 'hyein', f: 'neutral', t: "I never played it. The two-second one. I never did. Eight months. I let it ring in August and I never once pressed it." } // Dec 13 2026 (review) (it came after the 5/28 moon)
      ] },
      { s: 'hyein', f: 'serious', t: "I'm deleting it. Today. The two seconds. Not the eleven. Never the eleven. But the other one's not hers, it was never hers, and I've been carrying it around in my coat next to my real mom for eight months like they're the same." }, // Dec 13 2026 (review) (it came after the 5/28 moon)
      { s: 'hyein', f: 'neutral', t: "And then I'm doing a thing. And you're going to hold the phone. Because my hands are going to shake and I'm going to drop it off a roof." },
      { n: "She thumbed into the list. *Mom. 12:01 AM. 0:02.* Bold, still. She held her thumb over it." },
      { choose: [
        { t: "(Put your hand under hers. Not on the phone. Under her hand.)", notes: 3, then: [
          { n: "She put her hand flat under Hyein's, palm up, under the back of it, not touching the phone, just there, the way you'd hold your hand under something that might fall. Hyein's hand was cold and shaking and gold was coming off the fingertips onto the screen. She pressed *delete*." }
        ] },
        { t: "Do you want to hear it first? Just once. So you know.", notes: 1, then: [
          { s: 'hyein', f: 'serious', t: "No. I know what it says. It says my name in her voice. That's all it ever was. My name in a voice that isn't hers." },
          { s: 'hyein', f: 'neutral', t: "I don't need to hear my name. {!I know my name.!}" },
          { n: "She pressed *delete*.", sfx: 'beep' }
        ] },
        { t: "(Say nothing. It's hers to do.)", notes: 2, then: [
          { n: "She said nothing. Hyein looked at her not saying it, and nodded once, and pressed *delete*.", sfx: 'beep' }
        ] }
      ] },
      { n: "The phone asked her if she was sure. She was sure. The line went. Just one entry in the list now. *Mom. 12/29. 0:11.* Plain type. Old. The way it had been when they came." },
      { n: "Hyein let out a breath. Then she went into the phone's other menu, the little microphone, the voice recorder, the thing nobody ever used, and held it out to Solar." },
      { s: 'hyein', f: 'neutral', t: "Hold it. Up. By my mouth. Don't press anything. I'll press. Just hold it still." },
      { s: 'hyein', f: 'neutral', t: "I worked something out. When I go home, I can call her myself. In my own voice. And say whatever I want. I've been thinking about it for weeks. I've been practicing in the mirror. I'm so annoying." }, // Dec 13 2026 (review) (the stairs line was one rank-8 choice) // Dec 13 2026 (Kat's answers) (American spelling)
      { s: 'hyein', f: 'sad', t: "...I can't call her. Nothing calls from here. But I can record it. And when I get home, before I do anything, before I take my coat off, I'm going to call her, and if I get her voicemail, which I will, because she never picks up, I'm going to play her this. So she has one. From me. In my voice. Not asking." },
      { choose: [
        { t: "(Hold the phone up. Steady. By her mouth.)", notes: 3, then: [
          { n: "She held it up. Steady. The wind went across the roof and she turned her body into it so it wouldn't get in the microphone. Hyein looked at the phone, and then past it, at the town, at the bay going silver, and pressed the button.", sfx: 'click' }
        ] },
        { t: "Want me to go round the corner? So it's just yours?", notes: 2, then: [
          { s: 'hyein', f: 'neutral', t: "No. Stay. I want somebody to hear me say it. Once. Somebody who isn't a phone." },
          { n: "So Solar held it up, and stayed, and Hyein pressed the button.", sfx: 'click' }
        ] }
      ] },
      { ifFlag: 'eqx-kept-hyein', then: [
        { n: "Her voice came out wrecked. Low and torn and stopping. The roots had been in her throat; she'd been on oxygen for four days; she sounded like somebody speaking from the bottom of something. She didn't clear it. She didn't stop and start again. She said it in the voice she had." }
      ], else: [
        { n: "Her voice came out small. Smaller than her. Not the voice she used on mannequins or on Hanni or on the boys at the guesthouse. A voice from a long time before any of that, before school and the window and the fashion major, the voice of a kid on the end of a landline in a hall." }
      ] },
      { s: 'hyein', f: 'sad', t: "Mom. It's me. It's Hyein." },
      { s: 'hyein', f: 'neutral', t: "I'm sorry I didn't pick up. I was in the shower. For a really long time. I'll tell you about it. You won't believe me. That's okay." },
      { s: 'hyein', f: 'neutral', t: "{_I'm coming home._}" },
      { n: "She stopped there. Solar watched her stop, and saw what it cost: the thing her mother always asked, at the end of every call, every voicemail, eleven seconds, a week later, *when are you coming home*, the question that made her never pick up. And here she was, answering it before it was asked. On a roof. To nobody." },
      { s: 'hyein', f: 'neutral', t: "Not because you asked. You didn't ask. I'm telling you. I'm coming home because I want to, and I made you a blouse, and it's blue, and you're going to hate it, and you're going to wear it." },
      { s: 'hyein', f: 'sad', t: "...Okay. That's it. Bye. {.I love you..} Bye." },
      { n: "She pressed the button. Then she sat on the wall with her hands in her lap and her face perfectly still, the way it went still when something was too big for it, and the gold came off her fingertips in the wind and went away over the edge of the roof toward the town in long fine threads, more than Solar had ever seen, a whole skein of it, unwinding.", sfx: 'click' },
      // CG: eqx-own-voice — Hyein sitting on a low wall on a winter mall rooftop with the town and a silver bay behind her, eyes closed, while Solar holds an old phone up near her mouth; fine gold threads streaming off Hyein's fingertips into the wind.
      { cg: 'eqx-own-voice' },
      { n: "The phone in Solar's hand said *0:21*. Twenty-one seconds. Saved." },
      { s: 'hyein', f: 'neutral', t: "...Twenty-one. That's ten longer than hers. Ha. I win." },
      { n: "She took it back and looked at the list. Two entries now. *Mom. 12/29. 0:11.* And under it, new: *Voice memo 1. 0:21.*" },
      { n: "She renamed it. Solar watched her thumbs. *For Mom. From me.*" },
      { cg: null },
      { choose: [
        { t: "She's going to listen to it a hundred times.", notes: 3, then: [
          { s: 'hyein', f: 'neutral', t: "She's going to listen to it once and call me back and say *why do you sound like that, what's wrong with your voice, are you smoking*." },
          { s: 'hyein', f: 'happy', t: "...And then she's going to listen to it a hundred times. When I'm not there. She'll never tell me. I'll know." }
        ] },
        { t: "That was the bravest thing I've ever seen you do.", notes: 2, then: [
          { s: 'hyein', f: 'flustered', t: "I walked into a lake. In November. In a coat I made. I opened a door in the water." },
          { s: 'hyein', f: 'neutral', t: "...Yeah. This was braver. You're right. That's so stupid. You're right." }
        ] },
        { t: "(Put your arm round her. Sit on the wall with her.)", notes: 3, then: [
          { n: "She sat on the wall beside her and put her arm round her, and Hyein leaned on her, the whole long length of her, her head on Solar's shoulder, which she had to bend quite a lot to do, and they sat with their backs to the whole town and looked at the car park, at the empty spaces and a single shopping trolley someone had abandoned by the ramp, which Hyein said was the most beautiful thing she'd ever seen." }
        ] }
      ] },
      { ifFlag: 'dead.aigis', then: [
        { n: "She took the ribbon off her wrist. The white one, gone gray, knotted to her watch strap since November. She held it in her fingers for a while in the wind. Then she tied it to the phone. Round the case, in a bow, three times, the loops even and exact, the way only she made them." },
        { s: 'hyein', f: 'sad', t: "She'd have wanted it in two places. She told me that once, about her notebook. So. Me, and the thing I'm taking home." }
      ], else: [
        { n: "Her phone buzzed in her other pocket. Her Iwatodai phone, the cheap one from the station. A message. She read it and laughed, hoarse or not, and turned it so Solar could see.", sfx: 'beep' },
        { n: "*Aigis: Hyein. Your heart rate went up by thirty and then down by forty between 16:12 and 16:14. I am not asking what happened. I am telling you I noticed. That is all. You may tell me or not.*" },
        { s: 'hyein', f: 'happy', t: "...She can hear me from the dorm. Of course she can. I'm going to tell her. Tonight. At the latch. I'm going to make her do a fourth." }
      ] },
      { n: "Something settled in Solar as Hyein said it, under the breastbone; a card that had been all threads all year, gold, tangled, coming off at the ends, pulled tight in one long movement and knotted, and finished. The Lovers. It didn't feel like anything Solar had chosen. It felt like watching somebody cut a thread clean, the right one, first try." },
      { n: "They went down at five, when the lights came on along the car-park ramp. On the stairs Hyein stopped, and took the dead phone out once more, and pressed play on the eleven seconds, the old one, and held it up so they could both hear it in the stairwell, which echoed.", sfx: 'click' },
      { n: "*It's Mom, call me back, why do you never pick up.* A pause. A breath. And then the soft part at the end, too quick to catch, that Hyein had lip-read four hundred times." }, // Dec 13 2026 (review) (about ten months of nights)
      { n: "This time Solar caught it." },
      { n: "{.*Come home soon, okay?*.}" },
      { n: "Hyein turned the phone off. She put it in her coat. On the landing she stood very straight, tall in the long dark coat she'd made herself, with the persimmon-red lining showing at the cuff where she'd turned it back; and said, in the voice she had, to the stairwell, to nobody, *I will*, and went on down." }
    ] }
  ],
  // After MAX (February): the shop window, and a blouse in blue. Plays at her home, rotating.
  afterMax: [
    { place: 'Paulownia Mall · Shop Windows', time: 'After School', scene: [
      { bg: 'paulownia-mall' },
      { n: "Hyein had a bag from the fabric shop behind the station against her chest in both arms, and in it, Solar could see through the paper, something blue. A whole bolt end of it. Soft, a little heavy, the color of the bay at about five in the afternoon.", sfx: 'bag' },
      { s: 'hyein', f: 'neutral', t: "Don't. It's not for here. I'm not making it here. I'm making it there. At home. On my own machine. On the kitchen table, so she has to walk past it." },
      { s: 'hyein', f: 'neutral', t: "But I wanted to buy the cloth here. So it's from here. So when she asks where I got it, and she will, she always asks where I got things, I can say *a little shop behind a station in a town you've never heard of*, and it'll be true." },
      { choose: [
        { t: "She'll ask what town.", notes: 2, then: [
          { s: 'hyein', f: 'happy', t: "And I'll say Iwatodai. And she'll say *where's that*. And I'll say *you wouldn't believe me*. And she'll say *try me*." },
          { s: 'hyein', f: 'sad', t: "...And maybe I'll try her. Maybe that's allowed now too." }
        ] },
        { t: "(Feel the cloth through the paper.)", notes: 3, then: [
          { n: "She put her hand on the bag. Hyein let her. Through the paper the cloth was cool and dense and soft, and it gave under her fingers the way good cloth does, and Hyein watched her face while she felt it, for a verdict, the way she watched a hem." }, // Dec 13 2026 (review) (Cherry can be dead after 1/20)
          { s: 'hyein', f: 'happy', t: "...Right? *Right?* I nearly cried in the shop. The old man gave me a discount for crying. That's a real discount. He wrote it on the receipt." }
        ] }
      ] },
      { n: "They walked the length of the second floor past every window, the way they did, and Hyein judged every mannequin out loud, the way she used to, mercilessly, in a voice that was coming back a little more every week; and at her own window, the old one, with the paper cherry tree, she stopped and looked at it for a long moment and said, quite kindly, *it's not that bad*, and went on.", sfx: 'steps-concrete' }
    ] },
    // Nov 28 2026 (sweep 2): a second afterMax (MAX 2/5 → the end had one entry); reads her birthday meter (birthdays.js 4/21).
    // [INVENTED — confirm] the spring window; the two scarves from the meter.
    { place: 'Paulownia Mall · Shop Windows', time: 'After School', scene: [
      { bg: 'paulownia-mall' },
      { n: "The window was hers again. The shop had given her the big one at the end for spring, the corner one that got the light off the atrium, and she was inside it on her knees with pins in her mouth, dressing a mannequin in a coat the color of the first green on a tree, and when she saw Solar in the glass she took the pins out one at a time, in order, and put them back in the cushion on her wrist before she waved, because you didn't wave with pins." },
      { s: 'hyein', f: 'happy', t: "Round the side! I'm allowed! I'm *still* allowed! Get in here and stand still, I need a body that isn't plastic." },
      { n: "Solar stood in the window. People on the second floor walked past and looked at her, and at Hyein on her knees at her hem, and one little girl pressed her hands flat on the glass, and Hyein waved at the little girl without looking up and said *she gets it* through the pins." },
      { ifFlag: 'eqx-bd-hyein-meter', then: [
        { n: "Round the mannequin's neck was a scarf. Blue. The blue. Solar knew it before she'd worked out how she knew it: the meter from April, out of its brown paper at last, cut down the middle and hemmed by hand, and there was a second one, the same, folded on the window floor by Hyein's knee." },
        { s: 'hyein', f: 'neutral', t: "I found out what it was for. It was for two. That one's hers till the window comes down. That one's yours. Don't say anything. Look at the hem. The hem's the point." }
      ] },
      { choose: [
        { t: "(Stand very still. Let her finish.)", notes: 3, then: [
          { n: "She stood very still for twenty minutes while Hyein pinned and unpinned and muttered and sat back on her heels and leaned in again, and the light off the atrium moved across the floor of the window, and at the end Hyein said *okay*, and Solar stepped out of the glass, and the mannequin looked like it had been standing there all along waiting for someone nice a long way off." }
        ] },
        { t: "Who's the coat for?", notes: 2, then: [
          { s: 'hyein', f: 'neutral', t: "Someone who's going somewhere. Look at her. She's got a train. She's not sad about it. She's just got a train." },
          { s: 'hyein', f: 'sad', t: "...I made her not sad on purpose. It was really hard. Everything I make wants to be a little bit sad." }
        ] }
      ] }
    ] }
  ]
});
