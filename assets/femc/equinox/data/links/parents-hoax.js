/* Persona 3: Equinox · Mr. & Mrs. Kim (Kim Jaeseok & Han Soyeon, Solar's HOAX parents) · Justice VIII. Couple link
   (femc-equinox-game.html). Format: link fields in assets/femc/game/core.js ("Links" header), scene lines in
   assets/femc/game/scene.js. Shape: the stub fields from assets/femc/equinox/data/links.js (moved here; status / todo dropped).
   Written: ranks 1–10 (MAX) and afterMax (ranks 7–10 Nov 20, round 5). Rank 9 is where they stop asking; story-act5.js 3/1
   reads ifRank 9 (Mrs. Kim slides the car keys across the table there, not in the link).
   Speakers: 'kim-dad' and 'kim-mom' (config.js `faces`). She calls him Jaeseok, he calls her Soyeon / yeobo / honey; he calls
   Solar Solar-ya. Turns: rank 1 both (Mrs. Kim asks), rank 2 Mrs. Kim, rank 3 Mr. Kim. Mrs. Kim is taken on 9/23
   (story-act3.js eqx-equinox) and comes back on 11/22 (story-act4.js eqx-1122), so every rank that could be played late
   branches:
     ifEvent 'eqx-equinox'     she's gone: the rank plays a shorter version led by Mr. Kim
     ifEvent 'eqx-1122'        inside that, she's back (sleeps sitting up, can't go out after dark, doesn't remember the tale)
     ifEvent 'eqx-fathers-go'  (rank 3) he has stopped checking station exits (10/22: "I'm not checking any more exits")
     ifEvent 'eqx-1023'        (rank 3) he has been down the Well and seen the worn faces.
   Rank 1 (after 9/4, Saturday evening, Naganaki Shrine: Mom reading every sign with her planner, Dad reading none with a can of
     vending-machine coffee; two fortunes; Kubo at the torii; the car keys she came through holding). Records the couple's ask
     ("take her home"): tally asks.parents-hoax yes / no / choose (+ cakes / choose; "Put the keys down" / "Leave the engine off" adds asked + cakes and
     sets eqx-asked-parents-hoax; the choose option sets eqx-choose-parents-hoax). Reads dating() jihoon / jungwon.
     Late version: Mr. Kim alone reads the signs for her.
   Rank 2 (after 9/15, the shrine: a cat planner from the stationer, "so you can write down where you are", the second one
     she's given her; she walked up to the dorm in the red on Monday and found it empty; she waited twenty minutes outside the
     school and Mrs. Oka said waiting was good for her; Dad takes a photo of them on Solar's phone). Sets eqx-kimmom-told (Solar
     tells her about the Well, or writes it in the planner) and eqx-kim-photo (always: the photo exists). Late version: Mr. Kim
     brings the planner, filled in ahead in her hand up to *9/23 Moon. Park. Home by 9. I'll check.*
   Rank 3 (after 10/13, the shrine in October: Dad reads every sign now, aloud, for her; he writes an ema; on the rack, a new
     one in her blunt hand: *Rice in the cooker. Don't wait up. — Mom*; with eqx-kim-photo, the photo on Solar's phone has
     turned round and shows an apron's knot at the small of her back, which he doesn't see). Sets eqx-kim-ema-turned |
     eqx-kim-ema-kept | eqx-kim-ema-shown. Late version (after 11/22): she's back and asked him to hang an ema for her.
   Turns 4–6: rank 4 Mrs. Kim (from where she isn't; played late, from her armchair), rank 5 Mr. Kim, rank 6 Mrs. Kim.
   Rank 4 (after 10/27, Wednesday; the shrine's writing shelf, the plaque rack, the post box at the foot of the steps): Mr.
     Kim writes to Kubo's mother in Kochi (address from Mitsuru; the Group told her a car on the Okayama expressway) because
     Soyeon asked Kubo "does your mother know where you are?". Played after eqx-1122: she asked where Kubo was, sent him to
     write it, and will read it at two before it's posted. Minor choice: how to start. Choice: where he was
     (eqx-kim-letter-where) | keep the Group's story, write who he was (eqx-kim-letter-kept) | "your letter, you decide"
     (eqx-kim-letter-his: he decides, writes both, signs (J.)). Lives with asks.parents-hoax (eqx-asked-parents-hoax /
     ifChoice). The rack, by rank-3 flags: kept (in Solar's drawer, she checks it daily) | turned (facing out again, warm;
     she turns it back) | else still there, and a second plaque beside it, *Don't wait up.* (shown: he sees it, "I wait
     up"). Cat planner: Solar writes tonight in.
   Rank 5 (after 11/17, Wednesday): before eqx-1122, the top step in the cold: he sews the hole in her pink slippers from
     the steps (big stitches a finger apart; a drop of his blood on the felt), her cold feet, the navy vest on Mrs. Oka's
     washing line (he waved back); "How will I know it's her?" Choice: ask where you wrote her name (eqx-kim-q-name) | who's
     walking Nana (eqx-kim-q-nana) | don't ask, you'll know (eqx-kim-q-none). dating() jungwon / jihoon. Fortune no. 27,
     great blessing, five times running. After eqx-1122 (ifBefore 12/1 ward / else dorm): she's wearing the mended
     slippers; at the lip he knew her; she asked where he got them and he told his first lie in twenty years ("I brought
     them"); "mm"; choice of reply (no flags); fortune 27 again, and he stops drawing them.
   Rank 6 (after 12/8, Wednesday; her first time out after dark, back always to something solid, Mr. Kim ten steps behind
     with a new camcorder where Kubo used to walk): she reads the signs against his copies and writes in the line he left
     out; at the rack (unless eqx-kim-ema-kept) she finds *Rice in the cooker* in her own hand ("I didn't write that"), or
     writes *Where was I.* herself. Reads eqx-kim-q-name / -nana (she on the test). The bridge: a voice asked her to wait.
     Lives with asks.parents-hoax. "Where was I." Choice: tell her (eqx-kimmom-where-told) | "asleep" (eqx-kimmom-where-soft,
     she lets the lie stand) | write it in her planner's empty pages (eqx-kimmom-where-written). "If I knock in the red,
     don't open it. Especially if it's me." Choice: promise | hand on hers (eqx-kimmom-door-promise) | "and if it is you?".
     The nineteenth New Year on tape: she can't turn her back, so for once he gets her face (reads eqx-kim-photo). He gives
     her the car keys back. Reads eqx-1221 (lamp out) / eqx-persimmon (bare tree) / else Mr. Edogawa going in at the gate
     at nine (12/8 is his last night).
   Flags this file sets (all new, for flags.js): eqx-asked-parents-hoax (should join story-act4.js ASKED),
   eqx-choose-parents-hoax (should join MINE), eqx-kimmom-told, eqx-kim-photo, eqx-kim-ema-turned, eqx-kim-ema-kept,
   eqx-kim-ema-shown; ranks 4–6: eqx-kim-letter-where, eqx-kim-letter-kept, eqx-kim-letter-his, eqx-kim-q-name,
   eqx-kim-q-nana, eqx-kim-q-none, eqx-kimmom-where-told, eqx-kimmom-where-soft, eqx-kimmom-where-written,
   eqx-kimmom-door-promise. Choice: asks.parents-hoax. No new tallies.
   Turns 7–10: rank 7 Mr. Kim, rank 8 Mrs. Kim, rank 9 both, rank 10 both (MAX). All play after 12/21 (both home).
   Rank 7 (after 12/29, Wed; the shrine at the year's end, ifBefore 1/1 the new straw rope going up / else New Year being
     put away; Mitsuru's rule of six: Ken, Koromaru, Yukari at the torii): '7: water'. Mr. Kim carries crates for the
     stall's old woman for gingko nuts; he hasn't been able to drink since the tin (water "tastes of flour", he ate Mrs.
     Oka's Thursday boxes in October). Choice: drink from the basin's ladle first and hand it to him (eqx-kim-dad-drank) |
     "only water" | sit with him. Kubo's mother's postcard from Kochi (by eqx-kim-letter-where / -kept / else his); he
     stood for all three names at the wake. Mrs. Kim stops asking OUT LOUD at New Year (ifBefore 1/1: she will / else she
     has; agrees with act5 3/1's else line); her hand takes Solar's sleeve at the wrist and keeps asking. Choice: let her |
     hand over hers (eqx-kimmom-sleeve-held) | "you can ask" (eqx-kimmom-may-ask).
   Rank 8 (after 1/26, Wed; the New Year branch, four knots, the fourth unread; then the dorm dining room at night):
     '8: the voice'. Mrs. Kim's line from the 1/21 ward ("I remember being happy too") kept. Reads eqx-kept-jihoon /
     eqx-reached-jihoon (marks on his wrists, she feeds him / blind a week, she read him every sign in the ward; a look, no
     ruling), dead.cherry (her hand on the bakery shutter). The tale book (shared canon with the other parent links): her
     third is the end and the tiger's voice; reads eqx-ny-told-tiger (a blank half page "the voice") / eqx-ny-skipped-tiger
     (three blank tiger pages, her undecided deciding vote) / else (nothing written; Solar tells her the end). "Which one of
     us is it?" Choice: together (eqx-kimmom-voice-together: her terrible voice, "if it's good, it isn't me") | Solar does
     it, she writes stage directions (eqx-kimmom-voice-solar) | leave it out (eqx-kimmom-voice-none: "(the voice here)").
     "When we—" bitten off. The mothers' table at eleven; at midnight three coffins facing the door, her page looks
     written over in a heavier hand in the red; Solar keeps the hour in the fourth chair; at one it's her own ink.
   Rank 9 (after 2/9, Wed; reads eqx-setsubun (the paper-plate tiger on the shoe shelf), eqx-valentine (his last
     chocolate), eqx-kimmom-sleeve-held): '9: don’t turn back'. Mr. Kim deletes THE DRIVE HOME list from his phone (the
     1991 parking lot: she picked before he'd finished asking); "the man at the back of the photo". Mrs. Kim unties her
     September bad fortune from the rack (rank 1) and reads it: it isn't rubbish. Choice: hold the wire (eqx-kimmom-untied)
     | let her | "you tied it so you'd never have to". She lets go of the sleeve (her hand stops asking), says the keys are
     Solar's and keeps them ("I'll know when"; 3/1). At the top of the steps: "You go down first." Choice: don't turn round
     (eqx-kim-down-alone) | turn round anyway (eqx-kim-turned-back) | "I'll wait" ("Waiting's what got me"). Mr. Kim's
     twentieth tape.
   Rank 10 MAX (after 2/23, Wed): '10: a safe return'. Reads dead.junpei (Mr. Kim on the stairs with the basin, "Mr. K",
     never asked his given name / else Junpei's "morning, Mr. K!"), ifChoice red 'H' (he plans one thing: the walnut-cake
     rest stop) / 'stay' (Mitsuru told the six of them in January) / else. Her fortune "doesn't say whose". She writes "Rice
     in the cooker. Don't wait up. — Mom" on an ema herself; eqx-kim-ema-kept (keep both, you'll know which is which) / else
     the old one goes face down in the return box. The twenty-first tape: she turns round on purpose. Choice: eat it cold
     at two | write it in the cat planner (eqx-kim-planner-last: "I'll tell you at home", let stand) | "Don't wait up"
     ("sitting up is in your own chair"). The keys stay in her pocket.
   afterMax: (1) the signs read from memory, the line he leaves out on purpose, barley tea three ways; (2) the branch on
     the camcorder's screen shows only three knots ("Cheap camera.").
   Ranks 7–10 flags (new, for flags.js): eqx-kim-dad-drank, eqx-kimmom-sleeve-held, eqx-kimmom-may-ask,
     eqx-kimmom-voice-together, eqx-kimmom-voice-solar, eqx-kimmom-voice-none, eqx-kimmom-untied, eqx-kim-down-alone,
     eqx-kim-turned-back, eqx-kim-planner-last. Only eqx-kimmom-sleeve-held is read (rank 9). No new tallies or choices.
   Art comments added: CG eqx-mothers-table (rank 8), CG eqx-dont-turn-back (rank 9), CG eqx-own-hand (rank 10).
   [INVENTED — confirm] ranks 7–10: Mr. Kim couldn't drink after the tin; the stall's old woman pays him in gingko nuts;
     Kubo's mother's postcard; Mr. Kim stood for all three names; THE DRIVE HOME list (walnut-cake rest stop, Nana's
     groomer); a hundred and twelve shrine steps; the bad-fortune rack keeps her September knot; "Rice in the cooker" was her nightly
     sticky note under the salt cellar; the camcorder tapes counted twentieth / twenty-first; the camcorder not showing the
     fourth knot; shared with the other parent files: the mothers' table (from 1/2) and the tale book.
   HOAX fences: the triangle stays open (Jungwon is "ours"; Mrs. Kim's verdict on Jihoon is a look, not a ruling); the hearing and the
   VP named, nothing decided.
   Dec 29 2026 (Kat): bring nana. Nana is in Iwatodai from 8/28 (story-between-5.js eqx-nana-door) and lives at the dorm,
   across Solar's door; he is fine, and goes home with the Kims. Changed here: rank 3 (what Mr. Kim tells the dog), rank 7
   (the squeegee), rank 9 (the list gives him a seat). "Who's walking the dog" in ranks 5 and 6 still reads true. */
{
  const KISS = {
    jungwon: ['eqx-jw-council-kiss', 'eqx-jw-summer-kiss', 'eqx-jw-room-four', 'eqx-jw-both-names'],
    jihoon: ['eqx-jihoon-roof', 'eqx-jihoon-booth-kiss', 'eqx-jihoon-canal-kiss', 'eqx-jihoon-dark-kiss', 'eqx-jihoon-room']
  };
  const dating = (id, then, els) => ({ ifRomance: id, then, else: [{ ifCount: { of: KISS[id], min: 1 }, then, else: els || [] }] });

(window.FEMC_GAME_LINKS ||= []).push({
  id: 'parents-hoax', name: 'Kim Jaeseok & Han Soyeon', short: 'Mom & Dad Kim', arcana: 'Justice', numeral: 'VIII', from: 'Hoax', kind: 'parent',
  world: 'H', romance: null, arrives: '8/25', starts: '8/26', lodging: 'boarding',
  members: ['kim-dad', 'kim-mom'], cast: { 'kim-dad': 'Mr. Kim', 'kim-mom': 'Mrs. Kim' },
  home: { area: 'shrine', spot: 'Grounds', slot: 'evening', days: [3, 6],
          hint: 'Wednesday and Saturday evenings, at Naganaki Shrine, Mom reading every sign and Dad reading none.' },
  ranks: [
    { after: '9/4', title: '1: every sign', place: 'Naganaki Shrine · Grounds', time: 'Evening', music: 'tender', scene: [
      { bg: 'naganaki-shrine-summer' },
      { ifEvent: 'eqx-equinox', then: [
        // Played late: Mrs. Kim is gone (or back, and kept indoors). Mr. Kim reads the signs for her.
        { n: "Her father was reading the signs." },
        { n: "All of them. At Naganaki Shrine in the evening, in his gray fleece, with his reading glasses on the end of his nose and a notebook open in one hand: the board at the bottom of the steps with the shrine's history on it, the little placard by the water basin that told you which hand to wash first, the rules for the fortunes, the rules for the wooden prayer plaques, the sign by the bell rope that said not to ring it too hard. He stood in front of each one for a long time, moving his lips, and then wrote in the notebook, slowly, in Korean." },
        { n: "Her father had never read a sign in his life. That was her mother's job. On every holiday in every life, her mother read every sign in every museum and temple and rest stop out loud, and her father stood behind her eating something, reading none." },
        { ifEvent: 'eqx-1122', then: [
          { s: 'kim-dad', f: 'neutral', t: "She can't come out after dark. Not yet. She sits up all night with the lamp on and I sit on the floor. She asked me to come and read them for her. She said, *if nobody reads the signs, Jaeseok, we'll do it all wrong*." },
          { s: 'kim-dad', f: 'sad', t: "So I'm reading them. {|}I'm very slow. I keep stopping to look at the trees." }
        ], else: [
          { s: 'kim-dad', f: 'neutral', t: "Solar-ya. Look. I'm reading the signs. Every one. She'd be amazed. She'd say, *who are you and what have you done with my husband*." },
          { s: 'kim-dad', f: 'neutral', t: "I'm writing them down. For when she's back. She'll want to know what they said. She hates missing a sign." }
        ] },
        { n: "He had her car keys in his other hand. The ones she'd come through holding. He turned them over without looking at them." },
        { s: 'kim-dad', f: 'neutral', t: "When she's back, I'm driving. All of us. Out of this town, the second there's a road out. I don't care where the road goes. I'll find a road." },
        { s: 'kim-dad', f: 'sad', t: "She'll get in and move the seat back. Every time. Like I've done something to it. And you'll sit behind her, left side, in her mirror, and we'll go home. That's what she'd say. I'm only saying what she'd say. I'm not good at saying things. She does that." },
        { s: 'kim-dad', f: 'neutral', t: "...You'll get in the car. Won't you." },
        { choose: [
          { t: "I'll get in the car, Appa. I promise.", notes: 3, tally: { cakes: 1, 'asks.parents-hoax': 'yes' }, then: [
            { n: "He beamed. His whole face went at once, the way it did when Nana brought him the wrong slipper. He wrote it in the notebook under the rules for the fortunes, in Korean: *She'll get in the car.*" },
            { n: "Something small and warm went out of her as he wrote it, from under her ribs, into the evening. She didn't know where. The cicadas had stopped. She hadn't noticed when." }
          ] },
          { t: "Leave the engine off, Appa. When she's back, don't go anywhere. Either of you.", notes: 3, tally: { asked: 1, cakes: 1, 'asks.parents-hoax': 'yes' }, flag: 'eqx-asked-parents-hoax', then: [
            { n: "He looked at her over his glasses for a long time. Then he put the keys in his pocket." },
            { s: 'kim-dad', f: 'sad', t: "...Okay, Solar-ya. Okay. If you want. I'll tell her you asked. She'll say yes. She can't ever say no to you. She just pretends." },
            { n: "Something small and warm went out of her as he said it, and was gone." }
          ] },
          { t: "When I get in a car, it'll be because I picked it. Not because anyone's driving.", notes: 2, tally: { choose: 1, 'asks.parents-hoax': 'choose' }, flag: 'eqx-choose-parents-hoax', then: [
            { s: 'kim-dad', f: 'neutral', t: "...That's her. That's exactly her. She said that to me in a parking lot in 1991." },
            { s: 'kim-dad', f: 'happy', t: "Then I'll just keep the engine running. In case you pick it. That's allowed. I'm allowed to keep the engine running." }
          ] },
          { t: "I'm not going back to being her, Appa. The vice president. The hearing.", notes: 2, tally: { 'asks.parents-hoax': 'no' }, then: [
            { s: 'kim-dad', f: 'sad', t: "...Oh, sweetheart." },
            { n: "That was all. He didn't argue. He'd never argued with anyone in his life; that was her mother's department too. He put his hand on her head, once, heavily, the way he'd pat a dog he'd been told not to feed, and went back to the signs, and stood in front of the next one for a long time without reading it." }
          ] }
        ] },
        { n: "He tied his fortune to the rack at the end, the way the sign said to, though it was a good one. He said she'd want it tied properly. Then he walked her down the steps, all of them, one at a time, slowly, and at the bottom he stopped and looked back up at the torii.", sfx: 'steps-concrete' },
        { s: 'kim-dad', f: 'neutral', t: "She'd have gone ahead. She'd be at the bottom already. *What took you so long.*" },
        { n: "There was nobody at the bottom of the steps. He knew. He said it anyway, cheerfully, to the empty gravel, and took Solar's arm, and walked her home." }
      ], else: [
        { n: "Her mother was reading every sign." },
        { n: "Naganaki Shrine on a Saturday evening in September, the heat finally coming off the stones, the trees full of the last cicadas grinding away like something left on, the lanterns along the path just lit. And Mrs. Kim going up the path from sign to sign with her planner open in one hand and a pen in the other, reading. The board at the bottom of the steps with the shrine's history on it. The little placard by the water basin that told you which hand to wash first. The rules for the fortunes. The rules for the wooden plaques. A laminated notice about not feeding the crows." },
        { n: "She read each one all the way through, frowning, and then wrote something in the planner, and moved on to the next, the way she'd moved through every museum and temple and rest stop on every holiday of Solar's life in the other one, reading every word on every wall out loud whether anyone was listening or not." },
        { n: "Her father was sitting on the shrine steps with a can of coffee from the vending machine at the bottom, reading none of them." },
        { s: 'kim-dad', f: 'happy', t: "{^Solar-ya^}! Come and sit. This is my favorite sign. Look. It says *vending machine*." },
        { n: "There was a man at the torii in a dark suit in the heat, with an earpiece he kept pushing back in. Kubo. He had a can of the same coffee in his hand, unopened, held at his side like a thing he'd been ordered not to drink and hadn't been able to refuse. Her father waved at him. Kubo bowed." },
        { s: 'kim-mom', f: 'neutral', t: "You're late." },
        { s: 'solar', f: 'neutral', t: "You didn't say a time." },
        { s: 'kim-mom', f: 'neutral', t: "I didn't need to say a time. You know what time I mean. I've meant the same time for eighteen years." },
        { n: "She closed the planner on her pen. She looked at her daughter the way she'd looked at her across the kitchen table on the first morning back after the retreat, in another December, in a steel-doored apartment on a hill, with her coat still on and the school's phone call still in her face. The crossword look. A woman who already had most of the letters and was waiting for you to give her the rest.", sfx: 'book-close' },
        { s: 'kim-mom', f: 'serious', t: "Sit down. Not there. There, in the lantern. I want to read you." },
        { n: "Solar sat on the step. Her mother didn't. She stood over her on the gravel with the planner against her chest." },
        { s: 'kim-mom', f: 'serious', t: "Nine days. In exam week. A *council retreat*. Nobody signed a form. Your phone went to voicemail for nine days and then you walked in the front door on a Thursday morning thinner than when you left and told me it was a retreat." },
        { s: 'kim-mom', f: 'serious', t: "And then one night you went up to your room. And in the morning you weren't in it. The window shut. Your phone on the desk. Nana on your bed with his head on your pillow, waiting. He wouldn't get off. I tried with the broom." },
        { s: 'kim-mom', f: 'neutral', t: "This is where you were. The first time. Don't tell me it wasn't. I've been reading the signs." },
        { choose: [
          { t: "It was a retreat, Mom.", notes: 1, then: [
            { s: 'kim-mom', f: 'serious', t: "Mm." },
            { n: "One syllable. It had done more damage over the years than anything her mother had ever actually said. Her father, on the step, studied his coffee." },
            { s: 'kim-mom', f: 'neutral', t: "You've been lying to me since you could talk, Solar. I've never once minded. I mind when you do it badly." }
          ] },
          { t: "Yes. This is where I was.", notes: 3, then: [
            { n: "Her mother's face didn't change. That was the thing about her mother's face. But her hand on the planner tightened, and the pen inside it creaked.", sfx: 'creak' },
            { s: 'kim-mom', f: 'neutral', t: "...Thank you." },
            { s: 'kim-mom', f: 'serious', t: "That's the first true thing you've told me since the retreat. Don't think I'm not counting." }
          ] },
          { t: "(Don't say anything. Let her read it on your face.)", notes: 2, then: [
            { n: "She didn't say anything. She sat on the step and let her mother look, and her mother looked for a long time, and read it, all of it, the way she read the signs, every word to the end." },
            { s: 'kim-mom', f: 'neutral', t: "...Yes. I thought so." }
          ] }
        ] },
        { s: 'kim-dad', f: 'neutral', t: "Soyeon. She's here. We're here. Sit down. Have a coffee. It's a very good coffee. It's from a machine." },
        { s: 'kim-mom', f: 'neutral', t: "I'll sit down when I've read the fortunes." },
        { place: 'Naganaki Shrine · Grounds', time: 'Evening', bg: 'naganaki-amulet-stall', music: 'tender', soft: true },
        { n: "The fortunes were a hundred yen each, from a wooden box by the amulet stall, folded slips of paper you drew out by shaking a numbered stick through a hole and asking the old woman for the matching drawer. Her mother read the rules for doing it twice and then did it exactly as written. Her father shook the box like a can of paint.", sfx: 'rattle' },
        { s: 'kim-dad', f: 'happy', t: "Read mine. Read mine first. I can't read it. It's all little boxes." },
        { n: "Solar unfolded it. She could read it. Here, everybody could read everything; nobody had ever explained why, and after April nobody asked." },
        { s: 'solar', f: 'happy', t: "Great blessing. Health, good. Lost things, will be found. The person you're waiting for, will come." },
        { s: 'kim-dad', f: 'happy', t: "{^Great blessing^}! Soyeon. Great blessing. I've never had a great blessing in my life. *Lost things will be found*. That's the car keys. That's the time I lost the car keys at the reservoir." },
        { s: 'kim-mom', f: 'neutral', t: "You've still lost them. I've got them." },
        { s: 'kim-dad', f: 'happy', t: "And they've been found! By you. It's very accurate." },
        { n: "Her mother didn't hand hers over. She unfolded it herself and read it, all of it, the small print too, frowning, her lips moving, and then held it out to Solar without a word, the way she'd hold out a form for a signature she already knew she wasn't going to like." },
        { s: 'solar', f: 'neutral', t: "...Small blessing. Travel, don't go ahead of the others. The person you're waiting for—" },
        { n: "She stopped. She read it again. It said what it said." },
        { s: 'solar', f: 'serious', t: "The person you're waiting for, don't turn back for them." },
        { s: 'kim-mom', f: 'neutral', t: "Rubbish." },
        { n: "Her mother took it back. She folded it once, sharply, along its crease. And then, because the sign said you did this with a bad one, she tied it to the rack of strings by the stall where the bad fortunes went, among hundreds of others, white paper knots like moths, in a hard double knot, the way you tie something you never want to have to untie.", sfx: 'page' },
        { flag: 'eqx-kim-r1-fortune' }, // Dec 13 2026 (Kat's answers) (records that Solar saw the September fortune tied)
        { s: 'kim-mom', f: 'neutral', t: "I always go ahead. Twenty years. Your father's still parking. And I've never turned back for anyone in my life. I don't need a piece of paper to tell me." },
        { s: 'kim-dad', f: 'happy', t: "It's true. She doesn't. I have to catch her up. That's my whole marriage. Catching up." },
        { n: "Solar looked at the knot on the rack. It moved a little among the others in the warm air off the sea. She didn't know why she was looking at it. She made herself look at her mother instead." },
        { place: 'Naganaki Shrine · Grounds', time: 'Evening', bg: 'naganaki-shrine-night', music: 'night', soft: true },
        { n: "The lanterns had come up properly by the time her mother sat down. On the step, beside Solar, at last, with the planner on her knee and her father on the other side, so that Solar was in the middle the way she'd been in the middle of the back seat on every drive in that life, a parent in front of her on either side." },
        { n: "Her mother took the car keys out of her jacket pocket. She held them on her open palm. A plain ring, three keys, a little plastic tag from a car wash, a tiny enamel Samoyed with one ear chipped.", sfx: 'metal' },
        { s: 'kim-mom', f: 'neutral', t: "I had these in my hand. When I came through. I was going out. It was the middle of the night and I'd got my coat on and my bag and these, and I was going out to drive. I didn't know where. Your father was looking for his other shoe." },
        { s: 'kim-dad', f: 'sad', t: "It was {_under the bed_}." },
        { s: 'kim-mom', f: 'neutral', t: "I was going to drive until I found you. That was the whole plan. I didn't have a better one. I've never needed a better one." },
        { s: 'kim-mom', f: 'serious', t: "So here's what's going to happen. When there's a road out of this town, I'm driving you home. I don't care if it's a door, or a bridge, or a hole in the ground under that school. You get in the car. You sit in the back, left side, in my mirror. You don't touch the radio." },
        { s: 'kim-dad', f: 'neutral', t: "She'll move the seat back first." },
        { s: 'kim-mom', f: 'neutral', t: "I'll move the seat back first. Because somebody always moves it forward." },
        { n: "She closed her hand on the keys. Solar watched the teeth of them come out between her knuckles, the way they had at the long table in the red, held like something she might have to use." },
        { s: 'kim-mom', f: 'neutral', t: "That's not a question. I don't ask you questions. You lie to questions. That's a plan. Tell me you heard it." },
        { n: "The cicadas had stopped. Solar hadn't noticed when. Down at the torii, Kubo had turned his back to them, politely, and was looking out at the road with the unopened coffee in his hand." },
        { n: "It was a question. They both knew it was a question. Her mother had never once in her life asked her for anything she thought Solar might say no to; she'd just told her, so that the no would have to be a fight. This was her asking." },
        { choose: [
          { t: "I heard it. I'll get in the car, Mom.", notes: 3, tally: { cakes: 1, 'asks.parents-hoax': 'yes' }, then: [
            { n: "Her mother didn't smile. She didn't need to. She put the keys back in her jacket pocket and zipped the pocket and patted it, once, flat, the way you'd pat a thing to make sure it was still there.", sfx: 'cloth' },
            { s: 'kim-mom', f: 'neutral', t: "Good. In the back. In my mirror." },
            { n: "Her father put his arm round Solar's shoulders and squeezed, hard, and said nothing at all, because her mother had said it." },
            { n: "And something small and warm went out of her. From under her ribs, out into the lantern light, up the steps, she couldn't have said where. Gone. She sat between her parents and felt lighter, and didn't know why lighter felt like that." }
          ] },
          { t: "Put the keys down, Mom. Don't drive anywhere. Stay here with me, both of you.", notes: 3, tally: { asked: 1, cakes: 1, 'asks.parents-hoax': 'yes' }, flag: 'eqx-asked-parents-hoax', then: [
            { n: "Her mother turned her head and looked at her. Properly. The whole crossword at once." },
            { s: 'kim-mom', f: 'surprised', t: "...You've never asked me to stay anywhere. You've asked me to leave a hundred times. You've shut a hundred doors on me." },
            { s: 'solar', f: 'serious', t: "I'm asking." },
            { n: "Her mother looked at the keys in her fist. Then she did something Solar had never seen her do, in any life: she put them down. On the step, between them, on the stone, and left her hand flat on top of them.", sfx: 'metal' },
            { s: 'kim-mom', f: 'neutral', t: "...Fine. Yes. Fine. If you're asking. Since you're asking." },
            { n: "And something small and warm went out of Solar as she said it, from under her ribs, out into the lantern light, gone. Her father, on the other side, had his hand over his mouth." }
          ] },
          { t: "When I get in a car, it'll be because I picked it. Not because anyone's driving.", notes: 2, tally: { choose: 1, 'asks.parents-hoax': 'choose' }, flag: 'eqx-choose-parents-hoax', then: [
            { s: 'kim-mom', f: 'serious', t: "...That's {_not an answer_}." },
            { s: 'solar', f: 'neutral', t: "It's mine." },
            { n: "Her mother looked at her for a long time. Then she let out a breath through her nose, short, the one that meant someone had beaten her at cards fairly." },
            { s: 'kim-dad', f: 'happy', t: "She said that to me. Soyeon. In the parking lot at the lake. In 1991. You said, *when I get in a car with you it'll be because I picked it*." },
            { s: 'kim-mom', f: 'neutral', t: "And I picked it. And look where it got me. A shrine in the middle of nowhere with a man who reads vending machines." },
            { s: 'kim-mom', f: 'neutral', t: "...Fine. Pick it, then. I'll keep the engine running." }
          ] },
          { t: "I'm not going back to being her, Mom. The vice president. The forum. The hearing.", notes: 2, tally: { 'asks.parents-hoax': 'no' }, then: [
            { n: "Her mother went very still on the step." },
            { s: 'kim-mom', f: 'serious', t: "Nobody asked you to be vice president, Solar. You did that yourself. You stood up in front of the whole school and asked for it." },
            { s: 'kim-mom', f: 'sad', t: "...I'm not asking you to go back to that. I'm asking you to go back to *us*." },
            { n: "She put the keys back in her pocket. She didn't zip it. Her father reached across Solar and put his hand on her mother's knee, and her mother let him, and none of them said anything for a long time." }
          ] }
        ] },
        dating('jihoon', [
          { s: 'kim-mom', f: 'neutral', t: "And Park Jihoon." },
          { n: "She said it to the lanterns. Not to Solar. Her father, on the other side, became extremely interested in the bottom of his can." },
          { s: 'kim-mom', f: 'serious', t: "I'm not going to say anything. I'm going to say it once, and then I'm never going to say it again. I've known that boy since he was in short trousers. Don't." },
          { s: 'kim-mom', f: 'neutral', t: "...That's it. That's all. Don't make me say it twice." }
        ]),
        dating('jungwon', [
          { s: 'kim-mom', f: 'neutral', t: "And Jungwon looks thin. Tell him to come to the house. The boarding house. Tell him I said." },
          { s: 'kim-dad', f: 'happy', t: "He'll come. He's ours. He's been ours since he fixed the router." }
        ]),
        { n: "They went down the steps together at the end, when the lanterns were the only light. Or her father and Solar did. Her mother went ahead. Of course she did; she was at the bottom before they'd done a third of it, under the last lantern by the torii, with her arms folded, beside Kubo, who'd straightened up so fast at her approach that his earpiece fell out." },
        { s: 'kim-dad', f: 'neutral', t: "You see? She goes ahead. Every time. Mall, airport, my mother's funeral. And then she waits at the bottom and gets annoyed I took so long." },
        { n: "He said it fondly. He took the steps one at a time with Solar's arm through his, slowly, on purpose, she thought, to give her mother something to be annoyed about." },
        { s: 'kim-mom', f: 'neutral', t: "What took you so long." },
        { s: 'kim-dad', f: 'happy', t: "I was reading the signs." },
        { s: 'kim-mom', f: 'neutral', t: "You've never read a sign in your life." },
        { n: "Kubo walked behind them along the road to the river. Her father offered him a Kit Kat from his fleece pocket, a purple one, and Kubo, who had been told very firmly not to accept anything from the families, took it, and ate it walking, and said *thank you, sir* with his mouth full.", sfx: 'steps-concrete' },
        { n: "Her mother dropped back. Solar saw her do it: the woman who always went ahead, falling back three steps to walk beside the young man in the dark suit. She looked up at him, at his round face and his slipping earpiece and the purple wrapper in his hand." },
        { s: 'kim-mom', f: 'neutral', t: "Does your mother know where you are?" },
        { n: "Kubo looked down at her, startled. Then he smiled, embarrassed, the way a boy smiles at a teacher. *She thinks I'm in insurance, ma'am. In Okayama. She thinks I sell insurance.*" },
        { s: 'kim-mom', f: 'serious', t: "Mm. Call her." },
        { n: "*Yes, ma'am.*" },
        { n: "He said it so readily, so exactly in the voice of a boy who would not call his mother, that Solar's father laughed out loud on the dark road, and her mother hit him on the arm without looking, and went ahead again, as she always did, toward the boarding house and its lamp and the persimmon tree over the wall. Kubo pushed his earpiece back in. Solar walked between her father and him the rest of the way and didn't say anything, and kept them both in the corner of her eye, the way you'd keep a candle in the corner of your eye in a room with the window open.", sfx: 'soft' }
      ] }
    ] },

    { after: '9/15', title: '2: where you are', place: 'Naganaki Shrine · Grounds', time: 'Evening', music: 'tender', scene: [
      { bg: 'naganaki-shrine-summer' },
      { ifEvent: 'eqx-equinox', then: [
        // Played late: the planner she bought, filled in ahead in her hand.
        { n: "Her father was on the shrine steps with a small planner on his knee. A Japanese one, from the stationer at the mall, with a cartoon cat on the cover, the kind sold to middle school girls." },
        { s: 'kim-dad', f: 'neutral', t: "It was in her jacket. The one on the hook at the boarding house. She bought it for you. On the fifteenth. It's got the receipt in it. One cat planner, six hundred yen. She kept the receipt. She keeps every receipt." },
        { n: "He held it out. Solar opened it. The first pages were empty, the way a planner is empty until somebody has a use for it. And then, from the middle of September, in her mother's blunt square hand, in pen, pressed hard, the days were already filled in." },
        { n: "*Thurs. School. Home by 6. I will check.* *Fri. School. Rota?? ASK.* *Sat. Shrine w/ us. 6.* And on, a line for every day, a week ahead, in her mother's handwriting, the way she'd filled in Solar's calendar on the fridge every Sunday night of her life in the other one so that there'd never be a day nobody knew about." },
        { n: "The last one was the twenty-third." },
        { n: "*Thurs. 23. Moon. Park. Home by 9. I'll check.*" },
        { n: "After that the pages were blank." },
        { ifEvent: 'eqx-1122', then: [
          { s: 'kim-dad', f: 'sad', t: "I showed it to her. Upstairs. She read her own writing very carefully. Twice. Then she asked me what moon. She doesn't remember the moon. She doesn't remember the park." },
          { s: 'kim-dad', f: 'neutral', t: "She took the pen and crossed out *I'll check* and wrote it again underneath. Bigger. Then she gave it back and asked me to give it to you." }
        ], else: [
          { s: 'kim-dad', f: 'neutral', t: "She'll want you to keep it going. She'll check it when she's back. She'll check every day you didn't write in and want to know where you were." }
        ] },
        { choose: [
          { t: "(Take the pen. Write tomorrow in.)", notes: 3, flag: 'eqx-kimmom-told', then: [
            { n: "She took the pen out of its loop. She turned to tomorrow, past all the blank days, and wrote it in, in her mother's format, because there wasn't any other: the day, the place, the time she'd be home. And then, because it was true and her mother would want the true one, the other place, the one at midnight, under the school. *The Well. Home by 2.*" },
            { n: "Her father watched her write it. He didn't read it. He looked at her hand." },
            { s: 'kim-dad', f: 'neutral', t: "...Good. That's good. She'll check." }
          ] },
          { t: "(Hold it shut. Keep it.)", notes: 2, then: [
            { n: "She held it shut on her knee with both hands, the cat face up. Her father nodded, as if that were also a way of filling it in." }
          ] }
        ] },
        { s: 'kim-dad', f: 'neutral', t: "Home by nine, Solar-ya. She wrote it. I'm only the messenger." },
        { n: "It was ten past seven. He walked her down anyway, slowly, and at the bottom of the steps looked back up the empty path for a moment, at the lanterns, the way you'd look back for someone who always went ahead.", sfx: 'steps-concrete' }
      ], else: [
        { n: "Her mother had bought her a planner." },
        { n: "She was holding it out at the top of the shrine steps when Solar came up them that evening: a small Japanese planner, from the stationer at Paulownia Mall, with a cartoon cat on the cover, round-eyed, holding a pencil. The kind sold to middle school girls. The cicadas were almost gone now; there were only a few left in the trees over the path, slow and hoarse, like the end of a record." }, // Dec 13 2026 (review) (their days are Wed/Sat)
        { s: 'kim-mom', f: 'neutral', t: "It was the only one they had. Don't look at the cat. The cat's not the point." },
        { s: 'kim-mom', f: 'neutral', t: "You had one. I gave you one. At Christmas. A good one, leather. So you could write down where you are. Where is it?" },
        { s: 'solar', f: 'neutral', t: "At home." },
        { s: 'kim-mom', f: 'neutral', t: "Then you need one here." },
        { n: "She made her sit on the top step. She sat beside her with her own planner, the one she'd come through with in her handbag, black, fat with receipts, and opened the cat one on Solar's knee to the current week and put the pen in her hand, the way she'd put a pen in Solar's hand at the kitchen table to sign a permission slip she'd already read twice." },
        { s: 'kim-mom', f: 'neutral', t: "This week. Where are you." }, // Dec 13 2026 (Kat's answers) (rank 2 plays on a Wednesday or a Saturday)
        { s: 'solar', f: 'neutral', t: "School." },
        { s: 'kim-mom', f: 'neutral', t: "Write it down. And after school." },
        { s: 'solar', f: 'neutral', t: "The dorm. Probably. Or—" },
        { s: 'kim-mom', f: 'serious', t: "*Or.* Write down the *or*." },
        { n: "So she wrote it down. Day by day. Her mother read over her shoulder, every word, the way she read the signs. And on the last school day, when Solar's pen stopped at the evening and hovered, her mother put one finger on the page below it, on the bottom of the day, on the empty space after the last line.", sfx: 'scratch' }, // Dec 13 2026 (Kat's answers) (weekday pin)
        { s: 'kim-mom', f: 'serious', t: "And at one in the morning. {|}Where are you at one in the morning, Solar." },
        { n: "The pen stopped." },
        { s: 'kim-mom', f: 'serious', t: "I walked up to that dormitory the other night. At half past twelve. I couldn't sleep. Your father was asleep. I put my coat on and I walked up the hill because I wanted to see your window, I wanted to see the light in it, that's all, I wasn't going to knock." }, // Dec 13 2026 (Kat's answers) (weekday pin)
        { s: 'kim-mom', f: 'serious', t: "And the {_town went red_}." },
        { s: 'kim-mom', f: 'neutral', t: "Everything. The streetlights went off and the sky went the color of the inside of your eyelids, and there were boxes standing in the road where people had been, tall black boxes, and the door of that dormitory was locked, and every light in it was off, and you weren't in it. None of you were in it. I stood on the step in the red and knocked and nobody came." },
        { s: 'kim-mom', f: 'neutral', t: "So I'm asking you. Once. Where are you at one in the morning." },
        { n: "Solar sat on the top step of the shrine with the cat planner on her knee. Her mother's finger was still on the page. It wasn't shaking. Her mother's hands never shook; they went white instead, at the knuckles, and this one was white." },
        { n: "She thought of her mother on the dorm step in the red, alone, knocking. Of the rule Hanni had written on the board in April under Mitsuru's initials: *nobody opens a door in the red.* Of how many voices knocked at that door in the red that weren't the voices they sounded like. Her mother's real one, knocking on it. Nobody opening." },
        { choose: [
          { t: "(Tell her. The Well. Under the school. The red hour. All of it.)", notes: 3, flag: 'eqx-kimmom-told', then: [
            { n: "She told her. Not the worst of it; nobody could have told anyone the worst of it on a shrine step. But the shape. A well under the school that went down where a tower had gone up last year. The red hour that came every night that nobody else in the town was awake for. Going down in it, in twos and threes, with the others. Coming back up." },
            { n: "Her mother listened the way she listened to everything, to the end, without interrupting, her finger still on the page. When Solar stopped, she was quiet for a long time." },
            { s: 'kim-mom', f: 'neutral', t: "...Down. In the middle of the night. Under the school." },
            { s: 'kim-mom', f: 'serious', t: "I told you not to lean on that well. I said it the first week. I said, *I know you, you'll lean on it.*" },
            { s: 'solar', f: 'neutral', t: "I know, Mom." },
            { s: 'kim-mom', f: 'neutral', t: "...Write it down. All of it. Every night you go. What time you go down and what time you come up. I want it in the book." }
          ] },
          { t: "We go up on the roof. The dorm roof. We watch the sky.", notes: 1, then: [
            { s: 'kim-mom', f: 'serious', t: "Mm." },
            { n: "The one syllable. It sat on the step between them like a third person." },
            { s: 'kim-mom', f: 'neutral', t: "I looked at the roof, Solar. In the red. I looked at every window and I looked at the roof." },
            { s: 'kim-mom', f: 'neutral', t: "...Write down *roof*, then. If that's what you want in the book. I'll know what it means. I'll know every time I read it." }
          ] },
          { t: "(Don't say it. Write it. 12:00 — the Well. 2:00 — home.)", notes: 3, flag: 'eqx-kimmom-told', then: [
            { n: "She didn't say it. She put the pen to the bottom of Friday, under her mother's finger, and wrote it, small and neat, in the format of every line above it: the time, the place, the time home. *12:00. The Well (under school). 2:00, home.*", sfx: 'scratch' },
            { n: "Her mother read it. Twice. Her lips moved on the second time." },
            { s: 'kim-mom', f: 'neutral', t: "...The well." },
            { s: 'kim-mom', f: 'serious', t: "The one I told you not {_to lean on_}." },
            { s: 'solar', f: 'happy', t: "It's not leaning, Mom. It's more like climbing." },
            { s: 'kim-mom', f: 'neutral', t: "...Don't be funny. Not now. Write it for every night. Every one. What time you go down and what time you come up." }
          ] }
        ] },
        { n: "Her mother took her finger off the page. She closed her own fat black planner on her knee and put both hands flat on top of it and looked out over the shrine at the town going dark, the river, the roofs, the dorm's light on its hill, and the far school with its courtyard nobody looked at." },
        { s: 'kim-mom', f: 'serious', t: "That girl with the sword told me no. When I asked. Miss Kirijo. I asked to see where you go and she said no, very politely, in three languages, and I've been told no by a nineteen-year-old in three languages, and I let her." },
        { s: 'kim-mom', f: 'neutral', t: "At home I know where you are. Even when I don't. Even when you're lying to me about a retreat, I know which lie it is. I know which friend's house. I know which boy's car. I know which window." },
        { s: 'kim-mom', f: 'sad', t: "Here everyone keeps you. That girl with the sword. The boy with the hat and his book. The tall one with the silver hair who stands at the door. They all know where you are at one in the morning. I'm your mother and I'm a guest. I don't even know what to be afraid of here." },
        { n: "She said it flat, the way she said everything, the way she'd say the price of something. Solar sat beside her and felt it land somewhere under her ribs and stay." },
        { choose: [
          { t: "Then be on the rota. I'll ask Hanni. She'll give you a night.", notes: 3, then: [
            { s: 'kim-mom', f: 'surprised', t: "...The rota." },
            { n: "Hanni's rota. Every door in the household, every night, in Hanni's round careful handwriting on a sheet of paper on the dorm fridge with Mitsuru's initials in the corner: who checked which latch at midnight, who walked who home, who sat up. Solar had watched her mother read it on the first morning, standing at the fridge with her coffee, frowning, the way she read the signs. She'd read it twice." },
            { s: 'solar', f: 'serious', t: "Wednesdays. You'd get the boarding house door. You'd check it's locked at twelve and you don't open it for anybody, even if it's me. Especially if it's me." },
            { s: 'kim-mom', f: 'neutral', t: "...I don't open it for you." },
            { s: 'solar', f: 'serious', t: "That's the rule. Nobody opens a door in the red." },
            { n: "Her mother thought about it. Solar watched her think about it: a woman who'd been told she was a guest, being handed a job. Her mouth did the thing at one corner." },
            { s: 'kim-mom', f: 'neutral', t: "Fine. Wednesdays. Tell the girl I'll want it in writing. And tell her I'll be checking the other doors too. Somebody should." }
          ] },
          { t: "(Write her number in the planner. The first page. In case.)", notes: 2, then: [
            { n: "She turned to the very front of the cat planner, the page for *In case of emergency* with a cartoon cat holding a little first-aid box, and wrote her mother's number in it, the number of the phone Mitsuru had given her, carefully, every digit.", sfx: 'scratch' },
            { n: "Her mother watched her do it. She didn't say anything. She reached over and took the pen and wrote, under it, in her blunt square hand, her own home number. The one in the other life. The landline in the steel-doored apartment on the hill, which rang in a hallway on the other side of every world, which nobody here could ring." },
            { s: 'kim-mom', f: 'neutral', t: "...In case." }
          ] },
          { t: "I'm afraid too, Mom. All the time. I don't know how it ends either.", notes: 3, then: [
            { n: "Her mother turned her head and looked at her. Properly. For a long time, in the last of the light, the way she'd looked at her across a kitchen table over a thermometer when she was eleven and had the flu and was pretending not to." },
            { s: 'kim-mom', f: 'neutral', t: "...Good." },
            { s: 'solar', f: 'surprised', t: "Good?" },
            { s: 'kim-mom', f: 'neutral', t: "That's the truth. And you're afraid. Good. Then you'll be careful. The ones who aren't afraid lean on wells." }, // Dec 13 2026 (review) (the 'roof' answer above is a lie; 'twice' held on one path)
            { n: "She put her hand on Solar's knee. Briefly; her mother was not a woman who left her hand anywhere for long. But she put it there, flat, heavy, and Solar felt the weight of it through her skirt for a long time after it had gone." }
          ] }
        ] },
        { place: 'Naganaki Shrine · Grounds', time: 'Evening', bg: 'naganaki-shrine-night', music: 'eerie', soft: true },
        { n: "The lanterns came on. Her mother watched them, one by one, all the way down the path." },
        { s: 'kim-mom', f: 'neutral', t: "I waited for you today. Outside the school. At the gate. I wanted to walk you home. You'd gone out the back with the girl with the headband." },
        { s: 'kim-mom', f: 'neutral', t: "Twenty minutes. {|}I stood at that gate for twenty minutes." },
        { s: 'kim-mom', f: 'neutral', t: "I've never waited twenty minutes for anyone in my life. Not your father. Not the bank. Not a doctor. I'd have left at five and called you from the car to say I'd left." },
        { n: "She laughed. Short. At herself." },
        { s: 'kim-mom', f: 'neutral', t: "Mrs. Oka says it's good for me. Waiting. She says I should practice. She says a mother who never waits misses half of everything. She's probably right. She's annoyingly right about most things, that woman. She knew how I take my tea." },
        { n: "The back of Solar's neck went cold. All of it, at once, from the hairline down, the way it went cold on the dorm stairs when the hour came." },
        { n: "She didn't know why. It was a nice thing. A landlady telling a mother to slow down. It was the nicest thing in the world, and every hair on her arms had stood up, and she sat very still on the step so her mother wouldn't see them." },
        { s: 'kim-dad', f: 'happy', t: "{^There you are^}! Both of you! I've been up and down twice. Soyeon, you said the top. This isn't the top. There's a top above the top." },
        { n: "Her father came up the last steps out of breath, in his fleece, with two cans of vending-machine coffee and Solar's school bag, which she'd left at the dorm, which he'd fetched, for reasons he didn't explain. He gave everyone a coffee. He sat down on Solar's other side with a groan.", sfx: 'can' },
        { s: 'kim-dad', f: 'happy', t: "Give me your phone, Solar-ya. The red one. The funny one. I want a picture. The two of you. On the step. With the lanterns." },
        { s: 'kim-mom', f: 'neutral', t: "No." },
        { s: 'kim-dad', f: 'happy', t: "Yes. One. I don't have the camcorder. I always have the camcorder. Every New Year. I've got eighteen New Years of the two of you on tape and you hate every one." },
        { n: "So Solar gave him the phone. The dark red flip phone she'd woken up holding in April, that nobody else in the household had, that took pictures through a lens the size of a lentil. Her father held it out at arm's length and squinted at the little screen and backed down two steps to get them both in, and her mother sat bolt upright beside her with the planner on her knee and refused, absolutely, to smile." },
        { s: 'kim-dad', f: 'neutral', t: "Soyeon. {|}Smile." },
        { s: 'kim-mom', f: 'neutral', t: "I am smiling." },
        { s: 'kim-dad', f: 'neutral', t: "That's your bank face." },
        { n: "And at the very last second, as his thumb went down, her mother leaned in. Sideways. Her shoulder into Solar's shoulder, her head tipping an inch toward her daughter's, and her mouth went, despite everything, despite herself, at one corner." },
        { flag: 'eqx-kim-photo' },
        // CG: eqx-kim-step — a small dark-red flip phone's screen held up at the bottom of lantern-lit shrine steps at dusk, on it a girl and her mother sitting close on the top step, the mother upright with a planner on her knee, just beginning to lean in and smile.
        { cg: 'eqx-kim-step' },
        { n: "He brought the phone back up the steps and showed them. The little screen. The two of them on the top step in the lantern light, grainy, a little blurred at the edge from his hand: Solar looking at the camera, and her mother leaning in, beginning to smile, her face turned a little toward her daughter, both of them facing him." },
        { s: 'kim-dad', f: 'happy', t: "*Look* at that. Look at that. Great blessing." },
        { s: 'kim-mom', f: 'neutral', t: "Delete it." },
        { s: 'kim-dad', f: 'happy', t: "I will never delete it. I'll get it printed. I'll put it on the fridge at the boarding house." },
        { n: "Her mother took the cat planner off Solar's knee. She opened it to the twenty-third, the Thursday, and took the pen, and wrote in it herself, in her own blunt square hand, pressing hard, in the format of every line above it.", sfx: 'scratch' }, // Dec 13 2026 (Kat's answers) (on 9/22 the twenty-third is tomorrow)
        { cg: null },
        { n: "*Thurs. 23. Moon. Park. Home by 9. I'll check.*" },
        { n: "She gave the planner back. She closed Solar's fingers round it." },
        { s: 'kim-mom', f: 'neutral', t: "Home by nine. Not a minute after. I'll be standing at that door." },
        { n: "Solar held it. She looked at the date. She didn't know what she was looking for in it." },
        { s: 'solar', f: 'neutral', t: "...Nine. Okay, Mom." },
        { s: 'kim-mom', f: 'neutral', t: "Mm. Don't lose it. It was the only one with any pages left that wasn't a rabbit." },
        { n: "She stood up and went ahead down the steps, as she always did, into the lantern light, and at the bottom, under the torii, turned round, and folded her arms, and waited.", sfx: 'steps-concrete' }
      ] }
    ] },

    { after: '10/13', title: '3: don’t wait up', place: 'Naganaki Shrine · Grounds', time: 'Evening', music: 'tender', scene: [
      { bg: 'naganaki-shrine-autumn' },
      { ifEvent: 'eqx-1122', then: [
        // Played after the mothers are brought back: she asked him to hang a plaque for her.
        { n: "Late in the year at Naganaki Shrine, the maples bare over the path, frost on the water basin's lip in the evening. Her father was at the rack of wooden prayer plaques in his fleece and a scarf someone had wound round him twice, with two plaques in his hand." }, // Dec 13 2026 (review) (this branch can play in December or later)
        { s: 'kim-dad', f: 'neutral', t: "She asked me to hang one for her. She can't come out after dark yet. She sits up in the lamp light with her back to the wall. I sit on the floor. We're very comfortable. She says I snore. I say I'm on guard." },
        { s: 'kim-dad', f: 'neutral', t: "She wrote it herself. She wouldn't let me read it. Then she gave it to me and turned it over so I could." },
        { n: "He turned it over now, for Solar. Her mother's blunt square hand, in marker, smaller than it used to be, as if she'd had to think about every stroke." },
        { n: "*Where was I.*" },
        { n: "No question mark. Her mother never used question marks on things she wanted answered." },
        { s: 'kim-dad', f: 'sad', t: "She doesn't remember. Any of it. The park. The bridge. The two months. She remembers the long table and then she remembers the hospital in Tatsumi, and a nurse with cold hands, and in between there's nothing, and she hates it, Solar-ya. She hates it more than anything that happened in it. She hates not having it written down." },
        { s: 'kim-dad', f: 'neutral', t: "And she doesn't remember the story. The tiger one. The one she did the voice for. She asked me if she ever told it to you. I said every night. She didn't believe me." },
        { choose: [
          { t: "(Hang it for her. Facing out.)", notes: 3, then: [
            { n: "She took it from him and hung it on the rack herself, on a hook at the front, facing out, the way her mother would have wanted it, where anybody walking past could read it and wonder.", sfx: 'tap' },
            { s: 'kim-dad', f: 'neutral', t: "...She'll ask me if it's facing out. I'll say yes. Good." }
          ] },
          { t: "(Write an answer on the back. The truth. Then hang it.)", notes: 3, then: [
            { n: "She took the marker from him. She turned the plaque over and wrote on the back, under nothing, in her own hand, in Korean, small: *With us. Underneath. We came and got you. Home by 9.*" },
            { n: "Her father read it upside down. He didn't say anything. He took the plaque from her, gently, and hung it on the rack with that side out, and stood looking at it for a long time with his hands in his fleece pockets." }
          ] },
          { t: "(Give it back to him. She should hang it herself, when she can.)", notes: 2, then: [
            { n: "She closed his fingers round it. He looked at it, and at her, and nodded, slowly, and put it inside his fleece against his chest, where it made a square shape over his heart." },
            { s: 'kim-dad', f: 'neutral', t: "When she can. Yes. She'll want to read all the other ones first anyway." }
          ] }
        ] },
        { s: 'kim-dad', f: 'neutral', t: "I'm writing one too. Can you read me the rules? I used to know them. She used to read them to me." },
        { n: "So she read him the rules, by the rack, in the frost, every word, and he wrote his plaque the way they said, and hung it beside her mother's, and wouldn't let Solar see it. On the way down he took the steps very slowly, and at the bottom he stopped under the torii and looked back up the path, and said, to nobody, cheerfully, *what took you so long*, and walked her home." }
      ], else: [
        { n: "Her father was reading every sign." },
        { n: "Autumn had come down on Naganaki Shrine all at once. The maples over the path had gone red in a week and the wind off the sea was taking them, a few at a time, so that they came down through the lantern light as the lanterns came on, slowly, turning. The air smelled of cold stone and woodsmoke and something sweet from the amulet stall where the old woman was roasting gingko nuts in a pan." }, // Dec 13 2026 (review) (this branch can play into November)
        { n: "And her father, in his gray fleece with the collar up, with his reading glasses on the end of his nose, was standing in front of the board at the bottom of the steps with the shrine's history on it, reading it. Out loud. Under his breath, in Korean, every word, his finger moving along under the lines." },
        { n: "He had never read a sign in his life. In every museum and temple and rest stop of every holiday in that life, her mother had read every sign, and her father had stood behind her eating something and reading none." },
        { n: "He finished the board. He moved to the water basin and read the placard about which hand to wash first. He washed them in the order it said. Then he saw Solar on the path, and his whole face went up at once, the way it did." },
        { s: 'kim-dad', f: 'happy', t: "{^Solar-ya^}! I'm doing the signs. Look at me. Every one. Your mother would faint." },
        { s: 'kim-dad', f: 'neutral', t: "I come Wednesdays and Saturdays. Her days. I do them all, top to bottom. I'm writing them down for her. So she doesn't have to do them again when she's back. She hates to miss a sign." },
        { n: "He had a notebook in his fleece pocket, a cheap one, the corners gone soft. Pages of it. The shrine's history, the rules for the fortunes, the laminated notice about the crows, copied out slowly in his round careful Korean, with notes in the margins. *She'd disagree with this.* *Ask her.*" },
        { n: "He had her car keys in his other hand. He hadn't put them down, Jungwon had told Solar, since the twenty-fourth. He turned them over and over without looking at them, the little enamel Samoyed with its chipped ear going round and round between his fingers." },
        { ifEvent: 'eqx-fathers-go', then: [
          { s: 'kim-dad', f: 'neutral', t: "I've stopped the stations. I told you. I'm done with exits. She's not ahead. She was never ahead." },
          { ifEvent: 'eqx-1023', then: [
            { s: 'kim-dad', f: 'serious', t: "I saw. On those steps. Going down. I saw the vest. I know whose vest. Your mother had that vest for eleven years, I bought it in a sale, she said it made her look like a mailbox." },
            { s: 'kim-dad', f: 'neutral', t: "So I come and read the signs. I don't know what else to do with Wednesdays. I'm not a man who knows what to do with a Wednesday. She always did that." }
          ] }
        ], else: [
          { s: 'kim-dad', f: 'neutral', t: "Nineteen stations so far. Today was nineteen. A little one, with a noodle stand by the exit. Jungwon keeps the list. I did the exits by day and now I do the signs by night. Very busy man." },
          { s: 'kim-dad', f: 'happy', t: "She'll be furious. She'll say a hundred and twelve stations, Jaeseok, honestly, and you've read the *crow* notice?" }
        ] },
        { choose: [
          { t: "Read me one, Appa. Your favorite.", notes: 3, then: [
            { s: 'kim-dad', f: 'happy', t: "{^My favorite^}!" },
            { n: "He flipped through the notebook. He found it. He cleared his throat, and read to her, in the lantern light, with enormous seriousness, the entire rule for the wooden prayer plaques: where to buy one, how much, which side to write on, not to write anything rude, to hang it with the string facing in.", sfx: 'page' },
            { s: 'kim-dad', f: 'neutral', t: "...That's the one. *Nothing rude.* She'd like that. She thinks most things are rude." }
          ] },
          { t: "(Read the next one with him. Out loud. Together.)", notes: 3, then: [
            { n: "She came and stood beside him at the next sign, the rules for the fortunes, and read it aloud with him, in two languages at once, him in Korean, slow, and her in the Japanese on the board, a beat ahead, so that it came out of the two of them like a round, and the old woman at the gingko pan looked up and smiled with no teeth." }
          ] },
          { t: "You don't have to read them all, Appa.", notes: 2, then: [
            { s: 'kim-dad', f: 'neutral', t: "No. I know. Nobody makes me." },
            { s: 'kim-dad', f: 'sad', t: "That's what's wrong with it. Nobody's making me. She always made me. I'd stand behind her and complain. I liked it. I didn't know I liked it. I'm a very slow learner, Solar-ya." }
          ] }
        ] },
        { place: 'Naganaki Shrine · Grounds', time: 'Evening', bg: 'naganaki-amulet-stall', music: 'tender', soft: true },
        { n: "He wanted to write a plaque. That was why he'd been reading the rule so carefully. He bought one from the old woman at the stall, a small wooden board shaped like a house, with a horse painted on the front, five hundred yen, and a marker, and stood at the little writing shelf by the rack with the marker uncapped and his glasses on, looking at the blank side." },
        { s: 'kim-dad', f: 'neutral', t: "What do I write? For her. You're good with words. You're the vice president." },
        { s: 'kim-dad', f: 'flustered', t: "...Sorry. Sorry. You don't like that." },
        { choose: [
          { t: "Write: come home.", notes: 2, then: [
            { s: 'kim-dad', f: 'neutral', t: "Come home. Yes. Plain. She likes plain." },
            { n: "He wrote it. Slowly. In big round letters that took up the whole board. *Come home, Soyeon.* Then, after a second, smaller, in the corner, so she'd know who it was from: *(J.)*", sfx: 'scratch' }
          ] },
          { t: "Write what she'd say. What took you so long.", notes: 3, then: [
            { n: "He laughed. It came out of him so suddenly that the old woman at the stall dropped a gingko nut." },
            { s: 'kim-dad', f: 'happy', t: "*What took you so long.* Yes. Yes. That's it. Then when she reads it she'll be annoyed, and she'll say *that's my line*, and she'll be right." },
            { n: "He wrote it, in big round letters, grinning, and then sat looking at it for a while with the grin still on his face and something else underneath it, and didn't move to hang it." }
          ] },
          { t: "(Let him write it himself. Don't look.)", notes: 3, then: [
            { n: "She turned away and looked at the trees while he wrote. It took him a long time. She heard the marker squeak, and stop, and squeak. When he hung it on the rack he did it with the writing facing in, the way the rule said, so nobody would see." },
            { s: 'kim-dad', f: 'neutral', t: "...Private. Between me and her. And the gods, I suppose. They can read Korean, can they? Here?" },
            { s: 'solar', f: 'neutral', t: "Everybody reads everything here." },
            { s: 'kim-dad', f: 'neutral', t: "Good. Then they'll know what to do." }
          ] }
        ] },
        { place: 'Naganaki Shrine · The Plaque Rack', time: 'Evening', bg: 'eqx-ema-rack-night', music: 'eerie', soft: true },
        // BG: naganaki-ema-rack-night — a wooden rack crowded with hundreds of small house-shaped prayer plaques at a shrine at night, red maple leaves caught among them, one paper lantern lighting them from below, the strings knocking softly in the wind.
        { n: "The rack was by the stall: a long wooden frame with hooks, and on the hooks hundreds of plaques, layered three and four deep, all the little wooden houses with their horses, knocking together softly in the wind off the sea with a sound like someone tapping a pencil on a desk. Wishes in every hand. Exams, babies, a job in Osaka, a cat that had got out. Red leaves caught between them.", sfx: 'tap' },
        { n: "Her father went along it looking for a hook. Solar went the other way, to help, holding the lantern the old woman had lent them, low, so its light came up from under the plaques." },
        { n: "That was how she saw it." },
        { n: "Halfway along. At the front, at eye height, on its own hook. New; the wood was pale, the string still white, not yet gone gray in the weather like the others. Facing out." },
        { n: "Korean. Black marker. A blunt square hand, pressed so hard into the soft wood that the letters had sunk." },
        { n: "*Rice in the cooker. Don't wait up. — Mom*" },
        { flag: 'eqx-kim-ema-seen' }, // Dec 13 2026 (Kat's answers) (records that Solar found the plaque in rank 3)
        { n: "Solar stood very still with the lantern in her hand." },
        { n: "She knew it. She'd read it before, on the other side of the world, on a sticky note on a steel door. On a Saturday night in June in the Well, at a door that was the Kims' front door, with the doorbell lit, she'd read it on a yellow square of paper stuck at eye height, and two boys behind her had both known that kitchen. She'd read it a hundred times on the real one at home. Her mother wrote it on every note she ever left, word for word, so often it had stopped being words." },
        { n: "The wood was pale. The marker hadn't faded. It hadn't rained since Tuesday." },
        { n: "Somebody had hung it this week." },
        { n: "Her father was ten plaques along with his own in his hand, holding it up to a hook, saying *here, this one's free, is this one facing the right way, Solar-ya, you'll have to tell me*, and he hadn't seen. He was looking at his own. In a second he'd look up and along the rack for her, the way he always looked for where she was." },
        { choose: [
          { t: "(Turn it to face the wall before he looks.)", notes: 2, flag: 'eqx-kim-ema-turned', then: [
            { n: "She reached out and turned it. Just turned it, on its string, so the blank side faced out and the words faced the rack, among the hundreds, where nobody would read them." },
            { n: "The wood was warm. Not lantern-warm. Warm the way a chair is warm. She took her hand away and wiped it on her skirt without meaning to, twice, and then once more." },
            { s: 'kim-dad', f: 'neutral', t: "Solar-ya? {|}Is this facing the right way?" },
            { s: 'solar', f: 'happy', t: "It's right, Appa. It's perfect." }
          ] },
          { t: "(Take it down. Put it in your pocket. Keep it.)", notes: 3, flag: 'eqx-kim-ema-kept', then: [
            { n: "She lifted it off the hook. It came off too easily, as if the string had only been waiting to be lifted. She put it in her coat pocket, against her hip, where she'd know if anything went near it." },
            { n: "It was warm through the lining. Not lantern-warm. It stayed warm all the way home. When she took it out that night in her room with the light on, it was cold, and the marker had gone gray, and the wood was weathered as if it had hung out there for years." },
            { s: 'kim-dad', f: 'neutral', t: "Solar-ya? {|}Is this facing the right way?" },
            { s: 'solar', f: 'happy', t: "It's right, Appa. It's perfect." }
          ] },
          { t: "Appa. Come and look.", notes: 2, flag: 'eqx-kim-ema-shown', then: [
            { n: "He came. He came along the rack with his own plaque still in his hand and stood beside her, and she held the lantern up, and he read it." },
            { n: "His face did everything at once. She'd never seen a face do that. It lit and fell and lit, like a bulb going." },
            { s: 'kim-dad', f: 'surprised', t: "...That's her. That's her hand. That's what she writes. That's what she always writes. *Rice in the cooker.* Every note for twenty years." },
            { ifEvent: 'eqx-1023', then: [
              { s: 'kim-dad', f: 'sad', t: "...But she can't have. She's— I saw. On the steps. She's underneath. She can't have come up here and hung—" },
              { n: "He stopped. He looked at it for a long time. He didn't touch it." },
              { s: 'kim-dad', f: 'neutral', t: "...Leave it. Leave it there. Facing out. She'd want it facing out. Whoever wrote it." }
            ], else: [
              { s: 'kim-dad', f: 'happy', t: "{~She's been here~}. She's been *here*, Solar-ya, she came this way, she's— she's ahead. I told you. She always goes ahead. And she leaves a note. *Don't wait up.* She always says don't wait up. I always wait up." },
              { n: "He put his hand on it, flat, on the words, the way you'd put your hand on a door to feel if anyone was behind it. Solar watched his hand. The wood was warm under it, she could see that it was, from the way his fingers curled; warm the way a chair is warm. He didn't notice. He was smiling with his whole face." },
              { s: 'kim-dad', f: 'neutral', t: "I'm going to wait up. She'll be so annoyed." }
            ] }
          ] }
        ] },
        { ifFlag: 'eqx-kim-photo', then: [
          { place: 'Naganaki Shrine · Grounds', time: 'Evening', bg: 'naganaki-shrine-night', music: 'night', soft: true },
          { n: "On the top step, afterward, with his plaque hung and the lanterns all lit, her father held out his hand." },
          { s: 'kim-dad', f: 'neutral', t: "Show me the picture. The one on the step. I want to see her face. I've been trying to remember it exactly and I keep getting the nose wrong." },
          { n: "Solar opened the phone. The dark red one, warm from her pocket. She went to the pictures. She knew it before she got there; her thumb knew, it didn't want to press.", sfx: 'click' },
          { n: "The two of them on the top step in the lantern light. Grainy, blurred at the edge from his hand. Solar, looking at the camera." },
          { n: "And beside her, her mother. Turned round. Not leaning in; turned away, all the way, her back to the lens, as if at the last second she'd heard her name called from the trees behind them and twisted round on the step to look. Her face was gone. There was only the back of her: the blunt black hair, the navy vest she hadn't been wearing that night, and at the small of her back, tied over the vest, the strings of a white apron in a hard double knot." },
          { cg: 'eqx-turned-round' },
          { n: "The knot sat on a line. A thin dark line, straight down the vest from the collar. On a screen the size of a matchbox, in the grain, it could have been anything. A crease. A flaw in the lens." },
          { s: 'kim-dad', f: 'neutral', t: "...Oh. She turned round." },
          { s: 'kim-dad', f: 'happy', t: "She always does that. Every photo. The last second. Eighteen New Years and she turned round in every one. I never got her face. I always thought I'd get it the next year." },
          { n: "He didn't see the line. Solar watched him not see it. Or it wasn't there for him; she couldn't tell, and she would lie awake that night trying to decide which was worse." },
          { s: 'kim-dad', f: 'neutral', t: "Send it to me. On the funny phone. Can it send things? I'll keep it anyway. She'll hate it. That's how I'll know it's her." },
          // CG: eqx-turned-round — a dark-red flip phone's tiny screen in a man's large hand at night under shrine lanterns; on it a grainy photo of a girl on a step beside a woman turned completely away from the camera, a navy vest, white apron strings knotted at the small of her back over a thin dark line.
          { n: "She closed the phone. She said it wouldn't send. It was true; nothing ever sent from it but the things it chose. He nodded, unsurprised, as if that were how all phones worked for him." },
          { cg: null },
        ] },
        { place: 'Naganaki Shrine · Steps', time: 'Night', bg: 'naganaki-shrine-night', music: 'night', soft: true },
        { n: "He walked her down. Slowly. One step at a time, his hand on the rail and her arm through his, the leaves coming down past them through the lantern light.", sfx: 'steps-concrete' },
        { s: 'kim-dad', f: 'neutral', t: "I've still got it, you know. {|}The paper. From when I met her." },
        { n: "He took his wallet out on the step, halfway down, and out of the wallet, from behind his ID card, a slip of paper so old it had gone soft as cloth. A receipt, from a coffee shop that had closed before Solar was born. On the back, in pencil, in a young man's round hand: *Han Soyeon.*" },
        { s: 'kim-dad', f: 'neutral', t: "She told me her name like a warning label. Like I should write it down. So I did. Right there at the table, on the receipt. She watched me do it. She said, *you're actually writing it down*. I said, you told me to." },
        { s: 'kim-dad', f: 'happy', t: "She said nobody had ever done what she told them before. I think that's why she married me. I'm very good at being told." },
        { n: "He put it back behind the ID card, carefully, the way you'd put a pressed flower back in a book." },
        { s: 'kim-dad', f: 'neutral', t: "...I'd like to be told something. Anything. I'd like her to tell me I parked wrong." },
        { n: "At the bottom of the steps he stopped, as he always stopped now, and turned, and looked back up the path at the lanterns and the falling leaves and the rack of plaques at the top knocking softly in the wind, the way you'd look back for someone who always went ahead and was always waiting at the bottom." },
        { n: "There was nobody at the bottom. He knew. He put his hands in his fleece pockets, the keys in one, and looked at the empty gravel under the torii where she'd have been standing with her arms folded.", sfx: 'metal' },
        { s: 'kim-dad', f: 'neutral', t: "Tell the dog I'm coming. That's what I always say. When I'm away. *Tell the dog I'm coming, he likes to know.*" },
        { s: 'kim-dad', f: 'sad', t: "I say it to him every morning now. At your door. *She's coming, she's only late.* He looks at me exactly the way she does. He's counted the days. He knows it's too many." }, // Dec 29 2026 (Kat): bring nana
        { n: "He said it to the gravel. Then he took Solar's arm again, cheerfully, and walked her home along the river street, past the boarding house gate with its lamp and the persimmon tree heavy and orange over the wall, where someone in the kitchen was humming, and he didn't look at the gate, and she didn't either, all the way up the hill." }
      ] }
    ] },

    { after: '10/27', title: '4: does your mother know', place: 'Naganaki Shrine · Grounds', time: 'Evening', music: 'tender', scene: [
      // Mrs. Kim's turn, led from where she isn't (or, played late, from her armchair): her question to Kubo on the road in
      // September, answered by a letter to his mother.
      { bg: 'naganaki-shrine-autumn' },
      { n: "Her father had bought a letter set." },
      { n: "He had it open on the little writing shelf by the plaque rack, under the one lantern, in the last of a cold blue evening: a pad of pale cream paper printed with maple leaves in one corner, and six envelopes to match, and a ballpoint from the konbini still in its plastic. The maples over the path had gone past red now into brown, and the wind off the sea was taking them, and every so often one came down onto the shelf and he moved it off the paper with one finger, carefully, the way you'd move a sleeping insect." }, // Dec 13 2026 (review) (rank 4 can play in November or later)
      { s: 'kim-dad', f: 'neutral', t: "It was the only one without a cat. They had cats, rabbits, and a bear in a hat. This one has leaves. She'd say leaves are a cop-out." },
      { n: "He had an index card too, propped against the lantern. An address, in Mitsuru's handwriting, small and upright and very clear. A town in Kochi. A woman's name, and *Kubo* in front of it." },
      { ifEvent: 'eqx-1122', then: [
        { s: 'kim-dad', f: 'neutral', t: "She asked where he was. Kubo. On her second night home. Sitting up in the armchair. *Where's the boy with the earpiece. He's supposed to be on the door.*" },
        { s: 'kim-dad', f: 'sad', t: "She doesn't remember the bridge. She doesn't remember anything from the park to the hospital. So I had to tell her. I did it badly. I've never told her anything she didn't already know." },
        { s: 'kim-dad', f: 'neutral', t: "She sat for a long time. Then she said, *did anybody write to his mother.* And nobody had. So she sent me to get the address, and then she sent me out of the room so she could cry without me watching, and I sat on the stairs." },
        { s: 'kim-dad', f: 'neutral', t: "She wants to read it before it goes. I'm to bring it back. She'll read it at two in the morning, when she's not tired." }
      ], else: [
        { s: 'kim-dad', f: 'neutral', t: "Kubo. The young one. With the earpiece that kept falling out. His mother." },
        { s: 'kim-dad', f: 'neutral', t: "I asked Miss Kirijo for the address. She looked at me for a long time and then she wrote it down. She has very nice handwriting for a girl who says no in three languages." },
        { s: 'kim-dad', f: 'neutral', t: "Soyeon asked him. On the road home, the first night. *Does your mother know where you are?* He said his mother thinks he sells insurance in Okayama. And she said, *call her*." },
        { s: 'kim-dad', f: 'sad', t: "He didn't. I know he didn't. He said *yes, ma'am* exactly the way you say it, Solar-ya, when you're not going to." }
      ] },
      { s: 'kim-dad', f: 'neutral', t: "The Group told her it was a car. On the expressway outside Okayama, on his way to see a client. They kept his story for him. Wasn't that nice of them. Wasn't that terrible." },
      { s: 'kim-dad', f: 'serious', t: "Soyeon would make me write. She'd stand over me with her arms folded. She'd say, *Jaeseok, his mother doesn't know where he was. That's the whole thing. That's the worst thing. Not knowing where.*" },
      { s: 'kim-dad', f: 'neutral', t: "So I'm writing. Only I can't write Japanese. I can't even read the leaves. And you can write everything here." },
      { n: "Solar had been on the bridge. She had seen Kubo put his hand up, the way you'd stop traffic, and heard him say *ma'am, ma'am, behind me, please* to her mother, to Mrs. Kim, to whichever of them was nearest; and she'd seen what came out of the air and took him by the wrists. She'd made herself not remember the rest of it so many times that it came now as a blank with edges, like the place on a wall where a picture has hung." },
      { n: "She took the pen out of its plastic. It was cold. Her father pulled the pad over in front of her on the shelf and stood at her shoulder with his reading glasses on, the way her mother stood over her with a permission slip." },
      { s: 'kim-dad', f: 'neutral', t: "How do you start? To a stranger? I've only ever written to the bank and to her." },
      { choose: [
        { t: "Dear Mrs. Kubo.", notes: 2, then: [
          { s: 'kim-dad', f: 'neutral', t: "Dear Mrs. Kubo. Yes. Plain. She likes plain." },
          { n: "She wrote it. The pen skipped on the first stroke in the cold and she went over it.", sfx: 'scratch' }
        ] },
        { t: "Start with the Kit Kat.", notes: 3, then: [
          { n: "Her father laughed. Short, surprised, through his nose, and then not laughing." },
          { s: 'kim-dad', f: 'neutral', t: "The purple one. He ate it walking. He wasn't supposed to take anything from the families. He said *thank you, sir* with his mouth full." },
          { s: 'kim-dad', f: 'neutral', t: "...Yes. Start with that. That's how I met him. You start with how you met somebody." }
        ] },
        { t: "(Let him start it. Write down what he says.)", notes: 3, then: [
          { n: "She waited with the pen over the paper. He took his glasses off and put them on again. Then he said it, slowly, in Korean, and she put it into the other language as he went, a beat behind, the way you'd read a sign aloud for someone." }, // Dec 13 2026 (review) (reading signs together is one rank-3 choice, on one branch)
          { s: 'kim-dad', f: 'neutral', t: "...Dear Mrs. Kubo. You don't know me. I'm the man who gave your son a Kit Kat." }
        ] }
      ] },
      { s: 'kim-dad', f: 'neutral', t: "Now the hard part. What do we tell her." },
      { s: 'kim-dad', f: 'sad', t: "The Group says a car. If I write that it wasn't a car, she'll want to know what it was. And nobody can tell her what it was. I was there and I can't tell you what it was." },
      { choose: [
        { t: "(Write where he was. The town. The bridge. The three women he walked home. As gently as it goes.)", notes: 3, flag: 'eqx-kim-letter-where', then: [
          { n: "So she wrote where he was. Not what took him; nobody could have written that, and her father didn't ask her to. Where. A town by the sea with a monorail and a shrine on a hill. A wooden boarding house with a persimmon tree. Three mothers who weren't from here, whose families had asked the Group to keep them safe. A bridge over the water on the night of the harvest moon." },
          { n: "*He was walking my wife home,* she wrote, in her father's words, a beat behind him. *When it happened, he stood in front of her. He held his hand up. He said, behind me, please. He said ma'am. He had very good manners. Somebody taught him those.*", sfx: 'scratch' },
          { n: "*He told my wife you thought he sold insurance. My wife told him to call you. I don't think he did. I am sorry. She would want me to tell you where he was, because she thinks the worst thing for a mother is not knowing where. So: he was here. He was on the door. He was good at it.*" },
          { s: 'kim-dad', f: 'sad', t: "...Is that too much? For a stranger? She doesn't know me. I'm a man from nowhere telling her the Group lied." },
          { s: 'solar', f: 'serious', t: "It's where {_he was, Appa_}." },
          { s: 'kim-dad', f: 'neutral', t: "Yes. It's where he was. Soyeon would say you can't take where back." }
        ] },
        { t: "(Keep the Group's story. Write what he was like instead.)", notes: 2, flag: 'eqx-kim-letter-kept', then: [
          { n: "She left the car on the expressway where the Group had put it. She wrote round it. Her father talked and she wrote, a beat behind." },
          { n: "*I met your son in August. He was very kind to my family while we were far from home. He took a Kit Kat from me when he wasn't supposed to, and ate it walking, and said thank you, sir, with his mouth full. His earpiece fell out every time he bowed. My wife asked him if you knew where he was. He said yes, ma'am. I think he wanted you not to worry. I think that's why he told you insurance.*" },
          { n: "*He had very good manners. Somebody taught him those. I wanted you to know they worked.*" },
          { s: 'kim-dad', f: 'neutral', t: "...It's not where he was." },
          { s: 'solar', f: 'serious', t: "It's who he was." },
          { s: 'kim-dad', f: 'sad', t: "Soyeon would say that's the coward's letter. She'd be right. I'd still send it. I'm not her. I'm the one who gave him the Kit Kat." }
        ] },
        { t: "It's your letter, Appa. You decide what she knows.", notes: 3, flag: 'eqx-kim-letter-his', then: [
          { n: "Her father looked at her over his glasses. Then at the paper. Then at the index card in Mitsuru's hand, propped against the lantern, with the woman's name on it." },
          { s: 'kim-dad', f: 'neutral', t: "...I've never decided what anybody knows. She does that. I just know things and then she tells me what I know." },
          { n: "He stood there a long time. A leaf came down onto the paper and he didn't move it." },
          { s: 'kim-dad', f: 'serious', t: "Both. Write both. Write: *Your son told you he sold insurance. He didn't. He walked my wife home every night for a month. He stood in front of her. I don't know what to call what happened after, so I won't call it anything. I gave him a Kit Kat once and he said thank you, sir, with his mouth full. Somebody taught him those manners. I wanted you to know where he was.*" },
          { n: "She wrote it, all of it, a beat behind him. He watched every stroke. At the end he took the pen from her and signed it himself, in Korean, slowly, in his round careful hand, under her neat Japanese, and then, after a second, smaller, the way he signed the bottom of anything: *(J.)*", sfx: 'scratch' },
          { s: 'kim-dad', f: 'neutral', t: "I decided that. Did you see? I decided that one by myself. She'll be so annoyed she missed it." }
        ] }
      ] },
      { ifFlag: 'eqx-asked-parents-hoax', then: [
        { s: 'kim-dad', f: 'neutral', t: "You asked us to stay. On the step. I keep thinking about that yes. She never says anything fast but *no*, except to you." } // Dec 13 2026 (review) (rank 1 can play after September, and its late version has no Mrs. Kim to say yes)
      ], else: [
        { ifChoice: { 'asks.parents-hoax': 'yes' }, then: [
          { s: 'kim-dad', f: 'neutral', t: "You said you'd get in the car. I've still got her keys. When she's back I'll give her the keys and you'll get in the back where she can see you. That's the plan. It isn't my plan. It's hers. I'm holding it for her, like the keys." }
        ], else: [
          { ifChoice: { 'asks.parents-hoax': 'choose' }, then: [
            { s: 'kim-dad', f: 'neutral', t: "You said you'd pick it. The car. I keep the engine running. I've decided I'm very good at idling. It's the one thing I was always better at than her." }
          ], else: [
            { s: 'kim-dad', f: 'neutral', t: "You said you're not going back to being her. The vice president. I keep thinking Soyeon would say you were never her; you were always you being the vice president, badly, with your tie crooked. She'd have a better word. I haven't got her words." }
          ] }
        ] }
      ] },
      { place: 'Naganaki Shrine · The Plaque Rack', time: 'Evening', bg: 'naganaki-shrine-night', music: 'eerie', soft: true },
      { n: "He folded the letter in three, the way the woman at the stationer had shown him with her hands, and put it in its envelope, and Solar wrote the address from the card in her best characters while he held the lantern. The rack of plaques knocked in the wind behind them, softly, all those little wooden houses on their strings, like somebody tapping a pencil.", sfx: 'tap' },
      { ifFlag: 'eqx-kim-ema-kept', then: [
        { n: "She didn't look along the rack. She knew there was nothing there to see. The plaque in her mother's hand was in Solar's desk drawer at the dorm, under her socks, gone gray. She checked it every morning. It was always where she'd left it, and always cold, and she'd started to understand that checking was the point: that it was waiting for her to stop." }
      ], else: [
        { ifFlag: 'eqx-kim-ema-turned', then: [
          { n: "She looked along the rack before she could stop herself. Halfway, at eye height, on its own hook. Facing out." },
          { n: "She'd turned it to the wall herself. Somebody had turned it back. *Rice in the cooker. Don't wait up. — Mom.* The wood still pale. The string still white. Every other plaque on the rack gone a shade grayer in the rain, and that one exactly as new as the night she'd found it." }, // Dec 13 2026 (review) (the gap since rank 3 varies)
          { n: "Her father was writing the stamp amount on the back of his hand so he'd remember. She reached past him and turned it to the wall again. It was warm. She wiped her hand on her coat, and then again, and didn't tell him." }
        ], else: [
          { ifFlag: 'eqx-kim-ema-seen', then: [ // Dec 13 2026 (Kat's answers) (only if she found the plaque in rank 3; a late rank 3 never showed it)
            { n: "She looked along the rack before she could stop herself. Halfway, at eye height. It was still there, facing out, *Rice in the cooker. Don't wait up. — Mom.*, the wood still pale and the string still white when every plaque round it had gone a shade grayer in the rain." },
            { n: "And beside it, on the next hook, a second one. Newer. The same hand, pressed so hard into the soft wood that the letters had sunk." },
            { n: "*Don't wait up.*" },
            { n: "Only that." },
            { ifFlag: 'eqx-kim-ema-shown', then: [
              { n: "Her father saw it. He'd been watching her face, and he followed it along the rack the way he followed her mother's in a crowd, and he saw it, and stood very still with the letter in his hand." },
              { s: 'kim-dad', f: 'neutral', t: "...I wait up. Whoever's writing it. I've always waited up. That's mine; she doesn't get to say." },
              { n: "He didn't touch it. He turned his back on it, which she'd never seen him do to anything of her mother's, and walked her to the steps." }
            ], else: [
              { n: "Her father was writing the stamp amount on the back of his hand so he'd remember. He didn't look up. Solar stood between him and the rack until he'd finished, and then walked him to the steps, on that side of him, all the way." }
            ] }
          ], else: [
            { n: "She looked along the rack because the lantern was there, and her eyes went where its light went. Halfway, at eye height, on its own hook, facing out, one plaque newer than all the others, the wood still pale and the string still white when every plaque round it had gone a shade grayer in the rain." },
            { n: "Korean. Black marker. A blunt square hand, pressed so hard into the soft wood that the letters had sunk." },
            { n: "*Rice in the cooker. Don't wait up. — Mom*" },
            { n: "She knew the hand. She knew the words; she'd read them on a yellow square of paper on a steel door in the red, and on a kitchen table on the other side of the world, under a salt cellar, every night of a whole year. Her father was writing the stamp amount on the back of his hand so he'd remember. He didn't look up. Solar stood between him and the rack until he'd finished, and then walked him to the steps, on that side of him, all the way.", sfx: 'steps-concrete' }
          ] }
        ] }
      ] },
      { place: 'Naganaki Shrine · Steps', time: 'Night', bg: 'naganaki-shrine-night', music: 'night', soft: true },
      { ifEvent: 'eqx-1122', then: [
        { n: "He didn't post it. He put it inside his fleece, against his chest, where it made a flat square over his heart, beside the keys." },
        { s: 'kim-dad', f: 'neutral', t: "She'll read it at two. She'll correct my Japanese, which isn't mine, it's yours, and she can't read Japanese either, and she'll correct it anyway. Then I'll post it. Then it'll be where it's going." }
      ], else: [
        { n: "There was a post box at the foot of the steps, red, round-topped, the old kind, with a little roof. Her father stood in front of it with the envelope for a long time, the way he stood in front of the signs." }, // Dec 13 2026 (review) (rank 3's sign reading is one branch)
        { s: 'kim-dad', f: 'neutral', t: "It'll take two days. Miss Kirijo says. Two days to Kochi. Then she'll know where he was." },
        { n: "He posted it. He held the flap open after it had gone, and looked into the dark slot, and let the flap close, gently, the way you'd close a door on somebody sleeping." }
      ] },
      { s: 'kim-dad', f: 'neutral', t: "Solar-ya." },
      { s: 'kim-dad', f: 'neutral', t: "Does your mother know where you are? {|}Tonight?" },
      { n: "He said it lightly. He was looking up the steps. He didn't mean the woman at home, or the woman in the field; she didn't know which he meant, and neither, she thought, did he." },
      { choose: [
        { t: "(Get out the cat planner. Write tonight in. Shrine with Appa. Home by nine.)", notes: 3, then: [
          { n: "She had it in her coat. The cat one, from September, soft at the corners now. She opened it on her knee on the bottom step and wrote tonight in, in her mother's format, because there wasn't any other: the day, the place, the time she'd be home.", sfx: 'scratch' },
          { n: "Her father watched her do it. He didn't read it. He looked at her hand." },
          { s: 'kim-dad', f: 'neutral', t: "...Good. She'll check." }
        ] },
        { t: "She knows, Appa. She always knows.", notes: 2, then: [
          { s: 'kim-dad', f: 'neutral', t: "Yes. Even when she doesn't. That's her. That's the most frightening thing about her and I married it on purpose." }
        ] }
      ] },
      { n: "He walked her home. At the corner by the post office, where the dorm's lights came into view, he stopped the way the whole household stopped there now, and looked back down the hill toward the river, where the lamp at the boarding house gate was lit, as it always was, as if someone were expected.", sfx: 'steps-concrete' },
      { n: "He didn't say anything about it. He took her arm and walked her up the hill on the side away from it." }
    ] },

    { after: '11/17', title: '5: the hole in the toe', place: 'Naganaki Shrine · Grounds', time: 'Evening', music: 'tender', scene: [
      // Mr. Kim's turn. Before 11/22: mending her slippers for when she comes up, and the question he'll ask her. Played
      // after 11/22: she's back (the ward until 11/30, then the dorm), the slippers are on her feet, and how it went.
      { bg: 'naganaki-shrine-winter' },
      { ifEvent: 'eqx-1122', then: [
        { n: "Her father was on the shrine steps in the cold with his reading glasses on, reading the signs for her. Not the boards; the notebook, his own copies, out loud under his breath, so he'd have them right when he told her. Frost had come in the night and gone again in the day and was coming back now, on the lip of the water basin, on the rail, on the gravel at the edges where nobody walked." },
        { ifBefore: '12/1', then: [
          { s: 'kim-dad', f: 'happy', t: "{^Solar-ya^}! I've just come from Tatsumi. She threw a pudding at me. A little one. The cup kind. She missed. She's getting her arm back." }
        ], else: [
          { s: 'kim-dad', f: 'happy', t: "Solar-ya! She sent me out. She said I was breathing too loudly in the chair. Four times she called me an idiot today. Four! Yesterday it was twice. She's getting better." }
        ] },
        { s: 'kim-dad', f: 'neutral', t: "She's wearing them. The slippers. All day. She says I sewed the toe shut so she can't wiggle it at me when I'm on the phone. She says it's the most passive-aggressive thing I've done in twenty years. She's very pleased with me." },
        { n: "He'd sewn them on the steps. A week before the full moon, in the dark, in this cold. He told her about it now, his glasses down his nose, his fingers doing the big clumsy stitches in the air: the pink felt, the hole at the big toe, the konbini sewing kit, the needle he couldn't thread." },
        { s: 'kim-dad', f: 'neutral', t: "At the lip she looked up at me and said, what took you so long. I'd been afraid for a month I wouldn't know her. That thing on the steps had all her lines; it had them better than her. I knew her anyway. It would never have said it so tired. You just know, it turns out. Like your own door in the dark." },
        { s: 'kim-dad', f: 'neutral', t: "And then she looked at her feet. The slippers. I'd put them on her in the ward myself, she was asleep, I did it like you'd put socks on a baby. She looked at them a long time." },
        { s: 'kim-dad', f: 'neutral', t: "*Where did you get these. These are at home. By our door.*" },
        { s: 'kim-dad', f: 'sad', t: "I said, I brought them. In August. In my suitcase. She looked at me. She said, *mm.*" },
        { s: 'kim-dad', f: 'neutral', t: "First lie I've told her in twenty years. She knew. She let me have it. I think she was being kind to me. She's never once been kind to me, Solar-ya; she's been something much better than kind. I don't know what to do with kind. It frightens me more than the steps." },
        { choose: [
          { t: "You did the right thing, Appa.", notes: 2, then: [
            { s: 'kim-dad', f: 'neutral', t: "...Did I? I hope so. I've never had to know. She always told me afterwards whether I had." }
          ] },
          { t: "She'll want the truth, one day. When she's ready to ask.", notes: 3, then: [
            { s: 'kim-dad', f: 'neutral', t: "Yes. She will. She'll ask, and I'll tell her, and she'll say, *why didn't you say so in the ward, Jaeseok*, and I'll say you weren't asking, and she'll say I'm always asking. And she will be." }
          ] },
          { t: "(Say nothing. Take his arm.)", notes: 3, then: [
            { n: "She took his arm, the one with the notebook, and he let the notebook close on his finger and stood with her on the step in the cold, and neither of them said anything, and after a while he patted her hand on his sleeve, twice, the way he patted the car roof when he'd parked it well." }
          ] }
        ] },
        { ifBefore: '12/1', then: [
          { s: 'kim-dad', f: 'neutral', t: "She sleeps sitting up. In the ward. They tried to lay her down, the first night, and she sat up again, and they laid her down, and she sat up, and in the end the nurse with the cold hands put three pillows behind her and went away. I sleep in the chair. She says I snore. I say I'm on guard." }
        ], else: [
          { s: 'kim-dad', f: 'neutral', t: "She sleeps sitting up. In the armchair in the lounge, with the television on low and a blanket on her knees. She won't come to bed. So I've brought the bed to her; I sleep on the floor at her feet. She puts her feet on me. Still cold. I still make a noise." }
        ] },
        { place: 'Naganaki Shrine · Grounds', time: 'Evening', bg: 'naganaki-amulet-stall', music: 'eerie', soft: true },
        { n: "On the way down he stopped at the fortune box. He always stopped now. He shook it like a can of paint and asked the old woman at the stall for the drawer, and she gave him the slip without looking, as if she already knew which one.", sfx: 'rattle' },
        { n: "*Great blessing. Health: good. Lost things: will be found. The person you're waiting for: will come.*" },
        { n: "Number twenty-seven. He'd had twenty-seven the first time he ever drew one. He'd had it, he told her now, every week since. She looked at the old woman wrapped in her rags by the gingko pan, and the old woman looked back at her with no expression at all, and went on stirring." }, // Dec 13 2026 (review) (the rank-1 fortune on the step is on the live branch only) // Dec 13 2026 (Kat's answers) (rank 1 can be October)
        { s: 'kim-dad', f: 'happy', t: "*Lost things: will be found.* You see? It was right. It was right every time. It's very accurate, this shrine." },
        { s: 'kim-dad', f: 'neutral', t: "...I'm going to stop drawing them now. She's found. I don't want to know what it says when I've got nothing left to wait for." },
        { n: "He tied it to the rack anyway, though the sign said you only tied the bad ones, in a double knot, the way she tied things, and walked Solar down the steps one at a time with her arm through his, and at the bottom didn't look back up the path for anyone. For the first time since September he didn't look back." }
      ], else: [
        { n: "Her father was sewing a slipper." },
        { n: "He was on the top step of the shrine in the cold with his reading glasses on and a lantern beside him and a konbini sewing kit open on his knee, the little plastic kind with five colors of thread on cards and a needle stuck through each card. November had come in sharp. Frost had been on the water basin that morning and gone at noon and was coming back now, a white rim on the stone lip, and the maples over the path were bare, and the whole hill smelled of cold and of the woodsmoke from the stall, where the old woman had her gingko pan going and her hands wrapped in rags." },
        { n: "The slipper was pink. Felt, worn soft and shapeless, the color gone gray along the sole where a foot had pressed it for years. There was a hole at the big toe. Its pair sat beside him on the step, side by side, neatly, toes to the road." },
        { s: 'kim-dad', f: 'neutral', t: "These are hers. From the steps. Down there. I brought them up in my jacket. Nobody saw. Jaesang saw. He didn't say anything. He's a good man under all that suit." },
        { s: 'kim-dad', f: 'neutral', t: "Six years she's had these. I buy her new ones every Christmas. She puts the new ones in the cupboard. There are six pairs of new slippers in our cupboard at home, Solar-ya, still in the plastic. She wants these. With the hole. Her toe goes through it, and she wiggles it at me when I'm on the phone." },
        { s: 'kim-dad', f: 'neutral', t: "The girl who listens says they can hear her. Down there. On the deep floors. Telling the story in somebody's voice. Miss Kirijo says Monday. The full moon. They're going to go and get them, and we hold the rope. She was very clear about the rope. We hold it, and we don't come down it." },
        { s: 'kim-dad', f: 'neutral', t: "So I'm mending the slippers. For when she comes up. Her feet'll be cold. She'll want these. She won't want new ones." },
        { n: "He held the needle up to the lantern and tried to thread it. He'd been trying, she thought, for some time. The thread was frayed at the end from being put in his mouth, and the needle's eye was the size of a grain of rice, and his hands, in the cold, were shaking just enough." },
        { choose: [
          { t: "(Thread it for him.)", notes: 3, then: [
            { n: "She took it out of his fingers. She bit the frayed end off clean and licked it and put it through the eye first time, the way her mother in that life had taught her at the kitchen table, *bite it, don't cut it, scissors fray it*, and held it out to him with the tail pulled long." },
            { s: 'kim-dad', f: 'happy', t: "{^First time^}! She does that. She bites it. I always use the scissors and she always takes them off me." }
          ] },
          { t: "(Hold the slipper still while he tries again.)", notes: 3, then: [
            { n: "She held the slipper, so he had both hands for it. He tried four more times. On the fifth it went through, and he made a sound of such complete triumph that the old woman at the gingko pan looked up and clapped, twice, with her rag-wrapped hands." }
          ] },
          { t: "Appa. Let me do the whole thing.", notes: 1, then: [
            { s: 'kim-dad', f: 'neutral', t: "No. No, thank you. It has to be me. She'll look at it and know it was me. If it's neat she'll think somebody else did it and she'll be suspicious all day." }
          ] }
        ] },
        { n: "He sewed it. Badly. Big stitches, a finger apart, straight across the hole at the toe, pulling the felt in so the edges puckered and met where they weren't meant to meet. He went in and out with his tongue between his teeth. Halfway across he put the needle into his thumb, and a bead of red came up and dropped onto the pink, and he rubbed at it with his other thumb and made it worse." },
        { s: 'kim-dad', f: 'neutral', t: "...She'll say I've bled on her slipper. She'll be right. She'll wear it anyway." },
        { n: "He tied it off. He bit the thread, the way she would have. He held the slipper up to the lantern and looked at the seam across the toe, the stitches standing up from the felt like the teeth of a comb, and Solar looked at it with him, and something under her ribs went cold and stayed, and she didn't know why, and didn't look at it any longer than she had to." },
        { s: 'kim-dad', f: 'neutral', t: "She has cold feet. Always. In bed she puts them on the backs of my legs like two fish from the freezer and says *don't make a noise*. Twenty years. I've never once not made a noise." },
        { n: "He laughed at that, on the step, at himself. Then he stopped, and put the slipper down on his knee, and smoothed it with his thumb.", sfx: 'soft' },
        { s: 'kim-dad', f: 'neutral', t: "I went past the boarding house on Tuesday. In the daytime. Miss Kirijo's letter says not after dark; it doesn't say anything about the daytime. I'm very good at reading a letter for what it doesn't say. I learned that from her." },
        { s: 'kim-dad', f: 'neutral', t: "Mrs. Oka was in the garden. Taking in the washing. Under the tree. And on the line, between a sheet and a tea towel, there was a vest. Navy. Quilted. With the pocket on the left that the zip never closed right." },
        { s: 'kim-dad', f: 'sad', t: "She saw me at the gate. She waved. With her glove. And I waved back, Solar-ya. I stood at the gate and waved back like a man at a station. I'm a man who waves back. I've always been." },
        { n: "Solar didn't say anything. Her hands had gone into her coat pockets by themselves and closed there. Below them, at the bottom of the hill, along the river, the lamp at the boarding house gate came on, as it did every evening at this time; she could see it from the top step, small and steady and yellow, like a porch light left on for someone." },
        { s: 'kim-dad', f: 'serious', t: "On the steps. The other one. In the cream cardigan. That was Mrs. Lee's face. Jaesang says it was exactly her face. Exactly." },
        { s: 'kim-dad', f: 'serious', t: "When they bring her up. {|}How will I know it's her?" },
        { s: 'kim-dad', f: 'neutral', t: "I know her lines. I know every line. *What took you so long.* It knows them too. It said Jaesang's name exactly the way his wife says it, the little lift on the end. If it can do that, it can do *what took you so long*." },
        { s: 'kim-dad', f: 'neutral', t: "I want a question. Something only she'd know. I'll ask it before I— before I touch her. Help me pick one. You're good at questions. You're the vice— sorry. Sorry." },
        { choose: [
          { t: "Ask her where you wrote her name.", notes: 3, flag: 'eqx-kim-q-name', then: [
            { n: "He put his hand to his back pocket, where his wallet was, and behind the wallet his ID, and behind the ID the receipt from the coffee shop that had closed before Solar was born, soft as cloth, with *Han Soyeon* on it in a young man's pencil." },
            { s: 'kim-dad', f: 'neutral', t: "...On a receipt. At the Bluebird. Yes. She'll say *you idiot, on a receipt*. Nothing else would think to say idiot. It wouldn't dare." }
          ] },
          { t: "Ask her who's walking Nana.", notes: 2, flag: 'eqx-kim-q-nana', then: [
            { s: 'kim-dad', f: 'neutral', t: "...Yes. She'll know. She'll have been thinking about it the whole time she's been down there. She'll have been worrying about the dog's dinner. If it's her she'll ask me before I ask her." }
          ] },
          { t: "Don't ask her anything, Appa. You'll know.", notes: 3, flag: 'eqx-kim-q-none', then: [
            { s: 'kim-dad', f: 'neutral', t: "...Will I?" },
            { n: "He looked at the slipper in his hands for a long time." },
            { s: 'kim-dad', f: 'neutral', t: "Yes. All right. Yes. I'll know. I knew in a parking lot in 1991 in under a minute. I'll know on a stretcher." }
          ] }
        ] },
        dating('jungwon', [
          { s: 'kim-dad', f: 'neutral', t: "Jungwon says I'll know. He said it in the old Korean, the careful one he does when he's being serious, which is always. He said, *abeonim, you'll know her the way you know your own house in the dark.* Then he went red and left." }
        ]),
        dating('jihoon', [
          { s: 'kim-dad', f: 'neutral', t: "Park Jihoon brought me cough drops. A whole bag, from the pharmacy. He said they were for the cold. I haven't got a cough. I think he has. I think he doesn't know who else to give them to." }
        ]),
        { place: 'Naganaki Shrine · Grounds', time: 'Evening', bg: 'naganaki-amulet-stall', music: 'eerie', soft: true },
        { n: "On the way down he stopped at the fortune box. He always stopped at the fortune box now. He shook it like a can of paint and asked the old woman for the drawer, and she gave him the slip without looking, as if she already knew which one.", sfx: 'rattle' },
        { s: 'kim-dad', f: 'happy', t: "Read it. Read it to me." },
        { n: "She unfolded it. *Great blessing. Health: good. Lost things: will be found. The person you're waiting for: will come.*" },
        { n: "Number twenty-seven." },
        { n: "He'd had twenty-seven the first time he ever drew one; he said so again now, delighted, *great blessing, I've never had a great blessing in my life*. He'd had it again in October, he'd told her; and again last week, and the week before. Five times. She looked at the old woman at the drawers, wrapped in her rags by the gingko pan, and the old woman looked back at her with no expression at all, and went on stirring." }, // Dec 13 2026 (review) (the rank-1 fortune on the step is on the live branch only) // Dec 13 2026 (Kat's answers) (rank 1 can be October)
        { s: 'kim-dad', f: 'happy', t: "{^Twenty-seven again^}! It's very accurate, this shrine. It knows what I'm waiting for." },
        { n: "He tied it to the rack anyway, though the sign said you only tied the bad ones. He said she'd want it tied properly. Then he put both slippers inside his fleece, against his chest, one on each side, and zipped the fleece up over them, and walked Solar down the steps with his arms folded over the two soft shapes the way you'd carry something asleep.", sfx: 'cloth' },
        { s: 'kim-dad', f: 'neutral', t: "Monday. She'll be cold. She hates being cold more than anything. More than me being late." }
      ] }
    ] },

    { after: '12/8', title: '6: where was I', place: 'Naganaki Shrine · Grounds', time: 'Evening', music: 'tender', scene: [
      // Mrs. Kim's turn: the first time she goes out after dark since the field (always after 11/22 and 12/1).
      { bg: 'naganaki-shrine-winter' },
      { n: "Her mother went out after dark.", sfx: 'door-close' },
      { n: "It took them forty minutes to walk what took fifteen. Down the hill from the dorm with Solar on her left and her hand through Solar's arm, holding on, not the way she'd ever held on to anything, lightly, as a formality, but with all four fingers and the thumb, white at the knuckle through the coat. Past the post office, where she stopped, and stood, and looked at the dark street ahead for a long time, and then went on. Along the river street on the side away from the water. Up the shrine steps one at a time, with her free hand on the rail and her back, whenever they stopped, to the rail, to a pillar, to a tree, to anything." },
      { n: "And ten steps behind them, all the way, in his fleece with the collar up, her father, with a new little camcorder from the electronics floor at the mall held against his chest. Not filming. Walking where Kubo used to walk." },
      { ifFlag: 'eqx-bd-kim-sang', then: [ // Nov 28 2026 (sweep 2): remembered
        { n: "He was humming. Under his breath, ten steps back, flat and cracked, the birthday song from the ward, the one the three of them had sung over the hospital-shop cake with the old woman in the next bed clapping her thin hands. He'd hummed it since. On Solar's arm her mother heard it, and her fingers tightened, and she didn't tell him to stop." }
      ] },
      { s: 'kim-mom', f: 'neutral', t: "{.He's being a bodyguard.}. Don't look at him. If you look at him he'll wave." },
      { n: "Solar looked. He waved." },
      { s: 'kim-mom', f: 'neutral', t: "Mm." },
      { n: "At the top she stood with her back flat against the great red pillar of the torii and got her breath. Winter had come in still and very cold, the kind of cold that made the lanterns look further away than they were. The trees were bare. The gravel was white at the edges. The town lay below them, the river, the roofs, the dorm's lit windows on its hill, the dark bulk of the school with its courtyard nobody looked at." }, // Dec 13 2026 (review) (rank 6 can play after December)
      { s: 'kim-mom', f: 'serious', t: "I couldn't go out after dark. Not since the ward. I sat in that chair with the lamp on and my back to the wall and I couldn't go out after dark." },
      { s: 'kim-mom', f: 'neutral', t: "So tonight I decided I'm a woman who can. I'm not going to be frightened of a shrine. I've never been frightened of anything in my life except your father on a motorway." },
      { n: "She took her husband's notebook out of her coat pocket. The cheap one, soft at the corners, full of his round careful copies of every sign on the hill. She opened it at the first page, and held it up beside the board at the bottom of the steps, and read them both, the board and his copy, one against the other, her lips moving." },
      { s: 'kim-mom', f: 'neutral', t: "He's left out a line. Third paragraph. He always leaves out a line. Twenty years of birthday cards, every one with a line missing." },
      { s: 'kim-mom', f: 'neutral', t: "...He copied all of these. For me. Every one. On Wednesdays and Saturdays, in the cold, with his glasses on." },
      { n: "She said it flat, the way she'd say the price of something. She took the pen out of the spine and wrote the missing line in, in the margin, small, in her blunt square hand. Then she went on to the next sign, and the next, with Solar beside her and her back, whenever she stopped, to something solid.", sfx: 'scratch' },
      { place: 'Naganaki Shrine · The Plaque Rack', time: 'Evening', bg: 'naganaki-shrine-night', music: 'eerie', soft: true },
      { n: "She found the rack because the signs led her to it. The rules for the wooden plaques; and then the plaques themselves, hundreds of them, the little wooden houses on their strings, knocking together in the faint wind off the sea, gone gray in the weather, frost in the grain." },
      { ifFlag: 'eqx-kim-ema-kept', then: [
        { n: "There was nothing on the rack in her hand. Solar knew there wasn't. The one in her hand was in Solar's desk drawer under her socks, gray and cold, where she checked it every morning." },
        { n: "Her mother read the rack anyway. Every plaque she could reach. Exams, babies, a job in Osaka, a cat that had got out. She read them the way she read everything, to the end, and at the end of the rack she stopped, and bought one from the old woman at the stall, a little wooden house with a horse on it, five hundred yen, and a marker, and stood at the writing shelf with her back to the stall's wall and wrote on it." },
        { n: "*Where was I.*" },
        { n: "No question mark. She'd never once used one on a thing she wanted answered." }
      ], else: [
        { n: "She found it the way she found everything: by reading every word until she got to it." },
        { n: "Halfway along. At eye height. Facing out. The wood still pale when every plaque round it had gone gray; the string still white. Korean, in black marker, pressed so hard into the soft wood that the letters had sunk." },
        { n: "*Rice in the cooker. Don't wait up. — Mom*" },
        { n: "Her mother stopped." },
        { n: "She stood in front of it in the lantern light with her husband's notebook in one hand and the pen in the other, and read it. Twice. Her lips moved on the second time. Solar watched her face do nothing, the way it did nothing, and her hand on the notebook go white instead." },
        { s: 'kim-mom', f: 'neutral', t: "...That's my hand." },
        { s: 'kim-mom', f: 'neutral', t: "That's my hand. That's what I write. I've never been to this rack. I've never been up these steps after dark in my life, I was in a chair with my back to a wall." },
        { s: 'kim-mom', f: 'serious', t: "I {_didn't write that_}." },
        { n: "Ten steps back, by the stall, her father had lowered the camcorder." }
      ] },
      { ifFlag: 'eqx-kim-q-name', then: [
        { s: 'kim-mom', f: 'neutral', t: "He asked me, in the ward. Where did I write your name. Like a password at a bank. He'd been holding it three days; he thought I didn't see him holding it. I told him. A receipt, the Bluebird, you idiot. He cried on my blanket. I wanted to hit him. I let him." }
      ] },
      { ifFlag: 'eqx-kim-q-nana', then: [
        { s: 'kim-mom', f: 'neutral', t: "The first thing I said in the ward was who's walking the dog. Jaeseok cried. Apparently it was the right answer. Apparently there was a test. Nobody told me there was a test." }
      ] },
      { s: 'kim-mom', f: 'neutral', t: "Jaeseok says on the bridge a voice asked me to wait. And I waited." },
      { s: 'kim-mom', f: 'serious', t: "Me. I've never waited for anything in my life. I stood at that school gate for twenty minutes once, in September, and thought I'd climbed a mountain. That woman told me to practice. She said a mother who never waits misses half of everything." }, // Dec 13 2026 (review) (she told Solar only on rank 2's live branch)
      { s: 'kim-mom', f: 'neutral', t: "I practiced. And something got a whole October out of me, and used my hand, and I can't remember any of it. Not one day. There's a long table and then there's a nurse with cold hands, and in between there's nothing, and I hate it, Solar. I hate it more than whatever was in it. I hate not having it written down." },
      { n: "She turned round. Her back went to the rack, flat against the plaques, so that they knocked behind her, and she looked at her daughter.", sfx: 'tap' },
      { s: 'kim-mom', f: 'serious', t: "{_Where was I_}." },
      { s: 'kim-mom', f: 'neutral', t: "I'm asking you. I don't ask you questions; you lie to questions, you've lied to them since you could talk. I know what asking is now, too. Jaeseok told me what it does. I'm asking anyway. Don't make me ask twice; I've never asked anything twice." },
      { ifChoice: { 'asks.parents-hoax': 'yes' }, then: [
        { s: 'kim-mom', f: 'neutral', t: "I asked you to get in the car. I'm not taking it back. But I want you to know I know what it was now. To be asked. It's a hand on your arm in the dark." } // Dec 13 2026 (review) (rank 1's late version is Mr. Kim alone, and can be after September)
      ], else: [
        { ifChoice: { 'asks.parents-hoax': 'choose' }, then: [
          { s: 'kim-mom', f: 'neutral', t: "You said you'd pick it. The car. I was angry about that for a week. I'm not now. You picked something that day. I didn't, on the bridge. I just waited." } // Dec 13 2026 (review) (rank 1's late version is Mr. Kim alone, and can be after September)
        ], else: [
          { s: 'kim-mom', f: 'neutral', t: "You told me no. I was asking you to come back to us. I still am. But you said no out loud, and I'm glad. I'd rather have that than the other thing." } // Dec 13 2026 (review) (rank 1's late version is Mr. Kim alone, and can be after September)
        ] }
      ] },
      { choose: [
        { t: "(Tell her. Gently. The field. The seams. That something wore her and walked around in her.)", notes: 3, flag: 'eqx-kimmom-where-told', then: [
          { n: "She told her. Not all of it; nobody could have told anyone all of it at a plaque rack in the cold. But where. Underneath. A field at the bottom of everything, red, with the sky under your feet. Kept there with the other two, awake. Sewn. And the other thing, the thing that had come to supper at the long table in October and to the steps on the night of the fathers, in a navy vest with an apron tied over it, wearing her face. Using her voice. Using her hand." },
          { n: "Her mother listened the way she listened to everything, to the end, without interrupting. Her hand on the notebook stayed white the whole way through. At the end she didn't say anything for a long time." },
          { s: 'kim-mom', f: 'neutral', t: "...Mm." },
          { s: 'kim-mom', f: 'neutral', t: "Thank you. That's another true thing since the retreat. I'm still counting." }, // Dec 13 2026 (review) (the count depends on earlier choices)
          { s: 'kim-mom', f: 'serious', t: "I'd rather know. Write it down for me. Tonight. In my book, on the empty pages. I'll read it at two in the morning when I'm not tired." }
        ] },
        { t: "You were asleep, Mom. Underneath. And then we came and got you.", notes: 2, flag: 'eqx-kimmom-where-soft', then: [
          { s: 'kim-mom', f: 'neutral', t: "Mm." },
          { n: "The one syllable. It sat between them on the frozen gravel like a third person." },
          { s: 'kim-mom', f: 'neutral', t: "You're lying to me. Kindly. You've never once lied to me kindly. You lie to me to get out of the house." },
          { s: 'kim-mom', f: 'neutral', t: "...I'm going to let you. That's new. Write it down; write *asleep*. I'll know what it means every time I read it." }
        ] },
        { t: "(Take her planner. Write it in, on the empty pages. Let her read it when she's ready.)", notes: 3, flag: 'eqx-kimmom-where-written', then: [
          { n: "She held out her hand, and her mother looked at it, and then took her own planner out of her handbag, the fat black one, full of receipts, and gave it to her." },
          { n: "The pages from the twenty-fourth of September were empty. Week after week, ruled and dated and blank, all through October, all through November to the twenty-second. Solar wrote across the first of them, small, in her mother's format, because there wasn't any other: the place, the time. *Underneath. 9/24 – 11/22. We came and got you. Home 11/23, 5:40 a.m.* And under it, smaller, the rest, as true as it would go in a planner.", sfx: 'scratch' },
          { n: "Her mother didn't read it. She took the planner back and closed it on the pen, and put both hands flat on top of it, and held it against her coat." },
          { s: 'kim-mom', f: 'neutral', t: "...Later. At two. When I'm not tired. Thank you. It's in the book. That's where things go." }
        ] }
      ] },
      { s: 'kim-mom', f: 'serious', t: "Now listen. This isn't a question." },
      { s: 'kim-mom', f: 'serious', t: "If I knock. In the red. On your door, on any door. Don't open it. Even if it's me. Especially if it's me." },
      { n: "It was the household's rule, the one on the dorm fridge in Hanni's handwriting: nobody opens a door in the red. Now her mother said it to her, in her own words, with her back against the plaques and her hand white on the notebook, and it was a different sentence." }, // Dec 13 2026 (review) (Solar said it to her only on one rank-2 choice)
      { choose: [
        { t: "I won't, Mom. I promise.", notes: 2, then: [
          { s: 'kim-mom', f: 'neutral', t: "Good. Say it again." },
          { s: 'solar', f: 'serious', t: "I won't open it." },
          { s: 'kim-mom', f: 'neutral', t: "Mm. Twice. That'll do." }
        ] },
        { t: "(Put your hand over hers on the notebook. Hold it there.)", notes: 3, flag: 'eqx-kimmom-door-promise', then: [
          { n: "She put her hand over her mother's, on the notebook, on the white knuckles, and held it there. Her mother looked down at the two hands. She didn't take hers away; Solar had expected her to. She turned it over instead, under Solar's, and held on." },
          { s: 'kim-mom', f: 'neutral', t: "...That's a promise. I'll take it as one. I'm keeping it in writing anyway." }
        ] },
        { t: "And if it really is you?", notes: 2, then: [
          { s: 'kim-mom', f: 'neutral', t: "Then I'll wait on the step." },
          { n: "She heard herself say it. Solar watched her hear it, the word, *wait*, and her mouth go thin." },
          { s: 'kim-mom', f: 'neutral', t: "...I'll stand there and be annoyed. That's not waiting. That's me." }
        ] }
      ] },
      { place: 'Naganaki Shrine · Grounds', time: 'Night', bg: 'naganaki-shrine-night', music: 'night', soft: true },
      { n: "Her father came up from the stall with the camcorder held up in front of him, the little red light on, at last. He'd been holding it against his chest all evening like something that might go off.", sfx: 'beep' },
      { s: 'kim-dad', f: 'neutral', t: "One. Just one. The two of you. I want the nineteenth." },
      { s: 'kim-mom', f: 'neutral', t: "It isn't New Year." },
      { s: 'kim-dad', f: 'neutral', t: "It's close enough. I'm not waiting. I've stopped waiting for things." },
      { n: "Solar knew what would happen. Eighteen New Years on tape, and her mother had turned round in every one; the last second, every time, as if somebody had called her name from the trees. She waited for it. Her mother on the step beside her, upright, the planner on her knee, the lanterns behind." }, // Dec 13 2026 (review) (he said it only on rank 2/3 branches)
      { n: "Her mother didn't turn round." },
      { n: "She couldn't. Solar understood it a second after her father did; she saw it go across his face behind the little screen. Her mother couldn't put her back to anything she couldn't see. Not a lens. Not a tree. Not the dark behind the plaque rack. So she sat on the top step of Naganaki Shrine in the cold with her back to the stone balustrade and faced him, the whole time, straight into the camera, with her chin up and her bank face on, for the whole of a minute, and didn't look away once." }, // Dec 13 2026 (review) (rank 6 can play after December)
      { ifFlag: 'eqx-kim-photo', then: [
        { n: "Solar thought of the photo on her phone. The one from September. The back of a navy vest, and an apron's knot, and a line. She didn't take the phone out. She didn't need to; she knew it was still turned round." }
      ] },
      // CG: eqx-nineteenth (in, art batch 206, Nov 29) — a small camcorder's flip-out screen in a man's hands on frozen shrine steps at night, on it a middle-aged woman seated very upright against a stone balustrade under lanterns, looking straight into the lens with her chin up, her daughter beside her.
      { cg: 'eqx-nineteenth' },
      { n: "Her father lowered the camera. He looked at the little screen. He played it back, there, on the step, the whole minute, with his glasses pushed up on his forehead and his face very close to it." },
      { s: 'kim-dad', f: 'sad', t: "...I got your face. Nineteen years. {_I got it_}." },
      { s: 'kim-mom', f: 'neutral', t: "Mm. Don't make a thing of it." },
      { cg: null },
      { n: "He made a thing of it. He sat down on the step below them and watched it twice more with the sound off. Then he reached into his fleece and took out the car keys: the plain ring, three keys, the car-wash tag, the little enamel Samoyed with its chipped ear. He'd carried them since September. He held them out to her on his open palm.", sfx: 'metal' },
      { s: 'kim-dad', f: 'neutral', t: "These are yours. {|}I was only holding them." },
      { n: "Her mother looked at them. Then she took them, and closed her hand on them, so that the teeth came out between her knuckles the way they had at the long table in August; and kept her hand closed on her knee, and didn't put them away." },
      { ifEvent: 'eqx-1221', then: [
        { n: "Down by the river the lamp at the boarding house gate was out. It had been out since the night of the eclipse. None of them looked at it." }
      ], else: [
        { ifEvent: 'eqx-persimmon', then: [
          { n: "Down by the river the boarding house was dark except for the lamp at its gate, and over the wall the persimmon tree was bare. Her mother didn't look at it. Nobody in the household looked at it now." }
        ], else: [
          { n: "Down by the river the lamp at the boarding house gate was lit. As Solar watched, a thin man in a white lab coat under an open overcoat went in under it with a satchel under his arm, slowly, his glasses catching the lamp. Mr. Edogawa, she thought, from school; and wondered what the occult teacher wanted with a landlady at nine o'clock on a Wednesday night." },
          { n: "Then her mother's hand tightened on her arm, and she looked away, and forgot him." }
        ] }
      ] },
      { s: 'kim-mom', f: 'neutral', t: "Home. Now. Before I decide I'm a woman who can't again." },
      { n: "She stood up first. She didn't go ahead, the way she'd gone ahead down every flight of steps in Solar's life in that one. She went down beside her, slowly, one at a time, with the keys in one hand and Solar's arm in the other; and ten steps behind them her father came down with the camera still running, filming the backs of them both, which was the only way he'd ever got either of them, and he didn't seem to mind." }
    ] },

    { after: '12/29', title: '7: water', place: 'Naganaki Shrine · Grounds', time: 'Evening', music: 'tender', scene: [
      // Mr. Kim's turn. After the tin (12/22), the wake (12/23) and Christmas; the year ending. He hasn't been able to drink
      // since the twenty-second. Mrs. Kim stops asking out loud at New Year (story-act5.js 3/1: "She'd stopped asking out loud
      // in January. Her hand hadn't."); her hand keeps asking here.
      { bg: 'naganaki-shrine-winter' },
      { ifBefore: '1/1', then: [
        { n: "The shrine was getting ready for the year to end. Two of the priest's men were up ladders at the torii, hanging the new straw rope across it, thick as a man's arm and the gold of old hay, with the white paper zigzags swinging under it in the wind off the sea; the old one lay coiled on the gravel below them like something that had been shed. Somebody had swept the whole hill. You could see the broom strokes in the frost." }
      ], else: [
        { n: "The shrine was putting New Year away. Two of the priest's men were up ladders at the torii, taking down the pine and the bamboo from either side of it and leaving the new straw rope, thick as a man's arm and the gold of old hay, with its white paper zigzags swinging in the wind off the sea. Somebody had swept the whole hill. You could see the broom strokes in the frost." }
      ] },
      { n: "Mitsuru's rule was six now. Six, since the tin; nobody anywhere in fewer. So Ken and Koromaru and Yukari were at the bottom of the steps by the torii, Yukari with her bow case over her shoulder and her hands in her sleeves, Ken counting the paper zigzags out loud for something to do, and Koromaru sitting very upright at the foot of the ladder, watching the men work. Mitsuru had ruled that he counted. He seemed to know." },
      { n: "Her father was carrying crates." },
      { n: "Up and down the stone steps from a little white van at the bottom to the amulet stall at the top, in his gray fleece, his breath going up in front of him: wooden crates of new charms in their cellophane, new fortune slips in their drawers, new arrows with white feathers for the year. The old woman at the stall stood with her hands wrapped in her rags and pointed, and he put each crate where she pointed, and went down for the next." },
      { s: 'kim-dad', f: 'happy', t: "{^Solar-ya^}! I'm employed. I asked. She pays me in gingko nuts. Eleven so far. I'm a very cheap man, it turns out; nobody at the bank ever found out how cheap." },
      { n: "He set the crate down on the counter and sat down on the top step beside it, heavily, the way he never sat, and took his glasses off and wiped them on the fleece. In the lantern light his lips were split. Dry, gray at the cracks, the way lips go in a fever, or on the third day of something.", sfx: 'set-down' },
      { n: "She remembered him on the stairs on the twenty-second. At two, at three in the morning, with the basin and the towel, bringing water up glass after glass to whoever was being sick, and sitting on the landing between trips with his hands hanging between his knees. She'd been one of the people he brought it to. She hadn't seen him drink any." },
      { s: 'solar', f: 'serious', t: "Appa. {|}Have you had anything to drink today?" },
      { s: 'kim-dad', f: 'neutral', t: "Tea. A sip of tea. At breakfast. Your mother watched me do it." },
      { s: 'solar', f: 'serious', t: "And yesterday?" },
      { n: "He put his glasses back on. He looked down the steps at the men on the ladders for a long time." },
      { s: 'kim-dad', f: 'neutral', t: "I can't, Solar-ya. Since the tin. I put a glass to my mouth and it tastes of flour. Water tastes of flour. I know it doesn't. I'm a sensible man. I've got a certificate in it." },
      { s: 'kim-dad', f: 'sad', t: "She gave me a box every Thursday in October. Rice cakes. At the gate, when I came for supper. *For the fathers.* I ate them on the stairs at the boarding house, all of them, waiting for my wife to come down to dinner. I said thank you every time. I said thank you, Solar-ya. I bowed." },
      { n: "He said it quietly, without any expression at all, the way you'd tell a doctor a symptom you were ashamed of." },
      { s: 'kim-dad', f: 'neutral', t: "And now I sit at the table and your mother puts a glass in front of me, and I look at it, and I can see it settling. Like flour in water. At the bottom. A little white cloud, going down, very slowly. Nobody else can see it. I've asked." },
      { n: "Solar looked at the water basin. The stone trough under its little roof by the gate, the bamboo ladles laid across it in a row, the water black and perfectly still under a skin of cold. The sign beside it that told you which hand to wash first. He'd copied it in September. Page four." },
      { choose: [
        { t: "(Go to the basin. Fill a ladle. Drink first, then hold it out to him.)", notes: 3, flag: 'eqx-kim-dad-drank', then: [
          { n: "She went to the basin and broke the skin of cold with the ladle's cup and filled it, and drank. It was so cold it hurt her teeth. It tasted of stone and bamboo and nothing else at all. It tasted of water.", sfx: 'drip' },
          { n: "She filled it again and carried it back to him in both hands, carefully, not spilling, the way you'd carry something to a person in bed, and held it out." },
          { n: "He looked at it for a long time. She watched him look into it for the cloud. Then he took the ladle from her, and drank, all of it, his throat going, his eyes shut." },
          { s: 'kim-dad', f: 'neutral', t: "...Water." },
          { s: 'solar', f: 'serious', t: "{_It's just water_}." },
          { s: 'kim-dad', f: 'neutral', t: "It's just water. Yes." },
          { n: "He went and got another himself. Then a third. Then he stood at the basin with the empty ladle and read the sign beside it, and looked at the ladle, and looked at her." },
          { s: 'kim-dad', f: 'neutral', t: "The sign says you never put your mouth on the ladle. You pour it in your hand. I copied that. Page four. Third line." },
          { s: 'solar', f: 'neutral', t: "I know." },
          { s: 'kim-dad', f: 'neutral', t: "...Don't tell your mother." }
        ] },
        { t: "It's water, Appa. Only water. It was never in the water.", notes: 2, then: [
          { s: 'kim-dad', f: 'neutral', t: "I know. I know that. I'm a man who knows a great many things he can't use." },
          { n: "But he held his hand out, and she gave him the bottle out of her coat pocket, and he unscrewed it and took one swallow, and held it in his mouth a long time before it went down, like a boy taking medicine. Then another. He didn't give it back." }
        ] },
        { t: "(Sit down beside him. Don't push.)", notes: 2, then: [
          { n: "She sat down on the step beside him, close, and didn't say anything else about it. They watched the men on the ladders. The new rope went up, and was tied, and swung, and was still.", sfx: 'soft' },
          { n: "After a while he reached over without looking and took the bottle out of her coat pocket himself, and unscrewed it, and drank half of it in one go, steadily, the way you'd swallow a pill, and put it back in her pocket, and patted the pocket flat." }
        ] }
      ] },
      { n: "He took something out of the inside of his fleece. A postcard, soft at the corners from being carried. A harbor on the front, the sea flat and very blue, fishing boats tied up in a row with their flags out, and *KOCHI* across the top in cheerful red letters." },
      { s: 'kim-dad', f: 'neutral', t: "It came on the twenty-fourth. Miss Kirijo brought it up herself. Kubo's mother." },
      { ifFlag: 'eqx-kim-letter-where', then: [
        { n: "On the back, in a small upright hand that pressed hard: *Thank you for telling me where he was. I had been driving that expressway every night in my head. I can stop now.*" }
      ], else: [
        { ifFlag: 'eqx-kim-letter-kept', then: [
          { n: "On the back, in a small upright hand that pressed hard: *Thank you for telling me who he was to you. He never told me anything about his work. He said it was boring. I'm glad it wasn't.*" }
        ], else: [
          { n: "On the back, in a small upright hand that pressed hard: *Thank you for both pages. I read the first and then the second and then the first again. I think he would have liked the second one better.*" }
        ] }
      ] },
      { n: "And under it: *He always hated the cold. Please keep warm.* And a name, with *Kubo* in front of it." },
      { s: 'kim-dad', f: 'sad', t: "At the wake. When Miss Kirijo read the names. Three men from the Group, one after the other, and I didn't know which one was him. I'd only ever said *Kubo*. Four weeks he walked behind us and I never asked his whole name." },
      { s: 'kim-dad', f: 'neutral', t: "So I stood up. At the first one. And stayed standing for all three. Jaesang stood up with me. He didn't ask why. He's a good man under all that suit." },
      { n: "He put the postcard back inside his fleece, against his chest, where he'd carried the slippers in November." },
      { s: 'kim-dad', f: 'neutral', t: "Your mother's stopping asking. Did you know?" },
      { ifBefore: '1/1', then: [
        { s: 'kim-dad', f: 'neutral', t: "She told me on the stairs. On the twenty-second, at three, when she'd finished being sick, sitting on the landing with her hair stuck to her face. She said, *I'm going to stop saying it, Jaeseok. Get in the car. When we go home. At New Year I stop. I'm not starting a year asking.*" }
      ], else: [
        { s: 'kim-dad', f: 'neutral', t: "She stopped at New Year. Not once since. Did you notice? She told me on the stairs on the twenty-second, at three, sitting on the landing with her hair stuck to her face. She said, *I'm going to stop saying it, Jaeseok. At New Year I stop. I'm not starting a year asking.*" }
      ] },
      { s: 'kim-dad', f: 'neutral', t: "Every day she's been here she's said it. *When we go home.* *In the back, in my mirror.* At breakfast. On the stairs. To your door at night when she thought you were asleep. And on the twenty-second she looked into that tin and she said: *everything I asked for this year, something was listening.*" }, // Dec 13 2026 (review) (she was gone 9/23-11/22)
      { s: 'kim-dad', f: 'neutral', t: "So she's stopping. With her mouth." },
      { n: "He looked down the steps, to where the path came up out of the dark from the river street, lantern to lantern." },
      { s: 'kim-dad', f: 'neutral', t: "Watch her hands, Solar-ya. That's where she keeps what she doesn't say. Twenty years I've been watching them. They've never once told me a lie." },
      { place: 'Naganaki Shrine · Steps', time: 'Evening', bg: 'naganaki-shrine-night', music: 'tender', soft: true },
      { n: "Her mother came up the steps at six, with Yukari beside her as far as the top and then not, Yukari going back down to Ken and the dog without a word, the way the whole house handed people to each other now. She came up one step at a time with her hand on the rail. At the top she put her back against the torii's pillar and got her breath, and then crossed the gravel to them in a straight line, and stood over her husband, and held out a thermos.", sfx: 'steps-concrete' },
      { s: 'kim-mom', f: 'neutral', t: "Barley tea. I made it. Nobody else touched it. I washed the thermos twice. Drink it." },
      { ifFlag: 'eqx-kim-dad-drank', then: [
        { s: 'kim-dad', f: 'neutral', t: "I've had water, Soyeon. Three ladles. From the basin." },
        { s: 'kim-mom', f: 'neutral', t: "From the ladle? With your mouth? Did you read the sign?" },
        { s: 'kim-dad', f: 'happy', t: "I copied the sign." },
        { s: 'kim-mom', f: 'neutral', t: "Mm. {|}Drink the tea anyway." }
      ] },
      { n: "He drank it. All of it, in front of her, while she watched his throat. Then she sat down on the step on Solar's other side, with her back to the stone balustrade, and the three of them sat in a row looking out at the town.", sfx: 'soft' },
      { n: "She didn't say anything about home. Solar waited for it. In the car, in the back, in my mirror: she'd said one or the other every day she'd been here, and Solar had stopped hearing it the way you stop hearing a clock, and now that it wasn't there she could hear the place where it went." }, // Dec 13 2026 (review) (she was gone 9/23-11/22)
      { n: "Instead her mother talked about windows. The end of December, at home, was windows. Every year. The whole house, inside and out, with newspaper and vinegar, her husband holding the ladder and complaining, Nana barking at the squeegee as if it had insulted him personally. She said who'd be holding the ladder this year, she didn't know. She said the squeegee was in the cupboard under the stairs and Nana would find it the minute they were through the door. She said it all in her flat bank voice, looking straight ahead, and none of it was a question." },
      { n: "And her hand came across in the dark between them and took hold of Solar's coat sleeve. At the wrist. A pinch of the cloth between finger and thumb, the way you'd hold a child's sleeve crossing a road. She didn't look at it. She went on talking about vinegar." },
      { choose: [
        { t: "(Let her hold on. Don't say anything about it.)", notes: 3, then: [
          { n: "She let her. She sat with her sleeve held and listened to the windows, and the ladder, and how you dried the glass with a newspaper so it didn't streak, and her mother's fingers didn't let go of the cloth once, not when she pointed, not when she laughed at her husband, not when she poured him the last of the tea one-handed and spilled it." }
        ] },
        { t: "(Put your hand over hers.)", notes: 3, flag: 'eqx-kimmom-sleeve-held', then: [
          { n: "She put her hand over her mother's, on her own sleeve, so that her mother's fingers were caught between the coat and her palm." },
          { n: "Her mother looked down. At the two hands. For a long moment her face did nothing at all." },
          { s: 'kim-mom', f: 'neutral', t: "...Mm." },
          { n: "She didn't let go. She didn't take it back. She looked away again, at the town, and went on about the vinegar, and her voice was exactly the same and her hand wasn't." }
        ] },
        { t: "Mom. You can ask. Out loud. I don't mind.", notes: 2, flag: 'eqx-kimmom-may-ask', then: [
          { n: "Her mother stopped talking. She turned her head and looked at her, the whole crossword at once." },
          { s: 'kim-mom', f: 'neutral', t: "I know you don't. {|}That's why I'm stopping." },
          { s: 'kim-mom', f: 'serious', t: "You don't mind. Something does. Something minded very much, all year, and kept every one. I heard them in the tin. I'm not giving it any more of mine." },
          { n: "She looked away again. Her fingers stayed on the sleeve." }
        ] }
      ] },
      { n: "The men came down off their ladders. The new rope hung across the torii, gold in the lanterns, the paper zigzags turning very slowly in the air. At the stall, the old woman counted eleven gingko nuts into a twist of newspaper and held them out to Solar's father without a word, and he bowed to her, and took them, and bowed again." },
      { ifBefore: '1/1', then: [
        { s: 'kim-dad', f: 'happy', t: "Saturday. New Year. I'm filming it. Everybody. The whole household on the steps. I've bought four tapes." }
      ], else: [
        { s: 'kim-dad', f: 'happy', t: "Next New Year I'm filming everybody. The whole household on the steps. I've bought four tapes. I'll use them up before then; that's all right. Any day's New Year if I've got a tape in." }
      ] },
      { s: 'kim-mom', f: 'neutral', t: "Mm." },
      { s: 'kim-dad', f: 'neutral', t: "And I'll drink something first. I promise. She'll watch me." },
      { n: "They went down together, all six of them in the end, Ken leading with Koromaru and Yukari at the back with her bow. Her mother went down the steps beside Solar, slowly, one at a time, with her free hand on the rail and the other one on Solar's sleeve, at the wrist, between finger and thumb.", sfx: 'steps-concrete' },
      { n: "She didn't say *home*. Not once, the whole way down. Her hand said it on every step." }
    ] },

    { after: '1/26', title: '8: the voice', place: 'Naganaki Shrine · Grounds', time: 'Evening', music: 'tender', scene: [
      // Mrs. Kim's turn. After 1/20 (the Kept) and 1/21 (the ward). The mothers' table and the tale book (shared with the
      // other two parent links): Mrs. Kim has the end and the tiger's voice. Reads eqx-ny-told-tiger / eqx-ny-skipped-tiger
      // (story-act5.js 1/1), eqx-kept-jihoon / eqx-reached-jihoon, dead.cherry. The fourth fortune stays tied and unread.
      { bg: 'naganaki-shrine-winter' },
      { n: "Winter had settled in hard and wasn't leaving. The kind of cold that got into the gravel and stayed there all day, so the path squeaked underfoot like snow, and the water basin had a lid of ice in the morning that the priest's boy broke with a ladle handle and that had grown back by four." }, // Dec 13 2026 (review) (rank 8 can play in February)
      { n: "Her mother was standing at the branch." },
      { n: "The one by the main hall, low and bare, where on New Year's morning the three of them had tied their fortunes side by side. She stood in front of it with her back to a stone lantern and her coat buttoned to the throat and her gloves in her pocket, not on her hands, never on her hands now; and she was looking at the knots." },
      { n: "Four. Three white knots in a row on one twig, so close the papers touched, gone a little gray with weeks of weather. And at the end of the row, a little apart, the fourth. Folded the same way. The paper still white." }, // Dec 13 2026 (review) (rank 8 can play in February)
      { s: 'kim-mom', f: 'neutral', t: "Four. Still four." },
      { s: 'kim-mom', f: 'neutral', t: "I come up and check. Wednesdays and Saturdays. Your father thinks I come for the air." },
      { n: "She didn't touch the fourth one. Her hand went up toward it, once, the bare hand with the red line round the wrist where the seam was, and stopped a hand's width short, and came down again." },
      { s: 'kim-mom', f: 'serious', t: "{_Don't read it_}." },
      { s: 'solar', f: 'neutral', t: "I wasn't going to." },
      { s: 'kim-mom', f: 'neutral', t: "Good. I'm not either. I've had enough of my hand on things I didn't write. I'm not reading something nobody wrote." },
      { n: "She turned away from it and put her back to the lantern again, and looked at her daughter properly for the first time, top to bottom, shoes, coat, hands, face, the way she'd looked at her on the step of every house they'd ever lived in." },
      { s: 'kim-mom', f: 'neutral', t: "You came down for water. On the twenty-first. At three. And I said a thing." },
      { s: 'kim-mom', f: 'neutral', t: "I'm not taking it back. I was happy. Down there. I remember it now, a little. Not the place. The happy. Like the end of a bath. And all those people in the rows that Thursday, smiling, with the roots going in. I know exactly what their faces felt like from the inside." }, // Dec 13 2026 (review) (rank 8 can play weeks after 1/20)
      { s: 'kim-mom', f: 'serious', t: "So don't let anybody tell you they didn't know. They knew. It's just that it was nice." },
      { ifFlag: 'eqx-kept-jihoon', then: [
        { ifFlag: 'eqx-reached-jihoon', then: [
          { s: 'kim-mom', f: 'neutral', t: "That Park boy has marks round both wrists like he's been tied. He wears his sleeves down. He came to the dining room on Sunday and sat at the very end and didn't eat, and I put rice in front of him, and he looked at me." },
          { s: 'kim-mom', f: 'neutral', t: "...He ate it. I'm not saying anything else about that boy. I'm just saying he ate it." }
        ], else: [
          { s: 'kim-mom', f: 'neutral', t: "That Park boy couldn't see for a week. In the ward. Nobody would sit with him; he kept telling them to go away, and they went. I didn't go. I read him the signs." },
          { s: 'kim-mom', f: 'neutral', t: "The fire exits. The menu. The rules for visitors. Every sign on that floor. He said nobody had ever read him a fire exit in his life. I said somebody should have. ...I'm not saying anything else about that boy." }
        ] }
      ] },
      { ifFlag: 'dead.cherry', then: [
        { n: "The bakery by the station had its shutter down. Her mother walked past it every morning on the way to nowhere, Solar knew, and put her bare hand flat on the cold metal as she went by, and didn't stop, and didn't say why." }
      ] },
      { n: "Her mother opened her handbag, the big black one, and took out a notebook.", sfx: 'bag' },
      { n: "A plain school notebook. Blue cardboard cover, thirty-six pages, the kind they sold in packs of five at the stationer's by the station. Somebody had written on the cover in English, in a looping hand, *the story*, and under it somebody else, in Korean, small and square and very neat, *이야기*, and under that, in her mother's blunt marker, pressing hard, the Japanese, *おはなし*, as if three people had each needed to be sure." },
      { s: 'kim-mom', f: 'neutral', t: "We're writing it down. The three of us. Before it goes anywhere else." },
      { n: "Solar knew. Everybody in the dorm knew. Since the second of January, every night, the three of them at the dining table: Solji at one end with the lamp turned toward her, because she couldn't be in a room without the light on now; Miseon at the other with her back to the wall, because she barely slept; and her mother in the middle, in the chair dragged in from the lounge with three cushions behind her, because she slept sitting up and might as well sit up somewhere useful. The fathers went to bed. The mothers stayed at the table. Nobody went into the dining room after eleven without knocking on the frame first." },
      { s: 'kim-mom', f: 'neutral', t: "Mrs. Lee from New York has the beginning. The mother walking home over the hills. In English, because that's how she told it. Mrs. Lee from Incheon has the middle, the children and the tree and the rope, in Korean. She writes like a contract." },
      { s: 'kim-mom', f: 'neutral', t: "I've got the end. And the voice." },
      { ifFlag: 'eqx-ny-told-tiger', then: [
        { n: "She opened it at her pages. The end, written out in Korean in her square hand, all of it, the rope, the rotten one, the field gone red; and in the margins, in pencil, notes in Japanese, small, like a student's: *slower here. pause. she would pause here.* Every line Solar had told on the step at New Year, word for word. Her mother had always remembered everything anyone said to her; it was the worst thing about her." },
        { n: "And then half a page, blank, with a heading in the same hand. *목소리.* The voice." },
        { s: 'kim-mom', f: 'neutral', t: "You did it. On New Year. My voice. Doing its voice. Better than I ever did." },
        { s: 'kim-mom', f: 'neutral', t: "I've written down every word you said except how it sounded. You can't write how a thing sounds. I tried for a week. I wrote *low*. I wrote *like a man who's eaten*. It's rubbish. It's a recipe for a voice." }
      ], else: [
        { ifFlag: 'eqx-ny-skipped-tiger', then: [
          { n: "She opened it at her pages. The end, in Korean, in her square hand: the brother and sister at the top of the tree, the rope coming down out of the clear sky, the two of them climbing up into the light. Every line Solar had told on the step at New Year." },
          { n: "And then three pages with nothing on them but a heading. The same heading, three times, in three hands. *The tiger.* *호랑이.* *とら.*" },
          { s: 'kim-mom', f: 'neutral', t: "You left it out. Kindly. On the step." },
          { s: 'kim-mom', f: 'neutral', t: "Mrs. Lee from Incheon says leave it out. She says it's had enough of us; it doesn't get the book as well. Mrs. Lee from New York says ask you. I've got the deciding vote. I haven't used it in weeks. That's the longest I've ever not decided anything." }, // Dec 13 2026 (review) (rank 8 opens 1/26, over three weeks after New Year)
          { s: 'kim-mom', f: 'serious', t: "It's wrong without it. A rope with nothing chasing anybody up it is just a story about climbing. Nobody needs telling about climbing." }
        ], else: [
          { n: "She opened it at her pages. There was nothing on them. A heading, in her square hand, *끝*, the end, and under it the first line begun and crossed out, and begun again, and crossed out, five times, down the page, like somebody trying a key in a lock." },
          { s: 'kim-mom', f: 'neutral', t: "We sat with the pens. On the second. All night. Nobody could find the first line. Mrs. Lee from New York cried. Mrs. Lee from Incheon didn't, which was worse." },
          { s: 'kim-mom', f: 'neutral', t: "You know it. You've got it from all three of us. Tell me the end." },
          { n: "So Solar told her. On the frozen step, with her mother writing it down as she said it, fast, in Korean, her pen going, not looking up. The rope. The rotten one. The field gone red. Her mother wrote every word and then stopped, at the bottom of the page, with the pen lifted.", sfx: 'scratch' }
        ] }
      ] },
      { s: 'kim-mom', f: 'neutral', t: "I did the voice. Every night. You'd pull the blanket up to here and I'd stand in the door and do it. *Open the door, it's only me.* Low. And you'd scream into the pillow, and your father would shout from downstairs that I'd ruined you, and I'd do it again." },
      { n: "She stopped. Her hand had gone to her throat, flat, the way you'd check a scarf was there." },
      { s: 'kim-mom', f: 'sad', t: "And it did it too. On the steps, in October. Jaeseok told me. It stood on those steps in my vest and did my voice doing the voice. To my husband. Better than me." },
      { s: 'kim-mom', f: 'serious', t: "So now. {|}If I do it. Which one of us is it?" },
      { n: "She held the notebook open on her knee at the blank half page. Her pen was in her hand. Her hand was white at the knuckles and the pen didn't move. Behind her the bare branch moved in the wind and the four knots knocked together, very softly, paper on paper." },
      { choose: [
        { t: "(Do it together. Her line, your mouth beside hers, until she can do it alone.)", notes: 3, flag: 'eqx-kimmom-voice-together', then: [
          { n: "She sat down on the step beside her, close, shoulder to shoulder, the way the three mothers stood everywhere now, and said it with her. Quietly. In Korean. *Open the door. It's only me.*" },
          { n: "Her mother's voice came out under hers, thin, a half-step behind, the way you'd sing a hymn you only half knew. She looked furious about it." },
          { n: "They did it again. Solar dropped half a word on the second time; her mother didn't notice. On the third, Solar stopped altogether, and her mother went on without her, alone, low, in the dark on the frozen step: *open the door, it's only me*; and it was terrible. It was the worst tiger Solar had ever heard. It was a woman from a bank doing a pantomime villain at a child's bedroom door, putting in far too much, chin down, eyes wide, and the old woman at the stall looked up from her gingko pan and laughed out loud, a cracked bark of a laugh, and covered her mouth with her rag." },
          { n: "Her mother heard it. She looked at the old woman. And then she was laughing too, both hands over her face, the notebook sliding off her knee." },
          { s: 'kim-mom', f: 'happy', t: "That's mine. That's my terrible voice. Oh, it was awful. It never once got it that bad. It never got it bad enough." },
          { s: 'kim-mom', f: 'neutral', t: "...That's how I'll know. If it's good, it isn't me." }
        ] },
        { t: "(Do the voice for her. Let her write it down her way.)", notes: 2, flag: 'eqx-kimmom-voice-solar', then: [
          { n: "Solar did it. Low, in Korean, on the frozen step: *open the door, it's only me.* She did it her mother's way, and felt her mother go still beside her." }, // Dec 13 2026 (review) (she did the voice at New Year only on eqx-ny-told-tiger)
          { n: "Then her mother put her head down and wrote. Not the words; she had the words. Stage directions, in Japanese, in pencil, squeezed into the half page like a recipe: *chin down. slower than you think. the 'only' too long. you're tired of waiting. you've eaten already and you're still hungry.*" },
          { s: 'kim-mom', f: 'neutral', t: "Again." },
          { n: "Solar did it again. Her mother crossed out *slower than you think* and wrote *slower than that.*" },
          { s: 'kim-mom', f: 'neutral', t: "I'll practice. In the bath. Mrs. Lee from Incheon will hear me through the wall and think it's come back. ...I'll warn her first." } // Dec 13 2026 (Kat's answers) (American spelling)
        ] },
        { t: "Leave the voice out, Mom. The end doesn't need it. Just the rope.", notes: 2, flag: 'eqx-kimmom-voice-none', then: [
          { n: "Her mother looked at the blank half page for a long time." },
          { s: 'kim-mom', f: 'neutral', t: "...Rubbish." },
          { n: "But she didn't argue. She wrote two words in the middle of the empty half page, in brackets, small, in pencil, and closed the book on the pen. Solar read them upside down. *(the voice here)*.", sfx: 'book-close' },
          { s: 'kim-mom', f: 'neutral', t: "I'll leave it a space. Somebody can do it at home. In a house with a door that only opens one way." }
        ] }
      ] },
      { n: "On the way down she held Solar's arm. Not the sleeve now: the arm, all four fingers and the thumb. Halfway down, under the third lantern, she said, *When we—*, and stopped." },
      { n: "She bit it off. Solar heard her teeth meet. She stood on the step with her mouth shut on the rest of it and her eyes on the dark at the bottom of the hill, and then she went on down." },
      { s: 'kim-mom', f: 'neutral', t: "Nothing. It was nothing. I was going to say something about the dog." },
      { n: "Her hand on Solar's arm didn't loosen all the way to the dorm." },
      { place: 'Iwatodai Dorm · Dining Room', time: 'Late Night', bg: 'iwatodaidorm-diningroom-night', music: 'night', soft: true },
      { n: "At eleven, the mothers' table." },
      { n: "Solar sat on the third stair, where you could see into the dining room through the open door without being in it, with her knees up and her chin on them. The lamp over the table. Solji at the end of it with the light turned her way, writing in English, her lips moving. Miseon at the far end with her back flat to the wall, writing in Korean, very fast, not moving her lips at all. And in the middle, in the lounge chair, propped upright on three cushions with the blue notebook on the table in front of her, her mother, with her pen in her hand and her eyes on the page and her mouth, every so often, shaping something low and slow that didn't come out." },
      // CG: eqx-mothers-table — late at night in a dormitory dining room under one hanging lamp, three women writing in one open blue school notebook between them: Solji Lee at the end with the lamp turned toward her, Miseon Lee with her back flat against the wall, and Mrs. Kim (Han Soyeon) in the middle propped upright on cushions in an armchair; Solar sitting on the stairs outside the open door, chin on her knees, watching.
      { cg: 'eqx-mothers-table' },
      { n: "At five to twelve her mother looked up, straight at the stairs, as if she'd known all along." },
      { s: 'kim-mom', f: 'neutral', t: "Go to bed." },
      { n: "Solar didn't. Her mother looked at her a moment longer and then went back to the page." },
      { cg: null },
      { n: "At midnight the room went red." },
      { n: "It went the way it always went, everything at once: the lamp, the clock over the door, the hum of the fridge through the wall; and the color of everything gone over to the color of the inside of an eyelid. And at the dining table, where three women had been sitting, there were three coffins. Upright, in their chairs, side by side, facing the door. The notebook lay open on the table between them where the hands had been. Three pens on the page.", sfx: 'tick' },
      { n: "Solar went in. She hadn't decided to. She stood at the end of the table and looked down at the book." },
      { n: "Her mother's half page. In the red it looked different. The ink looked darker, the letters heavier, pressed further into the paper than her mother's pen could have pressed them, as if somebody had gone over every word again, slowly, in a heavier hand; and for a moment, standing there in the red with her pulse in her ears, Solar couldn't tell where her mother had written and where she hadn't." },
      { n: "She didn't touch it. She pulled out the fourth chair, the one at the corner nobody used, and sat in it, facing the door with them, with her hands flat on the table, and kept the hour like that.", sfx: 'creak' },
      { n: "At one the color drained out of the room the way it came in. Her mother was in her chair with the pen in her hand. She looked at Solar in the corner chair without any surprise at all." },
      { s: 'kim-mom', f: 'neutral', t: "...You're in Mrs. Lee's chair. The other Mrs. Lee. She sits there when her back's bad." },
      { n: "Solar looked down at the notebook. Her mother's page. It was her mother's ink, blue and ordinary, and her mother's square blunt hand, and nothing on it was heavier than anything else." },
      { n: "She stayed in the chair anyway, until the sky over the river went gray, and nobody told her to go to bed again." }
    ] },

    { after: '2/9', title: '9: don’t turn back', place: 'Naganaki Shrine · Grounds', time: 'Evening', music: 'tender', scene: [
      // Both. Where they stop asking (story-act5.js 3/1 reads ifRank 9: Mrs. Kim slides the car keys across the table). Mr.
      // Kim's: no more plans for the drive. Mrs. Kim's: her hand lets go; she unties September's bad fortune (rank 1: "The
      // person you're waiting for, don't turn back for them") and goes ahead. She decides the keys are Solar's and keeps them
      // till she knows when (3/1). Reads eqx-setsubun, eqx-valentine, eqx-kimmom-sleeve-held.
      { bg: 'naganaki-shrine-winter' },
      { n: "February came in under the cold like a hand under a door. Nothing had changed and everything had moved a little: the light stayed on the hill ten minutes longer, and the plum tree by the stall had buds on it hard and red as the heads of matches, and in the gravel by the main hall there were still soybeans from Setsubun, pressed in by days of feet, that the priest's boy had given up sweeping." }, // Dec 13 2026 (review) (rank 9 can play well after 2/9)
      { ifEvent: 'eqx-setsubun', then: [
        { n: "There were still soybeans in the dorm too. Under the shoe shelf, in the cracks of the genkan, one in the toe of Solar's left boot that she'd found that morning. And on the shoe shelf, facing the door, the paper-plate tiger with its felt-tip stripes, where Taejoon had put it down after he took it off. Nobody had moved it. Her mother had thrown at it overhand, hard, with her mouth set, and hit it in the eye every time." }
      ] },
      { ifEvent: 'eqx-valentine', then: [
        { n: "Her father had a chocolate box in the inside pocket of his fleece. Solar could see the corner of it. There was one left in it, she knew; he'd been not-eating the last one since the fourteenth. He'd cried at the dining table when the mothers gave them out. He'd cried so hard Jaesang had had to pass him a napkin." }
      ] },
      { n: "He was reading the signs again. The same ones; he knew them by heart now and read them anyway, out loud under his breath, the way some people pray. When he got to the end of the rules for the fortunes he stopped in front of the drawers and didn't draw one." },
      { s: 'kim-dad', f: 'neutral', t: "I haven't drawn one since November. Twenty-seven, every time. *The person you're waiting for: will come.* And she came. I'm not pushing my luck with a shrine. It's been very decent to me." }, // Dec 13 2026 (Kat's answers) (five times fits only one rank-5 branch)
      { n: "He took his phone out. The cheap one from the Group, with the crack across the corner. He opened something and held it out to her: a note, in Korean, a long one, a list. *THE DRIVE HOME.* The rest stop on the expressway with the walnut cakes. Nana's groomer on the Friday. Petrol. The car wash with the tag. Her mother's sister on the Sunday, if there was a Sunday. *Nana: back seat, right side (window, two fingers down).* *Solar: back seat, left side (radio).*" },
      { s: 'kim-dad', f: 'neutral', t: "I've been planning it since September. Every night on the third floor, while Jaesang snores. I've changed the rest stop four times. I've timed the walnut cakes." },
      { s: 'kim-dad', f: 'neutral', t: "Do you know how I married your mother?" },
      { s: 'solar', f: 'neutral', t: "In a parking lot. At the lake. In 1991." },
      { s: 'kim-dad', f: 'happy', t: "In a parking lot at the lake in 1991. I asked her would she get in my car. That's all. Would she get in. I'd been practicing for a week; I had a speech. I said the first line and she was already opening the door." }, // Dec 13 2026 (Kat's answers) (American spelling)
      { s: 'kim-dad', f: 'neutral', t: "Twenty years she's let me think I asked her and she said yes. She didn't say anything. She picked it. Before I'd finished. I asked one question in my whole life, Solar-ya, and it was the wrong way round, and it didn't matter." },
      { n: "He looked at the list on the phone for a long time. Then he pressed something, and a little box came up asking if he was sure, and he pressed something else, and the list was gone.", sfx: 'beep' },
      { s: 'kim-dad', f: 'neutral', t: "I'll plan it when somebody's in the car. I'm very fast at planning. I'll do it at the first red light." },
      { s: 'kim-dad', f: 'neutral', t: "I'm not going to ask you anything. I've decided. I'm going to be the man at the back of the photo. It's where I'm best. Your mother says so, and she's never wrong about where to put me." },
      { n: "He put the phone away. His hands, empty, didn't know what to do; they went into the fleece pockets, and one of them found the chocolate box, and stayed there." },
      { place: 'Naganaki Shrine · The Rack', time: 'Evening', bg: 'eqx-ema-rack-night', music: 'tender', soft: true },
      { n: "Her mother was at the rack of strings. Not the plaques: the other one, by the stall, the frame of wires where the bad fortunes went, hundreds of white paper knots like moths in rows, gray with a winter of weather, some of them so old they'd gone soft as cloth and lost their shape." },
      { ifFlag: 'eqx-kim-r1-fortune', then: [ // Dec 13 2026 (Kat's answers) (Solar saw the fortune tied only in rank 1's live version)
  { n: "She was looking for one. Solar knew which before she found it. September. The first evening. *The person you're waiting for: don't turn back for them.* Her mother had said *rubbish* and folded it sharp and tied it in a hard double knot, the way you tie a thing you never want to have to untie." },
      ], else: [
        { n: "She was looking for one. Solar didn't know which, and then her mother told her, without turning round: September, before the bridge, an evening Solar hadn't been there for, a hundred yen from the box by the stall. *Small blessing. The person you're waiting for: don't turn back for them.* She'd said *rubbish* to the old woman and folded it sharp and tied it in a hard double knot, the way you tie a thing you never want to have to untie." }
      ] },
      { n: "She found it. Third wire from the top, toward the end, between a knot gone brown and a knot with a ladybird's wing stuck in it. Five months of rain and frost and sea wind. It had held." },
      { s: 'kim-mom', f: 'neutral', t: "...There. I knew where. I always know where I put things." },
      { n: "She began to untie it." },
      { n: "It took a long time. The knot had swollen with the wet and dried and swollen again, and the paper had gone hard as bark, and her fingers were stiff with the cold, and the seam round her right wrist pulled every time she turned her hand; Solar watched her mouth go thin at it, and go on." },
      { choose: [
        { t: "(Help her. Hold the wire still while she works at it.)", notes: 3, flag: 'eqx-kimmom-untied', then: [
          { n: "She took hold of the wire either side of the knot and held it still, so the whole rack stopped trembling, and her mother worked at the knot with her nails, and neither of them said anything, and after a long time it gave, all at once, the way old knots do, and the paper came away in her mother's hand." }
        ] },
        { t: "(Don't help. Let her do it herself.)", notes: 3, then: [
          { n: "She kept her hands in her pockets. Her mother didn't ask. She worked at the knot with her nails and her teeth set, and swore once, quietly, in Korean, at the paper, and the old woman at the stall looked up and looked away; and at last it gave, all at once, the way old knots do." }
        ] },
        { t: "Mom. You tied it so you'd never have to.", notes: 2, then: [
          { s: 'kim-mom', f: 'neutral', t: "I know what I tied it for. {|}I was there." },
          { n: "She didn't stop. After a long time it gave, all at once, the way old knots do." }
        ] }
      ] },
      { n: "She unfolded it. The paper cracked along its creases. The print had run a little in the wet and dried, but it was all there.", sfx: 'page' },
      { s: 'kim-mom', f: 'neutral', t: "*The person you're waiting for: don't turn back for them.*" },
      { ifFlag: 'eqx-kim-r1-fortune', then: [ // Dec 13 2026 (Kat's answers) (Solar heard it on the step only in rank 1's live version)
  { s: 'kim-mom', f: 'neutral', t: "I said rubbish. In September. On that step. I said I always go ahead and I've never turned back for anyone in my life." },
      ], else: [
        { s: 'kim-mom', f: 'neutral', t: "I said rubbish. In September. Out loud, to that old woman, and she didn't even look up. I said I always go ahead and I've never turned back for anyone in my life." }
      ] },
      { s: 'kim-mom', f: 'neutral', t: "And then I waited on a bridge because a voice asked me nicely. And I've been turning back for you on every step of this hill since November. Every step. I can feel my neck doing it." },
      { s: 'kim-mom', f: 'serious', t: "It isn't rubbish. {|}It's the only thing anybody's told me straight all year." },
      { n: "She folded it once along its old crease and put it in her planner, the fat black one, between two pages in March she hadn't written anything on. *That's where things go.* Solar didn't need her to say it." },
      { n: "Then she looked down at her own left hand, which had found Solar's sleeve while she was reading. At the wrist. Between finger and thumb. It had done it by itself; Solar could see her mother see that." },
      { ifFlag: 'eqx-kimmom-sleeve-held', then: [
        { s: 'kim-mom', f: 'neutral', t: "You put your hand over it. On the step, that night in the cold. It's gone there every day since. I never once told it to." }
      ] },
      { s: 'kim-mom', f: 'neutral', t: "I stopped asking out loud. {|}In January. You heard me stop." },
      { s: 'kim-mom', f: 'neutral', t: "This hasn't stopped. This is still asking. Every day it's asking. In the car, in the back, in my mirror." },
      { n: "She opened her fingers. One at a time, the way you'd take your fingers off a rail you'd been holding in a high wind. The cloth of Solar's sleeve came free. Her mother's hand stayed in the air between them for a moment, open, empty, and the knuckles were white and stayed white, as if it was still holding something." },
      { n: "Then she put it in her coat pocket. Solar heard keys." },
      { n: "She took them out. The plain ring. Three keys, the car-wash tag, the little enamel Samoyed with its chipped ear. She looked at them on her palm in the lantern light for a long time." },
      { s: 'kim-mom', f: 'neutral', t: "These are yours." },
      { s: 'kim-mom', f: 'neutral', t: "I've decided. I'm not giving them to you. Not tonight. I'll know when. Don't ask me when." },
      { n: "Solar didn't. Her mother closed her hand on them, and the teeth came out between her knuckles, and she put them back in the pocket and did the pocket up." },
      { place: 'Naganaki Shrine · Steps', time: 'Night', bg: 'naganaki-shrine-night', music: 'night', soft: true },
      { n: "At the top of the steps her mother stopped. She put her back to the torii's pillar, the great red one, and stood there in the cold with her hands in her pockets." },
      { s: 'kim-mom', f: 'neutral', t: "You go down first." },
      { s: 'kim-mom', f: 'neutral', t: "I'm not following you. I'll come when I come. I'll go past you at the bottom like I always do, and you'll be annoyed, and your father will still be parking." },
      { n: "Her father was halfway down already, ten steps below, turned round, with the camcorder up and its little red light on. He didn't say anything. He was the man at the back of the photo." },
      { n: "The steps went down from Solar's feet into the dark between the lanterns. A hundred and twelve of them. She had never once in her life gone down a flight of steps in front of her mother." }, // Dec 13 2026 (Kat's answers) (Naganaki Shrine has 112 steps everywhere)
      { choose: [
        { t: "(Go down. Don't turn round.)", notes: 3, flag: 'eqx-kim-down-alone', then: [
          { n: "She went down. One step, and the next, and the next, past her father and his red light, into the dark between two lanterns where the cold came up off the stone, with her back to the top of the hill and everything on it." },
          { n: "She didn't turn round. It was the hardest thing she'd done on that hill. Harder than the water, harder than the red. Her neck wanted to. Her whole back wanted to, the way your back wants to turn when you've left a door open behind you; and she let it want to, and went down." },
          { n: "At the bottom she stood under the torii with the new straw rope over her head and her hands in her pockets and looked at the road." },
          { n: "Footsteps. Not hurrying. Her mother's, one at a time, in her own time, and then her mother went past her. Without stopping. Without looking. The way she'd gone past her at the bottom of every flight of steps in that life, out into the road ahead, a step in front, as if there were a car to get to.", sfx: 'steps-grass' },
          { s: 'kim-mom', f: 'neutral', t: "Your father's still parking." }
        ] },
        { t: "(Go down. Turn round at the bottom anyway.)", notes: 2, flag: 'eqx-kim-turned-back', then: [
          { n: "She went down. All fifty-one, past her father and his red light, into the dark and out of it. At the bottom, under the torii, she turned round." },
          { n: "Her mother was at the top. Still there, small against the red pillar, not coming. She saw Solar turn. She didn't wave her on and she didn't come down. She took one hand out of her pocket and held it up, flat, palm out, the way you'd stop traffic." },
          { n: "Solar turned back to the road. When her mother came down at last, in her own time, she went past her without a word and out ahead, and her neck didn't turn once." }
        ] },
        { t: "I'll wait for you at the bottom, Mom.", notes: 2, then: [
          { s: 'kim-mom', f: 'serious', t: "Don't. {|}Waiting's what got me." },
          { s: 'kim-mom', f: 'neutral', t: "Go down. Be annoyed with me at the bottom. That isn't waiting. That's you." },
          { n: "Solar went down. Her mother came in her own time, and went past her at the torii without stopping, and out ahead, a step in front, as if there were a car to get to." }
        ] }
      ] },
      // CG: eqx-dont-turn-back — night, lantern-lit stone steps at a shrine seen from halfway: at the bottom under a torii hung with a new straw rope, Solar standing with her back to the climb; at the top, small against a red pillar, her mother Mrs. Kim (Han Soyeon) with her hands in her coat pockets, not following; between them, turned round on the steps, Mr. Kim (Kim Jaeseok) filming with a small camcorder, its red light on.
      { cg: 'eqx-dont-turn-back' },
      { n: "Her father came down last, filming the backs of them, the only way he'd ever got either of them. At the bottom he played it back on the little screen with his glasses pushed up, and looked at it, and closed it, and didn't say what was on it." },
      { s: 'kim-dad', f: 'neutral', t: "...Good. That's a good one. That's the twentieth." },
      { s: 'kim-mom', f: 'neutral', t: "It isn't New Year." },
      { s: 'kim-dad', f: 'neutral', t: "It is in my book." },
      { cg: null },
      { n: "They walked home along the river street, her mother in front, Solar in the middle, her father behind, catching up. Nobody held anybody. At the dorm door her mother went in first and didn't look back to see if Solar was coming, and Solar came.", sfx: 'steps-concrete' }
    ] },

    { after: '2/23', title: '10: a safe return', place: 'Naganaki Shrine · Grounds', time: 'Evening', music: 'tender', scene: [
      // MAX. Both. After The Rotten Rope (2/18): reads dead.junpei. Reads the 12/21 answer (`red`) only where it matters: H
      // (Mr. Kim lets himself plan one stop), stay (they know). Mrs. Kim writes "Rice in the cooker. Don't wait up." herself, on
      // an ema, in her own hand (the line the thing wrote in October; the 3/2 text and the HOAX ending use it). The keys stay
      // in her pocket (3/1). The fourth fortune stays tied and unread. Reads eqx-kim-ema-kept / -turned.
      { bg: 'naganaki-shrine-winter' },
      { ifFlag: 'dead.junpei', then: [
        { n: "Her father had sat on the stairs again on the night of the eighteenth. With the basin and the towel, the way he had on the night of the tin, though nobody was sick this time; there was nothing to be sick from. He'd just sat there, on the landing, between the second floor and the third, with the basin on his knees, until the sky over the river went gray. Solar had come down at four and he'd looked up at her and said, *the boy with the cap. He called me Mr. K. He carried my tray up in August when my back went. Every day, Mr. K, Mr. K*; and then nothing, for a long time, and then, *I never once asked his given name either.*" },
        { n: "It was Junpei. Everybody's. He'd have liked being asked." }
      ], else: [
        { n: "On the morning of the nineteenth, Junpei had come down to breakfast off the rope with both hands bandaged to the wrist and said *morning, Mr. K!* across the dining room, the way he had every morning since August, as if it were any morning at all; and her father had put down his chopsticks and got up and gone out of the room, and come back ten minutes later with his face washed, and eaten everything." }
      ] },
      { n: "The plum tree by the stall had come out. Not all of it: one branch, the one that got the afternoon sun off the sea, white, small, five petals each, and the smell of it on the cold air so faint you only caught it when you weren't trying. The old woman at the stall had moved her stool under it and sat with her rag-wrapped hands in her lap, looking up." },
      { n: "Her parents were at the branch. The New Year one, by the main hall. Side by side, not touching, her mother with her back to the stone lantern and her father with his back to nothing at all, because he'd never needed one." },
      { n: "Four knots. Three in a row, gone gray, so close they touched. The fourth at the end, a little apart, still white." },
      { s: 'kim-mom', f: 'neutral', t: "Still four." },
      { s: 'kim-dad', f: 'neutral', t: "Still four. I counted too. I count it every time she does. She doesn't know." },
      { s: 'kim-mom', f: 'neutral', t: "I know." },
      // Act VI tell (Dec 16 2026): eligible-so-far saves only (story-act5.js FEMC_EQX_SPRING, loaded before this file).
      ...(window.FEMC_EQX_SPRING ? [window.FEMC_EQX_SPRING.eligible([{ s: 'kim-mom', f: 'neutral', t: "It's still tied. I think it's waiting for spring." }])] : []),
      { n: "Her mother put her finger, very lightly, on the third knot. Her own. Not untying it: just touching it, the way you'd touch a sleeping animal to see if it was warm." },
      { s: 'kim-mom', f: 'neutral', t: "*A long journey. A safe return.* That's what mine said. I read it out at New Year, in front of everybody, and laughed. Too loud. Mrs. Lee from Incheon looked at me." },
      { s: 'kim-mom', f: 'neutral', t: "It doesn't say whose. I've been reading it for two months. A long journey, a safe return. It never once says whose." },
      { ifChoice: { red: 'H' }, then: [
        { s: 'kim-dad', f: 'neutral', t: "...I've let myself plan one thing. Just one. I'm allowed one, she says." },
        { s: 'kim-dad', f: 'happy', t: "The rest stop. With the walnut cakes. Only that. The rest I'll do at the first red light. I'm very fast." },
        { n: "Her mother didn't say anything. Her hand went to her coat pocket and patted it, once, flat, and Solar heard keys.", sfx: 'metal' }
      ], else: [
        { ifChoice: { red: 'stay' }, then: [
          { s: 'kim-mom', f: 'neutral', t: "Miss Kirijo told us. In January. What you said in the field. She sat us down in a row, the six of us, like a bank does when it's going to say no." },
          { s: 'kim-mom', f: 'neutral', t: "I'm not going to say anything about it. I'm a woman who's stopped. ...I'll say one thing. You said it because you wanted to. Not because anybody asked. I know the difference now. I'd know it in the dark." }
        ], else: [
          { s: 'kim-dad', f: 'neutral', t: "Wherever you get in a car, Solar-ya. Whichever car. You'll pick it. You'll be opening the door before anybody's finished the speech." }
        ] }
      ] },
      { n: "Her mother went to the stall. She bought a plaque from the old woman, a little wooden house with a horse on it, five hundred yen, and borrowed the marker on its string, and took it to the writing shelf, and stood there with her back to the stall's wall and the plaque flat on the shelf under her bare hand." },
      { n: "She wrote. Slowly. Solar watched the marker go, square and blunt, pressing hard, so hard the soft wood took the letters in.", sfx: 'scratch' },
      { n: "*Rice in the cooker. Don't wait up. — Mom*" },
      { n: "Her own hand. Her own words, the ones she'd left on the kitchen table on a sticky note every night of Solar's last year of school in that life, under the salt cellar, where she knew Solar would put down her keys. The ones something had written on a plaque on this rack in the autumn, in her hand, when she was underneath." }, // Dec 13 2026 (Kat's answers) (rank 3 can be November)
      { s: 'kim-mom', f: 'neutral', t: "There. {|}That's the one I wrote." },
      { ifFlag: 'eqx-kim-ema-kept', then: [
        { s: 'kim-mom', f: 'neutral', t: "You've got the other one. In your drawer. Under your socks. You look at it every morning; I hear the drawer. I'm your mother." },
        { s: 'kim-mom', f: 'neutral', t: "Keep it. That's the one it wrote. This is the one I wrote. Keep them both. You'll always know which is which. That's the only thing I want you to be sure of." }
      ], else: [
        { n: "The other one was still on the rack. Halfway along, at eye height, its wood still pale when every plaque round it had gone gray. Her mother hung hers beside it on the next hook, the two of them side by side, the same words, the same hand, as near as anybody could see." },
        { n: "Then she reached up and unhooked the old one, and carried it to the wooden box at the end of the rack where you put back charms you'd finished with, and put it in face down, and closed the lid on it." },
        { s: 'kim-mom', f: 'neutral', t: "The priest can burn it. He burns everything at the end of the year. That's his job. I've done mine." }
      ] },
      { n: "She hung hers on the rack. Facing out. Halfway along, at eye height, with her bare hand, the seam round her wrist showing red at the edge of her cuff when she reached up, and she didn't pull the cuff down over it." },
      // CG: eqx-own-hand — a winter evening at a shrine's plaque rack under lanterns, a middle-aged woman, Mrs. Kim (Han Soyeon), hanging a small wooden ema with her bare hand, a thin red scar round her wrist showing at the cuff; her daughter Solar beside her looking at the plaque; behind them Mr. Kim (Kim Jaeseok) holding a small camcorder; one branch of white plum blossom over the rack.
      { cg: 'eqx-own-hand' },
      { s: 'kim-dad', f: 'neutral', t: "One. Just one. The two of you at the rack. The twenty-first." },
      { s: 'kim-mom', f: 'neutral', t: "It isn't New Year." },
      { s: 'kim-dad', f: 'neutral', t: "It's been New Year every week since I bought the tapes." },
      { cg: null },
      { n: "He lifted the camcorder. The little red light came on. Her mother stood with her back to the rack, upright, chin up, her bank face on, facing him, the way she'd faced him for the nineteenth because she couldn't put her back to anything she couldn't see." }, // Dec 13 2026 (review) (rank 6 can play after December)
      { n: "And then, at the last second, she turned round." },
      { n: "On purpose. Solar saw her decide it. She turned her back to the camera and to her husband and to the whole open dark at the top of the hill, the trees and the steps and the lanterns and the night, for one second, two, and looked away into the trees as if somebody had called her name from them; the way she'd done in eighteen New Years out of nineteen, and hadn't been able to do since November." },
      { n: "Then she turned back. Her face had done nothing at all. Her hands, at her sides, weren't white." },
      { s: 'kim-dad', f: 'sad', t: "{_...She turned round_}." },
      { s: 'kim-mom', f: 'neutral', t: "Mm. Habit." },
      { n: "Her father lowered the camera and didn't play it back. He stood there with it hanging from his hand by its strap, and took his glasses off, and put them on again, and took them off." },
      { n: "Her mother came and stood in front of Solar. Close. In her eyeline, from the front, the way the whole house had learned to come up to each other. She looked at her daughter the way she always had, shoes, coat, hands, face, has she eaten, is she lying." },
      { s: 'kim-mom', f: 'neutral', t: "Rice in the cooker. {|}Don't wait up." },
      { n: "It wasn't a question. It had never been one. It was the thing she said instead of every question she didn't ask, every night, under the salt cellar; and Solar had read it ten thousand times and never once thought it was anything but a note about rice." },
      { choose: [
        { t: "I'll eat it cold. At two in the morning. Standing at the counter.", notes: 3, then: [
          { s: 'kim-mom', f: 'neutral', t: "Like a burglar. With your coat on. Out of the pot, with the rice paddle." },
          { s: 'solar', f: 'happy', t: "Like always." },
          { s: 'kim-mom', f: 'neutral', t: "Mm. Like always. I'll hear you. I always hear you. I just don't come down." }
        ] },
        { t: "(Get out the cat planner. Write it on today's page, in her format.)", notes: 3, flag: 'eqx-kim-planner-last', then: [
          { n: "She took out the cat planner, the one from September, soft now at every corner, and found today, and wrote it in, in her mother's format because there wasn't any other: *Shrine. Mom, Appa. Rice in the cooker. Don't wait up.*", sfx: 'scratch' },
          { n: "Her mother read it over her shoulder. All of it, to the end, the way she read everything." },
          { s: 'kim-mom', f: 'neutral', t: "You've left out a line. Third line. Your father always leaves out a line." },
          { s: 'solar', f: 'neutral', t: "Which line?" },
          { s: 'kim-mom', f: 'neutral', t: "...I'll tell you at home." },
          { n: "She heard herself say it. Solar watched her hear it. She didn't take it back. She didn't ask, either. It just stood there on the frozen gravel between them, a sentence with a place in it, and her mother let it stand." }
        ] },
        { t: "Don't wait up, Mom.", notes: 2, then: [
          { s: 'kim-mom', f: 'neutral', t: "I never do." },
          { s: 'kim-mom', f: 'neutral', t: "I sit up. With the light on and my back to the wall. That's different. Waiting is something you do for someone. Sitting up is something you do in your own chair." }
        ] }
      ] },
      { n: "They went down the hill together the way they'd always gone down anything, in that life, before any of it: her mother first, a step ahead, as if there were a car to get to; Solar in the middle; and her father at the back, filming nobody, catching up." },
      { s: 'kim-dad', f: 'happy', t: "That's my whole marriage. Catching up." },
      { s: 'kim-mom', f: 'neutral', t: "Mm. You're very good at it." },
      { n: "At the bottom, under the torii, her mother stopped, and patted her coat pocket once, flat, the way you'd pat a thing to make sure it was still there. Then she went on ahead into the road." }
    ] }
  ],
  // MAX (rank 10): what time together plays after it, at their spot (shrine, Wed/Sat evening).
  afterMax: [
    { place: 'Naganaki Shrine · Grounds', time: 'Evening', music: 'tender', scene: [
      { bg: 'naganaki-shrine-winter' },
      { n: "Her father was reading the signs out loud. All of them, from the board at the bottom of the steps to the rules for the bell rope, for nobody, in his reading glasses, from memory now. Her mother walked a step behind him with his notebook open, checking." },
      { s: 'kim-mom', f: 'neutral', t: "Third paragraph. You've left out a line." },
      { s: 'kim-dad', f: 'happy', t: "I left it out on purpose. So you'd have something to do." },
      { s: 'kim-mom', f: 'neutral', t: "Mm. Twenty years you've been leaving it out on purpose." },
      { n: "The barley tea went round in its thermos lid, three ways, her father drinking first while her mother watched his throat. At the stall the old woman counted gingko nuts into a twist of newspaper and held it out to him without a word, as if he were still on the payroll, and he bowed for it, twice.", sfx: 'clink' }
    ] },
    { place: 'Naganaki Shrine · The Branch', time: 'Evening', music: 'eerie', scene: [
      { bg: 'naganaki-shrine-night' },
      { n: "Her mother checked the branch. She always did. Four knots: three gray, so close they touched, and the fourth at the end, still white." },
      { s: 'kim-mom', f: 'neutral', t: "Still four. {|}Don't read it." },
      { s: 'solar', f: 'neutral', t: "I wasn't going to." },
      { n: "Her father filmed the branch, for the tapes, because he filmed everything now. Afterwards, on the step, he played it back with his glasses pushed up and his face close to the little screen, and went quiet, and played it again." },
      { n: "Three knots. In a row, gray, touching. On the little screen the twig went on past them, bare, to its end, and there was nothing tied there at all." },
      { s: 'kim-dad', f: 'neutral', t: "...Cheap camera." },
      { s: 'kim-mom', f: 'neutral', t: "Mm. Cheap camera." },
      { n: "Neither of them looked back up at the branch. Her mother took his arm, and Solar's, and they went down." }
    ] }
  ]
});
}
