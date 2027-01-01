/* Persona 3: Equinox · the 108 bells (demo 109, mockups/equinox-ideas/trip-bells.html, ported Dec 7 2026 with art batch 232;
   the engine is equinox/trips.js, whose header documents the data shape). Trip id 'bells' (the art's name: eqx-trip-bells-*,
   art/trips/bells/). Styles: data/trips/bells.css.

   The date (lead, Dec 7): Fri 12/31 night to Sat 1/1 dawn, as the demo proposed, but only the two slots nobody else owns:
   12/31 LATE (the last hours, the bell, the first fortune) and 1/1 EARLY (the first sunrise). The rest of both days already
   belongs to other things, so the trip doesn't take them (trips.js's new cal `only`):
     12/31 after    living.js holidays (Mitsuru, Fuuka & Chenle, Jihoon)
     12/31 evening  customs.js: New Year's Eve with Haechan (soba on the roof) or Jungwon (the queue at the temple), both of
                    them already the joya no kane, with the canon the trip keeps: the red hour stops the bell at the hundred
                    and seventh stroke, and the hundred and eighth rings after it
     1/1 after      the story (eqx-new-year, "three fortunes", Naganaki Shrine with the whole household)
     1/1 evening    living.js holidays (Haechan, Akihiko, Shinjiro, Aigis)
   No story event sits on 12/31 late or 1/1 early. When Solar spent 12/31's evening on Haechan's or Jungwon's custom, the trip
   knows (S.spent) and skips its own planner and bell game (she has rung the year out already): they go up to the temple for
   the first fortune after the hour, and on to the bridge at dawn. The rare 109th still comes for her then.
   The fortune is drawn at the temple's stand after midnight, so the story's shrine fortunes on 1/1 (the mothers') stay theirs.
   Who comes: whoever Solar is close to and is around that week (trips.js `around`: the dorm and the friends she has met;
   nobody leaves Iwatodai over the winter break, living.js). Declinable on the night (bed instead: the day goes back to normal).
   The night:  12/31 late   eve (title card; the planner: the last hours, then who queues with her at the temple)
                            bell (joya no kane: hold to draw the log back, let go in the band; five strikes, the 99th,
                                  101st, 103rd, 105th and 107th, the line's between; the red hour at 107; the 108th after;
                                  rare: the 109th)
                            fortune (shake the box until a stick drops, read the slip, tie a bad one to the rope)
               1/1 early    sunrise (the bridge at first light: who she stands next to, the romance beat; the first photo)
   Kat's demo questions, decided by the lead (Dec 7): 1. The Dark Hour comes, as customs.js already has it (the bell stops at
   107; the 108th rings after); the game's five strikes stop at the 107th for that. 2. The fortune is flavour only (kept as
   S.eqxTrips.bells.picks.fortune and the flag trip.bells.fortune-<kind>, for anything later to read). 3. The 109th is the
   eerie roll only (~1 in 3, trips.js odds); nothing later picks it up yet.
   ♪ (trips.js bond): planner picks +1; four clean strikes or more +1 to whoever queued with her; the sunrise pick +2 (+1
   dating).

   Art in use (EQX_TRIPS.bells, art batch 232):
     backgrounds stalls (the planner's stalls), line (the temple queue), belltower (the bell game), belltower-red (the red hour
       and the rare 109th), omikuji (the fortune stand), sunrise (the bridge at first light)
     CGs dawn-haechan, dawn-jungwon (the sunrise pick), 109 (rare)
     sheets: walk (the planner's walk-ins at the stalls and the line), bell (Solar on the rope: holding, pulling back, the
       swing; the deep bow and the prayer after; blowing on her hands between strikes: whoever queued with her does that too),
       fortune (shaking the box, the stick dropping, the hop / the crestfallen read, tying the slip up; watching the sunrise on
       the bridge, both of them)
     props bell (the bell, the log level / drawn back / striking, the striped rope left hanging on the rare night, the bell
       shivering after each strike), omikuji (the box, the stick, the folded slip, the knotted slip and the rope of slips at
       the rack), newyear (the soba bowl, the amazake cup, the mandarins in the planner; the arrow charm on a great blessing;
       the pine-and-bamboo decoration by the bell house); fx-ring (the sound: small rings for the line's strikes, the deep red
       note on a clean strike, the thin broken one on a bad one, the red note again for the 109th); ui-card (both title
       cards), ui-beads (the strike counter: 108 beads that fill as the bell rings), ui-places (the planner's badges; the bell
       and the slip are the two games' HUD badges; the rising sun is the dawn card's)
   Not made yet (each shows by itself once tools/equinox-trip.py has cut it; until then the beat plays without it):
     CGs dawn-minji, dawn-jihoon (their sunrise picks), dawn-friends (the first photo of the year; Yukari / Akihiko / Hanni /
     Hyein / Yunjin picks), bell (striking the bell, after Solar's last strike), soba, kotatsu (the planner's two dorm
     places), fortune (the fortune stand, while the slips are read); Hanni / Hyein / Yunjin's bells sheets (portraits only;
     the walk-in and the sunrise rail just show Solar). Anyone else with no bells sheet: the portrait, as every trip.
   Art batch 240 (Dec 13; EQUINOX-ART-TODO 73H, the whole dorm): walk sheets for Yukari, Junpei, Fuuka, Aigis, Akihiko,
     Mitsuru and Shinjiro (the planner's walk-ins), bell sheets for Aigis and Mitsuru (the queue partner at the bell), fortune
     sheets for Aigis and Junpei (the fortune partner): all used by themselves (still() asks for any id). The S.E.E.S. sunrise
     picks (Yukari, Akihiko) have no fortune sheet: their portraits stand in.
   New lines (not in the demo) are marked NEW.
   Dec 28 2026 (Kat: "the trips are happening wayyyyy too fast"): every card waits for a click and every part opens on
   trips.js's fade and place / time card (`at`); the rare 109th's two timed lines wait for a click like every other line (the
   log still swings on its own clock). New stretches (all NEW, each line only if its speaker came; trips.js `beat`):
     12/31 late   eve + walkup (the steps through the graves, the count; not on the custom path: she's already up there)
                  bell + yard (half past one: the barrel fire, happy new year) + fortune
                  allnight (3 a.m., the bottom step: resolutions, one pick, no ♪, kept as picks.resolve)
     1/1   early  walk6 (the road to the bridge) + sunrise (the dorm's front hall, before the card)
   A special event: nothing here goes past holding hands or a lean. Lines carry `sfx`. */
