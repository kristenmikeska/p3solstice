/* Persona 3: Equinox · lantern night, split in two (demo 107, mockups/equinox-ideas/trip-lanterns.html, ported Dec 6 2026
   with art batch 228; the engine is equinox/trips.js, whose header documents the data shape). Both trips draw on one art set:
   eqx-trip-lanterns-* and art/trips/lanterns/ (the fireworks night through `art: 'lanterns'`).

   Why two (Kat, Dec 6): the 8/16 evening belongs to the story (its own riverside scene), so the demo's evening can't happen
   that night. Lantern night keeps a short afternoon lead-in on 8/16 and hands off to the story; the fireworks, the river
   game and the bridge moved to a river fireworks festival on a free summer night, framed as a summer festival, not Obon.

   1 · `lanterns`: Mon 8/16, the last day of Obon, the AFTERNOON only. Slots early, after, evening, late (evening is kept so
          the story's evening scene still plays: core.js dueEvent runs before the trip; the trip has no evening or late part).
          8/16  early    invite (the morning: go down to the stalls this afternoon, or stay in; staying in gives the day back)
                after    stalls (the planner, one slot: the stall street, the temple or the river steps; a daytime chat with
                         whoever she was closest to; then the hand-off: she heads back to the dorm before dusk)
          No lantern writing, no floating, no bridge: nothing that overlaps the story's evening. Backgrounds stalls, temple,
          steps (Kat's art is lit for dusk; the afternoon is called "late afternoon").
   2 · `fireworks`: Sun 8/22, the river fireworks festival. Picked (Dec 6) as the cleanest free summer night: no story event,
          custom, birthday, trip or dated link scene on 8/22 (story events sit on 8/20 late and 8/21 afternoon, Mrs. Oka's
          text on 8/23 afternoon, the next full moon on 8/25); it is a Sunday in the summer break, after lake camp (8/18-8/19).
          The other free nights were weaker: 7/29-7/30 sit just before a heavy 7/31 evening; 8/7 has a dated voicemail that
          night; 8/24 is the night before the full moon; 8/30 is the last weekend of the break.
          8/22  early    invite (the posters: the river fireworks, paper-boat race at dusk; go, or stay home)
                after    plan (the planner, one slot: where to hold a spot for the fireworks, the bridge or the roof; the walk-in)
                evening  boats (the paper-boat race down the river: Kat's river-course scrolls behind it) + fireworks (photograph
                         each burst at full bloom; Solar on her yukata sheet, camera up; keep one shot for the album)
                late     bridge (the walk home over the bridge with whoever Solar picks: the romance beat) + home
          Floating lanterns are left out on purpose (they'd read as the Obon send-off); the river game races folded paper boats.

   Lead's decisions (Dec 2, Kat-approved) kept: who comes = whoever Solar is close to and is around that week (trips.js
   `around`, the same cast as camp / the beach); the bridge pick is the romance moment (romance = a closer NEW line that stops at
   holding hands or a lean, trips.js `dating`; a friend = the warm line); the fireworks photo is one album keepsake.
   Not built: the eerie variant (the "lantern coming upstream" art exists, 56F, and stays unused for now): `odds: -1` means
   trips.js's rare roll never comes up on either trip. The lantern words choice (four fixed plus one per imported world) went
   with the lantern writing (the story's evening owns it).
   The keepsake: the album has no tile for trip photos yet, so the kept shot is saved as S.eqxTrips.fireworks.photo
   ({ n, res, c, r }: which shot, Perfect / Good / Blurred, its colour and size, enough to redraw it) with the flag
   trip.fireworks.photo; a toast says it went in the album. The album's page for it is still to build.
   ♪ (trips.js bond): planner picks +1; the 8/16 chat partner +1; the bridge pick +2 and +1 more when dating them.

   Art in use (EQX_TRIPS.lanterns, art batches 228-229):
     backgrounds stalls, temple, steps (8/16), roof and fireworks (8/22, the planner, the fireworks and the bridge); the
       river-course scroll behind the boat race
     the title card (ui-card, both trips) and the planner badges (ui-places: lantern, grave, steps, bridge, roof; the sixth,
       the paper boat, has no tile)
     yukata walk sheets for all eight mains (the walk-ins on both days) and the lantern sheets' camera cells (1 aiming, 2 the
       shutter): Solar and whoever held the spot with her, photographing the fireworks
     the bridge CGs bridge-haechan, -jungwon, -minji, -jihoon, -friends (the 8/22 bridge pick)
     props boat (level, tilting with the push, knocking, half soaked after two knocks, the spray) and rocks (five kinds; the
       sixth, a rock with a boat snagged on it, is where hers ends up on the third knock): the rocks are the colliders, by
       their own trimmed size; stalls (fox mask, candied apple, yo-yo, takoyaki, red-moon fan along stall street; Hanni's mask
       and Hyein's candied apple in the 8/16 chat)
     effects fx-fireworks / fx-fireworks2 (each rocket: the trail, the pop, then a classic, ring, crackle or heart bloom
       opening to full; the classic droops into the willow; smoke as it fades) and the film strip (ui-strip) with the shots
       behind its six frames
   Still stand-ins / not made:
     bridge-mitsuru, roof-cg, stalls-cg (ChatGPT refused the P3 cast): cgIf shows nothing for them
     anyone with no lantern-night sheet (Ken): portraits only, not in the walk-ins
   Art batches 240 and 245 (Dec 13; EQUINOX-ART-TODO 73F, Kat's trip group): S.E.E.S.'s yukata walk and lantern sheets for
     Mitsuru, Fuuka, Aigis, Akihiko, Yukari and Junpei: the walk-ins on both days (their planner places), and the camera
     beside Solar when they held the spot. Junpei now holds the bridge, Fuuka and Aigis the roof (NEW planner lines).
   Kept as a fallback (each piece missing from the index falls back by itself): the demo's drawn bursts, the CSS boat and
   rocks, the paper prints.
   Not used (on purpose): writing, river-lanterns, river-red (Obon pictures); the lantern sheets' lantern cells 3-6; the
   goldfish bag (the 8/14 festival's); fireworks over the bridge scene (it's the walk home, the smoke drifting).
   New lines (not in the demo) are marked NEW.
   Dec 28 2026 (Kat: "the trips are happening wayyyyy too fast"): every card waits for a click and every part opens on
   trips.js's fade and place / time card (`at`). New stretches (all NEW, each line only if its speaker came; trips.js `beat`;
   the special-event rule still holds: nothing past holding hands or a lean):
     8/16  early  invite + ready (the lounge, everyone into yukata)
           after  stalls (each pick has a line or two more: `more`; everyone meets again at the shaved-ice stall before
                  the hand-off)
     8/22  after  plan + gather (the riverbank at six: the food run, folding the boats; one small pick, no ♪)
           evening boats + dark (half past eight, waiting for nine) + fireworks
           late   bridge (the crowd going home, then the pick) + home (the dorm, then the card)
   The river steps are Kat's remade picture (steps-v2) everywhere. Lines carry `sfx`. */
