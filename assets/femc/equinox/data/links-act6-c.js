/* DO NOT OPEN (Kat): Act VI spoilers.
   Persona 3: Equinox · Act VI link ranks · PACKET C (ten ranks and five afterMax scenes; bible §13,
   DO-NOT-OPEN-equinox-act6-bible.md). Written Dec 16–17 2026. Data only, through window.FEMC_GAME_LINK_EXTRAS, to the same
   end as links-act6-a.js / -b.js: each rank carries its own `rank: n` (set below from its title, so core.js indexLinks
   places it whatever the load order), needs no points (ready from its `after` date at the link's usual spot, slot and
   days) and closes after Fri 4/8/2011 (`until`). `extMax` is raised to 13 for the five girls, 11 for Elizabeth, 18 for
   Haechan and 16 for Jungwon, Jihoon and Minji.

   RANKS (10):
     chaewon    13 'counted in'        from Thu 3/31/2011  Club Escapade, evening   she gives Solar the counter
     sakura     13 'sign-off'          from Thu 3/31/2011  Game Panic, evening      the last word, handed back
     kazuha     13 'first position'    from Sat 4/2/2011   the flat stones, daytime
     eunchae    13 'the last page'     from Sat 4/2/2011   the concourse, daytime
     yunjin     13 'ask me in spring'  from Fri 4/1/2011   the harbor, daytime      no evolution card
     elizabeth  11 'the day'           from Mon 4/4/2011   the dorm gate, daytime   FORCED (forced: [11], slot 'after'): her
                                                                                    link has no meter, so it plays as story
     haechan    18 'no moon'           from Sun 4/3/2011   the laundry room, night     romance / friend; cuts away
     jungwon    16 'the list'          from Tue 4/5/2011   Room 4's doorway, daytime   romance / friend
     jihoon     16 'engine running'    from Tue 4/5/2011   Game Panic, then the lot    romance / friend
     minji      16 'lens cap'          from Tue 4/5/2011   the Seaside Park, daytime   romance / friend
   AFTER MAX (5, one each for the five girls; each needs its own eqx-s6-r13-<id>): chaewon 'from the middle', sakura
     'three seconds', kazuha 'the fourth stone', eunchae 'weather', yunjin 'on your right'.

   Flags set: eqx-s6-r13-<id> (five girls), eqx-s6-evolved-<id> (chaewon, sakura, kazuha, eunchae), eqx-s6-r11-elizabeth,
     eqx-s6-r18-haechan, eqx-s6-r16-jungwon / -jihoon / -minji; cosmetic eqx-s6-b-* choice flags that nothing reads.
   Flags read: eqx-s6-third-rope (Kazuha's shoe, Yunjin's tape); from the built game eqx-chaewon-spare, eqx-chaewon-ticket,
     eqx-reached-sakura, eqx-reached-kazuha, eqx-kazuha-barre, eqx-kept-eunchae, eqx-yunjin-spring, eqx-eliz-held-book,
     eqx-eliz-gift-box / -globe / -scarf; ifRoute 'romance' with ifRomance for Jungwon and Jihoon, ifTaken 'haechan'.
     Elizabeth's rank speaks of 4/1 (story-act6-c.js) without reading a flag. story-act6-c.js reads eqx-s6-r13-chaewon
     on 4/4.

   RULES KEPT: six, never five. The place has no name. Haechan talks exactly as before and never says what he is; his
   romance version is close and cuts away before anything explicit. Jungwon, Jihoon and Minji know nothing. Nobody asks
   her to stay. Mitsuru is not mentioned in this file. Yunjin's gray right hand is Packet B's (the rope hand, "the fare").

   // NEEDS (each is also marked at its line; every stand-in background has a file):
     BG   eqx-s6-clubescapade-noon, eqx-s6-gamepanic-noon, eqx-s6-flat-stones-six, eqx-s6-concourse-stilled,
          eqx-s6-harbor-held-noon, eqx-s6-guesthouse-room4-noon, eqx-s6-kirijo-lot-noon
     CG   eqx-s6-counted-in, eqx-s6-mic-back, eqx-s6-six-stones, eqx-s6-last-page, eqx-s6-spring-wall
     SUMMON four evolved Persona cards at rank 13 (Chaewon, Sakura, Kazuha, Eunchae); the names on the lines are
          proposals for Kat, marked [INVENTED] where they stand
     HOOK Elizabeth's rank 11 is forced (below); the other nine are ordinary extension ranks

   [INVENTED — confirm]: listed in the comment block above each rank. */