(function () {
  'use strict';
  const D = window.EQX_TRIP_DATA = window.EQX_TRIP_DATA || {};
  const G = () => window.FemcGame;
  // is this background / CG cut (EQX_TRIPS.bells.bg | cg lists the slugs)? ask first, so nothing 404s
  const has = (k, slug) => ((((window.EQX_TRIPS || {}).bells || {})[k]) || []).includes(slug);
  const cgIf = (T, slug) => () => { if (has('cg', slug)) T.cg(`eqx-trip-bells-${slug}`); };
  const BG = n => `eqx-trip-bells-${n}`;
  const setBg = (T, n, f) => { T.setBg(T.F, n, f || null); };
  const CAST = ['haechan', 'jungwon', 'minji', 'jihoon', 'hanni', 'hyein', 'yunjin', 'yukari', 'junpei', 'fuuka', 'aigis', 'akihiko', 'mitsuru', 'ken', 'koromaru', 'shinjiro'];   // Shinjiro too (Kat, Dec 11: the whole dorm)
  const GND = T => `calc(100% - ${T.PHONE.matches ? 22 : 24}cqh)`;
  const SH = T => (T.PHONE.matches ? 24 : 34);
  const HE = { haechan: 1, jungwon: 1, jihoon: 1, junpei: 1, akihiko: 1, ken: 1, koromaru: 1, shinjiro: 1 };
  const he = id => (HE[id] ? 'he' : 'she'), his = id => (HE[id] ? 'his' : 'her');
  const cap = t => t.charAt(0).toUpperCase() + t.slice(1);
  // Solar spent 12/31's evening on a custom (customs.js: Haechan's roof, Jungwon's queue)? Then she has rung the year out.
  function custom() {
    const g = G(), S = g && g.S; if (!S || !S.spent) return null;
    const v = S.spent[`${S.day}-evening`] || '';
    const m = /^holiday:(haechan|jungwon)$/.exec(v);
    return m ? m[1] : null;
  }
  // who Solar is with tonight: the custom's host, or the one who queued with her, or whoever kept her the last hours
  function mate(T) {
    const s = T.st, p = s.plan || [];
    const m = s.picks.mate != null ? s.picks.mate : s.picks.custom || (p[1] && p[1].who) || (p[0] && p[0].who) || null;
    return m && T.came(m) ? m : null;
  }
  // a still figure off a bells sheet (no loop), or nothing when they don't have the sheet
  // (Dec 28, Kat: people too small for the backgrounds) o.near: on the near ground, bigger (the fortune stall's snow, the
  // bridge deck); the bell house keeps its own scale (its log, rope and bell are measured from Solar's height there)
  const NEAR = { h: 46, y: 11 };
  function still(T, L, id, b, i, x, o) {
    if (!T.sheet(id, b)) return null;
    o = o || {}; const D = o.near ? T.walkDims(NEAR) : null;
    return T.actor(L, id, b, x, D ? `calc(100% - ${D.y}cqh)` : GND(T), Object.assign({ h: D ? D.h : SH(T), i }, o));
  }

  /* ══ 12/31 late · the last hours (the planner) ══ */
  const PLAN = { title: 'New Year’s Eve · <span>the last hours</span>', sub: '12/31 · winter break', go: 'Up to the temple ›' /* NEW */, slots: [
    { k: '10 p.m.', q: 'Two hours left in the year. Where?' /* NEW (was 9 p.m., three hours: the evening slot is before this) */, places: [
      { n: 'Year-end soba', s: 'the dorm kitchen, steam', bg: 'eqx-iwatodaidorm-kitchen-night', ic: 0, cg: 'soba', dress: [0], who: ['akihiko', 'fuuka', 'ken', 'koromaru'], m: 'happy', lines: {
        akihiko: 'Akihiko makes the soba with an alarming amount of protein in it. Nobody complains out loud.',
        fuuka: 'Fuuka slurps the long noodles carefully so the year doesn’t break, and makes Solar do it properly too.',
        ken: 'Ken stays up past his bedtime for the first time all year and is incredibly serious about it.',
        koromaru: 'Koromaru gets one noodle. He considers it the best noodle of the year.', _: '' } },
      { n: 'The kotatsu', s: 'TV special, oranges, blankets', bg: 'eqx-dorm-kotatsu', ic: 1, cg: 'kotatsu', dress: [3], who: ['junpei', 'yukari', 'hanni', 'hyein'], m: 'happy', lines: {
        junpei: 'Junpei falls asleep under the kotatsu with an orange in each hand and wakes up for every countdown on TV.',
        yukari: 'Yukari peels Solar’s oranges for her, perfectly, in one spiral, as a flex.',
        hanni: 'Hanni keeps score on the singing contest and is furious about the results.',
        hyein: 'Hyein steals all the blankets and builds a fort under the table.', _: '' } },
      { n: 'The shrine stalls', s: 'amazake, lanterns, the crowd', bg: BG('stalls'), ic: 2, walk: { h: 56, y: 8, x: 40, gap: 13 }, dress: [1], who: ['haechan', 'jungwon', 'minji', 'jihoon', 'yunjin'], lines: {
        haechan: 'He buys two cups of sweet amazake and burns his tongue on the first sip, on purpose, so she’ll blow on hers.',
        jungwon: 'Jungwon’s family would be at a Seoul temple tonight. He says so once, and then makes sure she’s warm.',
        minji: 'Minji holds her place in the crowd with her elbows and saves Solar the best view of the lanterns.',
        jihoon: 'Jihoon wins a paper fortune cat at the ring toss and gives it to her without a word, like it’s nothing. It isn’t nothing.' /* NEW */,
        yunjin: 'Yunjin knows the man at the grilled-mochi stall somehow. They get four for the price of two and a song.' /* NEW */, _: '' } }] },
    { k: '11:30 p.m.', q: 'The temple’s ringing the bell. Who goes in line with her?', places: [
      { n: 'The temple line', s: 'cold, slow, lovely', bg: BG('line'), ic: 3, walk: { h: 58, y: 6, x: 50, gap: 12 }, who: ['haechan', 'jungwon', 'minji', 'jihoon', 'aigis', 'mitsuru', 'hanni', 'shinjiro'], m: 'neutral', lines: {
        haechan: 'In line he puts her cold hands in his coat pockets, with his own, and the line moves very slowly, and he doesn’t mind.',
        jungwon: 'Jungwon counts the strikes under his breath, very seriously, all the way up the line.',
        minji: 'Minji has brought a thermos and two paper cups and doesn’t mention it until they’re frozen. Then she’s a hero.' /* NEW */,
        jihoon: 'Jihoon reads every stone lantern’s name out loud on the way up, in a newsreader voice, until the old man in front of them laughs.' /* NEW */,
        aigis: 'Aigis asks why it’s a hundred and eight. Solar explains. Aigis thinks a long time. “I would like to ring the one for loneliness.”',
        mitsuru: 'Mitsuru waits in line like everyone else, for the first time in her life, she says, and seems to like it.',
        hanni: 'Hanni jumps up and down to stay warm and makes Solar jump too.',
        shinjiro: 'Shinjiro says the line is stupid and stands in it anyway, a step behind her, blocking the wind off the steps without ever saying that’s what he’s doing.' /* Kat, Dec 11: Shinjiro picks on his trips */, _: 'Solar queues on her own between strangers in good coats, and the cold makes everyone friendly.' /* NEW */ } }] }] };

  // the planner's dressing (newyear props: 0 soba bowl, 1 amazake cup, 3 mandarins) and its walk-ins (bells walk sheets)
  // (Dec 28) on a place with its own walk-in, the props stand on that ground at that scale
  function dressUp(T, cells, walk) {
    const old = T.F.querySelector('.bdress'); if (old) old.remove();
    const P = T.prop('newyear'); if (!P || !cells || !cells.length) return;
    const W0 = T.dyn(T.F, 'bdress'), D = walk && typeof walk === 'object' ? T.walkDims(walk) : null;
    cells.forEach((j, i) => T.cellEl(W0, P, j, `${(T.PHONE.matches ? 70 : 72) + i * 8}%`, D ? `calc(100% - ${D.y}cqh)` : GND(T), { h: D ? D.h : SH(T), s: 0.42, own: true }));
  }
  function eve(T, done) {
    const F = T.F, s = T.st, c = custom();
    setBg(T, BG('stalls'), 'brightness(.8)');
    T.card(F, { k: 'Equinox · 12/31 · New Year’s Eve', t: 'The 108 <span>bells</span>', p: 'The temple behind the station rings the old year out, one stroke at a time.' /* NEW */, art: T.uiSrc('ui-card') }, () => {
      if (c && T.came(c)) {
        // the custom already rang the year out with them: no planner, no queue; on to the fortune (NEW, every line)
        s.picks.custom = c; s.picks.mate = c; T.save();
        const L = c === 'haechan'
          ? [{ bg: 'eqx-iwatodaidorm-roof-night', k: '1/1 · 1:26 a.m.<small>The dorm roof</small>', t: 'The hundred and eighth has rung, late, and the city has its lights back. Nobody on the roof wants to go to bed.' }, // Dec 13 2026 (review) (by December the red hour is longer than an hour; matches Jungwon's path) · Dec 13 2026 (Kat's answers) (after the late hundred and eighth, ~1:22)
            { stand: { id: 'haechan', m: 'smirk' }, who: 'haechan', m: 'smirk', t: 'The temple does fortunes all night. And there’s a bridge with a view at six. I’m not sleeping anyway, so you’re not either.' },
            { stand: null, t: 'They take the empty bowls down, and their coats, and go.' }]
          : [{ bg: BG('line'), k: '1/1 · 1:24 a.m.<small>The temple gate</small>', t: 'The hundred and eighth has rung, late, and the queue has turned into a crowd going the other way. Jungwon doesn’t move to go with it.' }, // Dec 13 2026 (Kat's answers) (after the late hundred and eighth, ~1:22)
            { stand: { id: 'jungwon', m: 'happy' }, who: 'jungwon', m: 'happy', t: 'There’s a fortune stand by the bell house. It’s open all night. I checked the schedule.' },
            { stand: null, t: 'Of course he did. They go back up through the graves.' }];
        return T.scene(F, L, () => done({ custom: c }));
      }
      let stay = false;
      T.scene(F, [
        { k: '12/31 · 10 p.m.<small>Iwatodai Dorm</small>', t: 'Two hours left in the year. The temple behind the station starts ringing the bell at eleven, a hundred and eight times, and half the dorm is pulling on coats. Is Solar going?' /* NEW */,
          pick: [{ t: '(Coat, scarf, gloves. Go.)' }, { t: '(Bed. The year can end without her.)', fn: () => { stay = true; } }] }
      ], () => {
        if (stay) { s.declined = true; T.save(); return T.scene(F, [{ t: 'She falls asleep before eleven. Somewhere across the town the bell starts, and it comes into her dreams as somebody knocking, slowly, a long way off.' /* NEW */ }], () => done({ declined: true })); }
        const cfg = { title: PLAN.title, sub: PLAN.sub, go: PLAN.go,
          each: d => {
            T.cg(null); const o = F.querySelector('.walkers'); if (o) o.remove();
            const p = d.place || {};
            if (p.walk) T.walkIn(d); if (p.cg) cgIf(T, p.cg)(); dressUp(T, p.dress, p.walk);
          },
          slots: PLAN.slots.map(sl => Object.assign({}, sl, { places: sl.places.map(p => Object.assign({}, p, { who: p.who.filter(T.came), icon: T.icon(p.ic) })) })) };
        T.planner(F, cfg, out => {
          ['.walkers', '.bdress'].forEach(q => { const o = F.querySelector(q); if (o) o.remove(); }); T.cg(null);
          s.picks.mate = (out[1] && out[1].who) || null; T.save();
          done();
        });
      });
    }, 2800);
  }

  /* ══ NEW (Dec 28) · the stretches between ══ */
  function walkup(T, done) {
    if (T.st.picks.custom) return done();   // the custom path: they're at the gate already (eve's own lines)
    setBg(T, BG('line'), 'brightness(.6)');
    T.say([
      { k: '11:40 p.m.<small>The temple steps</small>', sfx: 'steps-snow', t: 'The steps go up through the graves, a paper lantern every third stone. Every stroke of the bell comes down the hill and through the chest, and then the quiet comes down after it.' },
      { who: 'junpei', m: 'neutral', t: 'How many’s that? I lost count at forty. I’ve been saying “forty” for half an hour.' },
      { who: 'fuuka', m: 'neutral', t: 'Ninety-one. …Ninety-two. One for each thing that weighs on a person. They ring them out so they don’t come with us.' },
      { who: 'ken', m: 'neutral', t: 'A hundred and eight is a lot of things to have wrong with you.' },
      { who: 'shinjiro', m: 'neutral', need: 'ken', t: 'It’s about right.' },
      { who: 'yukari', m: 'neutral', t: 'My feet are blocks. Actual blocks. I’m walking on two blocks.' },
      { who: 'akihiko', m: 'neutral', need: 'yukari', t: 'Jog in place. It’s free.' },
      { who: 'hyein', m: 'neutral', t: 'The old man in front of us has done this sixty years running. He told me. He says the trick is don’t think, and bend your knees.' },
      { who: 'yunjin', m: 'neutral', t: 'It’s a low D. Every time. A little flat by the end. I’ve been tuning to it all the way up.' },
      { who: 'mitsuru', m: 'serious', t: 'At midnight, stay on the steps, all of us, in sight of one another. It will come here as it comes everywhere.' },
      { who: 'haechan', m: 'smirk', t: 'You’re up after the old guy with the cane. Don’t let him show you up. He’s got form.' },
      { stand: null, t: 'Between strokes the hill is so quiet you can hear the snow land on the lanterns. (Solar counts the gaps.) Each one is a little longer than the last. Nobody else seems to be counting.' },
      { sfx: 'steps-wood', t: 'Ninety-eight. The monk holds the rope out to her with both hands, like something handed over a counter.' }
    ], () => done());
  }
  function yard(T, done) {
    setBg(T, BG('stalls'), 'brightness(.75)');
    T.say([
      { k: '1/1 · 1:30 a.m.<small>The temple yard</small>', sfx: 'steps-snow', t: 'The yard is all breath and paper cups. Somebody has lit a barrel fire by the gate. People who’ve never met are saying it to each other, bowing, laughing: happy new year.' },
      { who: 'hanni', m: 'happy', t: 'HAPPY NEW YEAR! I found you! I’ve said it to forty people! You’re forty-one, but you’re my favorite!' },
      { who: 'junpei', m: 'happy', t: 'New year, new Junpei. I’m going to study. …Who’s laughing? Is it all of you?' },
      { who: 'yukari', m: 'happy', need: 'junpei', t: 'It’s all of us.' },
      { who: 'akihiko', m: 'happy', t: 'First workout of the year’s done. On the steps. While you were all hugging.' },
      { sfx: 'clink', who: 'shinjiro', m: 'neutral', t: 'Amazake. Take it. It’s rice, it won’t kill you. …Happy new year. Whatever.' },
      { who: 'mitsuru', m: 'happy', t: 'I have attended a great many formal New Year receptions. I find I prefer a barrel fire.' },
      { who: 'ken', m: 'happy', t: 'I stayed awake! All the way to the end! …May I sit down now?' },
      { who: 'koromaru', m: 'happy', t: '(Somebody’s grandmother has tied a red and white cord around Koromaru’s neck. He wears it with terrible dignity.)' },
      { who: 'aigis', m: 'neutral', t: 'Everyone is saying the same sentence to everyone. I would like to say it also. Happy new year. It is pleasant to say.' },
      { who: 'fuuka', m: 'happy', t: 'All my messages from midnight just arrived at once. Sixty of them. My phone thinks it’s still last year.' },
      { who: 'minji', m: 'neutral', t: 'I got the whole yard at zero. Everybody’s mouths open. It’s a good frame. You’re in the middle of it.' },
      { who: 'jihoon', m: 'smirk', t: 'I’d make a resolution, but I’m already perfect, and it’d be greedy.' },
      { who: 'jungwon', m: 'happy', t: 'Happy new year. I’ve said it properly to everyone, in order of seniority. …You weren’t in the order. I was saving you.' },
      { who: 'haechan', m: 'smirk', need: 'jungwon', t: 'He’s got an order. Of course he has. Am I in the order, council?' },
      { who: 'jungwon', m: 'neutral', need: 'haechan', t: 'You’re last.' },
      { who: 'haechan', m: 'smirk', need: 'jungwon', t: 'Good. Big finish.' },
      { who: 'haechan', m: 'happy', not: 'jungwon', t: 'Happy new year, Sol. That’s two I’ve said it to you in person. I’m keeping count. I intend to run it up.' },
      { sfx: 'rattle', stand: null, t: 'By the bell house there’s a stand with a red box on it and a queue of people shaking it. First fortunes of the year.' }
    ], () => done());
  }
  const WARM = { // the bottom step, the one she's with (the one who queued first; trips.js `love`): a lean at most
    haechan: 'She’s lost a glove somewhere on the hill. Haechan gives her one of his without a word and keeps the bare hand in his own pocket, as if that had been the plan.',
    jungwon: 'Jungwon has taken off his scarf and put it around her, on top of her own, and tucked the ends in, and now sits very straight so she can lean on him without it being his idea.',
    minji: 'Minji sits one step up, behind her, and Solar leans back between her knees. Minji’s chin comes down on the top of her hat and stays.',
    jihoon: 'Jihoon has gone quiet, the way he does when he’s happy and hopes nobody will notice. His shoulder is against hers from the first can of coffee to the last.',
    akihiko: 'Akihiko stands, because he doesn’t sit, and somehow he’s between her and the wind every time it changes.',
    shinjiro: 'Shinjiro sits a step below her, so his back is against her shins and his coat is over her boots. He doesn’t turn around. He doesn’t move, either.' };
  function allnight(T, done) {
    const s = T.st, lv = T.love([mate(T)]);
    const res = (k, go) => ({ fn: () => { s.picks.resolve = k; T.save(); }, go: T.beat(go) });
    setBg(T, BG('stalls'), 'brightness(.5)');
    T.say([
      { k: '1/1 · 3 a.m.<small>The bottom step</small>', sfx: 'can', t: 'Three hours to sunrise is a long time and no time at all. They end up on the temple’s bottom step with canned coffee, watching the stallholders fold the night up and carry it to their vans.' },
      { who: 'junpei', m: 'neutral', t: '(Asleep sitting up, with his eyes half open.) …forty…' },
      { who: 'ken', m: 'neutral', stand: null, need: 'akihiko', t: 'Ken has gone to sleep standing against Akihiko’s side like a bicycle leaned on a wall. Akihiko hasn’t moved in twenty minutes.' },
      { who: 'hanni', m: 'happy', t: 'Resolutions! Go around! Mine’s to learn to whistle. I’ve tried every year. THIS is the year.' },
      { who: 'hyein', m: 'neutral', t: 'Mine’s to be taller.' },
      { who: 'yukari', m: 'neutral', need: 'hyein', t: 'That’s not— you can’t resolve that.' },
      { who: 'hyein', m: 'neutral', need: 'yukari', t: 'Watch me.' },
      { who: 'fuuka', m: 'neutral', t: 'Mine is to cook one thing that somebody finishes. Just one. The whole plate.' },
      { who: 'shinjiro', m: 'neutral', need: 'fuuka', t: '…I’ll show you one. Saturday. Don’t make it a thing.' },
      { who: 'yunjin', m: 'happy', t: 'Write one song I’m not embarrassed by in March. That’s all. It’s harder than it sounds.' },
      { who: 'mitsuru', m: 'neutral', t: 'To wait in more lines.' },
      { stand: null, t: 'Then they all look at Solar.', pick: [
        Object.assign({ t: 'To be here for the next one.' }, res('here', [{ sfx: 'clang', t: 'It comes out more plainly than she meant. For a second nobody says anything, and the last stall’s shutter comes down like a full stop.' },
          { who: 'haechan', m: 'neutral', t: 'You will be. I’ve decided. It’s handled.' }, { who: 'hanni', m: 'happy', not: 'haechan', t: 'You WILL be. I’ll drag you up these steps myself.' }])),
        Object.assign({ t: 'To say more things out loud.' }, res('aloud', [{ who: 'yukari', m: 'happy', t: 'Okay. Start now. Say one.' }, { t: '(Solar says she’s glad they’re all here.) It’s harder to say than it ought to be. Somebody bumps her shoulder, and that’s the whole reply, and it’s plenty.' }])),
        Object.assign({ t: '(Keep it to herself.)' }, res('', [{ who: 'junpei', m: 'neutral', t: '(Still asleep.) …boo…' }, { stand: null, t: 'If you say it, it doesn’t come true. Everyone knows that. (Solar holds on to it like a coin in a fist.)' }]))] },
      lv && WARM[lv] ? { stand: null, t: WARM[lv] } : null,
      { sfx: 'crack', stand: null, t: 'At half past five the sky over the harbor turns from black to something that isn’t, quite. Somebody says, “The bridge,” and everybody’s knees crack at once.' }
    ], () => done());
  }
  function walk6(T, done) {
    T.setBg(T.F, 'eqx-moonlightbridge-night', 'brightness(.8)');
    T.say([
      { k: '1/1 · 6:10 a.m.<small>The road to the bridge</small>', sfx: 'steps-concrete', t: 'The town is shut. Every door has its pine and its twist of straw rope, put up yesterday by people now asleep behind it. Their footsteps are the only ones on the whole street.' },
      { who: 'hanni', m: 'neutral', t: 'I can’t feel my face, and I’m so happy. Is that a thing? Can you be both?' },
      { who: 'akihiko', m: 'happy', t: 'I’ll meet you there. I’m going to run it. I want to see if I can beat the sun.' },
      { sfx: 'steps-snow', who: 'koromaru', m: 'happy', t: '(Koromaru trots ahead to the corner, looks back to count them, and trots on.)' },
      { who: 'jihoon', m: 'neutral', t: 'I’ve never been awake for this bit. The gray bit. It’s like the day hasn’t been given out yet.' },
      { who: 'haechan', m: 'neutral', t: 'First morning of the year, and you look like you fought the last one and won. It suits you.' },
      { stand: null, t: 'Then the road opens, and there’s the sea, flat and dark, and the bridge already lined rail to rail with people facing the same way, waiting.' }
    ], () => done());
  }

  /* ══ 12/31 late · the bell (joya no kane) ══ */
  // the bell house, measured from the bell (x in % of the frame's width plus cqh offsets, so a phone's narrow frame keeps
  // the log against the bell): the bell (bell prop 0, x1.5) hangs with its rim half Solar's height off the floor; the log
  // hangs at her head height and its striking end meets the bell's side; Solar stands at its back end with the rope.
  const BX = { bell: 70 };
  const FIGP = () => ((window.EQX_TRIPS || {}).fig || 493);
  function geo(T) {
    const sh = SH(T), g0 = T.PHONE.matches ? 22 : 24, kB = sh * 1.5 / FIGP(), kL = sh * 1.15 / FIGP(), L = 250 * kL;
    const bw = 299 * kB, bh = 445 * kB, rim = g0 + sh * 0.5;
    const x0 = `calc(${BX.bell}% - ${(bw / 2 + 0.62 * L).toFixed(2)}cqh)`;   // the log's centre at rest
    return { sh, g0, kL, L, bh, rim, x0, y0: g0 + sh * 0.95,
      ring: `calc(100% - ${(rim + bh * 0.5).toFixed(2)}cqh)`,
      solar: `calc(${BX.bell}% - ${(bw / 2 + 1.12 * L + sh * 0.1).toFixed(2)}cqh)`,
      mate: `calc(${BX.bell}% - ${(bw / 2 + 1.12 * L + sh * 0.68).toFixed(2)}cqh)`,
      rope: `calc(${BX.bell}% - ${(bw / 2 + 1.12 * L).toFixed(2)}cqh)` };
  }
  // the log on its two ropes (bell props 1 level, 2 drawn back, 3 striking). Kat drew the level log bigger than the swung
  // ones (406 px against ~250), so each cell gets its own size and is placed by its log's middle (measured on the trimmed
  // cells: cx, cy), moved along its swing (dx, dy in log lengths); the ropes run up into a dark beam, so their different
  // lengths don't show (the rig clips at the beam).
  const LOGC = { 1: { cx: 203, cy: 298, m: 0.62, dx: 0, dy: 0 }, 2: { cx: 123, cy: 279, m: 1, dx: -0.5, dy: -0.18 }, 3: { cx: 185, cy: 277, m: 1, dx: 0.15, dy: -0.04 } };
  function rig(T, B, BP) {
    const G0 = geo(T), top = G0.y0 + 185 * G0.kL;
    const R = T.el('div', 'lrig', '<i class="beam"></i>', B); R.style.top = `calc(100% - ${top.toFixed(2)}cqh)`;
    const bm = R.firstChild; bm.style.left = `calc(${G0.x0} - ${(G0.L * 1.1).toFixed(2)}cqh)`; bm.style.width = `${(G0.L * 2.2).toFixed(2)}cqh`;
    if (!BP) return { set() {}, el: R };
    const im = T.el('img', null, null, R); im.alt = ''; let cur = -1;
    for (let j = 1; j <= 3; j++) new Image().src = T.propSrc(BP, j);
    function set(i) {
      if (i === cur) return; cur = i; const P = LOGC[i], c = BP.e.c[i], k = G0.kL * P.m;
      im.src = T.propSrc(BP, i);
      im.style.height = `${(c[1] * k).toFixed(2)}cqh`;
      im.style.left = `calc(${G0.x0} + ${(P.dx * G0.L - P.cx * k).toFixed(2)}cqh)`;
      im.style.top = `${(top - G0.y0 + P.dy * G0.L - P.cy * k).toFixed(2)}cqh`;
    }
    set(1); return { set, el: R };
  }
  function bell(T, done) {
    if (T.st.picks.custom) return bellAfter(T, done);
    setBg(T, BG('belltower'), 'brightness(.55)');
    T.card(T.F, { k: '11:52 p.m. · Solar’s turn', t: 'Ring the <span>bell</span>', p: 'Hold to draw the log back. Let go at the top of the swing, inside the dashed band, for a deep note. Five strikes. Click, tap, Space or Enter.' /* NEW (keys named) */, art: T.uiSrc('ui-card') }, () => playBell(T, done), 3000);
  }
  // the counter: Kat's ring of 108 beads, the rung ones lit (a conic shade over the rest), the number in the middle
  function beads(T, B) {
    const src = T.uiSrc('ui-beads');
    const n = T.el('div', `beads${src ? ' art' : ''}`, `${src ? `<img src="${src}" alt="">` : '<i class="ring"></i>'}<i class="shade"></i><b>0</b><small>strikes</small>`, B);
    return (k, red, word) => {
      n.querySelector('b').textContent = k; n.querySelector('small').textContent = word != null ? word : 'strikes';
      n.style.setProperty('--p', `${Math.min(100, k / 108 * 100).toFixed(2)}%`); n.classList.toggle('red', !!red);
    };
  }
  function playBell(T, done) {
    const F = T.F, s = T.st, g = T.now(), m = mate(T), BP = T.prop('bell'), RG = T.prop('fx-ring');
    const B = T.dyn(F, 'bl');
    const MINE = 5, START = 98; // her five: 99, 101, 103, 105, 107; the line's between; the red hour at 107; the 108th after
    let count = START, mine = 0, clean = 0, holding = false, ht = 0, power = 0, busy = true, over = false;
    const setCount = beads(T, B);
    setCount(count);
    // the bell house (bell props: 0 the bell, 1 the log level, 2 drawn back, 3 striking, 4 the striped rope, 5 the bell shivering)
    const pine = T.prop('newyear');
    if (pine && !T.PHONE.matches) T.cellEl(B, pine, 5, '88%', GND(T), { h: SH(T), s: 0.55, own: true, cls: 'pine' });
    const G0 = geo(T);
    const bellEl = BP ? T.cellEl(B, BP, 0, `${BX.bell}%`, `calc(100% - ${G0.rim.toFixed(2)}cqh)`, { h: SH(T), s: 1.5, own: true, cls: 'bbell' }) : null;
    const logEl = BP ? rig(T, B, BP) : null;
    // the drawn stand-in (the demo's) when the props aren't cut
    if (!BP) B.insertAdjacentHTML('beforeend', '<i class="roof"></i><div class="dbell"><i></i></div><i class="dlog"></i>');
    const dbell = B.querySelector('.dbell'), dlog = B.querySelector('.dlog');
    const me = still(T, B, 'solar', 'bell', 0, G0.solar, { cls: 'me' });
    const mo = m && !T.PHONE.matches ? still(T, B, m, 'bell', 5, G0.mate) : null;
    const who = (!mo && m) ? T.el('i', 'who', null, B) : null;
    if (who) who.style.backgroundImage = `url(${T.face(m, 'happy')})`;
    const pw = T.el('div', 'pw', '<i class="band"></i><i class="lv"></i>', B), lv = pw.querySelector('.lv');
    const badge = T.icon(3);
    const hud = T.dyn(F, 'hud', `<span class="t">${badge ? `<img class="hb" src="${badge}" alt="">` : ''}Joya no kane<small>Hold, then let go in the band${m ? ` · with ${T.name(m)}` : ''}</small></span><span class="s"><b data-bm>0</b><small>/ ${MINE} strikes</small></span>`);
    function logPose(i) { if (logEl) logEl.set(i); else if (dlog) dlog.style.transform = i === 2 ? `translateX(${(-power * 10).toFixed(1)}cqw)` : i === 3 ? 'translateX(6cqw)' : 'translateX(0)'; }
    function ring(kind) {
      // the sound (fx-ring: 0-2 small rings opening, 3 wide faint, 4 thick red deep note, 5 thin broken white note)
      const y = G0.ring, x = `${BX.bell}%`;
      if (RG) {
        if (kind === 'deep') { T.burst(B, 'fx-ring', 0, 2, x, y, { h: SH(T), s: 1.6, mid: true, cls: 'rg' }); T.later(240, () => T.burst(B, 'fx-ring', 4, 4, x, y, { h: SH(T), s: 1.8, mid: true, cls: 'rg deep' })); }
        else if (kind === 'thin') T.burst(B, 'fx-ring', 5, 5, x, y, { h: SH(T), s: 1.5, mid: true, cls: 'rg' });
        else if (kind === 'red') T.burst(B, 'fx-ring', 4, 4, x, y, { h: SH(T), s: 2.4, mid: true, cls: 'rg deep red' });
        else T.burst(B, 'fx-ring', 3, 3, x, y, { h: SH(T), s: 1.5, mid: true, cls: 'rg' });
      } else {
        const w = T.el('i', `wave ${kind}`, null, B); setTimeout(() => w.remove(), 1600);
      }
      if (bellEl) { bellEl.set(5); T.later(700, () => bellEl.set(0)); }
      if (dbell) { dbell.classList.remove('ring'); void dbell.offsetWidth; dbell.classList.add('ring'); }
      if (!T.RM.matches) { B.classList.remove('hum'); void B.offsetWidth; B.classList.add('hum'); }
    }
    function strike(kind, cb, red) {
      busy = true; logPose(3);
      T.later(120, () => {
        if (!T.alive(g)) return;
        ring(kind); T.fx(F, 'shake'); logPose(1);
        count++; setCount(count, red, count === 108 ? 'the year is out' : count > 108 ? '' : null);
        if (cb) cb();
      });
    }
    // the line's strikes between hers: Solar steps back and blows on her hands, the next person's pull swings the log
    function others(n, cb) {
      if (n <= 0) { cb(); return; }
      if (me) me.show(5); if (mo) mo.show(5);
      T.later(700, () => { logPose(2); T.later(650, () => strike('', () => T.later(380, () => others(n - 1, cb)))); });
    }
    function yourTurn() { busy = false; if (me) me.show(0); if (mo) mo.show(4); T.toast(F, mine ? 'Your turn' : 'Take the rope', true); }
    function down() { if (!T.alive(g) || busy || over || mine >= MINE || holding) return; holding = true; ht = 0; if (me) me.show(1); }
    function up() {
      if (!holding || !T.alive(g)) return; holding = false;
      const ok = power >= 0.8 && power <= 0.98; if (ok) clean++;
      T.toast(F, ok ? 'Deep and clean' : power < 0.8 ? 'Thin' : 'Clunk', !ok);
      if (me) me.show(2);
      strike(ok ? 'deep' : 'thin', () => {
        mine++; hud.querySelector('[data-bm]').textContent = mine; lv.style.height = '0';
        T.later(500, () => { if (me) me.show(3); });   // the deep bow after each strike
        if (mine >= MINE) { T.later(1300, () => midnight(false)); return; }
        T.later(1200, () => others(1, yourTurn));
      });
      power = 0;
    }
    B.addEventListener('pointerdown', down);
    const offUp = () => up(); window.addEventListener('pointerup', offUp); window.addEventListener('pointercancel', offUp);
    T.onKey(e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); down(); } });
    T.onKey(e => { if (e.key === ' ' || e.key === 'Enter') up(); }, true);
    T.skippable(() => { if (over) return; holding = false; count = 107; setCount(count); mine = MINE; midnight(true); });
    T.loop(dt => {
      if (over || !B.isConnected) return false;
      if (holding) {
        ht += dt; power = Math.max(0, Math.sin(Math.min(Math.PI, ht / (T.RM.matches ? 1.9 : 1.3) * Math.PI / 2)));
        lv.style.height = `${(power * 100).toFixed(1)}%`;
        if (logEl) logEl.set(power > 0.35 ? 2 : 1); else logPose(2);
        if (ht > 2.8) up();   // held far past the top: it swings anyway (a clunk)
      }
    });
    T.later(500, yourTurn);   // her first is the 99th

    // the 107th, the red hour, the 108th; rare: the 109th
    function midnight(skipped) {
      if (over) return; over = true; busy = true; T.skippable(null);
      window.removeEventListener('pointerup', offUp); window.removeEventListener('pointercancel', offUp);
      pw.remove();
      s.picks.clean = skipped ? 0 : clean; T.save();
      if (m && clean >= 4 && !skipped) T.bond(m, 1);
      const mN = m ? T.name(m) : '';
      const L = [];
      L.push(cgIf(T, 'bell'), { t: skipped ? 'Solar swings the log without thinking about the band at all, five times, and the bell doesn’t mind.' /* NEW */
        : clean >= 4 ? 'Five strikes, and the last one is the deepest. The sound goes out over the graves and the roofs and the station and keeps going.' /* NEW */
          : 'Five strikes, a couple of them thin. The bell doesn’t judge. The bell has heard worse, from monks.' /* NEW */ }, () => T.cg(null));
      // the red hour (customs.js canon: it stops the bell at the hundred and seventh)
      L.push(() => { F.classList.add('eer', 'redart'); setBg(T, BG('belltower-red')); if (me) me.show(4); },
        { sfx: 'glitch', k: '12:00 a.m.', t: 'Her fifth stroke is the hundred and seventh, and its hum doesn’t end. The clock over the temple office stops. The sky goes the color it goes, and the queue down the hill is a line of coffins in the snow.' /* NEW */, red: true }, // Dec 13 2026 (Kat's answers) (American spelling)
        m === 'haechan' ? { stand: { id: 'haechan', m: 'smirk' }, who: 'haechan', m: 'smirk', t: 'Of course. The one year I queue for something.' /* NEW */ }
          : m === 'jungwon' ? { stand: { id: 'jungwon', m: 'neutral' }, who: 'jungwon', m: 'neutral', t: 'One more. It owes us one more. We’ll wait.' /* NEW */ }
            : m ? { t: `${mN} is still beside her, breathing on ${his(m)} hands, watching the bell like it owes them something.` /* NEW */ }
              : { t: 'Solar waits on the bell-house steps with the rope still warm in her gloves. The hum goes on, and on, and doesn’t end.' /* NEW */ },
        { stand: null, t: 'They wait the hour out on the steps. Nobody but the house is awake to.' /* NEW */ }, // Dec 13 2026 (Kat's answers) (the household is awake in the red)
        () => { F.classList.remove('eer', 'redart'); setBg(T, BG('belltower'), 'brightness(.55)'); },
        () => { logPose(2); T.later(700, () => strike('deep')); T.fx(F, 'flash'); },
        { sfx: 'bell', k: '1/1 · 1:22 a.m.', t: 'The hour lets the world go, and the monk, who doesn’t know he stopped, swings the hundred and eighth. All down the hill a crowd that never noticed the gap counts zero, and the whole temple yard says it at once: Happy New Year.' /* NEW (the demo's line, after the red hour) */ }); // Dec 13 2026 (Kat's answers) (the December hour runs ~80 minutes)
      const HNY = { haechan: `Five for five. ${clean >= 4 ? 'Show-off.' : 'Mine would’ve been louder.'} Happy new year.`, jungwon: 'A hundred and eight. I counted every one. Happy new year, Solar.',
        aigis: 'The one for loneliness was yours. I listened. It was very loud. Happy new year.', mitsuru: 'Happy new year. I’m glad I waited in line.', hanni: 'HAPPY NEW YEAR! I’m so cold! I love you! I’m so cold!',
        minji: 'Happy new year. ...I filmed your last one. Don’t ask to see it yet.' /* NEW */, jihoon: 'Happy new year. That’s a hundred and eight things you don’t want any more. Feels lighter, right?' /* NEW */ };
      if (m) L.push({ stand: { id: m, m: m === 'haechan' ? 'smirk' : 'happy' }, who: m, m: m === 'haechan' ? 'smirk' : 'happy', t: HNY[m] || 'Happy new year.' }, { stand: null });
      if (T.eer) L.push(...the109(T, B, () => strike('red', null, true), logPose, BP));
      T.scene(F, L, () => { hud.remove(); if (B.isConnected) B.remove(); done({ won: clean >= 3, grade: skipped ? 'C' : clean >= 4 ? 'A' : clean >= 2 ? 'B' : 'C', clean }); });
    }
  }
  // rare: the log swings on its own (the demo's, with Kat's bell-tower-red and the 109 CG). strike109 rings it; logPose
  // draws it back; BP: the bell props (the rope, left hanging still).
  function the109(T, B, strike109, logPose, BP) {
    const F = T.F;
    return [
      { sfx: 'steps-snow', t: 'The crowd starts down the steps, laughing, stamping the cold out of their feet. Solar looks back at the bell tower once.' },
      () => {
        F.classList.add('eer', 'redart'); setBg(T, BG('belltower-red'));
        // the striped rope (bell prop 4) hanging from the log's back end, still
        if (BP && B && B.isConnected && !B.querySelector('.rope')) { const G0 = geo(T), c = BP.e.c[4]; T.cellEl(B, BP, 4, G0.rope, `calc(100% - ${G0.y0.toFixed(2)}cqh)`, { h: G0.sh, s: 0.95, ax: c[2] + c[0] / 2, ay: c[3], cls: 'rope' }); }
        logPose(2); T.later(T.RM.matches ? 150 : 1700, () => { strike109(); T.fx(F, 'redflash'); });
      },
      { sfx: ['creak', 'bell'], t: 'The log draws back on its own. Nobody is on the rope. The rope isn’t moving.', red: true },
      cgIf(T, '109'),
      { t: 'One hundred and nine.', red: true },
      { t: 'Nobody else turns round. The crowd is still cheering the hundred and eighth. The monk at the gate is sweeping snow and doesn’t look up.' /* NEW (split from the demo's) */ },
      () => { T.cg(null); F.classList.remove('eer', 'redart'); },
      { t: 'When Solar asks him later, he smiles: “Only a hundred and eight, miss. Always a hundred and eight.”' }
    ];
  }
  // the custom path: she rang the year out on Haechan's roof or in Jungwon's queue. No game; the rare 109th still comes.
  function bellAfter(T, done) {
    const F = T.F;
    setBg(T, BG('belltower'), 'brightness(.6)');
    if (!T.eer) return done({ custom: true });
    const B = T.dyn(F, 'bl calm'), BP = T.prop('bell'), G0 = geo(T);
    if (BP) T.cellEl(B, BP, 0, `${BX.bell}%`, `calc(100% - ${G0.rim.toFixed(2)}cqh)`, { h: SH(T), s: 1.5, own: true, cls: 'bbell' });
    const logEl = BP ? rig(T, B, BP) : null;
    const pose = i => { if (logEl) logEl.set(i); };
    const ring = () => { pose(3); T.later(140, () => { pose(1); if (T.prop('fx-ring')) T.burst(B, 'fx-ring', 4, 4, `${BX.bell}%`, G0.ring, { h: SH(T), s: 2.4, mid: true, cls: 'rg deep red' }); T.fx(F, 'shake'); }); };
    T.scene(F, [{ k: '1/1 · 1:32 a.m.<small>The bell house</small>', t: 'The yard is still full, the bell house roped off now, the monks gone in. On the way past it to the fortune stand everyone is talking about the year that’s coming.' /* NEW */ }] // Dec 13 2026 (Kat's answers) (after the bell)
      .concat(the109(T, B, ring, pose, BP)), () => { if (B.isConnected) B.remove(); done({ custom: true }); });
  }

  /* ══ 1/1 small hours · the first fortune ══ */
  const FORT = [
    { k: 'great', n: 'Great blessing', r: 'Daikichi', wish: 'It comes true, but not the way you asked.', love: 'The one you’re thinking of is thinking of you.', travel: 'Go. Come back.', lost: 'It was in a coat pocket all along.' },
    { k: 'blessing', n: 'Blessing', r: 'Kichi', wish: 'Half of it. The better half.', love: 'Say it plainly.', travel: 'Pleasant, if you leave early.', lost: 'Ask someone younger.' },
    { k: 'small', n: 'Small blessing', r: 'Shōkichi', wish: 'Later than you want.', love: 'Patience suits you.', travel: 'Pack an umbrella.', lost: 'Found by someone else.' },
    { k: 'curse', n: 'Curse', r: 'Kyō', wish: 'Not this year.', love: 'Someone is not saying something.', travel: 'Stay where the lights are.', lost: 'Some things should stay lost.', bad: 1 }];
  function fortune(T, done) {
    setBg(T, BG('omikuji'), 'brightness(.62)');
    T.card(T.F, { k: '1/1 · 1:40 a.m. · the first visit of the year', t: 'First <span>fortune</span>', p: 'Shake the box until a stick falls out. Click, tap, Space or Enter.' /* NEW (keys named) */ }, () => playOm(T, done), 2400); // Dec 13 2026 (Kat's answers) (shifted past the bell)
  }
  function playOm(T, done) {
    const F = T.F, s = T.st, g = T.now(), OM = T.prop('omikuji'), NY = T.prop('newyear'), m = mate(T);
    const O = T.dyn(F, 'om');
    const badge = T.icon(4);
    const hud = T.dyn(F, 'hud', `<span class="t">${badge ? `<img class="hb" src="${badge}" alt="">` : ''}O-mikuji<small>Shake the box · read the slip</small></span><span class="s"><b data-sk>0</b><small>/ 8 shakes</small></span>`);
    // the rack: the rope of slips (omikuji prop 6) across the right, or the demo's drawn one
    if (OM) T.cellEl(O, OM, 5, T.PHONE.matches ? '74%' : '78%', T.PHONE.matches ? '34%' : '36%', { h: SH(T), s: 1.2, own: true, cls: 'rack' }); else T.el('i', 'drack', null, O);
    const me = still(T, O, 'solar', 'fortune', 0, T.PHONE.matches ? '30%' : '34%', { cls: 'me', near: 1 });
    const mo = m ? still(T, O, m, 'fortune', 0, T.PHONE.matches ? '12%' : '20%', { near: 1 }) : null;
    const box = T.el('button', `box${OM ? ' art' : ''}`, '', O); box.type = 'button'; box.setAttribute('aria-label', 'Shake the fortune box');
    if (OM) T.cellEl(box, OM, 0, '50%', '100%', { h: SH(T), s: 0.9, own: true });
    const stick = T.el('i', `stick${OM ? ' art' : ''}`, '<b></b>', O);
    if (OM) T.cellEl(stick, OM, 1, '50%', '100%', { h: SH(T), s: 0.5, own: true });
    const tap = T.el('span', 'tap', 'Shake · 0 / 8', O);
    let shakes = 0, drawn = false, fin = false;
    function shake() {
      if (drawn || !T.alive(g)) return; shakes++;
      box.classList.remove('sh1', 'sh2'); void box.offsetWidth; box.classList.add(`sh${shakes % 2 + 1}`);
      if (me) { me.el.classList.remove('wob'); void me.el.offsetWidth; me.el.classList.add('wob'); }
      if (mo && shakes === 3) mo.show(0);
      tap.textContent = `Shake · ${shakes} / 8`; hud.querySelector('[data-sk]').textContent = shakes;
      if (shakes >= 8) draw();
    }
    box.addEventListener('click', e => { e.stopPropagation(); shake(); });
    O.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; shake(); });
    T.onKey(e => { if (drawn) return; if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); shake(); } });
    T.skippable(() => { if (fin) return; if (!drawn) { shakes = 8; draw(); } });
    function draw() {
      drawn = true; const n = 1 + Math.floor(Math.random() * 100), f = FORT[Math.random() < 0.18 ? 3 : Math.floor(Math.random() * 3)];
      stick.querySelector('b').textContent = n; stick.classList.add('out'); tap.textContent = `Stick no. ${n}`;
      if (me) me.show(1); if (mo) mo.show(1);
      T.later(900, () => {
        if (!T.alive(g)) return;
        if (me) me.show(f.bad ? 3 : 2); if (mo) mo.show(2);
        cgIf(T, 'fortune')();
        const sl = T.el('div', 'slip', `<h4><small>No. ${n} · ${f.r}</small>${f.n}</h4><p><b>Wish</b>${f.wish}</p><p><b>Love</b>${f.love}</p><p><b>Travel</b>${f.travel}</p><p><b>Lost things</b>${f.lost}</p>` +
          (f.bad ? '<button type="button" class="fb" data-tie>Tie it to the rope</button>' : '<button type="button" class="fb" data-keep>Keep it in her wallet</button>'), O);
        const btn = sl.querySelector('button'); if (btn) btn.focus({ preventScroll: true });
        sl.addEventListener('click', e => {
          const b = e.target.closest('button'); if (!b || fin) return; e.stopPropagation(); fin = true; T.skippable(null);
          T.cg(null);
          sl.classList.add('tied');
          if (b.hasAttribute('data-tie')) {
            T.toast(F, 'Left at the temple', true); if (me) me.show(4);
            if (OM) T.cellEl(O, OM, 4, T.PHONE.matches ? '74%' : '78%', T.PHONE.matches ? '40%' : '42%', { h: SH(T), s: 0.5, own: true, cls: 'knot' });
          } else {
            T.toast(F, 'Kept', true);
            if (f.k === 'great' && NY) T.cellEl(O, NY, 4, T.PHONE.matches ? '50%' : '54%', GND(T), { h: SH(T), s: 0.7, own: true, cls: 'arrow' });
          }
          T.later(1100, () => end(f, n));
        });
        T.skippable(() => { const b2 = sl.querySelector('button'); if (b2) b2.click(); });
      });
    }
    function end(f, n) {
      s.picks.fortune = f.k; s.picks.stick = n; T.save(); T.flag(`trip.bells.fortune-${f.k}`);
      // the reaction: whoever kept her the last hours (the demo's: plan[0]), else whoever she's with tonight
      const p0 = (s.plan || [])[0], w = (p0 && p0.who && T.came(p0.who)) ? p0.who : m || T.only(['hanni'], ['yukari', 'junpei', 'hyein'])[0] || null;
      const L = [];
      if (f.k === 'great') L.push({ sfx: 'coins', t: 'A great blessing, on the first night of the year. She buys an arrow charm at the stall to go with it, because you don’t waste luck like that.' /* NEW */ });
      if (w) {
        const SAY = { /* NEW (the demo had one bad / one good line, Hanni's) */
          haechan: f.bad ? 'Tie it up. Tighter. Okay, now it’s the temple’s problem. Mine says “great blessing,” by the way. I’ll share.' : 'Mine says “stay where the lights are.” I’m reading that as “stay near you.” I’m a very literal person.',
          jungwon: f.bad ? 'It’s only a forecast. Forecasts are wrong all the time. I read the weather ones every day, so I’d know.' : 'Mine says “say it plainly.” ...I’ll think about how to do that.',
          minji: f.bad ? 'Good. Now the bad one’s used up. The rest of the year has to be better. That’s statistics.' : 'Mine says “found by someone else.” I don’t know what I lost. Now I’m worried.',
          jihoon: f.bad ? 'Curse? On day one? That’s honestly impressive. Tie it on with mine, I got a small one, they can cancel out.' : 'Mine says “go, come back.” That’s just a description of every trip I’ve ever taken.',
          hanni: f.bad ? 'A CURSE? On the first day? Tie it up, tie it up, it doesn’t count if you tie it.' : 'Mine says “stay where the lights are.” What does that even mean? Swap?',
          junpei: f.bad ? 'Hey, me too! Twins! Cursed twins! ...Should we be laughing?' : 'Mine says “patience suits you.” Patience has never once suited me. This box is broken.',
          yukari: f.bad ? 'It’s paper. Tie it up and forget it. We’re having a good year whether it likes it or not.' : 'Mine says “ask someone younger.” Ken. I guess I’m asking Ken.',
          aigis: f.bad ? 'I will tie mine beside yours. Then yours will not be alone up there.' : 'Mine says “the one you’re thinking of is thinking of you.” I am thinking of you now. So it is true.',
          akihiko: f.bad ? 'A curse is just a handicap. You train harder.' : 'Mine says “pack an umbrella.” I never carry one. I’ll outrun it.',
          mitsuru: f.bad ? 'Tie it neatly. Small things, done properly, change more than you think.' : 'Mine says “wait.” I have never been good at that one.',
          fuuka: f.bad ? 'Tie it high, where the wind gets it. That’s what my grandmother did.' : 'Mine says “later than you want.” That’s fine. I’m patient.',
          hyein: f.bad ? 'Curse is a rare drop, actually. Statistically, you’re lucky.' : 'Mine’s a small blessing. Small blessing is underrated. It’s the B-tier of blessings.',
          yunjin: f.bad ? 'Sing it something. My grandmother said bad luck can’t stand music.' : 'Mine says “go, come back.” That’s a song title. I’m writing it.',
          ken: f.bad ? 'You tie it and it stays here. The priest said. So it can’t follow you home.' : 'Mine says great blessing! ...I think. The writing’s very old.',
          koromaru: f.bad ? '(Koromaru sniffs the slip, sneezes, and looks at Solar as if to say it’s handled.)' : '(Koromaru sits by her feet as if he had drawn the good one himself.)' };
        L.push({ stand: { id: w, m: f.bad ? 'surprised' : 'happy' }, who: w === 'koromaru' ? undefined : w, m: f.bad ? 'surprised' : 'happy', t: SAY[w] || 'Happy new year.' }, { stand: null });
      }
      L.push({ t: 'Nobody goes back to the dorm. Somebody says the bridge, for the sun, and nobody says no.' /* NEW */ });
      T.scene(F, L, () => { hud.remove(); if (O.isConnected) O.remove(); done({ won: !f.bad, grade: f.bad ? 'C' : f.k === 'great' ? 'A' : 'B', fortune: f.k }); });
    }
  }

  /* ══ 1/1 early · the first sunrise ══ */
  const DAWN = {
    haechan: [{ who: 'haechan', m: 'neutral', t: 'First sunrise of the year. You’re supposed to wish on it.' }, { who: 'solar', m: 'happy', t: 'What did you wish?' },
      { who: 'haechan', m: 'smirk', t: 'Same as last year. Still working on it.' }, { t: 'He doesn’t look at the sun once. He looks at her. She pretends not to notice, the whole time.' }],
    jungwon: [{ who: 'jungwon', m: 'happy', t: 'At home we’d eat tteokguk now. It makes you a year older.' }, { t: 'He’s brought two cups of instant soup in his coat. “Close enough,” he says, and they’re both a year older.' }],
    minji: [{ who: 'minji', m: 'neutral', t: '…It’s red.' }, { who: 'solar', m: 'neutral', t: 'It’s always red at first.' }, { t: 'Minji watches until it’s gold, and then nods, as if it passed.' }],
    jihoon: [{ who: 'jihoon', m: 'neutral', t: 'I always miss this. Every year. I fall asleep at four and wake up at noon.' } /* NEW */, { who: 'jihoon', m: 'happy', t: 'This year I had a reason to stay up.' } /* NEW */,
      { t: 'The sun comes up into his blond hair and he doesn’t take a single picture of it. He just watches, next to her, the whole way up.' } /* NEW */],
    yukari: [{ who: 'yukari', m: 'happy', t: 'Okay, everyone, photo! First photo of the year! Solar, stand in the light!' }, { t: 'It comes out blurry and orange and perfect, and it’s the first thing in the album for January.' }],
    akihiko: [{ who: 'akihiko', m: 'happy', t: 'I ran here. From the temple. I wanted to see if I could beat the sun.' }, { t: 'He beat the sun. He is unbearably proud of it.' }],
    hanni: [{ who: 'hanni', m: 'happy', t: 'I’ve never seen one. A first sunrise. I always meant to.' } /* NEW */, { t: 'She holds Solar’s arm with both hands and doesn’t say anything else, which, for Hanni, is the loudest thing she can do.' } /* NEW */],
    hyein: [{ who: 'hyein', m: 'happy', t: 'Ranking it now. First sunrise: S. The bridge: A, it’s cold. You: S, obviously.' } /* NEW */, { t: 'She falls asleep standing up against the rail and Solar holds her up until the sun’s clear of the sea.' } /* NEW */],
    yunjin: [{ who: 'yunjin', m: 'happy', t: 'In Seoul we’d all go up a mountain for this. A bridge is fine. A bridge is a flat mountain.' } /* NEW */, { t: 'She sings something under her breath while it comes up, low, only for the two of them.' } /* NEW */]
  };
  const DAWN_CG = { haechan: 'dawn-haechan', jungwon: 'dawn-jungwon', minji: 'dawn-minji', jihoon: 'dawn-jihoon', yukari: 'dawn-friends', akihiko: 'dawn-friends', hanni: 'dawn-friends', hyein: 'dawn-friends', yunjin: 'dawn-friends' };
  const DAWN_CLOSE = { /* NEW: when dating them (one closer line, never past holding hands or a lean) */
    haechan: 'When the sun clears the water he takes her gloved hand and puts it in his coat pocket with his, and leaves it there.',
    jungwon: 'He finishes his soup, and then, very carefully, leans his head on hers, and they watch the rest of it like that.',
    minji: 'Minji’s hand finds Solar’s on the cold rail and stays on top of it, warming it, all the way to gold.',
    jihoon: 'At the end he puts his arm round her shoulders, casually, like it’s the cold, and both of them know it isn’t.' };
  function sunrise(T, done) {
    const F = T.F, s = T.st, g = T.now();
    setBg(T, BG('sunrise'));
    T.card(F, { k: '1/1 · 6:40 a.m.', t: 'First <span>sunrise</span>', p: 'Nobody slept. The bridge is lined with people facing the sea.', art: T.uiSrc('ui-card') }, () => {
      const L = T.dyn(F, 'sfp');
      // the sun comes up on the left of Kat's bridge, so both turn to it (the sheets face right: mirrored)
      const me = still(T, L, 'solar', 'fortune', 5, T.PHONE.matches ? '38%' : '40%', { left: true, near: 1 });
      const list = Object.keys(DAWN).filter(T.came);
      const lead = list.indexOf(mate(T)); if (lead > 0) list.unshift(list.splice(lead, 1)[0]);
      let pal = null;
      const show = w => () => { pal = still(T, L, w, 'fortune', 5, T.PHONE.matches ? '60%' : '55%', { left: true, near: 1 }); };
      // Haechan, when it isn't him: witty, never hurt (NEW)
      const HX = [{ stand: { id: 'haechan', m: 'smirk' }, who: 'haechan', m: 'smirk', t: 'First sunrise, and you’re not standing next to me. Bold. I’ll allow it. The sun’s still mine.' }, { stand: null }];
      const pick = list.map(w => ({ t: T.name(w), fn: () => { s.picks.dawn = w; T.bond(w, 2); if (T.dating(w)) T.bond(w, 1); T.save(); },
        go: [show(w), { stand: { id: w, m: 'happy' } }].concat(DAWN[w], [{ stand: null }, () => { if (has('cg', DAWN_CG[w])) L.innerHTML = ''; }, cgIf(T, DAWN_CG[w])],
          T.dating(w) && DAWN_CLOSE[w] ? [{ t: DAWN_CLOSE[w] }] : [], [() => T.cg(null)], w !== 'haechan' && T.came('haechan') ? HX : []) }));
      const lines = [{ k: '1/1 · 6:51 a.m.<small>Moonlight Bridge</small>', t: pick.length ? 'The sea goes from black to gray to red. Who is she standing next to?' : 'The sea goes from black to gray to red, and Solar watches it come up on her own, her chin in her scarf, the year brand new.' /* NEW (alone) */, pick: pick.length ? pick : undefined }]; // Dec 13 2026 (Kat's answers) (American spelling)
      // the first photo of the year (CG5 dawn-friends, when it's cut; a flash meanwhile) (NEW)
      if (['yukari', 'hanni', 'hyein', 'akihiko', 'yunjin'].some(T.came))
        lines.push(() => T.fx(F, 'flash'), { sfx: 'click', t: T.came('yukari') ? 'Yukari makes everyone squeeze in for the first photo of the year, the sun right behind them. Half of them blink.' : 'Somebody holds a phone up for the first photo of the year, the sun right behind them. Half of them blink.' }, () => { if (s.picks.dawn !== 'yukari' && !(DAWN_CG[s.picks.dawn] === 'dawn-friends')) cgIf(T, 'dawn-friends')(); }, { t: 'It’s the first thing in the album for January.' }, () => T.cg(null));
      if (T.eer) lines.push({ t: 'On the way home they pass the temple. The bell house is roped off. On the log, at the height of a hand, the snow has been wiped away in one long stripe.' /* NEW */ });
      lines.push({ t: 'They walk home in the new light, tired to the bone, through a town that hasn’t woken up yet. It feels like theirs.' });
      // NEW (Dec 28): the dorm's front hall, before the card
      lines.push({ bg: 'eqx-iwatodaidorm-front-winter', sfx: 'door-open', t: 'At the dorm the shoes come off in a heap in the hall, and nobody makes it up the stairs. The lounge fills with coats that still have people in them.' },
        { t: '(Solar shuts her eyes on the couch, between two people already asleep.) The first sleep of the year takes all of them at once, like a hand closing.' });
      // the bridge's actors are cleared when a CG covers them; Solar comes back for the walk home
      T.scene(F, lines, () => {
        if (!T.alive(g)) return; if (L.isConnected) L.remove();
        T.card(F, { k: 'Event complete', t: 'Happy new <span>year</span>', p: 'One hundred and eight, and a sunrise.' /* NEW */ }, () => done(), 3000);
      });
      void me; void pal;
    }, 2400);
  }

  D.bells = {
    id: 'bells', title: 'The 108 bells', place: 'Iwatodai · the temple', music: 'trip', bg: BG('belltower'),
    // 12/31 late and 1/1 early only (trips.js `only`): the rest of both days is the customs', the holidays' and the story's
    cal: { from: '12/31', to: '1/1', place: 'The 108 bells', slots: ['early', 'after', 'evening', 'late'], only: { '12/31': ['late'], '1/1': ['early'] },
      note: 'New Year’s Eve at the temple: the bell rings a hundred and eight times, then the first fortune and the first sunrise.' /* NEW */ },
    cast: CAST,
    days: { '12/31': { late: ['eve', 'walkup', 'bell', 'yard', 'fortune', 'allnight'] }, '1/1': { early: ['walk6', 'sunrise'] } },
    at: { // (Dec 28) where and when each part is (trips.js: a fade to black, this card, a click); bell, fortune and sunrise open on their own cards
      walkup: T => (T.st.picks.custom ? null : { k: '11:40 p.m.', t: 'The temple <span>steps</span>' }),
      yard: { k: '1/1 · 1:30 a.m.', t: 'Happy new <span>year</span>' },
      allnight: { k: '1/1 · 3 a.m.', t: 'The bottom <span>step</span>' },
      walk6: { k: '1/1 · 6:10 a.m.', t: 'The road to the <span>bridge</span>' }
    },
    parts: { eve, walkup, bell, yard, fortune, allnight, walk6, sunrise }
  };
})();
