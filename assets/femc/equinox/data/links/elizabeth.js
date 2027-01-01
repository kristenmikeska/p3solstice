/* Persona 3: Equinox · Elizabeth (Velvet Room). Link data for femc-equinox-game.html; replaces her stub in ../links.js (same id).
   Format: link fields in assets/femc/game/core.js ("Links" header), scene lines in assets/femc/game/scene.js.
   A hidden frame link, as in Solstice (assets/femc/game/links/elizabeth.js): never on the map, no phone (invite: null), no
   hangouts. Every rank is forced, so each plays as story on its `after` date through core.js dueEvent (hidden: true doesn't
   stop a forced rank; linkStatus is never asked); each rank's own `slot` picks the slot. Rank 1 plays on 4/13 in the late
   slot, in the Velvet Room. Rank 2 is her personal request (a door that closes properly), forced on 4/20 in the
   after-school slot, out in town; the same night's late slot is the eqx-records event, which rank 2 hands off to.
   Rank 3 is her supper at the boarding house, forced on Sunday 6/13 in the evening slot; it records her ask: tally
   asks.elizabeth (+ cakes / choose). Speaker mrsoka appears.
   Written: ranks 1–8. Ranks 9–10 to come; a later rank needs its own `after` date and slot (avoid 12/21, Theodore's death,
   and Act V's dated events; she goes quiet after 12/21, plan §17).
   Rank 4: Sunday 7/4, `slot: 'after'` ('4: a line in the water'): the Port Island pier with the last fisherman (speaker
     fisherman, the same 'Old Fisherman' as akihiko.js: the one who said no; gone by 8/12, story-act3.js). She learns to
     cast and lets a small fish go; the new arrivals' threads are tied with a hook knot and taut (someone is winding:
     layer 2 of plan §4, a question only). Branches on eqx-piano (Mark's page), eqx-bridge-name (Solar names Hanne: no page
     for her in the book yet; it comes back 8/16, revealed 9/20), asks.elizabeth (ifChoice). She has been back to Mrs.
     Oka's twice "for the tea" [INVENTED]. Flag: eqx-eliz-sundays-warned (Solar told her not to go back).
   Rank 5: Sunday 8/1, `slot: 'late'` ('5: the page that stopped'): the Velvet Room the night after Nozomi's wake. His page
     stopped mid-word instead of closing; flour in the book's gutter since 7/27; she sets a cup for him and nearly turns it
     upside down (Mrs. Oka's place-setting, copied unknowingly); the June rice cake pressed in her book is unchanged after
     seven weeks (kept in the book, per plan); the gold line under her door is wider and her chair faces it; the fourth hand
     writes "contented"; Theodore knocks three times offstage. She asks Solar to send Nozomi a lantern at Obon (8/16's
     lanterns come back). Hata's and Tanabe's pages also stopped [INVENTED]. Flags: eqx-eliz-cup-up (Solar stopped the cup
     turning over), eqx-eliz-lantern (promised a lantern).
   Rank 6: Sunday 10/3, `slot: 'after'` ('6: where they stood'): Moonlight Bridge by day, after 9/23. She reads the three
     security men in the rail; where the mothers' shoes stood she reads nothing ("as if nobody had ever stood here at all",
     the words she used at the boarding-house door, rank 3; unmarked). She asks, "in general", whose fault it is when a held
     door lets something through (the 11/27 confession stays unspent: no door, no guilt named). Theodore is minding the
     Room and offered to stand at Solar's door (12/21 groundwork). Branches on eqx-pencil (Hanne plays steady, fewer
     fingers), asks.elizabeth. Flags: eqx-eliz-pages-open (the mothers' pages haven't closed; told to Solar),
     eqx-eliz-fault-thing / eqx-eliz-fault-holder / eqx-eliz-fault-next (Solar's answer).
   Rank 7: Friday 10/29, `slot: 'after'` ('7: absolutely terrifying'): the culture festival's first day (10/30 after is
     eqx-culture-stage). A child's pinwheel in her cap; she never looks at the well. dead.shinjiro: Junpei's yakisoba with the
     index card; she won't speak of his page ("Not today"), matching 11/27's "I didn't tell you then". Alive: Shinjiro at the
     griddle (his coat in three pieces in a bin bag) asks her "You eat yet?" and wants nothing for it. 2-B's haunted house:
     she screams for joy; a cardboard door knocks twice ("That's not us… since this morning"); she reads it: "Then down…
     It's practicing." [INVENTED]. At the exit curtain she can't let go. Rooftop: fright as rehearsal; every door in Iwatodai // Dec 13 2026 (Kat's answers) (American spelling)
     is heavier ("It's learning the house"). The pinwheel goes to Theodore. The well's banner slides off by itself. Reads the
     rank-6 eqx-eliz-fault-* flags. Flag: eqx-eliz-let-go (she let go of the curtain herself).
   Rank 8: Sunday 12/5, `slot: 'after'` ('8: something from outside'): after the 11/27 confession, before 12/9 and 12/21.
     A posted card (upside-down stamp). Paulownia Mall at Christmas; no book (Theodore minds it). The mothers' pages are back
     with the same line cut from all three, near the top (the tale, plan §11; unnamed) [INVENTED]. The revolving door ("never
     open and never shut… nobody holds it"). She buys Theodore one gift; Solar helps choose. At the red door in the back
     passage Theodore answers; a chair now stands facing the gold-lined door: he's practicing for the 21st ("Both hands // Dec 13 2026 (Kat's answers) (American spelling)
     flat"). Her wrist: *21st. Party. Cake. Theo holds the door.* Branches on dead.aigis (the clock shop), dead.shinjiro
     (the griddle card), eqx-eliz-pages-open. Flags: eqx-eliz-after-arm / -angry / -carry (how Solar met her after the
     confession); eqx-eliz-gift-scarf / -globe / -box (the gift); eqx-eliz-gift-given (given today: Theodore opens it in the
     doorway) / eqx-eliz-gift-kept (hidden in the book for Christmas: he never opens it). Act V can find it either way.
   No ask floor flag: Elizabeth isn't a fighter, so plan §8's "clear it with that character in the party" can't apply.
   Flags this file sets: eqx-eliz-form (rank 1), eqx-eliz-door-shown (rank 2, reads eqx-aigis-log), and the rank 4–6 ones
   above (rank 7 reads the rank-6 fault flags; rank 8 reads eqx-eliz-pages-open). Speaker without a portrait: fisherman.
   Round 5 (Nov 20): ranks 9-10, both after her six silent weeks (act5 eqx-of-his, 2/6). Rank 9: Sunday 2/13, slot 'after'
   ('9: tell theo', the pier): her forearm written over with *tell Theo* descriptions since 12/21; reads eqx-eliz-promised / -given /
   -not-there (2/6) and the gift flags (kept: she opens it on the pier; given: scarf / globe / box with her). Sets eqx-eliz-said-aloud |
   eqx-eliz-kept-writing | eqx-eliz-two-places. Rank 10 (MAX): Sunday 2/27, slot 'after' ('10: not white', Naganaki's plum trees):
   Theodore's last request, written 12/20 in his page of her book ("find the first thing blooming... You will say white. It will not
   be white."); she decides to hold the last door exactly as long as it takes, and decide what comes after on the day (open for every
   ending). Flag eqx-eliz-held-book (optional). No afterMax (hidden frame link; 3/1+ is story). [INVENTED] Theodore's page of requests. */
