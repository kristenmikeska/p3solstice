/* Persona 3: Equinox · Remembered (Nov 27 2026 sweep: "make Solar's choices feel remembered"). Format: assets/femc/game/scene.js;
   events: core.js dueEvent. Ids `eqx-rm-*`. Loads anywhere after birthday.js (every event is dated and gated by a flag).
   The other read-backs of this pass are small ifFlag lines inside existing scenes (haechan-school.js, story-act1..5.js,
   story-between-3.js, birthday.js); this file only holds the one moment no existing scene had room for.
   Events:
     eqx-rm-wraps   6/25 early   Iwatodai Dorm · Lounge   Akihiko keeps the birthday promise ("Ten turns round the wrist, then
                                                         the thumb. I'll show you tomorrow at six."), birthday.js eqx-bday-party
   Gate: flag eqx-bday-gift-akihiko (set only when he gives the wraps and promises six; when the late scene is his, he gives a
   card instead and this never plays). Reads: eqx-flour-shown | eqx-flour-wiped (story-act1.js 4/29, small lines only).
   Sets nothing. No tallies, no asks, no ranks, no routes. Nobody asks anybody to stay.
   Who's here: Akihiko, Solar, Koromaru (at the door); Shinjiro at the stove (home since 5/29; no dead.* flag is possible by 6/25).
   Weather: 6/24 is rain in calendar.js (the eleventh day); this keeps it raining, so the lesson is indoors.
   Art: dorm-lounge-dawn-rain (art batch 203, Nov 28; was stand-in iwatodaidorm-livingroom), on both lounge lines. */
