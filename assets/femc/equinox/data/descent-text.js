/* Persona 3: Equinox · New Game+ · the deeper descent: its words (Dec 23 2026). Data only, no logic; the battle side reads
   window.FEMC_EQX_DESCENT_TEXT and does the rest. Nothing here sets or reads a story flag, an ask, a tally, a rank or a route.
     scenes     eight, three pages each, climb.js SCENES format: { title, kicker, pages: [[line, ...], ...] }. Lines: { n },
                { solar, face }, { pick: [{ who | '*', t, face }] } (the first listed member in the party speaks),
                { nav, face, who: 'fuuka' | 'chenle' } (one a page at most).
     events     twenty: { id, block, who, title, body, say, choices: [{ label, out, text, if }] }. A member event's `say` is
                the member's own line, [text, battle face]; any other event's is the navigator's, [text, nav face, who].
                Bodies are one paragraph of plain text. A result's last sentence states the effect.
     nav        fuuka / chenle, one line a key: [text, face].
     superAsk   one line a member id, plus `default`.
     superLines p2, p3, fall.
   `if` on a line, a pick entry or a choice: prev-end-<x>, prev-max-<id>, prev-rom-<id>, prev-extra, rom-<id>, team-<id>;
   a leading '!' negates. Where two choices carry a condition and its negation, only one of the pair ever shows.
   Faces: members idle / hurt / win / surprised; navigators neutral / happy / sad / serious / surprised (Chenle: flustered too).
   Choice labels: plain text is what Solar says, (parentheses) what she does. Velvet Plumes: three events. */
