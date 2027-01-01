/* Persona 3: Equinox · Jaesang & Solji Lee (Solar's Runners parents) · Hanged Man XII. Couple link (femc-equinox-game.html).
   Format: link fields in assets/femc/game/core.js ("Links" header), scene lines in assets/femc/game/scene.js.
   Shape: the stub fields from assets/femc/equinox/data/links.js (moved here; status / todo dropped).
   Written: ranks 1–10 and afterMax (ranks 7–10 and afterMax Nov 20, round 5; rank 10 is MAX: maxRank 10, no perks in Equinox,
   so MAX unlocks the two afterMax scenes at the fountain).
   Speakers: 'jaesang-runners' and 'solji-runners' (config.js `faces` gives them their Equinox faces). Turns: rank 1 both
   (Solji asks, Jaesang states), rank 2 Solji, rank 3 Jaesang. Solji is taken on 9/23 (story-act3.js eqx-equinox) and comes
   back on 11/22 (story-act4.js eqx-1122), so every rank that could be played late branches:
     ifEvent 'eqx-equinox'  the mothers are gone: a rank written for both / for Solji plays a shorter version led by Jaesang
     ifEvent 'eqx-1122'     inside that, she's back (the seams, can't be touched on the back, doesn't remember the tale)
     ifEvent 'eqx-1023'     Jaesang has been down the Well and seen her worn face on the steps (rank 3);
                            ifFlag 'dead.shinjiro' inside it.
   Rank 1 (after 8/29, Sunday evening, the fountain at Paulownia Mall: Solji's after-dinner walk, round and round; Jaesang's
     plan in a graph-paper notebook he hates; item three is MARCH; Ishida ten steps behind; Mrs. Oka at the boarding house gate).
     Records the couple's ask ("take her home"): tally asks.parents-runners yes / no / choose (+ cakes / choose; the
     "stay" options ("Add an item" / "Cross out March") add asked + cakes and sets eqx-asked-parents-runners; the choose option sets
     eqx-choose-parents-runners). Reads ifEvent eqx-three-dads (the declined card). Late version: Jaesang alone walks her loop.
   Rank 2 (after 9/12, Sunday: her ten o'clock call from eight hundred meters away; the evening at a Paulownia Mall boutique, a
     three-way mirror, a dress for the moon-viewing on the 23rd; Solji is hungry all the time and says yes to everything).
     Reads ifEvent eqx-moon-ask, the romance standing (dating(): haechan / minji / akihiko, else a nobody line).
     Sets eqx-solji-dress-green | eqx-solji-dress-own (cosmetic), eqx-solji-cakes-taken (she takes the rice cake out of her
     mother's handbag; nothing reads it yet). Late version (after 9/23): Jaesang brings the dress Solji bought on the 15th, a
     note in her pencil; sets eqx-solji-dress-late if Solar puts it on.
   Rank 3 (after 10/11, the fountain in October; nobody ten steps behind him now; he walks Solji's loop at her pace, her
     reading glasses in his breast pocket; the plan says only *1. Find your mother.*; he calls her number at 7:15 in the evening
     too, and Solar, only Solar, hears a phone ring once across the atrium; he asks to be told the bedtime story he was never
     home for). Sets eqx-heard-solji-phone (always), eqx-jaesang-tale-skipped | eqx-jaesang-tale-whole (or nothing).
     Shinjiro caught him by the collar on a stair (fair groundwork for 10/23, never marked). Its ending branches on ifEvent
     eqx-empty-chair (the fathers live at the dorm from 10/26). Late version (after 11/22): she's back and he walks the loop
     for her.
   Turns 4–6: rank 4 Solji (from where she isn't), rank 5 Jaesang, rank 6 Solji (back).
   Rank 4 (after 10/31, Sunday = Halloween; the dorm roof at ten in the morning (skipped after eqx-1122), then the fountain
     at evening, paper bats and a children's stamp rally): Sunday at ten doesn't ring. Jaesang listens to the eleven
     voicemails from Solji he's moved phone to phone since '98 (one a night since the bridge); plays the 2001 one (Solar at
     nine trick-or-treating as a businessman in his blue Milan tie, "come home and see it"). Lives with asks.parents-runners
     (eqx-asked-parents-runners / ifChoice yes / choose / else no). A twelfth has appeared on his dead phone: "Solji. Sun
     10/31. 10:00 AM. 0:41." Choice: listen alone (eqx-solji-vm-heard; her rank-2 words, the fountain, the lullaby hummed,
     "Six o'clock. The fountain. Wear something warm."), then tell him (eqx-solji-vm-told, he deletes it) or hide it
     (eqx-solji-vm-hid) | delete it (eqx-solji-vm-deleted, Solar presses it) | leave it pending (eqx-solji-vm-kept, his
     breast pocket). Reads dead.shinjiro (rice at the grave / "fix your chopsticks"), eqx-1122 + ifBefore 12/1 (ward /
     dorm), ifEvent eqx-1122 for the twelfth's date line. The little witch, the full-size bars.
   Rank 5 (after 11/25, Thursday; always after 11/22: ifBefore 12/1 he's come from the Tatsumi ward, else from the dorm):
     the stationer's, a new graph-paper notebook; "1. Find your mother." crossed out once (he didn't do it); forty-one
     stitches counted through the door; she asked if anyone got him a cake (his birthday 10/9); "always is an opening
     position"; does anything cross through a door? (Hanni's palm, smooth at home); "2. Take her home. Before it sets."
     (MARCH); "Tell me what to do, Solar." Choice: take her home (eqx-jaesang-take-her) | yours and hers
     (eqx-jaesang-his-call: "3. Decide.") | hidden "Then don't pick" ask (tally asked +1, cakes +1, sets eqx-asked-parents-runners
     again). Reads dating() haechan / minji / akihiko at the ward, eqx-solji-vm-kept / -told. He throws the coin overhand.
   Rank 6 (after 12/16, Thursday; the mall at Christmas, Solji's first evening out since the field, in a loud yellow coat
     Jaesang bought her): she walks the fountain the other way round and doesn't stop at the shoe shop (she can't remember
     which way she went); the FRONT sign on their door; she says no to things now. Reads eqx-solji-cakes-taken. "Is that what
     I did to you?" Choice: no (eqx-solji-not-same) | a little (eqx-solji-same) | what I answered was mine
     (eqx-solji-answer-mine; reads ifChoice asks.parents-runners). Then she asks for a hand on her back ("I'd rather know what
     it costs"): (hand flat on the seam) eqx-solji-back-held | (her hand instead) eqx-solji-back-hand | "ask me again"
     eqx-solji-back-later. Reads eqx-solji-vm-kept, eqx-1221 (one line: nobody says the landlady's name). SUN 10 on her palm.
   Flags this file sets (all new, for flags.js): eqx-asked-parents-runners (should join story-act4.js ASKED),
   eqx-choose-parents-runners (should join MINE), eqx-solji-dress-green, eqx-solji-dress-own, eqx-solji-dress-late,
   eqx-solji-cakes-taken, eqx-heard-solji-phone, eqx-jaesang-tale-skipped, eqx-jaesang-tale-whole; ranks 4–6:
   eqx-solji-vm-heard, eqx-solji-vm-told, eqx-solji-vm-hid, eqx-solji-vm-deleted, eqx-solji-vm-kept, eqx-jaesang-take-her,
   eqx-jaesang-his-call, eqx-solji-not-same, eqx-solji-same, eqx-solji-answer-mine, eqx-solji-back-held,
   eqx-solji-back-hand, eqx-solji-back-later (nothing reads the rank-6 ones yet). Choice: asks.parents-runners. Tallies
   added at rank 5: asked, cakes (the hidden ask).
   Ranks 7–10 (round 5; the three parent files share one canon: "the mothers' table" from 1/2, the three mothers up at the
   dorm dining table most nights, three coffins facing the door at midnight; "the tale book", a blue school notebook labeled // Dec 13 2026 (Kat's answers) (American spelling)
   THE STORY in which they write the tale back down, Solji the beginning in English, Miseon the middle in Korean, Mrs. Kim
   the end and the tiger's voice; the fourth New Year fortune stays tied and unread):
   Rank 7 '7: the light' (after 12/26, Sun; Jaesang leads; Mitsuru's six wait at the canal-door bench): the camping lantern
     from the Port Island hardware store (Solji asked for nothing at Christmas: she's practicing no); is the light on in her
     room in the hour?; through October he ate supper across from a Solji who passed the salt with her right hand (she
     passes with her left), worked out on the bathroom floor on 12/22; the bridge shoes he stood in the genkan, Taejoon
     walking past in his shoes; he asks what she answered on 12/21: (tell him) eqx-jaesang-told-red, branches on `red`
     R / S / H / stay / equinox | eqx-jaesang-red-pending. Red Hour: the lantern dies, two coffins; (hold the phone's light
     up for the hour) eqx-solji-light-held | shut the door.
   Rank 8 '8: lexington, park, madison' (after 1/23, Sun; Solji leads; after the Kept and the ward): she walks the fountain
     the right way round again (found it in January); the tale book; reads eqx-ny-told-tiger (her pages are Solar's words) /
     eqx-ny-skipped-tiger (blank from the first hill; the three argued about asking) / neither (one crossed-out line). Solji
     told it with the hills as Manhattan avenues, one rice cake at every avenue: eqx-solji-avenues | eqx-solji-tale-tiger
     (the tiger's voice done nicely, "like it was asking") | eqx-solji-tale-plain. The rows' smiles at the ward. Reads
     eqx-solji-light-held. Ends at the mothers' table at one a.m.: Solar spells Madison.
   Rank 9 '9: the original' (after 2/10, Thu; both; they stop asking): after Setsubun (Solji couldn't hit Taejoon: "I'd have
     had to aim"); Jaesang reads the plan, stops saying "you're coming home", hands her the original notebook and doesn't take
     it back when she puts it down; "I'll keep a copy" (3/1's copy, story-act5 eqx-packing, is that copy); Solji: her fortune
     said wait, so she'll wait and not ask once ("I'd ring the office"). Reads eqx-jaesang-his-call, eqx-solji-back-later
     (Solji crosses out item four), eqx-asked-parents-runners. Sets eqx-jaesang-plan-left (always; Solar takes the notebook).
   Rank 10 '10: what you hold' (after 2/20, Sun; MAX; both): reads dead.junpei (Solji's grief for the boy who told her jokes;
     Jaesang moves the inch and holds her hand) / else everybody came up (eqx-her-call); Elizabeth told the third floor that
     nothing crosses but what you hold; reads eqx-solji-vm-kept (Solar deletes the twelfth at last); Solji will forget the
     field at home and would rather keep the seams; Jaesang will carry her hand; `red` R / S+H / stay / equinox branches;
     three laps: eqx-solji-way-old | eqx-solji-way-new | eqx-solji-way-his; dating() haechan / minji / akihiko; "I'm proud of
     you". afterMax: the invented stock page; Solji leaves her pages of the tale book with Solar.
   Rank 7–10 flags (new, for flags.js; nothing reads them yet except within this file): eqx-jaesang-told-red,
   eqx-jaesang-red-pending, eqx-solji-light-held (read by rank 8), eqx-solji-avenues, eqx-solji-tale-tiger,
   eqx-solji-tale-plain, eqx-jaesang-plan-left, eqx-solji-way-old, eqx-solji-way-new, eqx-solji-way-his.
   Art comments added: CG eqx-tale-book-solji (rank 8), CG eqx-the-plan (rank 9), CG eqx-what-you-hold (rank 10).
   [INVENTED — confirm] ranks 7–10: the lantern; the right-hand salt at the October suppers; Solji's avenue telling and the
   nursery's painted moon; the tale book's label (three names, THE STORY) and Mrs. Kim checking the fourth fortune on
   Wednesdays; the column of 7:15s on the plan's last page; Elizabeth visiting the third floor about the doors before 3/1;
   Ken counting the stairs after Junpei; Jaesang's "I'm proud of you".
   Runners fences: parents only as the book has them (the plan, the Foundation Dinner, Sunday at ten, the place card); nothing
   about Haechan past what Jaesang's "file" already says in Act III; Jaehyun's own story stays his link's. */
{
  // Same kiss flags as story-act3.js: dating(id) = the link's romance route, or a kiss this year.
  const KISS = {
    haechan: ['eqx-hc-roof-kiss', 'eqx-hc-stayed-night'],
    minji: ['eqx-minji-kiss'],
    akihiko: ['eqx-aki-lamp-kiss', 'eqx-aki-gate-kiss', 'eqx-aki-shallows-kiss', 'eqx-aki-room-kiss', 'eqx-aki-woke']
  };
  const dating = (id, then, els) => ({ ifRomance: id, then, else: [{ ifCount: { of: KISS[id], min: 1 }, then, else: els || [] }] });

(window.FEMC_GAME_LINKS ||= []).push({
  id: 'parents-runners', name: 'Jaesang & Solji Lee', short: 'Jaesang & Solji', arcana: 'Hanged Man', numeral: 'XII', from: 'Runners', kind: 'parent',
  world: 'R', romance: null, arrives: '8/25', starts: '8/26', lodging: 'boarding',
  members: ['jaesang-runners', 'solji-runners'], cast: { 'jaesang-runners': 'Jaesang', 'solji-runners': 'Solji', mrsoka: 'Mrs. Oka' },
  home: { area: 'mall', spot: 'Fountain', slot: 'evening', days: [0, 1, 4],
          hint: 'Sunday, Monday and Thursday evenings, by the fountain at Paulownia Mall, out for a walk after dinner.' },
  ranks: [
    { after: '8/29', title: '1: item three', place: 'Paulownia Mall · Fountain', time: 'Evening', music: 'tender', scene: [
      { bg: 'paulownia-mall-night' },
      { ifEvent: 'eqx-equinox', then: [
        // Played late: the mothers are gone (or back, and not themselves). Jaesang walks her loop alone.
        { n: "The fountain at Paulownia Mall was going in the evening the way it always went, three tiers of water falling into a round basin full of coins, and the shops round it lit up and half empty, and a man was walking round it, slowly, on his own." },
        { n: "Not walking. Going round. At a pace that wasn't his. Her father walked the way he did everything, toward something, already late for the next thing; this was a slower walk, a stopping walk, a walk that paused at every window as if someone on his arm had wanted to look. His left arm was crooked a little at the elbow. There was nobody in it." },
        { n: "Solar knew whose walk it was before she let herself know. Her mother's. Round the block on the Upper East Side every night after dinner when she was small, *to settle the stomach*, her father on the phone the whole way and her mother stopping at every window on the avenue to look at shoes she would never buy." },
        { ifEvent: 'eqx-1122', then: [
          { n: "Her mother was at the dorm now, upstairs, in a room with the light on all night. She couldn't walk far yet. She couldn't be touched on the back. She'd asked him, he said later, to do the walk for her, because somebody should, and he had said *of course*, and had been doing it every night since, round and round, with his arm crooked for no one." }
        ], else: [
          { n: "Her mother had been gone since the bridge. Her shoes were in a row in a front hall facing the door. And her father was walking her walk." }
        ] },
        { s: 'jaesang-runners', f: 'neutral', t: "...Solar." },
        { s: 'jaesang-runners', f: 'neutral', t: "Walk with me. I've got two more. She always did three." },
        { n: "She fell in beside him. On the right. He looked at her there, and at the empty crook of his left arm, and didn't say anything about either." },
        { n: "He had a notebook. Graph paper, a Japanese one from the stationer, squares where there should have been lines, which he'd always said was a paper for engineers and children. He opened it on the second lap without breaking pace and held it so she could read the page. Her own name at the top in his hand, and her brother's under it, and her mother's under that, and his own last. And under the names, a list, numbered, and most of it crossed out with one clean line each, the way he'd cross out a clause he'd already won." },
        { n: "The first line wasn't crossed out. *1. Find your mother.*" },
        { s: 'jaesang-runners', f: 'neutral', t: "There used to be a plan. It had a date in it. March. Miss Kirijo was very precise about March." },
        { s: 'jaesang-runners', f: 'serious', t: "It's still a plan. It's a shorter plan. When we have her, we are going home. All four of us. Through whatever door that girl finds. I'm not asking you, Solar. I'm telling you what the plan is, so you know where to stand." },
        { n: "He said it to the fountain. And then, because he'd never once in his life been able to leave a sentence alone, he said the other half, quieter." },
        { s: 'jaesang-runners', f: 'sad', t: "She'd have asked. That was the difference between us. She'd have asked you, and meant it as a question." },
        { choose: [
          { t: "When there's a door, I'll come home with you. I promise.", notes: 3, tally: { cakes: 1, 'asks.parents-runners': 'yes' }, then: [
            { n: "He stopped walking. He looked at her for a long moment, at her face, as if checking it for a clause he'd missed, and then wrote something beside the first line in small square letters, and she didn't have to read it to know it was *Agreed*.", sfx: 'scratch' },
            { n: "Something small and warm went out of her as he wrote it. She didn't know where. Into the water, maybe. The fountain kept falling." }
          ] },
          { t: "Add an item, Dad. When you find her, you both stay. Here. With me.", notes: 3, tally: { asked: 1, cakes: 1, 'asks.parents-runners': 'yes' }, flag: 'eqx-asked-parents-runners', then: [
            { s: 'jaesang-runners', f: 'surprised', t: "...You've never asked me for anything. Not a ride. Not a dollar. Not once since you were twelve." },
            { s: 'jaesang-runners', f: 'neutral', t: "Yes. All right. Yes." },
            { n: "He said it before he'd thought about it, which she had never seen him do. Something small and warm went out of her as he said it, out under her ribs and into the evening, and was gone." }
          ] },
          { t: "When I go anywhere, it'll be because I chose to. And where you go is yours.", notes: 2, tally: { choose: 1, 'asks.parents-runners': 'choose' }, flag: 'eqx-choose-parents-runners', then: [
            { s: 'jaesang-runners', f: 'neutral', t: "That isn't an answer." },
            { s: 'solar', f: 'neutral', t: "It's mine." },
            { n: "He looked at the notebook. He didn't cross anything out. He wrote, beside the first line, one word, and she read it upside down: *Pending.* It was the word he used for things he hadn't lost yet." }
          ] },
          { t: "I'm not going back to that house, Dad. Not to the plan.", notes: 2, tally: { 'asks.parents-runners': 'no' }, then: [
            { s: 'jaesang-runners', f: 'neutral', t: "...Noted." },
            { n: "It was Jaehyun's word. She'd never known it was his first. He closed the notebook and put it in his inside pocket and finished the lap with his arm still crooked for nobody, and didn't look at her again until the end of it.", sfx: 'book-close' }
          ] }
        ] },
        { n: "At the end of the third lap he took a coin out of his trouser pocket, a hundred yen, and looked at it, and threw it into the basin underhand, badly, the way a man throws something he's only ever watched someone else throw.", sfx: 'coins' },
        { s: 'jaesang-runners', f: 'neutral', t: "She'd say I did that wrong." },
        { s: 'jaesang-runners', f: 'neutral', t: "...Go home. Twos. I know the rule. I'm going to do one more." },
        { n: "She left him there. At the escalator she looked back, and he was going round again, slower, stopping at the shoe shop window, his left arm crooked, his head turned a little to the side the way you turn your head to listen to someone telling you about shoes." }
      ], else: [
        { n: "The end of August didn't cool down at night in this town; it just got darker. The heat came back up out of the paving at Paulownia Mall as if the stones had been saving it all day, and the fountain in the middle of the concourse ran over its three tiers into a round basin full of coins, and the shops were lit and half empty, and a pair of middle school girls were sitting on the rim with their shoes off and their feet in the water, which was forbidden, which a security guard was pretending not to see." },
        { n: "And round the fountain, slowly, arm in arm, her parents were walking." },
        { n: "Solar stopped at the top of the escalator and watched them go round once before they saw her. She couldn't help it. She'd seen this from a stroller. Every night, when she was small, round the block on the Upper East Side after dinner, *to settle the stomach*: her mother's arm through her father's, her mother stopping at every lit window on the avenue to look at shoes she would never buy, her father on the phone the whole way round, saying *mm* into it, letting himself be steered." },
        { n: "He wasn't on the phone. He had it in his hand. It didn't work here, it hadn't worked since the long table, and he carried it anyway, the way you'd carry a watch that had stopped, and every few steps his thumb moved over the dark screen, and her mother steered him round the fountain past the shoe shop and the stationer and the flower stall, and stopped at the shoe shop, and looked." },
        { n: "Ten steps behind them, by the flower stall, a man in a dark suit was examining a bucket of chrysanthemums with total seriousness. Ishida. He saw Solar on the escalator and inclined his head, a quarter of an inch, and went back to the chrysanthemums." },
        { s: 'solji-runners', f: 'happy', t: "{^There she is^}! Jaesang. There she is. Sweetheart. Come and walk with us. Your father's being impossible." },
        { choose: [
          { t: "What's he done?", notes: 2, then: [
            { s: 'solji-runners', f: 'happy', t: "He's been writing since six. He wrote through dinner. The landlady put a bowl of rice on his notebook to make him stop, and he ate round it." },
            { s: 'jaesang-runners', f: 'neutral', t: "I ate the rice." },
            { s: 'solji-runners', f: 'happy', t: "You ate *round* the rice. There's a difference. She noticed. She notices everything, that woman." }
          ] },
          { t: "(Take Mom's other arm.)", notes: 3, then: [
            { n: "She came down off the escalator and took her mother's free arm without a word, and her mother looked down at the hand on her sleeve and then up at her, and her whole face did what it did on the first day of every holiday, when the car pulled up at the curb and the door opened.", sfx: 'door-open' },
            { s: 'solji-runners', f: 'happy', t: "...Well. Look at us. We're a chain." }
          ] },
          { t: "Dad. Your phone doesn't work here.", notes: 2, then: [
            { s: 'jaesang-runners', f: 'neutral', t: "I'm aware." },
            { n: "He put it in his pocket. Four steps later it was in his hand again. He didn't seem to know he'd taken it out." }
          ] }
        ] },
        { n: "So they walked. Round the fountain, the three of them, at her mother's pace, which was the pace of a woman who'd never once in her life been in a hurry to get anywhere that didn't have a window on the way." },
        { n: "Her father had the notebook under his arm. A Japanese one from the stationer by the escalators, soft-covered, gray. On the second lap he took it out and opened it and held it at an angle so she could see, the way he'd hold a contract across a desk so the other side could read the part he wanted them to read." },
        { s: 'jaesang-runners', f: 'neutral', t: "Graph paper. They don't sell a legal pad in this entire town. I asked in four shops. I've been made to plan your future on paper for engineers and children." },
        { n: "It was a plan. Of course it was a plan. Numbered, in his small square capitals, every line ruled off with the side of his pen. Her name at the top. Her brother's under it. Her mother's. His own last, the way he signed the bottom of anything." },
        { n: "*1. Establish the mechanism of arrival.* Crossed through, neatly, and beside it: *Unknown. Miss K. doesn't know either. Believe her.* *2. Establish whether anyone has ever left.* Not crossed through. Beside it, underlined: *YES. Last year. All of them. Doors.*" },
        { s: 'jaesang-runners', f: 'neutral', t: "I interviewed Miss Kirijo. Twice. The boy with the silver hair. The girl who listens to things. I asked them all the same four questions in a different order. They went home, Solar. Last year. Everybody who came here went home. In March. Through doors. One each." },
        { s: 'jaesang-runners', f: 'neutral', t: "Miss Kirijo was very precise about the doors and very vague about everything else, which in my experience means the doors are the only part she understands." },
        { n: "*3.* Under that, nothing but a word, written once and gone over twice, the pen pressed so hard the paper had a ridge in it." },
        { n: "*MARCH.*" },
        { s: 'jaesang-runners', f: 'neutral', t: "So there's precedent. There's a date. I can work with a date. I've worked with worse." },
        { n: "Solar looked at the word. At the ridge in the paper, which she could have felt with her thumb from the back of the page. She'd been on a page like this before. Not this one; others. Her whole life had been on a page like this, in that square hand: the school, the other school, the summer program, the internship he'd arranged before she'd known what an internship was, the Foundation Dinner, the table, the seat at the table, the man she'd be seated beside. Every plan he had ever made for her had been a door he'd held open with one hand and pointed through with the other. And she'd run, every time, in every way she could find, and he'd made a new one, and held that open too." },
        { n: "Now he was holding one open on graph paper in a town that wasn't on any map he owned. Pointing home." },
        { ifEvent: 'eqx-three-dads', then: [
          { s: 'jaesang-runners', f: 'neutral', t: "I was handed my card back yesterday. By a boy with orange hair at a shop that never closes. I've had that card since before you were born. It doesn't exist here." },
          { s: 'jaesang-runners', f: 'neutral', t: "I don't exist here, as far as I can tell. The only things of mine that exist in this town are your mother and you and your brother. So I'd like to keep track of all three." }
        ] },
        { n: "Her mother had stopped at the fountain's rim. She had a little white envelope from her handbag, the kind the Group had given each of the parents on the first morning with a stack of yen in it and Mitsuru's handwriting on the front, and she was picking a coin out of it with her nails.", sfx: 'coins' },
        { s: 'solji-runners', f: 'happy', t: "Hold this." },
        { n: "She gave Jaesang the envelope. She held the coin up between two fingers, in the light from the shoe shop, and closed her eyes, and threw it, overhand, too hard, so that it went all the way across the basin and hit the far tier and dropped in with a sound like a tooth in a glass." },
        { s: 'jaesang-runners', f: 'neutral', t: "You don't believe in that." },
        { s: 'solji-runners', f: 'neutral', t: "I've had a very strange week, Jaesang. I'm keeping my options open." },
        { n: "She opened her eyes. She looked at Solar. And the light from the fountain moved on her face, which was fifty and lovely and very tired under the makeup she'd put on for a walk round a shopping mall, because she'd never once in her life gone out of the house without it." },
        { s: 'solji-runners', f: 'neutral', t: "Do you want to know what I wished?" },
        { s: 'solar', f: 'neutral', t: "You're not supposed to say." },
        { s: 'solji-runners', f: 'neutral', t: "I'm going to say. I'm your mother. The rules are different." },
        { s: 'solji-runners', f: 'sad', t: "I wished that when there's a door, you walk through it with us. That's all. I'm not going to make a speech about it. Your father makes the speeches." },
        { s: 'jaesang-runners', f: 'neutral', t: "It isn't a wish. It's item three." },
        { s: 'solji-runners', f: 'serious', t: "I'm *asking* her, Jaesang." },
        { n: "He stopped. Her mother didn't raise her voice, ever; she hadn't now. She'd just put a little weight on the word, the way she put a little weight on the brake." },
        { s: 'solji-runners', f: 'sad', t: "I've never once asked her. In eighteen years. I just set the table and hoped she'd sit down. I set her place every night after she went, sweetheart. Every night. The card and the good glass. Your father let me." },
        { s: 'solji-runners', f: 'neutral', t: "So I'm asking. When there's a door, come home with us and sit down at your place. I'll put the good glass out. Please, sweetheart." },
        { n: "The fountain fell. The middle school girls had gone. The security guard was looking at his watch. Ten steps off, by the chrysanthemums, Ishida had turned his back very slightly, to give them the room, the way a man turns his back at a wedding when the father of the bride's voice goes." },
        { n: "Solar stood between her parents with the coin her mother had thrown somewhere at the bottom of the basin under all the others, and felt the question sit on her chest like a hand, and her body went very quiet, the way it went quiet in the red, listening for something on the other side of a door." },
        { choose: [
          { t: "When there's a door, I'll come home with you. I promise.", notes: 3, tally: { cakes: 1, 'asks.parents-runners': 'yes' }, then: [
            { n: "Her mother's face. She'd remember it. It didn't break, or light up; it settled, the way a house settles when the last person comes in and shuts the door, and her mother put her hand flat on Solar's cheek for a second and took it away." },
            { s: 'solji-runners', f: 'happy', t: "Good. That's all. That's all I wanted. Now I'll stop." },
            { n: "Her father uncapped his pen. He wrote beside *MARCH*, small, square, and she didn't have to read it to know what it said. *Agreed.* He dated it. He always dated things." },
            { n: "And something small and warm went out of her as he wrote. From under her ribs, out into the lit concourse, into the water, she couldn't have said where. Gone. She stood there with her parents on either side of her and felt lighter, and didn't know why lighter felt like that." }
          ] },
          { t: "Cross out March. Don't go back, either of you. Stay here with me.", notes: 3, tally: { asked: 1, cakes: 1, 'asks.parents-runners': 'yes' }, flag: 'eqx-asked-parents-runners', then: [
            { n: "It came out of her before she knew it was in there. Her mother's mouth opened. Her father, with the pen uncapped over the page, went completely still." },
            { s: 'jaesang-runners', f: 'surprised', t: "...You've never asked me for anything. Not a ride. Not a dollar. Not once since you were twelve." },
            { s: 'solar', f: 'serious', t: "I'm asking." },
            { n: "Her mother put both arms round her. Right there, by the fountain, in front of the shoe shop and the stationer and Ishida, the way she hadn't since Solar was small enough to be picked up, and held on, and said into her hair, in a voice Solar had never heard her use, *yes, of course, of course we will, sweetheart, yes*." },
            { n: "Over her mother's shoulder Solar watched her father look at the page. At *MARCH*. He didn't cross it out. He drew a small question mark beside it, very neatly, the first she'd ever seen him put on paper." },
            { n: "And something small and warm went out of her, from under her ribs, into the concourse, into the falling water. Gone. She stood in her mother's arms and felt lighter, and didn't know why lighter felt like that." }
          ] },
          { t: "When I go anywhere, it'll be because I chose to. Whether you go is yours.", notes: 2, tally: { choose: 1, 'asks.parents-runners': 'choose' }, flag: 'eqx-choose-parents-runners', then: [
            { n: "Her mother looked at her. It took her a long moment. Then her mouth did something small and rueful at the corner, the face she made when a waiter told her the dish she wanted was off." },
            { s: 'solji-runners', f: 'sad', t: "{_...That's not yes_}." },
            { s: 'solar', f: 'neutral', t: "It's not no either, Mom." },
            { s: 'jaesang-runners', f: 'neutral', t: "It isn't an answer." },
            { s: 'solar', f: 'neutral', t: "It's mine." },
            { n: "Her father looked at her over the notebook. The look from across the island on Sunday mornings when she'd said something he hadn't expected and he was deciding whether to be annoyed or impressed and hadn't got there yet." },
            { s: 'solji-runners', f: 'neutral', t: "...She's right. Jaesang. Write that down." },
            { n: "He did. Beside *MARCH*, in small square capitals, a word she read upside down: *PENDING.* It was the word he used for deals he hadn't lost yet." }
          ] },
          { t: "I'm not going back to that house. Not to the plan. Not to the table.", notes: 2, tally: { 'asks.parents-runners': 'no' }, then: [
            { n: "She felt her mother's hand go out of the crook of her arm. Not snatched away. Just gone, as if it had forgotten it was there." },
            { s: 'jaesang-runners', f: 'neutral', t: "...Noted." },
            { n: "Jaehyun's word. She'd never known it was his first. Her father capped the pen and closed the notebook and put it in his inside pocket, and stood there with nothing left in his hands, and looked at the fountain.", sfx: 'book-close' },
            { s: 'solji-runners', f: 'sad', t: "...The table's just a table, sweetheart. It doesn't have to be the table. It could just be dinner." },
            { n: "She said it so gently. It was worse than anything her father could have said. Solar didn't answer, and her mother didn't make her, and after a while they walked on, the three of them, not arm in arm, round the fountain once more in silence, her mother stopping at the shoe shop, looking at nothing." }
          ] }
        ] },
        { n: "They did one more lap. Her mother's rule was three. Her mother went ahead, the way she always did on the last lap, a few steps in front, drifting from window to window, and Solar and her father walked behind her side by side, not touching, the way they'd walked behind her through every department store in Manhattan." },
        { n: "He didn't say anything for most of it. Then, at the flower stall, low, so her mother wouldn't hear, he said it." },
        { s: 'jaesang-runners', f: 'neutral', t: "I don't know how long it's been. At home. My phone says one thing. The calendar in that boarding house says another. Your mother counts on her fingers when she thinks I'm not looking." },
        { s: 'jaesang-runners', f: 'sad', t: "She set your place every night after New Year's. I stopped asking her not to. I'd sit across from it. I got very good at not looking at it." },
        { s: 'jaesang-runners', f: 'neutral', t: "...I'm telling you so you know what she's like. In case you didn't. I'm not sure I did." },
        { place: 'Iwatodai · River Street', time: 'Night', bg: 'iwatodai-riverside-night', music: 'night', soft: true },
        { n: "They walked her mother home. Or her mother walked them; she had the route, along the river street under the lamps, past the third house at the bottom of the hill where an old woman sat in the window every night with a saucer of milk on the sill for a cat that never came. Ishida behind them, ten steps, his hands clasped behind his back." },
        { n: "Mrs. Oka was at the gate of the boarding house with a paper lantern. In her gray kimono and her white gloves, as if she'd been standing there since dinner for exactly this." },
        { s: 'mrsoka', f: 'happy', t: "{^There you are^}! I kept your plates warm. Solar-chan brought you home. Isn't that nice. Everyone home." },
        { n: "She put her gloved hand on Solji's shoulder as Solji went past her through the gate, and Solar watched her mother lean into it, just slightly, the way you'd lean into the hand of somebody you'd known all your life." },
        { s: 'solji-runners', f: 'happy', t: "Mrs. Oka's teaching me to do the rice tomorrow. Properly. In the pot. I've only ever done it in the machine." },
        { s: 'mrsoka', f: 'happy', t: "She's a natural. She has the hands for it." },
        { n: "Her father stopped at the gate. He looked at Mrs. Oka's gloves in the lantern light, at the flour on the cuffs at half past nine at night, and Solar saw him do it: the file face, the one he wore across a table from a man whose numbers came out too clean. It lasted a second. Then he inclined his head, politely, and went in after his wife." },
        { n: "Ishida walked Solar up the hill to the dorm. Twos; that was the rule, and the Group's men counted. He didn't say anything for most of the way. At the corner by the post office, where the dorm's light came into view, he stopped, the way the household all stopped there now.", sfx: 'steps-concrete' },
        { n: "*Your mother asked me if I had children,* he said. In careful English. *I said two daughters. Fourteen and nine. She said, then you know.*" },
        { n: "He bowed. Lower than a guard bowed to a girl he was paid to walk home. Then he went back down the hill toward the river and the lantern at the gate, and she stood at the corner and watched him go, a man in a dark suit in the heat with his hands behind his back, until the dark took him." }
      ] }
    ] },

    { after: '9/12', title: '2: three ways', place: 'Paulownia Mall · Fountain', time: 'Evening', music: 'tender', scene: [
      { bg: 'paulownia-mall-night' },
      { ifEvent: 'eqx-equinox', then: [
        // Played late: the dress Solji bought for the 23rd, brought by Jaesang.
        { n: "Her father was sitting on the rim of the fountain with a shopping bag between his feet. Stiff paper, a boutique's name on the side in silver, ribbon handles. He was sitting the way he'd never sat on anything in public, elbows on his knees, his good trousers on the wet stone, and he didn't get up when she came.", sfx: 'bag' },
        { s: 'jaesang-runners', f: 'neutral', t: "It was in the wardrobe. At the back. Behind my shirts. I didn't know it was there till this morning." },
        { n: "He lifted the bag onto his knee. Inside, folded in tissue the way only one woman Solar knew folded tissue, a dress. Green. Not velvet; it was September. A soft deep green with a narrow belt, the kind of thing that would stand out on a lawn. And on top of the tissue a receipt, dated the fifteenth, a Wednesday, and a card from the shop with a line on the back in pencil, small and slanted, a little crooked, as if written standing at a counter." },
        { n: "*For S. For the 23rd. It photographs.*" },
        { ifEvent: 'eqx-1122', then: [
          { s: 'jaesang-runners', f: 'sad', t: "I showed it to her. Upstairs. I thought it might— I thought she'd like to give it to you herself." },
          { s: 'jaesang-runners', f: 'sad', t: "She didn't remember buying it. She looked at her own handwriting for a long time. Then she asked me to take it away, and turned the light up, and I sat outside the door until she was asleep. Sitting up. She sleeps sitting up now." }
        ], else: [
          { s: 'jaesang-runners', f: 'sad', t: "She was going to give it to you on the morning. She'd have made you try it on in the hall and turned you round three times. I'd have said it was fine. She'd have said *fine* isn't a word." }
        ] },
        { s: 'jaesang-runners', f: 'neutral', t: "I don't know what to do with it. I've been sitting here two hours deciding. I'm not good at things I can't decide in under a minute." },
        { choose: [
          { t: "(Take it. Go and put it on. Show him.)", notes: 3, flag: 'eqx-solji-dress-late', then: [
            { n: "She took it to the restroom by the escalators and changed in a stall with her elbows hitting the walls, and came back across the concourse in it, in the green, barefoot because her sneakers were wrong with it, carrying them." },
            { n: "Her father stood up. He looked at her. He looked for a long time, the way he'd looked at Jaehyun at the bottom of a hundred and twelve stairs." },
            { s: 'jaesang-runners', f: 'neutral', t: "...Turn round." },
            { n: "She turned round. Once, twice, three times, by the fountain, in front of the shoe shop, in her mother's dress. He watched all three." },
            { s: 'jaesang-runners', f: 'sad', t: "It photographs. She was right. She's always right about that. I never once told her." }
          ] },
          { t: "(Hold the bag. Don't open it any further.)", notes: 2, then: [
            { n: "She took the bag onto her own knee and held it, closed, the tissue folded back the way her mother had folded it, and sat beside him on the rim of the fountain without opening it any further. He nodded, as if that were an answer. Maybe it was.", sfx: 'bag' }
          ] },
          { t: "Keep it, Dad. Give it to me when she can.", notes: 2, then: [
            { n: "He looked at her. Then he folded the tissue back over the dress, exactly, the way it had been, and put the card on top, and closed the bag, and held it on his knee with both hands.", sfx: 'cloth' },
            { s: 'jaesang-runners', f: 'neutral', t: "...When she can. All right. I'll put that in the plan." }
          ] }
        ] },
        { n: "He called her mother's number at seven fifteen. In the evening. He did it without looking at his watch, the phone already in his hand, and held it to his ear while the fountain fell, and it didn't connect, and he put it away." },
        { s: 'jaesang-runners', f: 'neutral', t: "Go home. {|}Twos. Eat something." },
        { n: "It was her mother's sign-off. He'd never once in her life used it. He heard himself use it, and she watched him hear it, and neither of them said anything about that." }
      ], else: [
        { n: "Her mother called at ten." },
        { n: "Sunday morning, ten o'clock exactly, on the phone Mitsuru had given each of the parents, to the phone Solar had woken up holding in April. From the boarding house to the dorm. Eight hundred meters, Solar had worked out once, walking it; you could see the persimmon tree in the garden from the dorm roof." },
        { s: 'solji-runners', f: 'happy', t: "There you are, dear." },
        { s: 'solar', f: 'neutral', t: "Mom. {|}You're down the road." },
        { s: 'solji-runners', f: 'neutral', t: "It's Sunday at ten. I'm not stopping just because you're down the road. I've done this every week since August of last year. I'm not breaking a streak for geography." },
        { s: 'solji-runners', f: 'happy', t: "Six o'clock. The fountain. Wear something you don't mind taking off. That came out wrong. You know what I mean. We're shopping." },
        { n: "She hung up the way she always did, quickly, before anyone could say anything that would need answering, and Solar lay in bed with the phone on her chest and the window open and the cicadas going, and smiled at the ceiling for a long time without deciding to." },
        { place: 'Paulownia Mall · Fountain', time: 'Evening', bg: 'paulownia-mall-night', music: 'city', soft: true },
        { n: "Her mother was at the fountain at six with three shopping bags already, and Ishida carrying two more, at a respectful distance, with the face of a man who had been in the Group's night unit and had seen things in the green no one should see and had never once, before this afternoon, been asked his opinion on a sandal." },
        { s: 'solji-runners', f: 'happy', t: "Mr. Ishida has excellent taste. I didn't expect it. He has daughters, that's why. He knows what a girl will actually wear and what she'll leave in the bag with the tags on." },
        { n: "Ishida bowed, slightly, over the bags. Solar thought she saw the corner of his mouth move." },
        { ifEvent: 'eqx-moon-ask', then: [
          { s: 'solji-runners', f: 'happy', t: "It's for the twenty-third. The moon-viewing. Mrs. Oka's doing a hundred dango and we're all going down to the sea in the evening, everybody, the whole house, and I said to myself, Solji, you haven't dressed that girl for a party in two years. You haven't dressed her for anything." }
        ], else: [
          { s: 'solji-runners', f: 'happy', t: "Mrs. Oka says there's a moon coming. A big one. On the equinox. She says we'll all go down to the sea for it. I said to myself, Solji, you haven't dressed that girl for anything in two years." }
        ] },
        { s: 'solji-runners', f: 'neutral', t: "So. There's a shop on the second floor with a three-way mirror and a woman who doesn't speak to you until you speak to her, which is the only kind of shop worth going into on any continent. Come on." },
        { place: 'Paulownia Mall · Boutique', time: 'Evening', bg: 'eqx-boutique-fitting-room', music: 'tender', soft: true },
        // BG: paulownia-boutique-fitting-room — a small upscale boutique fitting area in a Japanese mall at evening, a curtained cubicle and a tall three-panel mirror, soft warm light, a velvet stool with a shopping bag on it.
        { n: "The shop was small and cool and smelled of new fabric and the kind of candle that cost more than the dresses. The woman at the counter bowed and said nothing, as promised. Her mother went along the rails the way she went along the rails at Bergdorf's, touching everything with two fingers and taking nothing, until she took something, and that was the one." },
        { n: "It was green. Of course it was green. A deep soft green with a narrow belt, a little longer than Solar would ever have picked, the kind of dress you could see from across a lawn." },
        { s: 'solji-runners', f: 'happy', t: "Green. You always look well in green. Christmas, the velvet one, I had it taken in. You never got to—" },
        { n: "She stopped. Something went over her face and was folded away, neatly, the way she folded tissue. She held the dress out." },
        { s: 'solji-runners', f: 'neutral', t: "Go on." },
        { n: "So Solar went into the cubicle and changed, and came out in it, and stood in front of the three-way mirror with her mother behind her doing up the belt.", sfx: 'cloth' },
        { n: "Three of her. That was the thing about a three-way mirror; she'd always hated them. Three girls in a green dress, the middle one facing her and the other two turned a little away, toward the walls, showing the side of her face she never saw, the back of her neck, the place where her hair parted. Three of her, from three angles, and her mother's hands at the waist of every one." },
        { n: "Her mother stopped doing up the belt. She was looking in the mirror too. Not at the dress. At the three of them." },
        { s: 'solji-runners', f: 'neutral', t: "...Which one's mine?" },
        { n: "She said it lightly. A joke; the voice for a joke. And then she heard it, Solar saw her hear it, the same words Mr. Kim had said at the long table in the red with a remote in his hand, and her mother's hands went still at Solar's waist." },
        { s: 'solji-runners', f: 'sad', t: "...She knew about the soup. Miseon. The first morning. She knew you'd be cold by eleven if you didn't eat something warm. I didn't know you ever ate soup. In my whole life I've never seen you eat soup in the morning." },
        { s: 'solji-runners', f: 'sad', t: "And Mrs. Kim. The ketchup. She says you've eaten it every day since you were seven. You don't like ketchup. You've never liked ketchup. You pick it off things." },
        { s: 'solji-runners', f: 'neutral', t: "And you sleep with the light off there. Miseon told me that too. In the kitchen. She didn't mean anything by it. You've slept with the hall light on since you were four, sweetheart. I've left it on every night for fourteen years." },
        { n: "In the mirror, three of Solar looked at three of her mother. Behind her mother, in the side panels, the shop went on and on, folding back into itself, rail after rail, the counter, the woman who didn't speak, a door, the dark concourse past the glass." },
        { s: 'solji-runners', f: 'neutral', t: "Tell me something. About them. About you, there. I don't want to be the one who doesn't know." },
        { choose: [
          { t: "(Tell her about the house on the hill. The sea. Miseon's soup.)", notes: 3, then: [
            { n: "She told her. Not everything. Nothing she couldn't. A house on a hill over a harbor where the tide went out so far you could walk on the bottom of the sea. A kitchen with a low table. A woman who said almost nothing and watched you eat until you'd finished, every time, every bowl. A dark bedroom with the window open on the salt." },
            { n: "Her mother listened with her hands on Solar's waist and her face in the mirror very still, the way she listened to the radio in the kitchen to the music she'd never once known the name of." },
            { s: 'solji-runners', f: 'neutral', t: "...She loves you very much. I could see that the first night. The way she put her hand on your hair. Like checking it was solid." },
            { s: 'solji-runners', f: 'sad', t: "I'm glad. I'm glad somebody watched you finish your soup. I was always on the phone." }
          ] },
          { t: "(Tell her about the apartment with the steel door. The ketchup. The dog.)", notes: 3, then: [
            { n: "She told her. A steel apartment door with a lit doorbell. A dog the size of a sofa who slept on her legs. A woman who opened her bedroom door at eleven o'clock exactly to make sure she was behind it, and who didn't believe a single thing she said, ever, and was right not to." },
            { s: 'solji-runners', f: 'happy', t: "{^A dog^}! We never had a dog. Your father said a dog in the city was cruelty. He meant to the furniture." },
            { s: 'solji-runners', f: 'neutral', t: "...She doesn't believe you. Mrs. Kim. I can see that. She looks at you like a woman doing a crossword." },
            { s: 'solji-runners', f: 'sad', t: "I always believed you. Every time. Even when I knew. I thought that was what you wanted. I'm not sure now it was the kinder thing." }
          ] },
          { t: "It's all me, Mom. Every one. I like soup. I eat the ketchup. I'm yours.", notes: 2, then: [
            { n: "Her mother laughed. Not much. A little breath of a laugh in the mirror, three times." },
            { s: 'solji-runners', f: 'neutral', t: "That's the most diplomatic thing you've ever said to me. Your father would hire you." },
            { s: 'solji-runners', f: 'sad', t: "...I'm only one of the ones you're, though. Aren't I. That's all right. I'm learning. I'm a very slow learner and a very fast shopper." }
          ] }
        ] },
        dating('haechan', [
          { s: 'solji-runners', f: 'neutral', t: "And the boy. Don't make the face. You've got the face. The one with the Greek letters, your father says. The one Mr. Lee from the other house calls *son*." },
          { s: 'solji-runners', f: 'happy', t: "Two families have had him to dinner, sweetheart. I'd like to be the third. I'd like to see what he does with a fish knife." }
        ], [
          dating('minji', [
            { s: 'solji-runners', f: 'neutral', t: "And Minji Kim. Don't make the face. She came to Thanksgiving with a camera once and filmed my soup." },
            { s: 'solji-runners', f: 'happy', t: "She keeps it off at the table here. I noticed. Nobody thinks I notice anything. I noticed that." }
          ], [
            dating('akihiko', [
              { s: 'solji-runners', f: 'neutral', t: "And the tall boy. With the tape on his hands. He stands up when I sit down. Every time. Even at breakfast, with his mouth full." },
              { s: 'solji-runners', f: 'happy', t: "Your father says *good posture*. That's the nicest thing your father has said about a boy in eighteen years." }
            ], [
              { s: 'solji-runners', f: 'neutral', t: "And there's nobody. Your father checked the funny boy's book. Three times. He's very relieved. I'm a little disappointed. Somebody should be bringing you things." }
            ])
          ])
        ]),
        { s: 'solji-runners', f: 'neutral', t: "Well? Is it the one? You can say no. I'll know if you say yes and mean no. I'll know anyway." },
        { choose: [
          { t: "(It's the one. Wear the green, for her.)", notes: 3, flag: 'eqx-solji-dress-green', then: [
            { n: "She turned in front of the mirror. Three girls in green turned with her. Her mother made her do it again, and again, three times, the way she had in the front hall before every party Solar had ever been walked into." },
            { s: 'solji-runners', f: 'happy', t: "It photographs. I knew it would. Mr. Ishida! Isn't it the one?" },
            { n: "Ishida, by the door, with the bags, looked at the girl in the green dress for a polite half second and bowed his head, gravely, as if he'd been asked to confirm a signature. Her mother was delighted." }
          ] },
          { t: "(Pick your own off the rail. Show her.)", notes: 3, flag: 'eqx-solji-dress-own', then: [
            { n: "She went back out to the rails. She didn't go along them the way her mother did; she went straight to the one she'd seen coming in, short and dark and a little strange, with sleeves her mother would call *a choice*, and took it into the cubicle, and came out in that instead." },
            { n: "Her mother looked at the three of her in the mirror for a long time." },
            { s: 'solji-runners', f: 'surprised', t: "...Oh." },
            { s: 'solji-runners', f: 'neutral', t: "Oh, that's you. Isn't it. That's who you are when I'm not dressing you." },
            { n: "She didn't say she liked it. She took the green one off the stool and hung it back on the rail herself, smoothing it on the hanger, and paid for the dark one at the counter with Mitsuru's yen, counting them out carefully, and didn't say anything about it on the escalator, and at the bottom said *it photographs, actually*, as if the words had been dragged out of her, and Solar laughed so hard the escalator man looked round." }
          ] },
          { t: "You pick, Mom. I like it when you pick.", notes: 2, then: [
            { n: "Her mother looked at her in the mirror with an expression Solar had never seen and couldn't name. Then she picked. The green. Of course. And did up the belt one notch tighter than it needed, and patted it, and said *there*, and Solar let her." }
          ] }
        ] },
        { place: 'Paulownia Mall · Fountain', time: 'Evening', bg: 'paulownia-mall-night', music: 'eerie', soft: true },
        { n: "They sat on the rim of the fountain afterward with the bags round their feet, and her mother opened her handbag and took out a napkin folded into a little square, and unfolded it on her knee." },
        { n: "A rice cake. White, soft, a little dusted. One of the ones from the tin with the cranes on it." },
        { s: 'solji-runners', f: 'flustered', t: "Don't look at me like that. Mrs. Oka packs me one. Every time I go out. Like a schoolgirl. *For later, dear, in case.*" },
        { s: 'solji-runners', f: 'neutral', t: "I've never been this hungry in my life, sweetheart. Never. I've put on two kilos since August. Your father pretends not to see. Mrs. Oka says it's the sea air." },
        { n: "She laughed. She broke a piece off the rice cake. And then, still holding it, she said the other thing, lightly, looking at the water, the way she said things at the kitchen island that she'd been thinking about for a week." },
        { s: 'solji-runners', f: 'neutral', t: "She asked us to stay for the moon. All of us. Mrs. Oka. And I said yes before she'd finished asking. I don't think I've said no to anything since I got here. Not to her. Not to anyone. It's lovely. It's like being on holiday from myself." },
        { n: "There was a phone on a screen, in Solar's head, under a lamp on a hot pavement. A short list of names. Danielle's voice, flat as a ruler. *Your mothers aren't on it. None of them. Not once.*" },
        { n: "The fountain fell. Her mother lifted the piece of rice cake toward her mouth." },
        { choose: [
          { t: "(Take it out of her fingers. Take the rest out of her bag.)", notes: 2, flag: 'eqx-solji-cakes-taken', then: [
            { n: "She took it. Out of her mother's fingers, and the rest off the napkin, and folded the napkin round all of it and put it in her own pocket, with her brightest face, the one from Foundation dinners, *I'm starving, you can't eat in front of me, it's cruelty*." },
            { s: 'solji-runners', f: 'surprised', t: "...You don't even like sweet things." },
            { s: 'solar', f: 'neutral', t: "I do here." },
            { n: "Her mother looked at her for a second too long, the look of a woman doing a crossword, a look out of somebody else's face. Then she laughed and let it go and licked the white dust off her fingers, absently, the way you would, and Solar watched her do it and couldn't stop it." }, // Dec 12 2026 (review) (crossword look was Solji's own line, on one branch only)
            { n: "She dropped the napkin in the canal on the way out. It didn't float." }
          ] },
          { t: "You could say no to her, Mom. Once. Just to see what it's like.", notes: 3, then: [
            { s: 'solji-runners', f: 'happy', t: "To what? To dinner? To a hundred dango?" },
            { s: 'solar', f: 'serious', t: "To anything. {|}One thing." },
            { n: "Her mother looked at her, amused, and then, slowly, less amused, the piece of rice cake still in her fingers. She looked at it. She put it back on the napkin." },
            { s: 'solji-runners', f: 'neutral', t: "...I'll practice. On your father. He could stand to hear it." },
            { n: "She folded the napkin back up round it and put it in her handbag, and closed the bag, and kept her hand on the clasp. Solar watched her hand stay there. It stayed there a long time.", sfx: 'bag' }
          ] },
          { t: "(Let her eat it. Say nothing.)", notes: 1, then: [
            { n: "She let her. Her mother ate the rice cake in three small bites on the rim of the fountain with her eyes closed, and made the sound she made over a good dessert at a restaurant she'd book again, and licked the white dust off her fingers, absently, the way you would." }
          ] }
        ] },
        { n: "Her father came at half past seven to carry the bags. Ishida had called him, apparently; or he'd simply come, the way he came to the end of things to collect them. He took all five bags off Ishida without asking, which was the closest he could get to thanking a man, and Ishida let him, which was the closest he could get to being thanked.", sfx: 'bag' },
        { s: 'jaesang-runners', f: 'neutral', t: "How much of your mother's money did she spend." },
        { s: 'solji-runners', f: 'happy', t: "Miss Kirijo's money. All of it. Every yen. It was a very good evening." },
        { n: "Her mother took Solar's arm on the way to the escalator. The bags went on ahead with her father. On the escalator going down, standing one step below, her mother turned round and looked up at her and did the thing with the hair, tucking it behind her ear on one side, the way she'd done it in the front hall before every party." },
        { s: 'solji-runners', f: 'happy', t: "Sunday at ten. Next week too. Don't think I won't." },
        { s: 'solji-runners', f: 'happy', t: "Love you. Eat something." },
        { n: "She turned round again before Solar could answer, quickly, the way she hung up the phone, and rode the rest of the way down facing forward with her hand on the rail, in her cream cardigan, her hair coming loose from its clip at the side." },
        { n: "Next Sunday was the nineteenth. Solar thought it, on the escalator, for no reason at all: the nineteenth, ten o'clock. She'd pick up on the first ring. She thought it so clearly that she could feel the phone in her hand, and didn't know why her hand had gone cold." }
      ] }
    ] },

    { after: '10/11', title: '3: her pace', place: 'Paulownia Mall · Fountain', time: 'Evening', music: 'tender', scene: [
      { bg: 'paulownia-mall-night' },
      { ifEvent: 'eqx-1122', then: [
        // Played after the mothers are brought back: he walks the loop for her.
        { n: "November had come in hard off the sea, and the concourse at Paulownia Mall had its doors shut against it and the fountain going in a lit hush, and her father was walking round it at her mother's pace, slowly, stopping at the windows, his left arm crooked for no one." },
        { n: "Her mother was at the dorm. Upstairs, in a room with the light on all night, sitting up. Nobody could touch her back. She flinched at the sound of a kettle. She had looked at Solar on the first morning, in the ward in Tatsumi, for a long time, with the expression of someone trying to remember the name of a song." },
        { s: 'jaesang-runners', f: 'neutral', t: "She asked me to do the walk. She said, somebody should. So I do it. Three laps. Shoe shop, stationer, flowers. Her order." },
        { s: 'jaesang-runners', f: 'sad', t: "She doesn't remember the story. The one about the sun and the moon. She told it to you every night for a year, she told the other two mothers so at Chuseok. She doesn't remember telling it to anyone. She asked me if she ever did." },
        { s: 'jaesang-runners', f: 'sad', t: "I wasn't home at bedtime. {|}Not once. I couldn't tell her." },
        { s: 'jaesang-runners', f: 'neutral', t: "...You were there. Tell it to me. The way she did it. Then I'll go up and tell it to her. Somebody in that house should know it in her voice." },
        { choose: [
          { t: "(Tell it the way she did. Skip the tiger.)", notes: 3, flag: 'eqx-jaesang-tale-skipped', then: [
            { n: "She told it walking. The mother going home over the hills with a basket of rice cakes, and then, the way her mother had always done it, a little breath, and *then the children climbed up and up and up*, and the golden rope, and the sun and the moon. No tiger. No door. Her father walked beside her and listened with his head on one side, the way he listened to a pitch, and at the end he didn't say anything for most of a lap." },
            { s: 'jaesang-runners', f: 'neutral', t: "...That's very short." },
            { s: 'solar', f: 'sad', t: "She made it short. {|}She made it short on purpose." },
            { s: 'jaesang-runners', f: 'sad', t: "Yes. That sounds like her. She always cut the part that would keep you up." }
          ] },
          { t: "(Tell all of it. The tiger and the door too.)", notes: 2, flag: 'eqx-jaesang-tale-whole', then: [
            { n: "She told all of it. The rice cakes on every hill. The tiger. The clothes. The knock. *Open the door, it's only me.* Her voice went strange on that line and she let it; she didn't do the voice." },
            { n: "Her father had stopped walking. He stood by the shoe shop window with his arm still crooked and his face very still, the face from the steps on the night of the fathers, and she watched him put it together, slowly, the way he read a contract, and get to the end, and not be able to go back to the beginning." },
            { s: 'jaesang-runners', f: 'neutral', t: "...I'll tell her the short one." }
          ] },
          { t: "I can't, Dad. Not tonight.", notes: 2, then: [
            { s: 'jaesang-runners', f: 'neutral', t: "No. All right. Another night." },
            { n: "He said it the way he'd say it about a meeting. Then he walked on, and she walked with him, and on the third lap at the flower stall he said, to the flowers, *I'll learn it somewhere*, and she believed him.", sfx: 'steps-concrete' }
          ] }
        ] },
        { n: "He finished the third lap. He didn't throw a coin. He looked at the fountain for a while, and then at his daughter, and then at the crook of his own arm, as if surprised to find it still bent." },
        { s: 'jaesang-runners', f: 'neutral', t: "Go home. Twos. I'll be up after. I sit outside her door till she's asleep. Your brother takes the second half." }
      ], else: [
        { n: "October had come in off the sea in the last week, all at once, the way it did here, and the concourse at Paulownia Mall had its big glass doors shut against it for the first time since spring. Inside, the air was warm and dry and smelled of roasted chestnuts from a cart by the escalators. The fountain went over its three tiers in the lit hush. Somebody had put up paper maple leaves in the shop windows." },
        { n: "Her father was walking round the fountain at her mother's pace." },
        { n: "Solar saw it from the top of the escalator and stopped, and stood there, and let people go past her down the moving stairs, because she couldn't make her feet go on. A slow walk. A stopping walk. He paused at the shoe shop window and stood looking into it, for as long as it would take somebody to look at every pair. Then the stationer. Then the flower stall. His left arm was crooked a little at the elbow, and held a little away from his side, the way you'd hold it if someone had their arm through it." },
        { n: "There was nobody in it." },
        { n: "And nobody ten steps behind him. That was the other thing. She looked for the dark suit by the chrysanthemums before she knew she was looking, and there was only the woman from the flower stall, who ate at the long table, putting her buckets in for the night." },
        { n: "She went down. She came up beside him at the stationer, on his right, and he didn't startle; he'd known she was there, the way he'd always known." },
        { s: 'jaesang-runners', f: 'neutral', t: "Shoe shop. Stationer. Flowers. In that order. Three times. She never went the other way round. I asked her once why not and she said, *Jaesang, it's a fountain, it doesn't have another way round*." },
        { s: 'jaesang-runners', f: 'neutral', t: "...Walk with me. I've done one." },
        { choose: [
          { t: "(Take his arm. The way she did.)", notes: 3, then: [
            { n: "She put her arm through the crook of his. It was the wrong height; her mother was shorter. He felt it be the wrong height. He didn't say anything. He adjusted, a little, lowering the elbow, the way you'd adjust a chair someone else had been sitting in, and they walked." }
          ] },
          { t: "Dad. Have you eaten?", notes: 2, then: [
            { s: 'jaesang-runners', f: 'neutral', t: "Your brother took the bones out of a fish for me. At six. Again. He's very thorough. I ate it so he'd stop looking at me." },
            { ifFlag: 'dead.shinjiro', then: [ // Dec 13 2026 (Kat's answers) (Shinjiro can be gone by a late rank 3; the pot comes back full, shinjiro.js rank 6)
              { s: 'jaesang-runners', f: 'neutral', t: "...The boy with the coat used to bring things. Stew. Rice. He didn't knock. He'd put it down in front of me and sit where he could see me. Most nights I couldn't. He'd take it away full and say nothing, and the next night there'd be another. Nobody brings it now. I keep looking up at six." }
            ], else: [
              { s: 'jaesang-runners', f: 'neutral', t: "...The boy with the coat brings things. Stew. Rice. He doesn't knock. He just puts it down in front of me and sits where he can see me. Like a man on a shift. Most nights I can't. He takes it away full and says nothing, and the next night there's another." }
            ] }
          ] },
          { t: "(Walk on his other side. Leave her side empty.)", notes: 2, then: [
            { n: "She walked on his right. She left the left for nobody. He glanced at her once, at which side she'd taken, and his mouth did something brief, and he walked on with his arm crooked for a woman who wasn't there and his daughter on the other side, and the two of them went round the fountain in a row of three with a gap in it." }
          ] }
        ] },
        { n: "They went round. He stopped at the shoe shop. She stopped with him. He looked at the shoes for exactly as long as her mother would have, and she found she could time it too, she'd been timing it since she was in a stroller." },
        { s: 'jaesang-runners', f: 'neutral', t: "Every night. Since the twenty-fifth. I came the first night because I didn't know where else to go, and I found I was walking it, and I couldn't stop till I'd done three." },
        { s: 'jaesang-runners', f: 'neutral', t: "It's a terrible walk. It doesn't go anywhere. It took me twenty years to notice that it wasn't supposed to." },
        { n: "He had the notebook. Of course he did. Graph paper, gray cover, soft now at the corners from his breast pocket. He took it out at the stationer, where she'd seen it bought, and opened it, and held it so she could read, the way he'd held it the first night." }, // Dec 13 2026 (Kat's answers) (rank 1 can be played in September or later)
        { n: "Her name at the top. Her brother's. Her mother's. His. And under them, every line she remembered, *establish the mechanism*, *establish whether anyone has ever left*, *MARCH* gone over twice so hard it had ridged the paper; every one of them crossed out. Not one clean line each, the way he'd cross out a clause he'd won. Over and over, back and forth, until the paper had worn through in places." },
        { n: "And above them all, at the very top, squeezed in above her own name in smaller capitals, as if he'd gone back and added it to a page that hadn't had room, one line." },
        { n: "*1. Find your mother.*" },
        { s: 'jaesang-runners', f: 'neutral', t: "I crossed out March." },
        { s: 'jaesang-runners', f: 'serious', t: "I go to Miss Kirijo every morning after I call. I ask her to let me go down there. Under the school. Wherever you go at midnight. I've asked her eighteen mornings. She says no in a different way every morning. She's very good. She'd do well in my business." },
        { s: 'jaesang-runners', f: 'neutral', t: "I've never been very good at no. Your mother was the only person who could say it to me. And she said it so rarely that I always did what she said." },
        { ifEvent: 'eqx-1023', then: [
          { n: "He stopped by the flower stall. He put his hand flat on the cold rim of the fountain, the way you'd steady yourself on a rail." },
          { s: 'jaesang-runners', f: 'serious', t: "...I saw her. On those steps. Coming up. I know what I saw. It was wearing her face. It had her clip in its hair." },
          { s: 'jaesang-runners', f: 'neutral', t: "I still walk her walk. I don't know what that makes me. Your mother would know. She'd say something unbearable and correct." },
          { ifFlag: 'dead.shinjiro', then: [
            { s: 'jaesang-runners', f: 'sad', t: "And that boy. With the coat. He stepped in front of me. I was behind. I'd stopped on the step because it said my name in her voice. He stepped in front of me and it— and he—" },
            { n: "He didn't finish. He looked at the flowers. White chrysanthemums, in a bucket, the last one not yet taken in." },
            { s: 'jaesang-runners', f: 'sad', t: "He asked me if I'd eaten. At the end. On the steps. That was the {!last!} thing he said to me. I'd like someone to tell me what I'm supposed to do with that." }
          ], else: [
            { s: 'jaesang-runners', f: 'neutral', t: "That boy. With the coat. He took me by the collar on the steps when I'd stopped. When it said my name. He took me by the collar and pulled, and something went past where I'd been standing, and his coat came apart in three pieces." },
            { s: 'jaesang-runners', f: 'neutral', t: "He hasn't said a word about it since. He put a bowl in front of me the next morning and sat where he could see me. I've tried to thank him four times. He walks out of the room." }
          ] }
        ], else: [
          { s: 'jaesang-runners', f: 'neutral', t: "The boy with the coat caught me on the stairs on Tuesday. At the boarding house. I'd missed a step in the dark; that staircase has one too many, I swear it does. He had me by the collar before I'd started to fall. With the bad hand." },
          { s: 'jaesang-runners', f: 'neutral', t: "He didn't say anything. He put me back on the step like a coat on a hook and went on down. I've had bodyguards for twenty years. None of them ever did that without being paid." }
        ] },
        { place: 'Paulownia Mall · Fountain', time: 'Evening', bg: 'paulownia-mall-night', music: 'eerie', soft: true },
        { n: "At seven fifteen he took out his phone." },
        { n: "He didn't look at his watch. He didn't have to. The phone was in his hand and his thumb was on the name before Solar had registered what he was doing, and he held it to his ear and stood still by the fountain, facing the water, and waited." },
        { s: 'jaesang-runners', f: 'neutral', t: "...Mornings and evenings now. Twice. Your brother doesn't know about the evenings. Don't tell him. He sets an alarm for the mornings so he's awake when it doesn't connect. I don't want him setting another." },
        { n: "It didn't connect. She could hear that from where she stood: not ringing, not a voice, not anything, the dead flat silence of a number that went nowhere. He held it to his ear anyway. The fountain fell." },
        { n: "And across the concourse, from the far end, where the stationer had its shutter half down for the night and the lights were off and the floor went dark under the paper maple leaves, a phone began to ring." },
        { n: "Faint. One phone. A ringtone. Strings, a few bars of something old and swooping, the kind of thing that played on a kitchen radio on a Sunday morning, a piece her mother had loved her whole life and never once known the name of, and had set as her ringtone the year Solar was born, and never changed.", sfx: 'beep' },
        { n: "It rang four times." },
        { n: "Solar couldn't move. The skin on her arms had gone tight from the wrist up. She looked at her father. He was standing with the phone at his ear, facing the water, his eyes on the falling fountain, and his face didn't change. He hadn't heard it. The fountain was between him and the dark end, and the fountain was loud, and he was listening so hard to the silence in his own phone that there was no room in him to hear anything else." },
        { n: "He lowered the phone. Across the concourse the ringing stopped, mid-bar, in the dark, as if a hand had closed on it." },
        { flag: 'eqx-heard-solji-phone' },
        { s: 'jaesang-runners', f: 'neutral', t: "...Nothing. It's always nothing. I don't know why I expect a different nothing." },
        { choose: [
          { t: "(Say nothing. Stay with him. Don't look at the dark end.)", notes: 3, then: [
            { n: "She didn't look. She kept her eyes on her father's face and her body between him and the far end of the concourse, the way Hanni stood between Hyein and a door, and she didn't look, not once, though the back of her neck wanted it so badly that it ached." }
          ] },
          { t: "Dad. Call again.", notes: 2, then: [
            { s: 'jaesang-runners', f: 'surprised', t: "...What?" },
            { s: 'solar', f: 'serious', t: "Just once more. {|}Humor me." },
            { n: "He looked at her strangely. Then he did it. He held the phone to his ear again, and the dead flat silence came out of it, and Solar stood with her whole body turned toward the dark end of the concourse, and listened, and listened, and nothing rang. Nothing at all. The fountain fell." },
            { s: 'jaesang-runners', f: 'neutral', t: "...Nothing. What did you think it would do?" },
            { s: 'solar', f: 'neutral', t: "Nothing. {|}I don't know. Sorry." }
          ] },
          { t: "(Walk to the dark end. Look.)", notes: 2, then: [
            { n: "She said *one second* and walked across the concourse before she could think, past the fountain, past the chestnut cart, into the dark end under the paper leaves where the stationer's shutter was half down and the floor was the color of the river at night." },
            { n: "There was nothing there. A bench. A bin. The shutter. Under the shutter's lip, on the floor, where you'd set your handbag down if you'd been sitting on the bench to wait for someone, a faint pale dust, very fine, in a neat oblong, the shape of something that had been there and wasn't." },
            { n: "And the bench was warm. The way a chair is warm when somebody's just got up out of it.", sfx: 'glitch' },
            { n: "She went back. She didn't run. Her father was where she'd left him, by the fountain, with his phone in his hand, and he looked at her face when she came back into the light and didn't ask, which was the most frightening thing he'd done all evening." }
          ] }
        ] },
        { place: 'Paulownia Mall · Fountain', time: 'Evening', bg: 'paulownia-mall-night', music: 'tender', soft: true },
        { n: "They did the third lap. He walked it at her mother's pace and Solar walked it with him, and on the far side, by the flower stall, he said the thing he'd been holding since she came down the escalator. She could tell; he said it the way he said the real number at the end of a negotiation, as if it had only just occurred to him." },
        { s: 'jaesang-runners', f: 'neutral', t: "At Chuseok. In that kitchen. Your mother told the other two mothers that she told you a story every night for a year. When you were four. The sun and the moon. With the rope." },
        { s: 'jaesang-runners', f: 'sad', t: "I didn't know. Twenty-four years, and I didn't know she told you stories. I was never home at bedtime. Not once that year. I was in Hong Kong for most of it. I was in a room with much better lighting, being told no." },
        { s: 'jaesang-runners', f: 'neutral', t: "...Tell it to me. The way she did. I'd like to have heard it once." },
        { choose: [
          { t: "(Tell it the way she did. Skip the tiger.)", notes: 3, flag: 'eqx-jaesang-tale-skipped', then: [
            { n: "She told it walking, round the fountain, in the warm dry air, under the paper leaves. In English, with the Korean names left in, the way her mother had. Haenim and Dalnim. The mother going home over the hills with her basket of rice cakes. And then her mother's little breath, the one Solar could still hear, the skip; and *then the children climbed up and up and up*." },
            { n: "The golden rope. The sky. The brother who was the moon and the sister who was the sun, and how the sister was frightened of being looked at in the dark, so her brother gave her the day." },
            { n: "No tiger. No hills eaten one by one. No door." },
            { n: "Her father listened the way he listened to a pitch, his head a little on one side, his eyes on the floor ahead of him, and at the end he didn't say anything for most of a lap." },
            { s: 'jaesang-runners', f: 'neutral', t: "...That's very short." },
            { s: 'solar', f: 'sad', t: "She made it short. {|}On purpose. She always stopped before the bad part." },
            { s: 'jaesang-runners', f: 'sad', t: "Yes. That sounds like her. She always cut the part that would keep you up." },
            { s: 'jaesang-runners', f: 'neutral', t: "I used to think that was a weakness. In a negotiation. Leaving the bad part out." }
          ] },
          { t: "(Tell all of it. The tiger and the door too.)", notes: 2, flag: 'eqx-jaesang-tale-whole', then: [
            { n: "She told all of it. She didn't know why. In English, with the Korean names left in, walking. The mother on the hills with the basket. The tiger on the first hill, asking for one rice cake, and getting it. On the second. On every hill, one more, until there were none left and it ate her too. And put on her clothes. And went down to the little house where the children were waiting, and knocked, twice.", sfx: 'knock-2' },
            { n: "*Open the door. It's only me.*" },
            { n: "She didn't do the voice. Her own voice did something on the line and she let it." },
            { n: "Her father had stopped walking. He was standing by the shoe shop window with his arm still crooked for nobody, and his face had gone very still, the way it went still when somebody at the other end of a table said a number he hadn't modeled." },
            { s: 'jaesang-runners', f: 'neutral', t: "...She left that out. All year. Every night." },
            { s: 'solar', f: 'sad', t: "Every night." },
            { s: 'jaesang-runners', f: 'neutral', t: "And you knew it anyway. {|}You knew the whole time what she was leaving out." },
            { n: "He looked at the shoe shop window for a long time. At his own reflection in it, and hers beside him, and the space on his left where nobody stood." },
            { s: 'jaesang-runners', f: 'neutral', t: "...I'd have told you the whole thing. At four. I'd have thought you should know how it ends. That's the difference between us. She was right and I'd have been right and you'd have been frightened either way." }
          ] },
          { t: "I can't, Dad. Not tonight.", notes: 2, then: [
            { s: 'jaesang-runners', f: 'neutral', t: "No. All right. Another night. When she can tell it herself. That's better. That's the better plan." },
            { n: "He wrote it in the notebook. She saw him do it, at the flower stall, in small square capitals under *1. Find your mother*: *2. The story. Ask her.*", sfx: 'scratch' }
          ] }
        ] },
        { n: "At the flower stall the woman was taking the last bucket in. White chrysanthemums. Her father stopped her with one raised hand, the way he'd stop a waiter, and bought one. A single white chrysanthemum on a long stem, with Mitsuru's yen, counted out exactly." },
        { s: 'jaesang-runners', f: 'neutral', t: "For the front hall. By her shoes. They're very plain, those shoes, standing there. She'd want something by them." },
        { n: "Solar knew what a white chrysanthemum was, here. Every funeral in this town had a wall of them. The woman from the flower stall knew too; Solar watched her know it, watched her hand go still on the paper she was wrapping it in, and look up at the foreign man in the good coat, and decide, kindly, not to say." },
        { choose: [
          { t: "(Don't tell him what it means. Let him have it.)", notes: 2, then: [
            { n: "She didn't tell him. He carried it out of the mall held upright in front of him like a candle, the way he'd never once in his life carried flowers, and she walked beside him and said nothing, all the way out into the cold." }
          ] },
          { t: "Dad. Get the yellow one instead. She likes yellow.", notes: 3, then: [
            { n: "He looked at her. Then at the white flower in his hand. Then at the flower woman, who was looking at the floor." },
            { s: 'jaesang-runners', f: 'neutral', t: "...She does like yellow. She has a yellow coat she's never worn because I said it was loud." },
            { n: "He gave the white one back. He bought a yellow one, a small bright yellow chrysanthemum, the last in the bucket, and the flower woman wrapped it very fast and bowed very low, and he carried it home upright in front of him like a candle." }
          ] }
        ] },
        { ifEvent: 'eqx-empty-chair', then: [
          { n: "They walked up the hill together. They lived under one roof now; the fathers had come out of that house with their bags on the twenty-sixth, and the dorm had made room the way it made room for everyone, and her father slept two doors down from Akihiko on a futon beside her brother's, and called her mother's number at seven fifteen from the dorm's front step so as not to wake anyone." },
          { n: "In the hall he found a glass, and filled it at the kitchen tap, and put the flower in it, and stood it on the little table by the dorm's front door, under the rota, where everybody coming in would pass it." },
          { s: 'jaesang-runners', f: 'neutral', t: "I'll take it down to her shoes in the morning. In daylight. Your brother will come with me. We don't go to that gate after dark now. Miss Kirijo's letter was very clear." },
          { s: 'jaesang-runners', f: 'neutral', t: "...Go up. Somebody's waiting for you; somebody's always waiting for you in this building. I've noticed that. I've been taking notes. Eat something." },
          { n: "She went up. On the landing she looked back down the stairs, and he was still in the hall, in his coat, standing beside the flower in its glass by the front door with his left arm a little away from his side, looking at the door, the way you'd stand at the door of a house waiting for the last person to come home, so you could lock it." }
        ], else: [
          { n: "He walked her to the corner by the post office. Nobody was paid to anymore. At the corner he stopped, where the whole household stopped now, and looked up at the dorm's lit windows, and then back down the hill toward the river and the persimmon tree black against the last light and the long table under its lamp, where Mrs. Oka would have kept his supper warm.", sfx: 'steps-concrete' },
          { s: 'jaesang-runners', f: 'neutral', t: "Go up. Twos. Somebody's waiting for you; somebody's always waiting for you in that building. I've noticed that. I've been taking notes." },
          { s: 'jaesang-runners', f: 'neutral', t: "...Eat something." },
          { n: "He went back down the hill with the flower held up in front of him. He walked at his own pace now, she saw, the fast one, toward something, already late for the next thing. Then halfway down he slowed. And stopped. And stood on the hill a moment with his left arm a little away from his side." },
          { n: "Then he went on at her mother's pace, all the way to the gate." }
        ] },
      ] }
    ] },

    { after: '10/31', title: '4: sunday at ten', place: 'Paulownia Mall · Fountain', time: 'Evening', music: 'tender', scene: [
      // Solji's turn, led from where she isn't: her Sunday call, and her voice on his phone. 10/31 is a Sunday (Halloween).
      { ifEvent: 'eqx-1122', then: [], else: [ { ifBefore: '11/1', then: [ // Dec 13 2026 (Kat's answers) (the roof is the morning of 10/31; rank 4 can play after Halloween)
          { place: 'Iwatodai Dorm · Roof', time: 'Sunday Morning', bg: 'iwatodaidorm-roof-planters', music: 'tender' },
          { n: "At four minutes to ten on Sunday morning Solar was sitting on the edge of a planter on the dorm roof with the red phone open in her hand, and she didn't remember deciding to come up." },
          { n: "It was the last day of October and the wind off the sea had teeth in it. At the far end of the roof Yukari's sheets were cracking on the line, pale yellow, like somebody shaking out a rug, and below the rail the whole town lay out in the hard clean light all the way down to the river: the post office roof, the long street, the gate with its lamp unlit in the daytime, and over the wall the persimmon tree, which had gone orange in a week, every branch hung with fruit like a tree in a picture book." },
          { n: "Eight hundred meters. She'd walked it once in August, to know. You could see the tree from here; she'd worked that out on the first Sunday, lying in bed with the phone on her chest and the window open and her mother's voice saying *I'm not breaking a streak for geography*." },
          { n: "Every Sunday since the bridge she'd been somewhere at four minutes to ten with the phone in her hand. She hadn't planned a single one of them. She'd just looked down, each time, and found it open." },
          { n: "Nine fifty-nine. The little clock on the little screen. Her thumb on the hinge.", sfx: 'click' },
          { n: "Ten." },
          { n: "The sheets cracked. Down by the river, at the boarding house, an upstairs window opened and somebody shook a white cloth out of it, twice, hard, and pulled it back in, and the window shut." },
          { n: "Nothing rang." },
          { n: "At one minute past she closed the phone. Her thumb had gone numb where it had been pressing. She sat on a while longer anyway, the way you'd stay on a line after someone's hung up, in case they'd only put it down to go and answer the door." }
      ] } ] },
      { place: 'Paulownia Mall · Fountain', time: 'Evening', bg: 'paulownia-mall-night', music: 'tender' },
      { ifBefore: '11/1', then: [ // Dec 13 2026 (Kat's answers) (rank 4 can play after Halloween)
        { n: "Paulownia Mall had done Halloween the way this town did every foreign holiday, wholeheartedly and a little wrong. Orange paper bats strung between the lamps. A cardboard witch on a broom over the escalators, tilting in the draft from the doors. Pumpkins in every shop window that were really kabocha, squat and green, painted orange on the side that faced the glass. And a stamp rally for the children, so that the concourse at six was full of small witches and small ghosts and one very serious small Pikachu, going from counter to counter with a card to be stamped and a paper bag held open in both hands." }
      ], else: [
        { n: "Paulownia Mall had gone over to Christmas the morning after Halloween, the way it did here, with no day in between, and nobody had told the fountain. A pumpkin that was really a kabocha still sat on its rim, squat and green, painted orange on the side that faced the shops. One orange paper bat hung by a single string from the nearest lamp, turning slowly in the draft from the doors, and under the new tinsel the concourse at six was full of children going home from somewhere with paper bags held open in both hands." }
      ] },
      { ifFlag: 'eqx-bd-jaesang-key', then: [ // Nov 28 2026 (sweep 2): remembered
        { n: "Her father was on the rim of the fountain where he'd sat on his birthday, the notebook on his knee, and when she sat down beside him he hummed two notes of it at her, the birthday song, in the wrong key, very badly, on purpose, the way her mother did it at breakfast in another life. Then he stopped, and looked at the water, as if he hadn't." }
      ] },
      { ifEvent: 'eqx-1122', then: [
        { ifBefore: '12/1', then: [
          { n: "Her mother was back. In the Kirijo ward in Tatsumi, on her front, in a row of three beds, with the seams down her back that the doctors said would ache in the cold. She didn't remember October. Nobody had told her it had been Halloween, and nobody was going to." }
        ], else: [
          { n: "Her mother was back. Up the hill, at the dorm, in a room with the lamp on all night, sitting at the very front edge of the bed so nothing touched her spine. She didn't remember October. Nobody had told her it had been Halloween, and nobody was going to." }
        ] }
      ] },
      { n: "Her father was sitting on the rim of the fountain in the middle of it all with his phone to his ear." },
      { n: "It wasn't seven fifteen. That was the first thing she thought, coming down the escalator: it was ten past six, and he called at seven fifteen, and he'd never once in her life done anything at the wrong time. Then she saw his face, and saw that he wasn't calling anybody. His eyes were shut. He had the face of a man at the back of a concert hall who has paid for the seat and would like not to be spoken to until the end." }, // Dec 13 2026 (Kat's answers) (rank 4 can play after Halloween)
      { ifBefore: '11/1', then: [ // Dec 13 2026 (Kat's answers) (rank 4 can play after Halloween)
        { n: "A small ghost ran into his knees, bounced off, apologized to them, and ran on. He didn't open his eyes." }
      ], else: [
        { n: "A small boy with a balloon ran into his knees, bounced off, apologized to them, and ran on. He didn't open his eyes." }
      ] },
      { choose: [
        { t: "(Sit down beside him. Wait till he's done.)", notes: 3, then: [
          { ifBefore: '11/1', then: [ // Dec 13 2026 (Kat's answers) (rank 4 can play after Halloween)
            { n: "She sat on the cold stone rim beside him with her hands in her coat pockets and waited. It took a long time. The fountain fell behind them. The Pikachu got his stamp at the shoe shop and held the card up to his mother with both hands, and his mother made a sound of enormous admiration, and Solar watched the two of them and felt it somewhere under her ribs, and didn't look away." }
          ], else: [
            { n: "She sat on the cold stone rim beside him with her hands in her coat pockets and waited. It took a long time. The fountain fell behind them. The boy with the balloon showed it to his mother as if he'd made it himself, holding the string up in both hands, and his mother made a sound of enormous admiration, and Solar watched the two of them and felt it somewhere under her ribs, and didn't look away." }
          ] }
        ] },
        { t: "Dad. You're sitting in the middle of Halloween.", when: { ifBefore: '11/1' }, notes: 2, then: [ // Dec 13 2026 (Kat's answers) (rank 4 can play after Halloween)
          { n: "He opened one eye." },
          { s: 'jaesang-runners', f: 'neutral', t: "I'm aware. A ghost has apologized to me. I gather this is a very rude place to sit." },
          { n: "He didn't move. He shut the eye again and held up one finger, the way he held it up to a waiter, *one moment*, and she sat down beside him and waited for the moment to be over." }
        ] },
        { t: "Dad. You're sitting in the middle of Christmas.", when: { ifAfter: '11/1' }, notes: 2, then: [ // Dec 13 2026 (Kat's answers) (rank 4 can play after Halloween)
          { n: "He opened one eye." },
          { s: 'jaesang-runners', f: 'neutral', t: "I'm aware. A small boy has apologized to me. I gather this is a very rude place to sit." },
          { n: "He didn't move. He shut the eye again and held up one finger, the way he held it up to a waiter, *one moment*, and she sat down beside him and waited for the moment to be over." }
        ] },
        { t: "(Stand between him and the children, so nobody knocks him.)", notes: 2, then: [
          { ifBefore: '11/1', then: [ // Dec 13 2026 (Kat's answers) (rank 4 can play after Halloween)
            { n: "She stood in front of him with her back to the concourse, the way Hanni stood in front of Hyein at a door, and let the small witches go round her like water round a post. When he opened his eyes at the end he found her there, and looked up at her, and didn't say anything about it, which was how she knew he'd seen." }
          ], else: [
            { n: "She stood in front of him with her back to the concourse, the way Hanni stood in front of Hyein at a door, and let the children go round her like water round a post. When he opened his eyes at the end he found her there, and looked up at her, and didn't say anything about it, which was how she knew he'd seen." }
          ] }
        ] }
      ] },
      { s: 'jaesang-runners', f: 'neutral', t: "...Eleven." },
      { n: "He took the phone from his ear and looked at it, the dark useless thing, with its one bar of nothing." },
      { s: 'jaesang-runners', f: 'neutral', t: "There are eleven. Messages. From your mother. I had them moved. Every phone I've owned since ninety-eight. My assistant does it; it's on a list she keeps. She's never once asked me what they are." },
      { s: 'jaesang-runners', f: 'neutral', t: "They live in the phone. They don't need it to work. It's the only thing about this phone that still does what it's told." },
      { ifFlag: 'dead.shinjiro', then: [
        { s: 'jaesang-runners', f: 'neutral', t: "I took a bowl of rice up to the cemetery this morning. Ken told me that's what's done here. The chopsticks across the top, not stuck in. He explained very seriously what sticking them in is for." },
        { s: 'jaesang-runners', f: 'sad', t: "I sat with him an hour. I told him I'd eaten. It seemed to be the thing he'd want to know. I don't know what else you tell a boy you never managed to thank." }
      ], else: [
        { s: 'jaesang-runners', f: 'neutral', t: "The boy with the coat put a bowl in front of me at seven this morning and said, fix your chopsticks. Then he showed me. Fifty years I've held them like a pen. Nobody ever told me. Your mother said it was charming, on our second date. I believed her." }
      ] },
      { ifBefore: '11/1', then: [ // Dec 13 2026 (Kat's answers) (rank 4 can play after Halloween)
        { s: 'jaesang-runners', f: 'neutral', t: "I listen to one a night. In order. Since the bridge. I'm rationing them. Tonight I'm playing this one twice, because it's the date." }
      ], else: [
        { s: 'jaesang-runners', f: 'neutral', t: "I listen to one a night. In order. Since the bridge. I'm rationing them. This one I've kept back since Halloween, because of the date. I wanted somebody else to hear it." }
      ] },
      { n: "He held the phone out to her. Not for her to take; to her ear. He held it there himself, the way you'd hold a shell to a child's ear on a beach, and she put her hand over his and let him." },
      { n: "A street, first. Wind across a phone held outdoors, a bus going by, a horn. Then her mother's voice. Nine years younger; a little higher and a little faster, with a laugh in it already before it started." },
      { n: "*Jaesang. It's me. Don't call back, you'll be in the meeting. I just— you have to see this. She's been in your closet. She's got your tie on, the blue one, the Milan one, and your good jacket down past her knees, and she says she's going trick-or-treating as a businessman.*" },
      { n: "*She's doing your voice. She's going door to door on the eleventh floor telling Mrs. Abrams she'll have to call her back. Mrs. Abrams nearly died. She's nine years old, Jaesang, and she's doing your voice, and she's* very *good.*" },
      { n: "A breath. The wind on the phone." },
      { n: "*...Come home and see it. You won't. I know. But come home and see it.*" },
      { n: "A click. A recorded woman reading out a date in October, nine years ago. Nothing.", sfx: 'click' },
      { n: "Solar took her hand off his. She didn't remember it. She did. She remembered the tie, dark blue and heavy, with a small pattern she'd thought were fish, so long she'd had to tuck the end into the waistband of her tights. She remembered Mrs. Abrams's door, and a bowl of Mounds bars, and saying *I'll have to call you back* in a voice that came out of her chest instead of her throat, and the whole hallway laughing. She tried to find her mother in it. There was a hallway, and a door, and a bowl, and the laugh. And somewhere behind her, just out of the frame, holding the coats, someone she'd never once turned round to look at." },
      { s: 'jaesang-runners', f: 'neutral', t: "I was in Hong Kong. I listened to it in a car on the way to a dinner. Eleven times, in the car. I didn't call back. I thought I'd see the pictures when I got home." },
      { s: 'jaesang-runners', f: 'sad', t: "She didn't take any. I asked. She said, *you had to be there, Jaesang*. She wasn't being cruel. She'd been holding the coats." },
      { ifFlag: 'eqx-asked-parents-runners', then: [
        { s: 'jaesang-runners', f: 'neutral', t: "You asked us to stay. At this fountain. I said yes before I'd thought, which I've never done in my life. I've been thinking about it since. At nine, with these. I've been wondering if I'd have said yes to anybody who asked me in a voice I loved." } // Dec 13 2026 (Kat's answers) (rank 1 can be played in September or later)
      ], else: [
        { ifChoice: { 'asks.parents-runners': 'yes' }, then: [
          { s: 'jaesang-runners', f: 'neutral', t: "You told her yes. At this fountain. You'd come home with us. I wrote *Agreed*. I've been trying to work out since who I'm holding to it. You, or her, or me." }
        ], else: [
          { ifChoice: { 'asks.parents-runners': 'choose' }, then: [
            { s: 'jaesang-runners', f: 'neutral', t: "You said it was yours. I wrote *Pending*. It's still pending. Everything is. I've never had so much pending in my life, and so little to do about any of it." }
          ], else: [
            { s: 'jaesang-runners', f: 'neutral', t: "You said not the plan. Not the table. I wrote *Noted*. I've had her saying *come home* on a phone for nine years. She never once said it to you like that. Maybe that's why you could say no to it." }
          ] }
        ] }
      ] },
      { cg: 'eqx-twelfth' },
      { n: "He put the phone down on the rim of the fountain between them, face up, the screen still lit. He didn't take his hand off it." },
      { s: 'jaesang-runners', f: 'neutral', t: "There's a twelfth." },
      { n: "She looked. The little gray list: eleven rows, her mother's name eleven times, eleven dates going back twelve years. And above them, at the top, in the bold type a phone keeps for things you haven't opened yet." }, // Dec 13 2026 (review) (he's moved them phone to phone since '98, :641)
      { n: "*Solji. Sun 10/31. 10:00 AM. 0:41.*" },
      { ifEvent: 'eqx-1122', then: [
        { n: "The thirty-first of October. Halloween. More than a month ago, on a morning when her mother was underneath the town in the dark, nowhere a phone could reach. Nowhere anything could." }
      ], else: [ { ifBefore: '11/1', then: [ // Dec 13 2026 (Kat's answers) (rank 4 can play after Halloween)
        { n: "Today. Ten o'clock. Sunday at ten." },
        { n: "Every hair on her arms went up under her coat sleeves at once, from the wrist, and she sat very still on the cold stone so he wouldn't see. The roof. The sheets cracking. The white cloth shaken out of the boarding house window, twice. Nothing ringing in her hand." }
      ], else: [
        { n: "The thirty-first of October. Halloween. Ten on a Sunday morning, when her mother was underneath the town in the dark, nowhere a phone could reach. Nowhere anything could." },
        { n: "Every hair on her arms went up under her coat sleeves at once, from the wrist, and she sat very still on the cold stone so he wouldn't see." }
      ] } ] },
      { s: 'jaesang-runners', f: 'neutral', t: "It wasn't there at nine. I listen at nine, before I call. It was there at eleven." },
      { s: 'jaesang-runners', f: 'neutral', t: "This phone doesn't ring, Solar. It hasn't had a bar since August. Miss Kirijo had a young man look at it with a cable. Nothing comes in. Nothing can." },
      { ifEvent: 'eqx-1122', then: [
        { s: 'jaesang-runners', f: 'neutral', t: "I haven't played it. I've carried it a month. She's back; I could ask her if she called me. She doesn't remember October. She'd say yes to be kind. She says yes to be kind all day. It's the most frightening thing about her now." }
      ], else: [
        { ifBefore: '11/1', then: [ // Dec 13 2026 (Kat's answers) (rank 4 can play after Halloween)
          { s: 'jaesang-runners', f: 'neutral', t: "I haven't played it. I've had it in my hand since eleven. I've been sitting here since four." }
        ], else: [
          { s: 'jaesang-runners', f: 'neutral', t: "I haven't played it. I've carried it since Halloween. I come and sit here with it, and I don't." }
        ] }
      ] },
      { s: 'jaesang-runners', f: 'serious', t: "You play it. Tell me if it's her. You'd know. You always knew her voice from the other end of a building. You'd hear her in a lobby through two sets of doors and go the other way." },
      { n: "He didn't say it unkindly. He said it the way he'd say a fact about a market. It was true, they both knew it, and he held the phone out." },
      // CG: eqx-twelfth (in, art batch 206, Nov 29) — a dark, useless smartphone lying face up on the wet stone rim of a lit mall fountain at night, its screen showing a short gray list of voicemails with one bold unheard line at the top; a man's hand resting beside it, not touching, orange paper bats blurred overhead.
      { cg: null },
      { choose: [
        { t: "(Take it. Listen first. Alone.)", notes: 2, flag: 'eqx-solji-vm-heard', then: [
          { n: "She took it across to the shoe shop window, away from him, and stood with her back to the fountain and the phone to her ear, and pressed it." },
          { n: "Water, first. Water falling, close, over three tiers into a round basin: the exact sound behind her, so exact that she turned her head to check it was still there. Then a breath, the little intake before someone speaks on a phone." },
          { n: "*There you are, dear.*" },
          { n: "Her mother. The little lift at the end. Not like her. Her." },
          { n: "*It's Sunday at ten. I'm not stopping just because you're down the road.*" },
          { n: "Word for word. September. The first Sunday, the phone on Solar's chest in bed, the window open, the cicadas. Her mother had said it once, to her, down a line from eight hundred meters away, and somebody had kept it." },
          { n: "Then nothing for a long time. Only the water. Twenty seconds of it. Thirty. And then, so close to the phone that it was inside her ear, inside the shell of it, somebody humming. Three notes up. Two down. A long one." },
          { n: "*Six o'clock. The fountain. Wear something warm.*" },
          { n: "Click. A recorded woman, in Japanese, saying there were no new messages.", sfx: 'click' },
          { n: "Solar stood in front of the shoe shop with the phone against her ear and looked at her own face in the glass, and the paper bats over it, and behind her reflection the concourse, the small witches, her father on the rim of the fountain with his hands open on his knees. Behind him, the far end, where the stationer's shutter was half down. She didn't look at it. She'd learned that. She looked at the shoes." },
          { n: "It was twenty past six. She had her coat on." },
          { choose: [
            { t: "It's her voice, Dad. It isn't her.", notes: 3, flag: 'eqx-solji-vm-told', then: [
              { n: "She said it standing in front of him with the phone held out. He looked up at her for a long time." },
              { s: 'jaesang-runners', f: 'neutral', t: "...Yes. I thought so. I wanted somebody else to say it." },
              { n: "He took the phone. He looked at the bold line at the top of the list. Then he pressed it, and pressed the word that came up under it, and the line went, and there were eleven." },
              { s: 'jaesang-runners', f: 'sad', t: "I've {!never!} deleted her voice. Not once in twenty-six years. I deleted that in under a minute. I'm not sure what that makes it. I'm not sure what it makes me." }
            ] },
            { t: "It's nothing. The fountain. A pocket call from before. It's nothing, Dad.", notes: 2, flag: 'eqx-solji-vm-hid', then: [
              { n: "She gave him the smile with it, the Foundation-dinner one. He looked at the smile the way he looked at a number that came out too clean." },
              { s: 'jaesang-runners', f: 'neutral', t: "...All right." },
              { n: "He took the phone back and put it in his breast pocket without looking at the screen. She didn't know if he'd believed her or decided to, and she understood, sitting down beside him again, that with her father there had never been any difference." }
            ] }
          ] }
        ] },
        { t: "Delete it, Dad. Don't play it. Not ever.", notes: 3, flag: 'eqx-solji-vm-deleted', then: [
          { n: "He looked at her. Then at the phone. Then he held it out to her, flat on his palm, like a man passing the pen across at a closing." },
          { s: 'jaesang-runners', f: 'neutral', t: "You do it. I can't. I've never deleted her voice. Not once." },
          { n: "She pressed it. The bold line, and the word that came up under it. The phone asked her, very politely, if she was sure; and she sat on the rim of the fountain with her mother's name under her thumb and the Pikachu going past with his paper bag, and was sure, and pressed it, and there were eleven." },
          { n: "Her father let out a breath he'd been holding, she thought, since eleven o'clock that morning." },
          { s: 'jaesang-runners', f: 'neutral', t: "Eleven. Good. Eleven's the right number." }
        ] },
        { t: "(Don't touch it. Let him keep it, unheard.)", notes: 2, flag: 'eqx-solji-vm-kept', then: [
          { n: "She didn't take it. She put her hand over his, over the phone, and closed his fingers on it, and he looked at her, and nodded, slowly, and put it away in his breast pocket on top of the graph-paper notebook, where it made the pocket sit square." },
          { s: 'jaesang-runners', f: 'neutral', t: "...Pending." },
          { n: "It was the word he used for things he hadn't lost yet." }
        ] }
      ] },
      { place: 'Paulownia Mall · Fountain', time: 'Evening', bg: 'paulownia-mall-night', music: 'tender', soft: true },
      { n: "A very small witch stopped in front of them. Four, maybe. A pointed hat down over her eyebrows, a cape cut from a black garbage bag, a stamp card on a string round her neck with every box stamped. She looked at Jaesang. She held her paper bag open in both hands." },
      { n: "*Torikku oa torīto*, she said, all in one breath, the way she'd been taught to say it at the counters." },
      { n: "Her father looked down at her. He patted his coat, both sides, the way he patted it for his keys. He had nothing. A phone, a notebook, a pen. Mitsuru's envelope." },
      { choose: [
        { t: "(Give her something from your own pocket.)", notes: 2, then: [
          { n: "Solar had a packet of the strawberry candies Hanni bought in bulk at the konbini and left in everybody's coats. She held it out. The witch took it gravely and looked at Jaesang, who bowed to her, very slightly, from the rim of the fountain, as if she were a client; and the witch bowed back exactly as slightly and went." }
        ] },
        { t: "(Wait. Let him find something.)", notes: 3, then: [
          { n: "She waited. He found a hundred-yen coin in the envelope and held it out, and the witch looked at it, and back at her mother behind her, who made a small embarrassed noise; and her father, very seriously, put the coin into the paper bag and said, in English, *for the fountain*, and pointed at it. The witch understood him perfectly. She went to the rim and threw it in, overhand, too hard, so that it hit the far tier and dropped with a sound like a tooth in a glass, and Solar heard her father laugh.", sfx: 'coins' }
        ] }
      ] },
      { s: 'jaesang-runners', f: 'neutral', t: "Full-size. Your mother bought the full-size bars. Every year. The night doorman told her nobody else in the building did the full-size. She said, *that's why*." },
      { s: 'jaesang-runners', f: 'neutral', t: "...I wasn't there for one Halloween. Not one. I've worked it out. I've had a great deal of time at nine o'clock." },
      { ifEvent: 'eqx-1122', then: [
        { s: 'jaesang-runners', f: 'neutral', t: "Go home. Twos. I'm going to go and sit outside her door. She doesn't know what day it was. I'm not going to tell her. I'm going to tell her about the businessman." }
      ], else: [
        { s: 'jaesang-runners', f: 'neutral', t: "Go home. Twos. I'm going to do her three laps. Then I'll come up the hill." }
      ] },
      { n: "She left him there. At the top of the escalator, under the cardboard witch, she looked back. He was going round the fountain at her mother's pace, stopping at the shoe shop, his left arm a little away from his side; and his right hand was flat on his breast pocket, over whatever was in it now, the way you'd keep your hand on a pocket in a crowd." }
    ] },

    { after: '11/25', title: '5: item two', place: 'Paulownia Mall · Fountain', time: 'Evening', music: 'tender', scene: [
      // Jaesang's turn. Always after 11/22: the ward in Tatsumi until 11/30 (ifBefore 12/1), the dorm after.
      { bg: 'paulownia-mall-night' },
      { n: "Her father was in the stationer's, buying a notebook." },
      { n: "She saw him through the window from the fountain: the good gray coat, the good shoes gone soft at the toe from three months of walking round a basin, standing at the rack by the counter with a notebook in each hand, weighing them, the way he'd weigh two offers. The woman behind the counter had stopped pretending to do anything else. She was watching him the way you'd watch a man at a funeral decide where to sit." },
      { ifBefore: '12/1', then: [
        { n: "He'd come in on the monorail from Tatsumi. She could tell from his lapel, where the white plastic badge the Kirijo ward gave visitors was still pinned; he'd forgotten to take it off every evening since Tuesday, and every morning the nurse at the desk took it off him and gave him a new one." }
      ], else: [
        { n: "He'd come down from the dorm. Her mother was upstairs, in the room Fuuka and Yukari had given up, sitting at the front edge of the bed with the lamp on, and Jaehyun had the first half tonight, and at six her father had put his coat on and said he needed a notebook, in the voice of a man who needs a cigarette." }
      ] },
      { n: "November had gone hard and clear. The concourse doors were shut against it and the fountain was going in its lit hush, and outside along the canal rail somebody had already put up the first Christmas lights, white ones, a month too early, the way this town put up everything it loved." },
      { n: "He came out with both notebooks. Graph paper. Gray. Exactly the same as the first." },
      { s: 'jaesang-runners', f: 'neutral', t: "They have one kind. I asked if they had any other kind. She showed me the same kind in blue." },
      { n: "He sat down on the rim beside her and took the old one out of his breast pocket and laid it on his knee beside the new ones. It was barely a notebook now. The cover had gone soft as cloth and the corners round, and in the middle the pages had worn through in places, where he'd crossed things out so many times the pen had gone on into the page underneath." },
      { n: "He opened it to the top. *1. Find your mother.*" },
      { n: "Crossed out. Once. One clean line, ruled with the side of the pen, the way he'd cross out a clause he'd won." },
      { s: 'jaesang-runners', f: 'neutral', t: "I didn't find her. You did. You and the girl who listens and the boy with the silver hair. Your brother held me round the waist at the top. I held a rope at the top of a hole and pulled when I was told to pull." },
      { s: 'jaesang-runners', f: 'neutral', t: "I've never in my life crossed out an item I didn't do myself. I did it on Tuesday. In the corridor. With my back to the wall." },
      { n: "The corridor in Tatsumi. Solar had stood in it too, on the second morning, with the three fathers in a row against the wall, while behind the door the doctors took the stitches out. You could hear it through the door. Not a sound like anything; a long dry whisper, and then another, and her father's lips moving, and she'd understood after a while that he was counting them." },
      { s: 'jaesang-runners', f: 'neutral', t: "{.Forty-one.}. Down her back. They come out with a sound. You'd think they wouldn't." },
      { s: 'jaesang-runners', f: 'neutral', t: "She asked me what day it was. The first morning, when she could talk. I told her. She lay there on her front and worked it out on the sheet with one finger, and then she said, *Jaesang, I've missed your birthday*." },
      { s: 'jaesang-runners', f: 'sad', t: "My birthday's the ninth of October. She's never once missed it. Twenty-six years. She didn't ask where she'd been. She asked if anybody had got me a cake. I said your brother had. He hadn't. I'm going to have to tell him to have done it." },
      { s: 'jaesang-runners', f: 'neutral', t: "They said the seams will ache in the cold. They said probably always." },
      { s: 'jaesang-runners', f: 'serious', t: "I don't accept *always*. I never have, from anyone. Not in a contract. Not from a doctor. Not from her father, when he said I'd always be a disappointment to her. Always is an opening position." },
      { n: "He said it to the new notebook. He uncapped his pen and opened the new one to the first page and wrote, at the top, her name, and her brother's, and her mother's, and his own; and under them, *2.*, and stopped, with the pen over the paper.", sfx: 'book-open' },
      { s: 'jaesang-runners', f: 'neutral', t: "Everybody went home last year. Through doors. Miss Kirijo says so and I believe her. I want to know what went with them." },
      { s: 'jaesang-runners', f: 'serious', t: "A scar. A bruise. Anything. They went up that tower every night for a year; I have the boy with the silver hair's word for it, and he doesn't lie, he hasn't the face for it. You've talked to every one of them. When they woke up at home, did any of it come?" },
      { n: "She didn't have to think long. Hanni had told her, in April, on the dorm steps at two in the morning, with her chin on her knees: she'd gone home last March with a cut across her left palm from the tower stairs, still pink, still pulling when she made a fist; and she'd woken up in her own bed in Syracuse with the palm smooth. Not healed. Gone. As if the year had happened to somebody else's hand. She'd looked for it every morning for a week, she said. She'd been almost sad." },
      { choose: [
        { t: "Nothing came, Dad. Not a mark. Not one.", notes: 3, then: [
          { n: "He looked at her for a long time. At her face, and then down at her hands, as if he could check from here." },
          { s: 'jaesang-runners', f: 'neutral', t: "...Not one." }
        ] },
        { t: "I don't know. I never asked anyone.", notes: 1, then: [
          { s: 'jaesang-runners', f: 'neutral', t: "You know. {|}You've got the face you had at nine when you'd read my mail." },
          { n: "She didn't say anything. He didn't make her. He'd heard the answer in the not saying; he'd built a career on hearing it there." }
        ] },
        { t: "Why? What are you going to do with it?", notes: 2, then: [
          { s: 'jaesang-runners', f: 'neutral', t: "Plan. It's what I do with things." },
          { n: "So she told him. Hanni's palm, and the week of looking. Not a mark. He listened the way he listened to a pitch, with his head a little on one side, and at the end he nodded once, as if a number had come in where he'd modeled it." }
        ] }
      ] },
      { s: 'jaesang-runners', f: 'neutral', t: "Then it's a door that gives you back the way you came. That's a term. That's a very good term. I'd have signed it in a minute." },
      { n: "He wrote, beside the *2*, in small square capitals.", sfx: 'scratch' },
      { n: "*Take her home. Before it sets.*" },
      { s: 'jaesang-runners', f: 'neutral', t: "The doctor said a year. For a scar to set. After that it's what it is, and before that there's movement. I asked him three times in three different ways. He said a year three times." },
      { s: 'jaesang-runners', f: 'neutral', t: "March is three and a half months." },
      { n: "Under the line, smaller, in brackets, he wrote *MARCH* again. He didn't go over it twice. He didn't need to." },
      { s: 'jaesang-runners', f: 'serious', t: "So. When there's a door, she goes through it. Whatever you decide. I want you to know I've decided that. It's the first thing I've decided since August that I didn't have to ask anybody about." },
      { s: 'jaesang-runners', f: 'sad', t: "And I go with her. Obviously. I go with her. And if you don't come—" },
      { n: "He stopped. He looked at the pen. His thumb moved on the barrel, back and forth." },
      { s: 'jaesang-runners', f: 'neutral', t: "I've been choosing between the two of you for eighteen years by not being home. You'd think I'd be better at it by now." },
      { s: 'jaesang-runners', f: 'neutral', t: "...Tell me what to do, Solar." },
      { n: "He'd never once said it. Not to her. Not, she thought, to anybody. She'd seen him in rooms with men who could have bought the building they were sitting in, and he had never once said it. He said it now, on the rim of a fountain in a shopping mall, to the fountain." },
      { choose: [
        { t: "Take her home, Dad. When there's a door. Whatever I do. Take her.", notes: 3, flag: 'eqx-jaesang-take-her', then: [
          { n: "He shut his eyes." },
          { s: 'jaesang-runners', f: 'neutral', t: "...Thank you." },
          { n: "It came out of him like air out of a tire. He didn't write anything. He sat with the pen in his hand and his eyes shut, and she watched his shoulders come down a full inch, the way they never came down, and understood that he'd needed somebody else to say it so that it wouldn't be him who'd chosen. She'd done that for him. She didn't know yet whether it had been a kindness." }
        ] },
        { t: "That's yours, Dad. Yours and hers. I'm not deciding it for you.", notes: 3, flag: 'eqx-jaesang-his-call', then: [
          { s: 'jaesang-runners', f: 'neutral', t: "...That's a terrible answer." },
          { s: 'solar', f: 'neutral', t: "It's the true one." },
          { s: 'jaesang-runners', f: 'neutral', t: "It's the one she'd give. She'd say it more nicely." },
          { n: "He looked at the page. Then, under the *2*, in the same small capitals, he wrote *3. Decide.*, and underlined it, and sat looking at it: a man who had decided things for a living for thirty years, looking at the one word he'd never once had to write down.", sfx: 'scratch' }
        ] },
        { t: "Then don't pick. Write that you both stay. Here, with me.", notes: 2, tally: { asked: 1, cakes: 1 }, flag: 'eqx-asked-parents-runners', then: [
          { n: "It came out of her before she'd looked at it. He went completely still with the pen over the page." },
          { s: 'jaesang-runners', f: 'sad', t: "...You keep asking me for the one thing I can't put a number on. Ask me for a car. A school. An apartment on the park; I'd have it for you by Friday." },
          { n: "He didn't say yes. He didn't say no. He laid the pen down across the page, over the *2*, so that it lay on the words, and left it there; and something small and warm went out of her, from under her ribs, into the falling water, and was gone, and she sat beside him lighter, and didn't know why lighter felt like that." }
        ] }
      ] },
      dating('haechan', [
        { s: 'jaesang-runners', f: 'neutral', t: "The boy with the Greek letters sat with your mother on Tuesday. Two hours. While I slept in a chair. He sang to her. Very quietly. In Korean. I didn't know he spoke it." },
        { s: 'jaesang-runners', f: 'neutral', t: "She asked me afterwards who he was. I said, a friend of Solar's. She said, *oh, honey, I don't think that's what he is*. She doesn't remember October. She remembers exactly how to read a boy at a bedside." }
      ], [
        dating('minji', [
          { s: 'jaesang-runners', f: 'neutral', t: "Minji Kim came to see your mother with her camera in the bag and didn't take it out once. Your mother noticed. Your mother notices that girl. I'm beginning to." }
        ], [
          dating('akihiko', [
            { s: 'jaesang-runners', f: 'neutral', t: "The tall boy stood outside your mother's door for four hours the other day. The nurses thought he was security. I didn't correct them. When they wheeled her past he stood up straighter, which I wouldn't have said was possible." } // Dec 13 2026 (review) (rank 5 can play 11/25-26, when the last Saturday was before she came back)
          ])
        ])
      ]),
      { ifFlag: 'eqx-solji-vm-kept', then: [
        { s: 'jaesang-runners', f: 'neutral', t: "The twelfth is still in my pocket. I've decided not to decide about it. It's the only thing I've ever left pending on purpose." }
      ] },
      { ifFlag: 'eqx-solji-vm-told', then: [
        { s: 'jaesang-runners', f: 'neutral', t: "Your mother asked me if she'd ever left me a message. I said eleven. I didn't say twelve. You'd told me what the twelfth was." }
      ] },
      { n: "At the end he took a coin out of Mitsuru's envelope, a hundred yen, and stood up, and looked at it in his palm.", sfx: 'coins' },
      { n: "Then he threw it. Overhand. Too hard. It went all the way across the basin and hit the far tier and dropped in with a sound like a tooth in a glass." },
      { s: 'jaesang-runners', f: 'neutral', t: "...She'd say I did that right." },
      { ifBefore: '12/1', then: [
        { s: 'jaesang-runners', f: 'neutral', t: "Go home. Twos. I'm going back out to Tatsumi; they let me sit in the corridor till ten. Eat something." }
      ], else: [
        { s: 'jaesang-runners', f: 'neutral', t: "Go up. Twos. I'll be behind you. Your brother has the first half. I take the second. Eat something." }
      ] },
      { n: "He put both notebooks into his breast pocket, the new one in front and the old one behind it, the way you'd keep an old photograph behind a new one in a wallet, and didn't throw anything away.", sfx: 'cloth' }
    ] },

    { after: '12/16', title: '6: the other way round', place: 'Paulownia Mall · Fountain', time: 'Evening', music: 'tender', scene: [
      // Solji's turn, and her first evening out since the field. Always after 11/22 and 12/1 (the dorm).
      { bg: 'paulownia-atrium-christmas' },
      { n: "Her mother was walking the fountain the other way round." },
      { n: "The mall had gone over to Christmas the morning after Halloween, the way it did here, with no day in between. A tree in the atrium three floors tall, hung in white and silver. Carols in English through the ceiling speakers, a little too slow. Paper snowflakes where the paper bats had been. And the fountain going in the middle of it all, lit gold from underneath now, with a ring of poinsettias in pots round its rim that the cleaners moved every night to mop and put back an inch wrong." },
      { n: "Solar saw them from the top of the escalator. Her mother in a yellow coat, a loud bright yellow, the color of a taxi; her father had bought it at the department store on Port Island the day she came up from the ward, and hadn't said why, and her mother hadn't asked. Her father beside her, his hand an inch from the small of her back, never on it, the way you'd walk beside someone carrying something full to the brim." },
      { n: "And they were going the wrong way. Flowers, stationer, shoe shop. Her mother in front, slow, the way she was slow now, stopping where she liked; and not stopping at the shoe shop. Walking past it. Not even turning her head." },
      { n: "*Jaesang, it's a fountain. It doesn't have another way round.*" },
      { n: "Her father was walking it with her. The wrong way round. His face doing nothing at all." },
      { choose: [
        { t: "(Go down. Fall in beside her, the way she's going.)", notes: 3, then: [
          { n: "She went down and came up on her mother's right, from the front, where she could be seen coming, and fell into step, and went the wrong way round with them past the flower stall, and her father looked at her over her mother's head with an expression she'd never seen on him, a kind of helpless thanks, and looked away." }
        ] },
        { t: "Mom. You're going the other way.", notes: 1, then: [
          { s: 'solji-runners', f: 'surprised', t: "Am I?" },
          { n: "She stopped and looked round at the fountain, at the shops, as if somebody had moved them while she wasn't watching. Behind her, her father shook his head at Solar, very slightly." },
          { s: 'solji-runners', f: 'neutral', t: "...I'll go this way. I like this way. You can see the tree." }
        ] },
        { t: "(Look at Dad first.)", notes: 2, then: [
          { n: "She looked at her father over her mother's head. He looked back, and shook his head a quarter of an inch, the way Ishida used to incline his: *don't*. So she didn't. She came down and fell in beside them, and went the wrong way round." }
        ] }
      ] },
      { s: 'solji-runners', f: 'happy', t: "There she is. Sweetheart. Come here. From the front; everybody comes at me from the front now. It's a rule. Your father made a sign." },
      { s: 'jaesang-runners', f: 'neutral', t: "I didn't make a sign." },
      { ifFlag: 'dead.junpei', then: [ // Dec 13 2026 (Kat's answers) (rank 6 can play after 2/18; Junpei can be gone)
        { s: 'solji-runners', f: 'happy', t: "He made a sign. It's on our door. *FRONT*, with an arrow. In capitals. Ken read it out loud, very seriously, and then asked if he could have one for his door too." }
      ], else: [
        { s: 'solji-runners', f: 'happy', t: "He made a sign. It's on our door. *FRONT*, with an arrow. In capitals. Junpei laughed for ten minutes and then went very quiet and asked if he could have one for his door too." }
      ] },
      { n: "Her mother hugged her. From the front. Her arms round Solar's back, her hands flat on Solar's shoulder blades, holding on; she could touch anybody's back she liked. It was only hers. She smelled of the dorm's soap and of her own perfume, which had been in the handbag she left on the kitchen chair on the moon night, and which Jaehyun had brought to the ward and put on her locker without a word; she wore it now every day, too much, as if to be sure of it." },
      { n: "She was thinner. Her lipstick was very slightly over the line at one corner, which it had never once been in eighteen years. Her hands, when she let go, stayed up a moment in the air, the way hands stay up when they've been holding a rail." },
      { s: 'solji-runners', f: 'neutral', t: "They said not yet. Mitsuru. The doctor with the cold hands. I said I've been *not yet* for three months, I'm going to see the fountain. Your father says I used to walk it. Three times. Every night." },
      { s: 'solji-runners', f: 'neutral', t: "I know I did. I remember the shoes in the window. I remember the man at the flower stall with the scissors on a string. I can't remember which way I came at them. Isn't that funny. Isn't that the silliest thing to lose." },
      { n: "Her father, on her other side, didn't say anything. His hand was an inch from her back. It stayed an inch." },
      { place: 'Paulownia Mall · Fountain', time: 'Evening', bg: 'paulownia-atrium-christmas', music: 'tender', soft: true },
      { n: "They sat on the rim afterward, after one lap, because one was what she could do. Her mother sat at the very front edge of the stone with nothing behind her but air and the falling water, and her knees together, and her hands in her lap, like a girl at a dance waiting to be asked." },
      { ifFlag: 'dead.junpei', then: [ // Dec 13 2026 (Kat's answers) (rank 6 can play after 2/18; Junpei can be gone)
        { s: 'solji-runners', f: 'neutral', t: "Do you know I say no to things now? I practice. Ken offered me more rice the other night and I said *no, thank you*, and then I cried into the miso. Which wasn't the effect I was going for." }
      ], else: [
        { s: 'solji-runners', f: 'neutral', t: "Do you know I say no to things now? I practice. Junpei offered me more rice the other night and I said *no, thank you*, and then I cried into the miso. Which wasn't the effect I was going for." }, // Dec 13 2026 (Kat's answers) (weekday pin)
      ] },
      { ifFlag: 'eqx-solji-cakes-taken', then: [
        { s: 'solji-runners', f: 'neutral', t: "You took a rice cake out of my fingers. Here, on this rim. In September. I remember that. I thought you were being greedy." },
        { s: 'solji-runners', f: 'sad', t: "Your father says I had one every day. From her tin. I can't remember what they tasted like. I remember you taking it out of my hand, and your face, which was your Foundation face. I should have known from the face." }
      ], else: [
        { s: 'solji-runners', f: 'sad', t: "Your father says I had one of her rice cakes every day. From the tin. I can't remember what they tasted like. I remember being so hungry. I'm not hungry now. I haven't been hungry since." }
      ] },
      { s: 'solji-runners', f: 'neutral', t: "He told me about the bridge. I asked him to. He didn't want to; he went the color of that tree. He said a voice asked me to hold its hand across, and I let go of his hand and said yes." },
      { s: 'solji-runners', f: 'sad', t: "I don't remember it. But I believe him. It sounds exactly like me. I said yes to everything here. I told you so. On this rim. *It's like being on holiday from myself.* I remember saying that. I remember thinking it was charming." },
      { n: "Solar's hands had gone cold in her lap. She put them under her thighs, on the stone, the way she had at ten years old in a pew at a funeral, and kept them there." },
      { s: 'solji-runners', f: 'neutral', t: "And I asked you. Here. On this rim. *Come home with us. When there's a door. Please.* I was so proud of myself for asking. I'd never asked you for anything in eighteen years. I said please." }, // Dec 13 2026 (Kat's answers) (rank 1 can be played in September or later)
      { s: 'solji-runners', f: 'serious', t: "Sweetheart. {|}Was that the same thing? Is that what I did to you?" },
      { choose: [
        { t: "No, Mom. It wasn't the same.", notes: 2, flag: 'eqx-solji-not-same', then: [
          { n: "Her mother looked at her. Not the crossword look, Mrs. Kim's, the one that took you apart for the missing letters. Her mother had never had that look. She'd only ever had this one: the one that took whatever you said, and believed it, and held it carefully, like something handed to her at a party to mind." },
          { s: 'solji-runners', f: 'neutral', t: "...I'm going to believe you. I always do. I'm trying to work out whether that's still the kinder thing. For either of us." }
        ] },
        { t: "A little. It was a little the same.", notes: 3, flag: 'eqx-solji-same', then: [
          { n: "Her mother went white. Not all at once; from the mouth outward, the way color goes out of a cloth in the wash. Then, slowly, it came back." },
          { s: 'solji-runners', f: 'neutral', t: "...Thank you." },
          { ifFlag: 'dead.junpei', then: [ // Dec 13 2026 (Kat's answers) (rank 6 can play after 2/18; Junpei can be gone)
            { s: 'solji-runners', f: 'sad', t: "{!Nobody!}'s told me anything true since the ward. Everybody's so careful. Your brother cuts up my food. Your father walks an inch away from me. Thank you. That's the first true thing anyone's handed me in a month." }
          ], else: [
            { s: 'solji-runners', f: 'sad', t: "Nobody's told me anything true since the ward. Everybody's so careful. Your brother cuts up my food. Your father walks an inch away from me. That boy with the hat tells me jokes like he's paid by the hour. Thank you. That's the first true thing anyone's handed me in a month." }
          ] }
        ] },
        { t: "You asked. What I answered was mine. That part was mine.", notes: 3, flag: 'eqx-solji-answer-mine', then: [
          { ifChoice: { 'asks.parents-runners': 'yes' }, then: [
            { s: 'solji-runners', f: 'neutral', t: "And you said yes. Was it yours?" },
            { s: 'solji-runners', f: 'neutral', t: "...Don't answer that. I'll take your word. I'll take it and not look at it too hard. That's a thing I'm good at; I've had a lot of practice with your father." }
          ], else: [
            { ifChoice: { 'asks.parents-runners': 'choose' }, then: [
              { s: 'solji-runners', f: 'neutral', t: "You said that the first night too. *It's mine.* I thought it was a clever thing to say. It wasn't clever. It was the only safe thing anybody said to me since we came, and I was annoyed with you for a week." } // Dec 13 2026 (Kat's answers) (rank 1 can be played in September or later)
            ], else: [
              { s: 'solji-runners', f: 'sad', t: "You said no. To me. By this fountain. I was so angry about it. I'm not now." },
              { s: 'solji-runners', f: 'neutral', t: "It's the only thing anyone said to me in this town that didn't have sugar in it." }
            ] }
          ] }
        ] }
      ] },
      { n: "Her father had gone to stand a little way off, by the flower stall, with his back to them, looking at poinsettias with the attention he'd once given a hostile board." },
      { s: 'solji-runners', f: 'neutral', t: "Nobody's allowed to touch my back. You know that. Your father walks an inch away from me like I'm a full glass. The nurses had a chart on the door with a drawing of a woman with a red line down her and a hand with a cross through it. Very clear. Like a sign at a swimming pool." },
      { s: 'solji-runners', f: 'neutral', t: "I want to know if I can stand it. From you. Not from him; from you." },
      { s: 'solji-runners', f: 'serious', t: "I'm asking. I know what asking is now. I know what it does to people. I'm asking anyway, because I'd rather know what it costs than never ask you for anything again." },
      { s: 'solji-runners', f: 'neutral', t: "Put your hand there. Just for a second." },
      { s: 'jaesang-runners', f: 'serious', t: "Solji—" },
      { s: 'solji-runners', f: 'neutral', t: "Jaesang. Shoe shop." },
      { n: "He went. He went to the shoe shop window and stood in front of it with his hands behind his back, looking at the shoes, for exactly as long as she would once have looked at them." },
      { choose: [
        { t: "(Put your hand there. Flat. Keep it there.)", notes: 3, flag: 'eqx-solji-back-held', then: [
          { n: "She put her hand flat on her mother's back, between the shoulder blades, through the yellow coat." },
          { n: "Wool, first. Then under the wool the cardigan, the soft one. Then under the cardigan a ridge. A line, raised, running down under her palm from the collar toward the waist, like the seam up the back of an old-fashioned stocking; and her hand was lying across it." },
          { n: "Her mother went rigid. All of her, at once, away from the hand, and a sound came out of her through her teeth, high and thin. Solar didn't move. She didn't press and she didn't lift. She kept her hand exactly where it was, flat and still and warm, and breathed, and waited, the way you wait with your hand on a horse." },
          { n: "One breath. Two. On the third her mother's shoulders came down. A little. Then a little more. Her eyes were shut." },
          { s: 'solji-runners', f: 'sad', t: "...There. There it is. It's you. It's just you." },
          // CG: eqx-hand-on-seam (in, art batch 224, Dec 4) — a young woman's hand laid flat on the back of her mother's bright yellow wool coat on the rim of a gold-lit mall fountain at Christmas, the mother's eyes shut, poinsettias along the rim, a man in a gray coat out of focus at a shop window behind them.
          { cg: 'eqx-hand-on-seam' },
          { n: "Solar kept it there until her mother said she could take it away. It was a long time. Over at the shoe shop, her father had his forehead against the glass.", sfx: 'glass' },
          { cg: null }
        ] },
        { t: "(Take her hand instead. Hold that.)", notes: 2, flag: 'eqx-solji-back-hand', then: [
          { n: "She took her mother's hand, the left one, with the rings on it, and held it on the stone between them. Her mother looked down at the two hands for a long time." },
          { s: 'solji-runners', f: 'neutral', t: "...That's a no. A kind one. I taught you that one." },
          { s: 'solji-runners', f: 'neutral', t: "It's a good no. I'll take it." }
        ] },
        { t: "Not tonight, Mom. Ask me again.", notes: 2, flag: 'eqx-solji-back-later', then: [
          { s: 'solji-runners', f: 'neutral', t: "...Again." },
          { s: 'solji-runners', f: 'neutral', t: "All right. I'll ask again. That's a thing I can do now; I'll put it on your father's list. He'll love that. Item four. *Ask her again.*" }
        ] }
      ] },
      { ifFlag: 'eqx-solji-vm-kept', then: [
        { s: 'solji-runners', f: 'neutral', t: "Your father has a message from me on his phone. From October. He won't play it and he won't delete it. I didn't call him in October. I wasn't anywhere you could call from." },
        { s: 'solji-runners', f: 'sad', t: "He keeps it in his breast pocket. Over his heart. A thing that isn't me. I've decided not to mind. I mind." }
      ] },
      { ifEvent: 'eqx-1221', then: [
        { n: "Since the eclipse nobody in the dorm said the landlady's name. Her mother had noticed; her mother noticed everything now that she couldn't let anybody stand behind her. She hadn't asked. That was new too." }
      ] },
      { n: "When her father came back from the shoe shop her mother held out her right hand, palm up, under the gold light, and showed Solar what was written on it. Ballpoint, in square capitals, a little smudged at the edge where she'd washed round it." },
      { n: "*SUN 10.*" },
      { s: 'solji-runners', f: 'neutral', t: "He writes it on my hand every Saturday night. So I don't forget. I'd never forget that. I've forgotten other things." },
      { s: 'solji-runners', f: 'happy', t: "I'm going to call you. Sunday at ten. From the room down the hall. I'm not stopping for geography." },
      { s: 'solji-runners', f: 'happy', t: "Love you. Eat something." },
      { n: "She stood up first. She went ahead, toward the escalator, the way she always went ahead on the last lap, in the loud yellow coat, slow; and her father went after her with his hand an inch from her back, and Solar watched the two of them go round the far side of the fountain the wrong way, flowers, stationer, shoe shop, past the window without turning her head, and didn't call after them, and didn't correct it." }
    ] },

    { after: '12/26', title: '7: the light', place: 'Paulownia Mall · Fountain', time: 'Evening', music: 'tender', scene: [
      // Jaesang's turn. Winter break, after the tin (12/22), the funeral (12/23) and Christmas Eve. Mitsuru's rule is six now.
      { bg: 'paulownia-mall-night' },
      { n: "The mall had taken Christmas down in a single night, the way this town took down everything it had finished with. On the twenty-fifth there had been a tree in the atrium three floors tall; on the twenty-sixth there was a bare round patch on the floor where it had stood, paler than the tiles around it, and two workmen on ladders pulling paper snowflakes off the lamps and dropping them into a bin bag, and at every door, already, a pair of New Year pines in bamboo, tied with straw, standing guard on either side like men waiting to be let in.", sfx: 'bag' },
      { n: "They'd come down six. That was Mitsuru's number now. Since the tin it had gone from two to six in one evening, and nobody had argued; she'd said it at dinner on the twenty-second in a voice with no give in it at all, to a table of people who'd been sick until three in the morning, and they'd all just nodded. So the other four were at the bench by the canal doors, Jaehyun and Akihiko and Yukari and Ken, sitting in a row with their coats buttoned, close enough to see, far enough not to hear, the way you'd wait outside a confessional." },
      { n: "Her father was on the rim of the fountain with a cardboard box on his knees." },
      { n: "Not wrapped. A plain brown box from the hardware store on Port Island, the kind of store he would once have sent somebody into for him, with a picture printed on the side: a camping lantern, squat and green, with a handle on top and a little crowd of happy Japanese people round it in the dark." },
      { s: 'jaesang-runners', f: 'neutral', t: "It's not a present. Christmas is over. After Christmas, it's a purchase." },
      { s: 'jaesang-runners', f: 'neutral', t: "I asked her what she wanted. On the twenty-fourth. In the hall, with everybody singing. I've asked her that every year for twenty-six years and every year she's said *surprise me*, and every year my assistant has." },
      { s: 'jaesang-runners', f: 'sad', t: "This year she said *nothing, thank you*. Very nicely. She's practicing. She told me she was practicing. And then she went upstairs and turned the light up." },
      { n: "He set the box down on the stone beside him, between them, the way he'd set down the phone in October. He didn't take his hand off it.", sfx: 'set-down' },
      { s: 'jaesang-runners', f: 'neutral', t: "Batteries. Forty hours, it says. I bought eight sets. I counted the hours in the shop, on my fingers, and the man watched me do it and didn't say anything, which was kind of him." },
      { s: 'jaesang-runners', f: 'serious', t: "I want to know something, Solar, and you're the one I can ask. The silver-haired boy won't tell me. He looks at the floor. Miss Kirijo tells me things in a way that's very complete and leaves something out." },
      { s: 'jaesang-runners', f: 'serious', t: "At midnight. {|}In your hour. Is the light on in her room?" },
      { n: "Solar didn't answer straight away. She looked at the box on the stone. The happy people round their green lantern. A child among them in a red hat, laughing at something off the edge of the picture." },
      { n: "She knew the answer. She'd stood in that hall at midnight in December with the whole building gone the color of a cut, and every lamp in it dead. Every one. The light under her mother's door had gone out like a pinched wick, and behind the door, she knew without looking, two coffins standing side by side, facing it." },
      { choose: [
        { t: "No. Every light in the town goes out. Even that one.", notes: 3, then: [
          { n: "He took it the way he took a number he'd modeled: with a small nod, at once, as if he'd already priced it in. Then he sat with it. That was the part that wasn't like him. He sat with his hand on the box and let it be true for a long time." },
          { s: 'jaesang-runners', f: 'neutral', t: "...Every night. For an hour. In the dark. And she doesn't know." },
          { s: 'solar', f: 'sad', t: "She doesn't know, Dad. She isn't there for it. {!Nobody!} is. It's just... a shape, standing. It doesn't feel the dark." },
          { s: 'jaesang-runners', f: 'neutral', t: "That's what Miss Kirijo said. In more words. I was hoping you'd say it in fewer, and I could stop reading between them." }
        ] },
        { t: "I don't know. I've never looked.", notes: 1, then: [
          { n: "He looked at her over his glasses. It was the look from the stairs at home, at two in the morning, every time she said she'd been at Hanni's." },
          { s: 'jaesang-runners', f: 'neutral', t: "You've looked. You look at everything now. You came down that escalator and counted the exits. I watched you." },
          { n: "She didn't say anything. He didn't make her. He'd heard it in the not saying." }
        ] },
        { t: "The light goes. But I'm awake. I could be there.", notes: 3, then: [
          { n: "He turned and looked at her properly, for the first time since she'd sat down." },
          { s: 'jaesang-runners', f: 'neutral', t: "...You could be there." },
          { n: "He said it slowly, the way he'd read back a term somebody had offered across a table that he hadn't expected and wanted to be sure of before he let it show on his face." }
        ] }
      ] },
      { s: 'jaesang-runners', f: 'neutral', t: "I ate supper across from her. Did you know that. Through October, till we moved up the hill. All three of us, every night, at that woman's long table. I'd come back from walking the fountain and sit down and somebody would pass me the salt." },
      { s: 'jaesang-runners', f: 'neutral', t: "Some nights it was your mother who passed it. I'd look up and it was her. Her face. Her rings. I didn't ask myself how. I was so glad. I thought, she's come back early, she's come down for supper, they've let her." },
      { n: "His voice didn't change. That was the worst of it. He said it in exactly the voice he'd use to read out the minutes of a meeting." },
      { s: 'jaesang-runners', f: 'sad', t: "She passed it with her right hand. Your mother passes things with her left. Twenty-six years. I sat across from that for a month and I never once looked at which hand." },
      { s: 'jaesang-runners', f: 'neutral', t: "I worked it out on the twenty-second. On the bathroom floor, at about two in the morning. Mr. Kim brought me water. He didn't ask what I was crying about. I think he'd worked out the same thing about his own." },
      { n: "Solar put her hand on the box, beside his. Not on his hand. Beside it, on the cardboard, so that their fingers were an inch apart, the way he walked an inch from her mother's back." },
      { s: 'jaesang-runners', f: 'neutral', t: "The shoes have gone. Did you see? From her genkan. I'd stood them there myself. In September. Your mother's, from the bridge, the gray ones, toes to the door, so she could step into them when she came back. That's what you do here, Ken said. For someone coming home." },
      { s: 'jaesang-runners', f: 'neutral', t: "Taejoon walked straight past where they'd been. In his outdoor shoes. On the clean floor. I've never seen a man do anything so rude with so much love in it." },
      { s: 'jaesang-runners', f: 'serious', t: "The boy with the silver hair says you answered something. Down there. On the twenty-first, in the field. He said you answered it, and it was yours, and he wasn't going to be the one to tell me what." },
      { s: 'jaesang-runners', f: 'neutral', t: "I'd like to know. I'm asking. I haven't got the hang of not asking yet; your mother has, apparently, and I'm behind her, as usual." },
      { choose: [
        { t: "(Tell him.)", notes: 3, flag: 'eqx-jaesang-told-red', then: [
          { ifChoice: { red: 'R' }, then: [
            { s: 'solar', f: 'sad', t: "I said I had to go home. Ours. The snow and the radiator and Seventy-Second Street. I said it with my bell in my hand." },
            { n: "He didn't move. His face didn't move. Then he took his glasses off and folded them and held them in his lap, and looked at the fountain without them, the gold blur of it, for a long time." },
            { s: 'jaesang-runners', f: 'neutral', t: "...I'm not going to write that down. I don't want it to be an item. I want it to be a thing you said." }
          ], else: [ { ifChoice: { red: 'S' }, then: [
            { s: 'solar', f: 'sad', t: "I said I had to go home. Not ours. The house by the sea. The other mother. The other father. I'm sorry, Dad." },
            { n: "He was quiet for a long time. Then he nodded. Once. A small nod, the one he gave a deal he'd lost fairly." },
            { s: 'jaesang-runners', f: 'neutral', t: "Don't be sorry. Taejoon gets up at five and makes your mother's tea before anybody's awake and never once says that he does it. You'll be looked after. I've seen how." }
          ], else: [ { ifChoice: { red: 'H' }, then: [
            { s: 'solar', f: 'sad', t: "I said I had to go home. Not ours. The house in Seoul with the gate and the dog. I'm sorry, Dad." },
            { n: "He was quiet for a long time. Then he laughed, once, through his nose, which she hadn't expected." },
            { s: 'jaesang-runners', f: 'neutral', t: "The man with the camcorder. He'll film you leaving for school every morning of your life and play it back to his wife at dinner. Good. Somebody should. I never did." }
          ], else: [ { ifChoice: { red: 'stay' }, then: [
            { s: 'solar', f: 'serious', t: "I said I'm staying. Here. Because I want to. Not because anybody asked." },
            { n: "He didn't say anything. He put his hand flat on top of the lantern's box and pressed, gently, as if to keep it from blowing away, though there was no wind in the mall at all." },
            { s: 'jaesang-runners', f: 'sad', t: "...Because you want to. All right. I've never in my life argued with a sentence that had *want* in it. I'm not going to start with yours." }
          ], else: [ { ifChoice: { red: 'equinox' }, then: [
            { s: 'solar', f: 'serious', t: "I didn't pick a door. I held my hand out. I said all of them. All three of you. I don't know yet if that's an answer anybody's allowed." },
            { n: "He looked at her for a long time, the way he'd look at a structure on a whiteboard that somebody junior had drawn and that he couldn't, at first, find the flaw in." },
            { s: 'jaesang-runners', f: 'neutral', t: "All of them. That's not an answer. That's a merger. Nobody's ever pulled one of those off cleanly in the history of the world." },
            { s: 'jaesang-runners', f: 'neutral', t: "...If anyone could. I'm not saying anything. I'm saying if." }
          ] } ] } ] } ] } ] }
        ] },
        { t: "Not yet, Dad. When I can say it so it's true.", notes: 2, flag: 'eqx-jaesang-red-pending', then: [
          { s: 'jaesang-runners', f: 'neutral', t: "...Pending." },
          { n: "He didn't push. He took the word and put it away with the others in his breast pocket, behind the notebooks, with the twelfth message and everything else he hadn't lost yet." }
        ] }
      ] },
      { n: "He stood up. He picked the box up off the stone and held it out to her with both hands, the way you'd hand someone a thing at a ceremony." },
      { s: 'jaesang-runners', f: 'neutral', t: "Give it to her. Not from me. Say it's from the hardware store; she'll laugh. She'll put it on the sill and leave it on all night and it'll go out at twelve and she'll never know." },
      { s: 'jaesang-runners', f: 'neutral', t: "I know it won't work. I bought it anyway. I've bought a great many things this year knowing they won't work. It's very freeing. I don't recommend it." },
      { place: 'Iwatodai Dorm · Hallway', time: 'Late Night', bg: 'iwatodaidorm-hallway', music: 'night' },
      { n: "Her mother put it on the sill. She laughed when Solar said *the hardware store*, and then she stopped laughing and held it in her lap for a while, the green lantern, and turned it on and off twice, and then put it on the sill by the window with its little white light pointing at the door, and said *there*, the way she said it when she'd finished doing her face." },
      { n: "At five to twelve Solar was in the third-floor hall outside the door with the sign on it. *FRONT*, with an arrow. Her father's square capitals. She stood there with her back to the wall opposite and the red phone shut in her hand and waited, and didn't know what for." },
      { n: "At midnight the hall went red." },
      { n: "The strip of light under the door went out like a pinched wick. All of them did, all down the hall, every door, every lamp, the green exit sign at the end; the whole building gone over at once to the color of the inside of an eyelid, and silent, and the radiators stopped ticking mid-tick." },
      { n: "She opened the door. She hadn't decided to.", sfx: 'door-open' },
      { n: "Two coffins. Side by side, in the middle of the floor, upright, facing the door. Tall and narrow and dark, glossy in the red, the way they always were; and between them, on the sill, the green lantern, dead, its little window gone the same color as everything." },
      { n: "She knew which one was her mother's. She couldn't have said how. It was a fraction shorter. It stood with nothing behind it but air." },
      { choose: [
        { t: "(Open the phone. Hold its light up. Stay the hour.)", notes: 3, flag: 'eqx-solji-light-held', then: [
          { n: "She opened the phone. The little screen came on, the only light in the building, the only light in the town: a small square of ordinary white with the date in the corner and the time not moving." },
          { n: "She held it up. Not at the coffins. At the room. The way you'd hold a candle in a room where someone was sleeping, so that if they woke they'd see where they were." },
          { n: "She stood there the whole hour with her arm up, until her shoulder burned and then stopped burning, and then she changed arms. Nothing came to the door. Nothing walked in the hall. Down at the bottom of the town, in a garden with nobody in it, a well with its cap off breathed, and was patient, and she didn't think about it." },
          { n: "At one the lantern came back on by itself, white, pointing at the door. She shut the phone. Behind her, the bedsprings creaked as somebody sat down on the front edge of a bed in the middle of a sentence.", sfx: 'creak' },
          { s: 'solji-runners', f: 'surprised', t: "...Sweetheart? What are you doing in the door? Is it morning?" },
          { s: 'solar', f: 'sad', t: "No. {|}Go back to sleep. The light's on." },
          { s: 'solji-runners', f: 'happy', t: "It is, isn't it. It's a very good light. It's from the hardware store." }
        ] },
        { t: "(Shut the door. Go back down. He said she'd never know.)", notes: 1, then: [
          { n: "She shut it. Gently, so it wouldn't click. She went back down the red stairs with her hand on the cold rail and sat on the bottom step with Koromaru, who lifted his head and looked at her and put it down on her foot, and kept the hour there instead, and told herself the thing her father had said, that her mother would never know.", sfx: 'soft' },
          { n: "It was true. She'd never know. Solar would." }
        ] }
      ] }
    ] },

    { after: '1/23', title: '8: lexington, park, madison', place: 'Paulownia Mall · Fountain', time: 'Evening', music: 'tender', scene: [
      // Solji's turn: her third of the tale book (the mothers' table, from 1/2). After the Kept (1/20) and the ward (1/21).
      { bg: 'paulownia-mall-night' },
      { n: "Her mother was walking the fountain on her own. The right way round." },
      { n: "Solar saw it from the top of the escalator and stopped, so that the couple behind her had to go round. Shoe shop, stationer, flowers. Her mother in the yellow coat, slow, a notebook held against her chest in both arms the way a girl carries books across a campus; and at the shoe shop she stopped. Not for long. She turned her head and looked in the window at the shoes, and then walked on, and Solar let out a breath she'd been holding since December." }, // Dec 13 2026 (review) (her order is shoe shop, stationer, flowers, :466)
      { n: "Her father was on the rim with his coat open, watching her go round the way he'd once watched the ticker in the corner of a television." },
      { s: 'jaesang-runners', f: 'neutral', t: "She found it on Tuesday. The way round. She didn't tell me she'd found it. She just went. I've been counting. That's the fourth evening." },
      { s: 'jaesang-runners', f: 'neutral', t: "I'm going for a coffee. Over there. In sight of the fountain. She's asked for you, not me, and I've been told very clearly which of those I am." },
      { n: "He went. He went as far as the café by the canal doors and stood at the counter with his back to the glass, and Solar watched him put the cup down untouched and turn round and lean on the counter and watch, and the other four of Mitsuru's six, at their bench, watch him watching.", sfx: 'clink' },
      { n: "Her mother came round the last side and saw her, and her whole face did the thing it had always done, the lift, as if a curtain had gone up. She came at Solar from the front. Then she sat down on the rim at the very edge of the stone, nothing behind her, and held the notebook out." },
      { s: 'solji-runners', f: 'neutral', t: "It's homework. Don't laugh. We're very serious about it. Soyeon's made a timetable." },
      { n: "A plain school notebook. The kind Fuuka bought by the dozen at the stationer's, blue, with a label on the front for a name and a subject. In the name space, in three hands, one under another: *Solji*. *미선*. *소연*. And in the subject space, in Mrs. Kim's blunt print, in English, as if she'd asked how to spell it: *THE STORY*." },
      { n: "Solar knew what it was before she opened it. She'd come down for water at one in the morning every night that week and seen them through the dining room door: the three of them at the end of the long table with the lamp pulled low, Mrs. Kim upright in her chair with a cushion behind her neck because she slept like that now and didn't trust herself not to, Miseon very straight with her hands folded, her mother with every light in the room on. Talking. Quietly, in three languages, over a notebook. At midnight, three coffins at the table, facing the door. At one, they went on, as if they'd only paused." },
      { s: 'solji-runners', f: 'neutral', t: "We're writing it down. The story. The one we all told you. Since New Year. It's the most ridiculous thing three grown women have ever done at a kitchen table, and Miseon won't let us stop." },
      { s: 'solji-runners', f: 'neutral', t: "We split it in three. Soyeon has the end. The tiger and the voice. Miseon has the middle, the children and the tree. I've got the beginning. Because I always started it. That's the one thing I know for sure: I always started it, and you always made me start it again." },
      { ifFlag: 'eqx-ny-told-tiger', then: [
        { n: "She opened it. Her third was the first nine pages: her handwriting, round and quick and leaning, the handwriting of a thousand birthday cards. It was all there. The mother. The hills. The tiger at every hill. Solar's own telling, from the shrine steps at New Year, almost word for word; her mother had written it down that same night, she said, before she could lose it.", sfx: 'book-open' },
        { s: 'solji-runners', f: 'neutral', t: "It's yours. It's very good. You do the voice so well Soyeon cried." },
        { s: 'solji-runners', f: 'sad', t: "But it's yours. I read it back and it's my handwriting saying your words. I want mine. I don't know where mine went. Isn't that a terrible thing to want, when you've got a perfectly good one in front of you." }
      ], else: [ { ifFlag: 'eqx-ny-skipped-tiger', then: [
        { n: "She opened it. Her third was the first nine pages, her round quick leaning hand, the hand of a thousand birthday cards; and it was Solar's telling from the shrine steps, almost word for word, the mother, the hills, the basket. Then, on page six, in the middle of a sentence, it stopped. Pages six, seven, eight: blank. Ruled lines and nothing on them.", sfx: 'book-open' },
        { s: 'solji-runners', f: 'neutral', t: "That's where he comes in. Isn't it. At the first hill. You left him out at New Year and I wrote down exactly what you said, and then I got to the first hill and there's a hole." },
        { s: 'solji-runners', f: 'neutral', t: "We argued about it. All three of us. Soyeon said we should ask you. Miseon said we shouldn't ask you anything ever again, and then she didn't speak for an hour, which for Miseon is a whole speech." },
        { s: 'solji-runners', f: 'sad', t: "And I said I'd ask. Because I'm the one who asks. I don't know any other way to be, sweetheart. I've tried. I said no to rice for a month." }
      ], else: [
        { n: "She opened it. The first nine pages were for her, ruled and blank. On the first one, in her round quick leaning hand, she'd written one line and crossed it out four times. *Once upon a time there was a mother who.* That was all.", sfx: 'book-open' },
        { s: 'solji-runners', f: 'sad', t: "That's as far as I get. Every night. A mother who. Who what? Soyeon sits there with a pen in her mouth. Miseon sits there with her hands folded. We're three women who told the same story every night for years and we can't get to the end of the first line." }, // Dec 13 2026 (Kat's answers) (she told it every night for a year; the three together, for years)
        { s: 'solji-runners', f: 'neutral', t: "You know it. {|}You were in bed for it. You were the one listening." }
      ] } ] },
      { n: "She held the notebook out a little further. Her hands were in gloves, Solar noticed; then saw they weren't. They were bare. They only looked gloved, because they'd gone white with cold to the knuckle, holding it." },
      { s: 'solji-runners', f: 'serious', t: "So I'm asking. Tell me how I told it. Not how you'd tell it. How I did." },
      { n: "Solar didn't have to look for it. It was the easiest thing she'd been asked all year. It was under everything." },
      { n: "The apartment, the nursery with the moon on the ceiling that her father had paid a man to paint and never seen finished. The city outside the window, which was never dark, which was the point. Her mother on the edge of the bed in whatever she'd worn to the dinner, a gown, earrings, her shoes kicked off on the rug, smelling of the evening; and the book on her knee, the one with the picture on the front, which she never once opened. She didn't need it. She did it with the lights of the city." },
      { n: "*Once upon a time, there was a mother who lived on the other side of the hills. And every day she went across the hills to work, and every night she walked home with a basket of rice cakes on her head. And the hills were—*" },
      { n: "*Lexington*, little Solar would say, from under the blanket." },
      { n: "*Lexington. And Park. And Madison. And Fifth. And at every one of them there was somebody waiting.*" },
      { n: "Her mother had walked the tiger across Manhattan. Every night. One rice cake at every avenue, east to west, toward a little girl in a room with a moon on the ceiling, and the little girl counting the avenues off on her fingers under the blanket so she'd know how close her mother was." },
      { choose: [
        { t: "Lexington. Park. Madison. You walked her home across the avenues, Mom.", notes: 3, flag: 'eqx-solji-avenues', then: [
          { n: "Her mother's face did nothing for a moment. Then, very slowly, from somewhere behind it, something came up, the way a photograph comes up in a tray." },
          { s: 'solji-runners', f: 'surprised', t: "...The avenues." },
          { s: 'solji-runners', f: 'surprised', t: "I did that. Didn't I. I did that so you'd know how far. You used to hold up your fingers. You'd get to Fifth and you'd be asleep and I'd still have the whole park to cross." },
          { n: "She didn't say *I remember*. She didn't remember. Solar watched her not remember, and believe it anyway, and take it, the way she'd always taken whatever she was handed, carefully, like something to mind at a party." },
          { s: 'solji-runners', f: 'happy', t: "That's mine. That one's mine. Write it. No, I'll write it. Spell Madison for me; my hand's gone stupid." }
        ] },
        { t: "(Tell it to her the way she did. All of it. With the tiger at every avenue.)", notes: 3, flag: 'eqx-solji-tale-tiger', then: [
          { n: "So she told it. On the rim of a fountain in a shopping mall in January, with her father watching from a café and four people on a bench pretending not to. She told it in English with the names left in, in her mother's voice, which was the only voice she'd ever heard it in. The basket. The hills that were avenues. And at Lexington, the tiger." },
          { n: "*Give me a rice cake, and I won't eat you.*" },
          { n: "Her mother had always done it softly. Not frightening. Hungry. A polite, tired, very hungry voice, like somebody at the end of a long day asking if there was anything left in the kitchen. Solar did it exactly like that, and her mother flinched, once, all over, the way she flinched when anybody came at her from behind." },
          { s: 'solji-runners', f: 'sad', t: "...That's the voice. Oh. I did it nicely. I did it so nicely. Like it was asking." },
          { s: 'solji-runners', f: 'neutral', t: "It was asking. That's what it does. I made it sound reasonable. I'm going to write that down too. Somebody should know I made it sound reasonable." }
        ] },
        { t: "(Tell it to her plain. The mother and the hills and the basket. Leave the city out.)", notes: 2, flag: 'eqx-solji-tale-plain', then: [
          { n: "She told it plain. The way it was in the book with the picture on the front. A mother, some hills, a basket of rice cakes. No avenues. No moon on the ceiling." },
          { n: "Her mother wrote it down in her round leaning hand, every word, carefully, the way she'd copy out a recipe from a friend; and at the end she looked at it for a long time.", sfx: 'scratch' },
          { s: 'solji-runners', f: 'neutral', t: "That's a very good story. {|}It's somebody's. I'm going to keep it." },
          { s: 'solji-runners', f: 'neutral', t: "...There was something about streets. Wasn't there. I can feel there was something about streets. Don't tell me. I want to find it myself one night. That's a thing I want." }
        ] }
      ] },
      // CG: eqx-tale-book-solji — Solji Lee, a woman in her forties in a bright yellow coat, sitting at the very edge of a lit mall fountain in winter writing in a blue school notebook on her knee with a bare, cold hand, her daughter Solar beside her leaning in to read; behind them, out of focus at a café counter, Jaesang Lee in a gray coat holding a coffee he isn't drinking.
      { cg: 'eqx-tale-book-solji' },
      { n: "She wrote. On her knee, on the rim of the fountain, in the cold, with the pen going stiff in her bare hand. Solar watched the words go down the page in her mother's birthday-card hand: and the hills were." },
      { s: 'solji-runners', f: 'neutral', t: "Do you know, at the ward. On the twenty-first. We sat on that bench under the window again, the three of us, the bench from November. And they brought them past us. The ones from the rows." },
      { s: 'solji-runners', f: 'sad', t: "They were smiling. Some of them. In their sleep, on the trolleys, with those red threads coming out of their hands. Soyeon said it in the night: *they were all so happy*. She said it like a confession." },
      { s: 'solji-runners', f: 'serious', t: "I know that smile. I wore it at her table. Every afternoon. I've seen photographs. Jaehyun took one at that table in September and he won't show it to me and I found it anyway. I'm smiling exactly like that." },
      { s: 'solji-runners', f: 'neutral', t: "That's why we're writing it down. Miseon said it, the first night. She said, *it took the story out of us and kept it, and told it to itself in our voices. So we'll put it back. On paper. Where it can't eat.*" },
      { n: "She closed the notebook. She held it on her lap with both hands flat on the cover, over the three names.", sfx: 'book-close' },
      { s: 'solji-runners', f: 'neutral', t: "Miseon has the middle. She won't let anybody read hers. Soyeon's got the end and she keeps doing the tiger and frightening herself and having to stop and make tea." },
      { s: 'solji-runners', f: 'neutral', t: "There's a fourth fortune on that branch, you know. At the shrine. Since New Year. Soyeon goes up and checks it every Wednesday and comes back and says *still there* and nobody says anything else. We're not going to read it. We've agreed. It's in the minutes." },
      { s: 'solji-runners', f: 'happy', t: "Come up tonight. To the table. At one. Bring me water and sit at the end and correct my spelling. Your father isn't allowed. He's tried; he edits." },
      { ifFlag: 'eqx-solji-light-held', then: [
        { s: 'solji-runners', f: 'neutral', t: "And Jaehyun says you stand in the dining room door at midnight. With your phone up. Every night. He's seen you from the stairs." },
        { s: 'solji-runners', f: 'neutral', t: "I'm not asking why. I've decided I don't need to know why. I just wanted you to know that somebody saw." }
      ] },
      { cg: null },
      { n: "When her father came back from the café with the coffee he hadn't drunk, her mother stood up, and gave him the notebook to carry, which she had never once let anyone do in a week; and he took it in both hands, the way he'd taken the cabbage box from Taejoon once, and didn't open it, and walked an inch from her back all the way to the escalator." }, // Dec 13 2026 (Kat's answers) (month pin)
      { place: 'Iwatodai Dorm · Dining Room', time: 'Late Night', bg: 'iwatodaidorm-diningroom-night', music: 'night', soft: true },
      { n: "At one in the morning the dining room lamp was pulled low over the end of the table, and every other light in the room was on as well, and the three of them were there. Mrs. Kim upright with the cushion behind her neck. Miseon with her hands folded over her own pages so nobody could see. Her mother with the notebook open at *and the hills were*." },
      { n: "Solar brought the water. Three glasses. She sat at the end. Nobody told her to; Mrs. Kim pushed the fourth chair out with her foot without looking up.", sfx: 'glass' },
      { n: "She spelled Madison. She spelled Lexington, twice, because her mother wanted to see if it came out the same. It did." }
    ] },

    { after: '2/10', title: '9: the original', place: 'Paulownia Mall · Fountain', time: 'Evening', music: 'tender', scene: [
      // Both. The scene where they stop asking. Jaesang leaves the plan (the notebook itself) with her; the 3/1 dinner
      // (story-act5 eqx-packing) is where he gives her a graph-paper copy. Solji's New Year fortune said *wait*.
      { bg: 'paulownia-mall-night' },
      { n: "February had come in hard and stayed. Outside the canal doors the water was a gray skin with leaves frozen into it, and the New Year pines were gone from the doorways, and in their place the shops had put up paper demons' masks for Setsubun, red and blue and grinning, and then taken them down again, and now it was hearts. Pink paper hearts on strings, the whole length of the concourse, turning slowly in the warm air from the vents." },
      { n: "There were beans still in the cracks of the dorm's lounge floor. Solar had found one in her sock that morning. Her mother had thrown underhand on the third and missed every single time, laughing so hard she had to sit down on the stairs, and then Taejoon had stood in the middle of the room in a paper-plate mask and taken everything the house had in it, and afterwards, eating her soybeans one at a time to her age, her mother had said quietly to nobody, *I couldn't hit him. I'd have had to aim.*" },
      { n: "They were both on the rim tonight. Side by side. The yellow coat and the gray. Her mother at the very front edge, her father beside her with his hand on the stone an inch from her hip; and between them on the stone, where in October he'd laid the phone and in December the lantern, the notebook." },
      { n: "The old one. Not the gray one from the stationer's in November, which she'd never seen him without either. The first one. The graph paper from August, soft as a cloth now, the corners gone round, the cover held on at the spine with a strip of the dorm's packing tape that Ken had found him." },
      { s: 'jaesang-runners', f: 'neutral', t: "Sit down. I'm going to read you something. It's short. It's shorter than it was." },
      { n: "He opened it. He didn't need to look; he read it the way he'd read a contract he'd drafted himself, from memory, his eyes on her." },
      { s: 'jaesang-runners', f: 'neutral', t: "*One. Find your mother.* Crossed out. Not done by me. I've told you that." }, // Dec 13 2026 (review) (rank 5: he crossed it out himself; someone else found her)
      { s: 'jaesang-runners', f: 'neutral', t: "*Two. Take her home. Before it sets.* March, in brackets. The doctor said a year. I've asked him again since. He still says a year. I've stopped asking him; he's started to look at me the way people look at your mother." },
      { ifFlag: 'eqx-jaesang-his-call', then: [
        { s: 'jaesang-runners', f: 'neutral', t: "*Three. Decide.* Underlined. You made me write that. It's been sitting there since November looking at me like a junior who knows something." }
      ] },
      { ifFlag: 'eqx-solji-back-later', then: [
        { s: 'solji-runners', f: 'neutral', t: "And four. Mine. *Ask her again.* He wrote it in. In capitals. I watched him." }
      ] },
      { s: 'jaesang-runners', f: 'neutral', t: "And then three items I didn't number, at the bottom of the page, from August, from the first night, when I still thought it was a schedule. Item three was {^MARCH^}. In capitals. Twice. I went over it twice because I wanted to be sure I'd see it." },
      { n: "He closed it. He held it for a moment in both hands on his knee, the way her mother had held the tale book on hers." },
      { s: 'jaesang-runners', f: 'neutral', t: "I've said it every night. In the hall. Since August. *You're coming home.* Not a question. You've never answered it, not once, and I've said it again the next night, because that's what you do with an offer that's been ignored; you restate it." },
      { s: 'jaesang-runners', f: 'neutral', t: "I'm not going to say it tonight." },
      { n: "And then he held the notebook out to her." },
      { n: "Not to look at. To take. Flat on his palm, the way he'd held out the phone in October for her to press the twelfth message, the way you'd pass the pen across a table at a closing to the person who signs last." },
      { s: 'jaesang-runners', f: 'neutral', t: "It's yours. It's always been about you; it might as well be in your pocket. Do what you like with it." },
      { n: "She took it. It weighed nothing. It was warm from his breast pocket, where it had lived since August, and it smelled of him, of the expensive soap he'd run out of in September and the cheap dorm soap since. She held it a moment." },
      { choose: [
        { t: "(Put it down on the stone between you.)", notes: 3, then: [
          { n: "She put it down. On the rim, between them, exactly where he'd laid it, in the wet ring the phone had left in October and the lantern in December. She took her hand off it.", sfx: 'set-down' },
          { n: "He looked at it lying there." }
        ] },
        { t: "(Hold it out to him again.)", notes: 2, then: [
          { n: "She held it out. Back to him, on her palm, the way he'd held it." },
          { n: "He looked at it on her hand. He didn't take it. He looked at it until she understood he wasn't going to, and put it down, on the stone, between them, because her arm was getting tired and there was nowhere else for it to go." }
        ] },
        { t: "(Open it first. Read the last page.)", notes: 3, then: [
          { n: "She opened it at the back. The last page with anything on it was from October. The fountain, the date, and under it, in his small square capitals, a column of times: *7:15. 7:15. 7:15. 7:15.* One a night. Every night he'd called a phone that didn't work, he'd written it down. The column went to the bottom of the page and stopped on the twenty-second of November." },
          { n: "She closed it. She put it down on the stone between them.", sfx: 'book-close' }
        ] }
      ] },
      { n: "He didn't pick it up. His hand stayed on his knee. She watched it want to; watched the fingers move, once, the way her mother's had moved toward the shoe shop window in December and then not. It stayed on his knee." },
      { s: 'jaesang-runners', f: 'neutral', t: "...Good. That's the hardest thing I've done since the hole. Harder than the rope. I was pulling on the rope; this I have to just sit here." },
      { s: 'jaesang-runners', f: 'neutral', t: "I'll keep a copy. Don't look at me like that. I keep copies. I've never in my life let an original out of the building without a copy, and I'm too old to start." },
      { ifFlag: 'eqx-asked-parents-runners', then: [
        { s: 'jaesang-runners', f: 'neutral', t: "You asked us to stay. Twice. I never answered. I'm not going to answer it now, either. I'm going to leave that one where it is too. On the stone. Next to the other." }
      ] },
      { n: "Her mother had been very still through all of it, at the edge of the stone with nothing behind her. Now she put her bare hand on the notebook, on top of it, flat, the way Solar had put hers on her mother's back in December. She didn't pick it up either." },
      { s: 'solji-runners', f: 'neutral', t: "My fortune said wait. At New Year. Did you see? I didn't read it out. I'm not Soyeon. I just said *it says wait*, and folded it, and tied it on." },
      { s: 'solji-runners', f: 'neutral', t: "It didn't say what for. They never do, here. Your father says the ones at home are just as vague and cost more." },
      { s: 'solji-runners', f: 'serious', t: "I've been thinking about it. On the walk. I go round three times now, the right way, and I think about one thing a lap, and for a month the thing has been that word." },
      { s: 'solji-runners', f: 'neutral', t: "I asked you to come home. The first night. On this rim. I was so proud of it. And I asked you to put your hand on my back, and I asked you to tell me how I told the story. I've asked you for more this year than in the eighteen before it put together. I liked it. I'm not going to pretend I didn't. It was like finding out I had a voice." }, // Dec 13 2026 (Kat's answers) (rank 1 can be played in September or later)
      { s: 'solji-runners', f: 'neutral', t: "So I'm going to do the other thing now. The thing it says. I'm very bad at it. I've had twenty-six years of practice with a man who was always about to come home, and I was never once any good at it; I'd ring the office. Ask your father." },
      { s: 'jaesang-runners', f: 'neutral', t: "She'd ring the office." },
      { s: 'solji-runners', f: 'happy', t: "I'd ring the office. So. I'm not going to ring the office. I'm going to wait. Wherever I am. Whatever you do. I'm going to be somewhere with the light on, waiting, and I'm not going to ask you once." },
      { ifFlag: 'eqx-solji-back-later', then: [
        { s: 'solji-runners', f: 'neutral', t: "And I'm crossing out item four. I'm not going to ask you again about my back. If you ever want to put your hand there, you'll know where it is. I'll be facing you." }
      ] },
      { choose: [
        { t: "Don't wait up, Mom.", notes: 2, then: [
          { s: 'solji-runners', f: 'happy', t: "Oh, I'll wait up. That's the one bit I'm good at. I'll be asleep on the sofa with my shoes on and my face done. You'll have to step over me." }
        ] },
        { t: "I'll know where to find you. The light's always on.", notes: 3, then: [
          { n: "Her mother looked at her for a long time. Then she nodded, once, and her eyes went bright, and she looked away at the hearts turning on their strings so that nobody, least of all her husband, would see." },
          { s: 'solji-runners', f: 'neutral', t: "...It is. It's from the hardware store." }
        ] },
        { t: "(Don't say anything. Take her hand, on top of the notebook.)", notes: 3, then: [
          { n: "She put her hand on her mother's, on the notebook, on the stone. Then, after a moment, a larger hand came down on top of both, cold from the stone and dry, and stayed there; and the three of them sat like that on the rim of the fountain under the pink paper hearts with their hands in a stack, like children at the start of a game, and nobody said what game." }
        ] }
      ] },
      { n: "When they stood up to go, her father stood up first, and buttoned his coat, and looked down at the notebook on the stone, and then at Solar, and then went round to her mother's front so she could see him come.", sfx: 'cloth' },
      // CG: eqx-the-plan — a worn graph-paper notebook with its spine taped lying alone on the wet stone rim of a mall fountain under strings of pink paper hearts; beyond it, walking away toward an escalator, Jaesang Lee in a gray coat with his hand an inch from the back of Solji Lee in a yellow coat, neither looking back.
      { cg: 'eqx-the-plan' },
      { n: "He left it there. On the rim. He walked away from it with his hand an inch from his wife's back, and didn't look round once, all the way to the escalator." },
      { n: "Solar picked it up. Of course she did. She'd always been going to. She put it in her own coat, the inside pocket, where it sat square over her heart and made the coat hang wrong; and at the top of the escalator she looked back down at the fountain, and the wet ring on the stone where it had been, already drying." },
      { flag: 'eqx-jaesang-plan-left' }
    ] },

    { after: '2/20', title: '10: what you hold', place: 'Paulownia Mall · Fountain', time: 'Evening', music: 'tender', scene: [
      // MAX. Both. After the Rotten Rope (2/18): dead.junpei; Akihiko let go (eqx-her-call / eqx-aki-let-go). Reads `red`.
      { bg: 'paulownia-mall-night' },
      { ifFlag: 'dead.junpei', then: [
        { n: "The hearts had come down. Somebody at the mall had decided, the morning after the fourteenth, that it was over, and the concourse was bare again, the lamps on their own; and nobody at the dorm had noticed it was over, because on the eighteenth something else had been, and it had taken all the noticing anyone had." },
        { n: "Junpei's cap was still on the back of his chair. Nobody had moved it. Her mother had stopped at the dining room door every morning since the nineteenth and looked at it, and gone in, and sat down, and not eaten." },
        { n: "They were on the rim. Her mother was crying, without any fuss, the way she'd cried in the ward in November: not with her face, which stayed still and done, but with her eyes, steadily, onto her gloves in her lap. She'd taken her gloves off to cry. She couldn't stand gloves now." },
        { s: 'solji-runners', f: 'sad', t: "He told me jokes. In the ward. Every afternoon. He sat on the end of the bed where I could see him and told me jokes like somebody had paid him by the hour, and they were terrible, every one of them, and I laughed at all of them because it was the only thing I could do for anybody." },
        { s: 'solji-runners', f: 'sad', t: "I thought he did it because he was frightened of me. Of the back. Of all of it. He wasn't frightened of anything. He just didn't want me to have to talk." },
        { n: "Her father had his hand on the stone an inch from her hip. He moved it. For the first time in three months he moved it the inch, and put it on her hand, in her lap, over the gloves, and she let him." },
        { s: 'jaesang-runners', f: 'sad', t: "He made a bet. Ken told me. Everybody makes it to March. He bet the whole house on it." },
        { s: 'jaesang-runners', f: 'neutral', t: "I've made a living for thirty years betting against people like that. People who bet everything on everybody. I'd never once have backed him." },
        { s: 'jaesang-runners', f: 'sad', t: "...He went back down for the senpai. The tall boy told me. He sat on the third-floor stairs and told me with his hands open on his knees, because they won't close. He went back down." }
      ], else: [
        { n: "The hearts had come down. Somebody at the mall had decided, the morning after the fourteenth, that it was over, and the concourse was bare again, the lamps on their own, and the fountain going in its lit hush in the middle of a Sunday evening with nobody much about." },
        { n: "Everybody had come back up. That was the thing nobody at the dorm could stop saying, in the halls, at the table, at the sink, not as a sentence but as a sound: *everybody*. The whole house on one rope, and the rope rotten, and everybody had come back up. Junpei had told the story of it eleven times by Sunday, each time with himself doing more, and Yukari had let him." }, // Dec 13 2026 (Kat's answers) (head count loosened)
        { ifFlag: 'eqx-her-call', then: [
          { n: "Her mother had heard it too. She'd heard it from Junpei, the version where he shouted *IT'S HER CALL, SENPAI* loud enough to be heard in three worlds, and Akihiko let go of the strand, and they both made it. She'd made him tell it twice. The second time she'd held his hand." }
        ] },
        { n: "They were on the rim, side by side. Her mother at the edge. Her father beside her, an inch away. Her father looked older than he had in August by about ten years and younger than he had in November by about five." }
      ] },
      { s: 'jaesang-runners', f: 'neutral', t: "Elizabeth came to the third floor. Last night. She knocked. Front, which I appreciated. She stood in the door in that black coat and told us how the doors work. Very clearly. She'd clearly told several people already." },
      { s: 'jaesang-runners', f: 'neutral', t: "Nothing crosses that you aren't holding. That's the term. Whatever you've got in your hands when you go through comes with you. Whatever you don't, doesn't. She said she'd advise holding very little. She said it to me, specifically, looking at my pockets." },
      { s: 'solji-runners', f: 'neutral', t: "He's been emptying them all morning. He's got it down to a pen." },
      { s: 'jaesang-runners', f: 'neutral', t: "I've got it down to a pen and a phone that doesn't work. I'm keeping the phone. There are eleven things on it I'm not leaving in a drawer in Japan." },
      { ifFlag: 'eqx-solji-vm-kept', then: [
        { n: "He took it out. The dead phone. He opened the list. Eleven rows, and at the top, still bold, still unopened, still four months old: *Solji. Sun 10/31. 10:00 AM. 0:41.*" },
        { s: 'jaesang-runners', f: 'neutral', t: "Twelve. I've carried it since Halloween. I said I was leaving it pending on purpose. I've decided pending isn't a thing you can take through a door." },
        { n: "He held it out to her. To Solar. Not to her mother, who was sitting right there; to her." },
        { s: 'jaesang-runners', f: 'neutral', t: "You do it. You did it in October with the other one, in my head, a hundred times. I've watched you do it." },
        { n: "She pressed it. The bold line, and the word that came up under it, and the phone asking her politely if she was sure. Her mother leaned over and looked at the little screen, at her own name going, and said nothing, and put her bare hand on Solar's wrist while she did it." },
        { s: 'jaesang-runners', f: 'neutral', t: "...Eleven. Good. That's the right number." }
      ] },
      { s: 'solji-runners', f: 'neutral', t: "I asked her what I'll be like. Afterwards. At home. She didn't make it nicer, which I liked; she's like you, she doesn't put sugar on things. She said the door gives you back the way you came." },
      { s: 'solji-runners', f: 'neutral', t: "No seams. Not one. My back the way it was before the bridge. She said I'll wake up in my own bed and it'll all be a bad dream I can't place, the field, the coffins, the table. She said it'll fade by lunchtime." },
      { s: 'solji-runners', f: 'sad', t: "I'm going to {!forget!} it. That's the thing. I'm going to forget you came down a hole in the ground and got me. I'm going to wake up and make coffee and look out the window at the snow and not know my daughter carried me." },
      { s: 'solji-runners', f: 'serious', t: "I told her I'd like to keep it. The seams. If that's the price of keeping the rest. She said it isn't a price. She said that's just what doors do." },
      { s: 'jaesang-runners', f: 'neutral', t: "I'm going to hold her hand. That's what I'm taking. I've decided. She let go of it on a bridge in September and said yes to a voice. I'm going to be holding it when we go through, and I'm not letting go if the whole door says please." },
      { s: 'solji-runners', f: 'happy', t: "He's been practicing. On the stairs. He holds my hand on every step and Hanni counts them." }, // Dec 13 2026 (review) (Junpei can be gone by 2/20)
      { ifFlag: 'dead.junpei', then: [
        { n: "She heard herself say it and stopped. Her face went still. She looked down at her husband's hand on hers, and turned her own over under it, and held on." },
        { s: 'solji-runners', f: 'sad', t: "...Ken counts them now. He counts them the same. He does it in exactly the same voice. I think he's doing it on purpose. I haven't told him I know." }
      ] },
      { ifChoice: { red: 'R' }, then: [
        { s: 'jaesang-runners', f: 'neutral', t: "And on the other side, there'll be snow on your sill. In Syracuse. Or on Seventy-Second, wherever you wake up. Your mother will be in the kitchen not remembering. I'll be on the phone. I'm going to put the phone down." },
        { s: 'jaesang-runners', f: 'neutral', t: "I won't remember why. I'll just do it. I'll put it down and come and look at the snow with her, and I won't know why I wanted to, and I'll do it anyway. That's what I'm carrying. A reason I won't remember." }
      ], else: [ { ifChoice: { red: ['S', 'H'] }, then: [
        { s: 'jaesang-runners', f: 'neutral', t: "And you'll be in another house. With another kitchen. And on Seventy-Second Street there'll be a daughter in the book, the one who was always there, who never came here, and I'll be on the phone, and I won't know what I've lost." },
        { s: 'jaesang-runners', f: 'sad', t: "I've been thinking about it at nine o'clock. I've decided I'll know something. Not what. Just that there was a fountain once, and I sat on it, and I wasn't on the phone. That's what I'm carrying. A fountain." }
      ], else: [ { ifChoice: { red: 'stay' }, then: [
        { s: 'jaesang-runners', f: 'sad', t: "And you'll be here. Because you want to be. I've said I won't argue with that sentence and I'm a man of my word, it's the only thing anyone's ever said about me that I liked." },
        { s: 'jaesang-runners', f: 'neutral', t: "So I'm carrying her hand and a pen. And somewhere in the pen, I'm going to pretend, the word *want*. Yours. I'll write something with it, at home, and I won't know why the ink's so heavy." }
      ], else: [
        { s: 'jaesang-runners', f: 'neutral', t: "And you said all of them. In the field. Miss Kirijo explained it to me with a diagram. Three doors. She drew three boxes and an arrow going into all of them at once and then looked at it for a long time and put the pen down." },
        { s: 'jaesang-runners', f: 'neutral', t: "I don't understand it. I've decided I don't have to. I've backed a lot of things I didn't understand because the person pitching them looked at me exactly the way you're looking at me now." }
      ] } ] } ] },
      { n: "Her mother turned on the stone, slowly, and looked at the fountain. The three tiers, the gold light coming up through the water from underneath, the coins on the bottom: a hundred yen of her father's from November, a hundred years of other people's." }, // Dec 13 2026 (review) (the witch's coin was one rank-4 choice)
      { s: 'solji-runners', f: 'neutral', t: "Three times round. Then home. Come with us. Not asking. Telling you where we'll be." },
      { s: 'solji-runners', f: 'neutral', t: "Which way? I've been going the right way since January. I'm not sure I like it. You pick." },
      { choose: [
        { t: "The old way. Shoe shop first.", notes: 2, flag: 'eqx-solji-way-old', then: [
          { n: "So they went the old way. Shoe shop, stationer, flowers. Her mother stopped at the shoe shop and looked in the window for exactly as long as she always had, at shoes she'd never buy; and her father didn't get out his phone; and Solar, on her mother's other side, from the front, looked in the window too, and for once didn't think about anything else." } // Dec 13 2026 (review) (her order is shoe shop, stationer, flowers, :466)
        ] },
        { t: "The other way. The way you found in December.", notes: 2, flag: 'eqx-solji-way-new', then: [
          { n: "So they went the other way. Flowers, stationer, shoe shop. Past the window, and this time her mother turned her head and looked, on purpose, and laughed at herself for it, and walked on; and her father said *it's a fountain, it hasn't got another way round*, and she said *it has now*.", sfx: 'steps-concrete' }
        ] },
        { t: "(Let Dad pick.)", notes: 3, flag: 'eqx-solji-way-his', then: [
          { n: "They both looked at him. He looked at the fountain for a long moment, the way he'd look at a board." },
          { s: 'jaesang-runners', f: 'neutral', t: "...I don't know which way you went. I was never once here for it. I was on the phone." },
          { s: 'jaesang-runners', f: 'neutral', t: "Show me." },
          { n: "So her mother showed him. She took his hand, the one he'd decided to carry, and walked him round the way she'd always gone, slowly, stopping where she liked, telling him what was in every window; and Solar walked behind them, an inch away, and didn't say a word the whole three laps." }
        ] }
      ] },
      // CG: eqx-what-you-hold — Jaesang Lee in a gray coat and Solji Lee in a bright yellow coat walking hand in hand round a gold-lit mall fountain at night, his hand finally holding hers, their daughter Solar a step behind them, the paper decorations gone and the concourse empty.
      { cg: 'eqx-what-you-hold' },
      dating('haechan', [
        { n: "On the third lap, at the stationer's, her mother said without turning round, *bring the boy with the Greek letters to the door. When it's time. I want to see his face when your father shakes his hand*, and her father said *I've already shaken his hand*, and her mother said *properly*." }
      ], [
        dating('minji', [
          { n: "On the third lap, at the stationer's, her mother said without turning round, *bring Minji to the door when it's time. And tell her to take the picture. Just once. I'd like there to be one that she took*." }
        ], [
          dating('akihiko', [
            { n: "On the third lap, at the stationer's, her father said without turning round, *the tall boy came to the third floor last night after Elizabeth. He stood in the door. He didn't say anything for a full minute. Then he bowed. I bowed back. I think we've settled something; I'm not sure what*." }
          ])
        ])
      ]),
      { n: "At the end of the third lap her mother stopped by the rim, at the place where the notebook had been, and the lantern, and the phone, and looked down at the stone, at the faint pale ring where the water had dried. Then she looked at Solar." },
      { s: 'solji-runners', f: 'happy', t: "There. That's three. Love you. Eat something." },
      { n: "Her father didn't say *you're coming home*. He hadn't since the night he left the notebook on the stone. He said, instead, standing at the foot of the escalator with his wife's hand in his and his pockets empty but for a pen, *twos*, and then, catching himself, *sixes*, and then, very quietly, as if it were a figure he'd only just arrived at and wanted to say out loud once to be sure of it, *I'm proud of you*." },
      { n: "He'd never once said it. Not at the Foundation dinner. Not on any stage. She'd waited eighteen years at the bottom of a lot of staircases for it and here it was at the bottom of an escalator in a shopping mall in Japan, in February, in front of a fountain, with nobody to hear it but her mother." },
      { n: "It was enough. It was, she thought, going up behind them with the notebook still square in her inside pocket over her heart, exactly enough." }
    ] }
  ],
  afterMax: [
    { place: 'Paulownia Mall · Fountain', time: 'Evening', music: 'tender', scene: [
      { bg: 'paulownia-mall-night' },
      { n: "Her father had found a Japanese newspaper on the bench and was reading the stock page aloud to her mother, who was on the rim at the very edge, eyes shut, smiling. He couldn't read a word of it. He was making the numbers up." },
      { s: 'jaesang-runners', f: 'neutral', t: "Kirijo, up four. Sony, up two. The persimmon index, down eleven, a very bad year for persimmons, analysts blame the landlady." },
      { s: 'solji-runners', f: 'happy', t: "Jaesang. That's terrible." },
      { s: 'jaesang-runners', f: 'neutral', t: "Hardware stores, up forty. Lanterns, specifically. A single buyer. Very determined." },
      { n: "Solar sat down on her mother's other side, from the front, and he read the whole page, every invented figure, to the end, the way he'd once read her the weather on the phone from Hong Kong; and her mother laughed at every one." }
    ] },
    { place: 'Paulownia Mall · Fountain', time: 'Evening', music: 'tender', scene: [
      { bg: 'paulownia-mall-night' },
      { n: "Her mother was on the rim with the blue notebook, *THE STORY*, open on her knee, reading her pages back to herself with her lips moving, the way she'd read a toast before a dinner." },
      { s: 'solji-runners', f: 'neutral', t: "Soyeon finished the end last night. She did the voice at the table at two in the morning and Miseon told her to stop, twice, and then asked her to do it again. I've never been so happy in a kitchen." },
      { s: 'solji-runners', f: 'neutral', t: "I'm not taking my pages home. You can't hold a notebook and your husband's hand and the rail. Mine are staying here, with you. For whoever needs the beginning." },
      { n: "She closed it and put it in Solar's lap, the way her father had once put a plan on the stone, and didn't ask for it back." },
      { s: 'solji-runners', f: 'happy', t: "Lexington. Park. Madison. You'll know where to start." }
    ] }
  ]
});
}