(window.FEMC_GAME_EVENTS ||= []).push(

  // ── 6/25 · six o'clock ─────────────────────────────────────────────────────────────────────────────────────────────
  { id: 'eqx-rm-wraps', date: '6/25', slot: 'early', flag: 'eqx-bday-gift-akihiko', consumes: true, title: 'ten turns, then the thumb', place: 'Iwatodai Dorm · Lounge', time: 'Early Morning',
    cast: { solar: 'Solar', akihiko: 'Akihiko', shinjiro: 'Shinjiro' },
    scene: [
    { bg: 'dorm-lounge-dawn-rain', music: 'rain' },
    // BG: dorm-lounge-dawn-rain — the dorm lounge at six in the morning in the rainy season, gray light through rain-streaked windows, the couches pushed back to make floor space, a roll of red hand wraps on the coffee table beside a stopwatch.
    { n: "It was still raining at six. Of course it was; it had rained for eleven days and it saw no reason to stop for a birthday, or the morning after one. Solar came down the stairs in a t-shirt and the shorts she slept in, with the red wraps in her hand and her hair in the kind of knot that only happens before you're fully awake, and the lounge was gray and quiet and smelled of last night, of cake and candle smoke and the wet coats on the hooks.", sfx: 'steps-wood' },
    { n: "Akihiko was already there. Obviously. He'd pushed the couches back against the wall to make a square of floor, quietly, because she hadn't heard a thing through the ceiling, and he was standing in the middle of it in his running clothes with his own wraps on and the stopwatch on the coffee table, looking at the rain on the window the way he'd looked at it last night with the paper bag on her knee." },
    { s: 'akihiko', f: 'neutral', t: "{.You came..}" },
    { s: 'solar', f: 'neutral', t: "You said six." },
    { s: 'akihiko', f: 'happy', t: "People say six to me all the time. Junpei's said six to me about forty times. He's come twice." },
    { n: "From the kitchen, through the open door, the sound of a pan going onto a burner. Shinjiro, at the stove, at six in the morning, the way he was every morning, not looking round. He'd heard them. He'd decided not to have.", sfx: 'pot' },
    { n: "Akihiko held his hand out for the wraps. She gave him one. He didn't take her hand; he waited, with the roll in his fingers, until she held it out herself, palm down, fingers spread, the way you'd hold your hand out to have a ring put on, which was a thought she had and then immediately wished she hadn't." },
    { s: 'akihiko', f: 'neutral', t: "Loop over the thumb first. Then the wrist. Ten turns. Not tight. Tight's what everybody does wrong, they think tight means safe, and then their hand goes white in the second round." },
    { n: "He did it slowly, the first one. Round the wrist, once, twice, the red going on over the bones there, his thumb flat on the end to hold it while he counted under his breath, not to her, to himself, the way he counted the red hour on the roof every night, and his hands were very careful and very warm and smelled faintly of the tape he used on everything.", sfx: 'cloth' },
    { s: 'akihiko', f: 'neutral', t: "Then across the back. Between the fingers. Here, and here. That's for your knuckles. That's the part you've been skipping in the Well." },
    { s: 'solar', f: 'neutral', t: "I haven't been skipping it. I haven't been doing any of it." },
    { s: 'akihiko', f: 'serious', t: "I know. I've seen your knuckles. That's why we're here at six." },
    { ifFlag: 'eqx-flour-shown', then: [
      { n: "He pressed the end flat on the back of her wrist and kept his thumb there a second longer than it needed." },
      { s: 'akihiko', f: 'neutral', t: "You called me down. In April. For the handle. The flour." },
      { s: 'akihiko', f: 'neutral', t: "Nobody calls me down for things. They tell me after. Mitsuru tells me after, Shinji tells me never. You called me down the stairs {_before you'd even wiped your hand_}." },
      { n: "He let go of her wrist and picked up the second roll, and didn't look at her while he said the rest, which was the only way Akihiko ever said anything that mattered." },
      { s: 'akihiko', f: 'neutral', t: "So this is me calling you down. That's all. {.That's what six is..}" }
    ] },
    { ifFlag: 'eqx-flour-wiped', then: [
      { n: "He turned her hand over when he'd finished the first, palm up, and looked at it, and at the lines in it, as though he were checking it for something, and she felt her whole body go still under his fingers before she knew why." },
      { s: 'akihiko', f: 'neutral', t: "...Koromaru wouldn't come away from the front door at the end of April. A whole night. {!Sat there looking at the handle.!}" },
      { s: 'akihiko', f: 'neutral', t: "I'm not asking. I'm just saying, if there's ever something on a handle again. I'm up at six. Every day. You know where the stairs are." },
      { n: "She didn't say anything. He didn't seem to need her to. He picked up the second roll." }
    ] },
    { n: "She did the second one herself. He watched. She got it wrong twice, too tight and then too loose, and he didn't fix it, he only said *again*, the way he said it on the river, and she undid it and did it again, ten turns round the wrist, then the thumb, then across the back, and the third time he looked at it and nodded once, and that was the whole of the praise, and she felt it go through her anyway like something warm going down." },
    { place: 'Iwatodai Dorm · Lounge', time: 'Early Morning', bg: 'dorm-lounge-dawn-rain', soft: true },
    { n: "He held his palms up and had her hit them. Not hard. Just the shape of it, the fist closing with the wrap inside it, the knuckles meeting his hand flat. Jab. Jab. The sound of it went small and flat round the gray lounge, under the rain, and her wrist didn't bend, and her knuckles didn't sting, and the third time she hit his palm she understood what he'd been looking at all those nights in the Well, watching her, saying nothing.", sfx: 'punch' },
    { s: 'akihiko', f: 'happy', t: "There. Feel that? It doesn't hurt. It's supposed to not hurt. That's the trick. Nobody tells you it's supposed to not hurt." },
    { s: 'solar', f: 'neutral', t: "That's a lot of trick for a protein bar." },
    { s: 'akihiko', f: 'happy', t: "The protein bar was the important part. I said." },
    { n: "Shinjiro came to the kitchen door with a spatula in his hand, looked at the two of them in the middle of the floor, her fists up and Akihiko's palms up and both of them a little out of breath, and the couches against the wall where they didn't belong.", sfx: 'metal' },
    { s: 'shinjiro', f: 'neutral', t: "...Put the couches back before Mitsuru sees. Eggs in five. Eat sitting down." },
    { n: "He went back in. Akihiko grinned at the doorway like a boy who'd been caught and didn't mind, and picked up the stopwatch, and didn't start it." },
    { s: 'akihiko', f: 'neutral', t: "Same time tomorrow. If you want. You don't have to want." },
    { choose: [
      { t: "Six. I'll bring the wraps.", then: [
        { s: 'akihiko', f: 'happy', t: "Ha. Okay. Six." },
        { n: "He pushed his end of the couch back against nothing in particular, the wrong way, and had to do it again.", sfx: 'thud' }
      ] },
      { t: "(Start unwinding the wraps. Ten turns, the other way.)", then: [
        { n: "She unwound them slowly, ten turns the other way, and rolled them tight the way he'd rolled them in the bag, and he watched her do it and didn't say anything at all, which from Akihiko was a whole paragraph.", sfx: 'cloth' }
      ] },
      { t: "Thank you. For counting.", then: [
        { s: 'akihiko', f: 'neutral', t: "...Somebody has to. Go eat. He meant five minutes. He always means four." }
      ] }
    ] },
    { n: "At breakfast her knuckles were pink and fine and she kept looking at them. So, from across the table, did Yukari, who noticed everything and had been saving it since last night, and who was going to have a great deal to say about it on the walk to school.", sfx: 'plate' }
  ] }
);