(() => {
  const X = (window.FEMC_GAME_LINK_EXTRAS ||= {});
  // add(id, 'ranks', [...]) gives each rank its number from its title ("13: counted in" → rank 13) and raises extMax
  // (core.js maxOf; the highest across packets A/B/C wins). add(id, 'afterMax', [...]) appends as it is.
  const add = (id, key, list) => {
    const x = (X[id] ||= {});
    if (key !== 'ranks') { x[key] = [...(x[key] || []), ...list]; return; }
    list.forEach(r => {
      const n = +((/^(\d+):/.exec(r.title || '') || [])[1]) || 0;
      if (n) { r.rank = n; x.extMax = Math.max(+x.extMax || 0, n); }
      x.ranks = [...(x.ranks || []), r];
    });
  };

  // ══════════════════════════════════════════════════════════════════════════════════════════════════
  // LE SSERAFIM · rank 13 each (Packet C) + one afterMax each. Each girl's last scene with Solar before 4/9.
  // The sun is at one noon in every slot; clocks still run. Six, never five, when Solar is in the room.
  // ══════════════════════════════════════════════════════════════════════════════════════════════════

  // ───────── Chaewon · rank 13 · 'counted in' (from Thu 3/31; Club Escapade, evening) ─────────
  // She gives Solar the doorman's counter, set to 0001 for Solar, and Solar counts the rest: 0006. It stays at 0006.
  // The sixth-place tape (it was the center mark all along) goes on the back of the counter. Ticket 41 stays with Solar
  // for the last door. Rule crossed out, not rubbed out: "the counter is not for me".
  // Reads: eqx-chaewon-ticket, eqx-chaewon-spare.
  // Sets: eqx-s6-b-chaewon-names | -quiet | -and (how Solar counts her), eqx-s6-evolved-chaewon, eqx-s6-r13-chaewon.
  add('chaewon', 'ranks', [
    { after: '3/31/2011', until: '4/8/2011', ready: true, title: '13: counted in', place: 'Paulownia Mall · Club Escapade', time: 'Evening', music: 'tender', scene: [
      // NEEDS: bg eqx-s6-clubescapade-noon (the club's door inside the mall at eight in the evening, white noon standing in the glass roof, the sign lit anyway); stand-in below.
      { bg: 'eqx-s6-clubescapade-noon' },
      { n: "Eight o'clock by the clock over the escalators, and noon through the glass roof, the same flat white noon it had been since the seventh of March, lying in a square on the mall tiles where it had lain all month without moving an inch. The sign over Club Escapade was lit anyway. It looked like a lamp somebody had left on in the daytime." },
      { n: "The brass posts were out and the velvet rope was hooked across, and the doorman was on his stool beside it with his arms folded, and Chaewon was standing at the rope with nothing in her hands." },
      { n: "That was what was wrong with the picture. Solar stood at the bottom of the dead escalator and looked until she had it. No chrome. No thumb going. Chaewon's right hand hung open at her side and the fingers kept closing a little, on nothing, and opening again." },
      { s: 'chaewon', f: 'neutral', t: "Eleven tonight. That's with the bar staff. Nobody needs to go dancing when it never gets dark, apparently. The owner opens anyway. He says people should have somewhere to be at eight." },
      { s: 'chaewon', f: 'neutral', t: "Don't look at my hand. It's doing that by itself. It'll stop." },
      { choose: [
        { t: "Where is it?", notes: 2, then: [
          { s: 'chaewon', f: 'neutral', t: "In my pocket. Zipped. I'm practicing." }
        ] },
        { t: "(Look at her hand anyway.)", notes: 3, then: [
          { n: "Solar looked. Chaewon put the hand behind her back, and then, after a moment, brought it out again and let it hang where it had been, thumb working, in plain sight." },
          { s: 'chaewon', f: 'flustered', t: "Fine. Look. It's been at it since six." }
        ] },
        { t: "How many did you get without it?", notes: 3, then: [
          { s: 'chaewon', f: 'neutral', t: "Eleven. Then I did it again with it, to check, and it was eleven. I'm not telling you which one I believed." }
        ] }
      ] },
      { n: "A couple came up the escalator the long way, on foot, and Chaewon unhooked the rope for them and her lips moved, *twelve, thirteen*, and her thumb pressed air. The doorman watched her do it. He had the face of a man watching somebody else park his car.", sfx: 'metal' },
      { n: "Through the door behind her the lights were down as far as they would go and it made no difference. The fire exit at the back was propped open and the noon came through it in a long bar across the floor, and the few people there were danced on either side of the bar and never in it." },
      { n: "There was a man at the end of the counter with a glass in front of him. He was sitting very well. His hand was round the glass and the knuckles had gone the color of the napkins." },
      { s: 'chaewon', f: 'neutral', t: "He's in the number. I count him in at eight and I count him out at two and he hasn't been off that stool since the twenty-sixth. He's still one. I decided that last week. I decided who I count." },
      { s: 'chaewon', f: 'sad', t: "I asked him on Wednesday if I could get him anything. He said *you don't have to*. He said it nicely. It wasn't his voice. It was close." },
      { n: "She said it the way she'd read out a line from a list. Then she looked at the tiles on her own side of the rope, the two meters of mall between the brass post and the wall, and moved her foot along them as if she were measuring." },
      { s: 'chaewon', f: 'neutral', t: "Come here. This side. Not there. You're standing in the way in again." },
      { n: "Solar came round the post. Chaewon took her by the sleeve and stood her where she wanted her, a step in from the rope, with her back to the wall and the whole door in front of her. It was where the doorman's stool went on the nights he let Chaewon have the door." },
      { s: 'chaewon', f: 'neutral', t: "Every climb since the fourteenth. I count us in at the bottom of the rope and I count us out at the top and it's six, both ends, every time. And every time I get to you last. I go round everybody and then I say *and Solar*. Like you're extra. Like you came with somebody." },
      { s: 'chaewon', f: 'sad', t: "It comes out right and it's wrong. Both at once. I didn't have a rule for that. I've gone over it every night with the light off." },
      { choose: [
        { t: "I don't mind being last.", notes: 2, then: [
          { s: 'chaewon', f: 'serious', t: "I know you don't. That's not a reason. You don't mind anything. Somebody has to mind it for you, and it's my door." }
        ] },
        { t: "You always got me right.", notes: 3, then: [
          { s: 'chaewon', f: 'neutral', t: "The number, I got right. Not the order. I never once thought about the order. I count from whoever's nearest the door, and you're never nearest the door, you're always holding it for someone." }
        ] },
        { t: "(Wait. She's getting to it.)", notes: 3, then: [
          { n: "Solar waited. Chaewon looked at her waiting and breathed out through her nose, the breath she let go at the end of a count that had taken too long." },
          { s: 'chaewon', f: 'neutral', t: "...You do that on purpose. Standing there like a hook with nothing on it. Fine. I'm getting to it." }
        ] }
      ] },
      { n: "She unzipped the pocket of her jacket and took it out. The doorman's. The Kanto Precision, eleven years on his door and a month and a bit on hers, heavier than the spare, the chrome worn yellow in the one place where a thumb went. She didn't press it. She held it flat on her palm with the window up.", sfx: 'cloth' },
      { n: "{!0001!}." },
      { s: 'chaewon', f: 'neutral', t: "That's you." },
      { s: 'chaewon', f: 'neutral', t: "I did it at the guesthouse before I came out. I turned it back to nothing and I pressed it once and I said your name, out loud, in the corridor, and Chae-ya came out of the bathroom with a toothbrush in her mouth and asked who I was talking to." },
      { s: 'chaewon', f: 'serious', t: "You're where I should have started. Every time. Not the door. You. And then everybody else, off you, in whatever order they like." },
      { ifFlag: 'eqx-chaewon-ticket', then: [
        { s: 'chaewon', f: 'neutral', t: "Have you still got my ticket." },
        { n: "Solar turned her phone over. The yellow edge behind the plastic. *41.* It had gone soft at one corner from being checked." },
        { s: 'chaewon', f: 'happy', t: "Good. Not tonight. This isn't the last door. I'll know that one when I'm standing in it, and you'll have it, and I'll have everything." }
      ] },
      { n: "She took the notebook out of her back pocket with her other hand and thumbed it open against her hip without looking. RULES. She knew the page. Her own square hand, pressed hard enough to dent." },
      { n: "{_*The counter is not for me.*_}" },
      { n: "She put the pencil through it. One line, slowly, left to right. She didn't rub it out. You could still read every word under the stroke, and that was how she wanted it; you didn't rub out a rule you'd been wrong about, you left it where you could see it.", sfx: 'scratch' },
      { s: 'chaewon', f: 'neutral', t: "You don't count the one holding it. I made that up so nobody would ever have to count me. It's a bad rule. It means whoever's got this is never in the room." },
      { s: 'chaewon', f: 'neutral', t: "So the one holding it goes first. That's how it's been set since six o'clock. I'm not writing that one down. It isn't a rule. It's just what it says in the window." },
      { n: "She held it out on her open hand." },
      { s: 'chaewon', f: 'neutral', t: "Take it. It's yours. I asked him. He said it was never his either, he found it in a drawer in the office the week he started, and the man before him found it in the same drawer." },
      { choose: [
        { t: "(Take it.)", notes: 3, then: [
          { n: "It was warm from her pocket and heavier than it looked. Solar's thumb found the worn place by itself and lay in it, and didn't press." }
        ] },
        { t: "You'll have nothing to press.", notes: 2, then: [
          { s: 'chaewon', f: 'happy', t: "I've been getting six without pressing since the fourteenth. I press it so my thumb's got a job. My thumb can retire." },
          { n: "Solar took it. It was warm from her pocket, and heavier than it looked." }
        ] },
        { t: "(Hold out your hand. Let her put it there.)", notes: 3, then: [
          { n: "Chaewon put it in her palm and closed Solar's fingers over it with both of her own, the way the doorman had closed hers in February, the way you'd close a child's hand on a coin for the bus." }
        ] }
      ] },
      { ifFlag: 'eqx-chaewon-spare', then: [
        { s: 'chaewon', f: 'neutral', t: "You've got two now. Don't mix them up. The spare's for finding me. This one's for everybody." }
      ] },
      { n: "Then she opened the front cover of the notebook. The strip of white stage tape was still stuck inside it, curled at both ends, gray along the edges with lint. The sixth place, off the gym stage in October." },
      { s: 'chaewon', f: 'neutral', t: "I put this at the end of the line. One more, in case. Stage left, because that's where there was floor." },
      { s: 'chaewon', f: 'sad', t: "It was never the end. I got a room back, on the fourteenth, while we were dancing. Boards. Tape on the boards. I've put that tape down before, Solar, I know my own corners. And this one isn't at the end of anything. It's in the middle. Everybody else is measured off it." },
      { s: 'chaewon', f: 'neutral', t: "We've done this. Not this door. This. I haven't got the word for it. *Again* is the only word I've got. Again." },
      { n: "She peeled the tape off the cover. It came away without a sound; there was hardly any stick left in it. She laid it along the back of the counter in Solar's hand and pressed it flat with her thumbnail, end to end, twice, and it held." },
      { s: 'chaewon', f: 'neutral', t: "Now count us. From where it is. I want to hear somebody else do it." },
      { choose: [
        { t: "Chaewon.", notes: 3, flag: 'eqx-s6-b-chaewon-names', then: [
          { n: "*Click.* 0002. Chaewon's face did nothing at all. Solar said the rest, a name and a press, toward the far glass doors and the guesthouse somewhere beyond them, Yunjin, Sakura, Kazuha, Eunchae, and didn't hurry, and Chaewon's lips moved on every one.", sfx: 'click' }
        ] },
        { t: "(Press it for her first. Looking at her.)", notes: 3, flag: 'eqx-s6-b-chaewon-quiet', then: [
          { n: "*Click.* Solar didn't say the name. She looked at Chaewon and pressed, the way Chaewon did it, eyes on the person and not on the window, and Chaewon heard it and her chin went up a little, like someone hearing herself read off a list. Then four more, for the four who weren't at the door, a breath between each." }
        ] },
        { t: "And Chaewon.", notes: 2, flag: 'eqx-s6-b-chaewon-and', then: [
          { s: 'chaewon', f: 'flustered', t: "Not *and*. Don't do my *and*. Just the name." },
          { s: 'solar', f: 'happy', t: "Chaewon." },
          { n: "*Click.* Then the others, a name and a press, Yunjin, Sakura, Kazuha, Eunchae, and no *and* in front of any of them.", sfx: 'click' }
        ] }
      ] },
      { n: "The window turned over the last time and stopped." },
      { n: "0006." },
      // NEEDS: CG eqx-s6-counted-in — Solar's hand holding a worn chrome hand counter reading 0006, a strip of white stage tape pressed along its back, Kim Chaewon facing her at a velvet rope outside a nightclub door inside a shopping mall, her own hands empty and open, flat white noon light from a glass roof though the mall clock says eight. (The engine drops a CG with no file.)
      { cg: 'eqx-s6-counted-in' },
      { n: "Chaewon looked at it for a long time. Her right hand had stopped." },
      { s: 'chaewon', f: 'neutral', t: "...{.Six.}." },
      { s: 'chaewon', f: 'happy', t: "And I didn't press any of them. I was just in it. That's what it's like. Nobody told me that's what it's like." },
      { n: "Behind them the doorman got off his stool. It was the first time Solar had seen him do it for anything but closing. He looked at the counter in her hand, and at the tape on it, and at Chaewon, and sat back down, and found something on the ceiling that needed his attention." },
      { n: "Something stood up behind Chaewon then. Not for long. She had always stood a little bent, the old woman with the thread and the bowl, bent the way you bend over a cot to see if it's breathing; and for the length of a breath she straightened, and went on straightening, taller than the door, taller than the sign, with her hands empty and her sleeves full of hills, looking down at Chaewon the way Chaewon looked at a room that had come out right." },
      // NEEDS: evolved Persona card art + fighters.js evolution hook for chaewon (name is a proposal; Kat picks)
      { summon: 'chaewon-evolved', name: 'Mago', sub: 'Counted, and in it.' },
      { flag: 'eqx-s6-evolved-chaewon' },
      { cg: null },
      { s: 'chaewon', f: 'flustered', t: "...She's tall. Did you see that. She was never tall. I thought stooping was just what she was like." },
      { n: "She put her empty hand in her jacket pocket, and took it out again, and looked at it, and let it hang." },
      { s: 'chaewon', f: 'neutral', t: "I think I'm going to be one of those people who puts tape on floors. After. I won't know what for. I'll be in some room with a roll in my pocket and I'll put a mark down in the middle, first, and then I'll measure off it. And I'll keep getting six. It'll drive me mad." },
      { s: 'chaewon', f: 'happy', t: "I'm looking forward to it. Being driven mad by that." },
      { n: "A girl came up the escalator alone, with her shoes already in her hand, and stopped at the rope and looked from one of them to the other to see who was on the door. Solar's thumb moved. Chaewon caught her wrist." },
      { s: 'chaewon', f: 'serious', t: "Not on that. That one's finished. It says six and it stays six. Do her in your head. I'll know if you're right." },
      { n: "Solar counted the girl in her head. Chaewon watched her do it, watched her mouth, and nodded once, though nobody had said a number, and unhooked the rope, and hooked it again behind the girl, and stood there with her hand open at her side. It stayed open." },
      { flag: 'eqx-s6-r13-chaewon' }
    ] }
  ]);

  add('chaewon', 'afterMax', [
    { title: 'from the middle', place: 'Paulownia Mall · Club Escapade', time: 'Evening', music: 'tender', flags: ['eqx-s6-r13-chaewon'], scene: [
      { bg: 'eqx-s6-clubescapade-noon' },
      { n: "The doorman had given Chaewon the door and gone to stand by the fountain with a can of coffee, where he could see the rope and pretend he couldn't. Eight o'clock. Noon in the glass. Nine people so far, and the man at the end of the counter, who made ten." },
      { n: "Chaewon had taken to keeping her hands in her pockets. It made her look like a much taller person's bodyguard." },
      { s: 'chaewon', f: 'neutral', t: "You're on. I'll do the rope. You do the number. In your head, not on that." },
      { n: "Three came up together, students, loud on the dead escalator and quiet by the top of it, the way everyone got quiet now when they came in under the roof and saw what time the sky thought it was." },
      { choose: [
        { t: "Thirteen.", notes: 3, then: [
          { s: 'chaewon', f: 'happy', t: "Thirteen. You counted him. Good. People forget him. He doesn't make it easy." }
        ] },
        { t: "Twelve.", notes: 2, then: [
          { s: 'chaewon', f: 'neutral', t: "Thirteen. You left out the one who doesn't move. He's still in the room, Solar. That's the whole job. The ones who are easy to leave out." }
        ] },
        { t: "(Hold up the counter. Show her the window.)", notes: 3, then: [
          { n: "Solar took it out and turned the window to her. 0006, and the tape along the back, pressed flat. Chaewon looked at it the way you look in on something asleep." },
          { s: 'chaewon', f: 'flustered', t: "That's not the question. That's never going to be the question again. Put it away. ...Leave it out a second." }
        ] }
      ] },
      { n: "She unhooked the rope and hooked it. Her lips moved. Her thumb didn't." },
      { s: 'chaewon', f: 'neutral', t: "I did the guesthouse this morning from the middle. I stood in the kitchen and I started with your chair. You weren't in it. I started with it anyway. It came out right faster." },
      { s: 'chaewon', f: 'neutral', t: "Yunjin watched me do it. She didn't say anything. She moved her own chair over a bit. To the right." },
      { n: "That night, late, in the dark that came down now like a shutter, the phone went on Solar's chest. It didn't say *here?* It said a number, and then, a minute later, as if she'd had to think about whether it was allowed, her own name.", sfx: 'beep' },
      { phone: [
        { from: 'chaewon', t: "6" },
        { from: 'chaewon', t: "chaewon. here" }
      ], contact: 'chaewon' }
    ] }
  ]);

  // ───────── Sakura · rank 13 · 'sign-off' (from Thu 3/31; Game Panic, evening) ─────────
  // She has been practicing not narrating (rank 12). The last broadcast of the season: she hands Solar the pink
  // microphone for the last word, Solar hands it back, and Sakura leaves a sentence open on the record, herself,
  // and nothing finishes it for her. The tape labeled "and that's" stays with Sakura; the dictaphone stays Solar's.
  // Reads: eqx-reached-sakura.
  // Sets: eqx-s6-b-sakura-line | -air | -throw (Solar's last word), eqx-s6-evolved-sakura, eqx-s6-r13-sakura.
  add('sakura', 'ranks', [
    { after: '3/31/2011', until: '4/8/2011', ready: true, title: '13: sign-off', place: 'Paulownia Mall · Game Panic', time: 'Evening', music: 'tender', scene: [
      // NEEDS: bg eqx-s6-gamepanic-noon (the arcade with flattened boxes taped over its front glass, thin white lines of noon round the cardboard, attract screens glowing); stand-in below.
      { bg: 'eqx-s6-gamepanic-noon' },
      { n: "Game Panic at eight in the evening with the daylight standing in the doorway. The owner had taped flattened boxes over the front glass in the second week of March, so the attract screens would show, and the noon came in round the edges of the cardboard in thin white lines and lay across the carpet like string." },
      { n: "Four kids on the fighting cabinet. Kouta, who had stopped jumping; the girl in the cardigan; two Solar didn't know. Nobody was calling it. That was the first thing she heard, coming down the row. Buttons, the cabinet's own small music, and no voice over the top." },
      { n: "Sakura was on the left-hand stool at the folding table with her arms folded and her mouth shut. The pink microphone lay on the table in front of her, on its side. She was watching the match with her whole face and saying nothing, and a muscle in her jaw was going as if she had a sweet in there." },
      { s: 'sakura', f: 'serious', t: "Don't. I'm on four minutes. The record's six." },
      { n: "On the screen Kouta walked his fighter backward into the corner, slowly, and stood him there." },
      { s: 'sakura', f: 'serious', t: "He's baiting me. He knows. He's done it all week. He stands in the corner and does nothing, because it's the cruellest thing you can do to a caster. I taught him everything he knows and this is what he does with it." },
      { choose: [
        { t: "(Sit on her right. Say nothing either.)", notes: 3, then: [
          { n: "Solar sat on the right-hand stool and folded her arms the same way. They watched Kouta do nothing for forty seconds. It was the longest forty seconds in the building. At the end of it the girl in the cardigan lost patience and walked into a throw, and Sakura's hand came down flat on the table, once, and she still didn't say it.", sfx: 'hit' }
        ] },
        { t: "And he's gone to the corner. Bold.", notes: 2, then: [
          { s: 'sakura', f: 'flustered', t: "You can't call it for me. That isn't not narrating. That's outsourcing." },
          { n: "But she breathed out, and her shoulders came down an inch, and on the screen the girl in the cardigan walked into a throw and nobody said so." }
        ] },
        { t: "What happens at six minutes?", notes: 3, then: [
          { s: 'sakura', f: 'neutral', t: "Nothing. That's the point of it. Nothing happens and I'm still here. I've checked three times this week. I'm still here every time." }
        ] }
      ] },
      { n: "The round ended. She let it end. She let the *K.O.* come up and sit on the screen and go away again with no word over it, and then she breathed out through her nose and picked the microphone up and turned it over in her hands. The scuffed silver ball. The star sticker. The button that stuck." },
      { s: 'sakura', f: 'neutral', t: "Okay. I'm off the clock. You can talk to me." },
      { ifFlag: 'eqx-reached-sakura', then: [
        { n: "She turned on the stool to put her right side toward Solar, the good side, the way she turned toward anything she meant to hear properly." }
      ] },
      { s: 'sakura', f: 'neutral', t: "It still does it. If I leave one open. I'll say *and that's the one who* in the bath, just to see, and something's got the ending ready before I have. It's always good. It's better than mine. It's got my timing." },
      { s: 'sakura', f: 'serious', t: "I never asked for a writer. So I've stopped leaving them open where it can hear. Which is everywhere. Which is why I've spent a week doing six minutes of nothing in an arcade with cardboard on the windows." },
      { s: 'sakura', f: 'neutral', t: "The blackout ran eighteen minutes last night, by the way. I timed it off the cabinet clocks. Longest yet. No statement from the moon's people." },
      { choose: [
        { t: "No comment.", notes: 3, then: [
          { s: 'sakura', f: 'happy', t: "*No comment.* She's been coached. Somebody's coached her. I'll get it out of the other one." }
        ] },
        { t: "Is it hard? The not talking.", notes: 3, then: [
          { s: 'sakura', f: 'neutral', t: "It's the hardest thing I've done here. Harder than the field. In the field somebody else was doing it to me. This I have to do on purpose, every second, with my own mouth." }
        ] },
        { t: "(Pick up the sheet on the table.)", notes: 2, then: [
          { n: "There was a sheet under the microphone, folded in four, gone soft at the folds. Solar opened it. SOLAR, at the top, in the tiny slanted hand, and under it a column. *Holds doors. Blocks. Late, never early. Never keeps the mic.* That one was underlined twice.", sfx: 'page' },
          { s: 'sakura', f: 'flustered', t: "That's research. Put that down. That's a working document." }
        ] }
      ] },
      { n: "She got off the stool and went and stood in front of the folding table and looked at it, the two stools, the table, the square of carpet, as if it were a desk under lights and she were checking it from the camera side." },
      { s: 'sakura', f: 'neutral', t: "Last broadcast of the season. I'm not calling a match. I'm doing the outro. Every season gets an outro. You sit up, you thank the crew, you say the thing, you hand off, the lights go down. I've done forty of them. I could do it asleep. I'm not going to do this one asleep." },
      { s: 'sakura', f: 'neutral', t: "Give me the player." },
      { n: "Solar took the dictaphone out of her coat pocket. It had lived there since February; the silver had worn dull along one edge where it lay against her keys. Sakura had a tape for it, new, still in its wrapper, and she bit the cellophane off the corner and spat it into her hand. The label was blank." },
      { n: "She sat down. She set the dictaphone on the table between the two stools and squared it with one finger. She pressed record, and the red light came on, and the little cassette began to turn in its window." },
      { s: 'sakura', f: 'happy', t: "Good evening, Paulownia Mall. This is Miyawaki Sakura at Game Panic, on the record, at eight o'clock at night in broad daylight, and that's all the weather you're getting." },
      { n: "The booth voice. Bright and level and quick, the laugh just under it. Kouta's head came round at once. So did the other three. Somebody's fighter died on the screen with nobody at the stick." },
      { s: 'sakura', f: 'happy', t: "Thanks tonight to the house, who taped up his own windows so we could see the screens. To twelve middle-schoolers, eight of whom have been kept home by their mothers and are missed. To Kouta, who learned not to jump and has been unbearable about it ever since." },
      { n: "Kouta bowed from his stool. Asahi, who had been at the claw machine by the stairs the whole time without Solar seeing him, put a coin in and didn't look round.", sfx: 'coins' },
      { s: 'sakura', f: 'neutral', t: "To the crew at the guesthouse and the one up the hill at the dorm. Six of us. I'm in that. I'm allowed to thank myself, I checked the rules, the rules are in a notebook and I've seen the notebook." },
      { s: 'sakura', f: 'neutral', t: "And on my right." },
      { n: "She stopped." },
      { n: "The red light was on. The cassette turned. Solar watched her not say it. It wasn't the old stop, the one from the summer, when the sentence had gone out from under her like a stair. She had the words. They were right there behind her teeth and she was holding them in." },
      { s: 'sakura', f: 'serious', t: "No. I'm not doing your line. I've done your line. It's on a tape and it's the only copy." },
      { n: "She turned the microphone round in her hand and held it out. Handle first." },
      { s: 'sakura', f: 'serious', t: "Last word's yours. That's the format. The caster hands off, the player gets the last word, the lights go down. I've held this thing out to you since September and you've never once said anything into it I could use." },
      { choose: [
        { t: "(Take it.) And that's the one who called it.", notes: 3, flag: 'eqx-s6-b-sakura-line', then: [
          { n: "It came out of the little speaker tinny and a fraction late, her own voice from the bottom of a toy. Sakura's face did nothing, very professionally, for about two seconds. Then her ears went red." },
          { s: 'sakura', f: 'flustered', t: "...That's my construction. You can't use my construction on me. There are rules about that." }
        ] },
        { t: "(Take it. Hold the button down. Say nothing.)", notes: 3, flag: 'eqx-s6-b-sakura-air', then: [
          { n: "Solar held the button down and didn't speak. The little speaker hissed. Ten seconds. Twenty. Dead air, on the record, with the red light on, and Sakura sitting in the middle of it with her hands flat on her knees and her eyes on the turning tape. She didn't fill it. At thirty she smiled." },
          { s: 'sakura', f: 'happy', t: "Thirty seconds of nothing with you in it. I'd have paid money for that in June." }
        ] },
        { t: "(Take it.) Back to you, Sakura.", notes: 2, flag: 'eqx-s6-b-sakura-throw', then: [
          { s: 'sakura', f: 'happy', t: "A throw. She's learned a throw. A year in the guest chair and she throws to the desk like she's done it all her life." }
        ] }
      ] },
      { n: "And Solar turned it round in her hand and held it out again. Handle first." },
      // NEEDS: CG eqx-s6-mic-back — two stools at a folding table at the end of an arcade row, a small silver dictaphone recording between them, Solar holding a pink toy microphone out handle first to Miyawaki Sakura, whose hand is half raised to take it; cardboard taped over the arcade's front glass with thin lines of white daylight round the edges. (The engine drops a CG with no file.)
      { cg: 'eqx-s6-mic-back' },
      { n: "Sakura looked at it. She didn't take it straight away. She looked at it the way she looked at a play she'd called before it happened." },
      { s: 'sakura', f: 'sad', t: "...You were always going to do that. I've got it on the sheet. I had it on the sheet before I knew what the sheet was for." },
      { n: "She took it. Her fingers closed on the handle under Solar's, and for a moment they both had it." },
      { s: 'sakura', f: 'neutral', t: "I worked out why you do it. I thought it was modesty for months. It annoyed me. It isn't. You think the last word belongs to whoever's still got something to say, and you always think that's the other person." },
      { s: 'sakura', f: 'neutral', t: "Well. Tonight it is. I've got one more." },
      { n: "She took the pencil from behind the dictaphone and pulled the soft folded sheet toward her and wrote at the bottom of the column, under the line she'd underlined twice. Two words, small and slanted. *Hands it back.* She didn't underline it. She put the pencil down." },
      { n: "Then she lifted the microphone, and sat up, and looked straight ahead at where a camera would have been." },
      { s: 'sakura', f: 'serious', t: "This is Miyawaki Sakura. {!On the record!}. And that's" },
      { n: "She stopped." },
      { n: "She stopped herself, this time. Solar saw her do it: the breath held, the mouth still open on the next word, the eyes going sideways to the cardboard and the white lines round it, waiting. The tape turned. The speaker hissed. Four kids on four stools didn't move." },
      { n: "Nothing finished it for her. Nothing in the room had an ending ready. There was the cabinet's small music, and the claw machine's motor, and Solar on her right, and the sentence standing open in the air where she'd left it." },
      { n: "Ten seconds.{|} Sakura began to grin." },
      { s: 'sakura', f: 'happy', t: "It can't. Look at that. It can't get in. Not with you sat there." },
      { s: 'sakura', f: 'happy', t: "I'm leaving that one open. I'd like to find out how it ends the long way round." },
      { n: "She pressed stop. Behind her stool something was standing with its sleeves down. The one who had danced on the upturned tub until the whole dark laughed and the light came out to see why. She wasn't dancing now. She was standing at a fork in a road with her chin up, staring something enormous in the face, and not looking away, until it told her its name." },
      // NEEDS: evolved Persona card art + fighters.js evolution hook for sakura (name is a proposal; Kat picks)
      { summon: 'sakura-evolved', name: 'Sarume-no-Kimi', sub: 'Back to you.' },
      { flag: 'eqx-s6-evolved-sakura' },
      { cg: null },
      { n: "Sakura took the tape out. She wrote on the label, under MIYAWAKI, in the tiny slanted hand. *and that's*. Nothing after it. She blew on the ink and put the tape in the inside pocket of her jacket and pushed the dictaphone back across the table to Solar with one finger." },
      { s: 'sakura', f: 'neutral', t: "The player's still yours. The tape's mine. You've got the finished one. I'm keeping the one that isn't." },
      { s: 'sakura', f: 'neutral', t: "When I'm home, whichever one, I'm going to leave gaps. On air. Three seconds where nobody talks. Producers hate it, they think the feed's dropped. And somebody at the back of nine thousand people is going to hear three seconds of nothing in the middle of a grand final and sit up, and not know why." },
      { s: 'sakura', f: 'happy', t: "I won't know why either. I'll just keep doing it. It'll be in my tendencies." },
      { n: "Kouta had got down off his stool. He'd lost the last round with nobody at the desk and he had come to find out whether anyone had seen." },
      { s: 'sakura', f: 'neutral', t: "I saw. I'm not saying it. Ask me tomorrow." },
      { n: "He went back. She set the microphone down on its side on the table between the two stools, with the handle pointing at neither of them, and folded her arms, and watched the next match start, and her jaw was perfectly still.", sfx: 'set-down' },
      { flag: 'eqx-s6-r13-sakura' }
    ] }
  ]);

  add('sakura', 'afterMax', [
    { title: 'three seconds', place: 'Paulownia Mall · Game Panic', time: 'Evening', music: 'tender', flags: ['eqx-s6-r13-sakura'], scene: [
      { bg: 'eqx-s6-gamepanic-noon' },
      { n: "The prize-case step at eight, with the noon in white lines round the cardboard. Sakura had the shoebox on her knees and one earphone in. The other hung down the front of her jacket. She held it out without looking up." },
      { s: 'sakura', f: 'neutral', t: "Left ear. You're on color. Don't say anything, it's not that sort of tape." },
      { n: "Solar put it in. Hiss. The inside of a room with nobody talking in it: a heater ticking, a chair, somebody turning a page a long way from the microphone. It went on. Nothing happened in it at all." },
      { s: 'sakura', f: 'neutral', t: "The guesthouse kitchen. Yesterday, three in the afternoon, which looks the same as now. I left it running on the shelf and went and sat down in it. That's forty minutes of us not saying anything." },
      { choose: [
        { t: "Who turned the page?", notes: 3, then: [
          { s: 'sakura', f: 'happy', t: "Chaewon. The notebook. You can hear her not counting. Listen, there. That's her not counting." }
        ] },
        { t: "(Listen to all of it.)", notes: 3, then: [
          { n: "Solar listened. The heater. The page. Somebody's spoon against a bowl, twice. A long way in, a laugh through a nose, cut short, and then the quiet closing over it again like water over a dropped coin." },
          { s: 'sakura', f: 'neutral', t: "That's Kazuha. At twenty-two minutes. I've got it marked." }
        ] },
        { t: "You didn't call any of it.", notes: 2, then: [
          { s: 'sakura', f: 'neutral', t: "Not a word. I sat on my hands. Eunchae timed me. She says I looked like someone waiting for an injection." }
        ] }
      ] },
      { n: "On the fighting cabinet Kouta won a round and looked over at the step, hopefully. Sakura held up three fingers and let them down one at a time, and only then gave him the nod." },
      { s: 'sakura', f: 'neutral', t: "Three seconds. He's learning to wait for it. It means more when it comes late. I've had it backward my whole career." },
      { n: "She turned the tape over in the shoebox with one finger so the label showed. MIYAWAKI. *nothing, kitchen, everybody*. She had never in her life labeled a tape *nothing* before. She looked very pleased with her handwriting." },
      { s: 'sakura', f: 'happy', t: "Same time tomorrow. Whatever tomorrow looks like. Don't be early." }
    ] }
  ]);

  // ───────── Kazuha · rank 13 · 'first position' (from Sat 4/2; Flat Stones, daytime) ─────────
  // Six on six stones, once, with nobody watching: first position and one plié. No phone, no call, no count.
  // "We always leave room": she had left it at the end; the room is in the middle. Solar stands on the fourth stone,
  // on Yunjin's left; Kazuha takes the sixth, by the maple. She stands under the camphor at the end.
  // Reads: eqx-s6-third-rope (her left shoe is tied with string once her ribbon is in the rope), eqx-reached-kazuha,
  // eqx-kazuha-barre.
  // Sets: eqx-s6-b-kazuha-step | -sixth | -heels, eqx-s6-evolved-kazuha, eqx-s6-r13-kazuha.
  add('kazuha', 'ranks', [
    { after: '4/2/2011', until: '4/8/2011', ready: true, title: '13: first position', place: 'Naganaki Shrine · Flat Stones', time: 'Daytime', music: 'tender', scene: [
      // NEEDS: bg eqx-s6-flat-stones-six (the flat stones behind the offering hall at the held noon: six stones now, the sixth pale and clean by a small maple, the white plum still in full flower a month late, the lantern's shadow in a ring round its own foot; no people); stand-in below.
      { bg: 'eqx-s6-flat-stones-six' },
      { n: "The plum by the side gate had been in flower since February. It should have dropped in the second week of March. It hadn't. Not a petal had come down since the seventh, and the ones already on the stones lay where they had lain that morning, white, not browning, and the priest had gone back to sweeping round them." },
      { n: "Noon on the flat stones. It was always noon on them now. The lantern's shadow lay in a small dark ring round its own foot and had not moved in a month, and the stones were warm all the way through, like bread." },
      { n: "Six of them. Solar counted from the offering hall's steps without meaning to, the way you count the stairs in a house you used to live in. The sixth was at the end of the row by the maple, where the earth had been left, paler than the others and a little too clean. Nobody had set it. Kazuha had gone over it in March with the priest's spirit level, and it was true to the bubble." },
      { n: "Kazuha was sitting on the first stone tying her shoes." },
      { n: "Practice shoes, the soft kind, gone gray at the toes. She had her right foot in her lap and was crossing the ribbons over the ankle, behind, round to the front, knotting them on the inside where the knot wouldn't show, and tucking the ends under. She did it without looking. She was talking to the cat.", sfx: 'cloth' },
      { ifFlag: 'eqx-s6-third-rope', then: [
        { n: "The left shoe had no ribbons. She had tied it on with two lengths of kitchen string, crossed the same way and knotted in the same place, the ends tucked under just as carefully. The string was already going gray." }
      ], else: [
        { n: "Then the left. The same crossing, the same knot on the inside, the ends tucked." }
      ] },
      { s: 'kazuha', f: 'happy', t: "Solar-ssi. You're on time. He said you would be. I said you'd be four minutes late, you're always four minutes late, and he looked at me as if I'd insulted you." },
      { n: "The cat was on the third stone with his feet under him. He gave Solar the look he gave everyone." },
      { ifFlag: 'eqx-reached-kazuha', then: [
        { n: "She stood up off the stone without using her hands. The left foot went down flat and took her weight, and she didn't look at it." }
      ], else: [
        { n: "She stood up off the stone in one movement, without using her hands, as if getting up were a position with a name." }
      ] },
      { s: 'kazuha', f: 'neutral', t: "It came back and I hadn't earned it. You know. You were here. So I've been earning it. Every morning, from the beginning, as if somebody had never given it to me. It's slower. It's so much better." },
      { choose: [
        { t: "Does it feel different?", notes: 3, then: [
          { s: 'kazuha', f: 'happy', t: "It hurts. That's how I know it's mine. Things somebody hands you don't ache the next morning." }
        ] },
        { t: "Why the shoes? It's stone.", notes: 2, then: [
          { s: 'kazuha', f: 'neutral', t: "Because it's a class. You don't take class in boots. My teacher would have sent me home, and I'd have gone, and thanked her." }
        ] },
        { t: "(Look at her feet. Say nothing.)", notes: 3, then: [
          { n: "Solar looked. Heel, ball, the little pause. Kazuha let her look, and turned the left foot out for her, slowly, as far as it went and no further, and held it there." },
          { s: 'kazuha', f: 'neutral', t: "That's as far as it goes today. Yesterday it went less. That's all I wanted. A yesterday it went less." }
        ] }
      ] },
      { s: 'kazuha', f: 'neutral', t: "I asked them to come. All of them. Not for the festival thing. Not the eight. I don't want to dance." },
      { s: 'kazuha', f: 'neutral', t: "I asked the priest for the stones for an hour. He shut his screens himself. He said he had a great deal of lying down to do." },
      { n: "They came up the steps. Yunjin first, two at a time, with Haechan's jacket zipped to her chin. Chaewon behind her with her hands in her pockets and her lips moving on every step. Sakura with her mouth shut, visibly, like someone holding water in it. Eunchae last, running, saying sorry to the steps.", sfx: 'run-grass' },
      { s: 'yunjin', f: 'neutral', t: "What is this. It's noon. It's been noon for a month, Kazu. You can't keep telling people *noon*." },
      { s: 'kazuha', f: 'serious', t: "First position. All of us. Once. That's all it is. Then you can go." },
      { s: 'eunchae', f: 'neutral', t: "Can I. Just one. From the lantern." },
      { s: 'kazuha', f: 'neutral', t: "No." },
      { s: 'eunchae', f: 'flustered', t: "...I knew you'd say no. I only wanted to have asked." },
      { n: "Eunchae took the phone out of her pocket and laid it face down on the bottom step of the offering hall. Then she looked at it, and picked it up, and laid it down again the other way, with the lens against the wood." },
      { s: 'sakura', f: 'serious', t: "No call. I'm not even going to describe it to myself. Watch me not." },
      { s: 'chaewon', f: 'neutral', t: "Six. I did it on the steps. I'm not doing it again up here. Tell me where to stand." },
      { n: "The cat looked at six girls. He got up, and walked down the row, and went round the back of the offering hall with his tail straight up, and did not come back." },
      { n: "Kazuha pointed. She sent Eunchae to the first stone and Chaewon to the second and Yunjin to the third. Then she stopped, with her hand still up." },
      { n: "Solar had already started toward the end of the row. The sixth stone, the new one, the one by the maple, where the room had been left. It was where her feet took her." },
      { s: 'kazuha', f: 'serious', t: "Not there." },
      { s: 'kazuha', f: 'neutral', t: "That's what I got wrong. All year. We always leave room. I've said it in every studio I ever stood in. I thought it was manners. You leave a place at the end of the barre for whoever's late." },
      { s: 'kazuha', f: 'sad', t: "And I left it at the end. Because that's where there was earth." },
      { s: 'kazuha', f: 'neutral', t: "You don't go at the end, Solar-senpai. Nobody was ever late. The room's in the middle. It closes up when you aren't standing in it, and the rest of us lean in a little, all our lives, and think it's our posture." },
      { n: "She pointed at the fourth stone. Next to Yunjin. On her left." },
      { choose: [
        { t: "(Step onto the fourth stone.)", notes: 3, flag: 'eqx-s6-b-kazuha-step', then: [
          { n: "It was warm through her shoes. Yunjin, on the third, didn't look round. Her left hand, hanging, turned over, palm out, and turned back." }
        ] },
        { t: "Who takes the sixth?", notes: 2, flag: 'eqx-s6-b-kazuha-sixth', then: [
          { s: 'kazuha', f: 'happy', t: "Me. I'm the one at the end. I've always been the one at the end, by the window. And somebody has to stand next to Grandma." },
          { n: "Solar stepped onto the fourth stone. It was warm through her shoes.", sfx: 'steps-grass' }
        ] },
        { t: "(Stand on it. Heels together, before she says.)", notes: 3, flag: 'eqx-s6-b-kazuha-heels', then: [
          { n: "Solar stood on the fourth stone with her heels together and her toes out, and didn't wait to be told. Kazuha watched her feet arrive, and her whole face changed, the way it changed when a floor said *hm*." },
          { s: 'kazuha', f: 'happy', t: "Like friends. Look at that. I didn't have to push." }
        ] }
      ] },
      { n: "Sakura took the next one down. Kazuha walked the length of the row behind them, heel, ball, the little pause, and stepped up onto the sixth, the pale one, beside the maple. It had eleven leaves. It had had eleven since the seventh of March." },
      { n: "Six on six stones. Nobody had a phone out. Nobody was counting, or if she was, her lips weren't moving. Down on the hill road a delivery scooter went by and didn't slow." },
      { s: 'kazuha', f: 'neutral', t: "{_First position_}." },
      { n: "Heels together. Toes out. Arms low and round, the warm bowl of nothing. Six pairs of feet on six warm stones, and no two pairs alike. Yunjin's turned out too far, as if daring someone to mention it. Eunchae's hardly at all. Chaewon's exact, to the degree. Sakura's a half beat early, already on the way to the next thing." },
      { ifFlag: 'eqx-kazuha-barre', then: [
        { n: "Solar's knees remembered the lantern. A hand at the small of her back, in the cold, moving her an inch." }
      ] },
      { n: "Kazuha didn't correct anyone. Solar waited for it, the *heels*, the *shoulders*, the dry warm voice from the end of the row. It didn't come. Kazuha stood on her stone with her chin level and her eyes straight ahead and let every one of them be wrong in her own way." },
      { s: 'kazuha', f: 'neutral', t: "And down." },
      { n: "One plié. Six pairs of knees opening over six pairs of toes, down through the warm air, slowly, the stone holding, the noon holding, nobody ahead and nobody behind. At the bottom of it there was a moment when nothing on the hill moved at all. It was not the stillness that was going round the town. It had a way out of it." },
      { n: "Then up." },
      // NEEDS: CG eqx-s6-six-stones — six girls in a row on six flat stepping stones behind a small shrine's offering hall at high white noon, all in first position at the bottom of a plié, seen from behind and a little above so no face is turned to the viewer: Hong Eunchae, Kim Chaewon, Huh Yunjin, Solar (fourth), Miyawaki Sakura, and Nakamura Kazuha on the pale sixth stone beside a tiny red maple; a white plum in full flower, a stone lantern with its shadow in a ring at its foot, a phone lying face down on the hall's step. (The engine drops a CG with no file.)
      { cg: 'eqx-s6-six-stones' },
      { n: "That was all of it. Heels together. Arms low. On the third stone Yunjin's shoulder was against Solar's, and it stayed there." },
      { n: "By the maple, behind Kazuha, the one with the lute sat down. She had always stood, on her rock in her pool, with the instrument held across her body like a thing to be admired. Now she sat on the bare ground with it in her lap, and water came out from under her knees in every direction at once, thin and quick, finding its own way between the stones; and she tuned one string, the lowest, and did not play.", sfx: 'drip' },
      // NEEDS: evolved Persona card art + fighters.js evolution hook for kazuha (name is a proposal; Kat picks)
      { summon: 'kazuha-evolved', name: 'Sarasvati', sub: 'Where it starts.' },
      { flag: 'eqx-s6-evolved-kazuha' },
      { cg: null },
      { s: 'eunchae', f: 'happy', t: "I didn't take it. I want everybody to know I didn't take it." },
      { n: "She picked the phone up off the step and put it in her pocket without turning it over." },
      { n: "Sakura opened her mouth. She shut it. She held up one finger at Kazuha, like a referee, and went down the steps with her lips pressed white." },
      { s: 'chaewon', f: 'neutral', t: "Six. Out." },
      { n: "She said it to the stones, and followed Sakura." },
      { s: 'yunjin', f: 'neutral', t: "Ballerina." },
      { n: "That was the whole remark. Yunjin went down the steps two at a time and stopped at the bottom, and waited there with her back to the hill.", sfx: 'steps-concrete' },
      { n: "Kazuha sat down on the sixth stone and began to untie her shoes. The ends came out from under, the knot on the inside, round the back, across." },
      { s: 'kazuha', f: 'neutral', t: "My grandmother says you don't learn the first position. You remember it late. Everything after that is learning." },
      { s: 'kazuha', f: 'neutral', t: "I'd like to be the one who takes the first class. After. Wherever it is. The little ones, who can't find their own heels. I'd stand at the end by the window and say *heels together, like friends*, and I'd leave a place in the middle of the barre, and whoever owns the studio would tell me off for wasting it." },
      { choose: [
        { t: "Leave it anyway.", notes: 3, then: [
          { s: 'kazuha', f: 'happy', t: "I will. I'll say it's for the light." }
        ] },
        { t: "(Heels together, where you stand.)", notes: 3, then: [
          { n: "Solar put her heels together on the fourth stone. Kazuha looked up from her laces, and looked for longer than the feet needed." },
          { s: 'kazuha', f: 'neutral', t: "...Yes.{|} That. That's the whole class." }
        ] },
        { t: "They'd come. The little ones.", notes: 2, then: [
          { s: 'kazuha', f: 'neutral', t: "One would. On a wet Tuesday, when nobody else does. That's enough to keep a class open. I've checked." }
        ] }
      ] },
      { n: "She tucked the laces into the toes of the shoes and held the pair against her stomach with one arm. At the top of the steps she stopped under the camphor, in the black of its shade, and stood there, and looked up into it for a while." },
      { s: 'kazuha', f: 'neutral', t: "Solar-ssi." },
      { n: "She didn't say the rest. She pointed, two fingers, back across the stones, the way you point at someone across a room so they'll know you mean them; and then down, at the fourth stone, where the moss at the edge was pressed flat in the shape of two feet with the heels together." },
      { flag: 'eqx-s6-r13-kazuha' }
    ] }
  ]);

  add('kazuha', 'afterMax', [
    { title: 'the fourth stone', place: 'Naganaki Shrine · Flat Stones', time: 'Daytime', music: 'tender', flags: ['eqx-s6-r13-kazuha'], scene: [
      { bg: 'eqx-s6-flat-stones-six' },
      { n: "Noon on the flat stones, and the plum still holding every petal it had. The cat had taken the sixth stone, by the maple, and sat on it very straight, like somebody keeping a seat at a concert." },
      { n: "Kazuha was at the lantern in her socks with one hand on its cap. She didn't turn round." },
      { s: 'kazuha', f: 'neutral', t: "Solar-senpai. You take it today. I'll be the one who's never done it. Go on. I'm seven and my mother's left me here and I don't want to be." },
      { choose: [
        { t: "Heels together. Like friends.", notes: 3, then: [
          { n: "Kazuha put her heels together, badly, with a gap you could have posted a letter through. She looked at Solar over her shoulder with a seven-year-old's whole doubt." },
          { s: 'kazuha', f: 'happy', t: "They're not friends. They've only just met." },
          { s: 'solar', f: 'happy', t: "Then introduce them." }
        ] },
        { t: "(Put a hand at the small of her back. Move her an inch.)", notes: 3, then: [
          { n: "Solar put a hand at the small of her back and moved her an inch, the inch she had been moved herself in January. Kazuha's spine came up under her palm like a string being drawn tight, and then, by a decision, let go and slouched again." },
          { s: 'kazuha', f: 'happy', t: "No, I've forgotten already. I'm seven. You'll have to do it every time. That's the job." }
        ] },
        { t: "And down.", notes: 2, then: [
          { n: "Kazuha went down. She went down wrong on purpose, knees dropping in, bottom out, and held it there, shaking with it, waiting to see what Solar would do about it." },
          { s: 'solar', f: 'neutral', t: "Again." },
          { s: 'kazuha', f: 'happy', t: "...Oh, that's the voice.{|} Where did you get the voice." }
        ] }
      ] },
      { n: "They took the class. It was ten minutes long. Solar gave every correction she'd ever been given at this lantern, in the order she'd been given them, and Kazuha got each thing wrong first and then right, patiently, like someone folding a letter back along its own creases." },
      { s: 'kazuha', f: 'neutral', t: "You remembered all of it. In order. I didn't know I'd said it in an order." },
      { n: "She let go of the lantern and stood on the fourth stone a moment, in the pressed place, her own feet where Solar's went. Then she stepped off it, back, onto the next one down, and left it empty, and stood beside it with her chin level." },
      { s: 'kazuha', f: 'neutral', t: "There. Now it looks right. Come and stand in your room." }
    ] }
  ]);

  // ───────── Eunchae · rank 13 · 'the last page' (from Sat 4/2; the concourse, daytime) ─────────
  // The long exposures: the stilled stay sharp, the living blur, Solar blurs most. A stilled woman says the sky's line
  // to her. She adds a clear sleeve behind the last page of Solar's album (cut from a spare thirty-fifth album) and
  // leaves it empty. She doesn't check the eyes. At the end she walks through her own exposure and doesn't look at it.
  // The album stays shut ("not till home"); only the empty back sleeve is shown.
  // Reads: eqx-kept-eunchae.
  // Sets: eqx-s6-b-eunchae-what | -thumb | -today, eqx-s6-evolved-eunchae, eqx-s6-r13-eunchae.
  add('eunchae', 'ranks', [
    { after: '4/2/2011', until: '4/8/2011', ready: true, title: '13: the last page', place: 'Port Island Station · Central Concourse', time: 'Daytime', music: 'tender', scene: [
      // NEEDS: bg eqx-s6-concourse-stilled (the station concourse at the held noon, a third as full as it should be, three or four bone-pale figures standing perfectly still among people hurrying past); stand-in below.
      { bg: 'eqx-s6-concourse-stilled' },
      { n: "One in the afternoon by the station clock, and noon in the curved glass roof, which for an hour a day now meant that the clock and the sky very nearly agreed. Eunchae said it was her favorite hour. She said it was like a stopped watch being right." },
      { n: "The concourse was a third as full as it should have been. People crossed it quickly, with bags, and didn't look up at the board. And here and there among them, like posts in a current, were the ones who weren't crossing." },
      { n: "A man in a gray coat under the departures board with his head back, reading it. A woman on the bench by the kiosk with a paper cup in both hands. A boy in a school blazer at the top of the north stairs with one foot on the next step. They were very clean. The man's hair had gone the color of his collar." },
      { n: "Eunchae was on the monorail steps with the tripod, the little one, its three legs splayed on the stone like a crab. The phone was clipped on top, pointing down into the hall. Her hands were up on either side of it, not touching." },
      { s: 'eunchae', f: 'neutral', t: "Eleven seconds. Don't come up. Stay there. No, not *stay*, I've gone off that word. Just be there. Like you would." },
      { n: "Solar stood at the bottom of the steps and tried to be like she would. She could feel herself getting it wrong. She put her weight on one foot and then on the other. A man with a suitcase went round her without seeing her." },
      { n: "The phone made its small sound. Eunchae's hands came down.", sfx: 'beep' },
      { s: 'eunchae', f: 'happy', t: "{^Done!^} Come and see. You're going to hate it. I love it." },
      { n: "The concourse was a pale river. Everyone who had crossed it in thirty seconds was drawn out into one long smear of coats, the color of weak tea. And in the river, sharp as pins, the ones who hadn't moved. You could read the pattern on the woman's cup. You could count the man's eyelashes. The boy on the stairs had a thread loose at his cuff." },
      { n: "At the bottom of the steps, where Solar had been standing, there was a brightness. No edges to it. A place where the picture looked as if somebody had breathed on it." },
      { s: 'eunchae', f: 'happy', t: "That's you. And you were standing still! You were, I was watching. And you come out like that. Every time. I've got a year of you all over the guesthouse floor and you're like that in every one. Even the ones where you're asleep." },
      { s: 'eunchae', f: 'neutral', t: "It used to make me so cross. I thought it was the phone." },
      { choose: [
        { t: "I was trying to hold still.", notes: 3, then: [
          { s: 'eunchae', f: 'happy', t: "I know! That's the best bit! You can't! You're the worst at it I've ever seen. You're going somewhere even when you're not." }
        ] },
        { t: "(Look at the sharp ones.)", notes: 3, then: [
          { n: "Solar spread the picture with two fingers. The man in the gray coat. His mouth was a little open. He was smiling up at the board the way you smile at a child's drawing." },
          { s: 'eunchae', f: 'sad', t: "He's been reading it since the twentieth. Platform two, I think. I worked out where his eyes go. It left a long time ago." }
        ] },
        { t: "Which would you rather be?", notes: 2, then: [
          { s: 'eunchae', f: 'neutral', t: "In a picture? Sharp. Obviously. I've got standards." },
          { s: 'eunchae', f: 'neutral', t: "...Out of one? The smudge. I've thought about it. I've thought about it loads." }
        ] }
      ] },
      { n: "She unclipped the phone, and went down two steps to change the angle, and set the little crab down again pointing along the bench." },
      { n: "The woman with the cup turned her head. It took a while. It was the first thing she had done in a long time, and she did it beautifully, the way a door opens in an advertisement." },
      { n: "*You don't have to*, the woman said. To Eunchae. Kindly. It was a nice voice, somebody's mother's, and it sat a half tone to one side of itself, like a record with the hole punched off center." },
      { s: 'eunchae', f: 'serious', t: "I know I don't. I'm going to." },
      { n: "She opened the shutter. Her hands shook in the air on either side of the tripod for the whole thirty seconds, and she didn't put them down. By the time it closed the woman had gone back to her cup.", sfx: 'click' },
      { s: 'eunchae', f: 'flustered', t: "...I hate when they do that. Sorry. Sorry. I'm fine. It's the voice. It's always nearly somebody." },
      { n: "She sat down hard on the step and wiped her palms on her knees, one, then the other." },
      { s: 'eunchae', f: 'neutral', t: "Did you bring it? I said bring it. You brought it." },
      { n: "Solar took the cream album out of her bag. SOLAR on the front in silver, three times, in three hands. She had not opened it. It had been in the drawer of her desk since February with a sock over it, so she wouldn't open it by accident." },
      { s: 'eunchae', f: 'happy', t: "You haven't looked. I can tell, the cover still creaks. Give." },
      { n: "Eunchae took it on her knees and turned her whole back to Solar, hunched over it like a girl doing a test, and opened it from the wrong end." },
      { s: 'eunchae', f: 'neutral', t: "Don't look. I'm only doing the back. The back's allowed." },
      { ifFlag: 'eqx-kept-eunchae', then: [
        { n: "Her nails had grown nearly all the way in. She had stopped holding things as if they were wet." }
      ] },
      { n: "She had a second album in her coat pocket. The thirty-fifth. She had bought one over in February in case she'd counted wrong, and she hadn't counted wrong, and it had been in her drawer at the guesthouse ever since with nobody's name on it. She had cut one sleeve out of it with nail scissors. Now she fitted the sleeve into the back of Solar's, behind the last page, and ran a line of the print-shop man's clear tape down the spine side, and pressed it with the edge of her thumb, three times, hard." },
      { s: 'eunchae', f: 'neutral', t: "There.{|} You've got a page after the last page." },
      { s: 'eunchae', f: 'neutral', t: "The last one's me. You took it. That one stays where it is, it's the best picture of me there's ever been. This is the one after. It hasn't got anything on it." },
      { s: 'eunchae', f: 'flustered', t: "I'm telling you now so that when you get home and open it you don't think one fell out. Nothing fell out. It's empty on purpose." },
      { n: "She turned round on the step and held the back cover open for her, only the back, with her whole forearm laid across everything in front of it. A clear sleeve with nothing in it. You could see the cream card of the cover through it, and Eunchae's hand underneath, holding the book up." },
      // NEEDS: CG eqx-s6-last-page — Hong Eunchae on the stone steps of a station concourse holding a small cream photo album open at the very back, her forearm laid across all the earlier pages to hide them, showing one clear plastic sleeve with nothing in it; a hand-sized tripod beside her on the step; white noon through a curved glass roof, blurred people crossing behind and one or two pale figures standing perfectly sharp. (The engine drops a CG with no file.)
      { cg: 'eqx-s6-last-page' },
      { choose: [
        { t: "What's it for?", notes: 3, flag: 'eqx-s6-b-eunchae-what', then: [
          { s: 'eunchae', f: 'neutral', t: "I don't know. That's why it's empty. If I knew, I'd have taken it already." },
          { s: 'eunchae', f: 'neutral', t: "I think it's for one that I'm in and you're in, and I didn't take, and you didn't take. I don't know who that leaves. Somebody. A man with a dog." }
        ] },
        { t: "(Put your thumb on the empty sleeve.)", notes: 3, flag: 'eqx-s6-b-eunchae-thumb', then: [
          { n: "Solar put her thumb flat on the clear plastic and took it away. It left a print. A soft oval, the whorls and all, that showed when the light caught it and went when it didn't." },
          { s: 'eunchae', f: 'surprised', t: "Oh. Well, now there's something on it." },
          { s: 'eunchae', f: 'happy', t: "...No. Leave it. That's good. That's better than a picture. It only shows if you move." }
        ] },
        { t: "You could fill it today.", notes: 2, flag: 'eqx-s6-b-eunchae-today', then: [
          { s: 'eunchae', f: 'serious', t: "No. That's what it wants. Everything filled in. Everything finished and sharp and in its sleeve. I've made thirty-four full books. I'm allowed one page I don't know about." }
        ] }
      ] },
      { cg: null },
      { s: 'eunchae', f: 'neutral', t: "I left the shutter open on things all year to see what stayed. And the answer's horrible. What stays is them." },
      { n: "She tipped her head at the hall without looking at it." },
      { s: 'eunchae', f: 'sad', t: "They'll be sharp in every picture anyone ever takes of this station. And you'll be weather." },
      { s: 'eunchae', f: 'happy', t: "So I'm finished with it. Staying. As a thing to want. I want the smudge. I want the picture ruined because somebody wouldn't keep still." },
      { n: "She lifted the phone, close, at Solar's face." },
      { s: 'eunchae', f: 'neutral', t: "{.Don't blink.}." },
      { n: "The flash. Solar's eyes swam green. Eunchae lowered the phone and looked at Solar, and not at the screen. Her two fingers were already together to spread the picture. She looked at them. She put the hand in her lap." },
      { s: 'eunchae', f: 'neutral', t: "...I said the last day. It's near enough. I can tell from here." },
      { n: "The girl who stood behind Eunchae had always carried her luck in front of her in both arms, like a bowl too full to walk with. She set it down. On a station step, among the cigarette ends, with nobody minding it. Then she stood up with her hands swinging and walked a little way off down the concourse, and did not once look back to see whether it was still there.", sfx: 'set-down' },
      // NEEDS: evolved Persona card art + fighters.js evolution hook for eunchae (name is a proposal; Kat picks)
      { summon: 'eunchae-evolved', name: 'Jeonsangsin', sub: 'The page left empty.' },
      { flag: 'eqx-s6-evolved-eunchae' },
      { s: 'eunchae', f: 'happy', t: "When I'm home I'm going to have a book with one page at the back with nothing in it, and I won't remember leaving it, and I'll be so annoyed. I'll think the shop cheated me." },
      { s: 'eunchae', f: 'neutral', t: "I'll keep it, though. I know me. I'll carry it about. I'll be early everywhere, with an empty page, saving a seat." },
      { n: "She shut the album and put it into Solar's hands, and closed Solar's fingers round it one at a time." },
      { s: 'eunchae', f: 'neutral', t: "Not till home." },
      { n: "Then she set the tripod up once more, low, on the bottom step, and opened the shutter, and did the thing she had never done. She walked into it. Down off the steps and out across the concourse, small and quick, between the ones who were crossing and round the ones who weren't, saying *sorry, sorry* to both kinds, all the way to the kiosk and back, for thirty seconds, without once standing still.", sfx: 'steps-concrete' },
      { n: "The phone made its small sound. She unclipped it and put it in her pocket without looking." },
      { s: 'eunchae', f: 'happy', t: "I know what's on it." },
      { flag: 'eqx-s6-r13-eunchae' }
    ] }
  ]);

  add('eunchae', 'afterMax', [
    { title: 'weather', place: 'Port Island Station · Central Concourse', time: 'Daytime', music: 'tender', flags: ['eqx-s6-r13-eunchae'], scene: [
      { bg: 'eqx-s6-concourse-stilled' },
      { n: "One o'clock, and the clock and the roof nearly agreeing. The little crab was already on the bottom step with the phone clipped in. Eunchae had Solar by the sleeve before she'd reached the stairs." },
      { s: 'eunchae', f: 'happy', t: "Both of us this time. Thirty seconds. You have to keep moving the whole way or it doesn't work. If you stop to be polite you'll come out with a face." },
      { choose: [
        { t: "To the kiosk and back.", notes: 3, then: [
          { n: "They went to the kiosk and back. Eunchae said sorry to nine people. Solar held a door that wasn't there for a man with a pram, out of habit, and Eunchae pulled her on by the cuff." }
        ] },
        { t: "Round the man at the board.", notes: 3, then: [
          { n: "They went round the man in the gray coat, once, wide, the way you go round a lamppost with someone's hand in yours. He went on reading. Eunchae said *excuse us* to him anyway, quietly, and meant it." }
        ] },
        { t: "(Take her hand. Go wherever she goes.)", notes: 3, then: [
          { n: "Solar took her hand and Eunchae went, in no line at all, a loop, a swerve, a dead stop that turned at the last instant into a spin on one heel because stopping wasn't allowed. Solar's arm was nearly pulled out of her coat." }
        ] }
      ] },
      { n: "The phone made its small sound. They stood at the bottom of the steps getting their breath, and Eunchae unclipped it, and this time she looked.", sfx: 'beep' },
      { n: "The pale river of the hall. The pins standing in it: the man, the woman, the boy on the stairs. And across the whole width of the picture two bright smears with no edges, tangled, one a little lower than the other, like a signature." },
      { s: 'eunchae', f: 'happy', t: "That's us.{|} You can tell because you can't tell." },
      { s: 'eunchae', f: 'neutral', t: "I'm not printing it. I thought about it. It's not for the page. The page isn't for one I took." },
      { n: "She held the phone against her chest with both hands, the screen inward, the way she'd held the albums. Behind her the board turned over. All the places went somewhere else." },
      { s: 'eunchae', f: 'neutral', t: "Again tomorrow? I want to see if we ever come out the same twice. I don't think we do. I think that's how you know." }
    ] }
  ]);

  // ───────── Yunjin · rank 13 · 'ask me in spring' (from Fri 4/1; the harbor, daytime) ─────────
  // It's spring, the one she told Solar to ask her in, and it hasn't moved. Her turn to ask. Not about staying:
  // next time, Solar does the finding. "You'll leave a space on your right." Solar says "Up" first. No evolution card.
  // Her right hand is the gray one (Packet B's rank 12: the rope hand, "the fare"); kept light, never measured.
  // Reads: eqx-yunjin-spring, eqx-s6-third-rope (whether the roll of blue tape is still in her pocket).
  // Sets: eqx-s6-b-yunjin-yes | -who | -hand (Solar's answer), eqx-s6-r13-yunjin.
  add('yunjin', 'ranks', [
    { after: '4/1/2011', until: '4/8/2011', ready: true, title: '13: ask me in spring', place: 'Port Island · Harbor', time: 'Daytime', music: 'tender', scene: [
      // NEEDS: bg eqx-s6-harbor-held-noon (the seawall at low tide under the held noon: brown flats shining out to the channel markers, every shadow directly under the thing that casts it, no people); stand-in below.
      { bg: 'eqx-s6-harbor-held-noon' },
      { n: "Low tide at noon. The water didn't care what the sun was doing, Yunjin said; it had never gone by that one. It went out when it went out. She had the table folded in her back pocket, as she'd had it every day for two years, and it was still right to the minute." },
      { n: "The flats lay out brown and shining to the channel markers, and the gulls walked about on them with their shadows tucked directly under their feet." },
      { n: "She was on the wall where she always was. Haechan's old jacket, both arms in it today and zipped to the neck, in a month of noon. Two cans beside her on the concrete. One was open." },
      { s: 'yunjin', f: 'neutral', t: "Sol. Sit. It's spring." },
      { n: "Solar sat down on her left. The can was put into her hand without either of them looking at it.", sfx: 'can' },
      { ifFlag: 'eqx-yunjin-spring', then: [
        { s: 'yunjin', f: 'neutral', t: "Same one, technically. The one I told you to ask me in. It turned up, and then it just stood there. It's been the first soft day for a month." }
      ], else: [
        { s: 'yunjin', f: 'neutral', t: "Same one it's been since the end of February. It turned up, and then it just stood there. It's been the first soft day for a month." }
      ] },
      { s: 'yunjin', f: 'neutral', t: "I've never had a spring I couldn't get to the end of. I don't like it. I like the bit where it stops being spring and you've got a sunburn and you don't know when that happened." },
      { choose: [
        { t: "(Drink the coffee. Make the face.)", notes: 3, then: [
          { n: "She drank it. She made the face. Yunjin watched her do it out of the side of her eye, and her mouth went." },
          { s: 'yunjin', f: 'happy', t: "Every time. Two years. It's never once been better and you've never once been ready." }
        ] },
        { t: "You're zipped up.", notes: 2, then: [
          { s: 'yunjin', f: 'neutral', t: "I'm cold. Don't. I know what it is out. I'm cold from the inside. It goes off by about three." }
        ] },
        { t: "(Lean on her. Shoulder to shoulder.)", notes: 3, then: [
          { n: "Solar leaned. Yunjin leaned back, harder, the way you lean on a door to keep it shut, and they sat like that with the wall under them and the mud in front." }
        ] }
      ] },
      { s: 'yunjin', f: 'neutral', t: "He wants his jacket back, by the way. Haechan. He said so. He said it in the voice where he doesn't. I told him he can have it on the last day and not before." },
      { s: 'yunjin', f: 'neutral', t: "It ran long last night. The dark. It came down like a shop shutter and I was halfway along the river street with my hands full. I said a word. Somebody's getting very pleased with himself." },
      { n: "Her right hand lay on the wall on her far side, where she must have thought it wouldn't be seen. The sleeve had ridden up. The color had gone out of it, as it goes out of a hand held in cold water. Every line was there still, the creases, the scar on one knuckle; and all of it was the gray of ash, to wherever it was gray to this week." },
      { s: 'yunjin', f: 'neutral', t: "Don't measure it. I can feel you measuring. That's Chaewon's job, and she's stopped asking me how far." },
      { s: 'yunjin', f: 'neutral', t: "It's the fare. You saw. It doesn't hurt. That's the part I don't like. I'd rather it hurt." },
      { choose: [
        { t: "(Pull her sleeve down for her.)", notes: 3, then: [
          { n: "Solar pulled the cuff down over the wrist and pressed it flat with her thumb. Yunjin let her. She looked at the cuff when it was done, the way you look at a blanket somebody has put over you." },
          { s: 'yunjin', f: 'happy', t: "Thanks, wifey." }
        ] },
        { t: "How far up is it?", notes: 2, then: [
          { s: 'yunjin', f: 'neutral', t: "Shoulder. Nearly. Don't tell Eunchae, she'll want a before and an after." }
        ] },
        { t: "Come up with me instead. Tonight.", notes: 3, then: [
          { s: 'yunjin', f: 'neutral', t: "I do both. You know I do both. Somebody's got to go down as well as up. They're on the same road, Sol, I've walked it enough." }
        ] }
      ] },
      { ifFlag: 'eqx-s6-third-rope', then: [
        { n: "The pocket of the jacket lay flat against her hip. There had been a roll of blue tape in it since the fourteenth. She kept putting her hand there, and finding the pocket, and leaving the hand." },
        { s: 'yunjin', f: 'neutral', t: "It's in the rope. All of it, down to the cardboard. I don't need to read it any more. I know what it says." }
      ], else: [
        { n: "There was a roll of blue tape in the pocket of the jacket. There had been since the fourteenth. She turned it with her thumb while she talked, round and round, and never took it out." },
        { s: 'yunjin', f: 'neutral', t: "I can read it now. The one in the dream. I'm not telling you. It isn't a name you've got here." }
      ] },
      { s: 'yunjin', f: 'happy', t: "Six marks on the tatami. I used to say that the long way round. The other number, and then *with yours*. I've stopped. Chaewon took yours up off the end and put it down in the middle and made everybody shift, and nobody argued. Kazu said it was about time." },
      { s: 'yunjin', f: 'neutral', t: "I said I'd been telling them since Songdo. I didn't even know what I was telling them. I just kept standing in the wrong place." },
      { n: "A gull landed on the mooring post nearest the wall and looked at the cans. It looked at Yunjin. It left." },
      { s: 'yunjin', f: 'neutral', t: "Okay. I said ask me in spring. You did, or you didn't, and I told you anyway. That was my go." },
      { s: 'yunjin', f: 'serious', t: "My turn. I get one. I've been carrying it since the ice." },
      { s: 'yunjin', f: 'neutral', t: "It's not the staying one. Don't make that face. I'm not asking where you're going. You told the whole dorm in December, I was stood right there. I'm not asking you to do one thing about that. It's yours." },
      { n: "She picked at the ring pull of her can with her thumbnail. It made a small flat note, over and over, like a string that wouldn't tune." },
      { s: 'yunjin', f: 'neutral', t: "I walked into that studio in Songdo. Nobody sent me. I was going past, and there was music coming down a stairwell, and I went up. I stood at the end of the line. There was a wall on my left." },
      { s: 'yunjin', f: 'neutral', t: "And here. On a floor in an atrium in the red, with everybody screaming. I knew the backs of their heads. All four. I went and stood next to them till they worked out why." },
      { s: 'yunjin', f: 'neutral', t: "And you. On this wall, in another April, with a can. I sat down next to you and handed you one. You hadn't asked. You didn't know me." },
      { s: 'yunjin', f: 'sad', t: "I'm always the one who walks in. Every time. I'm good at it. I'd know any of you from behind in a crowd, in the rain, in a coat I'd never seen. I'm not complaining." },
      { s: 'yunjin', f: 'sad', t: "I'm tired, Sol. Not of you. Of being the one who knows first, and stands there, and waits for everybody else's face to change." },
      { n: "She put the can down. She put it down exactly on the ring it had left on the concrete.", sfx: 'set-down' },
      { s: 'yunjin', f: 'serious', t: "So. Next time. You come and get me." },
      { n: "She said it to the flats. Then she turned her head and said it again, to Solar's face, in case the first one hadn't counted." },
      { s: 'yunjin', f: 'serious', t: "Next time, you come and get me. I'll be somewhere. I'll be sat on something with a bad coffee. I won't know I'm waiting. You walk in. You do the finding. Once. That's the question. Will you." },
      { choose: [
        { t: "Yes.", notes: 3, flag: 'eqx-s6-b-yunjin-yes', then: [
          { s: 'yunjin', f: 'surprised', t: "...That's it?{|} Just yes." },
          { n: "Solar drank some of the coffee and made the face." },
          { s: 'yunjin', f: 'happy', t: "Okay. Yes. Good. I'll take a yes. I had a whole second half ready in case you argued." }
        ] },
        { t: "How will I know it's you?", notes: 3, flag: 'eqx-s6-b-yunjin-who', then: [
          { s: 'yunjin', f: 'happy', t: "I'll be rude to you. Straight off. I'll look at you like you're late." },
          { s: 'yunjin', f: 'neutral', t: "And you'll sit down anyway. That's how I'll know it's you." }
        ] },
        { t: "(Reach across. Put your hand over the gray one.)", notes: 3, flag: 'eqx-s6-b-yunjin-hand', then: [
          { n: "Solar reached across her and put her hand over the gray one on the wall. It was cold, like a hand held in a stream. Under her palm a little warmth came up in it, like a coal under ash, and stayed for as long as she held on. Yunjin looked at the two hands for a while, the one on top and the one under, and her fingers opened a little on the concrete to make room." },
          { s: 'yunjin', f: 'neutral', t: "That's not an answer. ...It's an answer. Fine. I know what that is." }
        ] }
      ] },
      { s: 'yunjin', f: 'neutral', t: "You'll know where. I can tell you that much, I've done it. You'll keep leaving a space. On your right. On walls, on buses, on the end of a bench. You won't know you're doing it. People will sit down in it and it'll be wrong, and you'll get up and go and sit somewhere else." },
      { s: 'yunjin', f: 'neutral', t: "Follow that. That's all I ever had to go on. Mine was the left." },
      // NEEDS: CG eqx-s6-spring-wall — two girls sitting close on top of a harbor seawall at low tide under a high white noon, seen from behind: Huh Yunjin on the right in an oversized jacket zipped to the neck, her right hand flat on the concrete on her far side, ash-gray, Solar on her left with a can of coffee; two cans, gulls on brown flats, every shadow directly under the thing that casts it. (The engine drops a CG with no file.)
      { cg: 'eqx-s6-spring-wall' },
      { n: "She looked at where Solar was sitting. The meter of concrete on her left. It had been a wall in Songdo, and air on a stage in the autumn, and for two years on this seawall it had been whoever was holding the other can." },
      { s: 'yunjin', f: 'sad', t: "It's weird, having it full. I keep going to put my arm out and there's a person in the way." },
      { s: 'yunjin', f: 'neutral', t: "When I get in, I'm turning that light off. Myself. And then I'm going to go and sit down somewhere and be found. I've never been found. I'd like to know what it's like." },
      { s: 'yunjin', f: 'happy', t: "Don't be quick about it. Let me get bored. I want to have nearly given up." },
      { cg: null },
      { n: "Out on the flats the water had stopped going. You could see it if you'd watched as long as they had. The thin bright edge standing still at the channel marker, for a breath, making up its mind." },
      { n: "Yunjin breathed in to say it." },
      { s: 'solar', f: 'serious', t: "{!Up!}." },
      { n: "Yunjin shut her mouth. She looked at Solar. Then she laughed, the gravel one, out at the gulls, so hard she had to hold on to the wall." },
      { s: 'yunjin', f: 'laughing', t: "...You got there first. You've never got there first. Two years." },
      { s: 'yunjin', f: 'neutral', t: "Okay. Like that. Exactly like that." },
      { n: "She got up when Solar did. Second. She stood on the wall a moment with the gray hand shading her eyes against a sun that hadn't moved in a month, looking down the harbor road toward the river street and the gate at the end of it; and then she put the hand in the pocket of the jacket, and they walked back along the top of the wall, Solar in front, and the water came in behind them." },
      { flag: 'eqx-s6-r13-yunjin' }
    ] }
  ]);

  add('yunjin', 'afterMax', [
    { title: 'on your right', place: 'Port Island · Harbor', time: 'Daytime', music: 'tender', flags: ['eqx-s6-r13-yunjin'], scene: [
      { bg: 'eqx-s6-harbor-held-noon' },
      { n: "The wall was empty. That had not happened in two years. Low tide, noon, the flats shining, the gulls walking about on their own shadows, and nobody in a jacket with two cans." },
      { n: "Solar went to the machine by the ferry terminal and bought two. They came out too hot to hold, as they always did. She carried them back in her sleeves and got up on the wall." },
      { choose: [
        { t: "(Sit where you always sit.)", notes: 2, then: [
          { n: "She sat where she always sat. Then she looked at the concrete beside her, and saw what she had done, and laughed, once, through her nose. A meter of wall on her right, with nothing on it. She put the second can down in the middle of it." }
        ] },
        { t: "(Leave room. On your right.)", notes: 3, then: [
          { n: "She sat down, and left a meter of wall on her right, and put the second can down in the middle of it. It felt like setting a place at a table." }
        ] },
        { t: "(Open hers. Leave yours.)", notes: 3, then: [
          { n: "She sat down, and left a meter of wall on her right, and opened the second can and stood it there, steaming, and kept her own shut in her lap. Whoever came could see at once which one was waiting." }
        ] }
      ] },
      { n: "A man with a dog came along the walkway. He looked at the space, and at the can in it. He looked at Solar. He did not sit down. The dog would have." },
      { n: "Nine minutes. She didn't look at the road. She looked at the water, which was a long way out and thinking about it." },
      { s: 'yunjin', f: 'neutral', t: "You're in my seat." },
      { n: "She was standing on the walkway with her hands in the pockets of the jacket, the gray one and the other one, looking up. She had come the long way, from the river street. There was mud on her shoes to the laces." },
      { s: 'solar', f: 'happy', t: "You're late." },
      { s: 'yunjin', f: 'happy', t: "...Oh, I see. I see what this is. I'm being practiced on." },
      { n: "She climbed up. She stood over the space for a moment with the can at her feet, and Solar watched her look at it. A meter of concrete, on somebody's right, kept. Then she sat down in it, and picked up the can, and didn't drink it yet." },
      { s: 'yunjin', f: 'neutral', t: "{.So that's what it's like.}." },
      { s: 'yunjin', f: 'sad', t: "...It's good. It's really good, Sol. Do it again in a bit. Do it somewhere I've never been." }
    ] }
  ]);

  // ══ PART: the other five (Elizabeth 11, Haechan 18, Jungwon 16, Jihoon 16, Minji 16) ═══════════════════════════════
  // Every rank here: no points (ready: true), closes Fri 4/8 (until), ends on its own { flag: 'eqx-s6-r<n>-<id>' }.
  // Choice flags (eqx-s6-b-*) are cosmetic; nothing reads them.

  // ── Elizabeth · 11: the day ────────────────────────────────────────────────────────────────────────────────────────
  // From Mon 4/4, the dorm gate by day. Not a romance; one scene. She decides: the courtyard door, not the Room; "keep",
  // not "hold" (Theodore's word on 4/1). She says nothing about what the door will do. Reads eqx-eliz-gift-scarf /
  // -globe / -box (rank 8) and eqx-eliz-held-book (rank 10). Sets eqx-s6-b-eliz-book | -wedge | -dormdoor (cosmetic).
  // Her link is hidden with forced: [1..10]; rank 11 isn't in that list, so it needs forcing or a way to reach her gate.
  // [INVENTED] the rubber doorstop (¥180, the hardware shop on the strip); eleven minutes on a bench by the shrine steps;
  // the button in her coat pocket; *Keep.* still on her wrist from rank 10.
  add('elizabeth', 'ranks', [
    { after: '4/4/2011', until: '4/8/2011', ready: true, title: '11: the day', place: 'Iwatodai Dorm · Front', time: 'Daytime', music: 'tender', scene: [
      { bg: 'iwotodaidorm-outside' },
      { n: "The card was under her door when she came up from the kitchen. Red paper, folded once. The copperplate was quick, and there was less of it than there had ever been.", sfx: 'page' },
      { n: "*I am at your gate. It is the day. — E.*" },
      { n: "And under it, smaller, as if she'd meant to leave it there and couldn't: *The one I mentioned under the plum trees. I said I would decide it on the day. I have looked at this one very carefully and it is the day.*" },
      { n: "It was noon outside. It had been noon outside for a month, near enough, and the street had the flat overlit look of a photograph of a street; the gatepost's shadow lay in a small dark puddle round its own foot, and the dog across the road was asleep in the only shade it could find, which was under itself." },
      { n: "Elizabeth was at the gate. Very straight, in the black dress and the little cap with the red band, where she'd stood in every season. But the book was under her arm. One arm. Tucked there the way a schoolgirl carries one, and her other hand hung at her side with nothing to do, and every few seconds it came up an inch toward the book and she sent it back down." },
      { n: "It was the one he'd put into her hands on Friday." },
      { s: 'elizabeth', f: 'happy', t: "There you are. I've been watching your street again. The man with the ladder came past. No bicycle this time. He had it under his arm, like this. I felt we understood each other." },
      { s: 'elizabeth', f: 'neutral', t: "I'm carrying it this way on purpose, before you ask. I've held one against my chest in both arms for a very long time, and it turns out you can't do anything else while you're doing that. You can't knock. You can't carry a cup. You can't put a hand in your pocket and find out what's in it. I've done all three this morning. There was a button in the pocket. I don't know whose." },
      { choose: [
        { t: "It's his.", notes: 2, then: [
          { s: 'elizabeth', f: 'neutral', t: "It's the one he gave me. I can't tell you whose that makes it. I've been turning it over since Friday. He put it in my hands and said it was my turn, and a thing can't be your turn and still be somebody else's. I've checked that sentence from both ends." }
        ] },
        { t: "(Stand on her free side.)", notes: 3, then: [
          { n: "She came through the gate and stood on that side of her, the side with the empty hand. Elizabeth looked down at the space between her fingers and Solar's sleeve with the grave attention she gave to buses.", sfx: 'creak' },
          { s: 'elizabeth', f: 'happy', t: "Oh. Yes. That's what it's for. You leave one side open and somebody can come and stand in it. Nobody told me that about arms." }
        ] },
        { t: "What did you decide?", notes: 2, then: [
          { s: 'elizabeth', f: 'neutral', t: "In a moment. I've arranged it in order. If I begin at the end I'll have nothing to walk you toward, and I've been looking forward to the walk." }
        ] }
      ] },
      { ifFlag: 'eqx-eliz-gift-scarf', then: [
        { n: "She had the scarf on. In April, at noon, wound twice and tucked into her collar; the one Solar had picked out in December for somebody who stood by a door all night." }
      ] },
      { ifFlag: 'eqx-eliz-gift-globe', then: [
        { n: "The other pocket of her coat had a round weight in it that pulled the hem down on one side. The snow globe. She kept touching it through the cloth, lightly, the way you'd check on something asleep." }
      ] },
      { ifFlag: 'eqx-eliz-gift-box', then: [
        { n: "From the other pocket of her coat, when she moved, a few notes came loose and stopped. The music box. Wound a little, and not let run." }
      ] },
      { s: 'elizabeth', f: 'neutral', t: "I haven't slept since Friday. I'm told one does it lying down. I've been putting it off. I had tea instead, from a machine, in a paper cup, made by nobody. It was dreadful. I had three." },
      { s: 'elizabeth', f: 'neutral', t: "And I said a great deal in the courtyard on Sunday. I'm not going to say any of it again. Once is the right number of times for that." },
      { n: "She looked up the step at the dorm's front door, with its three locks." },
      { s: 'elizabeth', f: 'neutral', t: "I shut the Room on Friday. You were there. I'd like to tell you what it was, because I was the one doing it and I still only saw part." },
      { s: 'elizabeth', f: 'neutral', t: "It closed. That's all. I drew it to and it went the whole way, with the small sound at the end, and it stayed. I stood there waiting for it to come back at me. It didn't." },
      { s: 'elizabeth', f: 'sad', t: "I asked you for that a year ago. A door that closes properly. We went all over town for it. You showed me one that opened for anybody and one with three locks and a sign, and we never found it. And on Friday it was the one I'd stood beside all my life. It only wanted somebody on the inside who didn't mind." },
      { n: "Her free hand came up toward the book. She watched it come, and put it in her coat pocket instead, with the button." },
      { s: 'elizabeth', f: 'neutral', t: "He's sitting down. I'd like that noted somewhere. He never once sat while I was in the room. I think he'd wanted to for years." },
      { s: 'elizabeth', f: 'neutral', t: "So that is one door, and it's shut, and it was done properly, and I'm not going back to stand at it. I'm not being brave. There's nothing there to keep. A shut door keeps itself. He'd have said that's the entire point of them." },
      { s: 'elizabeth', f: 'serious', t: "The other one is in your school's courtyard and it will do neither. It won't open and it won't close. I've tried both. I've tried asking nicely." },
      { s: 'elizabeth', f: 'serious', t: "I held the last one. Both hands, and a little too long. You know what got its fingers in." },
      { s: 'elizabeth', f: 'neutral', t: "He didn't say *hold*. On Friday. I've been over it and over it. He said *keep*. He was careful with verbs. He'd only ever had the words for things and never the things, so he minded which word." },
      { s: 'elizabeth', f: 'neutral', t: "You hold a door with your hands. You keep one the way you keep a shop, or a dog, or your word. You stand somewhere near it and you know who's come and who's gone, and your hands are your own." },
      { n: "She took the hand out of her pocket and showed it to Solar, empty, front and back, like a conjurer." },
      { s: 'elizabeth', f: 'happy', t: "So. I'm going to keep it. That's the decision, and this is the day I've made it. It took eleven minutes, on a bench by the shrine steps, and at the end of them I'd chosen, and I was so pleased I told a pigeon." },
      { s: 'elizabeth', f: 'neutral', t: "Not the Room. I want to be exact. I'm not going back behind anything. Whatever that door turns out to be, I'll be on the side of it that has weather." },
      { choose: [
        { t: "What if it never opens?", notes: 2, then: [
          { s: 'elizabeth', f: 'neutral', t: "Then I'll have kept a door that never opened. People keep lighthouses on coasts where nothing has ever been wrecked. I asked. It's considered a success." },
          { s: 'elizabeth', f: 'neutral', t: "I don't know what it does. I'd like to say that plainly, because I always used to know, and I notice you all still look at me as if I do. I haven't read ahead. I've only decided where I'll be standing." }
        ] },
        { t: "(Take the book. Let her have both hands.)", notes: 3, flag: 'eqx-s6-b-eliz-book', then: [
          { n: "She held her hands out. Elizabeth looked at them, and at the book, and slid it out from under her arm and gave it over, quite easily, the way you'd hand somebody your umbrella while you did up a button. It was warm along the edge where her arm had been." },
          { ifFlag: 'eqx-eliz-held-book', then: [
            { n: "The second one she'd been handed. The first had been in February, under the plums, and Elizabeth had held that one out at the full length of both arms." }
          ] },
          { s: 'elizabeth', f: 'surprised', t: "...Oh.{|} Both of them. Look." },
          { n: "She turned her hands over in the noon, backs and palms. She closed them and opened them. Then she took the book back and put it under her other arm, the left this time, to see." },
          { s: 'elizabeth', f: 'neutral', t: "Thank you. I wanted to know it could be put down. It can. I don't know what the door does, and I haven't read ahead, and I'm keeping it anyway." }
        ] },
        { t: "You decided it on the day.", notes: 3, then: [
          { s: 'elizabeth', f: 'happy', t: "I did. The way you do. I said I'd like to see what I chose, and I sat and watched myself, and there I was, choosing. It's a very odd thing to watch. I recommend it." },
          { s: 'elizabeth', f: 'neutral', t: "I don't know what the door does. I haven't read ahead. I always used to. I've only decided where I'll be standing, and it turns out that's the whole of a decision. Nobody mentioned how small they are." }
        ] }
      ] },
      { n: "She pushed back her cuff. There was one line of red on the inside of her wrist, gone brown, most of it rubbed away by five weeks of sleeves. The last word had been inked over. More than once." },
      { n: "{!*Keep.*!}" },
      { s: 'elizabeth', f: 'neutral', t: "I wrote that in February about something else entirely. I've let it stay. I think a word's allowed to change what it's about." },
      { n: "Then she took something else out of the pocket and held it flat on her palm. A wedge of gray rubber with the price still on it. A hundred and eighty yen." },
      { s: 'elizabeth', f: 'neutral', t: "From the hardware shop on the strip. The man said it's for a door you would like to stay exactly as it is. I bought it so that I'd know what I was turning down." },
      { s: 'elizabeth', f: 'neutral', t: "I can't take it up there with me. I'd use it. One bad night and I'd use it. Will you have it?" },
      { choose: [
        { t: "(Take it.)", notes: 3, flag: 'eqx-s6-b-eliz-wedge', then: [
          { n: "She took it. It was light and slightly tacky and smelled of tires. She put it in her own coat pocket, where it sat against her hip like a thing that had always been there." },
          { s: 'elizabeth', f: 'happy', t: "Good. Put it under something that deserves it. A window, in summer. Not a door." }
        ] },
        { t: "Put it under the dorm's. That door's been nervous all year.", notes: 3, flag: 'eqx-s6-b-eliz-dormdoor', then: [
          { s: 'elizabeth', f: 'happy', t: "Three locks. Yes. Oh, yes. Let it have one afternoon of standing open and seeing that nothing comes." },
          { n: "She went up the step with it herself. She opened the front door as far as it went and bent, stiffly, from the waist, book and all, and kicked the wedge in under it with the side of her shoe as if she'd seen it done once from a bus. The hall behind it filled with noon to the foot of the stairs. Somewhere inside somebody said *who left the* and then didn't finish.", sfx: 'door-open' }
        ] },
        { t: "Keep it. In case you change your mind.", notes: 1, then: [
          { s: 'elizabeth', f: 'serious', t: "No. That's exactly the case I bought it against." },
          { n: "She set it on top of the gatepost instead, squarely, price up, and left it there for whoever needed a door to stay." }
        ] }
      ] },
      { s: 'elizabeth', f: 'neutral', t: "I can't tell you what Saturday is. I'd be guessing, and I have never once guessed in front of a guest." },
      { s: 'elizabeth', f: 'neutral', t: "I can tell you where I'll be. If you come down by the courtyard, I'll be at the door. If you come down some other way, I'll have kept it for nothing, and I'll be delighted to hear about it." },
      { n: "She shifted the book higher under her arm. Then she lifted the other hand, no glove on it, fingers together, in her small formal wave; the girl at a station seeing somebody off. She was standing a meter away." },
      { s: 'elizabeth', f: 'happy', t: "That's for later. I'm doing it now so that it's good." },
      { n: "She went down the hill toward the school with the book under one arm and the other arm swinging, a little too much, like someone who'd read about walking. At the corner a woman with a dog was coming the other way. The dog sat down. Elizabeth waved at it.", sfx: 'steps-concrete' },
      { n: "Solar stood at the gate in the noon. Low in her chest the red card that had gone all the way round in February turned over, once, quietly, the way a card does when someone picks it up to see what's on the back." },
      { flag: 'eqx-s6-r11-elizabeth' }
    ] }
  ]);

  // ── Haechan · 18: no moon ──────────────────────────────────────────────────────────────────────────────────────────
  // From Sun 4/3 (the new moon), the laundry room in the Moon's Hour. Shared opener: the dark with nothing in it; his last
  // forecast (two lives and no moon; twice a year, one night); he asks nothing. Then ifRoute: romance (the bulb off, the
  // dryer, his room; cut away; she wakes to noon) or friend (a can each, the bulb off, the same night). He never says the
  // word of himself in earnest and never names anything. Reads ifTaken 'haechan'. Sets eqx-s6-b-hc-dark | -ring | -cans.
  // [INVENTED] April's calendar cat (gray, in a sink) with the printed new-moon dot on the 3rd; the dryer has eleven
  // minutes left; "Don't look at me. I've been up all night."
  add('haechan', 'ranks', [
    { after: '4/3/2011', until: '4/8/2011', ready: true, title: '18: no moon', place: 'Iwatodai Dorm · Laundry Room', time: 'Night', music: 'night', scene: [
      { bg: 'iwatodaidorm-laundryroom-night' },
      { n: "The calendar on the back of the laundry room door had gone over to April. A gray cat in a bathroom sink. In Sunday's box, the third, the printers had put a small solid black circle, the way they did once a month, and nobody had drawn anything round it." },
      { n: "The dark had come down early. It came the way it came now, all at once, a hand over a lens, and the noon in the laundry room window went out. Only this week there was nothing in it. No rim. No disc with the light leaking round its edge. Black, and in the black where it should have been, more black, so that if you didn't know where to look you'd have said the sky was empty." },
      { n: "He was on the warm dryer with his heels against its door and two cans beside him on the lid, turning the gold ring round his finger with his thumb. He didn't look round when she came in. He was looking at the window, at the exact place, with the expression of a man watching his own car in a car park." },
      { s: 'haechan', f: 'neutral', t: "Before you say anything. It's up. I checked. It's standing right next to the sun, level, the closest it gets all month, and you can't see either of them. One because it's too bright to look at and one because it's got its back to us." },
      { s: 'haechan', f: 'smirk', t: "Hardest shift there is and nothing to show for it. Apparently I have one job, and tonight's the night nobody can tell if I'm doing it." },
      { n: "He slid a can along the lid toward her. It was still hot. She got up on the cold dryer, where she'd sat since last April, and the metal was cold through her skirt, and the warm one ticked beside her under him." },
      { s: 'haechan', f: 'neutral', t: "Longest one yet, by the way. I timed last night's. I'm not telling you the number. It's obscene. I'm very proud." },
      { s: 'haechan', f: 'neutral', t: "Yang's at the guesthouse, standing in a doorway. I'd put money on it. He's been in doorways for a month and he thinks it's manners. I'm not going to tell him. He can find out the way I did, which is badly, in the middle of the night, with nobody around to be smug at." },
      { n: "The dryer turned. Something with a zip went round in it and clicked on every pass. He let it click four or five times.", sfx: 'click' },
      { s: 'haechan', f: 'neutral', t: "Forecast. Since I've got you. I know I said the last one was the last one. That was before the weather changed." },
      { s: 'haechan', f: 'neutral', t: "After Saturday. If Saturday goes the way I think. I've been working out what I am on the other side of it, and it's short. Two lives. No moon." },
      { n: "He said it the way he read out the back of a receipt. Flat, and a little pleased with the handwriting." },
      { s: 'haechan', f: 'neutral', t: "That's the whole thing. Dalnim goes back up and stays there. Somebody has to, and it turns out it doesn't have to be a person. I go back to being a guy in Syracuse and a guy in Incheon, and neither of them's got a job. No shifts. No covering for anybody. Ordinary. Hands in pockets." },
      { s: 'haechan', f: 'neutral', t: "I've been two people for a year and something else for about three weeks. Of the three, the something else is the only one I can hand back without a receipt." },
      { s: 'haechan', f: 'neutral', t: "And twice a year, one night. That's in the small print. Don't ask me how I know. I know it the way you know a song's in four." },
      { s: 'haechan', f: 'smirk', t: "Two nights a year I get the job back. It's the best contract I've ever heard of. I'd have signed it last April, on a dryer, with a borrowed pen." },
      { ifTaken: 'haechan', then: [
        { s: 'haechan', f: 'neutral', t: "And whoever else you're seeing this spring, the forecast doesn't cover them. I'm a local station. I do one town." }
      ] },
      { s: 'haechan', f: 'neutral', t: "That's not asking. You know the rule. It's just what the sky's doing on my side, so you're not guessing. Bring a coat." },
      { ifRoute: 'romance', then: [
        { n: "She put her can down. She reached past his shoulder, close enough that he stopped turning the ring, and found the cord of the bulb, and pulled it.", sfx: 'can' },
        { n: "The room went. All of it; the machines, the cat, his face. There was the dryer's one orange light at the height of her knee, and the hum, and the window, which was the same black as the wall now, so that the room had no edges and neither did they." },
        { s: 'haechan', f: 'slight-surprise', t: "...Okay. That's one way to read a forecast." },
        { choose: [
          { t: "Nobody can see either of them. You said.", notes: 3, then: [
            { s: 'haechan', f: 'smirk', t: "I did say that. I say a lot of things. That one I'd stand behind." },
            { n: "She found him by the sound of it. His mouth was still shaped round the last word when she got there." }
          ] },
          { t: "(Find him in the dark. Hands first.)", notes: 3, flag: 'eqx-s6-b-hc-dark', then: [
            { n: "She found his knee first. Then the hem of his shirt, and his ribs under it going out and in, and the collar, and the side of his neck where the pulse was quicker than his voice had been. His jaw. The corner of his mouth, which moved under her thumb. He held still for all of it, like a man being read." }
          ] },
          { t: "Stop doing the weather.", notes: 2, then: [
            { s: 'haechan', f: 'neutral', t: "Can't. It's the only way I know how to say it without it weighing anything." },
            { n: "She put her hand flat on his chest, in the dark, where she judged his chest would be, and it was. It weighed something. He let it." }
          ] }
        ] },
        { n: "His mouth found hers on the second try, and he laughed into it, once, at the miss, and then didn't laugh. His hands came off the lid. One went into her hair and the other went under the back of her sweater, and the ring was cold; a small exact circle of cold at the base of her spine that moved when his hand moved, up, slowly, one knuckle of her back at a time, and she heard herself breathe in through her teeth." },
        { n: "He turned them. She couldn't have said how; the room had no directions; but the warm metal was against the backs of her thighs and then under her, and he was standing, and she was the one on the dryer with her knees either side of his hips and the drum going round beneath her, a low even shudder that came up through her whole body and into his mouth where it was on her throat." },
        { s: 'haechan', f: 'neutral', t: "It's got eleven minutes left on it. I checked before you came in. I want that on the record as a coincidence." },
        { s: 'solar', f: 'happy', t: "It isn't." },
        { s: 'haechan', f: 'smirk', t: "No." },
        { n: "Her sweater went somewhere. His shirt she did herself, by feel, and got a button wrong and he let her get it wrong, breathing against her ear, his hands spread on her bare back as if he were keeping her from going anywhere, which she wasn't. He said her name against her collarbone. The short one. When the cycle shuddered to its end and stopped, the quiet was so complete that she could hear the ring tick on the lid where his hand had come down to hold himself up." },
        { s: 'haechan', f: 'blushing', t: "...{.Upstairs.}. I'm not doing this in front of a cat in a sink." },
        { place: 'Iwatodai Dorm · Haechan’s Room', time: 'Late Night', bg: 'haechan-bedroom', music: 'tender', soft: true },
        { n: "His room was as dark as the stairs had been. He didn't put the lamp on. The chair went under the handle by feel, and after that there was nothing left to do by sight, so they did it all by hand: the last of her clothes, the last of his, the edge of the bed at the backs of her knees, his mouth on her shoulder, her ribs, the inside of her elbow, slow, as if he'd decided the dark was long enough tonight to take his time in. It was. It was the longest one yet. She got a fist in his hair and pulled him back up and he came, laughing, and then neither of them was laughing, and the window stayed black, and nobody anywhere could have said where either of them was." },
        { n: "She woke when the dark lifted. It went the way it came, at once, and it was noon in the window, white and straight down, and he was on his back beside her with his forearm over his eyes and the ring on that hand catching all of it." },
        { s: 'haechan', f: 'neutral', t: "Don't look at me. I've been up all night." },
        { choose: [
          { t: "Two lives and no moon.", notes: 3, then: [
            { s: 'haechan', f: 'neutral', t: "...Yeah." },
            { n: "He took the arm off his eyes. He looked at the ceiling, and then at her, sideways, with the noon on half his face." },
            { s: 'haechan', f: 'neutral', t: "You'll be bored. I'm warning you now. I'm just going to be some guy who's really into you in two cities." },
            { s: 'haechan', f: 'smirk', t: "Twice a year I'll be insufferable. Mark the calendar." }
          ] },
          { t: "(Take the ring off his finger. Look at it. Put it back.)", notes: 3, flag: 'eqx-s6-b-hc-ring', then: [
            { n: "It came off easily. It was warm now, and plain, and there was nothing written inside it; she tilted it to the window to be sure. He watched her from under his arm. She put it back on him, over the knuckle, and turned it once with her thumb the way he did." },
            { s: 'haechan', f: 'neutral', t: "It's not coming with me, if that's what you're checking. Nothing is. That's the point. I'm traveling light for once." },
            { s: 'haechan', f: 'blushing', t: "...You can do that again, though. The putting it on. I didn't hate that." }
          ] },
          { t: "(Pull the blanket over both your heads.)", notes: 3, then: [
            { n: "She pulled it up over the two of them, all the way, and the noon went gray and then went out, and it was dark again, a small warm one, the size of a bed." },
            { s: 'haechan', f: 'smirk', t: "...You can just ask, you know. I do requests." }
          ] }
        ] },
        { n: "He went back to sleep with his face in her neck. The noon stood in the window. She lay under it with his arm across her, heavy, and counted nothing; and downstairs on the cold dryer two cans stood where they'd been left, one open and one not." }
      ], else: [
        { n: "She drank her coffee. He drank his. The dark stood in the window and neither of them said anything for the length of a spin cycle, which was how they'd always measured it." },
        { s: 'solar', f: 'neutral', t: "{.Ordinary.}." },
        { s: 'haechan', f: 'neutral', t: "Ordinary. I've heard good things." },
        { s: 'haechan', f: 'neutral', t: "I've never been it. Not once. In Syracuse I'm the guy with the voice. In Incheon I'm a lot of things, none of them restful. Here I had a dryer, and then I had a job. I'm about to find out what I'm like with nothing on." },
        { choose: [
          { t: "You'll be unbearable.", notes: 3, then: [
            { s: 'haechan', f: 'smirk', t: "I'm unbearable now. I'm going to be unbearable and available. Think about that." }
          ] },
          { t: "(Tap your can against his.)", notes: 3, flag: 'eqx-s6-b-hc-cans', then: [
            { n: "She reached across the gap between the machines and knocked her can against his. It made a small flat sound, two half-empty things.", sfx: 'can' },
            { s: 'haechan', f: 'neutral', t: "What's that for." },
            { s: 'solar', f: 'happy', t: "The shift." },
            { s: 'haechan', f: 'slight-surprise', t: "...Nobody's ever tipped me before." }
          ] },
          { t: "Twice a year. What do you do with one night?", notes: 3, then: [
            { s: 'haechan', f: 'neutral', t: "Same as tonight. Sit somewhere warm. Be smug. Have somebody next to me who knows what I'm being smug about." },
            { s: 'haechan', f: 'neutral', t: "That's the whole list. I wrote it down. It's on the back of a receipt, obviously." }
          ] }
        ] },
        { n: "He reached up, without getting down, and pulled the cord of the bulb. The laundry room went the same black as the window. There was the dryer's one orange light at the height of her knee, and the hum, and no edges to anything." },
        { s: 'haechan', f: 'neutral', t: "There. Now you can't see me either. Fair's fair." },
        { n: "They sat in it. After a while he said it was a waste of a warm one, and she heard him shift, and then the cold dryer dipped beside her and his shoulder was against hers, the whole length of it, and stayed. She could tell where his hand was by the cold coming off the ring." },
        { s: 'haechan', f: 'neutral', t: "When it comes back on, don't look at me. I've been up all night." },
        { n: "It came back on hours later, all at once, noon, and she looked. He was asleep sitting up, with his head tipped back against the wall and his mouth a little open and the ring hand loose in his lap; and two cans stood on the warm dryer where nobody was sitting, side by side, both empty." }
      ] },
      { flag: 'eqx-s6-r18-haechan' }
    ] }
  ]);

  // ── Jungwon · 16: the list ─────────────────────────────────────────────────────────────────────────────────────────
  // From Tue 4/5, the guesthouse (his home now that school is over), Room 4, by day. He is in the doorway of his own room
  // from his first line to his last and never crosses it; nobody says so. He knows nothing: he is a boy who has broken a
  // promise about a notebook. The gray book (rank 15) has a list in it now, under her name: small things to do after.
  // Shared opener with one choice, then ifRoute: romance (a kiss in the doorway, cut away early) or friend (tea, a word
  // for what they are). The triangle stays open. Reads ifRomance 'jihoon'. Sets eqx-s6-b-jw-took | -aob | -hall.
  // [INVENTED] forty-one items, two struck through, one reinstated; he lasted eleven days; the rug stops at the edge of
  // the square of noon on his floor; item four is about Haechan and is never read out.
  // NEEDS: bg eqx-s6-guesthouse-room4-noon (Room 4 seen from inside toward its open door and the hall, a square of white
  // noon on the floor). Stand-in: kirijo-guesthouse-day.
  add('jungwon', 'ranks', [
    { after: '4/5/2011', until: '4/8/2011', ready: true, title: '16: the list', place: 'Kirijo Guesthouse · Room 4', time: 'Daytime', music: 'tender', scene: [
      { bg: 'eqx-s6-guesthouse-room4-noon' },
      { n: "There were bags in the upstairs hall of the guesthouse. One outside each door, zipped, with a tag. His was a navy holdall with the tag filled in in two languages, and it was holding the door of Room 4 open, flat back against the wall." },
      { n: "He was in the doorway. One shoulder on the frame, in a shirt with the sleeves turned back twice, the gray book in his hand with a finger in it to keep the place." },
      { s: 'jungwon', f: 'neutral', t: "Good afternoon. Go in. Sit anywhere. I've made tea; it's on the desk. I'd have brought it down, but I didn't want to miss you on the stairs." },
      { n: "She went past him into the room. Everything in it was squared. The bed, with hospital corners. Two cups on the desk with their handles pointing the same way. The black diary on the shelf, spine out, between two books it had nothing to do with. The noon came through the window and lay on the floor in a white square that hadn't moved since March, and he had put nothing in it; the rug stopped exactly at its edge." },
      { n: "She sat down on the end of the bed. He stayed where he was.", sfx: 'soft' },
      { s: 'jungwon', f: 'flustered', t: "I have a confession. It's procedural. In March, in the council room, I said the gray book wouldn't have a list in it. I said that if I started one you were allowed to take it off me. I'd like the record to show that I lasted eleven days." },
      { n: "He held the book up by its spine, shut." },
      { s: 'jungwon', f: 'neutral', t: "It's a list. Your name's still at the top. I didn't move it. I wrote under it." },
      { choose: [
        { t: "(Hold out your hand. He said you could take it.)", notes: 3, flag: 'eqx-s6-b-jw-took', then: [
          { n: "She held out her hand. He leaned in from the frame as far as his arm went, and she leaned out from the end of the bed as far as hers did, and the book crossed the gap. It was thicker than it had been in March. She put it on her knee and left it shut." },
          { s: 'jungwon', f: 'surprised', t: "...You're not opening it." },
          { s: 'solar', f: 'happy', t: "You said take. You didn't say read." },
          { s: 'jungwon', f: 'happy', t: "That's the most generous reading of a motion I've ever heard." }
        ] },
        { t: "Read me one.", notes: 3, then: [
          { s: 'jungwon', f: 'neutral', t: "One. Chosen by the chair." },
          { n: "He opened it against the door frame and ran his thumb down the page, and stopped, and went back up two, and stopped again.", sfx: 'page' },
          { s: 'jungwon', f: 'flustered', t: "Item six. *Be late to something. Once. On purpose.* I've left the something blank. I thought I'd know it when I was late to it." }
        ] },
        { t: "How long is it?", notes: 2, then: [
          { s: 'jungwon', f: 'neutral', t: "Forty-one items. Two are struck through. One is struck through and reinstated, with an apology." }
        ] }
      ] },
      { s: 'jungwon', f: 'neutral', t: "It isn't the one from the roof. That one's in my coat, and it stays there. That was things to say. This is things to do. After. Whatever after turns out to be; nobody's told us. I noticed I was planning as though there'd be one, and I thought I'd better write it down before I noticed anything else." },
      { s: 'jungwon', f: 'neutral', t: "They're small. I'd like that understood. *Buy a second umbrella.* *Tell my mother about the diary.* *Learn what my brothers actually like to eat instead of what they'll finish.* Some are for Seoul and some are for Incheon and I haven't marked which. I thought I'd find out when I got to them." },
      { s: 'jungwon', f: 'neutral', t: "Item four concerns Donghyuck. I'm not reading that one out." },
      { ifRomance: 'jihoon', then: [
        { s: 'jungwon', f: 'neutral', t: "And nine is Jihoon's. It says *let him drive.* It cost me a great deal to write." }
      ] },
      { n: "A door went downstairs. He turned his head toward it, down the hall, and waited until whoever it was had come through and it had shut behind them. Then he looked back at her.", sfx: 'door-close' },
      { s: 'jungwon', f: 'neutral', t: "Sorry. Where was I." },
      { s: 'jungwon', f: 'neutral', t: "None of them are about you. I checked that twice. Not one item has you in it, because then it would be asking, with numbering. You're only at the top. It's a heading. Everything under a heading is under it. That's all a heading does." },
      { s: 'jungwon', f: 'neutral', t: "Item one is *sleep through a night.* I haven't managed it since March. I wake up at three and I'm on my feet before I know why. It's very inefficient." },
      { ifRoute: 'romance', then: [
        { n: "She got up. She crossed the room round the square of noon, not through it, the way he must have every day, and stopped in front of him. He hadn't moved, and neither had the frame. There was a hand's width of April between them." },
        { s: 'solar', f: 'happy', t: "This is near." },
        { s: 'jungwon', f: 'neutral', t: "This is near. I'd have told you if you'd asked." },
        { choose: [
          { t: "(Close it.)", notes: 3, then: [
            { n: "She closed it. Her hand on the front of his shirt, flat, on the second button. He looked down at it, and then at her, and his face went the third way." },
            { s: 'jungwon', f: 'flustered', t: "...Minuted." }
          ] },
          { t: "Any other business?", notes: 3, flag: 'eqx-s6-b-jw-aob', then: [
            { s: 'jungwon', f: 'surprised', t: "...One item." },
            { n: "He said it very quietly, and didn't say what it was." }
          ] },
          { t: "(Wait. Let him.)", notes: 3, then: [
            { n: "She waited. It took him a long time. His hand came up between them and stopped beside her jaw, not touching, and he looked at her the way he looked round a table for a seconder; and she nodded, once, and it carried." }
          ] }
        ] },
        { n: "He kissed her in the doorway. One hand at her jaw and the other on the frame above her shoulder, holding it, so that she was inside the room and he was not quite, and the kiss was in the door. It was careful for about a second. Then the hand at her jaw went back into her hair and she had both fists in his shirt, and his glasses knocked against her cheekbone, and he said *sorry* into her mouth and didn't stop to fix them." },
        { ifFlag: 'eqx-s6-b-jw-took', then: [
          { n: "The gray book was on the end of the bed behind her, where she'd left it, shut." }
        ], else: [
          { n: "The gray book was against her back. He'd forgotten he was holding it. She could feel the spine of it between her shoulder blades, pressing, every time he breathed in." }
        ] },
        { s: 'jungwon', f: 'flustered', t: "...{.I should shut the door.}." },
        { n: "He didn't. He didn't come out of it, either. He stood in it with his forehead against hers and his palm flat on the wood beside her head, and down the hall the stairwell door opened, and somebody started along the corridor and stopped, and after a moment went back down the stairs very quietly.", sfx: 'door-open' },
        { s: 'solar', f: 'happy', t: "Is that on the list?" },
        { s: 'jungwon', f: 'happy', t: "It is now.{|} Forty-two. *Leave it open.*" },
        { n: "She pulled him by the shirt and he came as far as the frame and no further, laughing, and kissed her again there, slower, with the white noon behind her and the hall behind him, his thumb moving at the hinge of her jaw as if he were learning where it was. That was where they still were an hour later, more or less; on the floor of the doorway with their backs against either side of it and their legs across each other and the tea gone cold on the desk, when Niki came past with a towel round his neck and stepped over them without a word." }
      ], else: [
        { n: "She took her tea off the desk and brought him his, round the square of noon and across to the door. He took it by the saucer. He drank it standing where he was.", sfx: 'clink' },
        { s: 'jungwon', f: 'neutral', t: "Thank you. I've been trying to find the word for what we are when we're this. Jihoon has *oldest friend*; that's taken. *Near*'s the closest I've got, and your mother's ruled it out." },
        { choose: [
          { t: "Colleague.", notes: 3, then: [
            { s: 'jungwon', f: 'happy', t: "Colleague. Seconded. Carried." }
          ] },
          { t: "(Sit down in the hall, across from his door. Drink your tea.)", notes: 3, flag: 'eqx-s6-b-jw-hall', then: [
            { n: "She went past him with her cup and sat down on the hall floor with her back against the opposite wall and her feet nearly at his. He looked down at her. Then he slid down the frame, slowly, saucer level, until he was sitting in the doorway with his knees up." },
            { s: 'jungwon', f: 'happy', t: "...This is a very irregular meeting." }
          ] },
          { t: "You don't need one. Put it on the list.", notes: 3, then: [
            { n: "He put the cup down on top of his bag. He opened the book against the frame and wrote, with his head bent, in the plain hand.", sfx: 'book-open' },
            { s: 'jungwon', f: 'neutral', t: "Forty-two. *Find the word.* No deadline." }
          ] }
        ] },
        { s: 'jungwon', f: 'neutral', t: "You'll have one too. A list. You won't write it down; you never do. I'd like to know one item. Only one. I won't minute it." },
        { s: 'solar', f: 'neutral', t: "Watch it get dark at the right time." },
        { s: 'jungwon', f: 'neutral', t: "...That's everybody's item one. I asked round the house. I'd assumed yours would be stranger." },
        { n: "She left when the tea was gone. He said goodbye in two languages and didn't bow, and she went down the hall past the bags to the stairwell door, and at it she looked back. He was in the doorway of Room 4 with the book open against the frame, writing, his head down, the noon from his window reaching as far as his heels and stopping.", sfx: 'steps-wood' }
      ] },
      { flag: 'eqx-s6-r16-jungwon' }
    ] }
  ]);

  // ── Jihoon · 16: engine running ────────────────────────────────────────────────────────────────────────────────────
  // From Tue 4/5 (his days: the first he's in is Wed 4/6), Game Panic by day, then the Kirijo lot. He is human and the
  // steadiest person in town. The clean count on his wrist is his: nothing was handed to him this spring, he checked every
  // morning, and he's glad. No number is printed (it starts with a three and a six on either day he's in). He keeps a
  // stilled stranger's crane game from timing out. The car is running in the lot; on Saturday he'll be at the bottom of
  // the hill with it. Then ifRoute: romance (the car, the handbrake, cut away) or friend (driving lesson two). The
  // triangle stays open. Reads ifRomance 'jungwon'. Sets eqx-s6-b-jihoon-dust | -lights | -hood.
  // [INVENTED] the stilled man at the crane game (SATO on a delivery jacket, going for the white dog, there since mid
  // March); Jihoon's OUT OF ORDER sign; the car left running in the end bay against the lender's conditions; lesson one
  // stalled six times (friend, rank 12).
  // NEEDS: bg eqx-s6-kirijo-lot-noon (the Kirijo lot under the held white noon). Stand-in: eqx-kirijo-lot-evening.
  add('jihoon', 'ranks', [
    { after: '4/5/2011', until: '4/8/2011', ready: true, title: '16: engine running', place: 'Paulownia Mall · Game Panic', time: 'Daytime', music: 'city', scene: [
      { bg: 'gamepanic-inside' },
      { n: "Game Panic had no windows. It never had; and this spring that made it the one room in Iwatodai where you couldn't tell. The same purple carpet, the same dark, the rhythm game in the corner screaming PERFECT at nobody. She stood inside the door with the noon shut out behind her and let her eyes come down." },
      { n: "There was a man at the crane game. He had one hand on the stick and his face turned up to the claw, smiling, and he was the color of chalk. A delivery jacket with SATO stitched over the pocket. A crack as fine as a hair ran from under his ear down into his collar, and something white had sifted out of it onto his shoulder." },
      { n: "Jihoon was brushing it off. With his sleeve pulled down over his hand, lightly, the way you'd get snow off somebody's coat without waking them. Then he dropped a hundred-yen coin in the slot, and the claw lit, and jerked, and waited.", sfx: 'coins' },
      { s: 'jihoon', f: 'neutral', t: "Hey. One sec. It times out if nobody pays, and then it plays the losing music at him. I don't think he needs that." },
      { s: 'jihoon', f: 'neutral', t: "He was going for the white dog. Third from the left. I know the angle he wants; I've stood here enough. I could get it for him in two. I'm not going to. It's his go." },
      { n: "He stepped back to look. There was an OUT OF ORDER sign taped to the glass, crooked, where it covered nothing, in his handwriting, and a smaller line under it: *leave him alone, he's concentrating.*" },
      { choose: [
        { t: "How much have you put in?", notes: 2, then: [
          { s: 'jihoon', f: 'neutral', t: "Don't. I worked it out on Friday and had to sit down. It's a lot of hundred yens. It's fine. It's the cheapest I've ever kept anything going." }
        ] },
        { t: "(Brush off his other shoulder.)", notes: 3, flag: 'eqx-s6-b-jihoon-dust', then: [
          { n: "She pulled her sleeve down over her hand and did the other shoulder. The salt was as fine as icing sugar and faintly warm. So was he, under the jacket. She didn't press." },
          { s: 'jihoon', f: 'neutral', t: "...Yeah. Like that. Not the face. I did the face once and it felt like walking in on him." }
        ] },
        { t: "He's smiling.", notes: 2, then: [
          { s: 'jihoon', f: 'serious', t: "They all are. That's the part I can't— yeah. He's smiling. He got whatever it was. I just don't think getting it should cost you your turn." }
        ] }
      ] },
      { n: "He sat down on the bench of the drum game and put his forearms on his knees, and his sleeve rode up, and he let it." },
      { n: "The number on his wrist was in blue ballpoint. Three figures. It started with a three and a six. Under it, small and hard, there was a tick that wasn't in his hand." },
      { s: 'jihoon', f: 'neutral', t: "Everybody got something this spring. You've seen it. Stuff handed back. Fixed. Like the whole town had its coat brought round from the cloakroom." },
      { s: 'jihoon', f: 'neutral', t: "I waited for mine. I'm not proud of it. The first week, every morning, I lay there and checked. Like you check a tooth. Do I still want it. Is it gone. Did somebody come in the night and take the wanting off me." },
      { s: 'jihoon', f: 'neutral', t: "Still there. Every morning. Seven o'clock, wanting it, same as the day before. Nobody'd touched it." },
      { n: "Behind him the crane's light went out. He got up, put in another coin, and came back and sat down in the same place. He didn't break off to do it.", sfx: 'coins' },
      { s: 'jihoon', f: 'neutral', t: "Which means this is mine. All of it. Every one of these I did with the wanting still on. If it'd been handed to me I wouldn't need to write it down, would I. You don't count a present." },
      { s: 'jihoon', f: 'neutral', t: "I was so angry for about a day. Then I looked at him over there. And I thought, no. I'll take the one where I have to do it again tomorrow." },
      { n: "He turned the wrist to the pink light of the drum game and read it himself, as if somebody else had written it. Then he pulled the sleeve down, not to cover it; because his arm was cold." },
      { s: 'jihoon', f: 'happy', t: "Anyway. Come outside. I've got the car. I want to show you something stupid." },
      { place: 'Port Island Station · Kirijo Lot', time: 'Daytime', bg: 'eqx-s6-kirijo-lot-noon', music: 'tender', soft: true },
      { n: "The gray sedan was in the end bay of the lot behind the station, and it was running. She could hear it from the barrier. Nobody in it. The windows down, the key in, the engine turning over under the white noon with a sound like something asleep." },
      { s: 'jihoon', f: 'neutral', t: "Before you say anything. I know. That car came with a list of conditions and this breaks about four. I leave it running. Not all day. When I'm in there. So it's ready." },
      { s: 'jihoon', f: 'neutral', t: "Lights off. Obviously. It's noon. It's been noon for a month; lights are a joke. At home I used to sit at the end of your street with the engine on and the lights off so nobody'd know I was there. Here they're off because there's no point. Same car, basically. Whole different guy." },
      { s: 'jihoon', f: 'neutral', t: "Saturday you're all going up that thing in the courtyard. I'm not; somebody has to be at the bottom who can drive. So that's where I'll be. School gate, bottom of the hill. Engine running. In case anybody comes down that rope and needs to be somewhere fast. Hospital. Home. The sea. I don't care. I'll have a full tank." },
      { s: 'jihoon', f: 'neutral', t: "That's not watching. I want that clear. I'm not going to look up once. I'm going to look at the road." },
      { ifRoute: 'romance', then: [
        { n: "He opened the passenger door for her, which he'd never done, and went round. Nana Two was on the dashboard, facing in. The seat was warm from a sun that hadn't moved off it in a month. He put his hands on the wheel at ten and two and didn't drive anywhere.", sfx: 'door-open' },
        { choose: [
          { t: "(Put your hand over his on the gearstick.)", notes: 3, then: [
            { n: "He'd dropped one hand to it out of habit. She put hers over it. His knuckles moved under her palm, and the stick trembled a little with the engine, and he looked at the two hands as if he were being shown how something worked." }
          ] },
          { t: "Lights off.", notes: 3, flag: 'eqx-s6-b-jihoon-lights', then: [
            { s: 'jihoon', f: 'surprised', t: "{.They are off.}." },
            { s: 'solar', f: 'happy', t: "I know." },
            { n: "It took him a second. Then he laughed, low, and reached up and turned Nana Two round on the dashboard to face the windshield." }
          ] },
          { t: "(Turn the engine off.)", notes: 2, then: [
            { n: "She reached across him and turned the key. The quiet came down over the lot like a cloth. A gull. The tick of the metal cooling.", sfx: 'tick' },
            { s: 'jihoon', f: 'neutral', t: "...Okay. But it goes back on after. I mean it. It's a principle." }
          ] }
        ] },
        { n: "He kissed her across the handbrake. One hand stayed on the wheel as if the car might leave without him; the other came round the back of her neck, warm, his thumb under her ear, and he took his time over it, the way he'd found out he was allowed to, in the white light with the windows down and the whole lot able to see. She could feel the seat under her, the low steady hum of a thing that was ready and in no hurry. His mouth went to the corner of her jaw and the side of her throat. Her hand was in his hair. The seatbelt buckle was digging into her hip and she didn't move off it." },
        { ifRomance: 'jungwon', then: [
          { n: "His phone lit up on the dashboard beside the dog. *did she get there.* He read it over her shoulder and breathed out through his nose against her neck, and typed with one thumb, without letting go of her. *yes. go away.* Then, after a second, a third one. *thanks.*" }
        ] },
        { s: 'jihoon', f: 'neutral', t: "Bottom of the hill. I'm not going to ask you where to. I'll just drive till you say stop. That's the whole plan. It fits on a wrist." },
        { n: "They stayed in the end bay a long time. The noon didn't move, so there was no telling how long; the fuel gauge was the only clock in the car, and when she finally looked at it the needle had come down the width of a finger, and her mouth was sore, and his collar was wrong. He drove her up the hill with one hand, the other in hers on the gearstick, at exactly the limit, like a boy with a list of conditions and somebody to get home." }
      ], else: [
        { n: "He opened the driver's door and stood back from it, holding it, like a valet.", sfx: 'door-open' },
        { s: 'jihoon', f: 'happy', t: "Get in. Lesson two. You stalled it six times in February and I said we'd come back to it. It's already running. I've done the hard part." },
        { choose: [
          { t: "(Get in. Ten and two.)", notes: 3, then: [
            { n: "She got in. She did one lap of the lot in first, at the speed of a man walking, and he walked it beside her window with his hand on the roof, saying *good*, and *good*, and *that's a bollard*, and *good*." }
          ] },
          { t: "You drive. I'll navigate.", notes: 2, then: [
            { s: 'jihoon', f: 'happy', t: "There's nowhere to navigate. It's a car park." },
            { s: 'solar', f: 'happy', t: "Left." },
            { n: "He went left. She said left again. He went round the whole lot that way, four lefts, back into the end bay, and pulled the handbrake, and bowed to her over the wheel." }
          ] },
          { t: "(Sit on the hood with him instead. Let it run.)", notes: 3, flag: 'eqx-s6-b-jihoon-hood', then: [
            { n: "The hood was warm twice over, from the sun and from the engine, and it shook, very slightly, under both of them. He sat with his heels on the bumper and Nana Two between his knees, looking at the barrier." }
          ] }
        ] },
        { s: 'jihoon', f: 'neutral', t: "Oldest friend. Lifetime contract. New clause: I'm the car. Whatever happens up there, the car's handled. Take it off your list." },
        { s: 'jihoon', f: 'neutral', t: "I never had one growing up. Somebody at the bottom with the engine on. I used to think that was the saddest thing about me. Turns out it just meant the job was open." },
        { n: "He drove her up the hill at exactly the limit. At the dorm gate he kept it running while she got out, and said *Saturday*, and she said *Saturday*, and he pulled away without looking back; and at the corner his brake lights came on, once, red in the white noon, for nothing, and went off." }
      ] },
      { flag: 'eqx-s6-r16-jihoon' }
    ] }
  ]);

  // ── Minji · 16: lens cap ───────────────────────────────────────────────────────────────────────────────────────────
  // From Tue 4/5 (her days: Tue, Thu), Seaside Park by day. One second a day since 3/7 from the same spot, and it plays
  // as one shot: the light never moves, so the only thing that changes in the frame is people. A woman at the rail is in
  // every second from about the twelfth, whiter each time; Minji stopped framing her (she couldn't ask) and stands beside
  // her every day instead. The cap hasn't been on since the seventh. Shared opener with two choices (the cuts; the cap),
  // then ifRoute: romance (today's second holds a kiss; her room blacked out by hand; cut away) or friend (Solar shoots
  // today's second; the lamps come on steady). Sets eqx-s6-b-minji-cut | -cap | -both | -rail.
  // [INVENTED] the month-long shot; the woman in the tan coat at the rail; bin bags and gaffer tape over Minji's window
  // ("a dark I picked", after rank 13's red); the boardwalk lamps come on all at once in the Moon's Hour and don't flicker.
  add('minji', 'ranks', [
    { after: '4/5/2011', until: '4/8/2011', ready: true, title: '16: lens cap', place: 'Port Island · Seaside Park', time: 'Daytime', music: 'tender', scene: [
      { bg: 'port-island-seaside-park' },
      { n: "The sea at Seaside Park was the color of the inside of a shell. It had been that color for a month. The sun stood straight up over the bay and came down on the water like a lid, and nothing on it moved the way water moves when the light is going somewhere; it only heaved, slowly, white, in place." },
      { n: "Minji was on the wall. The silver camera was open on her knee with its little screen folded out, and she had one earbud in and her thumb on the wheel, going back and forth over something." },
      { s: 'minji', f: 'neutral', t: "Hi. Sit. Don't talk. Watch this and tell me where the cuts are." },
      { n: "Solar sat. The screen had the bay on it. The rail. The lamppost with a gull on top. Half a minute of it, from this wall, and the light in it never shifted, and the rail's shadow lay in the same hard line under the rail from the first frame to the last. A man walked a dog through. A girl went by on a bicycle. It looked like thirty seconds of one afternoon." },
      { s: 'minji', f: 'neutral', t: "It's a month. One second a day since the seventh. Same spot, same time on my watch, same settings. I cut it together last night and I couldn't find my own edits. I made them, and I can't find them." },
      { s: 'minji', f: 'serious', t: "It's all one frame. That's the footage. A month of my life and I've shot a photograph that wiggles." },
      { choose: [
        { t: "(Watch it again. Find one.)", notes: 3, flag: 'eqx-s6-b-minji-cut', then: [
          { n: "She took the camera and ran it back. The dog. The bicycle. And then, about two-thirds through, the gull on the lamppost was suddenly a different gull. Smaller. Facing the other way." },
          { s: 'solar', f: 'happy', t: "There." },
          { s: 'minji', f: 'surprised', t: "...{.Where.}." },
          { n: "She showed her. Minji watched it four times with her nose nearly on the screen." },
          { s: 'minji', f: 'happy', t: "That's a cut. That's a jump cut. Oh, I'm so happy. That's the worst edit I've ever made and I'm so happy." }
        ] },
        { t: "The people move.", notes: 3, then: [
          { s: 'minji', f: 'neutral', t: "Yeah. That's where I got to at about four this morning. The light's stopped, so anything that changes in the shot is a person. Or a dog. I've never had that. Usually half of what moves is just the day." },
          { s: 'minji', f: 'neutral', t: "I wanted a tripod my whole life. Now the sky's one. It's horrible. You can see everybody so clearly." }
        ] },
        { t: "So why keep going?", notes: 2, then: [
          { s: 'minji', f: 'neutral', t: "Because I said one a day. I didn't say one a day if it's interesting." }
        ] }
      ] },
      { n: "And there was the woman at the rail. She came into the film about twelve seconds in, at the far left, in a tan coat with a handbag over her arm, looking at the water. She was in the next second. She was in every second after that, in the same place, and in each one she was a little paler, until at the end she was the color of the rail." },
      { n: "Solar looked up. Forty meters down the boardwalk the woman was still there. White to the hair. Her hand on the rail. A gull was standing on her shoulder, facing the sea, the way she was." },
      { s: 'minji', f: 'sad', t: "I stopped putting her in. From yesterday. I frame right now, so she's off the edge. I couldn't ask her. I tried; I walked over and said *is it okay if you're in my thing*, out loud, like an idiot, and she smiled at the sea. That's not a yes. It's not a no. I've never had one that was neither." },
      { s: 'minji', f: 'neutral', t: "So I go and stand next to her for a minute before I shoot. Every day. Camera down. I don't know what that's for. I just think somebody should look at her with nothing in their hands." },
      { n: "She took the lens cap out of her coat pocket. A black plastic disc, scuffed gray round the rim, with a loop of fishing line through it where the tether had snapped years ago." },
      { s: 'minji', f: 'neutral', t: "This hasn't been on since the seventh. Not once. I sleep with the camera on the sill with the cap off, like it's a plant. I keep thinking, if I put it on, then when I take it off it'll be the same picture, and then I'll know the cap doesn't do anything. I'd rather not know that." },
      { s: 'minji', f: 'neutral', t: "Hold it for me. While I do today's. If it's in my pocket I can feel it." },
      { choose: [
        { t: "(Put it in your own pocket.)", notes: 3, flag: 'eqx-s6-b-minji-cap', then: [
          { n: "She put it in her coat pocket and kept her hand in there with it. It was lighter than a coin. Minji watched it go the way you'd watch somebody take your shoes." },
          { s: 'minji', f: 'flustered', t: "...Okay. Don't give it back unless I ask. And if I ask, think about it first." }
        ] },
        { t: "(Hold it on your open hand, where she can see it.)", notes: 3, then: [
          { n: "She held it flat on her palm between them. Minji looked at it lying there, off, doing nothing, with the noon on it." },
          { s: 'minji', f: 'neutral', t: "Yeah. Like that. Like evidence." }
        ] },
        { t: "Put it on. One second. See.", notes: 2, then: [
          { n: "Minji went still, the way she did for a shot. Then she fitted the cap over the lens with both thumbs, and it clicked, and the little screen went black. She counted one. She took it off.", sfx: 'click' },
          { n: "The bay. The rail. The lamppost." },
          { s: 'minji', f: 'sad', t: "...Same.{|} Okay. So it doesn't do anything." },
          { s: 'minji', f: 'neutral', t: "Okay. Then it's just a thing I own. I can live with owning a thing. Hold it anyway." }
        ] }
      ] },
      { s: 'minji', f: 'neutral', t: "Today's second isn't shot. I was waiting for you. I didn't know I was. I've been sitting here an hour with my thumb on the button." },
      { ifRoute: 'romance', then: [
        { s: 'minji', f: 'flustered', t: "Can I? I said I'd keep asking. I'm keeping asking. Today's second. You in it." },
        { choose: [
          { t: "You can.", notes: 3, then: [
            { n: "Minji lifted the camera to her eye, and then lowered it again, to her chest, and pointed it from there." },
            { s: 'minji', f: 'neutral', t: "No viewfinder. I want to see this one with my actual face." }
          ] },
          { t: "Both of us. Turn the screen round.", notes: 3, flag: 'eqx-s6-b-minji-both', then: [
            { n: "Minji turned the little screen to face them and held the camera out at the length of her arm, and there they were in it, small, two girls on a wall with a white sea behind, one of them already going red." },
            { s: 'minji', f: 'flustered', t: "I'm in none of these. A whole month. That was on purpose. This is so illegal." }
          ] },
          { t: "(Kiss her before she presses it.)", notes: 3, then: [
            { n: "She leaned in first. Minji made a small sound against her mouth, like a question with no words left in it, and her thumb came down on the button by itself.", sfx: 'click' }
          ] }
        ] },
        { n: "The red light came on. One second is a long time when you know where it starts. Somewhere inside it there was Minji's mouth, warm, and the hand that wasn't holding the camera coming up cold against Solar's cheek, and the gulls; and then the red light going off, which she saw through her eyelashes, sideways." },
        { s: 'minji', f: 'flustered', t: "...That's the cut. That's the one anybody could find. The last second, the whole frame jumps. People are going to think the tripod got kicked." },
        { place: 'Kirijo Guesthouse · Minji’s Room', time: 'Daytime', bg: 'eqx-guesthouse-minji-room', music: 'tender', soft: true },
        { n: "She'd taped bin bags over her window. Three layers, with gaffer tape all the way round, so that when the door shut the room was black; properly black, the only night in Iwatodai that somebody had made by hand.", sfx: 'door-close' },
        { s: 'minji', f: 'neutral', t: "I couldn't sleep in it. The noon. I kept waking up thinking I'd left something recording. So. It's a dark I picked." },
        { n: "She didn't turn on the fairy lights. She found Solar by the sleeve and then by the wrist and then didn't need to find her; her careful hands went under the hem of Solar's shirt and up, cold and then not, over each rib like something she was threading, and her mouth was at the corner of Solar's jaw, saying *is this okay* against it, every few seconds, quieter each time, until Solar said *stop asking* and she laughed and said *never*, and asked again, lower down." },
        { n: "The camera was on the low table with its lens toward the bin bags and nothing over it. It didn't get anything. There was nothing to get. It was too dark, and they were out of frame." },
        { n: "When the dark came down over the town, hours later, neither of them knew. Solar woke once, in the black, with Minji's hair across her mouth and Minji's hand open on her stomach, and from the table a small green light blinking, patient, on standby, the cap off." }
      ], else: [
        { s: 'minji', f: 'neutral', t: "Today's is yours. Not of you. Yours. You shoot it. I want one second in the month that I didn't pick." },
        { n: "She put the camera in Solar's hands and arranged her fingers on it, the thumb on the button, the way you'd set somebody's hands on a steering wheel. It was warm from her knee." },
        { choose: [
          { t: "(Shoot her.)", notes: 3, then: [
            { n: "Solar turned the camera round on her." },
            { s: 'minji', f: 'flustered', t: "I knew it. I knew you'd— fine. Okay. One second. I'm not doing a face." },
            { n: "She did a face. It was in the film now, for good; day thirty-something, a girl on a wall with her tongue out and her eyes shut, between two afternoons of sea." }
          ] },
          { t: "(Shoot the woman at the rail. With somebody standing beside her.)", notes: 3, flag: 'eqx-s6-b-minji-rail', then: [
            { n: "Minji understood before she'd finished pointing. She walked the forty meters and stood at the rail beside the tan coat, not touching, with her hands in her pockets, looking at the same water. Solar framed the two of them. The red light. One second. Two people at a rail." },
            { s: 'minji', f: 'sad', t: "...She's not by herself in that one. I think that's different. I've decided that's different." }
          ] },
          { t: "(Shoot the sea. Only the sea.)", notes: 2, then: [
            { n: "She pointed it at the bay and pressed. One second of white water with nobody in it.", sfx: 'click' },
            { s: 'minji', f: 'neutral', t: "The one shot in the whole month with no people. Director's cut. It's the only one that's going to look fake." }
          ] }
        ] },
        { s: 'minji', f: 'happy', t: "My best friend shot today. That's going in the credits. Item five." },
        { n: "They sat on the wall until it went dark. It went the way it went now, all at once, a shutter; and every lamp along the boardwalk came on in the same instant, steady, not one of them catching.", sfx: 'switch' },
        { s: 'minji', f: 'neutral', t: "They don't flicker. None of them. I checked every one. I never thought I'd miss it." },
        { n: "She had the camera on the wall beside her with the screen shut and the lens toward the water. The cap was off. She left it off." }
      ] },
      { flag: 'eqx-s6-r16-minji' }
    ] }
  ]);

  // Elizabeth's link is story-only (every rank forced, no meter): rank 11 plays on or after its `after` date, by day.
  {
    const x = (X.elizabeth ||= {});
    x.forced = [...(x.forced || []), 11];
    const r11 = (x.ranks || []).find(r => r && r.rank === 11);
    if (r11 && !r11.slot) r11.slot = 'after';
  }
})();