(window.FEMC_GAME_LINKS ||= []).push({
  id: 'elizabeth', name: 'Elizabeth', short: 'Elizabeth', arcana: 'Velvet Room', numeral: '', from: 'Persona 3', kind: 'frame',
  romance: null, starts: '4/7', hidden: true,
  forced: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
  home: { area: 'Iwatodai Dorm', spot: 'Front', slot: 'after', days: [0, 1, 2, 3, 4, 5, 6],
          hint: 'Some Sundays, a card of red paper under the door, and a woman in black and red waiting at the gate.' },
  approach: "Elizabeth, in her black dress and the little black cap with the red band, is standing very straight outside the dorm gate with an enormous book held against her chest, regarding the street with polite, intense interest.", // Dec 13 2026 (Kat's answers) (approach hint names people Solar already knows)
  cast: { fisherman: 'Old Fisherman', theodore: 'Theodore' },
  invite: null,
  hangouts: [],
  ranks: [
    { after: '4/13', slot: 'late', title: '1: they came', place: 'The Velvet Room', time: 'Late Night', music: 'velvet', scene: [
      { bg: 'solar-dormroom-night' },
      { n: "She fell asleep after the red had gone. It went the way it always went now, all at once, the lights coming back street by street from the river outward and the wind starting again mid-gust, and she lay on top of her covers in the dark with her shoes still on and listened to the dorm unclench around her, doors, a tap, Junpei saying something through a wall and Yukari telling him to shut up, until the building was only a building again." },
      { n: "She didn't remember closing her eyes. She remembered the ceiling, and then a hum, low and even, coming up through the soles of her feet." },
      { place: 'The Velvet Room', time: 'Late Night', bg: 'velvetroom-1', soft: true },
      { n: "Red velvet. Brass. The numbers over the doors climbing slowly toward nothing, and a woman's voice somewhere singing without words, and the particular cold of the Room, which wasn't a temperature so much as a kind of clean, like the air on a mountain or in a library at closing time." },
      { n: "Elizabeth was standing where she always stood, with the great red book held against her chest. She'd been waiting. Solar could tell by the way she didn't look up straight away, the way someone who's been watching a door for an hour pretends, when it opens, that they were reading." },
      { s: 'elizabeth', f: 'happy', t: "There you are. I said soon, and you took six days. I've been told that six days is soon. I've decided to believe it, because the alternative is that I've been impatient, and I don't care for that at all." },
      { n: "There was a line of gold light under the doors. Solar had seen it last time, or half-seen it, a thin bright edge on the carpet where one of them hadn't quite met the frame. It was still there. It hadn't moved, and it hadn't grown, and Elizabeth was standing a little to one side of where she usually stood, so that the hem of her black dress fell across it and the light came through the cloth." },
      { choose: [
        { t: "You're standing in front of the door.", notes: 2, then: [
          { s: 'elizabeth', f: 'neutral', t: "I'm standing in the Room. The door happens to be behind me. Most things in here are behind me, if you think about it. I'm very much at the front." },
          { n: "She didn't move. She smiled, brightly, the whole smile, and didn't move an inch." }
        ] },
        { t: "I've got questions too.", notes: 3, then: [
          { s: 'elizabeth', f: 'happy', t: "Oh, good. Then we'll trade. I adore a trade. Ask yours first; you look as though they've been sitting on your chest." }
        ] },
        { t: "(Sit down on the velvet and wait.)", notes: 2, then: [
          { n: "She sat. The velvet gave under her the way it always had, too soft, a seat that seemed to remember the shape of whoever had sat in it last and expect them back. Elizabeth watched her settle with great approval, as if Solar had passed a small test of manners nobody else knew about." }
        ] }
      ] },
      { s: 'solar', f: 'serious', t: "Why {_are they here_}?" },
      { n: "It came out harder than she'd meant. She'd been carrying it for a week. Hanni on the steps in her party dress. Yunjin on the riverside with her hands shut on nothing. Jungwon at a gate with a watch that had started again. A houseful at breakfast, and the dog under the table. Everyone she'd ever been held by, in one town, at once, in the wrong country, in the red." }, // Dec 13 2026 (Kat's answers) (looser head count)
      { s: 'solar', f: 'serious', t: "I was taken. I know that. Something took me. But they weren't. So why are they here?" },
      { s: 'elizabeth', f: 'neutral', t: "That's the right question. I've been hoping you'd ask that one first. It's the only one I can answer properly." },
      { s: 'elizabeth', f: 'neutral', t: "You were taken. They weren't." },
      { s: 'elizabeth', f: 'serious', t: "They came." },
      { n: "She opened the book.", sfx: 'book-open' },
      { n: "The pages went by under her gloved fingers with that sound like cards being shuffled by someone very good at it, faster than last time, and Solar saw faces go past, names, small careful paragraphs, and then, all at once, pages she knew. Not hers. Theirs. Hanni's round face. Yunjin's scowl. Jungwon, upright, in a coat. Akihiko with his hands wrapped. Haechan. Mitsuru. Page after page of people she had last seen holding on to her." },
      // CG: eqx-threads — an old red-bound book lying open across a woman's gloved hands, its pages fanned so a dozen of them show at once, a fine thread of gold sewn through the bottom edge of every page and running off the paper, all the threads pulled the same way.
      { cg: 'eqx-threads' },
      { n: "Every one of them had a thread through it." },
      { n: "A single strand of gold, finer than a hair, stitched through the paper along the bottom edge of the page, the way you'd stitch a hem, and then out, off the edge, into the air, where it went on, glinting, toward something. Elizabeth fanned the pages so that a dozen showed at once, and all the threads came off the bottom of the book at once like the strings of a dozen kites in the same wind, and every one of them pulled the same way." },
      { n: "Toward Solar. She could see it, now she was looking. The faint gold lines going across the Room, catching the red light, and meeting, somewhere about the middle of her chest, and going in." },
      { s: 'elizabeth', f: 'neutral', t: "They appeared on the night of the sixth. All at once. I was here, and I heard the book move, and when I opened it, there they were. I've never had a thread in this book before. I've never had to sew anything into it at all." },
      { s: 'elizabeth', f: 'neutral', t: "At the end of your year, when you were pulled, they held on to you. You remember. And holding didn't keep you. Nothing was ever going to keep you, not with what had hold of you." },
      { s: 'elizabeth', f: 'happy', t: "But it went with you. The holding. That's the part nobody expected. Every hand that closed on you was tied to you by its own grip, and when the way opened wide enough, they simply followed their own hands through. Like climbing a rope you'd tied yourself." },
      { s: 'elizabeth', f: 'neutral', t: "Nobody fetched them. Nobody stole them. Nobody asked. They came because they'd hold on to you anywhere, and anywhere turned out to include here." },
      { cg: null },
      { choose: [
        { t: "So it's my fault they're here.", notes: 1, then: [
          { s: 'elizabeth', f: 'serious', t: "No. {|}Listen to me. It's *theirs*." },
          { s: 'elizabeth', f: 'neutral', t: "That's the whole point of it. You didn't do it. They did. It's the one thing in all of this that belongs to them entirely, and you're not allowed to take it off them by feeling guilty. I won't have it." }
        ] },
        { t: "Can they go home?", notes: 3, then: [
          { s: 'elizabeth', f: 'neutral', t: "That's a very good question, and the honest answer is that I don't know yet. A thread runs both ways. That's the nature of thread." },
          { s: 'elizabeth', f: 'serious', t: "But I'd want them to be the ones who decide. Wouldn't you? It would be a great shame to arrive somewhere by your own hand and leave it by somebody else's." }
        ] },
        { t: "(Touch one of the threads.)", notes: 2, then: [
          { n: "She reached out and put one finger under the nearest thread where it crossed the air between them. It was warm. It hummed, very faintly, the way a wire hums in the wind, and she knew, without knowing how, that it was Hanni's, and that somewhere in the dorm Hanni had just turned over on her futon in the hall and put one hand out across the floor.", sfx: 'cloth' },
          { s: 'elizabeth', f: 'happy', t: "Gently. They're a great deal stronger than they look, but so is everyone." }
        ] }
      ] },
      { n: "Elizabeth closed the book on the threads, carefully, so they lay along the edge of the pages and didn't catch, and stood with it against her chest for a moment, looking at Solar in a way she hadn't last time. Not curious. Something that sat underneath curious.", sfx: 'book-close' },
      { s: 'elizabeth', f: 'neutral', t: "That's my answer. Here's my question. I'm afraid it's the other page." },
      { n: "She turned to it without having to look. Solar's page. The three hands from last year, quick and careful and round, edge to edge, into the border and over it. And at the bottom, the fourth." },
      { n: "It was longer. That was the first thing. A week ago it had run to the bottom of the page and, she'd thought, off it. It had. It had gone over the edge and on to the next page, and the next, in the same heavy hand, the same patient size, the same one word, line after line, pressed so hard into the paper that the letters stood up off it like a scar. *stay* *stay* *stay*." },
      { n: "In one place it had torn through. Not a small tear. Five pages, one after the other, ripped clean through in the shape of the word, as if whoever held the pen had leaned on it with the whole weight of a body." },
      { s: 'elizabeth', f: 'serious', t: "That was Saturday night. Late. During your {!red hour!}, I think, though time is difficult from in here." },
      { s: 'elizabeth', f: 'serious', t: "It writes every night. Always the same, always the same pressure. On Saturday it pressed so hard it went through five pages, and then it stopped for a little while, and then it went on, more gently, almost—" },
      { n: "She stopped. She looked at the torn pages for a moment with an expression Solar had never seen on her, and didn't have a name for, and then she found the word, and didn't like it." },
      { s: 'elizabeth', f: 'serious', t: "Almost pleased. As though something had gone very well for it." },
      { s: 'elizabeth', f: 'neutral', t: "I can't see who holds the pen. I can see almost everyone. I can't see that." },
      { s: 'elizabeth', f: 'neutral', t: "So here is my question. Have you seen this hand anywhere else? On your side. Anywhere at all." },
      { choose: [
        { t: "On my enrollment form. At school.", notes: 3, flag: 'eqx-eliz-form', then: [
          { n: "She said it before she'd decided to, and then she couldn't take it back, and she found she didn't want to. The form in the thin folder. The upright old-fashioned strokes, every one finished. The weight of it, standing up off the back of the paper under her thumb." },
          { s: 'elizabeth', f: 'serious', t: "...A form. At a school. With a stamp on it, I expect, and a date." },
          { s: 'elizabeth', f: 'serious', t: "Then someone on your side has a pen. And a desk, and a stamp, and a reason to want you in a register." },
          { s: 'elizabeth', f: 'neutral', t: "I find I'd rather it were a ghost. Ghosts don't fill in forms." },
          { s: 'solar', f: 'neutral', t: "I could bring it here." },
          { s: 'elizabeth', f: 'sad', t: "You can't. Things from your side don't come into the Room. I've tried. They arrive blank. I once had a whole newspaper turn up here, and it was beautifully folded, and there wasn't a word on it." },
          { s: 'elizabeth', f: 'neutral', t: "Keep it close. Somewhere you'd know if it moved." },
          { n: "Solar thought of the thin folder in the drawer of her desk, under her school things, and of the drawer, which didn't lock, and of how she'd checked it twice before bed without knowing why. She didn't say so. She looked at Elizabeth, and Elizabeth looked back, and neither of them said anything for a while." }
        ] },
        { t: "No. Nowhere.", notes: 2, then: [
          { s: 'elizabeth', f: 'neutral', t: "Good. Then it's only in here, and in here I can watch it." },
          { s: 'elizabeth', f: 'serious', t: "If you do see it somewhere, on your side, on anything, you'll tell me. Won't you. Even if it seems small. Especially if it seems small." }
        ] },
        { t: "(Don't answer.)", notes: 1, then: [
          { n: "She didn't answer. She looked at the torn pages instead. Elizabeth watched her not answer, for a long time, with her head a little on one side, and then nodded, very slightly, as if Solar had said something after all and she'd written it down." },
          { s: 'elizabeth', f: 'neutral', t: "Very well. When you're ready. I'm told people are ready on their own schedules. It's one of the most inconvenient things about them." }
        ] }
      ] },
      { n: "She closed the book. The sound it made was soft and final, like a door being shut properly, and for a moment she held it the way she'd held it last time, in both arms, flat against her chest, the way you'd hold a door shut against a wind.", sfx: 'book-close' },
      { s: 'elizabeth', f: 'happy', t: "Well. That's quite enough of that. I've been gloomy for an entire visit and I'm not built for it." },
      { s: 'elizabeth', f: 'neutral', t: "Now. I have requests. I always have requests. Most of them are business, and you'll find them where you always found them, and some of them will be dreadful." },
      { s: 'elizabeth', f: 'happy', t: "But one of them is personal. I'd like you to show me a door. In your town. Any door, I'm not particular. A door that closes properly, all the way, so that nothing at all comes through underneath." },
      { s: 'elizabeth', f: 'neutral', t: "I'd like very much to see how it's done." },
      { choose: [
        { t: "I'll find you a good one.", notes: 3, then: [
          { s: 'elizabeth', f: 'happy', t: "A good one. Yes. With a proper latch, and a frame that fits, and someone on the inside who knows how to shut it. I'll be looking forward to it enormously." }
        ] },
        { t: "Is this about the light under that one?", notes: 2, then: [
          { s: 'elizabeth', f: 'neutral', t: "It's about doors in general. I've taken an interest. People do take interests." },
          { s: 'elizabeth', f: 'neutral', t: "Theodore offered to mind that one for me, you know. While I rested. I told him no. He's terribly heavy-handed with doors. He'd only make it worse." }
        ] },
        { t: "Doors in my town don't seem to stay shut lately.", notes: 1, then: [
          { s: 'elizabeth', f: 'serious', t: "No. I'd noticed." },
          { s: 'elizabeth', f: 'happy', t: "Which is exactly why I'd like to see one that does. One good example. I find a good example does wonders for morale." }
        ] }
      ] },
      { n: "The hum changed under the floor. The numbers over the doors had begun, slowly, to count back down. Elizabeth lifted one gloved hand in her small formal wave, the girl at the station seeing somebody off, and then, as the white came in at the edges, did the thing Solar would remember all the next day without wanting to." },
      { n: "She turned round. Not to the elevator doors. To the one with the light under it. And stepped, very precisely, into the middle of the line of gold, so that the whole of it went out behind her dress, and stood there, perfectly straight, with the book in her arms, her back to Solar, facing the door." },
      { n: "The last thing Solar heard, before the dorm ceiling came back, was the faint gold hum of a dozen threads in the dark, all pulling the same way. And under it, from very far off, so faint it could have been the pipes, two polite knocks.", sfx: 'knock-2' },
      { place: 'Iwatodai Dorm', time: 'Late Night', bg: 'solar-dormroom-night', soft: true },
      { n: "She woke at four with her shoes still on and her hand closed on the blanket over her chest, holding something that wasn't there." },
      { n: "Out in the hall, through the door, someone was breathing on the floor. Slow and even, asleep. It took her a moment to remember: Hanni had dragged her futon out of her room on Monday night and laid it down across the corridor outside Hyein's door, and said it was because her room was cold." }
    ] },
    { after: '4/20', slot: 'after', title: '2: a door that closes properly', place: 'Iwatodai Dorm · Front', time: 'After School', music: 'velvet', scene: [
      { bg: 'iwotodaidorm-outside' },
      { n: "There was a card under her door when she got back from school. Red paper, heavy, folded once, with a single line on it in a hand like copperplate that had been taught by someone very strict and then allowed to enjoy itself: *I am at your gate. I have been at your gate since a quarter to three. It's a very good gate. — E.*", sfx: 'page' },
      { n: "She was. Standing on the pavement outside the dorm in the black dress and the little black cap, with the enormous book held flat against her chest in both arms, perfectly straight, regarding the street with polite, intense interest, as if the street were an exhibit and she'd paid for a ticket. A woman walking a dog had crossed to the other side to go round her. The dog had stopped and sat down and stared at her with its mouth open, and the woman was tugging the lead." },
      { s: 'elizabeth', f: 'happy', t: "There you are. I've been watching your street. Do you know, a man went past on a bicycle with a ladder? Upright. Through the air. I've never been so frightened for anyone in my life. He didn't seem to mind." },
      { s: 'elizabeth', f: 'neutral', t: "I've come about my request. The personal one. A door that closes properly. I thought, if I wait for you to bring one to the Room, it'll arrive blank, the way things do. So I've come to the doors instead." },
      { choose: [
        { t: "You can just come out? Into town?", notes: 2, then: [
          { s: 'elizabeth', f: 'neutral', t: "For an afternoon. If I'm careful, and I keep my book shut, and nobody at home notices. Theodore notices everything. Theodore thinks I'm in the archive, alphabetizing." },
          { s: 'elizabeth', f: 'happy', t: "I left him a note. It says *alphabetizing*. That's not a lie. I shall alphabetize something this afternoon if it kills me." }
        ] },
        { t: "(Hold out your arm for her, like an escort.)", notes: 3, then: [
          { n: "She held out her arm, elbow crooked, the way people did in old films. Elizabeth looked at it for a long moment with enormous seriousness, and then shifted the book to one arm and put her gloved hand through Solar's elbow, very precisely, as if she were fitting a key into a lock she'd read about." },
          { s: 'elizabeth', f: 'happy', t: "Oh, this is good. This is very good. I see why people do this. You can't get lost. You can't be carried off by a man with a ladder." }
        ] },
        { t: "I've got a few doors in mind.", notes: 2, then: [
          { s: 'elizabeth', f: 'happy', t: "A *few*. A tour. Oh, I hoped it would be a tour. I've brought a pencil." }
        ] }
      ] },

      { n: "The first door was the dorm's own. She'd thought it was the obvious place to start. Elizabeth stood in front of it on the step with her head on one side and examined it top to bottom the way a doctor examines a tongue: the frame, the hinges, the brass handle, the little window, the bolt, the chain, and the sheet of paper taped to the inside of the glass at eye level in Hanni's handwriting, in three languages, the third one Fuuka's careful Japanese, *NOBODY OPENS A DOOR IN THE RED. NOBODY. — Mgmt.*" },
      { s: 'elizabeth', f: 'neutral', t: "That's a good door. A strong door. It's had a great many people come through it who loved each other, you can tell. Doors keep it in the wood." },
      { s: 'elizabeth', f: 'serious', t: "But it's nervous. Look at it. Three locks and a sign. A door that closes properly doesn't need a sign. It just closes." },
      { s: 'elizabeth', f: 'neutral', t: "...And somebody's going to put their hand on that handle one night soon, from the other side, and I don't think the sign will help. I don't say that to be gloomy. I say it as someone who's read a lot of signs." },
      { n: "Solar looked at the handle. Brass, worn bright in the middle by every hand in the dorm. It looked like a handle. She didn't like that Elizabeth had said *soon*, and she didn't ask, and Elizabeth didn't offer, and they went down the steps." },

      { place: 'Iwatodai · Konbini', time: 'After School', bg: 'eqx-iwatodai-konbini-day', soft: true },
      // BG: iwatodai-konbini-day — the front of a small Japanese convenience store on a sunny shopping street in the afternoon, glass automatic doors, posters in the windows, a bicycle parked outside.
      { n: "The second door was the konbini on the corner of the strip, because she wanted to see Elizabeth meet an automatic door, and she wasn't sorry." },
      { n: "Elizabeth stopped a meter from it. It opened. She took a startled step back. It closed. She stepped forward. It opened. She stood very still, holding her book, and it stayed open, waiting, humming faintly to itself, with the cold breath of the shop's air coming out round her ankles, and her face went through astonishment and delight and a sort of slow dawning horror in about four seconds.", sfx: 'chime' },
      { s: 'elizabeth', f: 'happy', t: "It's *waiting* for me. It knew I was coming. How marvelous. How polite." },
      { s: 'elizabeth', f: 'serious', t: "...Does it do {_that for everyone_}?" },
      { s: 'solar', f: 'serious', t: "Everyone. Anyone who walks up to it." },
      { s: 'elizabeth', f: 'serious', t: "Anyone at all. Without asking who they are. It simply sees something standing in front of it and opens." },
      { n: "She looked at it for a long time. The door hummed, open. A schoolboy squeezed past her with a bag of crisps, and then a woman with a baby, and the door stayed open for all of them, and Elizabeth watched each of them go in with an expression Solar couldn't read." },
      { s: 'elizabeth', f: 'neutral', t: "No. Not this one. This is the opposite of what I came for. This is a door that's forgotten what it's for. I find it rather tragic. I'm going to buy something from it anyway, out of pity." },
      { choose: [
        { t: "(Buy her a melon bread.)", notes: 3, then: [
          { n: "She bought her a melon bread, the cheap kind with the crackled sugar top, and Elizabeth held it in its plastic in both hands on the pavement outside and looked at it the way she'd looked at the ladder man, and then opened it, very carefully along the seam, and took a bite, and closed her eyes." },
          { s: 'elizabeth', f: 'happy', t: "...Oh. Oh, that's unreasonable. That's a cloud someone's baked. I'm going to have to sit down." },
          { n: "She didn't sit down. She ate the whole thing standing on the pavement outside the konbini in tiny precise bites, and folded the plastic into a perfect small square afterwards, and put it in her book, between two pages, to keep." }
        ] },
        { t: "(Let her pick something.)", notes: 2, then: [
          { n: "She chose for a very long time, up and down every aisle, and came to the counter in the end with a single box of matches, which she paid for with a coin Solar had never seen, gold and stamped with a door, that the clerk looked at and handed back and then let her have the matches anyway, for some reason, blinking.", sfx: 'coins' },
          { s: 'elizabeth', f: 'happy', t: "For lighting. In case. One never knows what one will need to light." }
        ] }
      ] },

      { place: 'Iwatodai · Residential Street', time: 'After School', bg: 'outside-daytime-neighborhood', soft: true },
      { n: "They took the long way back, down the dorm's own street toward the river, because Elizabeth wanted to see *a lot of doors in a row, like a library*. The street was quiet in the late afternoon. Tidy houses behind low walls, gates and steps and front doors in a row, a cat on a wall, someone's washing out.", sfx: 'steps-concrete' },
      { n: "At the third house from the bottom Elizabeth stopped." },
      { n: "It was nothing. An ordinary house. A little gray two-story with a wooden door painted dark green, a mat, a plant in a pot going yellow at the edges. The curtains were drawn, upstairs and down, in the middle of the afternoon." }, // Dec 13 2026 (Kat's answers) (American spelling)
      { s: 'elizabeth', f: 'serious', t: "{.This one's been knocked on..}" },
      { s: 'solar', f: 'surprised', t: "...How do you know?" },
      { s: 'elizabeth', f: 'serious', t: "Doors keep it. {|}I told you. In the wood." },
      { s: 'elizabeth', f: 'serious', t: "Somebody stood here a long time. Very still. Being very polite. Knocking, and waiting, and knocking. Twice, and waiting, and twice. Not to get in. Just to be heard knocking." },
      { s: 'elizabeth', f: 'neutral', t: "...Whoever lives here didn't answer. Good for them. But they heard. You can tell that too. Look at the curtains." },
      { ifFlag: 'eqx-aigis-log', then: [
        { n: "The third house at the bottom of the street. Aigis's eleven seconds on the night of the twelfth: one heartbeat not in a coffin, standing at a door, knocking twice, politely, resting heart rate forty. Solar looked at the green door and the drawn curtains and didn't say any of that out loud." }
      ] },
      { choose: [
        { t: "(Take her arm. Walk on.)", notes: 3, then: [
          { n: "She took Elizabeth's arm and walked on, not fast, because fast would have meant something. Elizabeth let herself be walked. At the bottom of the street she looked back over her shoulder at the green door, once, with an expression of grave sympathy, the way you'd look back at somebody sitting alone in a waiting room." }
        ] },
        { t: "Can you tell who it was?", notes: 2, then: [
          { s: 'elizabeth', f: 'sad', t: "No. That's the part I can't. I can see almost everyone. I can't see that." },
          { s: 'elizabeth', f: 'neutral', t: "It's the same hand, I think. The one on your page. Something that presses hard, and is very patient, and very polite, and doesn't sign its name." }
        ] }
      ] },

      { place: 'Paulownia Mall · Café Door', time: 'After School', bg: 'paulownia-mall', soft: true },
      { n: "It was at the mall that it happened, the thing Solar would think about later, in the red, with her hand on her chest." },
      { n: "They'd gone in to look at the doors of the shops, which Elizabeth found disappointing, mostly glass, *a door you can see through is only a window that's lost its nerve*, and on the way out, at the café by the entrance, the one with the heavy wooden door and the brass push plate, an old woman was coming out with a stick, slowly, and Elizabeth stepped forward and held the door for her." },
      { n: "That was all. Anyone would have. The old woman thanked her and went past. And then a man was coming out behind the old woman, so Elizabeth kept holding it. And then two schoolgirls, going in. And a mother with a pushchair. And a man in a suit, on his phone, who didn't look at her. And a boy. And another." },
      { n: "She didn't let go. She stood in the doorway with the book under one arm and her gloved hand flat on the wood, holding it wide, smiling at each of them as they went through, in and out, and the door stayed open, and stayed open, a minute, two, and the café's warm air came out past her into the mall, and still she stood there, perfectly straight, with her hand on it, as if letting go were a thing she'd heard about and never been taught." },
      { choose: [
        { t: "Elizabeth. You can let go now.", notes: 3, then: [
          { n: "She looked round at Solar's voice. For a second, just a second, her face had nothing on it at all, not delight, not curiosity, nothing, the face of someone woken suddenly and not sure yet where they are. Then she looked at her own hand on the door, and at the people still coming, and back at Solar." },
          { s: 'elizabeth', f: 'sad', t: "...Can I? There's always someone else coming. I'd hate for it to shut on someone." }
        ] },
        { t: "(Go and put your hand over hers on the wood.)", notes: 3, then: [
          { n: "She went over and put her hand over Elizabeth's on the push plate, and felt how hard she was pressing, how stiff the arm was all the way up, as if she'd been holding up something much heavier than a café door." },
          { s: 'elizabeth', f: 'neutral', t: "...Oh. I'm pressing quite hard, aren't I. I hadn't noticed." }
        ] }
      ] },
      { s: 'elizabeth', f: 'neutral', t: "I find it very difficult to let go of a door, once I've got hold of one. It feels rude. It feels like somebody might be just about to come through it, a step behind, and if I let go they'll walk into the wood." },
      { s: 'elizabeth', f: 'sad', t: "...I suppose that's why I wanted to see one closed. Properly. By someone who knows how." },
      { s: 'elizabeth', f: 'neutral', t: "Show me. {|}Please. I'd like to see how it's done." },
      { choose: [
        { t: "(Show her. Look. Let go. Listen for the latch.)", notes: 3, flag: 'eqx-eliz-door-shown', then: [
          { n: "She took Elizabeth's hand off the door, gently, one finger at a time, the way you'd unhook a child's hand from a railing, and then she looked out at the mall. Nobody coming. She looked the other way, into the café. Nobody coming." },
          { s: 'solar', f: 'tender', t: "You look. Both ways. If somebody's coming, you wait for them. If nobody is, you let go." },
          { n: "She let go. The door swung slowly closed on its heavy hinge, and met the frame, and the latch went into the strike with a small clean click, the sound of something finished.", sfx: 'latch' },
          { s: 'solar', f: 'happy', t: "That's it. That's all it is. If somebody comes later, they knock, and you open it again. It's not forever. It's just closed." },
          { n: "Elizabeth stood looking at the closed door with an expression of such complete attention that a man coming toward it with a tray of coffees stopped and went round to the other entrance." },
          { s: 'elizabeth', f: 'neutral', t: "...*It's just closed.* Not forever. Just closed." },
          { s: 'elizabeth', f: 'happy', t: "Again. Do it again. No, let me. I'll look both ways. I'm very good at looking." },
          { n: "She opened the door. She looked both ways, enormously carefully, for much too long. Nobody coming. Her hand stayed on the plate for one breath, two, three, and Solar watched her arm go stiff again, and then, with visible effort, like a person stepping off a high diving board, she let go.", sfx: 'door-open' },
          { n: "The latch clicked. Elizabeth flinched at it, very slightly, and then laughed, out loud, astonished, and clapped once, the book pinned under her arm.", sfx: 'latch' }
        ] },
        { t: "(Close it with her. Both hands on the wood.)", notes: 3, flag: 'eqx-eliz-door-shown', then: [
          { n: "She put her own hand flat on the door beside Elizabeth's, so there were two hands on the wood, and looked both ways, and said *now*, and they both let go at the same time." },
          { n: "The door swung shut and the latch clicked, and Elizabeth's hand stayed in the air where the wood had been for a second, open, the fingers spread, and then she looked at it, and folded it carefully against her chest, as if it had done something brave without her.", sfx: 'door-close' },
          { s: 'elizabeth', f: 'happy', t: "Together. Yes. That's easier. That's much easier than I thought. I should have asked for help with it ages ago." },
          { s: 'elizabeth', f: 'sad', t: "...I've never asked anyone to help me with a door. It never occurred to me there was anyone to ask." }
        ] }
      ] },

      { place: 'Iwatodai Dorm · Front', time: 'Evening', bg: 'iwotodaidorm-outside', soft: true },
      { n: "She walked her back to the gate in the last of the light. Elizabeth had her book shut tight against her chest with something new pressed between its pages, and a pencil behind her ear that Solar hadn't seen her put there, and she'd written something on the inside of her wrist in very small letters that she covered with her glove when she saw Solar looking." },
      { s: 'elizabeth', f: 'happy', t: "Thank you. That was a very good door. The best one I've ever seen. It was nothing special, which was the special thing about it." },
      { s: 'elizabeth', f: 'neutral', t: "I'll practice. I have a great many doors where I am, and some of them could stand to be closed properly." }, // Dec 13 2026 (Kat's answers) (American spelling)
      { s: 'elizabeth', f: 'serious', t: "...One of {_them in particular_}." },
      { n: "She didn't say which. She didn't need to. Solar thought of the line of gold under the door in the Room, and of Elizabeth standing in it with her back to her, perfectly straight, the hem of the black dress across the light." },
      { choose: [
        { t: "When you close it, do you want someone there?", notes: 3, then: [
          { s: 'elizabeth', f: 'neutral', t: "...I hadn't thought of that." },
          { s: 'elizabeth', f: 'sad', t: "I'd assumed it would be me. On my own. It's my door. I'm the one who held it." },
          { s: 'elizabeth', f: 'neutral', t: "But you made it look so much less frightening, standing beside it. I'll think about it. I'll think about it very seriously." }
        ] },
        { t: "It's just closed. Not forever.", notes: 2, then: [
          { s: 'elizabeth', f: 'happy', t: "Not forever. Yes. I wrote it down. On my wrist. Don't tell Theodore, he thinks ink on skin is barbaric." }
        ] },
        { t: "(Hug her.)", notes: 2, then: [
          { n: "She hugged her, over the book, which was in the way, and Elizabeth went rigid with surprise, and then, slowly, put one arm round Solar's back, the free one, and patted twice, very carefully, the way she'd seen people do it from the other side of a great many pages." },
          { s: 'elizabeth', f: 'happy', t: "...Oh. That's unreasonable. Nobody warned me about that." } // Dec 13 2026 (review) (the melon bread was one choice)
        ] }
      ] },
      { s: 'elizabeth', f: 'neutral', t: "Now. Come tonight. Late, when the red's gone. I've something to lay out for you, and it's taken me what you'd call all night, and I'd very much like you to see it before I lose my nerve and put it all back in the right order." },
      { n: "She stepped back from the gate, and lifted one gloved hand in her small formal wave, the girl at the station, and turned, and walked away up the street in the dusk, very straight, with the book against her chest.", sfx: 'steps-concrete' },
      { n: "At the corner she stopped. There was a door there, a little side door to the alley behind the bakery, standing open a hand's width, propped with a brick. Solar watched her look at it. Look both ways. And then, very deliberately, bend down, and move the brick, and let the door go, and wait, with her head on one side, until it clicked." },
      { n: "Then she went round the corner, and when Solar got there a moment later the street was empty, all the way to the end, and the bakery door was shut, and there was nobody on it at all except, faintly, on the brass of the handle, the print of a small gloved hand." }
    ] },
    { after: '6/13', slot: 'evening', title: '3: a house where everyone is fed', place: 'Iwatodai · The Oka Boarding House', time: 'Evening', music: 'velvet', scene: [
      { bg: 'iwotodaidorm-outside' },
      { n: "The red card was under her door on Sunday morning, folded once, the copperplate hand gone a little wild at the ends of its letters, the way handwriting goes when somebody's written something they're excited about and tried to be calm: *I have been invited to supper. I have never been invited to anything. I don't know what one does with one's hands. Please come and show me. Six o'clock. Your gate. — E.*", sfx: 'page' },
      { n: "And under that, smaller, added after, in a different pressure of the pen: *It is the lady with the gloves. By the river. She asked me at her gate on Thursday whether I'd eaten. Nobody has ever asked me that.*" },
      { n: "Solar read it twice standing in the doorway in her socks. Then she sat down on the edge of her bed with the card in her lap and read it a third time, and the rain went on outside, and something in her stomach went slowly and carefully cold, the way a glass goes cold when you fill it from the tap." },
      { n: "At six Elizabeth was at the gate. She'd brought the book, of course. She'd also brought a gift, wrapped in red paper so neatly the corners looked machined, held out in front of her in both hands like a tray, and she'd put on gloves, white ones, different from her usual, and Solar looked at the gloves and didn't say anything." },
      { s: 'elizabeth', f: 'happy', t: "I've read that one brings something. To a house. So I've brought something. It's a box of matches, wrapped. I hope she lights things." },
      { s: 'elizabeth', f: 'neutral', t: "And I've read that one wears gloves to supper, in some books. Older books. She wears gloves. I thought it would be polite to match." },
      { choose: [
        { t: "You don't have to match her. Wear what you like.", notes: 3, then: [
          { s: 'elizabeth', f: 'neutral', t: "Oh. {|}Don't I?" },
          { n: "She looked down at her hands, considering, and then took the white gloves off, finger by finger, and put them inside the cover of her book, and held out her bare hand in front of her face and looked at it with interest, as if she hadn't seen it in some time." },
          { s: 'elizabeth', f: 'happy', t: "There. My own hands. They'll have to do." }
        ] },
        { t: "(Take her arm. Like last time.)", notes: 3, then: [
          { n: "She crooked her elbow. Elizabeth fitted her gloved hand through it with great precision, the key into the lock, and sighed with satisfaction, and they set off down the hill toward the river with the matches held out in front of them like an offering." }
        ] },
        { t: "Elizabeth. Are you sure about this?", notes: 2, then: [
          { s: 'elizabeth', f: 'happy', t: "Not at all. That's what's so exciting. I'm never not sure about anything. I can't remember the last time." }
        ] }
      ] },

      { place: 'Iwatodai · The Oka Boarding House', time: 'Evening', bg: 'eqx-oka-gate', soft: true },
      { n: "At the gate Elizabeth stopped, the way she'd stopped at the dorm door and the konbini and the third house from the bottom, and looked at it top to bottom. The low wooden gate. The plain iron hook in the iron eye. The street side." },
      { s: 'elizabeth', f: 'happy', t: "Oh, look. It only opens from out here. Somebody wants visitors very, very much. That's rather sweet." },
      { n: "She lifted the latch herself, delighted, before Solar could, and went in, and stopped again on the path under the persimmon tree, and looked at the house, the door, the lamp lit in the hall, and her head went a little on one side. Solar waited for it. *This one's been knocked on.* *Doors keep it.*", sfx: 'latch' },
      { n: "Elizabeth looked at the boarding house door for a long time. Then she looked at Solar, and her face had something on it Solar had never seen there: not delight, not curiosity. A small, polite puzzlement, like someone who's opened a book to the page they wanted and found the page blank." },
      { s: 'elizabeth', f: 'neutral', t: "I can't read it." },
      { s: 'elizabeth', f: 'neutral', t: "Every door I've ever met keeps something. Who's been through it. Who's waited. This one's just… a door. As if nobody had ever come or gone through it at all." },
      { s: 'elizabeth', f: 'happy', t: "Isn't that refreshing? I'm going to enjoy myself enormously. I'm not going to read anything all evening." },
      { n: "She went up the path. At the side of it, under the persimmon tree, she passed the well with its heavy stone cap and its blue hydrangeas and didn't look at it at all, not once, which Solar noticed only afterward, on the walk home, because Elizabeth looked at everything.", sfx: 'steps-concrete' },

      { place: 'The Oka Boarding House · Front Room', time: 'Evening', bg: 'eqx-oka-dining-room', soft: true },
      // BG: oka-dining-room — the long low dining table set for many with mismatched bowls, a lamp hanging low, rain on the garden window at the end.
      { n: "The long table was full. Sunday, so the guesthouse had come early: Jaehyun at his usual place, Cherry by the door, Minji with her camera in her lap, and at the end nearest the kitchen Nozomi, already on his second bowl, who looked up at Elizabeth coming in and stopped chewing for the first time Solar had ever seen him stop chewing." },
      { n: "Mrs. Oka was at the door of the front room, just inside it, her apron on, her gloves floured, and her whole face lit when she saw them, slowly and completely, the lamp in the window." },
      { s: 'mrsoka', f: 'happy', t: "There she is. And she's brought her friend. Oh, look at you, all in black and red, like a lacquer box. Come in, come in, both of you. Mind the step, it's higher than you think." },
      { s: 'elizabeth', f: 'happy', t: "Good evening. Thank you for having me. I've brought matches." },
      { n: "She held out the box in its perfect red paper. Mrs. Oka took it in both gloved hands and looked down at it, and then up at Elizabeth, and laughed, the short warm embarrassed laugh, and said she'd never been given a nicer thing, and put it on the shelf over the stove where everybody could see it, beside the tin with the cranes." },
      { n: "She'd laid Elizabeth a place. Of course she had. In the middle of the table, across from Solar, with a cushion a little thicker than the others and a cup already there, and the tea in the cup was a color Solar had never seen tea be, a clear pale blue, like light through a bottle." },
      { s: 'mrsoka', f: 'neutral', t: "Butterfly pea. With a little lemon in. I had a feeling." },
      { n: "Elizabeth picked it up. She looked at it. She drank, and put it down, and looked at it again, and then at Mrs. Oka, who had already gone round behind Nozomi with the rice pot." },
      { s: 'elizabeth', f: 'neutral', t: "...She knew how I take my tea." },
      { s: 'elizabeth', f: 'neutral', t: "I didn't know how I take my tea. {|}I've never taken it anywhere." },

      { n: "Halfway through the soup Jaehyun got up to carry the empty rice pot to the kitchen for her, the way he did now, and a minute later Mrs. Oka followed him with the kettle, and stopped at the kitchen door, her own kitchen door, with somebody in it, and knocked on the frame. Twice. Two small polite knocks with one knuckle. And waited, until Jaehyun said *yes?* from inside, before she went in.", sfx: 'knock-2' },
      { n: "Elizabeth ate supper with absolute seriousness and enormous joy, tiny precise bites, her eyes closing at every new thing. Grilled fish. Pickled radish. Rice. A clear soup with a single slice of something floating in it like a moon. She asked the name of each dish, and repeated it, and wrote it in pencil on the inside of her wrist where she'd written *not forever*, until her wrist ran out and she started on the other." }, // Dec 13 2026 (review) (the melon bread was one rank-2 choice)
      { n: "The table loved her. It couldn't help it. Cherry asked her where she was from and she said *a room*, and Cherry said *same*, and they shook hands across the soy sauce. Minji lifted her camera, once, toward the black dress, and then put it down again without filming, and frowned at it, as if it had refused. Jaehyun explained the pickles. Nozomi offered her his last piece of fish, which nobody at that table had ever seen him do, and she took it with a small formal bow, and he went pink to his ears." },
      { choose: [
        { t: "(Show her how to hold the chopsticks properly.)", notes: 3, then: [
          { n: "She leaned across the table and fixed Elizabeth's fingers on the chopsticks, the bottom one still, the top one moving, and Elizabeth watched her own hand as if it belonged to someone she was very fond of, and picked up a single grain of rice, and held it up to the lamp, and the whole table clapped." },
          { s: 'elizabeth', f: 'happy', t: "One grain. I'm going to remember this grain for the rest of my life." }
        ] },
        { t: "(Watch Mrs. Oka watching her.)", notes: 2, then: [
          { n: "Mrs. Oka didn't sit. She never sat. She went round behind them with the pot and the kettle, filling, setting down, and every time she passed behind Elizabeth she slowed, very slightly, and looked down at the top of the little black cap, and once she put out a gloved hand as if to touch it, the way she'd pat Nozomi's head, and stopped a centimeter short, and went on." },
          { n: "Elizabeth didn't notice. Or she did, and went on eating. With Elizabeth you could never tell which was the polite one." }
        ] },
        { t: "(Eat. Let her have the table.)", notes: 2, then: [
          { n: "She ate, and let Elizabeth have the table, and watched her have it, and thought that she'd never once seen Elizabeth in a room with more than two people in it, in any life, and that she looked, for the first time, exactly like what she'd asked to be, in the very first year: someone out in the world." }
        ] }
      ] },
      { n: "The tin came round at the end, the one with the cranes, open, the rice cakes white and round in their paper cases. Elizabeth took one. She held it on her palm and looked at it for a long moment, and then bit, carefully, and chewed, and stopped." }, // Dec 13 2026 (review) (the melon bread was one rank-2 choice)
      { n: "Her face didn't change. Her face was exactly as delighted as before. But she held the rest of the rice cake on her palm without lifting it again, and after a moment she said, quite softly, to nobody, the way she'd read a fact out of her book." },
      { s: 'elizabeth', f: 'neutral', t: "...It tastes sad. Isn't that odd? It's lovely, and it tastes like a coat that's been in a cupboard all winter." },
      { n: "Nobody heard her but Solar. Mrs. Oka was at the stove with her back to them, humming. Elizabeth wrapped the rest of the rice cake in a paper napkin, very neatly, and put it between two pages of her book, to keep." }, // Dec 13 2026 (review) (the melon bread was one rank-2 choice)

      { place: 'The Oka Boarding House · Hall', time: 'Evening', bg: 'eqx-oka-kitchen', soft: true },
      { n: "At the door, when the guesthouse had gone off down the wet street in a clump under three umbrellas, Mrs. Oka took Elizabeth's hand in both of hers. Gloved on gloved, or gloved on bare, depending on what Solar had told her at the gate, and either way Solar watched it the way she'd watched the darning, and couldn't look away." },
      { s: 'mrsoka', f: 'happy', t: "You'll come again. You'll come every Sunday. And you'll stay, won't you, one of these nights? There's a room. There's always a room. You'd like it here, I think. You'd never have to go back to wherever it is you keep yourself." },
      { s: 'mrsoka', f: 'neutral', t: "Stay, child. {|}You've been on your own a very long time. I can always tell." },
      { n: "Elizabeth looked at her. At the lit, kind, lamp-in-the-window face, close, and the gloved hands round hers. And she smiled, the whole smile, brighter than Solar had ever seen it, and said it as if it were the most delightful thing in the world." },
      // CG: eqx-not-allowed — the lamplit doorway of an old Japanese house at night, a woman in an apron and white cotton gloves holding both hands of a smiling woman in a black dress and red-banded black cap who holds a large book under one arm, rain beyond the door.
      { cg: 'eqx-not-allowed' },
      { s: 'elizabeth', f: 'happy', t: "I'm not allowed. Isn't that a shame?" },
      { n: "Mrs. Oka's face didn't change. It stayed lit, warm, the lamp. But her hands, round Elizabeth's, went still. Completely still, the way a cat goes still, and stayed that way for exactly as long as it took the rain to sound loud in the hall, and then patted, twice, and let go." },
      { s: 'mrsoka', f: 'neutral', t: "Well. Rules are rules. I'll keep your place anyway." },

      { cg: null },
      { place: 'Iwatodai · River Road', time: 'Night', bg: 'iwatodai-riverside-night', soft: true },
      { n: "They walked back along the river because Elizabeth wanted to see the water at night, and the rain had thinned to almost nothing, a fine cold mist that hung in the lamp light and made halos round everything. Elizabeth had her book shut against her chest. She'd been quiet since the gate, which wasn't like her." },
      { s: 'elizabeth', f: 'neutral', t: "She asked me to stay. Did you hear? Nobody has ever asked me to stay anywhere. People ask me to leave, mostly. Politely. Igor asks me to *return*, which is different." },
      { s: 'elizabeth', f: 'sad', t: "...I said I'm not allowed, and it was true, and I felt it come out of my mouth like a door shutting. And it was lovely. It was the loveliest thing I've ever said no to." },
      { n: "They walked. The river went past on their left, black and fast with the rain, and Elizabeth watched it the whole way, the way you'd watch something you'd read about in a great many books and never been sure was real.", sfx: 'steps-concrete' },
      { s: 'elizabeth', f: 'serious', t: "I'd like your opinion on something. A door. You know the one. Or you know there's one." },
      { s: 'elizabeth', f: 'serious', t: "I've been practicing. Every evening, on the small ones. Look both ways, let go, listen for the latch. I'm quite good now. I can do a cupboard in under a minute." }, // Dec 13 2026 (Kat's answers) (American spelling)
      { s: 'elizabeth', f: 'sad', t: "But that one. Every time I go to it, I think, somebody might be just about to come through. A step behind. And if I let go now, they'll walk into the wood. And I don't know who it would be, and I don't know if they're coming, and I hold it." },
      { s: 'elizabeth', f: 'neutral', t: "So. Should I keep holding it? You're the person I'd ask, if I were the sort of person who asked. I'm trying it. Asking. I've read it's done with the eyebrows. Is this right?" },
      { choose: [
        { t: "Hold it. As long as it takes. Someone may still be a step behind.", notes: 3, tally: { cakes: 1, 'asks.elizabeth': 'yes' }, then: [
          { n: "Elizabeth let out a breath. She hadn't known she was holding it, Solar thought, and then thought, no, she always knows." },
          { s: 'elizabeth', f: 'happy', t: "Yes. Yes, that's what I said I'd do. Last year. *As long as it takes.* I said it to you in March and I meant it, and I'm glad to be told I was right to mean it." },
          { s: 'elizabeth', f: 'neutral', t: "It's heavy. It's terribly heavy. But it's mine to be heavy. Thank you." },
          { n: "She said it brightly, and squeezed Solar's arm, and they walked on, and Solar felt the mist settle on her face and her hair and her hands, cold, and somewhere very far off, down the river, past the bridge, so faint it might have been a boat, two knocks on wood, and then nothing.", sfx: 'knock-2' }
        ] },
        { t: "Close it. Like the café door. Look both ways and let go.", notes: 2, tally: { 'asks.elizabeth': 'no' }, then: [
          { n: "Elizabeth stopped walking. She stood on the river road in the mist with the book against her chest and looked at Solar, and for a second her face was the face from the café, woken suddenly, nothing on it at all." },
          { s: 'elizabeth', f: 'sad', t: "...I'm not sure I can. Not that one. You don't know who might be on the other side of it." },
          { s: 'elizabeth', f: 'neutral', t: "But I asked. And you answered. I'll think about it. I'll think about it very hard. I may not like you for a day or two." },
          { n: "She walked on. She didn't take Solar's arm again until the bridge, and then she did, very lightly, without looking.", sfx: 'steps-concrete' }
        ] },
        { t: "It's your door. Your hand's on it, not mine. Whichever way it swings, I'll be on the river road after.", notes: 2, tally: { choose: 1, 'asks.elizabeth': 'choose' }, then: [
          { n: "Elizabeth was quiet for a long time. They walked a whole lamp to the next, and the next, through the halos, and the river went past, and she didn't say anything at all, and when she did her voice was smaller than Solar had ever heard it." },
          { s: 'elizabeth', f: 'sad', t: "...That isn't an answer. I wanted an answer. I've never wanted one before. It's very uncomfortable." },
          { s: 'elizabeth', f: 'neutral', t: "*Mine.* You're the second person tonight to hand me something and call it mine. She did it with a room. You did it with a door. I liked yours better, and I don't know why, and it made me want to cry." },
          { s: 'elizabeth', f: 'neutral', t: "Thank you. I think. I'll tell you which, later. It may take me some time. I don't usually have to decide things. I usually have to keep them." }
        ] }
      ] },
      { place: 'Iwatodai Dorm · Front', time: 'Night', bg: 'iwotodaidorm-outside', soft: true },
      { n: "At the dorm gate she stopped, and lifted her free hand in the small formal wave, and then didn't go. She stood looking up at the dorm door, three locks and the sign in three languages, as if she'd remembered something on the way and was deciding whether to say it." },
      { s: 'elizabeth', f: 'neutral', t: "She knocks twice. Before she goes into a room. Did you notice? Even her own kitchen, when there's someone in it. Twice, and waits." },
      { s: 'elizabeth', f: 'happy', t: "I knock once. Theodore knocks three times, because he's anxious. Everyone has a knock. It's how you can tell people apart in the dark." },
      { n: "She said it lightly, the way she'd say a fact about doors. Then she turned and went up the street in the mist, very straight, with the book against her chest and the rice cake pressed between its pages, and at the corner she was gone, and the street was empty all the way to the end, and Solar stood at the gate with her hand on the cold iron for a long time, counting, without meaning to, two." }
    ] },
    { after: '7/4', slot: 'after', title: '4: a line in the water', place: 'Port Island · Pier', time: 'Daytime', music: 'velvet', scene: [
      { bg: 'iwotodaidorm-outside' },
      { n: "The rain had stopped for a day, the way it did sometimes in July, as if it had gone to see about something else and would be back. The street outside the dorm steamed. The card was under her door when she came down for breakfast, red, folded once, the copperplate neat again, every stroke finished, the way handwriting goes when someone has had a great deal of time to practice being calm." }, // Dec 13 2026 (Kat's answers) (American spelling)
      { n: "*I am told that there is a place at the very end of the land where people stand with a string and ask the sea for things, and the sea sometimes says yes. I should like to ask it something. The long one, on the island. After lunch. — E.*" },
      { n: "And under it, smaller: *I have been practicing the doors. I did eleven cupboards on Thursday. Theodore thinks there is something wrong with the cupboards.*" }, // Dec 13 2026 (Kat's answers) (American spelling)
      { place: 'Port Island · Pier', time: 'Daytime', bg: 'port-island-pier', soft: true },
      { n: "She was at the gate of the pier at one, standing very straight on the hot concrete with the book against her chest, regarding the sea with the polite, intense interest she gave to everything, and the sea, flat and green and glittering under a white sky, didn't seem to notice her back. Gulls stood on the bollards in a row. The air smelled of salt and diesel and something frying a long way off." },
      { s: 'elizabeth', f: 'happy', t: "There you are. It's enormous. Nobody told me it would be *enormous*. In the books it's always just *the sea*, as if that were a reasonable size for something to be." },
      { s: 'elizabeth', f: 'neutral', t: "...There's only one person asking it anything. I thought there would be a crowd. I read that there would be old men, in a row, with buckets." },
      { n: "There had been. Solar remembered them from last year, from walking the pier with Akihiko at dusk: six or seven of them along the far end, on folding stools, with rods and radios and buckets of bait and flasks of something, arguing about baseball. The pier ran three hundred meters out into the bay, all the way empty now, and at the very end of it, by the last bollard, one man sat on a stool with his back to the land and a line in the water, alone." },
      { choose: [
        { t: "(Hold out your arm. Walk her out to him.)", notes: 3, then: [
          { n: "She crooked her elbow. Elizabeth fitted her hand through it with a small satisfied sigh, the key into the lock, and they walked out along the pier in the heat, slowly, because Elizabeth stopped to look over the rail at every jellyfish, and there were a great many jellyfish." }
        ] },
        { t: "There used to be more of them.", notes: 2, then: [
          { s: 'elizabeth', f: 'neutral', t: "Did there? Where did they go?" },
          { n: "Solar didn't answer. She didn't know how to say *to supper*, out here, in the sun, without it sounding like the beginning of something she didn't want to hear the end of. Elizabeth looked at her not answering, and then down the long empty pier at the one man, and her head went a little on one side." }
        ] }
      ] },
      { n: "He was old, brown as a walnut, in a cap and a vest and rubber boots, with a radio at his feet turned down so low it was only a murmur of a game somewhere. He looked up at them coming, at the black dress and the cap and the book, and didn't seem surprised, which Solar would think about later. He seemed like a man who'd stopped being surprised by what came down the pier some weeks ago." },
      { s: 'fisherman', t: "{.Afternoon.}. You're the one runs with the boxer. He runs this every morning like it owes him money." }, // Dec 13 2026 (review) (route label: plays on every route)
      { s: 'fisherman', t: "...And who's this. You look like you came off the front of a biscuit tin." },
      { s: 'elizabeth', f: 'happy', t: "Good afternoon. I've come to ask the sea for something. I've been told you know how." },
      { s: 'fisherman', t: "Ask it? Ha. You don't ask it anything, miss. That's the first thing. You put your line in and you shut up and you wait. Sea doesn't like being asked. Nobody does, much." },
      { n: "He had a second rod. He'd had it leaning against the rail beside him, already strung, as if he'd been expecting somebody to sit there, or had got into the habit of it. He held it out. Elizabeth took it in both hands, the way she'd taken the melon bread, and held it straight up in the air like a flag." },

      { n: "It took her a long time to learn to cast. The old man showed her, patiently, three times, the flick of the wrist and the letting go of the line at the top of the swing, and three times Elizabeth held on at the top of the swing, perfectly, beautifully, and the hook and the little lead weight swung round on the end of the line and came back and clacked against the rod." },
      { s: 'fisherman', t: "You've got to let go of it, miss. At the top. That's the whole of casting. You let go." },
      { s: 'elizabeth', f: 'sad', t: "...Yes. I'm aware. It's a difficulty I have." },
      { choose: [
        { t: "(Stand behind her and let go of the line with her.)", notes: 3, then: [
          { n: "She stood behind Elizabeth with her hand over Elizabeth's gloved hand on the rod, and her finger over Elizabeth's finger on the line, and swung with her, and at the top of the swing said *now*, and lifted her own finger, and felt Elizabeth's lift a half-second after, as if it had been waiting for permission." },
          { n: "The line went out over the water in a long bright curve and the weight went in with a small *plip* forty meters off. Elizabeth made a sound Solar had never heard her make, a little gasp, as if she'd been the one thrown." },
          { s: 'elizabeth', f: 'happy', t: "...It went. I let it go and it *went*. Look how far." }
        ] },
        { t: "Look both ways. Then let go.", notes: 3, then: [
          { n: "Elizabeth looked at her. Then she looked, very seriously, left along the pier, and right out to sea, and up at the gulls, and swung, and at the top of the swing her finger came off the line as if it had been told something by somebody it trusted, and the weight went out over the water and in." },
          { s: 'elizabeth', f: 'happy', t: "...Oh. It's a door. It's only a door lying down." },
          { s: 'fisherman', t: "It's a what?" },
          { s: 'elizabeth', f: 'happy', t: "Never mind. You've been very helpful." }
        ] }
      ] },
      { n: "They sat. The old man on his stool, Elizabeth on an upturned bucket he'd given her with great ceremony, and Solar on the bollard at the end with her knees up, in the heat, with the sea slapping the pilings under them and the radio murmuring. Nobody said anything for a long while. It was the most restful thing Solar had done since April." },
      { s: 'fisherman', t: "...{.Used to be seven of us.}. You'll have seen. Thirty years, some of them. Hayashi. Kondo. The two Mori brothers that never spoke to each other." },
      { s: 'fisherman', t: "There's a widow on the river side does supper now. Old house, big persimmon. They go round at four. Every day. Eat like boys. Hayashi's put on four kilos. I saw him on the strip last week, and he looked straight at me, and I don't think he knew my face." },
      { s: 'fisherman', t: "She comes down here. Sundays. With a tin under her arm. Stands right there where you're sitting, miss, and asks me nice as you please if I wouldn't rather be somewhere warm. Every Sunday. I say no. Every Sunday. She says it's a shame and she'll keep asking." },
      { n: "Elizabeth had gone very still on her bucket. She turned her head and looked at him, properly, for the first time, the way she'd looked at the dorm door and the green door at the bottom of the street, top to bottom." },
      { s: 'elizabeth', f: 'neutral', t: "...She asked me, too. To stay. I said I wasn't allowed." },
      { s: 'fisherman', t: "Did you. Good for you." },
      { s: 'elizabeth', f: 'neutral', t: "She keeps my place anyway. I've been back. Twice. For the tea. She knows how I take my tea." },
      { s: 'fisherman', t: "...Aye. She knows how everybody takes everything. That's the trouble with her." },
      { choose: [
        { t: "Elizabeth. Don't go back there.", notes: 2, flag: 'eqx-eliz-sundays-warned', then: [
          { n: "Elizabeth looked at her. Not hurt. Interested, the way she was interested in a door that did something she hadn't expected." },
          { s: 'elizabeth', f: 'neutral', t: "That's the first time you've told me not to do something. You usually show me how to do it instead." },
          { s: 'elizabeth', f: 'serious', t: "...I'll think about it. I'm thinking about a great many things this summer. My head's become very crowded. I don't know where people keep it all." }
        ] },
        { t: "What does the tea taste like?", notes: 3, then: [
          { s: 'elizabeth', f: 'neutral', t: "Like being expected." },
          { n: "She said it at once, without thinking, and then heard it, and looked down at the line going into the water for a while." },
          { s: 'elizabeth', f: 'sad', t: "...I've never been expected anywhere. People come to me. That's how it's always been. I'm the one at the door when they arrive. And then I go to her house and she's at the door when *I* arrive, with the cup already poured." },
          { s: 'elizabeth', f: 'neutral', t: "It's very nice. I can't tell you how nice it is. And on the way home I always feel as though I've left something behind in the hall, and I check, and I haven't." }
        ] },
        { t: "(Say nothing. Watch the line.)", notes: 2, then: [
          { n: "She said nothing. She watched Elizabeth's line where it went into the water, a little bright thread, taut, and the old man watched his, and after a while Elizabeth looked from one to the other of them and seemed to understand that she'd been told something by two people at once and that neither of them was going to say what." }
        ] }
      ] },
      { s: 'fisherman', t: "...Then we're the stubborn ones, you and me, miss. Two of us said no. That's a club." },
      { s: 'elizabeth', f: 'happy', t: "A club. I've never been in a club. Do we have a knock?" },
      { s: 'fisherman', t: "We've got this pier. That'll do." },

      { n: "Her line went." },
      { n: "It went all at once, the rod bending down toward the water in a long curve, and Elizabeth stood up off her bucket so fast she knocked it over, and held on, both hands, the book dropped at her feet for the first time Solar had ever seen it out of her arms, and her face was pure astonishment.", sfx: 'fall' },
      { s: 'elizabeth', f: 'surprised', t: "It's *pulling*. Something's pulling. {^It's asked me something back^}!" },
      { s: 'fisherman', t: "Reel, miss. Reel. Little handle. Wind it in. Steady. Don't yank it." },
      { n: "She reeled. Badly, then well, very quickly well, the way she learned everything, and up out of the green water on the end of the line came a fish no longer than her hand, silver, flapping, the light coming off it in flashes. She swung it in over the rail. It hung there in the air in front of her face, turning, gasping, its mouth opening and closing on the hook.", sfx: 'drip' },
      { n: "Elizabeth looked at it. All the delight went out of her face, not suddenly, slowly, the way the light goes out of the sky." },
      { s: 'fisherman', t: "Little one. Too little. That one goes back. Take it off the hook and drop it in. Gentle. It'll be fine." },
      { n: "Elizabeth took the fish in her gloved hand. It thrashed. She held it. She worked the hook out of its lip, very carefully, with enormous attention, and then she stood at the rail with it in her hand, cupped, wet, gasping, and held it out over the water, and didn't open her hand." },
      { s: 'elizabeth', f: 'sad', t: "...It might not want to go. It might have wanted to come up. It might have been trying to come up for a very long time." },
      { s: 'fisherman', t: "It's a fish, miss." },
      { s: 'elizabeth', f: 'sad', t: "I know. I know it is. I just. I've got hold of it now." },
      // CG: eqx-small-fish — the end of a long concrete pier on a bright hazy summer afternoon, a woman in a black dress and little black cap with a red band holding a tiny silver fish cupped in her gloved hands over the rail above green water, an open book lying at her feet, an old fisherman on a stool looking up at her.
      { cg: 'eqx-small-fish' },
      { choose: [
        { t: "(Put your hands under hers. Open them together.)", notes: 3, then: [
          { n: "She put her own hands under Elizabeth's cupped ones, over the rail, so the fish was held in four hands now, and Elizabeth's were shaking very slightly, and then Solar opened hers, and Elizabeth's opened with them, the way they had on the café door, a half-second after, and the fish fell a meter through the bright air and went into the green with a small sound and was gone." },
          { n: "Elizabeth stood with her hands open over the water for a long moment, wet, empty." },
          { s: 'elizabeth', f: 'neutral', t: "...It went home. Didn't it. It just went home." }
        ] },
        { t: "It's not forever. It's just back where it was.", notes: 3, then: [
          { n: "Elizabeth looked at her. Then at the fish. Then she opened her hand, all at once, without looking both ways, as if she had to do it before she could think, and the fish dropped and went into the water and was gone, a flash of silver going down into the green." },
          { s: 'elizabeth', f: 'neutral', t: "...Just back where it was. Yes. Not forever. I keep forgetting that part. It's the part I most need." }
        ] },
        { t: "(Let her decide. Step back from the rail.)", notes: 2, then: [
          { n: "She stepped back. Elizabeth stood at the rail alone with the fish in her hands for a long time, longer than a fish could be out of the water, Solar thought, and the old man opened his mouth and shut it again, and then Elizabeth bent, all the way down, over the rail, as far as she could reach, until her hands were nearly at the surface, and opened them there, so it would hardly fall at all." },
          { n: "She straightened up with the cuffs of her gloves soaked to the wrist." },
          { s: 'elizabeth', f: 'neutral', t: "...I made it a shorter way down. That was the best I could do." }
        ] }
      ] },
      { cg: null },

      { n: "She sat back down on her bucket, slowly, and picked her book up off the concrete, and held it on her knees, and didn't open it for a while. When she did, she turned the pages without looking, the shuffle of cards, and stopped near the back, and held it so Solar could see." },
      { n: "New pages. She knew the faces before she could read the names. Four girls she'd seen last week in the boarding house's big tatami room, dancing to a song with no music, and Yunjin in the doorway watching them as if she'd been punched." },
      { ifEvent: 'eqx-piano', then: [
        { n: "And after them, Mark. His page with the edges a little crumpled, as if somebody had folded it once to carry it in a pocket." }
      ] },
      { n: "They had threads, the way the first ones had. Gold, fine as hair, running off the bottom edge of the page and away toward Solar's chest. But they weren't sewn. The first ones had been stitched through the paper like a hem, small, even, patient. These were tied. A single hole punched through each page near the bottom, and the gold thread through it, and a knot, a small tight complicated knot Solar didn't know, pulled so hard the paper had puckered round it." },
      { n: "And they were taut. The first threads had lain slack across the Room, the way a rope lies between two people who are both holding it. These were tight as a fishing line with something on it. She could see one of them tremble." },
      { s: 'fisherman', t: "...That's a hook knot. On your thread there. Where'd you learn that?" },
      { s: 'elizabeth', f: 'serious', t: "I didn't. I didn't tie it." },
      { s: 'fisherman', t: "Huh. Well. Somebody knows what they're doing. That's how you tie on when you mean to bring something in. Not when you're letting it out. When you're bringing it in." },
      { n: "He went back to his line. Elizabeth closed the book, gently, so the threads lay along the edge and didn't catch, and held it shut on her knees with both hands flat on the cover." },
      { s: 'elizabeth', f: 'serious', t: "...The first ones came by their own hands. I told you that. I was so pleased to tell you that." },
      { s: 'elizabeth', f: 'serious', t: "These didn't. Somebody's at the other end of these. Winding." },
      { choose: [
        { t: "Who?", notes: 2, then: [
          { s: 'elizabeth', f: 'sad', t: "I don't know. I can see almost everyone. I keep saying that. I'm beginning to be embarrassed by how often I say it." }
        ] },
        { t: "Can you cut them?", notes: 2, then: [
          { s: 'elizabeth', f: 'serious', t: "Not without cutting what's on the end of them." },
          { s: 'elizabeth', f: 'neutral', t: "...And they're on the end of them. Those four girls. That boy. They're here now. Whoever pulled them, they're here, and they're people, and you don't cut people loose over the sea." }
        ] },
        { t: "(Put your hand flat on the book, over hers.)", notes: 3, then: [
          { n: "She put her hand flat on the cover over Elizabeth's two. Through the cloth and the board she could feel it, very faint, a trembling, like a line with something on it, coming up through the book into both their hands." },
          { s: 'elizabeth', f: 'neutral', t: "...You feel it. Good. I didn't want to be the only one." }
        ] }
      ] },
      { ifFlag: 'eqx-bridge-name', then: [
        { n: "She didn't decide to say it. It came out of her the way things came out of her on the pier, in the heat, with the sea slapping underneath." },
        { s: 'solar', f: 'serious', t: "There's a woman on Moonlight Bridge. At midnight. In a blue coat. She plays a viola. I said her name, and she stopped." },
        { s: 'solar', f: 'serious', t: "I said *Hanne*." },
        { n: "Elizabeth didn't move. Not a finger. Her whole body went still the way Mrs. Oka's hands had gone still round hers at the door, the way a cat goes still, except that on Elizabeth it looked like somebody holding their breath under water." },
        { s: 'elizabeth', f: 'serious', t: "...I put her through a door myself. In March. I held it for her. I watched her go. Her page went with her. That's how it's done. A page goes home with its person." },
        { n: "She opened the book. She went through it fast, faster than Solar had ever seen her go, to a place near the front, and stopped, and looked, and there was nothing there, only the next page, a stranger's, and the gutter of the book between them, clean.", sfx: 'book-open' },
        { s: 'elizabeth', f: 'neutral', t: "...Nothing. There's nothing. Good. There should be nothing." },
        { s: 'elizabeth', f: 'neutral', t: "Good." },
        { n: "She said it twice. She didn't close the book for a long time. She sat with it open on her knees at that clean place in the gutter, looking at it, with her gloved thumb pressed flat on the spine as if feeling for something on the other side of the binding." }
      ] },
      { ifChoice: { 'asks.elizabeth': 'yes' }, then: [
        { n: "In the heat, on her bucket, Elizabeth yawned. A real one, enormous, behind her glove, and then looked at the glove afterwards in astonishment." },
        { s: 'elizabeth', f: 'surprised', t: "...What was that? I've never done that. Is it catching?" },
        { s: 'elizabeth', f: 'neutral', t: "I've been standing at it every night. The door. Holding. You told me to, and I'd said I would, and it's mine to be heavy. I simply hadn't known heavy came with *that*." }
      ] },
      { ifChoice: { 'asks.elizabeth': 'no' }, then: [
        { s: 'elizabeth', f: 'sad', t: "I tried, you know. To close it. Like the café. I went to it on the Tuesday after, and put my hand on it, and looked both ways." },
        { s: 'elizabeth', f: 'sad', t: "And there was always someone coming. Every time I looked. Not anyone I could see. Just the sense of a step, behind it. And I couldn't. I'm sorry. I'll try again. I'm still a little cross with you, if that helps." }
      ] },
      { ifChoice: { 'asks.elizabeth': 'choose' }, then: [
        { s: 'elizabeth', f: 'neutral', t: "I'm still deciding. About the door. You said it was mine to decide, and it turns out deciding is a thing one has to keep doing, every night, again. Nobody warned me. I've made a list of reasons." },
        { s: 'elizabeth', f: 'neutral', t: "...It's very long on one side. I'm not going to tell you which side." }
      ] },

      { n: "The light went long and yellow. The old man reeled in, and packed his rods with the slowness of thirty years, and folded his stool, and picked up his bucket and his radio, and stood looking at the two of them in the low sun." },
      { s: 'fisherman', t: "You'll come back, miss? Next Sunday. I'll be here. Somebody's got to keep the pier." },
      { s: 'elizabeth', f: 'neutral', t: "Will you? Be here?" },
      { s: 'fisherman', t: "Thirty years. The fish know my face. Where else would I be?" },
      { n: "He went off up the pier toward the land, slowly, his boots loud on the concrete, the radio murmuring in his hand, a small brown man getting smaller. Elizabeth watched him the whole way, three hundred meters, until he went through the gate and turned toward the bus stop and was gone." },
      { s: 'elizabeth', f: 'sad', t: "...He's the only one left out here. Isn't he." },
      { s: 'elizabeth', f: 'neutral', t: "I'd like to come back next Sunday. I'd like that very much. I'm going to write it down so I can't pretend I forgot." },
      { n: "She wrote it on the inside of her wrist, under *not forever* and the name of a soup, in pencil, very small: *the pier. Sunday. He'll be here.* And then, after a moment, she went back and put a little question mark at the end of it, and looked at the question mark, and rubbed it out with her thumb.", sfx: 'scratch' },
      { place: 'Port Island · Pier Gate', time: 'Evening', bg: 'port-island-seaside-park-sunset', soft: true },
      { n: "At the gate she lifted one gloved hand in her small formal wave, the girl at the station, and turned toward the monorail, and then turned back." },
      { s: 'elizabeth', f: 'neutral', t: "Thank you for the sea. It's much too big. I liked it enormously." },
      { s: 'elizabeth', f: 'serious', t: "...Somebody is winding. Don't {!forget!}. I'm going to watch the knots. If one of them goes slack, I'll know somebody's been brought all the way in." },
      { n: "She went. At the top of the monorail stairs she stopped to let a woman with a pushchair go past, and held the barrier for her, and let go of it, at once, cleanly, without looking back to see whether it shut, and Solar stood at the pier gate and watched the gulls go down one by one onto the empty bollards in the evening light, in a row, where the old men used to sit.", sfx: 'steps-concrete' }
    ] },
    { after: '8/1', slot: 'late', title: '5: the page that stopped', place: 'The Velvet Room', time: 'Late Night', music: 'velvet', scene: [
      { bg: 'solar-dormroom-night' },
      { n: "The night after the wake was the hottest of the year. The dorm lay open to it, every window up, every door propped, Fuuka's little electric fan going round and round in the hall on the floor where she'd left it, pointed at nobody. Solar lay on top of her covers in her black funeral blouse because she hadn't had the energy to take it off, and listened to the building not sleep." },
      { n: "Junpei's too-small suit was on a hanger on the back of his door, she knew, because she'd heard him hang it, very carefully, at eleven, and then sit down on his bed and not get into it. Ken's light had gone off at ten and come back on at ten past. Down in the kitchen someone was running the tap for a long time, not filling anything." },
      { n: "She didn't remember closing her eyes. She remembered the heat, and then the cold." },
      { place: 'The Velvet Room', time: 'Late Night', bg: 'velvetroom-1', soft: true },
      { n: "Red velvet. Brass. The clean cold of the Room, like the inside of a library at closing. And no singing, which was wrong; there had always been a voice somewhere singing without words, and tonight there wasn't, and the silence where it should have been was like a chair pushed in at a table." },
      { n: "Elizabeth wasn't standing. That was wrong too. She was sitting at the small table at the side of the Room, the one Solar had never seen anybody sit at, with the book open in front of her and a cup of tea beside it that had gone cold with a skin on it, and she didn't look up when Solar came in, and didn't pretend to have been reading." },
      { s: 'elizabeth', f: 'sad', t: "...He gave me his last piece of fish." },
      { s: 'elizabeth', f: 'sad', t: "At her table. In June. Nobody at that table had ever seen him do it. You were there. He went pink to his ears." },
      { choose: [
        { t: "Nozomi.", notes: 3, then: [
          { s: 'elizabeth', f: 'sad', t: "Nozomi. Yes. Suemitsu Nozomi. I have his page. I've had his page for a long time. Longer than I've had yours." }
        ] },
        { t: "(Sit down across from her.)", notes: 3, then: [
          { n: "She pulled out the other chair and sat. The velvet seat was cold through her blouse. Elizabeth looked at her across the little table for the first time, and her face was the face from the café door, woken suddenly, nothing on it at all, and then, very slowly, it found something to be, and it was grief, and she didn't seem to know what to do with it.", sfx: 'soft' }
        ] },
        { t: "You heard.", notes: 2, then: [
          { s: 'elizabeth', f: 'sad', t: "I didn't hear. I read. In here, we read. It's worse." }
        ] }
      ] },
      { n: "She turned the book round on the table so Solar could see. A page near the back, a boy's page, written in the careful hand the Room used for the people of this town. A small photograph pasted in at the corner, a round face with full cheeks. A long paragraph, line after line, the ordinary small history of a boy who'd sold water at school and loved food more than anybody.", sfx: 'page' },
      { n: "And then it stopped. Not at the end of the page. Not at the end of a paragraph. Halfway along a line, in the middle of a word. The ink just stopped, a short stroke and then nothing, white paper all the way to the bottom." },
      { s: 'elizabeth', f: 'serious', t: "Pages close. When someone's story is over, the page closes, the way a door closes, all the way, and the next page begins. I've seen it a great many times. It's sad, and it's proper, and it's how it's done." },
      { s: 'elizabeth', f: 'serious', t: "His didn't close. It stopped. Like someone took the pen out of the hand halfway through a word." },
      { s: 'elizabeth', f: 'sad', t: "...I've never seen that before. I don't know what it means. I don't like not knowing what something means in my own book." },
      { n: "Solar looked down at the gutter of the book, where the pages met the spine. There was something in it. A fine pale dust, very fine, gathered in the fold all the way along, the way sand gathers in the fold of a beach towel. She put out a finger before she'd thought, and touched it, and it was soft, and clung, and she knew the smell before she'd lifted her hand." },
      { n: "Flour." },
      { s: 'elizabeth', f: 'neutral', t: "It was there in the morning. On the twenty-seventh. I don't know where it came from. I've tried to brush it out. It won't brush out. It comes back into the fold." },
      // CG: eqx-page-stopped — an old red-bound book lying open on a small velvet-covered table in a red room, one page of careful handwriting that stops halfway across a line, a fine pale dust of flour gathered in the fold of the spine, a gloved hand resting beside it and a cold cup of tea.
      { cg: 'eqx-page-stopped' },
      { choose: [
        { t: "It's flour.", notes: 2, then: [
          { s: 'elizabeth', f: 'neutral', t: "Flour. From baking." },
          { s: 'elizabeth', f: 'serious', t: "...Nobody bakes in here. Theodore once made a cake and it came out as a sort of opinion. We don't bake." },
          { n: "She looked at the fine white line in the gutter of her book, and then at Solar's finger, white at the tip, and then, slowly, at her own gloved hands folded on the table, and Solar saw her think of something, and saw her not say it, and saw her decide to have not thought it." }
        ] },
        { t: "(Wipe your finger on your skirt. Say nothing.)", notes: 2, then: [
          { n: "She wiped it on her black skirt and it left a pale smear that wouldn't come off when she rubbed it, and Elizabeth watched her rub at it, and didn't ask, and Solar didn't say, and the smear stayed there on the black like a fingerprint on glass." }
        ] }
      ] },
      { cg: null },

      { s: 'elizabeth', f: 'neutral', t: "I'd like to do the thing. The thing people do. When somebody's page stops. You had one yesterday. A wake." },
      { s: 'elizabeth', f: 'sad', t: "I wasn't asked. I wouldn't have known what to wear. I'd like to do one here, a small one, if you'll show me how it goes. I've read about it, but I've read about everything, and it's never the same as being shown." },
      { choose: [
        { t: "You light incense and say something about him.", notes: 3, then: [
          { s: 'elizabeth', f: 'neutral', t: "Something about him. Yes. I can do that. I know a great deal about him. More than he'd have liked, probably." },
          { n: "There was no incense in the Room. She lit a match instead, from a box she kept in the front of the book; and they watched it burn down in her gloved fingers, and she said, to the match, very formally, *He sold water at school. He loved food more than anybody. He gave me his last piece of fish*, and blew it out before it reached her glove." } // Dec 13 2026 (review) (buying the matches was one rank-2 choice)
        ] },
        { t: "You sit up with him. All night. So he isn't alone.", notes: 3, then: [
          { s: 'elizabeth', f: 'neutral', t: "So he isn't alone. Oh. That I understand. That I'm very good at. I sit up with everyone. I've sat up with this whole book for longer than you'd believe." },
          { s: 'elizabeth', f: 'sad', t: "...I didn't sit up with him. I didn't know to. His page stopped while I was looking at another one." }
        ] },
        { t: "You set a place for him. One more time.", notes: 2, then: [
          { s: 'elizabeth', f: 'neutral', t: "A place. Yes. At a table. I know how to do that. I was shown." }
        ] }
      ] },
      { n: "She got up and went to the cabinet at the side of the Room and came back with a second cup, one of the Room's thin red ones, and a saucer, and set them at the empty side of the little table, where nobody was, very precisely, the handle turned the way you'd turn it for someone right-handed." },
      { n: "And then her hand stayed on the cup. It stayed there a moment too long. Her fingers shifted on the rim, the way your fingers shift on a thing before you pick it up to turn it over; and Solar watched her hand begin, very slightly, to tip the cup toward its side, upside down, onto the saucer, the way you'd leave a cup by a plate for a guest you were sure was coming, so the dust wouldn't get in.", sfx: 'clink' },
      { choose: [
        { t: "Elizabeth. Leave it the right way up.", notes: 3, flag: 'eqx-eliz-cup-up', then: [
          { n: "Elizabeth's hand stopped. She looked down at it, on the cup, tipped halfway, as if it belonged to someone else and had been caught going through a drawer." },
          { s: 'elizabeth', f: 'serious', t: "...{~Why was I~}— I wasn't going to—" },
          { n: "She set it upright. Carefully. She took her hand away and held it against her chest, in her other hand, the way Shinjiro held his bad wrist on the edge of the bed." },
          { s: 'elizabeth', f: 'sad', t: "I've seen it done. That's all. That's how she sets a place, at the boarding house, for the ones who haven't come yet. Upside down by the plate. I thought it was how it was done. I've only ever been shown the one way." }
        ] },
        { t: "(Put your hand over hers on the cup.)", notes: 3, flag: 'eqx-eliz-cup-up', then: [
          { n: "She put her hand over Elizabeth's on the rim and held it there, still, the cup upright between them, and Elizabeth looked at their two hands for a long time, and then at Solar, and Solar watched her understand what her hand had been about to do, and where she'd learned it." },
          { s: 'elizabeth', f: 'sad', t: "...She does that. At her house. For the ones who haven't come. I was copying her. I didn't know I was. I've only ever been shown the one way." }
        ] },
        { t: "(Say nothing. Watch.)", notes: 1, then: [
          { n: "She said nothing. Elizabeth's hand finished what it had started. The cup went over onto the saucer with a small clean click, upside down, and Elizabeth took her hand away and looked at it, the cup, turned down in front of the empty chair, and her face did something Solar had never seen it do, and didn't have a name for, and Elizabeth didn't either." },
          { s: 'elizabeth', f: 'serious', t: "...That's how she does it. For the ones who haven't come. I didn't mean to. I've only ever been shown the one way." },
          { n: "She didn't turn it back over. She left it there, turned down, and looked at it as if she weren't sure, now, who it was for." }
        ] }
      ] },

      { n: "She sat down again. She didn't pick up her own cold tea. She opened the book instead, at a place she didn't need to look for, near the middle, and took out of it a small square of folded paper napkin, gone soft at the corners, and unfolded it on the table between them.", sfx: 'book-open' },
      { n: "The rice cake. From the boarding house, from June, from the tin with the cranes. Half of it, with the clean crescent of Elizabeth's one bite. It had been pressed in her book for seven weeks, between two pages." }, // Dec 13 2026 (review) (the melon bread was one rank-2 choice)
      { n: "It was exactly as it had been. White. Round. Soft. The bite mark sharp, the edges still moist. Not dry, not cracked, not gone hard or gone green or gone anything. Seven weeks in a book in a room where nothing ever went off but people, and it looked as if it had come out of the tin that evening." },
      { s: 'elizabeth', f: 'serious', t: "Everything changes in here. Slowly. Except the Room. The napkin's gone soft. The ink's faded on my wrist. This hasn't changed at all." }, // Dec 13 2026 (review) (the melon bread was one rank-2 choice)
      { s: 'elizabeth', f: 'serious', t: "...As though it's waiting. To be finished." },
      { choose: [
        { t: "Throw it away.", notes: 2, then: [
          { n: "Elizabeth picked it up, in the napkin, and stood, and went to the little brass bin at the foot of the elevator doors, and held it over the bin. And didn't let go. Solar watched her arm stiffen, all the way up, the way it had on the café door." },
          { s: 'elizabeth', f: 'sad', t: "...I can't. It feels rude. Isn't that ridiculous? It feels as though someone is about to come and ask what I've done with it." },
          { n: "She came back and folded it into the napkin again and put it back in the book, between the same two pages, and closed the book on it, firmly, with both hands.", sfx: 'book-close' },
          { s: 'elizabeth', f: 'neutral', t: "Another time. When I'm better at letting go of things. I'll keep it in the book. Shut. That's almost the same." }
        ] },
        { t: "Keep it at the front of the book. Don't eat it.", notes: 3, then: [
          { s: 'elizabeth', f: 'neutral', t: "Eat it? Oh, no. No, I wouldn't. It tastes sad, I told you. Like a coat that's been in a cupboard all winter." },
          { s: 'elizabeth', f: 'serious', t: "...But I'll keep it at the front. You're quite right. Things one looks at every day don't get up to as much." },
          { n: "She folded it back into the napkin and put it back in the book, and Solar noticed she put it in a different place this time, at the very front, inside the cover, where it would be the first thing she saw every time she opened it." }
        ] },
        { t: "(Lean over and smell it.)", notes: 2, then: [
          { n: "She leaned over the table and smelled it. Rice and sugar. And under it, at the back, sweet in the wrong place, the smell of the river at night, and of a cupboard nobody had opened in years, and of something else, warm, that she couldn't name and didn't want to, the way you don't want to name a smell in a house you're visiting." },
          { n: "She sat back. Elizabeth was watching her face." },
          { s: 'elizabeth', f: 'neutral', t: "...Yes. That. You smell it too. Good. I'd started to think it was only me." },
          { n: "She folded it back into the napkin and put it back in the book, between the same two pages, and closed the book on it.", sfx: 'book-close' }
        ] }
      ] },

      { n: "There were three knocks on the far door of the Room. The archive door, at the back, the one Solar had never been through. Three small quick knocks, close together, and then a pause, and then, more quietly, three again.", sfx: 'knock' },
      { s: 'elizabeth', f: 'neutral', t: "...Theodore. He's anxious. He's been anxious since the twenty-seventh. He keeps coming to ask whether I'd like a cake." },
      { s: 'elizabeth', f: 'neutral', t: "Not now, Theo." },
      { n: "The knocking stopped. After a moment they heard footsteps going away behind the door, slow, a little reluctant, the way somebody walks away from a door they'd rather stand outside." },
      { n: "The line of gold light under the other door, the one with the light under it, was wider. Solar could see it from the table. Not by much. A hair. The width of a thread. But it had been a line in April, sharp as a pencil stroke, and now it was a band, and it lay across the carpet and up over the toe of Elizabeth's shoe, where she'd put her chair. She'd put her chair in front of it. She'd been sitting at this table, Solar understood, with her back to that door, all night, every night, so that the light came up over her foot." },
      { s: 'elizabeth', f: 'serious', t: "The fourth hand's changed. Since the twenty-sixth. Since the night before his page stopped. It writes more slowly now. Rounder. The pressure's gone soft." },
      { s: 'elizabeth', f: 'serious', t: "...Contented. Like someone after a meal." },
      { n: "She said it and heard it and closed the book on the table with both hands, flat, and held it shut.", sfx: 'book-close' },

      { s: 'elizabeth', f: 'neutral', t: "I have a request. Not business. The business ones are where they always are, and they're dreadful, and you'll do them anyway." },
      { s: 'elizabeth', f: 'neutral', t: "I've been reading about your summer. There's a night in the middle of August when people put lights on the river, little boats with names on them, and the river takes them down to the sea, and the dead go home on them. So they don't get lost. So they don't stay." },
      { s: 'elizabeth', f: 'sad', t: "...Would you send him one? With his name. Properly. So that someone does it properly. I can't. I don't go near rivers at night. I'm told things aren't allowed to come into the Room through water, and I'd rather not test it." },
      { choose: [
        { t: "I'll send him one. I promise.", notes: 3, flag: 'eqx-eliz-lantern', then: [
          { s: 'elizabeth', f: 'happy', t: "Thank you. Oh, thank you. Write it clearly. Write it so the river can read it." },
          { s: 'elizabeth', f: 'neutral', t: "...And watch it all the way down to the sea. Will you. Until you can't see it anymore. I'd like to know it got there." }
        ] },
        { t: "I'll send him one. And Mr. Hata. And Mr. Tanabe.", notes: 3, flag: 'eqx-eliz-lantern', then: [
          { s: 'elizabeth', f: 'neutral', t: "All three. Yes. You would." },
          { s: 'elizabeth', f: 'sad', t: "...Their pages stopped too. Hata's in April. Tanabe's on the twenty-eighth. I didn't tell you. I didn't know it meant anything, then. I thought it was a fault in the binding." },
          { s: 'elizabeth', f: 'neutral', t: "Watch them go. All the way. I'd like to know they got there." }
        ] }
      ] },
      { n: "The hum changed under the floor. The numbers over the doors began to count back down. Elizabeth stood, with the book against her chest, and lifted one gloved hand in the small formal wave, and then, before the white came in, turned her chair back round to face the door with the light under it, and sat down in it again, very straight, with her back to Solar, the band of gold lying across her shoes." },
      { n: "The last thing Solar saw was the second cup on the little table, at the empty place, in front of nobody." },
      { place: 'Iwatodai Dorm', time: 'Late Night', bg: 'solar-dormroom-night', soft: true },
      { n: "She woke at four in the heat with her black blouse stuck to her back. Her right hand was lying on the pillow by her face, and the tip of her first finger was white, and when she brought it to her nose it smelled of rice and sugar and, at the back, of something else, and she got up and washed it at the sink in the hall for a long time in the dark, and it was still there when she lay down again, faint, under the soap, like a fingerprint on the inside of glass." }
    ] },
    { after: '10/3', slot: 'after', title: '6: where they stood', place: 'Moonlight Bridge', time: 'Daytime', music: 'mystery', scene: [
      { bg: 'iwotodaidorm-outside' },
      { n: "The card under her door on Sunday morning had nothing extra on it. No flourishes, no postscript, no cupboards or men with ladders. The copperplate was plain, every stroke the same weight, the way handwriting goes when someone's trying very hard to hold it still.", sfx: 'page' }, // Dec 13 2026 (review) (the melon bread was one rank-2 choice)
      { n: "*Moonlight Bridge. The middle. I should like to read it, and I would rather not do it alone. Two o'clock. — E.*" },
      { n: "The dorm was quiet that morning the way it had been quiet all week. Nobody had decided to be quiet. It had just happened, the way it happens in a house after something, the voices dropping by themselves on the stairs. Ken had gone out early with Koromaru and come back after ten minutes. Junpei was in the lounge with his book open and his pen in his hand, not writing in it. And down by the river, at the boarding house, three men she'd called father, one in each of her lives, were sitting at Mrs. Oka's long table, not eating, waiting for their wives to come back up the road." }, // Dec 13 2026 (review) (each father belongs to one life)
      { place: 'Moonlight Bridge · Walkway', time: 'Daytime', bg: 'moonlightbridge', soft: true },
      { n: "It was a bright cold day, the first of the autumn, the sky scrubbed blue and the bay below it hard and glittering, and the wind came across the bridge from the sea and pulled at everything, flags, hair, the edges of coats. The traffic went past in two bright lines, ordinary, a bus, a delivery van, a man on a scooter with a dog in the basket. Nobody looked at the walkway. Nobody looked at the middle." },
      { n: "Elizabeth was standing at the rail. The cap was a little crooked. She'd never once seen it crooked. She had the book against her chest in both arms, and she was holding it, Solar saw as she came closer, the way you'd hold a hot-water bottle, for warmth, pressed in, and her face in the wind was paler than the Room's light had ever made it look." },
      { s: 'elizabeth', f: 'neutral', t: "There you are. Thank you. I know it's a Sunday. I know it's a bad week. I'm told one doesn't ask people things in a bad week, and I've asked anyway, and I'm sorry." },
      { s: 'elizabeth', f: 'sad', t: "...I haven't slept. I've learned how to be tired, this summer. I don't recommend it. I'd unlearn it if I knew where the door was." },
      { choose: [
        { t: "(Hold out your arm. Like always.)", notes: 3, then: [
          { n: "She crooked her elbow. Elizabeth looked at it for a moment as if she'd forgotten what it was for, and then put her hand through it, gloveless, and it was cold, and she didn't do the little satisfied sigh, the key in the lock. She just held on. Harder than she ever had." }
        ] },
        { t: "You look terrible.", notes: 2, then: [
          { s: 'elizabeth', f: 'neutral', t: "Thank you. I've been trying for *dreadful*, and I'm glad it reads from a distance." },
          { n: "It was nearly one of her jokes. It came out the right shape and the wrong weight, and they both heard it, and neither of them said so." }
        ] },
        { t: "(Fix her cap.)", notes: 3, then: [
          { n: "She reached up and straightened the little black cap, gently, with two fingers, and Elizabeth stood very still and let her, and closed her eyes while it was done, as if it were a much bigger thing than a cap." },
          { s: 'elizabeth', f: 'sad', t: "...Was it crooked? I didn't know. There's nobody to tell me, in there. Theodore would sooner die than mention a lady's hat." }
        ] }
      ] },

      { n: "They walked to the middle. Elizabeth knew where it was without counting the lamps. She stopped by the seventh lamp from the island end and put her bare hand flat on the rail, on the cold painted iron, the way she'd put it on the dorm door and the café door and the green door at the bottom of the street, and stood with her eyes half shut and her head on one side, reading." },
      { n: "She stood like that for a long time. The wind went past. A truck went past and the whole bridge hummed under their feet." },
      { s: 'elizabeth', f: 'serious', t: "...Three men. Here. And here. And there, by the lamp." },
      { s: 'elizabeth', f: 'serious', t: "They were walking somebody home. They were very good at it. They'd done it a hundred times. They had their hands ready and their eyes on the dark, and they were thinking about their suppers, and their children's school, and whether the one on the left had locked his car." },
      { n: "Her hand closed on the rail. Not reading now. Holding." },
      { s: 'elizabeth', f: 'sad', t: "I won't tell you the rest. It's in the iron. It'll be in the iron a long time. I'm sorry you were here for it. I'm sorry anyone was." },
      { s: 'elizabeth', f: 'serious', t: "...{!Nobody!} asked them for anything. That's what I can't— Everyone else, it asked first. It always asks. It didn't ask them. They weren't anything to it. They were just in the way of the door." },
      { choose: [
        { t: "Their names were on Mitsuru's board. She wrote them herself.", notes: 3, then: [
          { s: 'elizabeth', f: 'neutral', t: "Good. Someone should. I'll write them too. In the book. Properly. Pages that stop should still have names on them." }
        ] },
        { t: "(Put your hand on the rail next to hers.)", notes: 3, then: [
          { n: "She put her hand on the rail beside Elizabeth's. It was only iron to her, cold and painted, gritty with salt. She couldn't read anything in it. She kept her hand there anyway, the sides of their little fingers touching, so that whatever Elizabeth was holding in it, she wasn't holding it alone." }
        ] }
      ] },

      { n: "Then Elizabeth let go of the rail and stepped back from it, onto the walkway, to the place in the middle where the paving was a little paler than the rest, newer, as if a stretch of it had been scrubbed. Solar knew the place. She'd tried not to know it all week. Three pairs of shoes had stood on it, in a neat row, side by side, facing home." },
      { n: "Elizabeth crouched. She did it badly, the way she did anything for the first time, folding down onto her heels in the black dress with the book pressed to her knees, and put her bare palm flat on the paving, where the shoes had been. And closed her eyes. And waited." },
      { n: "And opened them. And looked at the paving under her hand with a small, polite puzzlement, like someone who'd opened a book at the page they wanted and found it blank." },
      { s: 'elizabeth', f: 'neutral', t: "...Nothing." },
      { s: 'elizabeth', f: 'neutral', t: "As if nobody had ever stood here at all." },
      { n: "Solar had heard her say that before. Those words, in that voice, that small puzzled lift at the end. Once. About something else. A door. She stood on the bridge in the wind and tried to remember which door, and for a moment she couldn't, and then for a moment she could, and she didn't say anything, and the bus went past behind them, and she found that her own hand had gone to the rail and was holding on." },
      // CG: eqx-where-they-stood — the middle of a long white bridge over a glittering bay on a bright cold autumn day, a woman in a black dress and a little crooked black cap with a red band crouched on the walkway with her bare palm flat on a pale scrubbed patch of paving, an old book against her knees, a girl standing behind her holding the rail.
      { cg: 'eqx-where-they-stood' },
      { choose: [
        { t: "Elizabeth. The mothers. Their pages.", notes: 3, flag: 'eqx-eliz-pages-open', then: [
          { n: "Elizabeth stood up. Slowly. She opened the book, there, in the wind, on the bridge, holding the pages down with the flat of her hand so they wouldn't go, and turned to three pages she didn't have to look for: a woman with a tortoiseshell clip in her hair, a woman with a ring on her right hand, a woman with a laugh you could see even in a photograph." },
          { n: "The threads were still there. Gold, running off the bottom of each page and away, south, down toward the water, toward the city, toward something. And taut. Tight as fishing line. Trembling." },
          { s: 'elizabeth', f: 'serious', t: "Their pages haven't closed. They're open. {%Something's still writing on them.%}" },
          { s: 'elizabeth', f: 'serious', t: "...That's all I know. I won't say more than I know. I said more than I knew to someone once, and I—" },
          { n: "She stopped. She closed the book on the three pages, gently, so the threads lay along the edge and didn't catch, and held it shut with both arms.", sfx: 'book-close' },
          { s: 'elizabeth', f: 'neutral', t: "They're open. Tell their families that, if you think it will help. I don't know if it will. I've never known what helps." }
        ] },
        { t: "(Help her up. Get her away from that spot.)", notes: 2, then: [
          { n: "She took Elizabeth under the arm and lifted her, and Elizabeth came up much more easily than she should have, light, as if there were less of her than there had been in June, and let herself be walked two lamps along the bridge toward the city before she stopped." },
          { s: 'elizabeth', f: 'sad', t: "...Thank you. I don't think I'd have got up on my own. I'd have stayed there reading nothing until someone moved me along." }
        ] }
      ] },
      { cg: null },
      { ifEvent: 'eqx-pencil', then: [
        { n: "On the way back toward the city Elizabeth stopped once more, at a lamp near the island end, and put her fingertips to the rail, lightly, the way you'd touch the shoulder of someone asleep." },
        { s: 'elizabeth', f: 'neutral', t: "She stands here. Every night. In her coat. With her case at her feet." },
        { s: 'elizabeth', f: 'sad', t: "...She used to play it wider. You can feel it in the iron, the way the bridge stretched. Since last week she plays it steady. Badly. With fewer fingers than she had." },
        { n: "She took her hand away and looked at it, and at her own fingers, and closed them, all ten, slowly, one by one, and opened them again, as if counting." }
      ] },

      { n: "They stood at the rail by the island end with the city in front of them and the wind at their backs. Elizabeth was holding the book against her chest again. She didn't look at Solar. She looked at the city, at Iwatodai across the water, the station, the strip, the river coming down out of it to the bay past the old houses on the river side." },
      { s: 'elizabeth', f: 'serious', t: "May I ask you something. In general. About doors. You're the person I'd ask, if I were the sort who asked. I've been practicing." }, // Dec 13 2026 (Kat's answers) (American spelling)
      { s: 'elizabeth', f: 'serious', t: "If someone held a door. For a very good reason. For someone who needed it. And they held it a little too long, because they couldn't bear to let go, because someone might be just about to come through. And something else came through instead." },
      { s: 'elizabeth', f: 'serious', t: "...Whose would it be. The fault. In general." },
      { n: "She didn't say which door. She didn't say whose. Solar stood beside her on the bridge in the wind and looked at the side of her face, pale, perfectly composed, the cap straight now, and thought of a line of gold under a door in a red room, and a chair turned to face it, and a café in April, a gloved hand flat on the wood, *it feels like somebody might be just about to come through*." },
      { choose: [
        { t: "The thing that came through. Nobody else.", notes: 3, flag: 'eqx-eliz-fault-thing', then: [
          { s: 'elizabeth', f: 'neutral', t: "...You say that very quickly." },
          { s: 'solar', f: 'serious', t: "Because it's true." },
          { s: 'elizabeth', f: 'sad', t: "It may be. I'd like it to be. I'll keep it, the way you said it, quickly. In case I need it later, when it's not so windy." }
        ] },
        { t: "Partly theirs. But holding a door for someone isn't the same as opening it for something.", notes: 3, flag: 'eqx-eliz-fault-holder', then: [
          { s: 'elizabeth', f: 'neutral', t: "...Partly. Yes. That's more honest. I'd rather have honest." },
          { s: 'elizabeth', f: 'serious', t: "Not the same. Holding and opening. No. Write that down for me. Somewhere I'll see it. My wrists are full." }
        ] },
        { t: "Whose fault it was matters less than what they do next. That part's theirs to choose.", notes: 3, flag: 'eqx-eliz-fault-next', then: [
          { n: "Elizabeth was quiet for a long time. A gull came down on the rail two lamps away and looked at them and went again." },
          { s: 'elizabeth', f: 'sad', t: "...You keep doing that. Handing things back to me. *Yours.* I asked for a verdict and you've given me a job." },
          { s: 'elizabeth', f: 'neutral', t: "It's a better gift. I know it is. I wish it weren't so heavy." }
        ] }
      ] },
      { ifChoice: { 'asks.elizabeth': 'yes' }, then: [
        { s: 'elizabeth', f: 'sad', t: "I'm still holding it. My door. You told me to keep holding it, as long as it takes, and I said I would, and I am." },
        { s: 'elizabeth', f: 'sad', t: "...It's heavier this week. I didn't know a door could get heavier. I thought they were all one weight." }
      ] },
      { ifChoice: { 'asks.elizabeth': 'no' }, then: [
        { s: 'elizabeth', f: 'sad', t: "You told me to close it. In June. On the river road. I should have listened. I went to it so many times. I couldn't." },
        { s: 'elizabeth', f: 'sad', t: "...I'm not cross with you anymore. I haven't been for a long time. I'd give a great deal to be cross with you again about something small." }
      ] },
      { ifChoice: { 'asks.elizabeth': 'choose' }, then: [
        { s: 'elizabeth', f: 'neutral', t: "You told me it was mine to decide. My door. I'm still deciding. Every night. The list's longer than it was in July. I keep having to add to the other side." },
        { s: 'elizabeth', f: 'sad', t: "...I think I may decide soon. I think I may not like what I decide. Will you still stand next to me? You said you would. I've been holding on to that." }
      ] },

      { s: 'elizabeth', f: 'neutral', t: "Theodore's minding the Room. While I'm out. He's very good. He offered to stand at your door, you know. Any door you liked. He'd stand at it all night. He's terribly good at standing." },
      { s: 'elizabeth', f: 'neutral', t: "...I told him no. Again. I'm not sure why. I'm not sure of very much this week." },
      { n: "Her bare hand was on the rail again. Solar hadn't seen her put it there. She was holding it, the cold painted iron, the way she'd held the café door, stiff all the way up the arm, as if it were something heavy, as if letting go of it would let something fall." },
      { choose: [
        { t: "(Take her fingers off the rail. One at a time.)", notes: 3, then: [
          { n: "She took Elizabeth's hand off the rail, gently, one finger at a time, the way you'd unhook a child's hand from a railing; and Elizabeth watched her do it with an expression of great attention, as if being shown again something she'd learned once and lost." }, // Dec 13 2026 (review) (unhooking her at the café was one rank-2 choice)
          { s: 'elizabeth', f: 'sad', t: "...I was holding it. I didn't know. I keep doing that. My hands have started deciding things without me." },
          { s: 'solar', f: 'tender', t: "It's just a rail. It'll be here." },
          { s: 'elizabeth', f: 'neutral', t: "*It'll be here.* Yes. Things one lets go of are mostly still there. I'll try to remember that's how it usually goes." }
        ] },
        { t: "(Put your hand on the rail beside hers. Hold on with her.)", notes: 3, then: [
          { n: "She didn't take Elizabeth's hand off it. She put her own beside it, on the iron, and held on too, and they stood there in the wind, two hands on the rail of the bridge, not letting go of anything, and after a while Elizabeth's arm, beside hers, loosened. Not all the way. Enough." },
          { s: 'elizabeth', f: 'sad', t: "...That's what you did. In April, at the café. You stood next to it. I didn't know then how much I'd want you to." } // Dec 13 2026 (review) (asking to stand by her was one rank-2 choice)
        ] }
      ] },
      { place: 'Moonlight Bridge · Island End', time: 'Evening', bg: 'moonlightbridge-night', soft: true },
      { n: "The light was going when they reached the island end, the sky over the city going thin and copper and the lamps along the bridge coming on one by one behind them, from the island outward, toward the middle." },
      { n: "Elizabeth stopped at the end and looked back along the bridge, the whole length of it, to the middle, to the seventh lamp, where the paving was pale." },
      { s: 'elizabeth', f: 'serious', t: "Someone ought to stand there. Every night. In case. Just to be there, so nobody comes through to an empty—" },
      { n: "She stopped. Solar watched her hear it." },
      { s: 'elizabeth', f: 'sad', t: "...No. That's how it starts. Isn't it. That's exactly how it starts." },
      { n: "She lifted one hand in the small formal wave, the girl at the station, and turned, and went down the steps toward the monorail with the book against her chest, very straight, and didn't look back, and at the bottom of the steps there was a door, a service door into the base of the bridge, standing open a hand's width, propped with a wedge of folded cardboard.", sfx: 'steps-concrete' },
      { n: "Elizabeth looked at it. Looked both ways. Bent, and took out the cardboard, and let it go, and stood beside it with her head on one side until the latch clicked. Then she went round the corner and was gone." },
      { n: "Solar stood at the top of the steps for a long time with the wind at her back. Behind her the lamps finished coming on, all the way along the bridge to the middle, where the seventh one, over the pale paving, flickered twice before it caught." }
    ] },
    { after: '10/29', slot: 'after', title: '7: absolutely terrifying', place: 'Gekkoukan High · Courtyard', time: 'Culture Festival', music: 'school', scene: [
      { bg: 'gekkoukan-culture-festival' },
      { n: "The card was under her door on Friday morning, the first day of the festival, and the copperplate had come back. Not all the way. The flourishes were there but careful, as if each one had been tried on a scrap of paper first.", sfx: 'page' },
      { n: "*I am told there is a house at your school where people pay to be frightened. I should like to be frightened by something that is only pretending. I think I need the practice. This afternoon, if you're free. I'll wait by the gate. — E.*" },
      { n: "She was waiting by the gate. Very straight, in the black dress, with the book against her chest and a paper pinwheel stuck through the band of her cap that somebody's little sister must have given her on the way in, turning in the wind off the bay, and the second-years taking tickets at the gate had stopped taking tickets to look at her and she was looking back at them with polite, intense interest, as if they were the exhibit." },
      { s: 'elizabeth', f: 'happy', t: "There you are. They gave me a windmill. A child gave it to me. She said I looked like I needed one. I didn't know a person could look like they needed a windmill. I've been thinking about it for ten minutes." },
      { choose: [
        { t: "You do look like you need one.", notes: 2, then: [
          { s: 'elizabeth', f: 'happy', t: "Then she was right, and I shall keep it, and it will turn, and I'll feel better. That's how windmills work, I believe. I'm nearly sure." }
        ] },
        { t: "(Straighten the pinwheel in her cap so it catches the wind.)", notes: 3, then: [
          { n: "She turned the pinwheel in its band a little, into the wind, and it caught and spun, red and yellow, a tiny furious blur above Elizabeth's ear, and Elizabeth looked up at it with her eyes crossed, trying to see it, and then gave up and smiled at Solar instead, the old smile, nearly." }
        ] }
      ] },
      { n: "The courtyard was full. Stalls in two rows under strings of paper lanterns not lit yet, takoyaki and chocolate bananas and yo-yo fishing in a paddling pool, the brass band from the first-years practicing the same four bars somewhere behind the gym, over and over, never getting to the fifth. In the middle of it all the old well with its plank lid, and round the lid, tied in a big floppy bow like a ribbon on a present, a festival banner, red and white." }, // Dec 13 2026 (Kat's answers) (American spelling)
      { n: "Elizabeth walked past it without turning her head. She'd never once looked at a well that Solar had seen. She didn't now." },
      { ifFlag: 'dead.shinjiro', then: [
        { n: "3-F's yakisoba stall was by the bike sheds. Junpei was behind the griddle in a headband, with an index card taped to the griddle's edge in somebody else's square, careful writing, and he was tasting every batch before he served it, every single one, and his eyes were red, and he waved at Solar with the spatula and called out that it was a family recipe, and didn't come over." },
        { n: "Elizabeth stopped. She looked at the stall, and at the card on the griddle, from a long way off, the way you'd look at a house where you knew someone had died, and her arms went tighter round the book, and stayed tight." },
        { n: "It had been six days. Solar hadn't said his name to anyone in six days who hadn't been there. She found she was waiting for Elizabeth to say it. Elizabeth, who felt pages close. Who'd have felt that one." },
        { choose: [
          { t: "Elizabeth. His page.", notes: 3, then: [
            { n: "Elizabeth didn't look at her. She looked at the stall. Her hands on the book were white at the knuckles, and the pinwheel in her cap went round and round in the wind over her head as if nothing were the matter." },
            { s: 'elizabeth', f: 'sad', t: "...Not today. Please. I don't know how. I've been trying all week to learn how and I don't." },
            { s: 'elizabeth', f: 'sad', t: "Today I'd like to be frightened by something that isn't true. Just for an hour. Will you let me?" }
          ] },
          { t: "(Don't ask. Take her arm and walk her past it.)", notes: 3, then: [
            { n: "She took Elizabeth's arm and walked her past it, past the bike sheds and the smell of cabbage and sauce, and didn't ask, and felt Elizabeth's whole arm, under her hand, go loose with something that wasn't quite relief.", sfx: 'steps-concrete' },
            { s: 'elizabeth', f: 'sad', t: "...Thank you. Not today. I'd rather be frightened by something that isn't true. Just for an hour." }
          ] }
        ] }
      ], else: [
        { n: "3-F's yakisoba stall was by the bike sheds. Shinjiro was behind it in a folding chair with his shirt buttoned to the neck over whatever was under it and a long coat that was clearly not his own, because his own was in three pieces in a bin bag in the dorm's laundry room, and Junpei was doing the standing up and the flipping and Shinjiro was doing the telling him he was doing it wrong. He saw Solar. He saw who was on her arm. His eyebrows went up about a millimeter, which for him was a shout." }, // Dec 13 2026 (Kat's answers) (American spelling)
        { s: 'shinjiro', f: 'neutral', t: "...You. The one who waits at our gate on Sundays. With the book." }, // Dec 13 2026 (Kat's answers) (S.E.E.S. never sees the Velvet Room, and they had never met)
        { s: 'elizabeth', f: 'happy', t: "Elizabeth. And you're the one whose page has three lines across it. I'm so glad. I'm so very glad to meet you while you're— I'm so glad to meet you." },
        { n: "Shinjiro looked at her for a long moment. Then he put a paper plate of yakisoba together, slowly, with his right hand, with the tongs, more cabbage than you'd think, and held it out across the griddle to her." },
        { s: 'shinjiro', f: 'neutral', t: "You eat yet?" },
        { n: "Elizabeth stood very still with her arms round the book and looked at the plate as if it were a much bigger thing than a plate." },
        { s: 'elizabeth', f: 'neutral', t: "...Someone asked me that once before. At a gate. By the river. Nobody ever had, and then someone did." },
        { s: 'elizabeth', f: 'serious', t: "She wanted something for it, I think. I didn't know that at the time. Do you want something for it?" },
        { s: 'shinjiro', f: 'neutral', t: "No. It's yakisoba. It's two hundred yen. Junpei'll pay." },
        { s: 'junpei', f: 'surprised', t: "{^Hey^}!" },
        { n: "Elizabeth took the plate. She held it in both hands with the book clamped under her arm, and ate it standing up by the bike sheds with the disposable chopsticks, very slowly, every strand, the way you'd read something you'd been waiting a long time to be sent; and Shinjiro watched her eat it, from his folding chair, all of it, and when she'd finished he said *good*, and she looked as if he'd given her a medal." }
      ] },

      { place: 'Gekkoukan High · 2-B', time: 'Culture Festival', bg: 'eqx-haunted-house', soft: true },
      // BG: gekkoukan-haunted-house — a school classroom blacked out with cardboard and black bin bags for a festival haunted house, a narrow taped-off corridor, strings of konnyaku and paper ghosts hanging from the ceiling, red light from a single bulb, a hand-painted sign reading ABSOLUTELY TERRIFYING!!
      { n: "2-B had blacked out every window with bin bags and cardboard and gaffer tape, and the sign over the door said *ABSOLUTELY TERRIFYING!!* in red paint that had been made to drip, and there was a queue, and a second-year in a sheet with eyeholes taking a hundred yen a head into a biscuit tin. Elizabeth paid for both of them with a coin she took from inside her glove and held up to the light first, as if she weren't sure it was real.", sfx: 'coins' },
      { s: 'elizabeth', f: 'happy', t: "I've read about these. In a guidebook. The ghosts are students. The blood is paint. The screaming is the guests. One goes in frightened and comes out laughing. It's the most extraordinary arrangement I've ever heard of." },
      { n: "Inside it was dark, properly dark, the dark of a room with no windows left, and it smelled of cardboard and gaffer tape and the dusty heat of a single red bulb somewhere up ahead. A corridor made of desks turned on their sides and draped in black cloth. Cold wet things on strings that brushed your face, konnyaku, she knew it was konnyaku, it didn't help. A recording of a woman sobbing on a loop, with a hiss in it where the tape had been stretched." },
      { n: "Elizabeth screamed at the first one. A real scream, high and full and delighted, the first loud sound Solar had ever heard her make, and grabbed Solar's arm with both hands, book and all, and held on, and when the konnyaku had swung away she was laughing, breathless, astonished at herself." },
      { s: 'elizabeth', f: 'happy', t: "*Oh.* Oh, it's dreadful. It's wonderful. My heart is going like a moth in a jar. Is that what it's supposed to do? Do it again. Can we go back and do that one again?" },
      { choose: [
        { t: "(Laugh. Pull her on to the next one.)", notes: 3, then: [
          { n: "She laughed, and pulled her on, and Elizabeth came, clinging, shrieking at a hand that came out of a desk, at a girl with long wet hair in the corner who didn't move until they were right beside her, at a skeleton from the biology lab that somebody had dressed in a Gekkoukan blazer; shrieking and then laughing, every time, the whole length of the corridor, like somebody learning a song by singing it wrong." }
        ] },
        { t: "(Scream with her.)", notes: 3, then: [
          { n: "So Solar screamed too. At the hand from the desk, at the girl in the corner with the wet hair, at the skeleton from the biology lab in a Gekkoukan blazer; screamed on purpose, loud and silly, the way she hadn't screamed at anything that wasn't real in a year, and Elizabeth looked at her in the red dark, astonished, and then joined in, and they went down the corridor screaming together and holding on and laughing so hard Solar's stomach hurt, and somewhere behind a desk a second-year in a sheet started laughing too and had to be shushed." }
        ] }
      ] },
      { n: "At the end of the corridor there was a row of doors. Cardboard doors, painted dark brown with a sponge to look like wood, set into a wall of black cloth, five of them, each with a little paper sign on it in a child's careful hand: *DON'T OPEN. DON'T OPEN. DON'T OPEN.* The idea was obvious. One of them would burst open, somebody in a sheet would jump out, everybody would scream. The guests ahead of them had gone past the doors and screamed and gone on through the exit curtain into the light, laughing." },
      { n: "As Solar and Elizabeth came level with the third door, it knocked.", sfx: 'knock' },
      { n: "Twice. From the other side. Polite. Unhurried. *Knock. Knock.*" },
      { n: "It wasn't loud. It didn't need to be. Solar's whole body knew that knock before she did, the way it knew the smell of the ward; it was in her spine and the backs of her knees before it was anywhere else, and she was standing still in the red dark with her hand clamped on Elizabeth's wrist and she didn't remember stopping." },
      { n: "The second-year in the sheet came out from behind the fourth door, the one that was supposed to burst open, and pulled his sheet up off his face, and he was a boy, a thin boy with glasses, and he looked at the third door with an expression Solar recognized, from April, from a hundred faces in Iwatodai." },
      { n: "*That's not us,* he said. *There's nobody back there. That's just the wall. It's been doing it since this morning.*" },
      { n: "Elizabeth took her wrist out of Solar's hand. Gently. She stepped up to the third door, the cardboard one with its painted grain and its paper sign, and took off her glove, and put her bare palm flat on it, the way she'd put it on the dorm door, the café door, the bridge rail, and stood with her eyes half shut and her head on one side." },
      { n: "The pinwheel in her cap had stopped turning. There was no wind in here.", sfx: 'glitch' },
      { s: 'elizabeth', f: 'serious', t: "...Cardboard. Then cloth. Then the wall of the classroom. Then the courtyard." },
      { s: 'elizabeth', f: 'serious', t: "Then down." },
      { n: "She took her hand away. She looked at it. She put her glove back on, slowly, finger by finger, and didn't look at the door again." },
      { s: 'elizabeth', f: 'neutral', t: "It's only a wall. Somebody knocked on it from the other side of nothing. It isn't for us. It's practicing." }, // Dec 13 2026 (Kat's answers) (American spelling)
      { s: 'elizabeth', f: 'happy', t: "...Well. That one wasn't pretending. Shall we go and find one that is?" },
      { n: "She said it brightly. Her hand found Solar's in the dark and held it the whole way to the exit curtain, so hard her rings would have hurt if she'd worn rings." },
      { n: "The exit was a black curtain. Light round its edges. Behind them in the corridor the next guests were coming, a little boy and his mother, the boy shrieking at the konnyaku; and Elizabeth stopped at the curtain, and lifted it, and held it up for them, the way you'd hold a door. And didn't let go." },
      { n: "Solar watched her arm go stiff. All the way up, to the shoulder. Her other hand had come up to hold the curtain too, both hands, in the gap, the light falling through on her face, and the boy and his mother were still twenty feet back at the skeleton, and she wasn't letting go, and Solar saw on her face that she knew it." },
      { choose: [
        { t: "(Unhook her fingers. One at a time.)", notes: 2, then: [ // Dec 13 2026 (review) (the café and bridge unhookings were each one choice)
          { n: "She unhooked Elizabeth's fingers from the curtain one at a time, gently, and the curtain fell shut behind them, and they were outside in the light, in the corridor, and Elizabeth stood blinking with her hands held up in front of her, empty." },
          { s: 'elizabeth', f: 'sad', t: "...Again. Thank you. I'm so tired of you having to do that. I'd like, one day, to do it myself." }
        ] },
        { t: "(Wait. Don't touch her. Let her do it herself.)", notes: 3, flag: 'eqx-eliz-let-go', then: [
          { n: "She didn't touch her. She stood beside her in the gap, close enough that their shoulders touched, and waited, and didn't say anything, and the boy and his mother came on up the corridor, closer, closer, and Elizabeth's arms shook." },
          { n: "Then Elizabeth looked to her left. Then to her right. Like a child at a road." },
          { n: "And let go." },
          { n: "The curtain fell shut behind them. It swung, and settled. It was only a curtain. Elizabeth stood in the bright corridor outside 2-B and looked at her own two hands as if they belonged to somebody very brave she'd only heard about." },
          { s: 'elizabeth', f: 'surprised', t: "...I did it. Did you see? Nobody had to take my fingers off. Look both ways, let go. I did it." },
          { s: 'solar', f: 'happy', t: "I saw." },
          { s: 'elizabeth', f: 'happy', t: "It was a curtain. I'm aware it was only a curtain. I don't care in the least." }
        ] }
      ] },

      { place: 'Gekkoukan High · Rooftop', time: 'Evening', bg: 'gekkoukan-rooftop-night', soft: true },
      { n: "They sat on the roof after, on the bench by the fence where Solar had eaten lunch a hundred times in another year. Below them the courtyard lanterns had come on in two lines, and the brass band had finally found its fifth bar, and somebody on the PA was reading out lost property, a blue umbrella, a pencil case shaped like a fish." },
      { n: "Elizabeth had bought a chocolate banana and was holding it like a torch and not eating it. The pinwheel in her cap was turning again." },
      { s: 'elizabeth', f: 'happy', t: "What an extraordinary thing. To be frightened on purpose, together, in the dark, and to come out into the light laughing. You do it for fun. You *pay* for it." },
      { s: 'elizabeth', f: 'neutral', t: "...I think it's a sort of rehearsal. Isn't it. You practice being frightened of things that can't hurt you, all together, holding on, so that when there's something that can, your body remembers. The holding on. Not the fright. The fright it knows already." }, // Dec 13 2026 (Kat's answers) (American spelling)
      { s: 'elizabeth', f: 'sad', t: "I've been frightened since June. On my own. In a room where nobody screams. I didn't know what it was at first. I thought it was a draught." },
      { ifFlag: 'eqx-eliz-fault-thing', then: [
        { s: 'elizabeth', f: 'neutral', t: "I've kept what you told me on the bridge. *The thing that came through. Nobody else.* I take it out at night and look at it. It's a very good answer. It doesn't fit in my hand yet. I keep trying it." }
      ] },
      { ifFlag: 'eqx-eliz-fault-holder', then: [
        { s: 'elizabeth', f: 'neutral', t: "I wrote down what you told me on the bridge. *Holding and opening. Not the same.* It's on the inside of my wrist. I read it in the night. It's starting to wear off. I'll have to write it again." }
      ] },
      { ifFlag: 'eqx-eliz-fault-next', then: [
        { s: 'elizabeth', f: 'neutral', t: "I've been doing the job you gave me. On the bridge. *What they do next.* I've been doing it every night. I haven't finished. I've got as far as knowing it'll have to be done slowly. That's as far as I've got." }
      ] },
      { s: 'elizabeth', f: 'serious', t: "...May I tell you a frightening thing that isn't pretending? Only one. Then we'll go back to the bananas." },
      { choose: [
        { t: "Tell me.", notes: 3, then: [
          { s: 'elizabeth', f: 'serious', t: "Every door in Iwatodai is a little heavier than it was in the spring. I can feel it when I touch them. Like a house where somebody's leaning on the other side of every door at once, very gently, to see which one gives." },
          { s: 'elizabeth', f: 'serious', t: "That one in there wasn't knocking to come in. It was knocking to hear who'd answer. It's learning the house." },
          { s: 'elizabeth', f: 'neutral', t: "...There. That's the frightening thing. Now hold on to me, the way we did in there. I'd like my body to remember it." },
          { n: "So Solar held on to her, on the bench, an arm round her shoulders, and Elizabeth leaned into it, stiffly at first, like someone learning a dance from a diagram, and then not stiffly; and they sat like that and watched the lanterns, and the pinwheel turned over their heads." }
        ] },
        { t: "Not today. You said an hour. It's not been an hour.", notes: 3, then: [
          { s: 'elizabeth', f: 'surprised', t: "...Hasn't it?" },
          { s: 'solar', f: 'happy', t: "Fifty minutes. You've got ten more of being frightened of things that aren't true." },
          { n: "Elizabeth looked at her for a long time. Then she laughed, the small real one, and took a bite of the chocolate banana at last, a very large bite, and got chocolate on her glove and looked at it in horror and then, deliberately, licked it off." },
          { s: 'elizabeth', f: 'happy', t: "Ten minutes. Then I'll tell you. Or I won't. I'll decide in ten minutes. That's mine." }
        ] }
      ] },
      { n: "When the lanterns were all lit she stood up, and brushed down her dress, and held out the pinwheel to Solar, then took it back." },
      { s: 'elizabeth', f: 'neutral', t: "No. I'll keep it. For Theodore. He's never had anything from outside. He thinks the world is a rumor I've been spreading to get out of the dusting." }, // Dec 13 2026 (Kat's answers) (American spelling)
      { s: 'elizabeth', f: 'happy', t: "He'll put it in a vase. He'll water it. You'll see." },
      { n: "She went down the stairs very straight with the book against her chest and the pinwheel in her hand, held up like a candle, and at the bottom of the stairs she turned and lifted her other hand in the small formal wave, and was gone into the lit courtyard and the crowd.", sfx: 'steps-concrete' },
      { n: "Solar stayed on the roof. Below her the festival went on, lanterns and cabbage and the band, and in the middle of it the well with its red and white bow; and as she watched, the bow came undone on its own, slowly, the banner sliding off the plank lid onto the paving like a dress dropped on a floor, and nobody in the crowd looked round, and nobody put it back." }
    ] },
    { after: '12/5', slot: 'after', title: '8: something from outside', place: 'Paulownia Mall', time: 'Daytime', music: 'velvet', scene: [
      { bg: 'iwotodaidorm-outside' },
      { n: "There was no card under her door that Sunday. There was a card in the dorm's mailbox, which had never happened, with a stamp on it, which had never happened either: a real stamp, a cherry blossom, stuck on upside down and cancelled at Iwatodai Station. Somebody had shown Elizabeth a post office." },
      { n: "*Christmas, I'm told. People give each other things. I have never given anyone anything in my life. I'd like to start with my brother, and I'd like you to help me, if after Saturday you'd still like to be seen with me. Paulownia Mall. One o'clock. The fountain. If you don't come I shall understand, and buy him a hat. — E.*" },
      { n: "Saturday. The Velvet Room, a week ago. A door with a gold line under it, and a girl in black with her hands flat on the wood, and *I held the door for it.* Solar had walked home from the mall that night through the closed passage and up the hill in the cold without remembering any of the walk." },
      { n: "She went anyway. She'd known she would before she finished reading it. She stood in the hall with the card in her hand and her coat already on." },
      { place: 'Paulownia Mall · Fountain', time: 'Daytime', bg: 'paulownia-atrium-christmas', soft: true },
      { n: "The mall had gone Christmas overnight, the way malls did, as if December were a switch somebody had thrown: a tree in the atrium two floors high, white lights on every railing, the same three carols playing from every shop in slightly different keys, so that walking past the doors was like walking past three radios at once. It was cold outside, a thin dry cold that made your teeth ache, and inside it was too warm, and everyone was carrying their coats over their arms and looking flushed and harassed and happy." },
      { n: "Elizabeth was at the fountain. She was wearing a coat, a black one, buttoned to the throat, over the dress. Solar had never seen her in a coat. She looked like somebody's idea of a girl going shopping, carefully assembled from a catalog, and she was standing very straight with her gloved hands folded in front of her instead of round the book, and the book wasn't there." }, // Dec 13 2026 (Kat's answers) (American spelling)
      { s: 'elizabeth', f: 'neutral', t: "...You came." },
      { s: 'elizabeth', f: 'neutral', t: "I didn't bring the book. I thought it might be— I didn't want you to have to look at it. Theodore's minding it. He was so surprised I left it that he dropped a teacup." },
      { n: "She stood there and didn't take her arm. She didn't hold out her hand. She waited, with her gloved hands folded, the way you'd wait to be told whether you were still allowed in a house." },
      { choose: [
        { t: "(Hold out your arm. Like always.)", notes: 3, flag: 'eqx-eliz-after-arm', then: [
          { n: "She crooked her elbow. Elizabeth looked at it for a long moment, and her face did something complicated and quick and was still again; then she put her hand through it, and held on, and this time she did make the little sound, the satisfied one, the key in the lock, except it came out shaky, and she pretended it hadn't." }
        ] },
        { t: "I'm still angry. I came anyway.", notes: 3, flag: 'eqx-eliz-after-angry', then: [
          { s: 'elizabeth', f: 'neutral', t: "...Yes. Good. You should be. I'd think less of you if you weren't, and I don't want to think less of you, I've only just got the hang of thinking well of people." },
          { s: 'elizabeth', f: 'sad', t: "Angry and here. I didn't know you could be both at once. I'd like to learn that too. One thing at a time." }
        ] },
        { t: "It's yours to carry. You don't have to carry it on your own.", notes: 3, flag: 'eqx-eliz-after-carry', then: [
          { n: "Elizabeth stood very still by the fountain with the carols going round them in three keys. Then she looked down at her gloved hands, and pushed the left cuff back an inch, and Solar saw the writing on the inside of her wrist, *it's just closed*, faded, gone over again." },
          { s: 'elizabeth', f: 'sad', t: "...I'm running out of room on my wrists. I may have to start on my arms. Say that again some time when I've got a pen." }
        ] }
      ] },
      { n: "They walked. Elizabeth had a list, in her coat pocket, written on the back of one of her own red cards, and she consulted it at every shop the way a general consults a map. It said, in full: *1. Something warm. 2. Something from outside. 3. Something that will still be there.*" },
      { s: 'elizabeth', f: 'neutral', t: "Those are the things I'd want, I think, if anyone ever gave me anything. Which no one has. So I'm guessing." },
      { ifFlag: 'eqx-eliz-pages-open', then: [
        { n: "On the escalator, between floors, with nobody near them, she said quietly, without being asked," },
        { s: 'elizabeth', f: 'neutral', t: "The mothers' pages. You remember, on the bridge. They've closed again. Properly. They're back on the rope." },
        { s: 'elizabeth', f: 'serious', t: "...But there's a line {!gone!}. In each. Near the top, where the oldest things are. The same line, from all three. As if someone had taken the same sentence out of three books with a very sharp knife." },
        { s: 'elizabeth', f: 'neutral', t: "I don't know what it said. I only know where it was. I won't say more than I know." }
      ], else: [
        { n: "On the escalator, between floors, with nobody near them, she said quietly, without being asked," },
        { s: 'elizabeth', f: 'serious', t: "The three mothers. Their pages came back. I felt them. But there's a line {!gone!}, in each. Near the top, where the oldest things are. The same line from all three, as if somebody'd cut the same sentence out of three books." },
        { s: 'elizabeth', f: 'neutral', t: "I don't know what it said. I only know where it was." }
      ] },
      { ifFlag: 'dead.aigis', then: [
        { n: "On the second floor there was a shop that sold clocks. Elizabeth stopped at its window, where forty clocks were all saying the same time, tick for tick, in perfect step, and stood looking at them for a long time.", sfx: 'tick' },
        { s: 'elizabeth', f: 'sad', t: "...She'd have told me the exact time. To the second. Without looking. I used to think that was the least interesting thing about her. I'd give a great deal to be told the time." }
      ] },
      { ifFlag: 'dead.shinjiro', then: [
        { n: "At the food court they passed a yakisoba counter, and Elizabeth slowed, and didn't stop, and said, to the counter, not to Solar," },
        { s: 'elizabeth', f: 'sad', t: "...I never met him. Isn't that strange. I read his handwriting on a griddle at your festival. *Taste it before you serve it.* I'd have liked to be told that to my face. I think he was the sort who'd have told me." }
      ] },

      { place: 'Paulownia Mall · Entrance', time: 'Daytime', bg: 'paulownia-mall', soft: true },
      { n: "The north entrance had a revolving door. Big, brass, four glass leaves turning slowly in a drum, the kind that went round on its own when you stepped into it. Elizabeth saw it from across the floor and stopped dead and went to it like a cat to a box.", sfx: 'door-open' },
      { n: "She went round once. She came out where she'd gone in, looking astonished. She went round again. And a third time, slowly, with her gloved hand flat on the glass, reading it, her face very close to the pane, while the shoppers behind her waited and then gave up and used the side door, and Solar stood by the side door with her hands in her pockets and watched a woman who had spent all year holding doors discover a door that didn't need holding." }, // Dec 13 2026 (review) (Solstice was last year, not two years)
      { s: 'elizabeth', f: 'happy', t: "*Solar.* It's never open. And it's never shut. Do you understand? There's never a moment when anything could just come through. You have to go round with it. It goes round with you. Nobody holds it at all." },
      { s: 'elizabeth', f: 'happy', t: "Whoever thought of it should have a page of their own. In gold." },
      { choose: [
        { t: "(Step into the next leaf. Go round with her.)", notes: 3, then: [
          { n: "She stepped into the next leaf of the drum and they went round together, each in her own wedge of glass, a pane between them, and Elizabeth put her gloved palm flat against the glass on her side and Solar put hers against it on the other, and they went round twice like that, hands lined up through the pane, while a mother with a pushchair waited at the side door and smiled at them as if they were children." }
        ] },
        { t: "You can't stay in it forever.", notes: 2, then: [
          { s: 'elizabeth', f: 'neutral', t: "...No. I know. That's what's wrong with it, of course. It's a wonderful door and you can't stay in it." },
          { n: "She came out. She stood on the mat and looked back at it, going round empty now, slow, brass and glass, and the carols coming through it in and out, in and out." },
          { s: 'elizabeth', f: 'sad', t: "Everything I like turns out to be something I can't stay in. I'm told that's very human. I'd rather it were less human and more convenient." }
        ] }
      ] },

      { place: 'Paulownia Mall · Second Floor', time: 'Daytime', bg: 'inside-mall', soft: true },
      { n: "The shop was at the far end of the second floor, small, crowded, the kind of shop that sold everything a person might buy for another person when they didn't know what to buy: candles and teacups and gloves and music boxes and tiny jars of honey with gingham on the lids. Elizabeth went through it with the list in her hand like a detective through a house, touching everything, reading everything, and came back to three things, and lined them up on the counter in front of Solar, and stood back." },
      { n: "A scarf, deep blue, soft, wool from somewhere cold, folded in tissue. A snow globe the size of an orange, a little wooden house inside with a red door and a lamp lit in the window, and when you turned it over the snow came down on the roof, slowly, and never got inside. A music box, plain walnut, that when you opened it played a tune Solar half knew, something with a long low note running under it." },
      { s: 'elizabeth', f: 'neutral', t: "Something warm. Something from outside. Something that will still be there. One each. I can only afford one. The lady at the post office explained money to me and I'm afraid I understood it." },
      { s: 'elizabeth', f: 'serious', t: "...You choose. No. Don't. Help me choose. That's different, isn't it. I've been learning the difference." },
      { choose: [
        { t: "The scarf. He stands by that door all night. He'll be cold.", notes: 3, flag: 'eqx-eliz-gift-scarf', then: [
          { s: 'elizabeth', f: 'neutral', t: "...He is always cold by the door. He never says. He blows on his gloves when he thinks I'm not looking." },
          { n: "She picked up the scarf and held it against her own cheek, the way you'd test a bath, and closed her eyes." },
          { s: 'elizabeth', f: 'happy', t: "Warm. Yes. That one. He'll wear it in the Room, which is absurd, it's never been cold in the Room in its existence. He'll wear it anyway. He'll wear it to make me happy. He's terribly good at that." }
        ] },
        { t: "The snow globe. A house nothing can get into.", notes: 3, flag: 'eqx-eliz-gift-globe', then: [
          { n: "Elizabeth turned it over. The snow went up and came down, slowly, on the little roof, on the red door, on the lamp in the window, and settled, and didn't get in." },
          { s: 'elizabeth', f: 'serious', t: "...A house with a door nobody has to hold. Because it's all on the outside of the glass. The weather. Everything." },
          { s: 'elizabeth', f: 'happy', t: "Yes. That one. He'll put it on the table by the tea things and turn it over every time he pours. I know exactly how he'll do it. He'll pretend he doesn't." }
        ] },
        { t: "The music box. It'll still be playing after we've all gone home.", notes: 3, flag: 'eqx-eliz-gift-box', then: [
          { n: "Elizabeth opened it. The tune came out, thin and sweet, with its long low note running underneath like the Room's own hum, and she listened to the whole of it standing at the counter, and when it ran down she closed the lid very gently, as if putting someone to bed." },
          { s: 'elizabeth', f: 'sad', t: "...Something that will still be there. Yes. When the doors are shut. When everyone's gone home and the Room's only the Room again. He'll have a tune." },
          { s: 'elizabeth', f: 'neutral', t: "That one." }
        ] }
      ] },
      { n: "The woman at the counter wrapped it in green paper with a gold ribbon, slowly, because Elizabeth was watching every fold with such attention that she began to do it more carefully, the way you do when someone's watching, and at the end she tied a bow and Elizabeth said *oh* out loud, softly, and the woman looked pleased with herself for the rest of the afternoon." },
      { n: "Elizabeth held the parcel in both hands against her coat, where the book usually went." },
      { s: 'elizabeth', f: 'neutral', t: "...Now. When does one give it? I've read that one gives things on the day. The twenty-fifth. I've also read that the eve is more important here. I've also read that some people can't wait, and give things the moment they've bought them, and are thought childish." },
      { s: 'elizabeth', f: 'serious', t: "What {_would you do_}?" },
      { choose: [
        { t: "Give it to him today. Don't wait. You never know.", notes: 3, flag: 'eqx-eliz-gift-given', then: [
          { s: 'elizabeth', f: 'surprised', t: "...Today? Childishly?" },
          { s: 'solar', f: 'happy', t: "Today. Things you mean to give people, you give them. You don't hold on to them." },
          { n: "Elizabeth looked at her for a long time over the green paper. Then she looked down at the parcel in her arms, and Solar saw her hear it, the last two words, and turn them over, and put them somewhere careful." },
          { s: 'elizabeth', f: 'neutral', t: "...You don't hold on to them. No. I'm learning that one the hard way, aren't I. All year." },
          { s: 'elizabeth', f: 'happy', t: "Today, then. Childishly. Come with me to the door." }
        ] },
        { t: "Christmas. Wait for the day. He'll have something to open.", notes: 2, flag: 'eqx-eliz-gift-kept', then: [
          { s: 'elizabeth', f: 'happy', t: "The day. Yes. Properly. With paper on it that he has to take off. I've never had anything to wait for. I'd like to try it." },
          { s: 'elizabeth', f: 'neutral', t: "I'll hide it in the book. He never reads the book. He says it's my diary and it would be rude." }
        ] },
        { t: "It's yours to give. You decide when.", notes: 3, flag: 'eqx-eliz-gift-given', then: [
          { n: "Elizabeth looked at her, and laughed, the small real one, and shook her head." },
          { s: 'elizabeth', f: 'happy', t: "You always do that. Every single time. You hand it back." },
          { s: 'elizabeth', f: 'neutral', t: "...Very well. Mine. I decide. I've been practicing deciding things. I decide now. Today. This minute. I can't bear to carry it about for three weeks, I'll wear the paper through." }, // Dec 13 2026 (Kat's answers) (American spelling)
          { s: 'elizabeth', f: 'happy', t: "Come with me to the door." }
        ] }
      ] },

      { place: 'Paulownia Mall · Back Passage', time: 'Evening', bg: 'paulownia-velvet-door', soft: true },
      { n: "The red door was at the end of the passage behind the mall, where the shops' back entrances were and the bins and the stacked crates and the smell of the bakery's fryer, and nobody ever came. It looked the same as always. A red door in a gray wall with no handle on the outside, which only opened when Solar put her hand on it. The light was going; the strip lights in the passage had come on and were buzzing." },
      { n: "Elizabeth knocked. She had never knocked on her own door before; Solar could see it in how she did it, three small raps with one knuckle, uncertain, like someone knocking on a friend's door for the first time and half hoping nobody would answer.", sfx: 'knock' },
      { n: "It opened at once. Theodore was there. He'd been standing just inside, Solar thought; he must have been. He was in his black-and-red uniform, very straight, a teacup and saucer still in one gloved hand, and he looked at his sister on the doorstep in her catalog coat with an expression of such open relief that Solar had to look away from it." }, // Dec 13 2026 (Kat's answers) (American spelling)
      { s: 'theodore', f: 'happy', t: "Sister. You're back. You've been gone four hours and eleven minutes, I've been— I made three pots. Nobody drank them. Good evening, Solar." },
      { s: 'theodore', f: 'surprised', t: "...You knocked. You've never knocked. Is something the matter?" },
      { ifFlag: 'eqx-eliz-gift-given', then: [
        { n: "Elizabeth held out the parcel. Green paper. Gold ribbon. Both arms straight out in front of her, like a child presenting something at a school prize-giving." },
        { s: 'elizabeth', f: 'neutral', t: "This is for you. It's from outside. I chose it. Solar helped me choose, which is different. It's early. I couldn't wait. I'm told that's childish. I don't care in the least." },
        { n: "Theodore looked at the parcel. He put the teacup down, on nothing, on the air, and it stayed there, the way things in the Room did; and he took the parcel from her in both hands and held it, and didn't open it, and his face did a thing Solar had never seen his face do, which was nothing at all for a very long time.", sfx: 'clink' },
        { s: 'theodore', f: 'sad', t: "...{!Nobody!} has ever—" },
        { s: 'theodore', f: 'happy', t: "I shall open it very slowly. Over several days. You must both go away so I can be undignified about it." },
        { ifFlag: 'eqx-eliz-gift-scarf', then: [
          { n: "He didn't open it over several days. He opened it there in the doorway, with great care, folding the green paper as he went, and lifted the blue scarf out of its tissue, and put it round his neck at once, over the uniform, and stood in the door of the Velvet Room in a wool scarf like a man waiting for a train in the snow.", sfx: 'page' },
          { s: 'theodore', f: 'happy', t: "It's never cold in here. I shall be cold on purpose, now, so that I can wear it. Thank you. Thank you both." }
        ] },
        { ifFlag: 'eqx-eliz-gift-globe', then: [
          { n: "He didn't open it over several days. He opened it there in the doorway, with great care, folding the green paper as he went, and lifted the snow globe out and turned it over, and the snow came down on the little house with the red door, and he watched it settle with his whole face.", sfx: 'page' },
          { s: 'theodore', f: 'happy', t: "It's outside. And it can't get in. Oh, sister. That's exactly right. That's exactly what I'd have asked for, if anyone had asked." }
        ] },
        { ifFlag: 'eqx-eliz-gift-box', then: [
          { n: "He didn't open it over several days. He opened it there in the doorway, with great care, folding the green paper as he went, and lifted the lid of the music box, and the tune came out into the passage between the bins, thin and sweet, with its long low note underneath, and behind him in the Room the Room's own note seemed to lean toward it, the way you lean toward someone humming a song you know.", sfx: 'page' },
          { s: 'theodore', f: 'happy', t: "It knows the Room. Listen. It's singing along. Thank you. Thank you both." }
        ] }
      ], else: [
        { n: "Elizabeth had the parcel behind her back. Both hands. Very straight, like a schoolgirl with a frog." },
        { s: 'elizabeth', f: 'happy', t: "Nothing's the matter. Nothing at all. I've been shopping. It was enormously educational. Go in, Theo, you're letting the warm out." },
        { s: 'theodore', f: 'neutral', t: "It's never warm or cold in here, sister. {|}You know that." },
        { s: 'elizabeth', f: 'happy', t: "Then you're letting the neither out. *In.*" },
        { n: "He looked at her, and at her elbows, which were sticking out behind her at an odd angle, and at Solar, who was very carefully looking at a crate of empty bottles; and something went across his long face, quick and fond, and was folded away, and he didn't ask. He was terribly good at not asking. He stepped back to let his sister in." }
      ] },
      { n: "Over Theodore's shoulder, through the open door, Solar could see the Room. The red light. The velvet. The little table with the tea things, three pots on it. And at the back, the door with the line under it, gold, a finger's width, burning." },
      { n: "There was a chair in front of that door now. A plain one, drawn up close, facing it. Solar had never seen a chair there." },
      { s: 'theodore', f: 'neutral', t: "...Oh. That. I've been practicing. For the twenty-first. My sister's showing me how to stand at it. Both hands flat. Don't lean. Don't push. Just be there, so it knows someone is." }, // Dec 13 2026 (Kat's answers) (American spelling)
      { s: 'theodore', f: 'happy', t: "I'm hopeless. She says I hold it as if it owes me money. I sit down when she isn't looking. Don't tell her." },
      { s: 'elizabeth', f: 'neutral', t: "I can hear you." },
      { choose: [
        { t: "You don't have to be any good at it. Just don't stand there alone.", notes: 3, then: [
          { s: 'theodore', f: 'neutral', t: "...Alone? No. I never am. That's rather the trouble with a door, you know. There's always somebody on the other side of it." },
          { n: "He said it lightly, a joke, the way he made jokes, folding them as he went. Elizabeth, beside him, didn't laugh. She was looking past him at the chair." }
        ] },
        { t: "(Look at the chair a long time. Then at Elizabeth.)", notes: 2, then: [
          { n: "She looked at the chair. Then at Elizabeth. Elizabeth was looking at it too. Neither of them said anything. Theodore looked from one to the other of them in the doorway, politely, waiting to be let in on it, and nobody let him in on it, and the strip lights buzzed." }
        ] }
      ] },
      { n: "Elizabeth stepped over the threshold. On the other side she turned round, in the red light, with her brother beside her, and looked at Solar in the gray passage, between the bins, in the cold." },
      { s: 'elizabeth', f: 'neutral', t: "...Thank you. For coming. After Saturday. For the door that goes round." },
      { s: 'elizabeth', f: 'neutral', t: "I'll see you on the twenty-first. {|}At the party. I've written it down." },
      { n: "She pushed back her cuff. On the inside of her wrist, under *it's just closed*, in fresh red ink, small: *21st. Party. Cake. Theo holds the door.*" },
      { n: "Then the door shut, gently, all by itself, and it was only a red door in a gray wall again, with no handle on the outside. Solar stood in front of it for a while with her hands in her pockets. Somewhere behind it, very faintly, she thought she heard a music box, or a man laughing, or the Room's long note, or two polite knocks, far off, very far off, toward the river; and then the bakery's fryer came on behind her with a roar, and the strip lights buzzed, and it was December, and she went home.", sfx: 'door-close' }
    ] },
    { after: '2/13', slot: 'after', title: '9: tell theo', place: 'Port Island · Pier', time: 'Daytime', music: 'velvet', scene: [
      { bg: 'iwotodaidorm-outside' },
      { n: "The card was under her door on Sunday morning. Red. Folded once. The first since December.", sfx: 'page' },
      { n: "The copperplate was wrong. It was neat, every stroke where it should be, but it had been written slowly, Solar could see that, the way you write when your hand has forgotten it knows how and you have to remind it letter by letter." },
      { n: "*If you are free. The long one, on the island. After lunch. I find I have a great many things to say and nobody to say them to, and I am told that is what the sea is for. — E.*" },
      { n: "Nothing under it. No postscript about cupboards. No small joke. Just the white below the initial, and a little blot where the pen had rested a long time on the paper before she'd lifted it away." },
      { place: 'Port Island · Pier', time: 'Daytime', bg: 'port-island-pier', soft: true },
      { n: "The pier in February was a long gray finger laid out into a long gray sea. Nobody was on it. The stools were gone, and the radios, and the buckets; even the old man's place at the far end, where the rail was rubbed bright by thirty years of a forearm, had gone dull again. The wind came straight in off the water with nothing in its way and went through Solar's coat as if it were paper." },
      { n: "Elizabeth was at the gate. In her black coat, buttoned to the throat, and the cap, and gloves; and no book. Her arms hung at her sides with nothing in them, and she didn't seem to know what to do with them, and kept folding them and unfolding them, like someone who has put down a heavy bag after a long time and can still feel its shape." },
      { s: 'elizabeth', f: 'neutral', t: "Good afternoon. Thank you for coming. I wasn't sure the card would arrive. I've never had to wonder before whether something I sent would get there." },
      { s: 'elizabeth', f: 'neutral', t: "...It's very cold. I'd forgotten. One forgets, in the Room. It's never anything in the Room. Shall we walk?" },
      { choose: [
        { t: "(Hold out your arm.)", notes: 3, then: [
          { n: "She crooked her elbow. Elizabeth looked at it for a long moment, as though it were a word in a language she used to speak. Then she fitted her hand through, carefully, and her grip on Solar's arm was much tighter than it had ever been, and stayed that way the whole length of the pier." } // Dec 13 2026 (review) (the July arm was one rank-4 choice)
        ] },
        { t: "You left the book.", notes: 2, then: [
          { s: 'elizabeth', f: 'neutral', t: "I left the book. It's on the table, open, with a cup on each corner to keep the pages down. I've not left it since the twenty-first. Not to sleep. Not for a moment." },
          { s: 'elizabeth', f: 'sad', t: "I thought, if I can leave it for one afternoon, it will still be there when I come back, and then I'll know it can be left. That's the experiment. You're the control." }
        ] },
        { t: "(Walk beside her. Don't say anything yet.)", notes: 2, then: [
          { n: "They walked. Their footsteps on the concrete, and the sea slapping the pilings under them, and the gulls going over sideways on the wind. Elizabeth kept her eyes on the end of the pier the whole way, as if it might leave before they got there.", sfx: 'steps-concrete' }
        ] }
      ] },
      { n: "At the end, at the old man's place, she stopped, and put her gloved hands on the rail, and looked at the sea for a long time. Then she took her right glove off. Finger by finger, and folded it, and put it in her pocket. And pushed her sleeve back." },
      { n: "Her wrist was covered. Not the small notes Solar had seen there all year, a line at a time, *it's just closed*, *21st. Party. Cake.* The whole inside of her forearm, from the heel of her hand to past the elbow, as far as the sleeve would go back, was written over in red ink. Small. Close. Line under line, in her neat slanted hand, some of it faded nearly to nothing and some of it fresh, written over itself in places where she'd run out of arm." },
      { n: "And at the end of every line, the same two words. *Tell Theo.*" },
      // CG: eqx-tell-theo — a woman's bare forearm held out over a gray winter sea, from wrist to elbow written over in small red ink lines, every line ending in the same two words; a black coat sleeve pushed back, the other gloved hand on a pier rail.
      { cg: 'eqx-tell-theo' },
      { s: 'elizabeth', f: 'neutral', t: "I started in April. He asked me to. He said, sister, if you are going to go outside without me, at least bring me back the descriptions. So I did. Every time I came out. I wrote them down so I wouldn't lose them on the way home, and I told him, every evening, at the table, and he'd ask twenty questions about each one, and I'd wash them off in the morning and start again." }, // Dec 13 2026 (Kat's answers) (her wrist writing is already there on 4/20)
      { s: 'elizabeth', f: 'neutral', t: "I haven't washed since the twenty-first. I've kept writing. I can't seem to stop. Everything I see, I write down for him, and then there's nobody at the table, and I can't wash it off, because then it'll be as if I never saw it." },
      { s: 'elizabeth', f: 'sad', t: "Read some. Please. I'd like to hear them in somebody else's voice. I've only ever heard them in mine." },
      { n: "Solar took her wrist. It was cold, and very thin, and the ink was raised a little on the skin where it had been gone over and over. She read from the heel of the hand up." },
      { ifFlag: 'dead.junpei', then: [ // Dec 13 2026 (Kat's answers) (only if the forced rank slips past 2/18 on a dead.junpei path)
        { n: "*Cake: white, strawberries, Cherry's, very good. Tell Theo.* *Snow on the shrine steps. It squeaks. Nobody told me snow squeaks. Tell Theo.* *Funeral: the incense goes up in a straight line when nobody breathes. Tell Theo.* *The stairs are quiet at the dorm. I did not know how much noise one boy was until he stopped. Tell Theo.* *The music is back in the Room. I don't know who put it back. Tell Theo.*" } // Dec 13 2026 (Kat's answers) (dead.junpei variant)
      ], else: [
        { n: "*Cake: white, strawberries, Cherry's, very good. Tell Theo.* *Snow on the shrine steps. It squeaks. Nobody told me snow squeaks. Tell Theo.* *Funeral: the incense goes up in a straight line when nobody breathes. Tell Theo.* *Junpei does not make jokes now. I did not know how much noise he was until he stopped. Tell Theo.* *The music is back in the Room. I don't know who put it back. Tell Theo.*" }
      ] },
      { n: "Her own voice went, somewhere around the music. Elizabeth didn't look at her. She was looking at the sea." },
      { cg: null },
      { ifFlag: 'eqx-eliz-promised', then: [
        { n: "Near the elbow, small, newer: *Solar has been down to look. She walked every row. She says he is not there. Tell Theo she looked.*" },
        { s: 'elizabeth', f: 'neutral', t: "You looked. I knew you would. I knew you'd find nothing. I wanted somebody to have walked it who wasn't me, and you did, and I've written it down so I'll remember that you did. That's all." }
      ] },
      { ifFlag: 'eqx-eliz-given', then: [
        { n: "Near the elbow, small, newer: *A bean. Roasted. It does not grow; I am told this is correct. I am watering it anyway. Tell Theo.*" },
        { s: 'elizabeth', f: 'happy', t: "It's in a teacup. On the table. In earth I took from the shrine without asking, which I'm told is very bad. Nothing has happened to it at all. It's the most hopeful thing in the Room." }
      ] },
      { ifFlag: 'eqx-eliz-not-there', then: [
        { n: "Near the elbow, small, newer: *He is not in the field. Solar said so. I have stopped going down. Tell Theo I stopped.*" }
      ] },
      { s: 'elizabeth', f: 'neutral', t: "What does one do? With these. You know about this. You've lost— you've lost a great many people, in a great many lives. What do you do with the things you were saving to tell them?" },
      { choose: [
        { t: "You say them out loud. Somewhere they'd like. Then you let them go.", notes: 3, flag: 'eqx-eliz-said-aloud', then: [
          { s: 'elizabeth', f: 'neutral', t: "...Out loud. To no one." },
          { s: 'solar', f: 'neutral', t: "To the sea. {|}You said that's what it's for." },
          { n: "Elizabeth looked at the water a long time. Then she held her arm out over the rail, the way she'd held the rod in July, straight, perfectly level, and began to read it. To the sea. Line by line, from the wrist up, in her own clear formal voice, every description and every *tell Theo*, while the wind took each one off her mouth as soon as she'd said it and carried it out over the gray water and dropped it somewhere Solar couldn't see." },
          { n: "It took a long time. Solar stood beside her and didn't help. At the end, at the elbow, Elizabeth stopped, and pulled her sleeve down, and let out a breath that went on and on.", sfx: 'cloth' },
          { s: 'elizabeth', f: 'sad', t: "...It didn't say anything back. The fisherman was right. It doesn't like being asked." },
          { s: 'elizabeth', f: 'neutral', t: "But it took them. {|}I watched it take every one." }
        ] },
        { t: "You keep them. You keep writing. Somebody should know what he missed.", notes: 2, flag: 'eqx-eliz-kept-writing', then: [
          { s: 'elizabeth', f: 'neutral', t: "...Somebody should know. Yes." },
          { s: 'elizabeth', f: 'sad', t: "Then I'll need more arm. I've run out of this one. I'll start on the other. And when that's done, I suppose I'll start on paper, like a person." },
          { n: "She held out her left hand, gloved, and looked at it, as if measuring it for the next six months." }
        ] },
        { t: "(Take the pen out of her pocket. Write one line on your own wrist.)", notes: 3, flag: 'eqx-eliz-two-places', then: [
          { n: "She'd seen the pen clipped in Elizabeth's coat pocket all year. She took it out, and pushed back her own sleeve in the wind, and wrote on the inside of her wrist, in her round hand, the first thing she could think of." },
          { n: "*Elizabeth came out on a Sunday. Tell Theo.*" },
          { n: "Elizabeth looked at it. At the ink on somebody else's skin, in somebody else's hand. Then she laughed, the small cracked one from the Velvet Room on the sixth, surprised out of her, and put her bare hand over her mouth." },
          { s: 'elizabeth', f: 'happy', t: "...In two places. You've put it in two places. Aigis's trick. Is that allowed? Can one steal a trick from a machine?" },
          { s: 'solar', f: 'happy', t: "She'd want you to." }
        ] }
      ] },
      { ifFlag: 'eqx-eliz-gift-kept', then: [
        { n: "Then, out of the deep pocket of her coat, she took a small box. Green paper. Gold ribbon. Flattened at one corner now, from two months hidden in the book, and the ribbon gone limp." }, // Dec 13 2026 (review) (rank 8: she hid it in the book)
        { s: 'elizabeth', f: 'neutral', t: "His Christmas present. I waited for the day. Properly. With paper on it that he'd have to take off. You said to wait. I wanted to try waiting." },
        { s: 'elizabeth', f: 'neutral', t: "...That's not a reproach. I'd like you to hear that it isn't. I chose to wait. I'd never had anything to wait for. It was lovely, for two weeks. It was the loveliest thing." }, // Dec 13 2026 (review) (12/5 to 12/21 is sixteen days)
        { n: "She opened it. On the pier, in the wind, the way he would have; slowly, folding the green paper as she went, into a small exact square, and putting the square in her pocket, and the ribbon round her finger." },
        { ifFlag: 'eqx-eliz-gift-scarf', then: [
          { n: "The blue scarf. She lifted it out of the tissue and the wind took one end of it at once and stood it out sideways off the pier like a flag. She let it. She stood holding the other end and watching it pull, and then she wound it round her own neck, twice, over the buttoned coat, and tucked the end in, and stood very straight in it.", sfx: 'cloth' },
          { s: 'elizabeth', f: 'neutral', t: "He'd have been cold on purpose. To wear it. I know he would. I'll be cold on purpose for him." } // Dec 13 2026 (review) (on this path he never opened it, so never said so)
        ] },
        { ifFlag: 'eqx-eliz-gift-globe', then: [
          { n: "The snow globe. The little house with the red door. She turned it over in her bare hand and the snow came down on it, and she held it up against the gray sea and watched until the last flake had settled on the roof." },
          { s: 'elizabeth', f: 'neutral', t: "It's outside, and it can't get in. That's what I thought, when I chose it. I thought he'd laugh. He'd have said, sister, it's a house, it's *meant* to keep things out, that's the whole point of a house." },
          { s: 'elizabeth', f: 'sad', t: "...It isn't, though. Is it. The whole point of a house is the door." }
        ] },
        { ifFlag: 'eqx-eliz-gift-box', then: [
          { n: "The music box. She lifted the lid and the tune came out, thin and sweet, and the wind tore it to pieces at once, so that only every third note reached them; and she held it against her chest, close, under her chin, to keep the tune in, and listened to it play the whole way through like that, all of it, every note, and when it ran down she didn't wind it again.", sfx: 'chime' }
        ] }
      ] },
      { ifFlag: 'eqx-eliz-gift-given', then: [
        { ifFlag: 'eqx-eliz-gift-scarf', then: [
          { n: "She had the blue scarf on. Under the coat collar. Solar hadn't seen it until the wind lifted the collar. He'd been wearing it on the twenty-first, on the velvet. Solar didn't ask how it had come back to her." },
          { s: 'elizabeth', f: 'neutral', t: "He wore it from the day he opened it. All the way to the party he didn't go to. He said he'd be cold on purpose. It's still a little cold. I think it's keeping the cold for him." } // Dec 13 2026 (Kat's answers) (rank 8 has him wear it at once and on the 21st)
        ] },
        { ifFlag: 'eqx-eliz-gift-globe', then: [
          { n: "She had the snow globe in her coat pocket. Solar could see the shape of it, round, against the black cloth; and every so often, when she thought nobody was looking, Elizabeth put her hand in her pocket and turned it over, once, and left it to snow." }
        ] },
        { ifFlag: 'eqx-eliz-gift-box', then: [
          { n: "She had the music box with her. She didn't open it. She only took it out of her pocket once, and held it, closed, and said, *he opened it in the doorway. Do you remember? He didn't wait. I didn't make him wait.* And put it away again." } // Dec 13 2026 (review) (the 'yours to give' choice also sets gift-given)
        ] },
        { s: 'elizabeth', f: 'neutral', t: "I gave it to him then. I didn't hold on to it. He had it for sixteen days." }, // Dec 13 2026 (review) (the 'yours to give' choice also sets gift-given)
        { s: 'elizabeth', f: 'sad', t: "Sixteen days is a long time, for a gift. Most gifts get far less looking at. I've done the arithmetic and I'm choosing to find it a great deal." }
      ] },
      { n: "They walked back along the pier in the last of the light. At the gate, Elizabeth stopped, and turned to her, with her gloved hands folded, the old way, and for a moment her face was almost the face Solar remembered; almost interested, almost about to be delighted by something.", sfx: 'steps-concrete' },
      { s: 'elizabeth', f: 'neutral', t: "There's one more thing of his. I didn't ask you for it on the sixth because it isn't in the field. It's in the book. His last request. In his own hand. I've read it every night." },
      { s: 'elizabeth', f: 'neutral', t: "It's for me, not for you. But I can't do it alone. I've tried. I've stood at the door three times and come back in." },
      { s: 'elizabeth', f: 'happy', t: "In two weeks. A Sunday. I'll send a card. Please say yes. No, don't say yes. Come if you choose to. I'm practicing the difference." } // Dec 13 2026 (Kat's answers) (American spelling)
    ] },
    { after: '2/27', slot: 'after', title: '10: not white', place: 'Naganaki Shrine', time: 'Daytime', music: 'tender', scene: [
      { bg: 'iwotodaidorm-outside' },
      { n: "The card was red, and folded once, and the copperplate was neat again. Quick. Every stroke where it should be, and a little flourish on the *E* that she hadn't done since the autumn." },
      { n: "*The shrine. Two o'clock. I have a request, and it isn't mine. — E.*" },
      { n: "And under it, smaller: *I have been outside four times this week. Theodore would have said that is a great deal of outside. I've decided he would have been proud and a little jealous.*" },
      { place: 'Naganaki Shrine', time: 'Daytime', bg: 'eqx-shrine-plum', soft: true },
      // BG: eqx-shrine-plum — Naganaki Shrine's grounds on a still, pale late-February afternoon, old plum trees in early bloom beside the worship hall, small five-petalled flowers thick on bare dark branches, a few petals on the gravel, the red torii behind.
      { n: "The cold had broken in the night. Not gone; broken, the way ice on a puddle breaks and you can see the water under it. The sky was the pale washed blue of very old china, and the air at the top of the hundred and twelve steps smelled of wet stone and woodsmoke and something else, faint and sweet, that Solar couldn't place until she came round the side of the worship hall and saw them." },
      { n: "The plums were out. The old trees by the hall that had been black sticks all winter, gnarled and bent, propped up on wooden crutches like old men; every bare branch was crusted thick with small flowers, five petals each, close to the wood, so many and so pale that from the gate the trees looked like they'd been out in the snow and come back in with it still on them." },
      { n: "Elizabeth was standing in front of the oldest one. Very straight. With the book in her arms. Not reading it. Holding it shut against her chest, both arms round it, the way you'd hold a child in a crowd." },
      { s: 'elizabeth', f: 'neutral', t: "You came. Thank you. I wanted you to come and I didn't ask, and you came anyway. I'm going to write that down later. I'm told it's called a pleasant surprise. I'd forgotten the category existed." },
      { n: "She opened the book. Not at Solar's page. Near the back, where Solar had never seen her look. A page in a different hand from hers; a careful, upright, slightly anxious hand, every letter separate, the way you write when you think somebody might mark it.", sfx: 'book-open' },
      { s: 'elizabeth', f: 'neutral', t: "His. He kept a page of requests in my book. He said it was the only place I'd be sure to read them. They're all for me. Most of them are things like *please stop rearranging the teacups* and *please describe a bus*." },
      { s: 'elizabeth', f: 'neutral', t: "This is the last. He wrote it on the twentieth. The night before. I didn't know. I found it on the sixth, after you'd gone. I've read it every night since. I'll read it to you." },
      { n: "She read it. In her own voice, but slower, with the pauses in his places." },
      { s: 'elizabeth', f: 'neutral', t: "*Sister. When the door no longer needs holding, please go outside without me, and find the first thing that is blooming, and stand in front of it for as long as it takes, and then come back and tell me what color it was.*" }, // Dec 13 2026 (Kat's answers) (American spelling)
      { s: 'elizabeth', f: 'neutral', t: "*You will say white. It will not be white. Look properly.*" },
      { n: "She closed the book. Her gloved hand stayed flat on the cover.", sfx: 'book-close' },
      // Act VI tell (Dec 16 2026): one of two lines, by eligible-so-far (story-act5.js FEMC_EQX_SPRING, loaded before this file).
      ...(window.FEMC_EQX_SPRING ? [window.FEMC_EQX_SPRING.eligible([{ s: 'elizabeth', f: 'neutral', t: "The book has pages after the last one, this time. Uncut." }],
        [{ s: 'elizabeth', f: 'neutral', t: "The book ends where it ends. I've checked." }])] : []),
      { s: 'elizabeth', f: 'sad', t: "...He knew. Didn't he. Not what. But he knew there'd be a day the door wouldn't need holding, and that I wouldn't know what to do with my hands." },
      { s: 'elizabeth', f: 'neutral', t: "These are the first. I asked the priest. He says the plums are always first. Before anything else in the year. They bloom in the cold, he says, because they can't wait." },
      { s: 'elizabeth', f: 'neutral', t: "I've stood here three times this week, and every time I've looked and thought *white*, and gone back in. I can't do it. I can't make it not be white. I need someone to stand here with me while I look properly. That's the request. It's his. I'm only passing it on." },
      { choose: [
        { t: "(Stand beside her. As long as it takes.)", notes: 3, then: [
          { n: "She stood beside her. In front of the old tree, on the gravel, in the cold, with her hands in her pockets. Elizabeth didn't look at her. She looked at the tree." }
        ] },
        { t: "It isn't white.", notes: 1, then: [
          { s: 'elizabeth', f: 'serious', t: "Don't. Please. Don't tell me. He said look. He didn't say be told." },
          { n: "Solar shut her mouth. She stood beside her in front of the old tree, and looked too, and kept it to herself, whatever she saw." }
        ] },
        { t: "Can I hold the book while you look?", notes: 3, flag: 'eqx-eliz-held-book', then: [
          { n: "Elizabeth went very still. Then she held it out. Both arms straight, the way she'd held out the green parcel at the red door. Solar took it. It was heavy, much heavier than it looked, and warm, and she held it against her own chest the way Elizabeth had, and Elizabeth's arms, empty, hung at her sides for a second, and then came up, slowly, and she put her bare hands, gloves off, into the pockets of her black coat like any girl on any Sunday, and turned back to the tree." }
        ] }
      ] },
      { n: "It took a long time." },
      { n: "The sun moved. A family came up the steps with a little boy in a red hat and threw coins and clapped and bowed and went down again. The priest came out with a broom and swept the same piece of gravel for ten minutes, very slowly, and didn't look at them once, and went in. A crow landed in the next tree and said something sardonic and left. A petal came down. Another.", sfx: 'coins' },
      { n: "Elizabeth didn't move. She stood in front of the old plum with her face turned up into it, and Solar watched her look; watched her eyes go from branch to branch, close, flower by flower, the way she'd read the book all year, a line at a time, her gloved finger under each word." },
      { n: "And then her breath caught." },
      { s: 'elizabeth', f: 'surprised', t: "...Oh." },
      { s: 'elizabeth', f: 'surprised', t: "Oh, it isn't. It isn't white at all." },
      // CG: eqx-not-white — a woman in a black coat and small black cap with a red band standing close beneath an old gnarled plum tree in early bloom, her face turned up into the flowers, lips parted; beside her a girl in a school coat holding a large old book against her chest, both lit by pale late-winter sun.
      { cg: 'eqx-not-white' },
      { s: 'elizabeth', f: 'surprised', t: "It's green. At the middle. Look, look there, where the little threads come out, it's green, it's the green of a pear. And the edges aren't white, they're— they've got pink in them, only at the very edge, as if somebody's breathed on them. And the backs are a different color from the fronts. The backs are nearly blue. Nobody tells you the backs are blue." }, // Dec 13 2026 (Kat's answers) (American spelling)
      { s: 'elizabeth', f: 'happy', t: "And there's a smell. He didn't say anything about a smell. He didn't know. It smells like— it smells like the inside of a sugar bowl. In the cold. It smells like somebody put the lid back on a sugar bowl a moment ago." },
      { n: "She turned to Solar with her whole face open. Delighted. Exactly, completely delighted, the old way, the way she'd been delighted by the size of the sea and the squeak of the snow and a jellyfish and a bus; as if she'd forgotten for one second what had happened and then remembered, and been delighted anyway, through it, on purpose." },
      { s: 'elizabeth', f: 'happy', t: "He was right. Of course he was right. He was always right about things he'd never seen, it was unbearable. *You'll say white.* I would have. I nearly did." },
      { n: "Then the delight went out of her face, slowly, the way the light goes out of the sea when a cloud comes over; not all of it. Most. And she stood holding nothing, with her hands in her pockets, under the tree." },
      { cg: null },
      { s: 'elizabeth', f: 'sad', t: "...And now I have to go back and tell him. And there's {!nobody!} to tell." },
      { choose: [
        { t: "Tell him here. Out loud. He asked you to come back and tell him. You're back.", notes: 3, then: [
          { n: "Elizabeth looked at her. Then at the tree. Then, after a long time, at nothing in particular; at the air a little to her left, at the height of a tall young man's face, where somebody might have stood beside her in front of a plum tree if he'd been let out." },
          { s: 'elizabeth', f: 'neutral', t: "Theo. {|}It isn't white." },
          { s: 'elizabeth', f: 'neutral', t: "It's green in the middle like a pear. And pink at the edge, as if it's been breathed on. And the backs are blue. And it smells like a sugar bowl. You'd have asked me whether the bees were awake. They aren't. I checked. Too cold." },
          { s: 'elizabeth', f: 'sad', t: "...You'd have liked it very much. I've looked properly. I've looked for both of us." },
          { n: "The crow came back and sat in the next tree and said nothing at all." }
        ] },
        { t: "Write it down. Then it's told.", notes: 2, then: [
          { n: "She pushed back her sleeve. The ink was gone. Washed. The whole forearm clean, the skin a little pink from scrubbing, for the first time since May. She took the pen out of her coat and wrote, in the old slanted hand, quick, below the heel of her hand.", sfx: 'scratch' },
          { n: "*Plum: not white. Green, pink, blue at the back. Sugar bowl.*" },
          { n: "She stopped. The pen over the skin. Then, after it, where *tell Theo* would have gone, she wrote one word instead, and capped the pen." },
          { n: "*Told.*" }
        ] },
        { t: "(Say nothing. Hand her back the book.)", notes: 2, then: [
          { n: "She held the book out. Elizabeth took it, and opened it at the back, at the page in his upright careful hand; and under his last request, in hers, slanted and quick, she wrote it. The colors. The smell. The bees asleep. And at the bottom, very small, the date." }, // Dec 13 2026 (Kat's answers) (American spelling)
          { n: "She looked at it for a long time, the two hands on one page. Then she shut the book, gently, the way you'd shut a door on a room where someone is sleeping." }
        ] }
      ] },
      { n: "They sat on the bench by the hand-washing basin afterwards, under the plums, in the thin sun, because Elizabeth said her legs had stopped consulting her. She sat very upright with the book on her knees and her face turned up to the flowers, and every so often a petal came down and she watched it the whole way." },
      { s: 'elizabeth', f: 'neutral', t: "The doors open after Saturday. If there's an after. I've told everyone that. I'll open them. All of them, for everyone, one at a time, along the edge of wherever we are. And then there'll be one left. The last one. There's always a last one." },
      { s: 'elizabeth', f: 'neutral', t: "I'm going to hold it. I've decided. Not because anybody asked. Nobody's asked; I've checked. Because I'm the one who knows how." },
      { s: 'elizabeth', f: 'neutral', t: "And I'm going to hold it exactly as long as it takes. Not one second longer. I held the last one too long. A little too long, out of love, and something got its hand in. I won't do that again. When it's time, I'll let go. Like the line, at the top of the swing." },
      { choose: [
        { t: "And after that?", notes: 3, then: [
          { s: 'elizabeth', f: 'neutral', t: "After that I don't know." },
          { s: 'elizabeth', f: 'happy', t: "Isn't that extraordinary? I've always known. Every guest, every door, every page. I've never once not known what came after. I'm going to decide it on the day, the way you do. I'd like to see what I choose. I'm curious. I'm very curious." }
        ] },
        { t: "You don't have to do it alone.", notes: 2, then: [
          { s: 'elizabeth', f: 'neutral', t: "No. That's what he said, at the door, the night before. He said, nobody should stand there alone, sister. You mustn't." }, // Dec 13 2026 (review) (Solar's 'don't stand there alone' was one rank-8 choice)
          { s: 'elizabeth', f: 'sad', t: "He stood there {!alone!} anyway. For me. I'll not let anyone do that for me again. If I'm holding a door, I'll be the one holding it. And I'll know someone's on the other side." }
        ] },
        { t: "He'd want you to stop at the top of the swing.", notes: 3, then: [
          { s: 'elizabeth', f: 'surprised', t: "...He would. He'd have stood behind me on the pier and said *now*, and lifted his finger off mine. He was always braver about letting go than I was. Because he never had anything." },
          { s: 'elizabeth', f: 'neutral', t: "I'll let go. When it's time. I promise you, and I promise the tree." }
        ] }
      ] },
      { n: "When the sun went off the hall, she stood up. She tucked the book under one arm, and with the other hand, the bare one, she reached up into the old plum, carefully, to a low branch, and didn't break anything; only touched one flower, with the tip of one finger, the way you'd touch a sleeping animal to see if it was warm." },
      { s: 'elizabeth', f: 'happy', t: "Thank you, Solar. For the request. It was his, but you carried it. That's a different thing from fulfilling it, and I think it's the better one." },
      { n: "Something settled in Solar's chest as she said it. Low and steady, a long note under everything; the red card that had sat there since a room at the end of a passage at the start of last year, all the way round now, full. It didn't feel like an ending. It felt like a door that had been held exactly long enough, and let go, and closed properly, all by itself, with a sound like a breath." }, // Dec 13 2026 (review) (they met in spring last year, not two winters ago)
      { n: "At the top of the hundred and twelve steps Elizabeth stopped and looked back at the trees. Then she pushed back her cuff, and on the inside of her wrist, in fresh red ink, small, she wrote one more line. Solar didn't try to read it. Elizabeth saw her not trying, and smiled, and turned her wrist so she could.", sfx: 'scratch' },
      { n: "*Pleasant surprise. Two today. Keep.*" }
    ] }
  ]
});