(function () {
  'use strict';
  const D = window.EQX_TRIP_DATA = window.EQX_TRIP_DATA || {};
  // is this background / CG cut (EQX_TRIPS.lanterns.bg | cg lists the slugs)? trips.js shows an unlisted CG when the art has
  // no CG list at all, so ask first (no 404 before the CGs come)
  const has = (k, slug) => ((((window.EQX_TRIPS || {}).lanterns || {})[k]) || []).includes(slug);
  const cgIf = (T, slug) => () => { if (has('cg', slug)) T.cg(`eqx-trip-lanterns-${slug}`); };
  const setBg = (T, n, f) => { T.setBg(T.F, n, f || null); };
  /* Trip groups (Kat, Dec 11 2026, EQUINOX-PLAN): the eight mains plus this trip's S.E.E.S. */ const CAST = ['mitsuru', 'fuuka', 'aigis', 'akihiko', 'yukari', 'junpei', 'ken', 'haechan', 'jungwon', 'minji', 'hanni', 'hyein', 'yunjin', 'jihoon'];
  // the friends Solar is closest to, in the order the trips use when nobody is picked (Haechan first when he's around)
  const CLOSE_ORDER = ['haechan', 'jungwon', 'minji', 'jihoon', 'hanni', 'hyein', 'yunjin'];

  /* ══ 1 · 8/16, the afternoon of the last day of Obon ══ */
  // the demo's 7 p.m. slot, moved to the late afternoon (the places and lines as the demo, filtered by who came)
  const STALLS = { title: 'Obon · <span>the afternoon</span>', sub: '8/16 · the riverside', slots: [
    { k: 'Late afternoon', q: 'The stalls are going up all along the bank.' /* NEW (was "are lit") */, places: [
      { n: 'Stall street', s: 'grilled squid, ring toss, masks', bg: 'eqx-trip-lanterns-stalls', walk: { h: 52, y: 8, x: 38, gap: 13 }, ic: 0, who: ['hanni', 'junpei', 'hyein', 'ken'], m: 'happy', lines: {
        hanni: 'Hanni buys two fox masks and won’t take hers off all afternoon, even to eat, which is a problem.',
        junpei: 'Junpei loses at ring toss eleven times in a row and calls it a warm-up.' /* NEW (the goldfish stays with the 8/14 festival) */,
        hyein: 'Hyein orders one of everything on a stick and makes a tier list on a napkin.',
        ken: 'Ken wins a ring toss on the first try and gives the prize to Solar without a word.', _: '' },
        sfx: 'steps-concrete', more: { // NEW (Dec 28)
          hanni: [{ who: 'hanni', m: 'happy', t: 'Feed me through the mouth hole. It’s a FOX hole. Foxes have them.' },
            { t: 'Solar feeds a fox takoyaki through a hole meant for breathing. The fox says it’s too hot. The fox was warned.' }],
          junpei: [{ who: 'junpei', m: 'happy', t: 'Twelve’s the one. I can feel twelve.' }, { t: 'Twelve is not the one.' }],
          hyein: [{ who: 'hyein', m: 'neutral', t: 'Hold this. And this. And this. I need both hands for judging.' }],
          ken: [{ sfx: 'click', t: 'It’s a plastic ring with a red stone the size of a bean. Solar puts it on. Ken studies the squid stall very hard for a while.' }] } },
      { n: 'The temple', s: 'incense, the graves tended', bg: 'eqx-trip-lanterns-temple', walk: { h: 50, y: 8, x: 34, gap: 12 }, ic: 1, who: ['fuuka', 'mitsuru', 'jungwon'], m: 'neutral', lines: {
        fuuka: 'Fuuka lights incense at every grave without a visitor. “So nobody’s left out,” she says.',
        mitsuru: 'Mitsuru lights incense with perfect form, then, unexpectedly, hands Solar the next stick and shows her how.',
        jungwon: 'Jungwon bows at the gate, the way his grandmother taught him, and shows Solar how.', _: '' },
        sfx: 'steps-concrete', more: { // NEW (Dec 28)
          fuuka: [{ who: 'fuuka', m: 'neutral', t: 'Somebody will be doing it for mine, somewhere. That’s how I think of it.' }],
          mitsuru: [{ t: 'The smoke goes straight up, then leans, all of it at once, toward the river. Mitsuru watches it go with her hands folded, as still as she ever is.' }],
          jungwon: [{ who: 'jungwon', m: 'neutral', t: 'You don’t have to believe anything. You only have to be polite. She said that too.' },
            { t: 'They bow together. Solar holds hers a moment longer than she meant to, for no one she could name out loud.' }] } },
      { n: 'The river steps', s: 'sitting on the steps, feet near the water', bg: 'eqx-trip-lanterns-steps-v2', ic: 2, walk: { h: 44, y: 31.5, x: 30, gap: 12, ph: { h: 48, y: 13 } } /* (Dec 28) Kat's remade steps (steps-v2): the pair stand on the lowest broad step; on a phone (the middle of the picture, where that step has ended) on the paved landing */, who: ['haechan', 'minji', 'aigis'], m: 'neutral', lines: {
        haechan: 'He sits a step below her with his back against her knees and doesn’t talk, and it’s the most peaceful she’s seen him.',
        minji: 'Minji skips stones. She says her dad taught her, and doesn’t say anything else about him.', // Dec 13 2026 (review) (Minji has one life, Syracuse; one dad, one world)
        aigis: 'Aigis watches the water. “They come back for three days,” she says. “I would like that.”', _: '' },
        more: { // NEW (Dec 28)
          haechan: [{ who: 'haechan', m: 'neutral', t: 'Don’t move your knees. I’ve just got comfortable. This is my seat now. I’m signing a lease.' },
            { t: 'Somebody upstream is practicing a festival drum, badly. It’s still the best sound of the day. He keeps time with one finger on her ankle and doesn’t seem to know he’s doing it.' }],
          minji: [{ t: 'Hers go five, six, seven skips. Solar’s go one and a sound. Minji finds her a flatter stone and closes her fingers around it the right way.' }],
          aigis: [{ who: 'aigis', m: 'neutral', t: 'If I went, I would like to be invited back. I would like there to be a place set.' },
            { t: 'Solar says there would be. It comes out faster than she expected.' }] } }] }] };

  function invite16(T, done) {
    const F = T.F, s = T.st;
    setBg(T, 'eqx-trip-lanterns-stalls', 'brightness(.75)');
    T.card(F, { k: 'Equinox · 8/16 · the last day of Obon', t: 'Lantern <span>night</span>', p: 'The stalls open along the river in the afternoon. The evening is for something else.' /* NEW */, art: T.uiSrc('ui-card') }, () => {
      let stay = false;
      T.scene(F, [
        { t: 'The last day of Obon. All along the river the stalls are going up: masks, grilled squid, a ring toss. The whole dorm has heard. Is Solar going down this afternoon?' /* NEW */,
          pick: [{ t: '(Go down to the stalls.)' }, { t: '(Stay in until evening.)', fn: () => { stay = true; } }] }
      ], () => {
        if (stay) { s.declined = true; T.save(); return done({ declined: true }); }
        done();
      });
    }, 2600);
  }
  /* NEW (Dec 28): the lounge, everyone into yukata */
  function ready(T, done) {
    setBg(T, 'eqx-iwatodaidorm-livingroom', 'brightness(.9)');
    T.say([
      { k: '8/16 · Early afternoon<small>The dorm lounge</small>', sfx: 'cloth', t: 'By two the lounge is all sashes. Somebody’s mother’s yukata, somebody’s rental, one still in its plastic. The fan turns its head from one of them to the next like it’s counting.' },
      { sfx: 'cloth', who: 'yukari', m: 'neutral', t: 'Left over right. LEFT over right. The other way is for— just trust me. Not today, of all days.' },
      { who: 'junpei', m: 'happy', t: 'How’s it look? Be honest. I feel like a rolled-up newspaper.' },
      { who: 'fuuka', m: 'happy', t: 'I can tie the bow, if you like. I practiced on a pillow.' },
      { who: 'mitsuru', m: 'neutral', t: 'The house in Kyoto sent these. I asked for four. They sent fourteen. They do not listen, but they do count.' },
      { who: 'aigis', m: 'neutral', t: 'I am told the sleeves are for carrying small things. I am carrying a small thing. I will not say what.' },
      { who: 'akihiko', m: 'neutral', t: 'Can you run in these? …Theoretically. I’m asking theoretically.' },
      { who: 'ken', m: 'neutral', t: 'I can do my own. …Could somebody check the back.' },
      { who: 'hanni', m: 'happy', need: 'hyein', t: 'Hyein did mine and now I can’t breathe and I look AMAZING.' },
      { who: 'hyein', m: 'neutral', need: 'hanni', t: 'Beauty is a tight knot.' },
      { who: 'jihoon', m: 'smirk', t: 'First time in one of these. I look good. That’s going to be a problem for everybody else.' },
      { who: 'jungwon', m: 'neutral', t: 'I read up on how to walk in geta. Reading has not helped.' },
      { who: 'yunjin', m: 'happy', t: 'Wifey, sleeves! Look at my SLEEVES. I’m going to gesture so much.' },
      { who: 'minji', m: 'neutral', t: 'Nobody move. A whole room of us looking like this. It won’t happen twice.' },
      { who: 'haechan', m: 'smirk', t: 'Hold still. Your collar’s— there. Don’t say thank you. I’ll get ideas.' },
      { need: 'haechan', keep: true, t: 'His knuckles brush the back of her neck setting it straight. Neither of them mentions that, either.' },
      { stand: null, sfx: 'door-open', t: 'They go out the front door in a clatter of geta, and the street takes them for exactly what they look like: a festival.' }
    ], () => done());
  }
  // the daytime chat (every line NEW): whoever she spent the afternoon with, else the friend she's closest to who came
  const CHAT = { /* NEW */
    haechan: [{ who: 'haechan', m: 'neutral', t: 'You’ve been quiet all day.' }, { who: 'solar', m: 'neutral', t: 'It’s a quiet kind of day.' },
      { who: 'haechan', m: 'smirk', t: 'Then I’ll be quiet too. Watch. I’m amazing at it.' }, { t: 'He lasts eleven seconds. She counts. He makes her say the number out loud.' }],
    jungwon: [{ who: 'jungwon', m: 'neutral', t: 'At home we do this in autumn. Different month, same idea. You set a place for them.' },
      { who: 'jungwon', m: 'happy', t: 'My grandmother always set too many places. Just in case.' }, { t: 'He says it like it’s the best thing he knows about her.' }],
    minji: [{ who: 'minji', m: 'neutral', t: 'Everyone’s walking slower today. Have you noticed?' }, { who: 'solar', m: 'neutral', t: 'It’s hot.' },
      { who: 'minji', m: 'happy', t: 'It’s not the heat.' }, { t: 'She doesn’t explain. She just walks slower too, on purpose, so Solar can keep up with nothing in particular.' }],
    jihoon: [{ who: 'jihoon', m: 'neutral', t: 'I keep wanting to take pictures, and then not.' }, { who: 'jihoon', m: 'happy', t: 'Some days are for looking at. I’m learning.' },
      { t: 'He puts the camera away. He takes it out again once, for her, and that one he keeps.' }],
    hanni: [{ who: 'hanni', m: 'happy', t: 'I bought you a mask too. It’s a fox. You look like a fox. It’s a compliment.' }, { t: 'Solar wears it on the side of her head for the rest of the afternoon.' }],
    hyein: [{ who: 'hyein', m: 'happy', t: 'Tier list update. The grilled corn is S-tier. The squid is A. The candy apple betrayed me.' }, { t: 'She shows Solar the napkin. It is very thorough.' }],
    yunjin: [{ sfx: 'pluck', who: 'yunjin', m: 'happy', t: 'There’s a man by the bridge playing old songs on a shamisen. I asked for one. He played it twice.' }, { t: 'She hums it for the rest of the afternoon, and Solar catches herself humming it too.' }]
  };
  // art batch 229: Kat's stall props (1 fox mask, 2 goldfish bag, 3 candied apple, 4 yo-yo, 5 red-moon fan, 6 takoyaki; the
  // goldfish stays with the 8/14 festival, so it isn't used). They're drawn far bigger than walk scale (a mask ~450 px), so
  // they're shrunk (s .16; the one gift .26), standing along the bottom of the stall street (the planner's montage), and the one thing a friend bought
  // her in the chat. None of it shows until the sheet is cut.
  const GOT = { hanni: 0, hyein: 2 };
  function dress(T, cells) {
    const old = T.F.querySelector('.dress'); if (old) old.remove();
    const P = T.prop('stalls'); if (!P || !cells || !cells.length) return;
    const W0 = T.dyn(T.F, 'dress'), H0 = T.PHONE.matches ? 24 : 34;
    cells.forEach((j, i) => T.cellEl(W0, P, j, cells.length === 1 ? 46 : (T.PHONE.matches ? 58 : 64) + i * (T.PHONE.matches ? 10 : 8), `calc(100% - ${T.PHONE.matches ? 22 : 24}cqh)`, { h: H0, s: cells.length === 1 ? 0.26 : 0.16, own: true, cls: 'astall' }));
  }
  function stalls(T, done) {
    const F = T.F, s = T.st;
    setBg(T, 'eqx-trip-lanterns-stalls', 'brightness(.8)');
    // art batch 229: the yukata walk-in (everyone has a lantern-night walk now) and the stall props on stall street
    const cfg = { title: STALLS.title, sub: STALLS.sub, go: 'Walk down ›' /* NEW */,
      each: d => { T.walkIn(d); dress(T, d.place && d.place.ic === 0 ? [0, 2, 3, 5, 4] : null); },
      slots: STALLS.slots.map(sl => Object.assign({}, sl, { places: sl.places.map(p => Object.assign({}, p, { who: p.who.filter(T.came), icon: T.icon(p.ic) })) })) };
    T.planner(F, cfg, out => {
      const w = F.querySelector('.walkers'); if (w) w.remove(); dress(T, null);
      const picked = out && out[0] && out[0].who;
      const mate = picked && CHAT[picked] ? picked : CLOSE_ORDER.find(T.came) || null;
      s.picks.chat = mate; if (mate) T.bond(mate, 1); T.save();
      const L = [{ stand: null, bg: 'eqx-trip-lanterns-steps-v2', k: 'Nightfall<small>The river steps</small>',
        t: 'The sun goes long and gold over the water. The incense from the temple drifts all the way down to the river.' /* NEW */ }];
      if (mate) L.push({ stand: { id: mate, m: 'happy' } }, () => dress(T, mate in GOT ? [GOT[mate]] : null), ...CHAT[mate], () => dress(T, null), { stand: null });
      // NEW (Dec 28): everyone meets again at the shaved-ice stall
      T.beat([
        { bg: 'eqx-trip-lanterns-stalls', k: 'Almost dusk<small>Stall street</small>', sfx: 'steps-concrete', t: 'They all find each other again at the shaved-ice stall, the way a dorm does, without anybody arranging it.' },
        { who: 'junpei', m: 'happy', t: 'Blue Hawaii. It’s not a flavor, it’s a color, and I respect that.' },
        { who: 'akihiko', m: 'neutral', t: 'Is there one with protein.' },
        { who: 'yukari', m: 'neutral', need: 'akihiko', t: 'It’s ice, Senpai.' },
        { who: 'ken', m: 'neutral', t: 'Mine’s melon. …It’s fine if somebody wants to try it.' },
        { who: 'mitsuru', m: 'neutral', t: 'I have never eaten anything this color. I find I don’t object.' },
        { who: 'hyein', m: 'happy', t: 'Final tier list. The ice goes above S. I had to draw a new row.' },
        { who: 'jihoon', m: 'smirk', t: 'My tongue’s blue. Is my tongue blue? Don’t look. …Look.' },
        { stand: null, t: 'The first paper lanterns are being carried down to the water in boxes, unlit, by people walking carefully. Nobody at the ice stall says anything while they pass.' },
        { who: 'haechan', m: 'neutral', t: 'Hey. Eat. It’s melting.' }
      ]).forEach(x => L.push(x));
      // the hand-off: the story's evening scene plays next (the 8/16 evening slot)
      L.push({ stand: null }, { t: 'Before dusk, Solar heads back up to the dorm. The evening is for the river.' /* NEW */ });
      T.scene(F, L, () => done());
    });
  }

  D.lanterns = {
    id: 'lanterns', title: 'Lantern night', place: 'The riverside stalls', music: 'trip', bg: 'eqx-trip-lanterns-stalls', odds: -1,
    cal: { from: '8/16', to: '8/16', place: 'Obon stalls', slots: ['early', 'after', 'evening', 'late'], note: 'The last day of Obon. The stalls along the river open in the afternoon.' /* NEW */ },
    cast: CAST,
    days: { '8/16': { early: ['invite', 'ready'], after: 'stalls' } },
    at: { // (Dec 28) where and when each part is (trips.js: a fade to black, this card, a click)
      ready: { k: '8/16 · Early afternoon', t: 'The dorm <span>lounge</span>' },
      stalls: { k: '8/16 · Late afternoon', t: 'The <span>riverside</span>' } },
    parts: { invite: Object.assign(invite16, { noBegin: true }), ready, stalls }
  };

  /* ══ 2 · 8/22, the river fireworks festival ══ */
  // the demo's 8 p.m. slot (the bridge and the roof), as the afternoon's plan: where to hold a spot
  const SPOT = { title: 'River fireworks · <span>the evening</span>', sub: '8/22 · the river', slots: [
    { k: 'Before dark', q: 'The fireworks start at nine. Who’s holding the good spot?', places: [
      { n: 'The bridge', s: 'crowded, the best view', bg: 'eqx-trip-lanterns-fireworks-r', walk: false, ic: 3, spot: 'bridge', who: ['haechan', 'jihoon', 'yunjin', 'junpei'], lines: {
        haechan: 'He holds the spot on the bridge for an hour, elbows out, and won’t let anyone else stand in it.',
        jihoon: 'Jihoon brought a real camera. He gives it to Solar and says she has the better eye.',
        yunjin: 'Yunjin claims the spot by singing until the people next to them move.',
        junpei: 'Junpei gets there at four with a folding chair and three bags of takoyaki, and defends the rail like a castle.' /* NEW (art batch 245: his lantern sheet) */, _: '' } },
      { n: 'The roof', s: 'Mitsuru knows a building', bg: 'eqx-trip-lanterns-roof', walk: { h: 50, y: 10, x: 34, gap: 12 }, ic: 4, spot: 'roof', who: ['mitsuru', 'akihiko', 'yukari', 'fuuka', 'aigis'], lines: {
        mitsuru: 'Mitsuru has a key to a roof. Of course she does. There are cushions already on it.',
        akihiko: 'Akihiko carries the cooler up nine flights without stopping, and only mentions it twice.',
        yukari: 'Yukari spreads out a blanket and claims the middle and nobody fights her for it.',
        fuuka: 'Fuuka has looked up the launch times and the wind, and knows exactly which corner of the roof gets no smoke.' /* NEW (art batch 245: her lantern sheet) */,
        aigis: 'Aigis stands at the edge of the roof and reports each launch a second before it happens.' /* NEW (art batch 245: her lantern sheet) */, _: '' } }] }] };

  function invite22(T, done) {
    const F = T.F, s = T.st;
    setBg(T, 'eqx-moonlightbridge', 'brightness(.85)');
    T.card(F, { k: 'Equinox · 8/22 · summer break', t: 'River <span>fireworks</span>', p: 'The posters have been up all week: paper boats at dusk, fireworks at nine.' /* NEW */, art: T.uiSrc('ui-card') }, () => {
      let stay = false;
      T.scene(F, [
        { t: 'The river fireworks are tonight. There’s a paper-boat race on the river at dusk, and half the dorm is already arguing about where to watch from. Is Solar going?' /* NEW */,
          pick: [{ t: '(Find the yukata and go.)' }, { t: '(Stay home this time.)', fn: () => { stay = true; } }] }
      ], () => {
        if (stay) { s.declined = true; T.save(); return done({ declined: true }); }
        done();
      });
    }, 2600);
  }
  function plan(T, done) {
    const F = T.F, s = T.st;
    setBg(T, 'eqx-moonlightbridge', 'brightness(.75)');
    const cfg = { title: SPOT.title, sub: SPOT.sub, each: d => T.walkIn(d), go: 'Head down ›' /* NEW */,
      slots: SPOT.slots.map(sl => Object.assign({}, sl, { places: sl.places.map(p => Object.assign({}, p, { who: p.who.filter(T.came), icon: T.icon(p.ic) })) })) };
    T.planner(F, cfg, out => {
      const w = F.querySelector('.walkers'); if (w) w.remove();
      const pl = SPOT.slots[0].places.find(p => out && out[0] && p.n === out[0].place) || SPOT.slots[0].places[0];
      s.picks.spot = pl.spot; s.picks.spotWho = (out && out[0] && out[0].who) || ''; T.save();
      done();
    });
  }

  /* NEW (Dec 28): the riverbank at six (the food run, folding the boats), and half past eight (waiting for nine) */
  function gather(T, done) {
    setBg(T, 'eqx-moonlightbridge', 'brightness(.8) sepia(.25)');
    T.say([
      { k: '8/22 · Six o’clock<small>The riverbank</small>', sfx: 'steps-grass', t: 'By six the bank is a patchwork of blue tarps weighted down with shoes, every one with a name on it in tape. The river goes by in the middle, pretending not to be the reason.' },
      { who: 'hanni', m: 'happy', t: 'Yakisoba, takoyaki, corn, the long potato— I’ll carry! I have two hands and a sleeve!' },
      { who: 'fuuka', m: 'neutral', sfx: 'page', t: 'I made a list of who wanted what. It’s… four pages. I’ll read fast.' },
      { who: 'akihiko', m: 'neutral', sfx: 'bag', t: 'I’ll take the heavy bags. …They’re all heavy? Fine. All of them.' },
      { who: 'ken', m: 'neutral', t: 'I can fold the boats while we wait. I looked up a better hull.' },
      { who: 'jungwon', m: 'neutral', t: 'The paper’s thinner than I expected. It won’t last the course. …That may be the idea.' },
      { who: 'jihoon', m: 'smirk', t: 'Mine’s a yacht. Look at the lines on that. That’s old money, that boat.' },
      { who: 'yunjin', m: 'happy', t: 'Mine has a name. She’s called Encore. She’s going down with dignity.' },
      { who: 'minji', m: 'neutral', t: 'I’m filming the folding. The race is only what happens to it after.' },
      { who: 'haechan', m: 'smirk', sfx: 'page', t: 'Give it here, you’ve folded yours inside out. …There. Seaworthy. Write something on it. Not my name. People will talk.',
        pick: [{ t: '(Write his name on it anyway.)', go: T.beat(T.duo([{ t: 'He reads it upside down and, for once, has no line ready.' }, { who: 'haechan', m: 'flustered', t: '…Sink fast.' }, { t: 'He says it to the boat, and sets it down on the tarp very gently.' }])) },
          { t: '(Leave it white.)', go: T.beat(T.duo([{ who: 'haechan', m: 'smirk', t: 'Coward.' }, { t: 'He says it fondly, and draws a very small sun on the sail himself.' }])) }] },
      { stand: null, t: 'The sun goes down behind the bridge the long way, taking its time, and the water turns from tea to ink.' }
    ], () => done());
  }
  const NEAR22 = { // a partner on the tarp, one line each (only when they're together; a lean at most)
    haechan: 'Haechan lies back on his elbows beside her, close enough that his sleeve is on hers. “Wake me for the big ones,” he says, wide awake.',
    jungwon: 'Jungwon folded his jacket for her to sit on. He did it before she got here, and denies it.',
    minji: 'Minji’s head is on her shoulder, the camera in her lap, the lens cap on.',
    jihoon: 'Jihoon holds her drink so both her hands are free for the camera, and steals a sip every time she looks away.' };
  function dark(T, done) {
    const s = T.st;
    setBg(T, s.picks.spot === 'roof' ? 'eqx-trip-lanterns-roof' : 'eqx-trip-lanterns-fireworks-r', 'brightness(.5)');
    const L = [
      { k: '8/22 · Half past eight<small>Waiting for nine</small>', t: 'After the boats there’s half an hour of nothing, and everyone lies back in it. The stalls have turned their lights down. Children have been told to stop running, and haven’t.' },
      { who: 'yukari', m: 'neutral', t: 'Okay, who’s got the bug spray. I’m being eaten. I’m being eaten in a yukata.' },
      { who: 'junpei', m: 'happy', need: 'yukari', t: 'Trade you the bug spray for the last takoyaki.' },
      { who: 'yukari', m: 'neutral', need: 'junpei', t: 'That’s extortion.' },
      { who: 'mitsuru', m: 'neutral', t: 'When I was small I believed they launched them from the water so that the river could see too.' },
      { who: 'hyein', m: 'neutral', t: 'Everybody’s whispering. Why is everybody whispering? We’re outside.' },
      { who: 'hanni', m: 'happy', need: 'hyein', t: 'Because it’s about to be loud! You have to save up quiet first.' },
      { stand: null, sfx: 'can', t: 'Out on the dark water one paper boat that should have sunk an hour ago is still afloat, turning slowly in one place, as if deciding. Somebody passes Solar a can of something cold. When she looks back she can’t find it.' }];
    const lv = T.love([s.picks.spotWho]); if (lv && NEAR22[lv]) L.push({ t: NEAR22[lv] }); // one partner only (she may be with several)
    L.push({ who: 'aigis', m: 'neutral', t: 'First launch in two minutes. The wind is from the bay. I recommend looking up now.' },
      { who: 'jungwon', m: 'neutral', t: 'Nine o’clock exactly. They’re never late. I find that very reassuring in an explosion.' });
    T.say(L, () => done());
  }

  /* ── the paper-boat race (dusk; the demo's lantern river, with a folded boat) ── */
  function boats(T, done) {
    setBg(T, 'eqx-trip-lanterns-steps-v2', 'brightness(.6)');
    T.card(T.F, { k: 'Dusk · the paper-boat race', t: 'Down the <span>river</span>' /* NEW */, p: 'Everyone folds a boat and sets it on the water. Nudge yours off the rocks: click the left or right side, or ← →. Three knocks and it sinks.' /* NEW (was the lantern) */ }, () => playRiver(T, done), 2600);
  }
  function playRiver(T, done) {
    const F = T.F, s = T.st, R = T.dyn(F, 'rv', '<i class="bank l"></i><i class="bank r"></i><i class="wt"></i>');
    let x = 50, vx = 0, t = 0, knocks = 0, next = 0.8, over = false, scroll = 0, kt = 0;
    const DUR = 24, SP = 22, objs = [], BY = 70;
    // Kat's river (art batch 228, the scroll river-course): a centred column, repeated top to bottom, moving with the rocks
    const RC = T.scrollSrc('river-course');
    const col = RC ? T.el('i', 'col', null, R) : null;
    if (col) { R.classList.add('art'); col.style.backgroundImage = `url(${RC.src})`; }
    // art batch 229: Kat's paper boat (seen from above, pointing up: 1 level, 2 tilt left, 3 tilt right, 4 knocking a rock,
    // 5 half soaked, 6 spray) and rocks (small, long flat, a cluster, big jagged, a half-sunk log; 6 a rock with a boat snagged
    // on it). Her boat points up, so the river runs down the screen: the rocks come from the top, the boat sits low (70%).
    // The rocks are the colliders (their own trimmed size); the rocks painted in the river-course are scenery. Without the
    // props, the CSS boat and rocks (lanterns.css) stand in.
    const BT = T.prop('boat'), RK = T.prop('rocks');
    const BH = T.PHONE.matches ? 8 : 10;                       // the boat's height on screen, cqh
    const OH = BT ? BH / BT.e.c[0][1] * T.FIG : 0;             // cellEl's o.h for that size (rocks drawn to the same scale)
    const kk = OH / T.FIG;
    const box = R.getBoundingClientRect(), ASP = box.width && box.height ? box.height / box.width : 9 / 16;   // cqh -> % of the width
    const me = BT ? T.cellEl(R, BT, 0, 50, `${BY}%`, { h: OH, mid: true, cls: 'aboat me' }) : null;
    const meEl = me ? me.el : T.el('i', 'boat me', null, R);
    meEl.style.top = `${BY}%`;
    let cell = 0;
    const show = j => { if (me && j !== cell) { cell = j; me.set(j); } };
    const half = (p, j) => p ? [p.e.c[j][0] * kk * ASP / 2, p.e.c[j][1] * kk / 2] : [2.2, 2.5];   // half width (% of width), half height (cqh)
    const hud = T.dyn(F, 'hud', '<span class="t">The boat race<small>Click a side or ← →</small></span><span class="s"><b data-rk>0</b><small>/ 3 knocks</small></span>' /* NEW (was "To the sea") */);
    const push = d => { vx += d * 26; };
    R.addEventListener('pointerdown', e => { const r = R.getBoundingClientRect(); push((e.clientX - r.left) / r.width < 0.5 ? -1 : 1); });
    T.onKey(e => { if (e.key === 'ArrowLeft') { e.preventDefault(); push(-1); } if (e.key === 'ArrowRight') { e.preventDefault(); push(1); } });
    T.skippable(() => { if (over) return; over = true; end(true, true); });
    // the water between the banks (the art's own banks sit a little inside its column)
    const L0 = RC ? (T.PHONE.matches ? 16 : 27) : (T.PHONE.matches ? 15 : 25), L1 = 100 - L0;
    const [bw, bh] = half(BT, 0);
    T.loop(dt => {
      if (over || !R.isConnected) return false;
      t += dt; if (t >= DUR) { over = true; end(true); return false; }
      vx *= Math.pow(0.2, dt); vx += Math.sin(t * 1.3) * 4 * dt; x += vx * dt; x = Math.max(L0 + 2, Math.min(L1 - 2, x)); meEl.style.left = `${x}%`;
      // the boat: the knock then the spray just after a hit, tilted the way it's pushed, half soaked after two knocks
      kt -= dt; show(kt > 0.3 ? 3 : kt > 0 ? 5 : vx < -8 ? 1 : vx > 8 ? 2 : knocks >= 2 ? 4 : 0);
      if (col) { scroll += SP * dt; col.style.backgroundPositionY = `${scroll.toFixed(2)}cqh`; }
      next -= dt;
      if (next <= 0) {
        next = 0.7 + Math.random() * 0.6; const rock = Math.random() < 0.7, ox = L0 + 4 + Math.random() * (L1 - L0 - 8), j = rock ? Math.floor(Math.random() * 5) : 0;
        const art = rock ? (RK ? T.cellEl(R, RK, j, ox, '-10%', { h: OH, mid: true, cls: 'arock' }) : null) : (BT ? T.cellEl(R, BT, 0, ox, '-10%', { h: OH * 0.8, mid: true, cls: 'aboat other' }) : null);
        const n = art ? art.el : T.el('i', rock ? 'rock' : 'boat other', null, R);
        const [hw, hh] = rock ? half(RK, j) : [0, 0];
        objs.push({ el: n, art, x: ox, y: -10, rock, hw: RK ? hw : 3.5, hh: RK ? hh : 2.5 }); n.style.left = `${ox}%`;
      }
      for (let i = objs.length - 1; i >= 0; i--) {
        const o = objs[i]; o.y += (o.rock ? SP : SP * 0.7) * dt; o.el.style.top = `${o.y}%`;
        // a hit: the boxes overlap (the boat's own box shrunk a little: a graze is free)
        if (o.rock && !o.hit && Math.abs(o.y - BY) < o.hh + bh * 0.6 && Math.abs(o.x - x) < o.hw + bw * 0.6) {
          o.hit = true; knocks++; kt = 0.55; hud.querySelector('[data-rk]').textContent = knocks; T.fx(F, 'shake');
          if (!me) { meEl.classList.remove('tip'); void meEl.offsetWidth; meEl.classList.add('tip'); meEl.classList.toggle('dim', knocks === 1); meEl.classList.toggle('dimmer', knocks >= 2); }
          vx = (x < o.x ? -1 : 1) * 30;
          // the third knock: her boat stays snagged on that rock (rocks cell 6)
          if (knocks >= 3) { if (o.art && RK) { o.art.set(5); meEl.style.visibility = 'hidden'; } over = true; T.later(700, () => end(false)); return false; }
        }
        if (o.y > 115) { o.el.remove(); objs.splice(i, 1); }
      }
    });
    function end(made, skipped) {
      T.skippable(null);
      s.picks.boat = made && !skipped ? 'made' : skipped ? 'skipped' : 'sank'; T.save();
      const comfort = T.only(['hanni'], ['hyein', 'yunjin', 'junpei'])[0] || null;
      const L = made
        ? [{ t: skipped ? 'Solar lets the current do the work. Her boat gets there anyway, sideways, somehow, to a small cheer.' /* NEW */
          : 'Her boat reaches the bridge still upright, turns slowly, once, and sails under it with all the others.' /* NEW (was the lantern going out to sea) */ }]
        : [{ sfx: 'soft', t: 'The third rock tips it. The boat goes soft and folds in on itself and rides the current anyway, a little white flag of a thing.' /* NEW */ }];
      if (!made && comfort) L.push({ stand: { id: comfort, m: 'happy' }, who: comfort, m: 'happy', t: 'It still counts. If it sinks it still counts. That’s the rule. I made it up just now.' /* NEW (the demo's Hanni line, for a boat) */ }, { stand: null });
      T.scene(F, L, () => { hud.remove(); if (R.isConnected) R.remove(); done({ won: made && !skipped, grade: skipped ? 'C' : made ? (knocks ? 'B' : 'A') : 'C', knocks }); });
    }
  }

  /* ── the fireworks, photographed (9 p.m.) ── */
  const COLS = ['#d7102c', '#f6efe9', '#ff5a5f', '#8f0b1f', '#ffb38a'];
  function burstHtml(c, n, r) { let h = ''; for (let i = 0; i < n; i++) h += `<i style="--a:${i * 360 / n}deg;--c:${c};--r:${r}cqh"></i>`; return h; }
  const SPOT_BG = { bridge: 'eqx-trip-lanterns-fireworks-r', roof: 'eqx-trip-lanterns-roof' };
  function fireworks(T, done) {
    const s = T.st;
    setBg(T, SPOT_BG[s.picks.spot] || SPOT_BG.bridge, 'brightness(.55)');
    T.card(T.F, { k: '9 p.m. · six rockets', t: 'Fire<span>works</span>', p: 'Press (click, tap or Space) the moment each burst is fully open. The shots go in the strip.' }, () => playFW(T, done), 2600);
  }
  // art batch 229: Kat's fireworks. fx-fireworks: 1 the trail, 2 the pop, 3 opening, 4 full bloom, 5 the willow, 6 smoke;
  // fx-fireworks2: 1-2 a ring opening / full, 3-4 crackle, 5-6 a heart. Each rocket is one kind: [sheet, open cell, full cell]
  const KINDS = [['fx-fireworks', 2, 3], ['fx-fireworks', 2, 3], ['fx-fireworks2', 0, 1], ['fx-fireworks2', 2, 3], ['fx-fireworks2', 4, 5]];
  // the film strip (ui-strip: Kat's 2172 x 724, trimmed by the tool to 2090 x 310): its six see-through frames as [left, top,
  // width, height] in % of the trimmed picture, measured off it (Dec 6); a shot sits behind its frame. Re-measure if the strip
  // is redrawn.
  const STRIP_HOLES = [[1.29, 18.39, 15.45, 63.55], [18.23, 18.39, 14.78, 63.55], [34.5, 18.39, 14.83, 63.55], [50.72, 18.39, 14.78, 63.55],
    [66.99, 18.39, 14.78, 63.55], [83.25, 18.39, 15.5, 63.55]];
  function playFW(T, done) {
    const F = T.F, s = T.st, Wf = T.dyn(F, 'fw', '<i class="sky"></i>'), N = 6, shots = [];
    const FX1 = T.prop('fx-fireworks'), FX2 = T.prop('fx-fireworks2'), SHEETS = { 'fx-fireworks': FX1, 'fx-fireworks2': FX2 };
    const ART = !!(FX1 && FX2);
    // the strip at the bottom: Kat's film strip with the shots behind its frames, else the demo's paper prints
    const SRC = T.uiSrc('ui-strip'), FILM = !!(SRC && STRIP_HOLES.length === 6);
    const strip = T.dyn(F, `strip${FILM ? ' film' : ''}`, FILM ? `<img class="fs" src="${SRC}" alt="">` : null);
    let n = 0, cur = null, perfect = 0, over = false, ended = false;
    const hud = T.dyn(F, 'hud', '<span class="t">Fireworks<small>Shoot at full bloom</small></span><span class="s"><b data-fs>0</b><small>/ 6 shots</small></span>');
    // art batch 228: Solar on her yukata lantern sheet, camera up (cell 1 aiming, cell 2 the shutter), bottom left; art batch
    // 229: whoever held the spot with her beside her, on their own lantern sheet, camera up too
    const CH = T.PHONE.matches ? 46 : 62;
    const mate = s.picks.spotWho && T.sheet(s.picks.spotWho, 'lantern') ? s.picks.spotWho : null;
    const MATE = mate ? T.actor(Wf, mate, 'lantern', T.PHONE.matches ? 30 : 26, '100%', { h: CH * 0.96, i: 0, cls: 'cam mate' }) : null;
    const CAM = T.actor(Wf, 'solar', 'lantern', T.PHONE.matches ? 14 : 12, '100%', { h: CH, i: 0, cls: 'cam' });
    const fxEl = (sheet, j, x, y, r) => { const P = SHEETS[sheet]; return T.cellEl(Wf, P, j, x, y, { h: (2.4 * r) / P.e.c[j][5] * T.FIG, mid: true, cls: 'afw' }); };
    function launch() {
      if (over) return;
      if (n >= N) { T.later(900, end); return; }
      n++; const x = 30 + Math.random() * 56, y = 16 + Math.random() * 24, c = COLS[Math.floor(Math.random() * COLS.length)], r = 14 + Math.random() * 10;
      const kind = KINDS[Math.floor(Math.random() * KINDS.length)];
      const RISE = 0.9, OPEN = 1.1, HOLD = 0.5, FADE = 0.9;
      let t = 0, rise, b, lines = [], tr = null, bl = null, smoke = null;
      if (ART) {
        // the trail climbs (cell 1), pops (cell 2), then the kind's open and full cells, then the willow (the classic) and smoke
        tr = fxEl('fx-fireworks', 0, x, '100%', r * 0.5); rise = tr.el;
        bl = fxEl(kind[0], kind[1], x, `${y}%`, r); b = bl.el; b.style.opacity = 0;
      } else {
        rise = T.el('i', 'rise', null, Wf); rise.style.left = `${x}%`;
        b = T.el('div', 'burst', burstHtml(c, 22, r.toFixed(1)), Wf); b.style.left = `${x}%`; b.style.top = `${y}%`;
        lines = b.querySelectorAll('i');
      }
      const me = { b, c, r, k: 0, shot: false, kind }; cur = me;
      const gone = () => { b.remove(); rise.remove(); if (smoke) smoke.el.remove(); if (!me.shot) T.toast(F, 'Missed it', true); if (cur === me) cur = null; T.later(250, launch); };
      if (T.RM.matches) {
        // reduced motion: no rise, the burst simply opens and holds a moment
        if (ART) { bl.set(kind[2]); b.style.opacity = 1; } else lines.forEach(l => l.style.setProperty('--k', '1'));
        rise.remove(); me.k = 1;
        T.later(1600, gone);
        return;
      }
      T.loop(dt => {
        if (over) return false;
        t += dt;
        if (t < RISE) { rise.style.top = `${100 - (100 - y) * (t / RISE)}%`; rise.style.opacity = 1; return; }
        const u = t - RISE, k = u < OPEN ? 1 - Math.pow(1 - u / OPEN, 3) : 1, o = u < OPEN + HOLD ? 1 : Math.max(0, 1 - (u - OPEN - HOLD) / FADE);
        me.k = u < OPEN ? k : (u < OPEN + HOLD ? 1.02 : 1.2 + (u - OPEN - HOLD));
        if (ART) {
          // the pop for a moment at the top of the trail, then the bloom grows in
          if (u < 0.12) { tr.set(1); rise.style.top = `${y}%`; } else rise.style.opacity = 0;
          b.style.opacity = u < 0.12 ? 0 : o;
          bl.set(k < 0.8 ? kind[1] : kind[2]);
          b.style.transform = `scale(${(0.55 + 0.45 * k).toFixed(3)})`;
          if (u >= OPEN + HOLD && !smoke) {
            if (kind[0] === 'fx-fireworks') bl.set(4);   // the classic droops into a willow
            smoke = fxEl('fx-fireworks', 5, x, `${y}%`, r); smoke.el.style.opacity = 0;
          }
          if (smoke) smoke.el.style.opacity = (0.8 * (1 - o)).toFixed(3);
        } else {
          rise.style.opacity = 0;
          lines.forEach(l => { l.style.setProperty('--k', k.toFixed(3)); l.style.setProperty('--o', o.toFixed(3)); });
        }
        if (o <= 0) { gone(); return false; }
      });
    }
    function shoot() {
      if (over || !cur || cur.shot || cur.k <= 0) return;
      cur.shot = true; const k = cur.k, res = k >= 0.93 && k <= 1.05 ? 'Perfect' : k >= 0.75 && k <= 1.25 ? 'Good' : 'Blurred';
      if (res === 'Perfect') perfect++;
      if (CAM) CAM.pose(1, 220, 0);
      if (MATE) T.later(120, () => MATE.pose(1, 220, 0));
      T.dyn(F, 'shot'); T.fx(F, 'flash');
      // the print: Kat's bloom (the full cell, or the open one when early) or the demo's drawn burst
      const fxc = ART ? [cur.kind[0], k < 0.8 ? cur.kind[1] : cur.kind[2]] : null;
      const pic = ART ? `<img class="fx" src="${T.propSrc(SHEETS[fxc[0]], fxc[1])}" alt="">` : `<div class="burst">${burstHtml(cur.c, 22, cur.r.toFixed(1))}</div>`;
      const p = T.el('div', 'ph', `${pic}<b>${res}</b>`, strip);
      if (FILM) { const h = STRIP_HOLES[shots.length]; Object.assign(p.style, { left: `${h[0]}%`, top: `${h[1]}%`, width: `${h[2]}%`, height: `${h[3]}%` }); }
      if (ART) { if (res === 'Blurred') p.querySelector('img').style.filter = 'blur(.4cqh)'; }
      else p.querySelectorAll('i').forEach(l => { l.style.setProperty('--k', res === 'Blurred' ? (k < 1 ? 0.4 : 1) : 1); if (res === 'Blurred') l.style.filter = 'blur(.4cqh)'; });
      shots.push({ res, c: cur.c, r: +cur.r.toFixed(1), fx: fxc });
      T.toast(F, res, res !== 'Perfect'); hud.querySelector('[data-fs]').textContent = shots.length;
    }
    Wf.addEventListener('pointerdown', shoot);
    T.onKey(e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); shoot(); } });
    T.skippable(() => { if (over) return; over = true; end(true); });
    T.later(600, launch);
    function end(skipped) {
      if (ended) return; ended = true; over = true;
      T.skippable(null);
      const w = s.picks.spotWho || T.only(['haechan'], CLOSE_ORDER)[0] || null;
      const L = [{ t: skipped ? 'Solar puts the phone away and just watches. The smoke hangs over the river like a second, slower sky.' /* NEW */
        : `${perfect} perfect shot${perfect === 1 ? '' : 's'} out of six. The smoke hangs over the river like a second, slower sky.` }];
      if (w) L.push({ stand: { id: w, m: 'happy' }, who: w, m: w === 'haechan' ? 'smirk' : 'happy', t: perfect >= 4 ? 'Send me the third one. No, the fourth. Send me all of them.' : 'The blurry ones are better. They look like how it felt.' }, { stand: null });
      // the keepsake (lead, Dec 2: one photo for the album): she picks one of her shots
      if (shots.length) {
        L.push({ t: 'One of them goes in the album. Which one?' /* NEW */, pick: shots.map((x, i) => ({ t: `${i + 1} · ${x.res}`, fn: () => {
          s.photo = { n: i + 1, res: x.res, c: x.c, r: x.r, fx: x.fx }; T.flag('trip.fireworks.photo'); T.save(); T.toast(F, 'The photo went in the album' /* NEW */, true);
        } })) });
      }
      T.scene(F, L, () => { hud.remove(); strip.remove(); if (Wf.isConnected) Wf.remove(); done({ won: perfect >= 3, grade: skipped ? 'C' : perfect >= 5 ? 'A' : perfect >= 3 ? 'B' : 'C', perfect }); });
    }
  }

  /* ── the bridge (the walk home; the romance beat) ── */
  // the demo's bridge lines, re-pointed from the lanterns to the fireworks and the boats where they named them
  const BR = {
    haechan: [{ who: 'haechan', m: 'neutral', t: 'What’d you wish for? On the last one. Everybody wishes on the last one.' } /* NEW (was "who'd you write yours for") */, { who: 'solar', m: 'neutral', t: 'What did you wish for?' } /* NEW */,
      { who: 'haechan', m: 'smirk', t: 'Asked you first.' }, { t: 'Neither of them says. He puts his hand flat on the rail next to hers, an inch away, and leaves it there.' }],
    jungwon: [{ who: 'jungwon', m: 'neutral', t: 'My grandmother says you should always watch the last firework all the way to the end. Until the very last spark.' } /* NEW */, { t: 'He says it like he’s needed it to be true for a long time.' }],
    minji: [{ who: 'minji', m: 'sad', t: 'Mine sank at the first rock.' } /* NEW (was "went out") */, { who: 'solar', m: 'happy', t: 'It still counts. Ask Hanni.' }, { who: 'minji', m: 'neutral', t: 'Hanni would say that.' }, { t: 'But she looks lighter, after.' }], // Dec 13 2026 (review) (Hanni only says it when Solar’s own boat sinks)
    mitsuru: [{ who: 'mitsuru', m: 'neutral', t: 'I used to watch this from a car with the windows up.' }, { t: 'Tonight the window is down. That’s all she says about it.' }],
    hyein: [{ who: 'hyein', m: 'happy', t: 'Look, look, that one’s mine. No, that one. No— okay, they all look the same, but one of them is mine.' }, { t: 'They pick one of the paper boats drifting under the bridge and decide it’s hers. It sails on very proudly.' } /* NEW (was a lantern) */],
    jihoon: [{ who: 'jihoon', m: 'neutral', t: 'I didn’t take a single picture all night. I just watched you take them.' } /* NEW */, { t: 'He says it lightly. It doesn’t land lightly.' } /* NEW */],
    hanni: [{ who: 'hanni', m: 'happy', t: 'Next year we get the good spot at four in the afternoon. I’m making a plan. There will be snacks.' } /* NEW */, { t: 'She makes the plan right there on the bridge, out loud, and Solar is in every part of it.' } /* NEW */],
    yunjin: [{ who: 'yunjin', m: 'neutral', t: 'It’s so quiet after. Like the whole sky is holding its breath.' } /* NEW */, { t: 'She hums something under it, very softly, so the quiet has company.' } /* NEW */]
  };
  // romance (trips.js `dating`): one closer line, never past holding hands or a lean (Kat's rule for special events)
  const CLOSE = { haechan: 'He moves his hand the last inch. Neither of them looks down at it, all the way across the bridge.' /* NEW */,
    jungwon: 'He leans on the rail until his shoulder is against hers, and stays there until the smoke is gone.' /* NEW */,
    minji: 'Minji finds Solar’s hand on the rail and holds it like it’s nothing, like it has always been there.' /* NEW */,
    jihoon: 'He leans his head against hers for a moment. The smoke drifts over them both.' /* NEW */,
    hanni: 'Hanni hooks her arm through Solar’s and doesn’t let go until the end of the bridge.' /* NEW */,
    hyein: 'Hyein leans on her shoulder, tired and happy, and says nothing at all for once.' /* NEW */,
    yunjin: 'Yunjin stops humming and leans into her side, and they stay like that until the crowd thins.' /* NEW */ };
  // the bridge CG per pick (56F-CG1..6): the romances and Mitsuru their own, the rest the friends' picture
  const BR_CG = { haechan: 'bridge-haechan', jungwon: 'bridge-jungwon', minji: 'bridge-minji', jihoon: 'bridge-jihoon', mitsuru: 'bridge-mitsuru', hyein: 'bridge-friends', hanni: 'bridge-friends', yunjin: 'bridge-friends' };
  function bridge(T, done) {
    const F = T.F, s = T.st;
    setBg(T, 'eqx-trip-lanterns-fireworks-r', 'brightness(.45)');
    // paper boats drifting out under the bridge (the demo's lights on the water, as the race's boats)
    const fl = T.dyn(F, 'flo');
    const bs = [];
    for (let i = 0; i < 18; i++) { const n = T.el('i', null, null, fl); const o = { el: n, x: Math.random() * 110, y: 70 + Math.random() * 24, v: 1 + Math.random() * 1.2 }; bs.push(o); n.style.animationDelay = `-${(Math.random() * 2.4).toFixed(1)}s`; }
    T.loop(dt => { if (!fl.isConnected) return false; bs.forEach(o => { o.x -= o.v * dt; if (o.x < -4) o.x = 106; o.el.style.left = `${o.x}%`; o.el.style.top = `${o.y}%`; }); });
    const list = Object.keys(BR).filter(T.came);
    const pick = list.map(w => ({ t: T.name(w), fn: () => { s.picks.bridge = w; T.bond(w, 2); if (T.dating(w)) T.bond(w, 1); T.save(); },
      go: [{ stand: { id: w, m: 'happy' } }].concat(BR[w], [{ stand: null }, cgIf(T, BR_CG[w])], T.dating(w) && CLOSE[w] ? [{ t: CLOSE[w] }] : [], [() => T.cg(null)]) }));
    const CROWD = { k: '8/22 · 9:40 p.m.', sfx: 'steps-concrete', t: 'The crowd goes home in one slow river of its own, geta clacking, children asleep on shoulders. The smoke hasn’t decided where to go yet.' }; // NEW (Dec 28)
    const L = pick.length ? [CROWD, { k: '8/22 · 9:40 p.m.', t: 'On the walk home the bridge rail is still warm from the day. Who’s standing beside her?' /* NEW (was 10:40, "cool") */, pick }, { stand: null }]
      : [CROWD, { k: '8/22 · 9:40 p.m.', t: 'On the walk home Solar stops on the bridge by herself and watches the last of the smoke go out over the bay.' /* NEW */ }];
    L.push({ t: 'The crowd thins. The stalls pack up. Paper boats keep drifting out under the bridge long after everyone’s gone home.' /* NEW (was lights) */ });
    T.scene(F, L, () => { if (fl.isConnected) fl.remove(); done(); });
  }
  function home(T, done) {
    // NEW (Dec 28): the dorm, before the card
    setBg(T, 'eqx-iwatodaidorm-livingroom-night-summer', 'brightness(.8)');
    T.say([
      { k: '8/22 · Half past ten<small>The dorm</small>', sfx: 'door-close', t: 'The lounge is dark and smells of everybody’s sandals. One by one the yukata go upstairs, sashes trailing.' },
      { who: 'fuuka', m: 'happy', t: 'I’ll print the pictures tomorrow. Everyone’s. Even the blurry ones.' },
      { who: 'ken', m: 'neutral', t: 'Goodnight. …Thank you for letting me stay up.' },
      { who: 'mitsuru', m: 'neutral', t: 'Lights out by eleven. …Half past. It is still summer.' },
      { who: 'haechan', m: 'smirk', t: 'Night, Sol. You’ve got smoke in your hair. Keep it. It suits you.' },
      { stand: null, sfx: 'steps-wood', t: 'Up in her room the window still has a little of the noise in it, far off, like a party in another building. Three days until the moon is full. She doesn’t count them. She’s counted them.' }
    ], () => T.card(T.F, { k: 'Night complete', t: 'Good<span>night</span>', p: 'Smoke in her hair, a sunk boat, six pictures of the sky.' /* NEW */ }, () => done()));
  }

  D.fireworks = {
    id: 'fireworks', art: 'lanterns', title: 'River fireworks', place: 'The river', music: 'trip', bg: 'eqx-trip-lanterns-fireworks-r', odds: -1,
    cal: { from: '8/22', to: '8/22', place: 'River fireworks', slots: ['early', 'after', 'evening', 'late'], note: 'The river fireworks festival: paper boats at dusk, fireworks at nine.' /* NEW */ },
    cast: CAST,
    days: { '8/22': { early: 'invite', after: ['plan', 'gather'], evening: ['boats', 'dark', 'fireworks'], late: ['bridge', 'home'] } },
    at: { // (Dec 28) boats and fireworks open on their own title cards, which wait now too
      plan: { k: '8/22 · Afternoon', t: 'Where to <span>watch</span>' },
      gather: { k: '8/22 · Six o’clock', t: 'The river<span>bank</span>' },
      dark: { k: '8/22 · Half past eight', t: 'Waiting for <span>nine</span>' },
      bridge: { k: '8/22 · 9:40 p.m.', t: 'The walk <span>home</span>' },
      home: { k: '8/22 · Half past ten', t: 'The <span>dorm</span>' } },
    parts: { invite: Object.assign(invite22, { noBegin: true }), plan, gather, boats, dark, fireworks, bridge, home }
  };
})();