window.FEMC_EQX_DESCENT_TEXT = {

  /* ══════════ Scenes ══════════ */
  scenes: {
    'drowned-arrive': { title: 'THE DROWNED FLOORS', kicker: 'Under the field', pages: [
      [{ n: 'The hatch let them down a ladder that was wet before anyone touched it, and at the bottom of the ladder the Well stopped being a well. A corridor. Linoleum, a noticeboard, a row of classroom doors with wire glass in their little windows, and black water standing over all of it to the ankle, perfectly still, as if it had been poured in a long time ago and told to wait.' },
        { n: 'All year they had walked on the sky. The Well kept it underfoot, floor after floor, a reflection with nothing above it to reflect. Solar looked down now and there was no sky in the water at all. They had come out underneath it.' },
        { n: 'Far along the corridor a strip of light lay on the water, the color of noon, from no window. It was gone when she looked straight at it.', if: 'prev-extra' },
        { n: 'Her feet turned left. She was three steps along before she understood that nobody had told her to.' }],
      [{ pick: [{ who: 'haechan', if: 'rom-haechan', t: 'You went left like you’ve got a key to the place. I’d ask, but I went left too, and I was looking at you, not the corridor. So that’s one of us with an excuse.', face: 'idle' },
        { who: 'haechan', t: 'Left. Sure. Why not. You’ve never been down here in your life, Princess, and you took that corner like you pay rent. …So did I. I’m not thinking about that.', face: 'hurt' },
        { who: 'minji', t: 'Sol, wait. I know that noticeboard. I’ve got no footage of it, and I know which pin is missing.', face: 'hurt' },
        { who: 'akihiko', if: 'prev-max-akihiko', t: 'I’ve run this corridor. I know I haven’t. My legs think I have: they’re already counting the doors.', face: 'hurt' },
        { who: 'jungwon', t: 'There are two hundred and thirty-two floors on my list, and this is not one of them. I would still like to know why I’m sure the stairs are at the far end, on the right.', face: 'idle' },
        { who: '*', t: 'It’s a school. Why is there a school under the field? …Why do I know which way the stairs are?', face: 'surprised' }] },
        { n: 'The water did not ripple where they walked. It closed over each footstep at once, like something unwilling to be marked.' },
        { nav: 'Okay, new map. I’m drawing it as you walk and it keeps filling itself in ahead of you. Like it’s loading. I’m not doing that.', face: 'surprised', who: 'chenle' }],
      [{ nav: 'Chenle-kun says water. I don’t hear water. I hear a classroom: chairs, and somebody clearing their throat, and a bell about to ring. Please don’t be there when it does.', face: 'sad', who: 'fuuka' },
        { solar: 'It’s fine. We’ve done this floor.', face: 'idle' },
        { n: 'She heard it after she’d said it. Nobody asked her what she meant, which was worse than being asked.' }]] },

    'drowned-deep': { title: 'LOW WATER', kicker: 'Where the water stops', pages: [
      [{ n: 'When the High Water went down, the rest of it went with it. The whole block drained in the time it takes to breathe out, down some plughole nobody could see, and left the corridors shining and the lockers hung with weed and the stairwell open: a square shaft with the stairs wound round it, and at the bottom, where the water had gone, the sky.' },
        { n: 'A real one. Night, and stars in it, and a thin cloud going over. It was below them, and it was not a reflection, because Solar leaned out over the rail and nothing of her showed in it.' }],
      [{ pick: [{ who: 'haechan', t: 'That’s the one we’ve been standing on all year. The real one. Somebody drowned a whole sky down here and built a well on top of it. …I’d like to speak to a manager.', face: 'idle' },
        { who: 'minji', t: 'It won’t hold focus. The camera keeps hunting. It thinks that’s infinity down there, Sol. It thinks it’s pointing up.', face: 'hurt' },
        { who: 'akihiko', t: 'No floor. No ropes. …I’ve had this dream. I didn’t think you’d all be in it.', face: 'idle' },
        { who: '*', t: 'That’s the sky. That’s the actual sky. What is it doing underneath us?', face: 'surprised' }] },
        { n: 'On the last landing lay a row of small wet things the water had left behind it, the way a tide does: a train pass, a button, a key, a hair tie. Solar knew the hair tie. She had lost it in April. She had the clear and stupid feeling that she had lost it twice.' },
        { n: 'And one earbud, the left, on a white wire knotted the way only one person she knew knotted them.', if: 'prev-rom-haechan' },
        { n: 'And a steel pen nib, the kind that skips on the downstroke. She knew whose hand it skipped in.', if: 'prev-rom-jungwon' },
        { n: 'And a ribbon of film four frames long, with her own face in every one, laughing at someone out of shot.', if: 'prev-rom-minji' },
        { n: 'And an arcade token, worn smooth on one side by a thumb that was never still.', if: 'prev-rom-jihoon' }],
      [{ nav: 'Stairs go down into it. Like, into the sky. My map says that’s the next block, and my map is a liar. Also it smells like dinner. Why does the sky smell like dinner.', face: 'flustered', who: 'chenle' },
        { solar: 'Somebody’s cooking.', face: 'idle' },
        { n: 'Nobody had been hungry in a long time. That was the trouble with it. For one second, all of them were.' }]] },

    'wronghouse-arrive': { title: 'THE WRONG HOUSE', kicker: 'Under the water', pages: [
      [{ n: 'The stairs came down through the sky and into a front hall. There was no in-between. One step was open night, and the next was a wooden floor, polished, with a shoe rack along the wall and house slippers set out in a row with their toes pointing in. One pair for each of them. The sizes were right.' },
        { n: 'It was not the dorm. It was not any house Solar could have named. It had the dorm’s banister and somebody else’s wallpaper and a clock she had seen in a kitchen in another life, and a smell of rice just coming to the boil, and every lamp in it was on.' },
        { n: 'From somewhere further in came the small sounds of a table being laid.' }],
      [{ pick: [{ who: 'jungwon', if: 'rom-jungwon', t: 'Slippers in our sizes, and yours set beside mine. Someone in this house has been reading my diary. I intend to take that up with them.', face: 'idle' },
        { who: 'haechan', if: 'team-jungwon', t: 'Slippers. In our sizes. Absolutely not. Yang, you’re the one who loves a rule. After you. I’ll hold her coat.', face: 'idle' },
        { who: 'haechan', t: 'Slippers. In our sizes. I’m not putting those on. I’ve seen what this year does to people who put things on.', face: 'hurt' },
        { who: 'jungwon', t: 'Shoes off at the step. Whoever keeps this house keeps it properly. I find that I mind that very much.', face: 'idle' },
        { who: 'hanni', t: 'Someone’s got rice on. Too much water in it. …I’m not going to go and fix it. I’m not. Somebody hold my sleeve.', face: 'hurt' },
        { who: '*', t: 'It’s so warm in here. I don’t like how much I like it.', face: 'idle' }] },
        { n: 'Nobody put the slippers on. They went through in their wet shoes and left prints, and behind them, one by one, the prints dried from the edges in, as if the floor were being wiped.' }],
      [{ n: 'The dining room door stood open. The long table, the cloth, the bowls turned down. Solar counted the chairs without wanting to. One for each of them, and one more at the end, pulled a little way out.' },
        { n: 'She knew which chair was hers. She knew it the way you know your own coat on a crowded hook, and she kept her eyes off it.', if: 'prev-end-bad' },
        { nav: 'Heads up, the floor plan’s a house. Just a house. Kitchen, stairs, eight rooms up. I’ve got body heat in every room and nobody in any of them.', face: 'serious', who: 'chenle' },
        { solar: 'Don’t sit down. Whatever happens. Nobody sits.', face: 'idle' }]] },

    'wronghouse-deep': { title: 'THE HEAD OF THE TABLE', kicker: 'The last room', pages: [
      [{ n: 'The Host came apart the way a laid table does when someone pulls the cloth: all at once, and then a long time settling. When the last bowl had stopped rolling the house was only a house, and cold, and every lamp in it had gone out but the one over the table.' },
        { n: 'The extra chair was still there. It had been there on every floor, one more each time, until the last dining room had been nothing but chairs, wall to wall, pulled out, waiting. Now there was the one. It was pushed in.' }],
      [{ pick: [{ who: 'hanni', if: 'prev-max-hanni', t: 'I set this table. I know I didn’t. I know how I fold a cloth, though, and that’s how I fold it.', face: 'hurt' },
        { who: 'jihoon', t: 'So nobody’s coming. Right? That’s what pushed in means. …Somebody tell me that’s what it means.', face: 'hurt' },
        { who: 'haechan', t: 'I counted those every floor. Didn’t say. You were counting too, I could see your lips going.', face: 'idle' },
        { who: 'mitsuru', t: 'A place kept for someone who never arrives is still a place kept. I have signed for enough empty rooms this year to know the difference.', face: 'idle' },
        { who: '*', t: 'Who was it for? The whole way down. Who were they expecting?', face: 'idle' }] },
        { n: 'Solar turned over the card at the head of the table. It was blank on both sides, as it had been on every floor. She held it up to the lamp anyway. There was the dent of writing in it, pressed through from some other sheet: a name, hers by the length of it, and under the name a date.' },
        { n: 'The date had already happened. She had been at a different table that night. She could very nearly smell it.', if: '!prev-end-bad' },
        { n: 'The date had already happened. It was a night she had opened a door. She put the card down very carefully, face down, like a thing that might bite.', if: 'prev-end-bad' }],
      [{ n: 'Under the table, where the trapdoor to a cellar would be in a house that had one, something was ticking.' },
        { nav: 'Fuuka-noona says that’s a clock. It’s not a clock. I’m counting the ticks and they don’t line up. It’s like a thousand of them trying to agree.', face: 'serious', who: 'chenle' },
        { solar: 'Then we’re early.', face: 'idle' }]] },

    'clockworks-arrive': { title: 'THE CLOCKWORKS', kicker: 'Under the house', pages: [
      [{ n: 'Under the house there were no more rooms. The cellar steps went down into brass. Wheels the height of buildings turned against each other in the dark, slowly, tooth into tooth, and between them ran catwalks and ladders and stairs with no risers, and all of it moved, a little, all the time, the way a ship does.' },
        { n: 'The noise was not loud. It was only everywhere. A tick for every second of every clock there had ever been, none of them quite together, and under the ticking one long sound like a breath being drawn and not let go.' },
        { n: 'Solar’s pulse was trying to fall in with it. She pressed two fingers to her wrist until it stopped.' }],
      [{ pick: [{ who: 'minji', if: 'rom-minji', t: 'Don’t stand under the hands, Sol. Stand by me. If this thing is counting down to something, I want you in my frame when it gets there.', face: 'idle' },
        { who: 'jungwon', t: 'Twelve past. Nine to. Half past. They are all wrong, and they are all wrong in the same direction. They’re converging on something.', face: 'idle' },
        { who: 'haechan', t: 'It’s a clock. We’re inside a clock. Of course we are. The year’s had a countdown on it since April, and somebody went and built the actual thing.', face: 'idle' },
        { who: 'akihiko', t: 'Sixty-one minutes. Sixty-seven. I’ve been taping the numbers to my wall since April. …This is what I was counting. I didn’t know it had a room.', face: 'hurt' },
        { who: 'aigis', t: 'My internal chronometer has stopped. This has never occurred. I find that I am listening for it.', face: 'surprised' },
        { who: '*', t: 'Is it counting up or down? I can’t tell. Can anyone tell?', face: 'surprised' }] },
        { n: 'High on the nearest wheel two hands stood on a face with no numbers, a long one and a short one, a quarter turn apart, each of them as long as the dorm was tall. As they watched, the long one moved. One pace. Toward the other.' }],
      [{ nav: 'Fuuka-noona says it’s one clock. It’s every clock, and they’re syncing. When the two big hands touch, that’s the bottom. Don’t be standing between them.', face: 'serious', who: 'chenle' },
        { solar: 'Day and night the same length. That’s all an equinox is. Two hands in the same place.', face: 'idle' },
        { n: 'She didn’t know where she had heard that. She knew she had said it before, on these stairs, to these people, and that the last time someone had laughed.' },
        { n: 'Somewhere in her there was a sky with both of them in it at once, the sun and the moon, and no clock anywhere. It went the way a word goes when you reach for it.', if: 'prev-end-equinox' }]] },

    'clockworks-deep': { title: 'THE HANDS MEET', kicker: 'Where the hands meet', pages: [
      [{ n: 'The Hour Hand fell the length of its own face and lay across the works like a felled tree, and every wheel in the place took one more tooth and stopped. The quiet came down all at once. It was the first quiet since the house, and it had a ring in it, like a bell just after.' },
        { n: 'On the great blank dial above them the long hand had come round and found the short one where it fell. They lay together, pointing straight down.' }],
      [{ pick: [{ who: 'jihoon', if: 'rom-jihoon', t: 'Time’s stopped. Officially. So technically nobody can say how long I’ve been looking at you. Legally it’s zero seconds.', face: 'win' },
        { who: 'haechan', t: 'Both hands, one spot. Midnight or noon, and it’s not saying which. Don’t look at me, Princess. My guy’s the moon. I only do half the clock.', face: 'win' },
        { who: 'jungwon', t: 'That isn’t a time. The two can’t both point straight down; the short one would have to be past the six. Someone built a clock to be wrong on purpose, so that it could point there.', face: 'idle' },
        { who: 'jihoon', t: 'Did we break time? Be honest. I feel like we broke it. I’d like it on the record that I touched nothing.', face: 'win' },
        { who: '*', t: 'It’s stopped. Everything’s stopped. …Is that good?', face: 'idle' }] },
        { n: 'Where the two points met, the floor had a keyhole of dark in it, and down through the dark went a rope. Not gold. Gray, and wet, and swaying a little, as though something a long way below had only just let go of it.' }],
      [{ nav: 'One floor left. My map’s just a dot. No rooms, no walls. And, uh. There’s a voice down there doing a mic check. It’s doing it in a voice I know.', face: 'flustered', who: 'chenle' },
        { solar: 'It’s going to say it’s only me.', face: 'idle' },
        { n: 'She had never been to the bottom of anything. She knew exactly what it was going to say, and in whose voice, and that she would want to answer.' }]] },

    'nadir-arrive': { title: 'THE NADIR', kicker: 'The bottom', pages: [
      [{ n: 'There was no floor. Below the last wheel of the clock there was only water, black, and so still that it had gone hard, and Solar stepped down onto it the way you step onto ice you have been told is thick enough. It held. It was cold through her soles. Overhead, where a ceiling should be, there was nothing at all, and out of the nothing hung the rope.' },
        { n: 'Nobody had a reflection. She looked for hers and found only the underside of the dark.' },
        { n: 'It had been noon at the top of a tower once, in some other year, and nobody had cast a shadow. She had no idea how she knew that.' }],
      [{ pick: [{ who: 'haechan', if: 'rom-haechan', t: 'It’s going to do a voice. It might do mine. If it says anything sweet, Princess, that’s how you’ll know it isn’t me.', face: 'idle' },
        { who: 'haechan', t: 'I know this story too. Same tiger. This is the one where it gets the good rope. Nobody tells that version to kids.', face: 'hurt' },
        { who: 'jungwon', t: 'The one in the field falls. That is how the tale goes. This is the other column of the ledger: the one where it doesn’t.', face: 'idle' },
        { who: 'akihiko', t: 'It’s under us. Right under, looking up. …Stay next to me. I’ve stopped pretending I mean behind.', face: 'idle' },
        { who: '*', t: 'There’s something under the ice. It’s the same shape as the dark.', face: 'surprised' }] },
        { n: 'Under the water, a long way down and coming up, there was a place with no stars in it. It had the outline of a great cat, and stripes like rope burns gone white, and behind its head a disc of old gold, dull as a coin from the bottom of a well. It did not swim. It rose, the way a face rises in a mirror when you walk toward it.' }],
      [{ nav: 'It’s not on my screen. There’s nothing on my screen. The screen’s just showing me you, from underneath.', face: 'sad', who: 'chenle' },
        { n: 'It spoke before it surfaced, and the voice was not a tiger’s. It was one she would have opened any door for.' },
        { solar: 'Don’t answer it. I don’t care who it sounds like. Nobody answers.', face: 'idle' }]] },

    'nadir-after': { title: 'MIDNIGHT', kicker: 'The bottom of everything', pages: [
      [{ n: 'It didn’t fall. There was nowhere under it to fall to. It only stopped. The gold went out behind its head like a lamp in a window when the house goes to bed, and the stripes went, and then the place where it had been was only water, with nothing in it, not even the dark.' },
        { n: 'Nobody cheered. There was no light to stand in. The rope hung where it had hung.' }],
      [{ pick: [{ who: 'haechan', if: 'rom-haechan', t: 'No prize. Good. I’ve got mine, she’s standing right here dripping on my shoes. …Come here. You’re shaking. I’m not, I’m cold, it’s a separate issue.', face: 'win' },
        { who: 'jungwon', if: 'rom-jungwon', t: 'Nothing was gained and nothing was asked. I’d like it minuted all the same that I looked for you before I looked at what we’d done. I always will.', face: 'win' },
        { who: 'minji', if: 'rom-minji', t: 'I didn’t film any of it. I watched you the whole time with my own eyes, like an idiot. Worth it. Come here, you’ve got water in your lashes.', face: 'win' },
        { who: 'jihoon', if: 'rom-jihoon', t: 'So that’s the bottom of everything, and I didn’t make one joke. Tell people. No, don’t. Just hold my hand a sec. The almighty Hoon’s legs are doing a thing.', face: 'hurt' },
        { who: 'haechan', t: 'No prize. No sunrise. Good. I wouldn’t take anything that thing was handing out. …You’re shaking, Princess. Stand closer. I’m cold, it’s a separate issue.', face: 'idle' },
        { who: 'jungwon', t: 'Nothing to minute. Nobody gained anything, and nobody was asked for anything. I think it may be the best meeting I have ever attended.', face: 'win' },
        { who: 'minji', t: 'I got none of it. The whole fight. The lens cap was on. I think I knew.', face: 'idle' },
        { who: 'akihiko', t: 'No bell. No count. …That’s the first one I’ve ever walked away from without wanting a rematch.', face: 'idle' },
        { who: '*', t: 'Did we win? It doesn’t feel like winning. It feels like when a noise stops.', face: 'idle' }] },
        { n: 'Solar looked down. The water gave her back herself: wet hair, split lip, tired. Then, slowly, as if it were remembering how, it gave back the others, one at a time, each of them standing where they stood. She counted. It was the right number.' }],
      [{ n: 'That was all there was at the bottom. No door, no light, nobody to thank them. A thing that might have happened had stopped happening, in the one place it ever could have, and nobody up top would ever know the difference.' },
        { n: 'Somewhere over her head, a great many floors up, was a door she had opened once. It was shut. She could feel that it was shut, from here, the way you feel for a tooth with your tongue.', if: 'prev-end-bad' },
        { nav: 'Solar? …I can hear you. All of you. I don’t know why I can, that far down. Please come back up.', face: 'happy', who: 'fuuka' },
        { solar: 'There’s nothing down here. Let’s go up.', face: 'idle' }]] }
  },

  /* ══════════ Events ══════════ */
  events: [
    /* ── The Drowned Floors ── */
    { id: 'dsc-dr-bell', block: 'drowned', who: null, title: 'THE BELL UNDER THE WATER',
      body: 'Somewhere under the water a school bell is ringing, the electric kind, the end of a period. It has been ringing since you came down the stairs. The surface over it shivers in rings, like tea in a cup when a train goes by, and a long way down a corridor light comes on, and then another, the way they do when classes let out.',
      say: ['That bell’s not on a timer. I checked. Something down there is holding the button.', 'serious', 'chenle'],
      choices: [
        { label: '(Wait for it to stop.)', out: 'calm', text: 'It rings for the length of a whole break. When it stops, the lights under the water go out one at a time, the way a school empties, and nothing comes up the stairs. The Mother falls back.' },
        { label: '(Walk on before the next period starts.)', out: 'stairs', text: 'Everyone walks the way you walk past a classroom with its door open. At the end of the corridor an arrow is painted on the wall below the waterline, pointing down. The way to the stairs is marked on the map.' },
        { label: '(Put your ear to the water.)', out: 'fight', text: 'Under the bell, someone is reading a register. They get to Solar’s name, and something answers for her. A strong group of Shadows attacks.' }] },
    { id: 'dsc-dr-shoes', block: 'drowned', who: null, title: 'SHOES AT THE WATERLINE',
      body: 'School shoes in a row along the waterline, wet through, toes to the water and heels to the wall, the way you would leave them at the edge of a pool. Forty pairs, and more further along where the light gives out. One pair is Solar’s size. She knows before she looks at the insole, and she looks anyway: her name is in them in marker, in a hand she would know anywhere and can’t place.',
      choices: [
        { label: '(Turn your pair round.)', out: 'ward', text: 'She sets them heels to the water, the way you leave shoes when you mean to come back for them. Nobody says anything. The next two fights start with Defense up.' },
        { label: '(Count the pairs.)', out: 'stalker', text: 'Forty-one. Then forty-two: the last pair is still dripping, and the wet prints that lead up to it come out of the water, not down from the stairs. The Mother comes sooner.' },
        { label: '(Look inside the pair next to yours.)', out: 'cash', text: 'No name. Bus fare, folded small into the toe, the way a child is taught to carry it. You find some yen.' }] },
    { id: 'dsc-dr-ring', block: 'drowned', who: null, title: 'A LIFEBUOY',
      body: 'A lifebuoy floats in the middle of the flooded stairwell, white and red, the name of a school worn off it. Its rope goes straight down into the dark, and the rope is taut. Not snagged. Held. Every so often it gives two small tugs, like someone asking politely to be pulled up.',
      say: ['That rope’s got weight on it. About as much as a person. Exactly as much as a person.', 'serious', 'chenle'],
      choices: [
        { label: '(Haul it up.)', out: 'fight', text: 'It takes all of you. What comes up on the end of the rope has been holding on for a very long time and has no intention of letting go now. A strong group of Shadows attacks.' },
        { label: '(Give the rope two tugs back.)', out: 'item', text: 'The rope goes slack. A minute later it comes up on its own, coil after coil, with something knotted into the end of it like a thank-you. You get an item.' },
        { label: '(Leave it floating.)', out: 'nothing', text: 'You leave it. It tugs twice more as you go, and then, when you are nearly out of earshot, three times.' }] },
    { id: 'dsc-dr-sky', block: 'drowned', who: null, title: 'STARS UNDER THE WATER',
      body: 'The corridor floor drops away and the water goes deep, and in the deep there is a night sky. It is not a reflection: there is nothing overhead but ceiling tiles. Stars, a whole clear field of them, and the long pale smear of the Milky Way. Something swims across it. It takes a long time to cross, and the stars go out along its length and come back on behind it.',
      say: ['There’s a sky under you. An actual sky. I’m getting weather off it.', 'surprised', 'chenle'],
      choices: [
        { label: '(Find the constellations.)', out: 'sp', text: 'Solar finds the ones she knows, and then one she shouldn’t: two bright stars close together, in a part of the sky that was empty in every life she can remember. Everyone gets 30% SP back.' },
        { label: '(Drop a coin in.)', out: 'plume', text: 'It falls for a long time, turning, and the sky closes over it without a ripple. Something light comes drifting back up out of the stars and settles on the water at her feet. You get a Velvet Plume.' },
        { label: '(Don’t look down.)', out: 'calm', text: 'Everyone crosses with their eyes on the far door. Behind you the water goes on being a sky, for nobody. The Mother falls back.' }] },
    { id: 'dsc-dr-hc', block: 'drowned', who: 'haechan', title: 'CHEST DEEP',
      body: 'The corridor slopes down and the water comes up: knees, waist, and then it is at Solar’s chest, cold enough to take the breath out of her in one piece. The far door is thirty meters off and the floor between is anybody’s guess. Haechan is already in front of her. She didn’t see him move. He has one hand held out behind him, not looking, palm open, the way you reach back for someone on a dark staircase.',
      say: ['You’re not going first, and you’re not going alone. Those are the two rules. Everything else, I’m flexible.', 'idle'],
      choices: [
        { label: '(Take his hand.)', out: 'ward', if: '!rom-haechan', text: 'He tows her across like luggage he’s fond of, and complains about the temperature the whole way so that she has something to listen to that isn’t the water. The next two fights start with Defense up.' },
        { label: '(Take his hand. Keep it.)', out: 'ward', if: 'rom-haechan', text: 'Halfway over, the floor goes out from under her, and his arm is round her waist before she has finished going down. He holds her against him in the freezing water, chest to chest, a second longer than the rescue needs, and says into her wet hair that he’s had worse dates. Neither of them lets go at the far door. The next two fights start with Defense up.' },
        { label: 'I can swim, Hyuck.', out: 'edge', text: '“I know you can. I’ve seen you. Swim next to me.” She does, out of spite, shoulder to shoulder, and reaches the door a stroke ahead of him, which he says he allowed. The next two fights start with Attack up.' }] },
    { id: 'dsc-dr-mj', block: 'drowned', who: 'minji', title: 'DRY IN THE VIEWFINDER',
      body: 'Minji has the camera up, the way she does when a place frightens her, and she has stopped walking. In the corridor there is black water to the ankle and nobody but the party. In the little screen on the back of the camera the floor is dry. The lights are on. The corridor is full of students going to class, shoulder to shoulder, and not one of them is looking at the lens.',
      say: ['It’s dry in here. Sol, it’s dry, and it’s between classes, and nobody in this shot knows they’re underwater.', 'hurt'],
      choices: [
        { label: 'Which way are they walking?', out: 'stairs', text: 'All the same way. She follows them on the screen, one hand out behind her for Solar’s sleeve, to the end of the corridor and a door the water had hidden. The way to the stairs is marked on the map.' },
        { label: '(Step into the shot.)', out: 'heal', if: '!rom-minji', text: 'On the screen Solar is the only one with wet shoes. Minji laughs once, shakily, and keeps the frame on her until the corridor behind her is only a corridor. Everyone gets 20% HP and SP back.' },
        { label: '(Put your hand over the lens.)', out: 'heal', if: 'rom-minji', text: 'Minji lets her. She lowers the camera and puts her forehead against Solar’s wet collar and her cold hands inside Solar’s jacket, flat against her ribs, and breathes there until her shoulders come down. “Okay,” she says, into Solar’s neck. “That one’s mine. Lens cap on.” Everyone gets 20% HP and SP back.' }] },

    /* ── The Wrong House ── */
    { id: 'dsc-wh-table', block: 'wronghouse', who: null, title: 'ONE MORE PLACE',
      body: 'A dining room, and the table laid for supper: rice bowls turned down, chopsticks on their rests, a folded cloth at each place. Solar counts the places and then counts the party. The table has one more. There is a name card at every setting, in careful ink, and everyone finds their own. The card at the extra place is blank, and the cushion on that chair is dented, and warm.',
      say: ['Count the chairs. No, count them from my end. …Yeah. I get one more too.', 'serious', 'chenle'],
      choices: [
        { label: '(Sit down at your own places.)', out: 'bigheal', text: 'Nobody eats; there is nothing to eat. Everyone sits for a minute at a laid table with their own name at it, and when you stand, the blank card has the first stroke of a name on it. Everyone gets 40% HP and SP back.' },
        { label: '(Turn the extra bowl right side up.)', out: 'fight', text: 'There was something under it. It has been waiting all through supper to be served. A strong group of Shadows attacks.' },
        { label: '(Take the blank card with you.)', out: 'calm', if: '!prev-end-bad', text: 'Solar puts it in her pocket, where nobody can write on it. The chair at the empty place slides back in under the table by itself, quietly, like a guest who has been told there’s no room. The Mother falls back.' },
        { label: '(Turn the blank card over.)', out: 'calm', if: 'prev-end-bad', text: 'On the back, small, in her own handwriting: not this time. She doesn’t remember writing it. The chair at the empty place slides back in under the table by itself. The Mother falls back.' }] },
    { id: 'dsc-wh-tv', block: 'wronghouse', who: null, title: 'THE FORECAST',
      body: 'A lounge with the television on and nobody watching it. The weather: a woman in a gray suit in front of a map of the bay, smiling, pointing at a spiral of cloud. The date in the corner of the screen is the sixth of April. She is giving tomorrow. Solar has heard this forecast, and she has the cold, sure feeling that she has heard it twice.',
      say: ['I can hear a television… It says tomorrow will be fine. It keeps saying tomorrow.', 'sad', 'fuuka'],
      choices: [
        { label: '(Say the forecast along with her.)', out: 'edge', text: 'Word for word, half a second ahead. The woman on the screen stops smiling and looks, for the first time, straight out of the television. The next two fights start with Attack up.' },
        { label: '(Change the channel.)', out: 'stairs', text: 'Every channel is the same woman and a different day. On the last one the map behind her is of this floor, and she is pointing at the stairs. The way to the stairs is marked on the map.' },
        { label: '(Turn it off.)', out: 'nothing', text: 'The picture shrinks to a white dot, and the dot doesn’t go out. It sits in the middle of the dark glass like something seen at the bottom of a well.' }] },
    { id: 'dsc-wh-door', block: 'wronghouse', who: null, title: 'HER NAME ON A DOOR',
      body: 'A door on the upstairs landing with a paper slip in the brass holder: Solar’s name, in the neat angled hand that labels everything in the dorm. Inside is her room. Not something like it. Her room: the desk, the lamp, the mark on the ceiling she falls asleep looking at. The bed has been made by someone else, with the corners tucked in the way she never bothers to. She puts her hand on the quilt. It’s warm. Someone has only just got up.',
      say: ['One heat signature in that room. On the bed. It’s yours, and you’re standing in the doorway.', 'surprised', 'chenle'],
      choices: [
        { label: '(Lie down. Just for a minute.)', out: 'bigheal', text: 'The pillow smells of her own shampoo. Everyone keeps the door while she shuts her eyes, and she is nearly asleep when the mattress dips beside her, gently, the way it does when someone sits down on the edge of your bed to wake you. Everyone gets 40% HP and SP back.' },
        { label: '(Strip the bed.)', out: 'item', text: 'She pulls the corners out and the quilt off, so that it’s hers again. Under the pillow, left the way you leave something for a tooth, there is a small wrapped thing. You get an item.' },
        { label: '(Take the name slip and shut the door.)', out: 'ward', text: 'The slip comes out of the holder with her name on one side and, on the other, in the same hand, her name again with a line through it. The next two fights start with Defense up.' }] },
    { id: 'dsc-wh-jw', block: 'wronghouse', who: 'jungwon', title: 'HOUSE RULES',
      body: 'A kitchen, a humming fridge, and on the fridge door a sheet of house rules held up by four magnets, numbered one to eleven in small exact handwriting. Shoes off at the step. Supper at seven. Nobody leaves the table before the last bowl is empty. Jungwon reads it to the bottom, takes out his diary, and holds a page of it up beside the sheet. The same hand. The same pen, even: the one that skips on the downstroke.',
      say: ['I didn’t write this. I would remember; I keep a record of everything I write. …Rule eleven is in my hand, and I have never seen it before.', 'hurt'],
      choices: [
        { label: 'What does eleven say?', out: 'stairs', text: '“The way out is through the kitchen. It’s the only true one on the sheet. I believe I left it for myself.” He is already trying the back door. The way to the stairs is marked on the map.' },
        { label: '(Take the sheet down.)', out: 'calm', if: '!rom-jungwon', text: 'He folds it in four, files it at the back of the diary under a heading she can’t read, and has squared the magnets into a row before he can stop himself. The house seems to lose track of you. The Mother falls back.' },
        { label: '(Write a twelfth rule under it.)', out: 'calm', if: 'rom-jungwon', text: 'She takes the pen out of his hand and writes it small, at the very bottom, where only he will read it. He reads it. The tips of his ears go red; he signs under it, and dates it, and then he kisses her against the humming fridge, carefully and thoroughly, like a motion carried. The house loses track of you both. The Mother falls back.' }] },
    { id: 'dsc-wh-jh', block: 'wronghouse', who: 'jihoon', title: 'A BEAT LATE',
      body: 'A bathroom with the light on and the tap running. Jihoon ducks in to check his hair, because he would in a burning building, and stops with one hand up. In the mirror he is still walking in through the door. Then the reflection catches up, lifts its hand, fixes its fringe. He lowers his. It lowers its, a moment after. It is smiling the big easy one, the one for crowds. He isn’t smiling at all.',
      say: ['Okay. So that guy’s on a delay. Half a second. …Sol, he’s doing the smile. I’m not doing the smile. Why is he doing the smile.', 'hurt'],
      choices: [
        { label: '(Wave at it. See who waves first.)', out: 'fight', text: 'The reflection waves first. Then it takes its hand off the glass, from the inside, and the mirror swings open like a cabinet. A strong group of Shadows attacks.' },
        { label: '(Stand in front of him.)', out: 'ward', if: '!rom-jihoon', text: 'With Solar in the way the mirror has only her to copy, and it copies her on time. Jihoon talks without stopping for the next three rooms and thanks her in none of it and all of it. The next two fights start with Defense up.' },
        { label: '(Turn his face away from it.)', out: 'ward', if: 'rom-jihoon', text: 'She takes his jaw in her hand and turns it toward her, away from the glass, and he comes down to her like a man let off a stage: mouth first, both hands in her hair, nothing in it for a crowd. In the mirror, half a second late, the other one is still smiling at nobody. The next two fights start with Defense up.' }] },
    { id: 'dsc-wh-mj', block: 'wronghouse', who: 'minji', title: 'FAMILY PHOTOGRAPHS',
      body: 'The upstairs hallway is hung with photographs in dark frames, the way a family hangs them: a beach, a birthday, a row of children on a step. It’s the dorm. Everyone you live with, younger than you ever knew them, in matching sweaters, squinting into the same sun. Minji is in all of them. Not behind the camera. In the front row with a gap in her teeth and somebody’s arm round her, as if she had grown up in this house and never once been the one holding the lens.',
      say: ['I’m never in the picture. That’s the whole point of me. …Who took these, Sol? Somebody was standing where I stand.', 'hurt'],
      choices: [
        { label: '(Look for yourself in them.)', out: 'stalker', text: 'Solar isn’t in a single one. In every frame there is a gap in the row about her width, and everyone’s shoulders are turned a little toward it, waiting. The Mother comes sooner.' },
        { label: '(Turn the frames to the wall.)', out: 'cash', if: '!rom-minji', text: 'Minji does it with her, one after another down the hall, and the backs are all plain brown paper, which helps. Taped to the last one, like the photographer’s fee, you find some yen.' },
        { label: '(Take her picture. A real one.)', out: 'sp', if: 'rom-minji', text: 'Solar lifts the camera off Minji’s neck and turns it on her, here, now, wet hair and all, and Minji stands still for it with her chin up and her eyes too bright. Then she takes the camera back, and Solar’s face in both hands, and kisses her slowly under forty photographs of a childhood neither of them had. Everyone gets 30% SP back.' }] },

    /* ── The Clockworks ── */
    { id: 'dsc-cw-hands', block: 'clockworks', who: null, title: 'THE MINUTE HAND',
      body: 'The floor is a clock face, the numerals set into it in brass as long as a person, and the minute hand is on its way round. It is a steel beam the length of a bus, and it sweeps a hand’s width above the floor, without hurry, one pace to a tick. Where it has passed, the dust is combed in arcs. There is a dark stain at the four, combed out thin, and something that used to be a shoe.',
      say: ['Hand’s coming round. Twelve seconds a pace. I’ll count you in.', 'serious', 'chenle'],
      choices: [
        { label: '(Jump it.)', out: 'edge', text: 'One at a time, on the tick. The last one over clears it by the width of a finger and laughs like an idiot. The next two fights start with Attack up.' },
        { label: '(Walk ahead of it, at its pace.)', out: 'stalker', text: 'It is slow, and it never stops, and by the far side everyone is walking in step with it without meaning to. Something behind you has had time to catch up. The Mother comes sooner.' },
        { label: '(Let it pass, and follow behind.)', out: 'cash', text: 'In the combed dust behind the hand, turned up like coins in a plowed field, you find some yen.' }] },
    { id: 'dsc-cw-cuckoo', block: 'clockworks', who: null, title: 'ONE TOO MANY',
      body: 'A cuckoo clock the size of a house front, carved all over with leaves, its little door at head height. On the hour the door bangs open and the bird comes out on its arm. It doesn’t say cuckoo. It says a name: one of yours. Then the next. It calls the whole party, in the order you came down the stairs. Then it calls one more, clearly, a name that nobody quite hears, and waits with its beak open for whoever that is to answer.',
      say: ['Roll call’s off by one. I’ve got everybody on comms, and then a blank mic that’s breathing.', 'surprised', 'chenle'],
      choices: [
        { label: 'Here.', out: 'fight', text: 'The bird’s head turns all the way round to look at her, and the little door behind it opens wider than a little door can. A strong group of Shadows attacks.' },
        { label: '(Nobody answer.)', out: 'calm', text: 'It waits a full minute. Then it goes back in, backward, and shuts the door on itself, and whatever it was calling doesn’t come. The Mother falls back.' },
        { label: '(Hold the little door shut.)', out: 'item', text: 'The bird knocks on the inside, twice. Then it pushes something out through the gap instead, the way you would pay a toll. You get an item.' }] },
    { id: 'dsc-cw-gear', block: 'clockworks', who: null, title: 'A MISSING TOOTH',
      body: 'A gear as tall as a door turns in the wall, and every time it comes round it catches, shudders, and goes on. One tooth is missing. In the gap where it should mesh, something small has been pushed in to jam it, and has been chewed by every turn since, and has not given. It is white, and no longer than a fingernail. It is a tooth. A child’s, a milk tooth, with the root still on.',
      choices: [
        { label: '(Pull it out.)', out: 'stalker', text: 'The gear runs smooth for the first time in years, and somewhere below, a great many things that had been stuck begin to move at once. The Mother comes sooner.' },
        { label: '(Push it in deeper.)', out: 'ward', text: 'Whoever put it there wanted this clock slow. Solar wedges it home with the heel of her hand. The next two fights start with Defense up.' },
        { label: '(Reach in past it.)', out: 'plume', text: 'Behind the gap, in among the works, her fingers close on something soft that has no business being in a machine. You get a Velvet Plume.' }] },
    { id: 'dsc-cw-hc', block: 'clockworks', who: 'haechan', title: 'HALF PAST',
      body: 'Haechan stops on the catwalk and holds his wrist up to his ear, the way nobody has done to a watch in twenty years. Then he shows her. The second hand is twitching on the spot. The others have stopped at half past, exactly, the long hand hanging straight down like something pointing. Below the catwalk the stairs go on into the works, into the dark, one person wide.',
      say: ['Half past what, it didn’t say. Rude. Okay. I go first, or I go next to you. Pick. Behind you isn’t on the menu.', 'idle'],
      choices: [
        { label: 'Next to me. It’s one person wide.', out: 'ward', text: '“Then we’re one person.” He takes the wall side so that she has the rail, and they go down sideways, his shoulder against hers, with a running review of the architecture. The next two fights start with Defense up.' },
        { label: 'Go first, then.', out: 'stairs', if: '!rom-haechan', text: 'He goes down backward so that he can keep looking at her, which is the stupidest way anyone has ever taken a staircase, and he finds every bad step with his own heel before she gets to it. The way to the stairs is marked on the map.' },
        { label: '(Set his watch for him.)', out: 'edge', if: 'rom-haechan', text: 'She undoes the strap, winds it, sets it by nothing at all, and buckles it back on the inside of his wrist, where the pulse is. He watches her do it with the look he saves for when nobody is keeping score. “If it’s wrong, I’m blaming you for the rest of my life,” he says, and kisses her knuckles, and then, because the catwalk is narrow and she is right there, her mouth. The next two fights start with Attack up.' }] },
    { id: 'dsc-cw-jw', block: 'clockworks', who: 'jungwon', title: 'COUNTERCLOCKWISE',
      body: 'Every clock on this floor runs backward. The pendulums swing the right way and the hands go the wrong one, steadily, in agreement, a whole wall of them unwinding the same afternoon. Jungwon watches for a full minute with his diary shut in his hand. Then he pulls out the crown of his own watch, the plain steel one he sets by the station clock every morning, and begins, with great care, to wind it back to match.',
      say: ['If every instrument in the room disagrees with me, the sensible conclusion is that I am the one who is wrong. …I don’t like it. I’m doing it anyway.', 'idle'],
      choices: [
        { label: 'What time does that make it?', out: 'sp', text: '“Earlier. Before several things. I would rather not say which.” He lets her look at the dial for as long as she wants. Everyone gets 30% SP back.' },
        { label: '(Stop his hand.)', out: 'calm', if: '!rom-jungwon', text: 'He lets her. He pushes the crown back in on the real time, wrong for this room and right for the one upstairs, and every clock on the wall hesitates for one tick. The Mother falls back.' },
        { label: '(Wind it back with him.)', out: 'heal', if: 'rom-jungwon', text: 'She puts her fingers over his on the crown and they turn it together, back past this morning, back past the winter, and he stops it at a minute she doesn’t recognize until he says, quite steadily, “That is when you first said my name here.” He doesn’t let go of her hand afterward, and she doesn’t ask for it back. Everyone gets 20% HP and SP back.' }] },
    { id: 'dsc-cw-jh', block: 'clockworks', who: 'jihoon', title: 'THE PENDULUM',
      body: 'A pendulum hangs down through four floors of the works and swings across the only way on: a brass disc the size of a car, edge on, with a sound like a very large breath. It leaves a gap of clear walkway for about as long as it takes to say so. Jihoon has his phone out. Stopwatch. He has timed three swings already and is bouncing on his toes.',
      say: ['Two point four seconds of open floor. I do the hundred in twelve flat. I don’t know what that means for nine meters, but I feel great about it. Time me.', 'win'],
      choices: [
        { label: 'Fine. Go. I’m timing.', out: 'item', text: 'Two point one. He comes back through it the other way to prove the first wasn’t luck, and it takes the cap clean off his head. On the far side, where the cap landed, there is something that isn’t his. You get an item.' },
        { label: 'Nobody is running the pendulum, Jihoon.', out: 'stairs', if: '!rom-jihoon', text: '“The almighty Hoon hears you and is ignoring you with love.” But he stands and counts the swings instead, out loud, until everyone has the rhythm and can walk through between breaths. The way to the stairs is marked on the map.' },
        { label: '(Run it with him.)', out: 'edge', if: 'rom-jihoon', text: 'He grabs her hand on the upswing and they go, flat out, laughing, the brass passing so close behind that it lifts her hair. On the far side he doesn’t stop: he walks her backward into the wall with the breath still loud in both of them and kisses her like a finish line. Two point three, he says, eventually. He’d have been faster if he hadn’t been looking at her. The next two fights start with Attack up.' }] },

    /* ── The Nadir ── */
    { id: 'dsc-nd-rope', block: 'nadir', who: null, title: 'THE OTHER END',
      body: 'A rope hangs down out of the dark and stops a hand’s width above the floor. It isn’t gold. It is ordinary, gray, wet, the kind you’d find on a well bucket. Solar looks up along it and there is no ceiling, only the rope going up and up until it is a thread, and then an idea. It is a very long way to the top. She has the feeling, looking, that she has measured it once already, a floor at a time, with her own feet.',
      say: ['There’s a rope beside you. I’m holding the top of one, up here… I can’t tell if it’s the same rope.', 'surprised', 'fuuka'],
      choices: [
        { label: '(Hold it.)', out: 'bigheal', text: 'It’s cold, and it holds. Every hand that ever went down it has left a little of its grip in the fibers, and for a minute Solar has all of them. Everyone gets 40% HP and SP back.' },
        { label: '(Tie a knot in the end.)', out: 'ward', if: '!prev-end-equinox', text: 'So that the next one down has something to stand on. It takes both hands and it takes a while. The next two fights start with Defense up.' },
        { label: '(Look for the second rope.)', out: 'sp', if: 'prev-end-equinox', text: 'There were two once. She is sure of it: a good one and a rotten one, side by side. There is only this one now, and whichever it was, it’s the one that’s left. Everyone gets 30% SP back.' },
        { label: '(Let it hang.)', out: 'nothing', text: 'You leave it. It isn’t for climbing. Not from this end.' }] },
    { id: 'dsc-nd-basket', block: 'nadir', who: null, title: 'THE LAST ONE',
      body: 'A basket on the floor at the bottom of everything, under a cloth that was white once. Inside, where there were twelve and then eleven, there is one. One rice cake, small, dry at the edges, with the print of a thumb in it. Nobody ate this one. It was carried the whole way down, over every hill, and never asked for.',
      choices: [
        { label: '(Leave it for whoever it was meant for.)', out: 'plume', text: 'Solar folds the cloth back over it. When she straightens up there is something lying beside the basket that wasn’t there before, as if in exchange. You get a Velvet Plume.' },
        { label: '(Carry it back up.)', out: 'ward', text: 'She wraps it in the cloth and puts it inside her jacket, against her ribs, to take home to nobody in particular. The next two fights start with Defense up.' },
        { label: '(Crumble it onto the floor.)', out: 'calm', text: 'So that nobody can ever ask for it. The crumbs lie on the black water like stars, and the water doesn’t show them back. The Mother falls back.' }] }
  ],

  /* ══════════ Navigator lines ══════════ */
  nav: {
    fuuka: {
      hatch: ['There’s a hatch in the floor there… It wasn’t there last time. I’m sorry. There wasn’t a last time. I don’t know why I said that.', 'surprised'],
      hatchDrop: ['You’re going past where I can follow. I’ll keep hold of the rope up here. Please keep talking for as long as I can hear it.', 'sad'],
      block_drowned: ['Chenle-kun says there’s water. I only hear a school… a bell, and chairs. Whichever it is, please don’t stay for the lesson.', 'sad'],
      block_wronghouse: ['Somebody’s laying a table down there. I can hear the bowls. They’re putting out one more than they need.', 'surprised'],
      block_clockworks: ['It’s all ticking… I tried to count along with it and I lost a minute. I don’t know where it went. Please don’t count with it.', 'sad'],
      block_nadir: ['I can’t hear the Well anymore. Only you. There’s nothing under you to hear. I didn’t know nothing had a sound.', 'sad'],
      stairs: ['Stairs… I think. It’s only an echo from up here. Chenle-kun will know.', 'neutral'],
      guardian: ['Something very big is between you and the way down. It’s been waiting a long time. It sounds… patient.', 'surprised'],
      superboss: ['That voice… I know that voice. It isn’t them. It can’t be. Please don’t answer it.', 'sad'],
      linger: ['You stopped on this floor before, for a long time… I’m sorry, I don’t know when. She remembers too. She’s already on her way.', 'surprised'],
      sealed: ['It doesn’t go any further tonight. Something is holding the way shut from underneath. Come back when it’s ready.', 'neutral'],
      bottom: ['That’s the bottom. The real one. There isn’t anything under you at all… Solar, I can hear you so clearly.', 'surprised']
    },
    chenle: {
      hatch: ['Hatch. In the floor. That’s a dev room. That’s a room you’re not supposed to find on a first run.', 'surprised'],
      hatchDrop: ['Dropping. Long drop. I’ve got you, I’ve got all of you. Don’t ask me how deep. The number’s stupid.', 'serious'],
      block_drowned: ['Water. Ankle deep, the whole floor. Fuuka-noona says it’s dry. It is not dry. Don’t run. Running’s loud, and down here it carries.', 'serious'],
      block_wronghouse: ['It’s a house. I’m navigating you through a house. Eight rooms up, one long table, and a heat signature in every chair. Don’t sit.', 'surprised'],
      block_clockworks: ['Everything’s moving. My map’s moving. I’ll call the gaps. Go on the tick, never on the tock. I don’t know why. I just know.', 'serious'],
      block_nadir: ['One room. No walls. My map’s a dot, and the dot’s you. There’s a second dot under it, and it’s the same dot.', 'sad'],
      stairs: ['Stairs. Down. There’s always more down. I’ve stopped being surprised.', 'neutral'],
      guardian: ['Big one. Parked on the stairs. You beat this already. …No you didn’t. Why did I say that. Go.', 'surprised'],
      superboss: ['Don’t trust the voice. I’m serious. It just did mine, and I’m sitting right here with my mouth shut.', 'serious'],
      linger: ['You hung around this floor last time. Don’t ask me how I know that. She knows it too. She’s not searching, she’s coming straight here.', 'serious'],
      sealed: ['Sealed. From the other side. It opens when it opens. Go up.', 'neutral'],
      bottom: ['Bottom. Actual bottom. Depth counter stopped. GG, I guess? It doesn’t feel like a GG.', 'flustered']
    }
  },

  /* ══════════ The superboss ══════════ */
  superAsk: {
    haechan: 'Princess. Don’t go back up. I never asked you for one thing, not once, in either life, so I’m asking now. Stay down here with me.',
    jungwon: 'I have the minutes from last time in front of me. One item was left open, Solar. Only the one. Stay, please, and I can close it.',
    minji: 'Sol, look. I’ve got all of it on the card, and you’re in every frame but the last one. Come and stand in it. Just the one more. I won’t ask again.',
    jihoon: 'Hey. Hey, it’s the almighty Hoon. You laughed at that last time, every time, ten out of ten. Laugh now. Just the once. I only want the one.',
    akihiko: 'One more round, Lee. You always gave me one more. Drop your guard. It’s only me.',
    hanni: 'There you are. I kept your plate warm, Sol, you didn’t have to knock. Sit down. One bite, and then I’ll let you sleep.',
    hyein: 'You haven’t eaten. Everyone always asks me, so now I’m asking you. Come in. It’s only me, and I saved you the last one.',
    yunjin: 'Sol. I kept your harmony, same key as last time. Come in on the second line. One verse, that’s all, and then nobody has to go anywhere.',
    mitsuru: 'I have made the decision for you, Solar, so that you needn’t. You gave it so readily before. It is one small thing. Sit down.',
    yukari: 'Okay, seriously? You were just going to walk past me? After everything? One thing. I’m asking for one thing, and I’m even saying please.',
    junpei: 'Sol! Dude, it’s me, open up. I’ve got the book right here, your name’s still in it. One peek. C’mon. Who’s it gonna hurt?',
    aigis: 'Solar-san. I have kept watch here since last time, without blinking. My records show that you promised to stay beside me. I am only requesting the one thing.',
    shinjiro: 'Oi. You eat yet? …Made too much again. Sit. One bowl. I ain’t gonna ask you twice.',
    ken: 'Solar-san? I waited. The whole time, by myself, and I didn’t cry or anything. You said you’d come back down for me. So just stay this once. Please?',
    default: 'Open the door. It’s only me. You know my voice by now, child; you’ve had a whole year of it. Just the one thing, and then you can rest.'
  },
  superLines: {
    p2: 'One on every hill. That was all I ever asked, child. You gave them one at a time, and thought nobody was counting. Come and see what they added up to.',
    p3: 'I got the right rope. In here I always did. Look how bright it is. You can look straight at it now; I’m holding it still for you.',
    fall: 'It doesn’t roar, and it doesn’t fall. The gold goes out, and the water has nothing left in it to show you. Nobody has won anything.'
  }
};
