/* Persona 3: Equinox · the Well, the battle side's dungeon (EQUINOX-TECH.md "Battle side 1: party and the Well").
   Loaded only inside Equinox: femc-battle.html writes it in after climb.js when its parent page is Equinox, and
   femc-equinox-game.html loads it after tartarus.js (the menu's Compendium knows the same Shadows). It does nothing unless
   FEMC_GAME_CONFIG.id is 'equinox' (this page's or, in the battle frame, its parent's), so Solstice and practice never change.
   What it does, in place (the same arrays data.js returned, so every reader of D.blocks / D.floors / D.ops sees the Well):
   - D.blocks: the Well's eight blocks instead of Tartarus's. Same fields as data.js blocks (floors, landings, guardian, pool,
     strong, rooms, lvl, op, bg, color, tint); no `secret` blocks, no superbosses, no New Game+ blocks.
   - D.floors: rebuilt with data.js's own builder rules. Floors go DOWN: gameFloor 1 … 232 is depth, label 'B<n>F'. The calendar's
     floorCaps (equinox/data/calendar.js) open a block when the cap reaches its deepest floor; a block's last floor waits for its
     full moon (`op`), as in Tartarus. No floor is `last` (that's Tartarus's road to Monad).
   - D.ops: the Well's full moons put in front of Solstice's (the battle save keeps a cleared op only when D.ops knows it, and the
     barrier at the bottom of a block reads its op). Solstice's stay behind them for anything that looks one up by id.
   - Shadows: guardians cloned from Tartarus's (new names, new levels), and the Worn: existing Shadows under new names and notes
     (their own art until the Well's art exists). Pool entries without a level are levelled to the block (lvl − 3, rising
     with depth); strong groups at lvl + 2.
   - D.nav: Fuuka's lines for the blocks and the stairs, D.events.lines: the Well's event-room chatter.
   - D.dungeon: names battle.js uses on the hub, the barrier and the stairs (unset there = Tartarus). */
(function () {
  const W = window;
  let cfg = W.FEMC_GAME_CONFIG;
  try { if (!cfg && W.parent !== W) cfg = W.parent.FEMC_GAME_CONFIG; } catch (e) {}
  const D = W.FEMC_BATTLE_DATA;
  if (!D || !cfg || cfg.id !== 'equinox') return;
  const BG = 'assets/femc/bg/', E = D.enemies, P = D.progression;

  /* ── Shadows ── */
  // The Worn: an existing Shadow's stats, skills and art under a Well name (base level kept; pools level them).
  const worn = (base, name, note) => Object.assign({}, E[base], { name, note, story: false, boss: false });
  Object.assign(E, {
    wn_mask: worn('maya', 'Worn Mask', 'A mask with nobody behind it, painted with a smile that isn’t its own. It tilts its head before it moves.'),
    wn_glove: worn('hand', 'Worn Glove', 'An empty glove walking on its fingertips. It knocks twice on the floor before it strikes.'),
    wn_audience: worn('twins', 'Worn Audience', 'Two seats’ worth of somebody, clapping on the wrong beat. It wants you to smile for it.'),
    wn_net: worn('pesce', 'Worn Net', 'A fishing net that kept the shape of what it held. It drips, and it doesn’t let go.'),
    wn_uniform: worn('king', 'Worn Uniform', 'A school blazer standing up straight with nobody in it. The name tag has been scratched blank.'),
    wn_pilgrim: worn('giant', 'Worn Pilgrim', 'A traveller’s coat walking a road it can’t remember the end of. Its pockets are full of something heavy.'),
    wn_fruit: worn('pot', 'Worn Windfall', 'Something soft that fell from very high up. It hums to itself, a tune nobody taught it.'),
    wn_harvester: worn('tower', 'Worn Harvester', 'A tall, patient figure in a field of red. It never hurries. It never has to.')
  });
  // Lake camp's leftover curry (art batch 226, Dec 4; Kat: the curry grade is a small buff for the next Well night): the
  // life sim's data/trips/camp.js packs one or two (grade B / A) into that night's request.kits, and battle.js adds them as
  // night-only items, like Shinjiro's leftovers. Only defined here, so Solstice never sees it.
  if (D.items && !D.items.eqx_camp_curry) D.items.eqx_camp_curry = { name: 'Camp Curry', type: 'heal', target: 'allies', hp: 0.2, price: 0, tier: 99, icon: 'medicine', use: 'both', night: true,
    desc: 'From the lake camp, in a box that still smells of smoke. Heals the whole party 20%. Only good tonight.' };
  // Block guardians: tartarus.js's guard() rules (a third bigger, the red glow, a Guardian Crest), from an existing Shadow.
  const S = (lvl, k = {}) => ({ lvl, hp: Math.round((26 + lvl * 13.5) * (k.hp || 1)), st: +(4 + lvl * 0.95 * (k.st || 1)).toFixed(1), ma: +(4 + lvl * 0.95 * (k.ma || 1)).toFixed(1),
    en: +(3 + lvl * 0.7 * (k.en || 1)).toFixed(1), ag: +(4 + lvl * 0.8 * (k.ag || 1)).toFixed(1), lu: +(3 + lvl * 0.5 * (k.lu || 1)).toFixed(1) });
  const guard = (base, lvl, name, note) => {
    const b = E[base];
    return Object.assign(S(lvl, { hp: 3.3, st: 1.12, ma: 1.12, en: 1.2, ag: 1.05 }), {
      name, arcana: b.arcana, aff: Object.assign({}, b.aff), skills: b.skills.slice(), ai: b.ai === 'coward' ? 'weakest' : b.ai, img: b.img, svg: b.svg, idle: b.idle, h: Math.round((b.h || 220) * 1.3),
      exp: Math.round(P.expFor(lvl) * 4), yen: P.yenFor(lvl) * 6, drop: 'guardian_crest', dropChance: 1, cls: 'guardian', guardian: true,
      ailImmune: ['charm', 'fear', 'bind'], alloutResist: 0.35, note });
  };
  Object.assign(E, {
    wg_latch: guard('table', 14, 'The Latch', 'A door’s latch grown into a warden. It keeps the stairs shut, and knocks on them from the inside.'),
    wg_front_row: guard('magus', 18, 'The Front Row', 'The best seat in the house, and whoever sits in it. It applauds when you get hurt.'),
    wg_slack_water: guard('pesce', 23, 'The Slack Water', 'The moment the tide stops, standing in one place. Nothing it holds goes in or out.'),
    wg_roll_call: guard('balance', 28, 'The Roll Call', 'A register that reads every name but yours, and waits for you to answer anyway.'),
    wg_last_step: guard('giant', 37, 'The Last Step', 'The final stair before home, grown tall enough to block the road.'),
    wg_old_root: guard('castle', 43, 'The Old Root', 'A root that came down through the dark looking for water and found you instead.'),
    wg_scarecrow: guard('seeker', 50, 'The Scarecrow', 'It stands over the rows with its arms out. Nothing lands in this field, and nothing leaves it.')
  });
  /* Act V's operations (story-act5.js): 1/20 The Kept, 2/18 The Rotten Rope, 3/5 The Golden Rope. Bosses cloned from existing
     Shadows the guardians' way (existing art; no battle.js SCRIPTS needed: battle.js plays any op D.ops knows). The finale's
     tiger uses climb.js's Horangi art ('climb-horangi') and engine.js's `zenith` gimmick (its `phases` call the next Hill, change
     affinities and skills), tuned to the story's levels instead of the New Game+ climb's. */
  const hillOf = (base, lvl, name, aff, skills) => Object.assign(S(lvl, { hp: 1.7, st: 1.08, ma: 1.1, en: 1.1 }), {
    name, arcana: E[base].arcana, aff, skills, ai: 'exploit', img: E[base].img, svg: E[base].svg, idle: E[base].idle, h: Math.round((E[base].h || 220) * 1.1),
    exp: Math.round(P.expFor(lvl) * 2), yen: P.yenFor(lvl) * 3, cls: 'guardian', ailImmune: ['charm', 'fear'], alloutResist: 0.3,
    note: 'A hill on the road home. On every hill, in the story, the tiger asked for something.' });
  Object.assign(E, {
    eqb_sower: guard('seeker', 49, 'The Sower', 'A scarecrow of grain sacks and a garden coat, walking the rows with its arms out. Every handful it sows, the roots go deeper.'),
    // The Hanged Man's look, not its gimmick: plain skills and AI (no effigies to call).
    eqb_rope: Object.assign(guard('hanged', 53, 'The Rotten Rope', 'A rope plaited out of the field, grey and wet and as thick as a man. It hangs off the golden one with all its weight.'),
      { skills: ['e_megidola', 'e_mazionga', 'e_mabufula', 'e_evil_smile', 'e_matarunda'], ai: 'exploit' }),
    eqb_hill_r: hillOf('flash_shadow', 54, 'The First Hill', { dark: 'weak', elec: 'resist', light: 'null' }, ['e_ziodyne', 'e_mazionga', 'e_evil_smile', 'e_matarunda']),
    eqb_hill_s: hillOf('tide_shadow', 54, 'The Second Hill', { elec: 'weak', ice: 'drain', light: 'null', dark: 'null' }, ['e_bufudyne', 'e_mabufula', 'e_marakunda', 'e_mediarama']),
    eqb_hill_h: hillOf('ballot_box', 54, 'The Third Hill', { fire: 'weak', strike: 'resist', dark: 'null', light: 'null' }, ['e_maragion', 'e_mazionga', 'e_ominous', 'e_masukunda'])
  });
  (() => {
    const b = E.beast, lvl = 58;
    E.eqb_tiger = Object.assign(S(lvl, { hp: 6.5, st: 1.18, ma: 1.12, en: 1.25, ag: 1.1, lu: 1.2 }), {
      name: 'Horangi', arcana: 'Sun', aff: { ice: 'weak', fire: 'resist', strike: 'resist', light: 'null', dark: 'null' },
      skills: ['e_herculean', 'e_kill_rush', 'e_megidola', 'e_evil_smile', 'e_tarukaja'], ai: 'exploit', acts: 2, gimmick: 'zenith',
      phases: [
        { at: 0.66, summon: ['eqb_hill_s'], aff: { fire: 'weak', ice: 'resist', strike: 'resist', light: 'null', dark: 'null' },
          skills: ['e_herculean', 'e_megidola', 'e_mabufula', 'e_marakunda', 'e_tarukaja'],
          line: 'Horangi speaks in three mothers\u2019 voices at once. \u201cOpen the door, child. It\u2019s only me.\u201d' },
        { at: 0.33, summon: ['eqb_hill_h'], aff: { fire: 'resist', ice: 'resist', strike: 'resist', light: 'null', dark: 'null' },
          skills: ['e_herculean', 'e_kill_rush', 'e_megidola', 'e_evil_smile', 'e_matarunda'],
          line: 'Horangi looks up at the golden rope. It wants to climb. It has no weakness left to hide.' }
      ],
      img: 'climb-horangi', svg: b && b.svg, idle: 'breathe', h: 380, cls: 'superboss', boss: true,
      exp: Math.round(P.expFor(lvl) * 10), yen: P.yenFor(lvl) * 12, drop: 'guardian_crest', dropChance: 1,
      ailImmune: ['charm', 'fear', 'bind', 'freeze', 'shock', 'poison', 'distress'], alloutResist: 0.5,
      note: 'The tiger from the tale. It asked for one rice cake on every hill, and then for everything. It has found the right rope.' });
  })();

  /* ── The Well's own Shadow art (art batch 18, Nov 23 2026; EQUINOX-ART-WIRING 28–31) ──
     Kat's sheets cut by tools/femc-shadow-poses.py into battle/art/shadows/eqx-*.webp (+ -pose-0..5, BOSS_STATES order). `h` is the
     idle figure's height on the field, set by eye against the old art (wide figures lower so they don't swamp the row). The old
     `svg` stays as the fallback. A slug missing from FEMC_SHADOW_ART falls back to it too, so nothing breaks without the art. */
  const dress = (id, img, h) => { if (E[id]) Object.assign(E[id], { img, h, idle: 'breathe' }); };
  [['wn_mask', 'eqx-worn-mask', 200], ['wn_glove', 'eqx-worn-glove', 210], ['wn_audience', 'eqx-worn-audience', 220], ['wn_net', 'eqx-worn-net', 230],
    ['wn_uniform', 'eqx-worn-uniform', 250], ['wn_pilgrim', 'eqx-worn-pilgrim', 260], ['wn_fruit', 'eqx-worn-windfall', 190], ['wn_harvester', 'eqx-worn-harvester', 270],
    ['wg_latch', 'eqx-guard-latch', 290], ['wg_front_row', 'eqx-guard-front-row', 320], ['wg_slack_water', 'eqx-guard-slack-water', 260], ['wg_roll_call', 'eqx-guard-roll-call', 290],
    ['wg_last_step', 'eqx-guard-last-step', 330], ['wg_old_root', 'eqx-guard-old-root', 320], ['wg_scarecrow', 'eqx-guard-scarecrow', 310],
    ['eqb_sower', 'eqx-boss-sower', 320], ['eqb_rope', 'eqx-boss-rotten-rope', 360],
    ['eqb_hill_r', 'eqx-boss-first-hill', 330], ['eqb_hill_s', 'eqx-boss-second-hill', 320], ['eqb_hill_h', 'eqx-boss-third-hill', 310]
  ].forEach(([id, img, h]) => dress(id, img, h));
  /* The stalker: the Mother (Nov 23 2026, Kat approved its own name; EQUINOX-TECH "The Well's stalker: the Mother"). data.js's
     Reaper keeps its rules (map.js steps / warning, ai 'reaper', its stats and skills); in the Well its name, note, look and lines
     are its own. battle.js reads D.dungeon.reaper / reaperWord / reaperIntro (below) for its own words; Fuuka's and Chenle's lines are
     D.nav / D.navigator2 keys reaper, reaperNear, reaperCame, reaperWin; tartarus.js's shared events, traps and offers are reworded
     at the end of this file. */
  const STALKER = 'The Mother';
  if (E.reaper) Object.assign(E.reaper, { name: STALKER, img: 'eqx-stalker', idle: 'breathe', h: 300,
    note: 'Something far too tall in a house dress and a clean white apron, with nobody inside either. It walks the floors humming, a ring of keys at its hip. It never runs. It knocks twice on the room you’re in, and then it comes in.' });
  if (D.glossary) D.glossary.forEach(g => { if (g.id === 'reaper') Object.assign(g, { name: STALKER, text: 'Linger too long on one floor and the Mother comes. You’ll hear her humming first, and then two knocks. She walks, room by room, and she doesn’t stop. She’s far stronger than anything else down here. Find the stairs, or run if she catches you. Story difficulty keeps her away.' }); });
  // Dec 12 2026 (Kat): more gore. One more sentence on each Well Shadow's Compendium note (the Worn, the guardians, the Mother, Act V's two).
  Object.entries({
    wn_mask: 'The paint on its smile is still wet. It isn’t paint.',
    wn_glove: 'Something is still inside the fingers, at the very tips. It rattles when it runs.',
    wn_audience: 'Its palms have worn through from clapping. You can hear the bones meet.',
    wn_net: 'Whatever it held, it held too long. Bits of it are still caught in the knots.',
    wn_uniform: 'The collar is stiff and brown all the way round, as if it bled from the neck for a very long time.',
    wn_pilgrim: 'The heavy things in its pockets are teeth. It has walked a long way collecting them.',
    wn_fruit: 'It split when it landed. It is still split. It does not seem to mind.',
    wn_harvester: 'Its blade has never been cleaned. The red in the field is not all sorghum.',
    wg_latch: 'There are fingernails in the wood of it, a whole row, where somebody tried the other side.',
    wg_front_row: 'Its seat is soaked dark from the cushion down. It has never once stood up.',
    wg_slack_water: 'The people it holds are still in it, pale and slow, turning over when it moves.',
    wg_roll_call: 'Each name it reads is crossed out in something red. The ink is fresh.',
    wg_last_step: 'Its treads are worn into hollows the shape of knees, and the hollows are full.',
    wg_old_root: 'It found others before you. They are still on it, threaded through, flowering.',
    wg_scarecrow: 'Under the coat it is stuffed with grain and something wetter. The crows learned that a long time ago.',
    reaper: 'Her apron is clean every time. Nobody knows where she washes it.',
    eqb_sower: 'Not everything it sows is seed. Some of it has fingernails.',
    eqb_rope: 'It is plaited with hair as well as stalks, and it is heavier at the bottom.'
  }).forEach(([id, t]) => { if (E[id] && E[id].note) E[id].note += ' ' + t; });
  if (D.tips && D.tips.reaper) D.tips.reaper = [D.tips.reaper[0], 'Someone hums on any floor you linger on. Two knocks means she’s here. Don’t stay too long!'];
  if (D.difficulty && D.difficulty.story) D.difficulty.story.desc = D.difficulty.story.desc.replace('the Reaper', 'the Mother');
  // The full moons fight renamed Solstice bosses (battle.js SCRIPTS `eqx-*` setup lines) that keep their gimmicks, so their art is
  // swapped per operation (battle.js foeDef reads D.opArt) instead of cloning the kinds. Minions that are worn things wear the Worn's art.
  const oa = (img, h) => ({ img, h, idle: 'breathe' });
  D.opArt = Object.assign(D.opArt || {}, {
    'eqx-knock': { magician: oa('eqx-boss-knock', 300) },
    'eqx-first-hill': { flash_shadow: oa('eqx-boss-first-hill', 320) },
    'eqx-second-hill': { tide_shadow: oa('eqx-boss-second-hill', 310) },
    'eqx-third-hill': { ballot_box: oa('eqx-boss-third-hill', 300) },
    'eqx-table-op': { fortune: oa('eqx-boss-long-table', 260) },
    'eqx-equinox': { justice: oa('eqx-boss-equinox', 190) },
    'eqx-1023': { strength: oa('eqx-boss-hill', 230) },
    'eqx-1122': { hanged: oa('eqx-boss-tree', 320), effigy: oa('eqx-worn-windfall', 170) },
    'eqx-1221': { sx_black_sun: oa('eqx-boss-red-moon', 320), tower: oa('eqx-worn-harvester', 250) }
  });

  /* ── Solstice Shadows still fought in Equinox (Dec 28 2026, Kat: "also doesnt his little people need art") ──
     Many fights still drew Solstice's art (the blue masks): the prologue's Maya, the full moons' minions, and the Solstice
     regulars in the Well's pools. Three fixes, all Equinox-only (this file):
     1. The kinds the Worn were made from wear their Worn twin's art, name and note (the prologue, the ops, the pools, and
        descent.js's clones, which copy the base's art after this file runs).
     2. The full moons' minions wear a fitting Worn / Granted sheet per operation (D.opArt) until their own (EQUINOX-ART-TODO 115A-B).
     3. The rest wait for their own sheets (EQUINOX-ART-TODO 115C-AZ, eqx-well-<slug>): each is dressed, renamed and re-noted
        only once its slug is in FEMC_SHADOW_ART (the battle frame loads it before this file; the life-sim page doesn't, and
        keeps the old look, which it never draws). Until then each keeps its Solstice art. */
  const have = s => !!(W.FEMC_SHADOW_ART || {})[s];
  [['maya', 'wn_mask'], ['maya_lost', 'wn_mask'], ['hand', 'wn_glove'], ['twins', 'wn_audience'], ['pesce', 'wn_net'], ['king', 'wn_uniform'],
    ['giant', 'wn_pilgrim'], ['pot', 'wn_fruit'], ['tower', 'wn_harvester']
  ].forEach(([id, w]) => { if (E[id] && E[w]) Object.assign(E[id], { name: E[w].name, note: E[w].note, img: E[w].img, h: E[w].h, idle: 'breathe' }); });
  // descent.js's superboss summons climb.js's three hills: Equinox's own hills' art (the Act V op's eqb_hill_*).
  [['zn_hill_r', 'eqb_hill_r'], ['zn_hill_s', 'eqb_hill_s'], ['zn_hill_h', 'eqb_hill_h']].forEach(([id, w]) => { if (E[id] && E[w]) Object.assign(E[id], { img: E[w].img, h: E[w].h, idle: 'breathe' }); });
  const CHAIR = have('eqx-worn-chair'), CARDIGAN = have('eqx-worn-cardigan');
  D.opArt['eqx-first-hill'].maiden = CHAIR ? oa('eqx-worn-chair', 210) : oa('eqx-worn-audience', 210);      // "Empty Seat"
  D.opArt['eqx-table-op'].maiden = CHAIR ? oa('eqx-worn-chair', 210) : oa('eqx-granted-seat', 210);         // "Empty Chair"
  D.opArt['eqx-third-hill'].group_chat = oa('eqx-worn-uniform', 230);                                          // "Faceless Voter"
  D.opArt['eqx-equinox'].effigy = oa(CARDIGAN ? 'eqx-worn-cardigan' : 'eqx-worn-uniform', 220);               // "Worn Detail"
  D.opArt['eqx-1023'].effigy = oa(CARDIGAN ? 'eqx-worn-cardigan' : 'eqx-worn-uniform', 220);                  // the cardigans
  [
    ['slime', 'eqx-well-sludge', 'Kitchen Sludge', 'Everything poured down the sink for twenty years, risen up to see who did it.'],
    ['snake', 'eqx-well-ribbon', 'Wedding Ribbon', 'A ribbon off a wedding gift, still tied in a bow, that learned to strangle.'],
    ['cupid', 'eqx-well-matchmaker', 'Matchmaker', 'It has chosen someone for you. It will not take no for an answer. It has never had to.'],
    ['sx_letter_locker', 'eqx-well-letterbox', 'Unsent Letter', 'Every letter nobody had the nerve to send, in one box. Some of them are threats.'],
    ['sx_compact', 'eqx-well-compact', 'Powder Compact', 'It shows you the face you put on for other people. It would like you to keep it.'],
    ['sx_petal_veil', 'eqx-well-veil', 'Funeral Veil', 'A bride’s veil that went to a funeral instead. It still throws petals.'],
    ['dice', 'eqx-well-hwatu', 'Card Table', 'A card game in a harbour shack that never ended. Somebody is still owed a great deal.'],
    ['balance', 'eqx-well-ledger', 'Debt Ledger', 'It weighs what you owe against what you have. It has never come out even.'],
    ['sx_moon_rabbit', 'eqx-well-moon-rabbit', 'Rice-Cake Rabbit', 'The rabbit in the moon, pounding rice cakes for ever. It has run out of rice.'],
    ['sx_sleepwalker', 'eqx-well-sleepwalker', 'Night Shift', 'It has been awake for a very long time. It is still doing its homework.'],
    ['drive', 'eqx-well-scooter', 'Delivery Scooter', 'It is still on the last delivery of the night. Nobody has signed for it.'],
    ['machine', 'eqx-well-crane', 'Shipyard Crane', 'A dockyard crane that walked home after its shift. It still has the hook.'],
    ['sx_overtime', 'eqx-well-overtime', 'Last Train Home', 'It missed the last train. It has been walking home ever since.'],
    ['sx_aquarium', 'eqx-well-fish-tank', 'Restaurant Tank', 'The fish tank at the front of a restaurant. Everything in it knows it will be chosen.'],
    ['sx_torii', 'eqx-well-procession', 'Funeral Procession', 'A funeral procession that lost the road. It is still carrying someone.'],
    ['sx_drift_jelly', 'eqx-well-lantern-jelly', 'Paper Lantern', 'A paper lantern let go at a festival. It drifted here, and it is still lit.'],
    ['sx_snow_globe', 'eqx-well-snow-globe', 'Snow Globe', 'A tiny house in a glass ball, snowing for ever. Somebody is still inside the house.'],
    ['sx_black_sun', 'eqx-well-dark-sun', 'Dead Sun', 'A sun that went out over the field. It still rises every morning, a little.'],
    ['papillon', 'eqx-well-moth', 'Rice-Paper Moth', 'It ate the love letters first. Then it ate the writer.'],
    ['bambino', 'eqx-well-lost-child', 'Lost Child', 'A child waiting at the school gate for someone who isn’t coming.'],
    ['sx_static_set', 'eqx-well-static', 'Static Set', 'An old television that only shows the school, always at night.'],
    ['sx_cranes', 'eqx-well-cranes', 'Thousand Cranes', 'A thousand paper cranes folded for a wish. The wish was not a kind one.'],
    ['knight', 'eqx-well-patrol', 'Night Patrol', 'A neighbourhood watchman on a bicycle. It has been checking the locks for forty years.'],
    ['beetle', 'eqx-well-beetle', 'Floorboard Beetle', 'It lives under the floorboards of every house. It knows who walks where, and when they stop.'],
    ['sx_coffin_moth', 'eqx-well-mourning-moth', 'Mourning Moth', 'It lives in the folds of funeral clothes, and eats the parts people wore closest.'],
    ['table', 'eqx-well-low-table', 'Low Table', 'A low dinner table set for a family that never came home to eat. The rice is still warm.'],
    ['sx_twelve', 'eqx-well-wall-clock', 'Hall Clock', 'The clock in the front hall. It stopped at the hour somebody left, and it would like you to stay until they come back.'],
    ['sx_hall_monitor', 'eqx-well-hall-monitor', 'Hall Monitor', 'It writes your name down. You never get it back.'],
    ['sx_dawn_wisp', 'eqx-well-ember', 'Coal Ember', 'A briquette from an old stove that never went out. It still remembers the night the room filled with smoke.'],
    ['venus', 'eqx-well-crow', 'Rafter Crow', 'It sits in the rafters of the theatre and watches every bow. It likes the ones who fall.'],
    ['magus', 'eqx-well-usher', 'Usher', 'It shows you to your seat. You will be staying for the whole performance.'],
    ['relic', 'eqx-well-statue', 'Waiting Wife', 'A statue of a woman waiting on the pier for a fishing boat. The boat came back empty.'],
    ['mother', 'eqx-well-landlady', 'Landlady', 'The rent is due. It is always due.'],
    ['sx_red_ink', 'eqx-well-red-ink', 'Red Ink Crow', 'It marks everything wrong. It has never once marked anything right.'],
    ['hablerie', 'eqx-well-gossip', 'Gossip', 'It repeats what it heard at the harbour. It adds a little every time.'],
    ['sx_vending', 'eqx-well-vending', 'Vending Machine', 'It sells one thing. You have already paid.'],
    ['dancer', 'eqx-well-dancer', 'Festival Dancer', 'It practises the routine for the school festival that never came. It practises until it bleeds.'],
    ['turret', 'eqx-well-speaker', 'Loudspeaker', 'The school loudspeaker. It calls your name to the office.'],
    ['beast', 'eqx-well-dog', 'Chained Dog', 'A dog chained by the gate. It waited all night. It is still waiting.'],
    ['niceguy', 'eqx-well-neighbour', 'Good Neighbour', 'It always waves. It always waits for you to wave back.'],
    ['basalt', 'eqx-well-stone', 'Field Stone', 'A stone from a field wall that got up and walked.'],
    ['sx_kendo', 'eqx-well-kendo', 'Kendo Armour', 'Empty armour in the dojo after dark, still practising strikes on someone who stopped blocking.'],
    ['sx_shishi', 'eqx-well-lion-dance', 'Lion Dancer', 'A harvest-festival lion with nobody under the cloth. The dancers went home. It didn’t.'],
    ['castle', 'eqx-well-wardrobe', 'Grandmother’s Wardrobe', 'The wardrobe in a grandmother’s room. Everybody’s old clothes are in it. Some of them are still being worn.'],
    ['sx_herald', 'eqx-well-herald', 'Bone Herald', 'It comes to the house the night before a death. It always knocks on the right door.'],
    ['sx_sundial', 'eqx-well-sundial', 'Garden Sundial', 'A sundial in a garden where the sun never rises. It still tells the time. The time is always now.'],
    ['sx_candle', 'eqx-well-candles', 'Rite Candles', 'Every candle lit at a memorial rite, melted into one. It still remembers every name.'],
    ['seeker', 'eqx-well-grave-keeper', 'Grave Keeper', 'It tends the graves on the hillside. It is always digging a new one.'],
    ['sx_eclipse_moth', 'eqx-well-eclipse-moth', 'Eclipse Moth', 'It flew too close to a sun that had gone out, and kept the dark.'],
    ['sx_joya_bell', 'eqx-well-bell', 'Temple Bell', 'The temple bell rung on New Year’s Eve. It rings once for each thing you did wrong.']
  ].forEach(([id, img, name, note]) => { if (E[id] && have(img)) Object.assign(E[id], { img, name, note, idle: 'breathe' }); });

  /* ── The blocks (deepest floor = the block's cap; the calendar opens them by date) ── */
  // Main floors every `step` floors from `a` to `b`; a landing (a short floor) halfway along every gap of 3 or more.
  const span = (a, b, step) => {
    const floors = []; for (let n = a; n < b; n += step) floors.push(n); floors.push(b);
    const landings = []; for (let i = 0; i < floors.length - 1; i++) { const g = floors[i + 1] - floors[i]; if (g >= 3) landings.push(floors[i] + Math.floor(g / 2)); }
    return { floors, landings };
  };
  const at = (fl, p) => fl.floors[Math.min(fl.floors.length - 2, Math.round((fl.floors.length - 1) * p))]; // a main floor, never the block's last
  const block = (id, name, n, a, b, step, o) => { const fl = span(a, b, step); return Object.assign({ id, name, bg: `${BG}eq-well-${n}.webp`, floors: fl.floors, landings: fl.landings },
    o, o.guardian ? { guardian: { at: [at(fl, 0.65)], kind: o.guardian } } : {}); };
  const well = [
    block('mouth', 'The Mouth', 1, 1, 5, 2, { color: '#ff9a8a', tint: '#5a1414', op: 'eqx-knock', lvl: 9,
      rooms: { chest: 1.3, event: 1.3, rest: 1.3, trap: 0.5, vault: 0.5 },
      pool: [['wn_mask', 'maya', 'maya'], ['hand', 'wn_mask'], ['slime', 'wn_glove'], ['wn_glove', 'beetle', 'hand'], ['sx_coffin_moth', 'wn_mask']],
      strong: [['table', 'wn_glove'], ['sx_twelve', 'wn_mask', 'wn_mask']] }),
    block('doorstep', 'The Doorstep', 2, 6, 25, 4, { color: '#ff6b6b', tint: '#6b1010', op: 'eqx-first-hill', lvl: 11, guardian: 'wg_latch',
      rooms: { event: 1.4, chest: 1.2, puzzle: 1.2, rest: 1.1, trap: 0.8 },
      pool: [['wn_glove', 'hand'], ['wn_mask', 'table'], ['sx_hall_monitor', 'wn_glove'], ['snake', 'beetle', 'wn_mask'], ['sx_twelve', 'wn_glove', 'hand'], ['cupid', 'wn_mask'], ['table', 'wn_glove', 'slime'], ['sx_dawn_wisp', 'wn_glove', 'wn_mask']],
      strong: [['table', 'wn_glove', 'wn_glove'], ['twins', 'wn_mask'], ['sx_twelve', 'sx_hall_monitor', 'cupid']] }),
    block('firsthill', 'The First Hill', 3, 26, 60, 5, { color: '#ffd0d8', tint: '#5a2030', op: 'eqx-second-hill', lvl: 15, guardian: 'wg_front_row',
      rooms: { puzzle: 1.5, event: 1.3, chest: 1.1, altar: 0.8, trap: 0.8 },
      pool: [['venus', 'wn_audience'], ['sx_letter_locker', 'magus'], ['wn_audience', 'papillon'], ['sx_compact', 'wn_audience', 'twins'], ['sx_petal_veil', 'venus'], ['magus', 'wn_audience', 'cupid'], ['pesce', 'papillon', 'wn_audience'], ['twins', 'sx_compact']],
      strong: [['wn_audience', 'wn_audience', 'magus'], ['twins', 'papillon', 'venus']] }),
    block('secondhill', 'The Second Hill', 4, 61, 95, 5, { color: '#c9a0a0', tint: '#3a1a1a', op: 'eqx-third-hill', lvl: 20, guardian: 'wg_slack_water',
      rooms: { trap: 1.6, vault: 1.3, strong: 1.2, rest: 0.8, crack: 1.2 },
      pool: [['pesce', 'wn_net'], ['dice', 'relic'], ['wn_net', 'mother'], ['sx_red_ink', 'wn_net', 'relic'], ['hablerie', 'balance'], ['sx_vending', 'wn_net'], ['mother', 'dice', 'wn_net'], ['balance', 'hablerie', 'relic']],
      strong: [['mother', 'wn_net', 'wn_net'], ['hablerie', 'dice', 'relic']] }),
    block('thirdhill', 'The Third Hill', 5, 96, 130, 5, { color: '#e8e0e0', tint: '#4a3030', op: 'eqx-1023', lvl: 25, guardian: 'wg_roll_call',
      rooms: { puzzle: 1.5, crack: 1.6, event: 1.2, rare: 1.1, trap: 1 },
      pool: [['king', 'wn_uniform'], ['sx_static_set', 'dancer'], ['wn_uniform', 'turret'], ['sx_moon_rabbit', 'wn_uniform', 'bambino'], ['pot', 'dancer'], ['sx_cranes', 'sx_static_set'], ['king', 'wn_uniform', 'bambino'], ['sx_sleepwalker', 'wn_uniform']],
      strong: [['wn_uniform', 'wn_uniform', 'king'], ['turret', 'pot', 'dancer']] }),
    block('roadhome', 'The Road Home', 6, 131, 165, 5, { walk: 'eqx-rooftop', color: '#ffb36b', tint: '#5a2a0c', op: 'eqx-1122', lvl: 34, guardian: 'wg_last_step',
      rooms: { shadow: 1.2, strong: 1.4, vault: 1.4, altar: 1.2, puzzle: 0.8 },
      pool: [['drive', 'wn_pilgrim'], ['sx_kendo', 'beast'], ['wn_pilgrim', 'niceguy'], ['basalt', 'giant', 'wn_pilgrim'], ['sx_shishi', 'knight'], ['machine', 'wn_pilgrim'], ['castle', 'sx_overtime', 'wn_pilgrim'], ['tower', 'knight']],
      strong: [['wn_pilgrim', 'wn_pilgrim', 'giant'], ['castle', 'tower', 'basalt']] }),
    block('tree', 'The Tree', 7, 166, 200, 5, { walk: 'eqx-rooftop', color: '#ff8c4a', tint: '#4a1a08', op: 'eqx-1221', lvl: 40, guardian: 'wg_old_root',
      rooms: { rare: 1.6, trap: 1.3, crack: 1.3, event: 1.2, rest: 0.9 },
      pool: [['wn_fruit', 'sx_aquarium'], ['sx_herald', 'knight'], ['wn_fruit', 'tower', 'castle'], ['sx_sundial', 'wn_fruit'], ['sx_candle', 'seeker'], ['sx_torii', 'wn_fruit', 'machine'], ['sx_eclipse_moth', 'sx_candle'], ['seeker', 'wn_fruit']],
      strong: [['seeker', 'wn_fruit', 'wn_fruit'], ['sx_herald', 'sx_sundial', 'sx_candle']] }),
    block('field', 'The Sorghum Field', 8, 201, 232, 5, { walk: 'eqx-rooftop', color: '#ff3b3b', tint: '#4a0808', op: 'eqx-0218', lvl: 47, guardian: 'wg_scarecrow',
      rooms: { strong: 1.6, vault: 1.4, crack: 1.3, rare: 1.3, trap: 1.2, rest: 1.1, altar: 1.1, chest: 0.8 },
      pool: [['wn_harvester', 'sx_drift_jelly'], ['castle', 'tower'], ['sx_snow_globe', 'wn_harvester'], ['giant', 'basalt', 'machine'], ['sx_joya_bell', 'wn_harvester', 'castle'], ['dancer', 'pot', 'turret'], ['wn_harvester', 'seeker'], ['sx_black_sun'], ['sx_joya_bell', 'sx_drift_jelly', 'wn_harvester']],
      strong: [['seeker', 'wn_harvester', 'wn_harvester'], ['castle', 'tower', 'knight']] })
  ];
  /* ── Act VI groundwork: the Sky (Dec 16 2026; EQUINOX-TECH.md "Act VI groundwork") ──
     Four blocks climbed above the Well and one last floor, internal floors 233-313 (labels ↑1F-↑81F through floorLabel; the
     Well keeps B1F-B232F, and New Game+'s descent, built later, must take internal 314 onward and label them itself). Added
     only when the night's request says the life sim's calendar extension is on (core.js yearRequest `ext`, read from the
     parent's FemcBridge at load), so no other save, the life-sim page or practice ever lists them. Opening: the calendar
     extension's floorCaps (a block opens when the cap reaches its last floor; its last floor waits for its op).
     Since built (Dec 17-19 2026, with Kat's art): the guardians and second forms, the five operations, the backdrops, and
     the side-on walk: the four walked blocks climb in walk.js with their layer sets (EQX_WELL_LAYERS noon / night / garden /
     hall) and the Usher as the stalker (floors carry stalker 'usher'; battle.js keeps the Reaper off them). The summit is
     fought, never walked. Regulars are re-skins of existing Shadows under Sky names, as the Worn are ([names: confirm]). */
  const SKY_FROM = 232;
  const floorLabel = n => (n > SKY_FROM ? `\u2191${n - SKY_FROM}F` : `B${n}F`);
  const skyOn = (() => { try { const B = W.parent !== W ? W.parent.FemcBridge : null, h = B && B.handoff && B.handoff(); return !!(h && h.request && h.request.ext); } catch (e) { return false; } })();
  // Act VI, 3/7-3/13: Solar's Echo is her Persona (engine.js buildUnit reads this; Dec 19 2026). Read from the night's request
  // each time, so a fight on any other date (or any other save: skyOn is false) builds her as before.
  if (skyOn) W.EQX_ECHO_PERSONA = () => { try { const h = W.parent.FemcBridge.handoff(), iso = String((h && h.request && h.request.date && h.request.date.iso) || ''); return iso >= '2011-03-07' && iso <= '2011-03-13'; } catch (e) { return false; } };
  if (skyOn) {
    Object.assign(E, {
      gr_applause: worn('twins', 'Granted Applause', 'An ovation with nobody clapping. It was wished for, and it got it, and it can’t stop.'),
      gr_seat: worn('magus', 'Granted Seat', 'The best seat, kept warm for ever for someone who isn’t coming.'),
      gr_return: worn('giant', 'Granted Return', 'Somebody came home, exactly as asked. Nobody is inside the coat.'),
      gr_bloom: worn('venus', 'Granted Bloom', 'A flower that was asked never to wilt, and didn’t, and can’t.'),
      gr_stamp: worn('balance', 'Granted Stamp', 'A stamp that says yes to everything. It says it very hard.'),
      // Dec 18 2026 (Act VI art S6C7-22): the second Granted of the Night Side, the Garden and the Hall
      gr_lullaby: worn('pesce', 'Granted Lullaby', 'A lullaby sung for ever so somebody never has to wake up.'),
      gr_keepsake: worn('venus', 'Granted Keepsake', 'Something kept exactly as it was, under glass, for good. It keeps you too, if you let it.'),
      gr_file: worn('balance', 'Granted File', 'A wish, filed. It is very sure it has been answered.')
    });
    /* Their own art (Act VI art S6C7-22, Dec 18 2026: tools/femc-shadow-poses.py eqx-granted-<slug>), dressed like the Worn. */
    [['gr_applause', 'eqx-granted-applause', 230], ['gr_seat', 'eqx-granted-seat', 220], ['gr_return', 'eqx-granted-return', 250],
      ['gr_lullaby', 'eqx-granted-lullaby', 230], ['gr_bloom', 'eqx-granted-bloom', 230], ['gr_keepsake', 'eqx-granted-keepsake', 220],
      ['gr_stamp', 'eqx-granted-stamp', 220], ['gr_file', 'eqx-granted-file', 230]].forEach(([id, img, h]) => dress(id, img, h));
    /* Act VI's two battle themes (Kat, Dec 18 2026). "core to myself" (assets/femc/music/eqx-core.mp3) is the act's everyday
       battle theme: it debuts in the 3/14 scene (story-act6-a's hook), then the Sky's own fights play it (battle.js fight()
       reads floor.tune once floor.tuneAfter's op is cleared: the Noon Side waits for 3/14's op, so before it keeps the usual
       themes; the later blocks open only after 3/14), and so do the first four ops (op.music, read by fullMoon).
       "MAKE THE SKY FALL" (eqx-sky-fall.mp3) is the final-fight song only: the 4/9 op at the Summit. The Reaper and fights
       that name their own music keep theirs. */
    D.music['eqx-core'] = 'assets/femc/music/eqx-core.mp3';
    D.music['eqx-sky'] = 'assets/femc/music/eqx-sky-fall.mp3';
    /* Walking themes (Kat, Dec 18 2026: "The Well new area roaming type of songs"; Claude's placement, her call to change):
       ECHO INTERIM walks the Sky (floor.walk, read by battle.js in place of 'floor'); ROOFTOP DASH walks the Well's last three
       blocks (set in the block list above). RIVAL is for intense story scenes (places-extra 'rival' / 'tension'). */
    D.music['eqx-echo'] = 'assets/femc/music/eqx-echo-interim.mp3';
    D.music['eqx-rooftop'] = 'assets/femc/music/eqx-rooftop-dash.mp3';
    D.music['eqx-rival'] = 'assets/femc/music/eqx-rival.mp3';
    // Loop ends in seconds, just before each song's fade-out (battle.js music.get), so a loop doesn't fade then jump back loud.
    D.musicLoop = Object.assign(D.musicLoop || {}, { 'assets/femc/music/eqx-echo-interim.mp3': 128.5, 'assets/femc/music/eqx-rooftop-dash.mp3': 123,
      'assets/femc/music/eqx-rival.mp3': 143, 'assets/femc/music/eqx-core.mp3': 117.5, 'assets/femc/music/eqx-sky-fall.mp3': 93 });
    const sky = (id, name, a, b, step, o) => { const fl = span(a, b, step); return Object.assign({ id, name, bg: `${BG}eqx-sky-${id}.webp`, floors: fl.floors, landings: fl.landings, up: true, tune: 'eqx-core', tuneAfter: id === 'noon' ? 'eqx-s6-0314' : null, walk: id === 'summit' ? null : 'eqx-echo' }, o); };
    well.push(
      sky('noon', 'The Noon Side', 233, 252, 4, { color: '#f4f1ea', tint: '#5a5650', op: 'eqx-s6-0314', lvl: 59,
        rooms: { event: 1.3, chest: 1.2, rest: 1.1, puzzle: 1.1, trap: 0.8 },
        pool: [['gr_applause', 'sx_drift_jelly'], ['gr_seat', 'twins'], ['gr_applause', 'gr_seat', 'magus'], ['sx_snow_globe', 'gr_applause'], ['gr_seat', 'sx_joya_bell']],
        strong: [['gr_applause', 'gr_applause', 'gr_seat'], ['sx_joya_bell', 'sx_snow_globe', 'magus']] }),
      sky('night', 'The Night Side', 253, 272, 4, { color: '#e8e8f0', tint: '#2a2a34', op: 'eqx-s6-0320', lvl: 63,
        rooms: { trap: 1.3, vault: 1.2, event: 1.2, rest: 1, crack: 1.1 },
        pool: [['gr_return', 'sx_drift_jelly'], ['gr_lullaby', 'pesce'], ['gr_return', 'gr_lullaby'], ['sx_black_sun', 'gr_return'], ['gr_lullaby', 'gr_seat', 'sx_snow_globe']],
        strong: [['gr_return', 'gr_return', 'gr_lullaby'], ['sx_black_sun', 'gr_lullaby', 'gr_applause']] }),
      sky('garden', 'The West Heaven Garden', 273, 292, 4, { color: '#f6f6ee', tint: '#3a4038', op: 'eqx-s6-0326', lvl: 67,
        rooms: { rare: 1.3, event: 1.3, altar: 1.1, rest: 1, trap: 1 },
        pool: [['gr_bloom', 'venus'], ['gr_bloom', 'gr_keepsake'], ['seeker', 'gr_bloom'], ['gr_bloom', 'gr_keepsake', 'sx_joya_bell'], ['gr_keepsake', 'seeker']],
        strong: [['gr_bloom', 'gr_bloom', 'gr_keepsake'], ['seeker', 'gr_keepsake', 'sx_black_sun']] }),
      sky('hall', 'The Answering Hall', 293, 312, 4, { color: '#eef2ea', tint: '#2e3a32', op: 'eqx-s6-0402', lvl: 71,
        rooms: { strong: 1.4, vault: 1.3, puzzle: 1.2, event: 1.2, rest: 1 },
        pool: [['gr_stamp', 'balance'], ['gr_stamp', 'gr_file'], ['gr_file', 'gr_bloom', 'castle'], ['tower', 'gr_stamp'], ['gr_stamp', 'gr_file', 'gr_return']],
        strong: [['gr_stamp', 'gr_file', 'tower'], ['castle', 'tower', 'gr_file']] }),
      // The summit: the last operation's floor only (cap 313 from 4/9); the pool is never walked, it's there so the builder has one.
      sky('summit', 'The Summit', 313, 313, 1, { color: '#ffffff', tint: '#4a4a4a', op: 'eqx-s6-0409', lvl: 75,
        rooms: { rest: 1 }, pool: [['gr_stamp', 'gr_return']], strong: [['gr_stamp', 'gr_stamp', 'gr_return']] })
    );
    // Dec 28 2026: in the Sky's pools, the Solstice kinds the Granted were made from are their Granted twins (same base stats, the Sky's own art).
    const SKY_SWAP = { magus: 'gr_seat', twins: 'gr_applause', pesce: 'gr_lullaby', venus: 'gr_bloom', balance: 'gr_stamp' };
    well.forEach(b => { if (b.up) ['pool', 'strong'].forEach(k => { b[k] = b[k].map(g => g.map(x => SKY_SWAP[x] || x)); }); });
  }
  // Levels: an entry without @ gets max(its own level, the block's − 3), plus up to 4 going down; strong groups block + 2.
  const lv = (k, n) => (k.includes('@') || !E[k] ? k : `${k}@${Math.max(E[k].lvl || 1, n)}`);
  well.forEach(b => { b.strong = b.strong.map(g => g.map(k => lv(k, b.lvl + 2))); });

  /* ── Floors: data.js's builder, going down ── */
  const floors = [];
  const kindAt = (g, n) => (!g || !g.at.includes(n) ? null : Array.isArray(g.kind) ? g.kind[g.at.indexOf(n)] || g.kind[0] : g.kind);
  well.forEach((b, bi) => {
    const lands = b.landings || [], all = b.floors.concat(lands).sort((x, y) => x - y), gates = b.gates || [all[0]];
    const N = all.length, Pn = b.pool.length, win = Math.max(2, Math.ceil(Pn * 0.6));
    all.forEach((n, fi) => {
      const at = N > 1 ? Math.round(fi * (Pn - win) / (N - 1)) : 0, t = N > 1 ? fi / (N - 1) : 0;
      const top = fi === N - 1, landing = lands.includes(n), gate = gates.includes(n);
      const pool = b.pool.slice(at, at + win).map(g => g.map(k => lv(k, b.lvl - 3 + Math.round(t * 4))));
      floors.push({ id: 'f' + n, label: floorLabel(n), gameFloor: n, sky: !!b.up, block: b.name, blockId: b.id, bi, fi, t, bg: b.bg, color: b.color, tint: b.tint,
        pool, strong: b.strong, nav: fi === 0 ? 'block_' + b.id : 'floor', top, op: top ? b.op : null, landing, gate,
        access: fi === 0 || gate ? 1 : landing ? 0.3 : 0.55, layers: landing ? 3 : 5 + Math.min(2, Math.floor(bi / 2)), rooms: b.rooms || {}, lvl: b.lvl,
        guardian: kindAt(b.guardian, n), superboss: null, secret: false, ngp: false, last: false, tune: b.tune || null, tuneAfter: b.tuneAfter || null, walk: b.walk || null, stalker: b.up ? 'usher' : null });
    });
  });
  D.blocks.splice(0, D.blocks.length, ...well);
  D.floors.splice(0, D.floors.length, ...floors);

  /* ── The full moons (the ones not written yet carry date ids; the story batch that writes one keeps its id) ── */
  const op = (id, name, arcana, place, n, group, lvl) => ({ id, name, arcana, place, well: n, arena: n ? `${BG}eq-well-${n}.webp` : `${BG}eqx-darkhour-iwatodai-street.webp`, group, lvl, brief: '' });
  D.ops.splice(0, 0,
    op('eqx-knock', 'The Knock', 'Full Moon · April', 'Iwatodai', 0, ['magician@9', 'hand@8', 'hand@8'], 9),
    op('eqx-first-hill', 'The First Hill', 'Full Moon · May', 'The Well', 3, ['flash_shadow@14', 'maiden@11', 'maiden@11'], 14),
    op('eqx-second-hill', 'The Second Hill', 'Full Moon · June', 'The Well', 4, ['tide_shadow@19', 'pesce@17', 'pesce@17'], 19),
    op('eqx-third-hill', 'The Third Hill', 'Full Moon · July', 'The Well', 5, ['ballot_box@24', 'group_chat@21', 'group_chat@21'], 24),
    op('eqx-1023', 'The Fathers\u2019 Hill', 'Full Moon · October', 'The Well', 6, ['strength@37', 'effigy@34', 'effigy@34', 'effigy@34'], 37),
    op('eqx-1122', 'The Tree by the Well', 'Full Moon · November', 'The Well', 7, ['hanged@42'], 42),
    op('eqx-1221', 'Red Moon', 'Full Moon · December', 'The Well', 8, ['sx_black_sun@47', 'tower@44', 'tower@44'], 47),
    op('eqx-0120', 'The Kept', 'Full Moon · January', 'The Well', 8, ['eqb_sower@49', 'wn_harvester@46', 'wn_harvester@46'], 49),
    op('eqx-0218', 'The Rotten Rope', 'Full Moon · February', 'The Well', 8, ['eqb_rope@53', 'wn_harvester@50', 'wn_harvester@50'], 53),
    op('eqx-0305', 'The Golden Rope', 'The Last Night', 'The Well', 8, ['eqb_tiger@58', 'eqb_hill_r@54'], 58));

  /* ── Act VI: the Sky's five operations (Dec 17 2026; EQUINOX-TECH.md "Act VI fighters") ──
     Only on an Act VI night (skyOn). Each plays from its dated story event's { battle: { op, kind: 'operation' } } (battle.js
     hoOperation → fullMoon). Art (Act VI art, wired Dec 18 2026): the arenas are Kat's Sky backdrops (bg/eqx-sky-<block>.webp),
     the guardians, the Answer (three phases) and its three escorts wear their own sheets, the Answer's last beat swaps in the
     eclipse backdrop (phase.js). The Usher walks the side-on Sky (walk.js "The Usher", Dec 19 2026; floor.stalker 'usher'). Music: the first four ops play 'eqx-core' ("core to myself"); the final op at the Summit plays 'eqx-sky' ("MAKE THE SKY FALL"), Dec 18.
     Gimmicks run through engine.js's default-off D.eqxGimmicks hook; second forms through phase.js (D.eqxFormsExtra, keyed by
     each guardian's eqxPhaseKey). The Usher (the Sky's stalker): walk.js, Dec 19 2026 (the Sky walks side-on; battle.js keeps
     the Reaper off floors with stalker 'usher'). */
  if (skyOn) {
    Object.assign(D.skills, {
      e_stilling: { name: 'Stay', el: 'distress', type: 'ailment', target: 'one', ail: { id: 'stilled', chance: 0.6 }, desc: 'Something gentle asks one of you to stay where you are.' },
      e_hush: { name: 'Hush', el: 'distress', type: 'ailment', target: 'all', ail: { id: 'stilled', chance: 0.32 }, desc: 'The whole room goes still, and asks you to.' },
      e_veil: { name: 'The Veil', el: 'light', type: 'ailment', target: 'all', ail: { id: 'veiled', chance: 1 }, desc: 'Light that shows each of you what you want most.' },
      e_ovation: { name: 'Ovation', el: 'almighty', type: 'dmg', target: 'all', power: 64, sure: true, desc: 'Applause that hits like weather.' },
      e_pruning: { name: 'Pruning', el: 'slash', type: 'dmg', target: 'one', power: 58, desc: 'One clean cut, where it thinks you’ve grown too much.' },
      e_approved: { name: 'Approved', el: 'almighty', type: 'dmg', target: 'one', power: 66, sure: true, desc: 'A stamp, very hard.' }
    });
    /* Their own effect sheets (Act VI art, Dec 18 2026; equinox-battle-ui.py skill -> revamp/skill/sky-*): battle.js fxHit plays a
       skill's eqxFx once the sheet is cut. The Moon's second form and the Answer get their own copies of Bufudyne / Megidola, so
       the shared skills elsewhere keep their usual look. */
    Object.assign(D.skills.e_ovation, { eqxFx: 'sky-encore' }); Object.assign(D.skills.e_pruning, { eqxFx: 'sky-gardener' });
    Object.assign(D.skills.e_approved, { eqxFx: 'sky-clerk' }); Object.assign(D.skills.e_veil, { eqxFx: 'sky-answer-veil' });
    Object.assign(D.skills.e_stilling, { eqxFx: 'sky-answer-stilled' }); Object.assign(D.skills.e_hush, { eqxFx: 'sky-answer-stilled' });
    D.skills.e_bufudyne_moon = Object.assign({}, D.skills.e_bufudyne, { eqxFx: 'sky-moon' });
    D.skills.e_megidola_answer = Object.assign({}, D.skills.e_megidola, { eqxFx: 'sky-answer-every-prayer' });
    // An operation's boss: a guardian's shape at about Horangi's bulk (hp ×1.9 over a guardian; tuned in a jsc sim, Dec 17).
    const base = (b, lvl, name, note, o) => { const g = guard(b, lvl, name, note); g.hp = Math.round(g.hp * 1.9); return Object.assign(g, { boss: true }, o); };
    Object.assign(E, {
      sg_encore: base('dancer', 60, 'The Encore', 'A stage that won’t let the show end. Its audience is seats with coats on them, and the coats clap.',
        { aff: { light: 'null', dark: 'weak', charm: 'null', wind: 'resist' }, skills: ['e_ovation', 'e_sexy_dance', 'e_magarula', 'e_tarukaja'], gimmick: 'sky_encore', eqxPhaseKey: 'sky-encore', crowd: ['gr_applause@57', 'gr_applause@57', 'gr_seat@57'] }),
      sg_moon: base('sx_moon_rabbit', 64, 'The Moon That Doesn’t Set', 'A moon held up in the sky so the night never has to end. Every pane of glass in it is a face looking back.',
        { aff: { light: 'resist', dark: 'null', elec: 'weak', ice: 'resist' }, skills: ['e_mabufula', 'e_bufudyne', 'e_marin_karin', 'e_marakunda'], gimmick: 'sky_mirror', eqxPhaseKey: 'sky-moon' }),
      sg_gardener: base('mother', 68, 'The Gardener', 'It keeps the West Heaven Garden exactly as it was wished. It cuts back anything that grows.',
        { aff: { fire: 'weak', wind: 'resist', light: 'null', dark: 'resist' }, skills: ['e_pruning', 'e_magarula', 'e_mediarama', 'e_matarunda'], gimmick: 'sky_prune', eqxPhaseKey: 'sky-gardener' }),
      sg_clerk: base('sx_red_ink', 72, 'The Clerk of Answers', 'Every wish ever made, filed and stamped YES. It will get to yours.',
        { aff: { ice: 'weak', elec: 'resist', light: 'null', dark: 'null' }, skills: ['e_approved', 'e_mazionga', 'e_ominous', 'e_masukunda'], gimmick: 'sky_stamp', eqxPhaseKey: 'sky-clerk' }),
      sg_solar: Object.assign(worn('sx_compact', 'Her Wish', 'A Solar that was wished for. It smiles exactly right.'),
        Object.assign(S(77, { hp: 1.6, ma: 1.15 }), { skills: ['e_megidola', 'e_marin_karin', 'e_mediarama'], aff: { light: 'null', dark: 'null' }, ai: 'exploit', gimmick: 'sky_strand', cls: 'guardian' })),
      sg_answer: Object.assign(S(76, { hp: 6.8, st: 1.15, ma: 1.2, en: 1.25, ag: 1.15, lu: 1.2 }), {
        name: 'The Answer', arcana: 'Sun', aff: { light: 'null', dark: 'resist', almighty: 'normal' },
        skills: ['e_megidola_answer', 'e_hush', 'e_stilling', 'e_marin_karin', 'e_sexy_dance'], ai: 'exploit', acts: 2, gimmick: 'sky_answer',
        img: E.sx_black_sun.img, svg: E.sx_black_sun.svg, idle: E.sx_black_sun.idle, h: Math.round((E.sx_black_sun.h || 300) * 1.25), cls: 'superboss', boss: true,
        exp: Math.round(P.expFor(78) * 10), yen: P.yenFor(78) * 12, drop: 'guardian_crest', dropChance: 1,
        ailImmune: ['charm', 'fear', 'bind', 'freeze', 'shock', 'poison', 'distress', 'stilled', 'veiled'], alloutResist: 0.5,
        note: 'Everything everyone ever wished for, answered at once. It is very kind. It would like you to stay.' })
    });
    ['sg_encore', 'sg_moon', 'sg_gardener', 'sg_clerk'].forEach(k => { E[k].ailImmune = E[k].ailImmune.concat(['stilled', 'veiled']); });
    /* Their own art (Act VI art S6C23-49, Dec 18 2026; tools/femc-shadow-poses.py). The guardians' second forms are <img>-p2
       (phase.js swaps them in through EQX_PHASE's sky-* entries); the Answer's -p2 / -p3 follow its own phases (phase.js reads
       u.ansPh, the eclipse backdrop too); the three escorts each wear their own city's sheet. */
    E.sg_solar_syr = Object.assign({}, E.sg_solar); E.sg_solar_inc = Object.assign({}, E.sg_solar); E.sg_solar_seo = Object.assign({}, E.sg_solar);
    [['sg_encore', 'eqx-sky-guard-encore', 320], ['sg_moon', 'eqx-sky-guard-moon', 330], ['sg_gardener', 'eqx-sky-guard-gardener', 320],
      ['sg_clerk', 'eqx-sky-guard-clerk', 320], ['sg_answer', 'eqx-sky-answer', 380], ['sg_solar', 'eqx-sky-solar-syracuse', 250],
      ['sg_solar_syr', 'eqx-sky-solar-syracuse', 250], ['sg_solar_inc', 'eqx-sky-solar-incheon', 250], ['sg_solar_seo', 'eqx-sky-solar-seoul', 250]].forEach(([id, img, h]) => dress(id, img, h));
    const sky = n => `${BG}eqx-sky-${n}.webp`; // Kat's Sky backdrops (Act VI art S6B1-S6B5, Dec 18 2026)
    D.ops.push(
      Object.assign(op('eqx-s6-0314', 'The Encore', 'Act VI · White Day', 'The Noon Side', 8, ['sg_encore@60'], 60), { arena: sky('noon'), music: 'eqx-core' }),
      Object.assign(op('eqx-s6-0320', 'The Moon That Doesn’t Set', 'Full Moon · March', 'The Night Side', 8, ['sg_moon@64', 'sx_moon_rabbit@61'], 64), { arena: sky('night'), music: 'eqx-core' }),
      Object.assign(op('eqx-s6-0326', 'The Gardener', 'Act VI · The Garden', 'The West Heaven Garden', 8, ['sg_gardener@68', 'gr_bloom@65'], 68), { arena: sky('garden'), music: 'eqx-core' }),
      Object.assign(op('eqx-s6-0402', 'The Clerk of Answers', 'Act VI · The Hall', 'The Answering Hall', 8, ['sg_clerk@72', 'gr_stamp@69'], 72), { arena: sky('hall'), music: 'eqx-core' }),
      Object.assign(op('eqx-s6-0409', 'The Answer', 'Act VI · The Summit', 'The Summit', 8, ['sg_answer@76'], 76), { arena: sky('summit'), music: 'eqx-sky' }));
    // The first climb (story-act6-a, kind 'story'): battle.js hoScripted reads D.scripts before its generic fight.
    D.scripts = Object.assign(D.scripts || {}, {
      'eqx-s6-first-climb': () => [{ group: ['gr_applause@56', 'gr_seat@56', 'gr_return@56'], bg: sky('noon'), name: 'The Noon Side' }]
    });

    /* Gimmicks (engine.js D.eqxGimmicks.attach(S, A) → hooks by name; init(u), turn(u, ev), move(u, ev) → { skill, target } or
       { eqx: true, … } played by special(u, mv, ev)). */
    const pct = u => u.hp / u.maxHp;
    D.eqxGimmicks = {
      attach(S, A) {
        const say = (ev, text, u) => ev.push({ t: 'msg', text, src: u && u.id });
        const tag = (ev, t, label, cls) => ev.push({ t: 'status', tgt: t.id, label, cls: cls || 'debuff' });
        const summon = (u, kinds, each, ev) => {
          const ids = kinds.map(k => { const e = A.makeEnemy(k, 'e' + S.uid++, 0); if (each) each(e); S.units.push(e); return e.id; });
          if (ev && ids.length) ev.push({ t: 'summon', src: u.id, ids, kind: u.kind });
          return ids;
        };
        const def = u => D.enemies[u.kind] || {};
        return {
          // The Encore heals while its crowd is up: break the crowd first. Its second form (phase.js): the crowd stands and joins it.
          sky_encore: {
            init(u) { summon(u, def(u).crowd || [], e => { e.crowd = true; }); },
            turn(u, ev) {
              const n = A.alive(A.foes()).filter(f => f.crowd).length;
              if (n && u.hp < u.maxHp) { A.heal(u, u, u.maxHp * 0.04 * n, ev); if (!u.encoreSaid) { u.encoreSaid = true; say(ev, 'The coats clap. The Encore drinks it in and stands taller.', u); } }
            }
          },
          // The mirrors copy the party's last damaging skill back at them, every other turn.
          sky_mirror: {
            move(u, ev) {
              u.mirN = (u.mirN || 0) + 1;
              const id = S.lastPartySkill, sk = id && A.skillOf(id);
              if (u.mirN % 2 === 0 && sk && sk.type === 'dmg') { const t = A.pick(A.alive(A.party())); if (t) { tag(ev, u, 'MIRRORED', 'buff'); return { skill: id, target: t.id }; } }
              return null;
            }
          },
          // Pruning: one party buff cut back at the start of each of its turns.
          sky_prune: {
            turn(u, ev) {
              const c = A.alive(A.party()).map(p => ({ p, st: ['atk', 'def', 'agi'].filter(s => p.buffs[s] > 0).sort((a, b) => p.buffs[b] - p.buffs[a])[0] })).filter(x => x.st);
              if (!c.length) return;
              const x = A.pick(c); x.p.buffs[x.st] = 0; x.p.buffT[x.st] = 0; tag(ev, x.p, 'PRUNED');
            }
          },
          // Stamped: every other turn one member is marked; their next action doesn't happen (engine skipNext).
          sky_stamp: {
            turn(u, ev) {
              u.stampN = (u.stampN || 0) + 1;
              if (u.stampN % 2) return;
              const t = A.pick(A.alive(A.party()).filter(p => !p.skipNext)); if (!t) return;
              t.skipNext = true; tag(ev, t, 'STAMPED'); say(ev, `The Clerk stamps ${t.name}’s next move. It’s already been answered.`, u);
            }
          },
          sky_strand: { init(u) { u.link = true; } },
          /* The Answer. Phase 1 (Lv 76): answers first (a 1-hour dial cost, two actions), Hush / Stay / Charm. Below 66%: phase 2
             (Lv 77), three of her own wishes tied to it (shieldUp: nothing hurts any of them while the tie holds; only Six Strands
             cuts it, granted here with full gauges). Below 33% with the ties cut: phase 3 (Lv 78), the Veil every turn; after two of
             its turns Haechan's cover (the story's beat), the Veil stops and the duo becomes Eclipse (six.js), which ends it.
             It can't fall to a blow before then (holdOn). */
          sky_answer: {
            init(u) { u.dialCost = 1; u.holdOn = true; u.ansPh = 1; u.ansN = 0; },
            turn(u, ev) {
              if (u.ansPh === 1 && pct(u) <= 0.66) {
                u.ansPh = 2; u.lvl = 77; u.acts = 1; u.dialCost = null; u.linked = true;
                summon(u, ['sg_solar_syr@77', 'sg_solar_inc@77', 'sg_solar_seo@77'], e => { e.link = true; }, ev);
                say(ev, 'Three of her step out of the light, each tied to it by a thread. Nothing touches any of them while it holds.', u);
                S.sixGrant = true; A.party().filter(p => !p.dead && !p.assistOf).forEach(p => { p.th = 100; });
                A.party().filter(p => !p.dead && !p.assistOf).forEach(p => tag(ev, p, 'SIX STRANDS', 'buff'));
              }
              if (u.ansPh === 2 && !u.linked && pct(u) <= 0.33) {
                u.ansPh = 3; u.lvl = 78; u.veilN = 0;
                say(ev, 'The Answer opens all the way. The light is total.', u);
              }
              if (u.ansPh === 3 && !D.eclipseNow && u.veilN >= 2) {
                D.eclipseNow = true; S.duoUsed = false;
                A.party().forEach(p => { if (!p.dead && p.ail && p.ail.id === 'veiled') p.ail = null; if (!p.dead && (p.mid === 'solar' || p.mid === 'haechan')) p.th = 100; });
                say(ev, 'Something passes in front of the light. For the first time tonight, you can look at it.', u);
                A.party().filter(p => p.mid === 'haechan' && !p.dead).forEach(p => tag(ev, p, 'ECLIPSE', 'buff'));
              }
            },
            move(u, ev) {
              u.ansN++;
              if (u.ansPh === 1) {
                const k = u.ansN % 3, t = A.pick(A.alive(A.party()));
                if (k === 1) return { skill: 'e_hush', target: t && t.id };
                if (k === 2 && t) return { skill: 'e_stilling', target: t.id };
                return null;
              }
              if (u.ansPh === 3 && !D.eclipseNow) { u.veilN++; return { skill: 'e_veil', target: (A.alive(A.party())[0] || {}).id }; }
              return null;
            }
          }
        };
      }
    };
    D.eclipseNow = false;

    /* Second forms (phase.js D.eqxFormsExtra): at half HP, after the cut-scene. Levels as the bible's 60 / 64 / 68 / 72. */
    D.eqxFormsExtra = {
      lines: {
        'sky-encore': 'Everybody up. Everybody. Nobody leaves before the encore.',
        'sky-moon': 'All of me, all at once. Look at us. Don’t look away.',
        'sky-gardener': 'There. Isn’t that pretty? Hold still and I’ll make you pretty too.',
        'sky-clerk': 'Approved. Approved. Approved. Approved. Approved.'
      },
      forms: {
        // The audience stands up and becomes it: the crowd is gone into it (stronger per head), two actions.
        'sky-encore': { nav: 'eqxForm_skyEncore', aff: { light: 'null', dark: 'weak', charm: 'null', wind: 'resist', strike: 'weak' }, skills: ['e_ovation', 'e_sexy_dance', 'e_magarula', 'e_heat_wave'], acts: 2, stats: { st: 1.08, ma: 1.08 },
          turn(u, ev, X) {
            if (u.eqx.stood) return; u.eqx.stood = true;
            const crowd = X.A.alive(X.A.foes()).filter(f => f.crowd);
            crowd.forEach(f => { X.A.kill(f, ev); }); X.A.check();
            if (crowd.length) { u.st *= 1 + 0.05 * crowd.length; u.ma *= 1 + 0.05 * crowd.length; X.msg(`The audience stands up, all ${crowd.length} of them, and walks into the Encore.`, u); }
          } },
        // The reflections merge: it copies every turn now.
        'sky-moon': { nav: 'eqxForm_skyMoon', aff: { light: 'resist', dark: 'null', elec: 'weak', ice: 'drain' }, skills: ['e_mabufula', 'e_bufudyne_moon', 'e_marin_karin', 'e_megidola'], stats: { ma: 1.1 },
          move(u, ev, X) {
            const id = X.S.lastPartySkill, sk = id && X.A.skillOf(id), t = X.pickOpen();
            if (sk && sk.type === 'dmg' && t) { X.status(u, 'MIRRORED', 'buff'); return { skill: id, target: t.id }; }
            return null;
          } },
        // A crown of white flowers: every third turn it plants two more of its blooms (three times at most).
        'sky-gardener': { nav: 'eqxForm_skyGardener', aff: { fire: 'weak', wind: 'null', light: 'null', dark: 'resist' }, skills: ['e_pruning', 'e_magarula', 'e_mediarama', 'e_matarunda'], stats: { en: 1.1 },
          init(u) { u.eqx.n = 0; },
          move(u, ev, X) { if (u.eqx.n++ % 3 === 0 && (u.eqx.waves || 0) < 3 && X.A.alive(X.A.foes()).length < 4) { u.eqx.waves = (u.eqx.waves || 0) + 1; return { eqx: true, skill: 'e_mediarama' }; } return null; },
          special(u, mv, ev, X) { X.summon(u, ['gr_bloom@66', 'gr_bloom@66'], null, 'BLOOM', 'It plants two more.'); return 0; } },
        // It comes apart into stamps: many weak bodies, and it keeps stamping.
        'sky-clerk': { nav: 'eqxForm_skyClerk', aff: { ice: 'weak', elec: 'resist', light: 'null', dark: 'null', pierce: 'weak' }, skills: ['e_approved', 'e_mazionga', 'e_ominous', 'e_approved'],
          init(u) { u.eqx.split = false; },
          turn(u, ev, X) {
            if (u.eqx.split) return; u.eqx.split = true;
            X.summon(u, ['gr_stamp@68', 'gr_stamp@68', 'gr_stamp@68', 'gr_stamp@68'], null, 'APPROVED', 'It comes apart into stamps.', null, e => { e.maxHp = e.hp = Math.round(e.maxHp * 0.35); });
          } }
      }
    };
    Object.assign(D.nav, {
      'eqx-s6-0314': ['A stage, up here? The seats are all full, and none of them are people. Break up the crowd first. It’s feeding on them.', 'surprised'],
      'eqx-s6-0320': ['It’s copying you. Whatever you throw, it learns. Think before you show it something big.', 'serious'],
      'eqx-s6-0326': ['It cuts away anything that helps you. Don’t lean on buffs here.', 'neutral'],
      'eqx-s6-0402': ['It marks one of you and that turn just… doesn’t happen. Watch who it stamps.', 'surprised'],
      'eqx-s6-0409': ['It answers before you can ask. Hold on to each other. Whatever it shows you, it isn’t real.', 'sad'],
      eqxForm_skyEncore: ['The audience is standing up! They’re all going into it!', 'surprised'],
      eqxForm_skyMoon: ['All the reflections just became one. It copies everything now!', 'surprised'],
      eqxForm_skyGardener: ['Flowers… it’s wearing them. More are coming up around you!', 'surprised'],
      eqxForm_skyClerk: ['It came apart! There are dozens of them now. Find the real one!', 'surprised']
    });
  }

  /* ── Fuuka, from the top of the rope ── */
  Object.assign(D.nav, {
    block_mouth: ['The Mouth. I can hear you fine from up here. It gets harder the further down you go.', 'neutral'],
    block_doorstep: ['There are doors all over my screen… Don’t open any you don’t have to.', 'surprised'],
    block_firsthill: ['It’s snowing on my readings. I didn’t know that could happen. Stay close together.', 'surprised'],
    block_secondhill: ['The water’s standing up on both sides of you. It isn’t moving. Please don’t touch it.', 'surprised'],
    block_thirdhill: ['There’s static on every channel down there… I can still hear you. Mostly.', 'neutral'],
    block_roadhome: ['A road… it goes on for miles in a space that can’t be miles wide. Keep walking.', 'neutral'],
    block_tree: ['Something’s growing down through the Well. I can hear it whispering. Don’t listen to it.', 'surprised'],
    block_field: ['I can barely hear you down there. If you can hear me, come back up before the hour ends.', 'sad'],
    mapStart: ['I’ll guide you from up here. The stairs are somewhere ahead.', 'neutral'],
    stairs: ['The stairs! Ready to go down?', 'neutral'],
    barrier: ['The way down is sealed. Something’s waiting below this block for the full moon.', 'surprised'],
    barrierOpen: ['The way down’s open. We got through this one already.', 'happy']
  });
  D.events.lines.splice(0, D.events.lines.length,
    ['Your voices sound very far away tonight. Keep talking so I can hear you.', 'neutral'],
    ['There’s water dripping somewhere near you. Upward. I don’t like that.', 'surprised'],
    ['Solar, your readings flickered just now. Are you okay?', 'surprised'],
    ['The walls keep shifting. The Well never looks the same twice.', 'neutral'],
    ['Everyone’s doing great. I’m keeping an eye on all of you.', 'happy'],
    ['There’s a coffin here… no, it’s empty. That’s strange.', 'sad'],
    ['Please stop poking things. …I can hear you poking things.', 'neutral'],
    ['I can hear the rope from up here. Not the people on it. Say something, so I know.', 'sad'],
    ['Every time you go round a corner my map draws a door there. I keep erasing them.', 'surprised'],
    ['I picked up a signal that doesn’t belong here. It sounded like a phone ringing.', 'surprised'],
    ['I can hear the rope creaking from here. It’s holding. It’s fine.', 'neutral'],
    ['Solar, Haenim reacted to something in this room. Does it feel familiar?', 'neutral']);
  // Dec 12 2026 (Kat): more gore. Six more of Fuuka's event-room lines.
  D.events.lines.push(
    ['There’s a smell on your channel. I can’t smell through a headset. I can smell it anyway. It’s like pennies.', 'sad'],
    ['Something in that room was a person once. It’s spread out a bit now. Please don’t step in it.', 'sad'],
    ['The floor’s warm under you. Body warm. It shouldn’t be. Keep moving.', 'surprised'],
    ['I counted the coffins on this floor. One of them is open, and it’s full, and it isn’t a person in there. Not anymore.', 'sad'],
    ['There’s writing on the wall by the door. It’s in somebody’s… it’s not paint. Don’t read it. I already did.', 'sad'],
    ['Someone’s dripping, near you. Not one of you. I checked twice. It’s coming from the ceiling.', 'surprised']);
  // Fuuka's, wherever they play (battle.js reads a line's 4th element as its speaker; below Chenle's floors she still talks from the top).
  D.events.lines.forEach(l => { l[3] = 'fuuka'; });

  // battle.js: the hub, the barrier and the stairs (unset = Tartarus's words).
  D.dungeon = { name: 'The Well', caps: 'THE WELL', up: 'down', higher: 'deeper', climb: 'Go on down', top: 'Bottom', hint: 'Go as deep as you like', entrance: 'The mouth of the Well', tonight: 'Tonight’s descent', floor: floorLabel, keep: 'Keep going down', atStairs: 'At the bottom of the stairs',
    reaper: STALKER, reaperWord: 'Mother', reaperIntro: 'two knocks, and the door opens' };
  // Nov 22 (Kat: the Well still said Tartarus): the key, Fuuka's lines that named the tower, two events' wording.
  if (D.items && D.items.tartarus_key) Object.assign(D.items.tartarus_key, { name: 'Well Key', desc: 'An old iron key on a wet string. Opens one locked chest in the Well.' });
  Object.assign(D.nav, {
    arrive: ['Something’s waiting right at the bottom of the stairs.', 'neutral'],
    locked: ['It’s locked. A Well Key would open it.', 'neutral'],
    sealed: ['The way down is sealed for now. The Well hasn’t opened any deeper.', 'neutral'],
    vault: ['A vault! A Well Key would open it… or its guards will, if you beat them.', 'neutral'],
    // The Mother (the stalker): the warning, her arrival, the fight's opening line, and if anyone ever beats her.
    reaperNear: ['Somebody’s humming on this floor. It isn’t any of you. It’s getting closer… find the stairs.', 'surprised'],
    reaperCame: ['Two knocks. She’s here. Don’t answer her. Get to the stairs, now!', 'sad'],
    reaper: [['Don’t look at her face. Please, just run!', 'She’s still humming. She’s humming while she… RUN!', 'She doesn’t read as a Shadow. She reads as a house. Run!'], 'sad'],
    reaperWin: ['She… folded up. Right down onto her knees, like she’s waiting to be tucked in. You beat her. I don’t want to know how.', 'surprised']
  });
  const TTW = W.FemcTartarus;
  (TTW && TTW.EVENTS || []).forEach(e => {
    if (e.id === 'lift') e.body = e.body.replace('Tartarus doesn’t have elevators.', 'The Well doesn’t have elevators.');
    if (e.id === 'charm') e.body = e.body.replace('on the way up', 'on the way down');
    // Nov 28 2026 (sweep 2): its "Junpei, if he were here" line can play after the year has lost him; the Well's own aftertaste.
    if (e.id === 'lift') e.choices.forEach(x => { if (x.v === 'no') x.run = () => 'Everyone takes the stairs. Behind you the button stays lit for a long time, the way a porch light does for somebody who’s late.'; });
  });

  /* ══════════ The Well's own rooms (Nov 23 2026; EQUINOX-TECH.md "The Well is its own place") ══════════
     tartarus.js plays event rooms and arrival events from FemcTartarus.EVENTS (same array, changed here in place, Equinox only):
     the Tartarus events that only make sense going up a tower leave the list, a few are reworded, and the Well's own join it.
     Format as tartarus.js (id, who, when(c, floor), weight, title, body, say, choices[{ v, label, small, need, off, run }]).
     `floor.bi` is the Well's block (1 Doorstep … 7 Sorghum Field); `since(c, 'M/D')` reads the night's date from the handoff.
     A member moment needs that member in the party (`who`, or `when` for two); nobody who can die speaks unless they're there. */
  const TT = W.FemcTartarus;
  if (!TT || !TT.EVENTS) return;
  const ord = md => { const [m, d] = String(md).split('/').map(Number); return (m >= 4 ? m - 4 : m + 8) * 100 + d; }; // the year runs April → March
  // Dec 16 2026 (Act VI): a night in April 2011 or later (the calendar extension) is past every bare 'M/D' of the year.
  const lateYear = h => { const y = +String((h && h.iso) || '').slice(0, 4), m = +String((h && h.iso) || '').slice(5, 7); return y > 2011 || (y === 2011 && m >= 4); };
  const since = (c, md) => !!(c.HO && c.HO.date && c.HO.date.md) && (lateYear(c.HO.date) || ord(c.HO.date.md) >= ord(md));
  const one = (c, a) => a[Math.floor(c.rand() * a.length)];
  const team = c => c.roster().map(m => m.id);
  const has = (c, ...ids) => { const t = team(c); return ids.every(id => t.includes(id)); };
  const heal = (c, hp, sp, only) => c.carryEach(u => { if (only && u.mid !== only) return; u.hp = Math.min(u.maxHp, Math.round(u.hp + u.maxHp * hp)); u.sp = Math.min(u.maxSp, Math.round(u.sp + u.maxSp * sp)); });
  const th = (c, n) => c.carryEach(u => { u.th = Math.min(100, (u.th || 0) + n); });
  const steps = (c, n) => { if (c.run.map) c.run.map.steps = Math.max(0, c.run.map.steps + n); }; // + sooner, − further off
  const edge = (c, n = 1) => { c.run.ttEdge = (c.run.ttEdge || 0) + n; };
  const ward = (c, n = 1) => { c.run.ttWard = (c.run.ttWard || 0) + n; };
  const favour = (c, n = 1) => { c.run.ttExp = { n, v: 0.25 }; };
  const item = (c, f, up = 0) => { const T = D.map.chest.items, id = one(c, T[Math.min((f.bi || 0) + up, T.length - 1)]); c.addItem(id, 1); c.persist(); return D.items[id].name; };
  const cash = (c, f, base) => { const y = Math.round(base * (1 + (f.bi || 0)) * (1 + c.rand()) / 10) * 10; c.save.yen += y; c.persist(); return c.yen(y); };
  const ambush = (c, f) => c.fight({ group: one(c, f.pool).slice() });
  const toStairs = c => { const map = c.run.map, { prev } = c.MAP.bfs(map, map.stairs); let k = map.pos, i = 0; while (k && k !== map.stairs && i++ < 40) { const n = c.MAP.get(map, k); n.seen = n.known = true; n.route = true; k = prev[k]; } };
  const look = (c, depth) => { const map = c.run.map, { dist } = c.MAP.bfs(map, map.pos); let found = 0; map.nodes.forEach(n => { if (dist[n.id] <= depth) { if (n.hidden && !n.found) { n.found = true; found++; } n.seen = n.known = true; } }); return found; };
  // One of whatever Solar carries most of (never a key): what the Well takes when it's given something.
  const take = c => { const e = Object.entries(c.save.items || {}).filter(([k, n]) => n > 0 && D.items[k] && D.items[k].type !== 'key').sort((a, b) => b[1] - a[1])[0]; if (!e) return null; c.save.items[e[0]]--; if (!c.save.items[e[0]]) delete c.save.items[e[0]]; c.persist(); return D.items[e[0]].name; };
  const inBlock = (...bis) => (c, f) => bis.includes(f.bi);

  // Tartarus's own: out where they only fit a tower going up (or say "the Dark Hour"), reworded where one word was wrong.
  const OUT = ['echo', 'tiny', 'yuka-arrow', 'phone'];
  for (let i = TT.EVENTS.length - 1; i >= 0; i--) if (OUT.includes(TT.EVENTS[i].id)) TT.EVENTS.splice(i, 1);
  const SHARED = new Set(TT.EVENTS); // Tartarus's own (the Act VI Sky filter at the end leaves these be)
  TT.EVENTS.forEach(e => {
    if (e.id === 'bag') e.choices.forEach(x => { if (x.v === 'take') x.run = (c, f) => `You find a ${item(c, f)} and leave the rest. It’ll be by the wall when the red hour ends.`; });
    if (e.id === 'radio') e.body = e.body.replace('counting up', 'counting down');
    if (e.id === 'vending') e.choices.forEach(x => { if (x.v === 'kick') { const r = x.run; x.run = c => String(r(c)).replace('Something above may have heard', 'Something below may have heard'); } });
  });
  if (TT.BANTER) {
    const sw = (id, a, b) => { const L = TT.BANTER[id]; if (L) L.forEach((t, i) => { if (t === a) L[i] = b; }); };
    sw('jihoon', 'This tower has zero respect for my cardio.', 'This well has zero respect for my cardio. Going down is still cardio. I checked.');
    sw('minji', 'The light up here is unreal. I wish I could film it.', 'The light down here is wrong. I keep filming it anyway.');
    sw('haechan', 'Who decided stairs were a good idea. Who.', 'Who decided down was a direction you could just keep going in. Who.');
    sw('junpei', 'Yo, how many floors does this thing even have?', 'Yo, how deep does this thing even go? …Don’t answer that.');
  }
  // Map chatter by block (tartarus.js chatter(): the navigator's line when nobody in the party talks). Fuuka above, Chenle from the Third Hill.
  if (TT.BLOCK_LINES) Object.assign(TT.BLOCK_LINES, {
    mouth: ['The rope’s right above you. I can see it from here. It’s the brightest thing on my screen.', 'It’s so quiet. Wells are supposed to echo.'],
    doorstep: ['Somebody’s knocking. Not on a door near you. On all of them, a little.', 'The streets are on the ceiling. Please don’t look up for too long, you’ll get dizzy.'],
    firsthill: ['There’s applause on my readings. Nobody’s clapping. I checked twice.', 'It’s snowing on you and nowhere else.'],
    secondhill: ['The water hasn’t moved since you came in. Not once.', 'Something in the tide wall is breathing in time with you. Please breathe differently.'],
    thirdhill: ['Static on the left. Static on the right. You’re in the quiet bit. Stay in the quiet bit.', 'Every phone on this block just lit up. Not yours. Don’t check yours.'],
    roadhome: ['The road’s longer than the floor. I don’t know how. Just walk, I’ll count.', 'Someone’s walking behind you, same speed. When you stop, they stop. Don’t stop.'],
    tree: ['The roots are dripping on my map. Like actually, I can hear it in the headset.', 'The fruit’s talking. Low volume. Don’t turn it up.'],
    field: ['Everything down here is breathing slow. Like a server with nobody on it.', 'Fuuka-noona can’t hear you this far down. I can. Barely. Keep talking.']
  });

  // Dec 11 2026 (Kat: more gore): one more line per block, darker.
  if (TT.BLOCK_LINES) Object.entries({
    mouth: 'There’s something knotted in the rope above you. Don’t look up. I mean it. It’s hair.',
    doorstep: 'One of the doors you passed is bleeding under the gap. It wasn’t, before.',
    firsthill: 'The snow’s warm on my readings. Body warm. Please keep moving.',
    secondhill: 'There are a lot of people under the water. None of them are moving either.',
    thirdhill: 'Someone’s screaming on every frequency. The same scream, on a loop. Don’t wait for the end of it.',
    roadhome: 'The road’s wet up ahead. It hasn’t rained. Walk on the white line.',
    tree: 'The tree’s eating something. I can hear it chewing. Just go round.',
    field: 'The rows go further than I can see. There’s something lying at the end of every one.'
  }).forEach(([k, t]) => { if (Array.isArray(TT.BLOCK_LINES[k])) TT.BLOCK_LINES[k].push(t); });

  const WELL_EVENTS = [
    /* ── The Doorstep: Iwatodai upside down, doors everywhere, every one knocking ── */
    { id: 'wl-knock', when: inBlock(1), title: 'TWO KNOCKS', body: 'A door set flat into the floor, like a cellar hatch. Something knocks on it from underneath. Twice. Then it waits, politely, for someone to answer.',
      choices: [
        { v: 'knock', label: 'Knock back', run: async (c, f) => (c.rand() < 0.5 ? `The knocking stops. After a while the hatch opens a crack, and a ${item(c, f)} is pushed through it. Then it shuts.` : ambush(c, f)) },
        { v: 'stand', label: 'Stand on it until it stops', run: c => { steps(c, -3); return 'It takes a long time. Everyone stands on it. When it finally stops, the floor feels quieter: the Mother is 3 steps further off.'; } }] },
    { id: 'wl-ceiling', when: inBlock(1), title: 'A ROOM IN THE CEILING', body: 'A door in the ceiling hangs open. Through it, upside down, a kitchen: a table, a lamp, a chair, someone sitting in the chair with their back to you. The back of their shirt is split from the collar to the belt, neatly, along a seam that isn’t a seam, and there is nothing inside but dark.',
      choices: [
        { v: 'shut', label: 'Reach up and close it', run: c => { ward(c); return 'The door is heavier than it looks and it doesn’t want to close. It closes. Nobody says anything for a while. The next fight starts with Defense up.'; } },
        { v: 'look', label: 'Keep looking', run: c => { th(c, 15); steps(c, 2); return 'It doesn’t turn round. It doesn’t have to. Everyone’s Theurgy gauge rises, and the Mother comes 2 steps sooner.'; } }] },
    { id: 'wl-milk', when: inBlock(1), title: 'MILK BOTTLES', body: 'Four milk bottles on a doorstep, the doorstep on the ceiling. They don’t fall. Three are cold. One is warm, like it was just put out for somebody.',
      choices: [
        { v: 'warm', label: 'Take the warm one', run: c => { heal(c, 0.1, 0.1); return 'It’s milk. It’s just milk. Everyone has a mouthful, and everyone gets 10% HP and SP back, and nobody says where it came from.'; } },
        { v: 'leave', label: 'Leave them for whoever lives here', run: (c, f) => `You leave them. Under the fourth bottle, held down like a note for the milkman: ${cash(c, f, 40)}.` }] },
    { id: 'wl-sign', when: inBlock(1), title: 'A SIGN ON A DOOR', body: 'A door with a hand-written sign taped to it: PLEASE KNOCK. Under it, in smaller writing, in a different pen: PLEASE DON’T.',
      choices: [
        { v: 'knock', label: 'Knock', run: async (c, f) => (c.rand() < 0.4 ? `Nobody answers. The door swings open on a coat closet with ${cash(c, f, 60)} in a pocket. Nobody feels better about it.` : ambush(c, f)) },
        { v: 'dont', label: 'Don’t', run: c => { steps(c, -2); return 'A voice behind the door says thank you. That’s worse. Everyone walks quickly: the Mother is 2 steps further off.'; } }] },

    /* ── The First Hill: a snowed-in campus, mirrored; every stage light is a face; the audience is coffins with the lids off ── */
    { id: 'wl-light', when: inBlock(2), title: 'A STAGE LIGHT', body: 'A stage light on a stand swings round to follow Solar. When it’s close you can see it isn’t a bulb. It’s a face, eyes shut, lit from the inside and warm as a lamp. Its mouth is open a little, as if it’s waiting for its cue.',
      choices: [
        { v: 'line', label: 'Give it a line', small: '“Thank you for coming.”', run: c => { favour(c); return 'The face smiles with its eyes still shut and goes dark, satisfied. The next fight gives 25% more EXP.'; } },
        { v: 'turn', label: 'Turn it to the wall', run: c => { look(c, 2); return 'With the light off, the dark is easier to read. The rooms nearby show on the map.'; } }] },
    { id: 'wl-seats', when: inBlock(2), title: 'THE AUDIENCE', body: 'Rows of coffins stood on their ends like theatre seats, lids off, every one of them empty, and every one of them warm, as if the audience only just got up. A printed programme on each.',
      choices: [
        { v: 'prog', label: 'Take a programme', run: (c, f) => `The programme lists tonight’s cast. It’s you. Everyone. In order of who falls first. Folded inside it: a ${item(c, f)}.` },
        { v: 'bow', label: 'Bow', run: c => { edge(c); return 'Solar bows. Somewhere, on the wrong beat, applause. Everyone wants to hit something: the next fight starts with Attack up.'; } }] },
    { id: 'wl-snow', when: inBlock(2), title: 'SNOW, GOING UP', body: 'Snow is falling upward off the quad, slowly, past the dark windows, back into a sky that isn’t there.',
      choices: [
        { v: 'catch', label: 'Catch some', run: c => { heal(c, 0, 0.12); return 'It tastes of nothing. It’s cold enough to wake everyone up: 12% SP back.'; } },
        { v: 'go', label: 'Keep your head down', run: c => { toStairs(c); return 'Heads down, nobody watching the sky, the path is easy to follow. The way to the stairs is marked on the map.'; } }] },
    { id: 'wl-encore', when: inBlock(2), title: 'ENCORE', body: 'Somewhere past the stage lights a crowd is chanting for an encore. It’s chanting Solar’s name. It doesn’t know how to say it, so it’s doing its best.',
      choices: [
        { v: 'give', label: 'Give them one', small: 'A fight', run: async (c, f) => ambush(c, f) },
        { v: 'exit', label: 'Exit, stage left', run: c => { steps(c, -3); return 'You leave to thunderous silence. The Mother is 3 steps further off.'; } }] },

    /* ── The Second Hill: the tide out, the mud as a floor, the tide standing up in walls (nameless shapes in it, never people) ── */
    { id: 'wl-tide', when: inBlock(3), title: 'THE WALL OF WATER', body: 'The tide stands straight up beside the path, flat as glass. A long way in, something hangs in the water. It might once have been the shape of a person and isn’t now. As you watch, a thin string of bubbles leaves it and climbs. It’s breathing.',
      choices: [
        { v: 'touch', label: 'Put a hand on the water', run: c => { th(c, 15); steps(c, 2); return 'Cold. The shape turns toward the warmth, very slowly, and Solar takes her hand back before it gets there. Everyone’s Theurgy gauge rises, and the Mother comes 2 steps sooner.'; } },
        { v: 'walk', label: 'Keep walking', run: c => { steps(c, -2); return 'Nobody looks at the wall again. The Mother is 2 steps further off.'; } }] },
    { id: 'wl-bucket', when: inBlock(3), title: 'A TIN BUCKET', body: 'A tin bucket on the mud with a stone on its lid. Something inside is knocking to be let out, patiently.',
      choices: [
        { v: 'open', label: 'Lift the lid', run: async (c, f) => (c.rand() < 0.6 ? `Clams. Just clams, opening and closing. Under them, in the cold water: a ${item(c, f)}.` : ambush(c, f)) },
        { v: 'leave', label: 'Leave the stone where it is', run: () => 'Somebody put it there for a reason.' }] },
    { id: 'wl-boat', when: inBlock(3), title: 'A ROWING BOAT', body: 'A rowing boat sits on the mud, oars shipped, with a painted sign: BOATS FOR HIRE · ¥200 AN HOUR. The tide hasn’t moved in hours. Possibly years.',
      choices: [
        { v: 'pay', label: 'Pay anyway · ¥200', off: c => c.save.yen < 200, run: c => { c.save.yen -= 200; c.persist(); favour(c, 2); return 'You leave the coins on the seat. It feels like the polite thing to do. The next two fights give 25% more EXP.'; } },
        { v: 'sit', label: 'Sit in it for a minute', run: c => { heal(c, 0.08, 0.08); return 'Nobody rows. Nobody goes anywhere. It’s the best minute of the night: 8% HP and SP back.'; } }] },
    { id: 'wl-salt', when: inBlock(3), title: 'A LINE OF SALT', body: 'Someone has poured a line of salt across the path, carefully, without a gap. On the far side the mud is smooth. On this side it’s covered in footprints, all of them stopping at the line.',
      choices: [
        { v: 'step', label: 'Step over it carefully', run: c => { ward(c, 2); return 'Nobody’s shoe touches the salt. The prints don’t follow. The next two fights start with Defense up.'; } },
        { v: 'scuff', label: 'Scuff a way through', small: 'Faster', run: c => { toStairs(c); steps(c, 3); return 'It’s quicker, and the way to the stairs is marked on the map. Behind you, a lot of somebodies step over the gap. The Mother comes 3 steps sooner.'; } }] },

    /* ── The Third Hill: school halls in white static; lockers that bleed flour; phones lit with messages that only say stay ── */
    { id: 'wl-lockers', when: inBlock(4), title: 'LOCKERS', body: 'A row of lockers. From under every door, flour runs out in a thin white trickle and heaps on the floor like sand in an hourglass. One locker has a padlock and a name tag scratched blank.',
      choices: [
        { v: 'open', label: 'Open the padlocked one', run: (c, f) => `It isn’t locked; the padlock was for show. Packed in flour to the brim: a ${item(c, f, 1)}. Solar’s hands stay white for the rest of the night.` },
        { v: 'shut', label: 'Leave them shut', run: c => { steps(c, -2); return 'The trickle keeps going behind you, a little faster, like it’s cross. The Mother is 2 steps further off.'; } }] },
    { id: 'wl-phones', when: inBlock(4), title: 'PHONES', body: 'A classroom with a phone on every desk, face up, every screen lit. The same message on each, from a number with no name: stay. A new one comes in while you watch. stay.',
      choices: [
        { v: 'down', label: 'Turn them face down', run: c => { steps(c, -3); return 'One at a time. Thirty-one of them. The last one buzzes under Solar’s palm as she turns it. The Mother is 3 steps further off.'; } },
        { v: 'reply', label: 'Reply', small: '“no.”', run: async (c, f) => { c.run.ttSnare = true; const r = await ambush(c, f); return r; } }] },
    { id: 'wl-ballot', when: inBlock(4), title: 'A BALLOT BOX', body: 'A ballot box on a desk in the hall, for an election that seems to be going on right now. Every slip in it has the same name on it. It’s Solar’s.',
      choices: [
        { v: 'count', label: 'Count them', run: (c, f) => `Four hundred and twelve, unanimous. Taped to the bottom of the box, like a campaign donation: ${cash(c, f, 50)}.` },
        { v: 'concede', label: 'Concede', run: c => { edge(c); return 'Solar declines the office. The static claps politely. The next fight starts with Attack up.'; } }] },
    { id: 'wl-pa', when: inBlock(4), title: 'AN ANNOUNCEMENT', body: 'The chime for an announcement, the one every school has. Then a voice made of static reads out a list of names to report to the office. None of them are names. It’s getting closer to the end of the list.',
      choices: [
        { v: 'listen', label: 'Listen to the end', run: c => { look(c, 2); th(c, 10); return 'The last name is just the sound of someone breathing in. Then the chime. Everyone’s ears are sharper for it: the rooms nearby show on the map, and Theurgy rises a little.'; } },
        { v: 'pull', label: 'Pull the speaker wire', run: c => { steps(c, -4); return 'Quiet. Real quiet, the first all night. The Mother is 4 steps further off.'; } }] },
    // Kat's eq-well-5-events cell 6 (Nov 27): the television on its trolley got its own room
    { id: 'wl-tv', when: inBlock(4), title: 'THE TELEVISION', body: 'An old television on a school trolley, the kind wheeled in for a film on the last day of term. White static, no sound. When Solar steps closer, the static leans toward her the way a crowd does.',
      choices: [
        { v: 'watch', label: 'Watch it', run: c => { th(c, 15); return 'For one second the static is a classroom seen from the back row, and every head in it turns round. Then static again. Theurgy rises.'; } },
        { v: 'off', label: 'Switch it off', run: c => { steps(c, -2); return 'The picture shrinks to one white dot and stays there, watching, long after it should have gone out. The Mother is 2 steps further off.'; } }] },

    /* ── The Road Home: a night road over hills; baskets of rice cakes left on it; shoes on the steps with feet still in them ── */
    { id: 'wl-basket', when: inBlock(5), title: 'A BASKET ON THE ROAD', body: 'A basket in the middle of the road under a clean cloth. Rice cakes, white, still soft. Solar counts twelve. She counts again and there are eleven.',
      choices: [
        { v: 'eat', label: 'Take one each', run: c => { heal(c, 0.2, 0.2); steps(c, 3); return 'They’re good. They’re so good. Far down the road, something that was walking has stopped. Everyone gets 20% HP and SP back, and the Mother comes 3 steps sooner.'; } },
        { v: 'leave', label: 'Leave them', run: c => { ward(c); return 'You leave them for whoever they were left for. The next fight starts with Defense up.'; } }] },
    { id: 'wl-shoes', when: inBlock(5), title: 'SHOES ON THE STEPS', body: 'A flight of stone steps up the bank, a pair of shoes set neatly on every step, toes pointing up the hill, toward home. The fourth pair still has feet in them, ankles and all, cut very clean. Those are facing back the way you came.',
      choices: [
        { v: 'turn', label: 'Turn them round', run: c => { edge(c); return 'Somebody should get to face home. They’re heavier than shoes. The next fight starts with Attack up.'; } },
        { v: 'leave', label: 'Leave them as they are', run: c => { steps(c, -2); return 'Everyone steps round the fourth step. The Mother is 2 steps further off.'; } }] },
    { id: 'wl-stone', when: inBlock(5), title: 'A MILESTONE', body: 'A stone at the roadside, cut with old letters: HOME · 1 RI. On the back of the stone, facing the other way: HOME · 1 RI.',
      choices: [
        { v: 'front', label: 'Believe the front', run: c => { toStairs(c); return 'Forward it is. The way to the stairs is marked on the map.'; } },
        { v: 'back', label: 'Believe the back', run: (c, f) => `Solar takes three steps back the way you came and finds ${cash(c, f, 60)} in the road, like a toll somebody paid in the wrong direction. Then forward again.` }] },
    { id: 'wl-lamp', when: inBlock(5), title: 'A LAMP IN A WINDOW', body: 'A house by the road with one lamp lit, the door open a hand’s width, a smell of soup. A woman’s voice inside, kind and tired: “Come in, you must be frozen. There’s plenty.”',
      choices: [
        { v: 'in', label: 'Go in', run: async (c, f) => c.fight({ group: one(c, f.strong).slice(), strong: true }) },
        { v: 'on', label: 'Keep walking', run: c => { th(c, 10); return 'Nobody answers her. It gets easier to walk once the lamp’s behind the hill. Everyone’s Theurgy gauge rises a little.'; } }] },

    /* ── The Tree: a persimmon tree growing down through the Well; the fruit are faces and whisper; the roots overhead drip ── */
    { id: 'wl-windfall', when: inBlock(6), title: 'WINDFALL', body: 'Persimmons all over the floor, split and soft, too ripe. Every one has a face. They’re whispering, all at once, very low, and if you stand still long enough the whisper turns into words: give me one. give me one.',
      choices: [
        { v: 'step', label: 'Walk through on tiptoe', run: c => { steps(c, -2); return 'Nobody steps on a face. It takes a long time. The Mother is 2 steps further off.'; } },
        { v: 'pick', label: 'Pick one up', run: async (c, f) => (c.rand() < 0.5 ? `It goes quiet in Solar’s hand and stays quiet. Inside, where the stone should be: a ${item(c, f, 1)}.` : ambush(c, f)) }] },
    { id: 'wl-drip', when: inBlock(6), title: 'THE ROOTS', body: 'The roots overhead are dripping. Not water. Something warm and slow that smells sweet, like fruit left on a sill.',
      choices: [
        { v: 'hand', label: 'Hold out a hand', run: c => { heal(c, 0, 0.2); return 'It tastes like persimmon. It works like a meal. Everyone gets 20% SP back, and everyone hates that it worked.'; } },
        { v: 'hood', label: 'Hoods up, keep going', run: c => { ward(c); return 'It ticks on everyone’s shoulders all the way across. The next fight starts with Defense up.'; } }] },
    { id: 'wl-still', when: inBlock(6), title: 'STILL WATER', body: 'A pool on the floor, flat and black. In it, the party, and behind Solar, very close, one more person, standing with their head down. Solar turns round. Nobody. She looks back at the water. They’re closer.',
      choices: [
        { v: 'away', label: 'Don’t look again', run: c => { steps(c, -3); return 'Nobody looks at the water again for the rest of the floor. The Mother is 3 steps further off.'; } },
        { v: 'stone', label: 'Throw a stone in', run: async (c, f) => ambush(c, f) }] },
    { id: 'wl-swing', when: inBlock(6), title: 'A SWING', body: 'A swing hangs from a root on two ropes, a plank for a seat. It’s moving, gently, as if someone just got off.',
      choices: [
        { v: 'push', label: 'Give it a push', run: c => { th(c, 15); return 'It swings out and comes back heavier than it went. Everyone’s Theurgy gauge rises.'; } },
        { v: 'stop', label: 'Stop it', run: c => { steps(c, -2); return 'Solar catches the ropes. They’re warm where hands would go. The Mother is 2 steps further off.'; } }] },

    /* ── The Sorghum Field: red sorghum under a red moon, a sky underfoot, the kept asleep in the rows (after 1/20, gaps) ── */
    { id: 'wl-row', when: (c, f) => f.bi === 7 && !since(c, '1/20'), title: 'SOMEONE IN THE ROW', body: 'A man is asleep on his feet in the row, the stalks grown up through his coat and out of his collar. His chest goes up and down, very slowly, in time with the field. You don’t know him. Somebody does.',
      choices: [
        { v: 'quiet', label: 'Don’t wake him', run: c => { steps(c, -3); return 'You go round him by the next row. The Mother is 3 steps further off.'; } },
        { v: 'coat', label: 'Button his coat', run: c => { ward(c, 2); const m = c.run.map, n = m && c.MAP.get(m, m.pos); if (n) n.evAlt = 1; return 'Solar does up the top button, round the stalks. It’s a stupid thing to do. It feels like the only right thing on this floor. The next two fights start with Defense up.'; } }] },
    { id: 'wl-gap', when: (c, f) => f.bi === 7 && since(c, '1/20'), title: 'A GAP IN THE ROW', body: 'A gap in the stalks the exact shape of a person, and the soil at the bottom of it turned over. Someone has stood a jar of flowers there, and a pair of shoes, and a paper cup of tea gone cold.',
      choices: [
        { v: 'leave', label: 'Leave something too', small: '¥100', off: c => c.save.yen < 100, run: c => { c.save.yen -= 100; c.persist(); ward(c, 2); return 'Solar leaves a coin by the cup. Nobody says anything until the next floor. The next two fights start with Defense up.'; } },
        { v: 'bow', label: 'Bow your head and go on', run: c => { th(c, 10); return 'Everyone does. Even the ones who don’t usually. Theurgy rises a little.'; } }] },
    { id: 'wl-keepoff', when: inBlock(7), title: 'A SIGN', body: 'A board on a stick in the soil: KEEP OFF THE CROP. Under it, in pencil, in another hand: too late.',
      choices: [
        { v: 'pencil', label: 'Take the pencil', run: (c, f) => `It’s tied to the post with string. Behind the post, in a tin: a ${item(c, f)}. Solar leaves the pencil.` },
        { v: 'go', label: 'Keep off the crop', run: c => { toStairs(c); return 'It means walking the edge of the field the long way. It’s the right way, it turns out: the way to the stairs is marked on the map.'; } }] },
    { id: 'wl-moon', when: inBlock(7), title: 'THE MOON UNDERFOOT', body: 'The soil thins to nothing between the rows, and under it, as if the field were a window, is the red moon. Solar is standing on it. It’s warm.',
      choices: [
        { v: 'stand', label: 'Stand still a moment', run: c => { heal(c, 0.15, 0.15); return 'Everyone stands on the moon for a moment and gets their breath back: 15% HP and SP.'; } },
        { v: 'on', label: 'Walk on', run: c => { favour(c, 2); return 'Nobody wants to stand on it longer than they have to. The next two fights give 25% more EXP.'; } }] },

    /* ── Anywhere below the Mouth: a Worn that asks first ── */
    { id: 'wl-ask', weight: 0.7, when: (c, f) => f.bi >= 1, title: 'IT ASKS', body: 'A Worn stands in the middle of the room with its empty hand held out, palm up. It doesn’t come at you. It says, in a voice that is nobody’s: give me one.',
      choices: [
        { v: 'give', label: 'Give it something', small: 'One of whatever you carry most of', run: c => { const t = take(c); steps(c, -4); ward(c); return t ? `Solar puts a ${t} in its hand. The hand closes. The Worn folds up like a coat dropped on a chair, and is a coat on the floor, and then is nothing. The Mother is 4 steps further off, and the next fight starts with Defense up.` : 'Solar has nothing to give. She shows it her empty hands. It looks at them for a long time, then folds away like a dropped coat. The Mother is 4 steps further off, and the next fight starts with Defense up.'; } },
        { v: 'no', label: '“No.”', run: async (c, f) => c.fight({ group: one(c, f.strong).slice(), strong: true }) }] },

    /* ── Member moments (only with them in the party) ── */
    { id: 'wl-jw-doors', who: 'jungwon', when: inBlock(1), title: 'FOURTEEN DOORS', body: 'Jungwon tries the handle of every door he passes. He doesn’t say why. He’s counting under his breath.', say: ['Fourteen. All locked from this side. …I’d like to know who has the keys.', 'idle'],
      choices: [{ v: 'ok', label: '“Let’s not find out.”', run: c => { toStairs(c); return 'He’s already worked out which way the locks face. The way to the stairs is marked on the map.'; } }] },
    { id: 'wl-shin-smell', who: 'shinjiro', when: inBlock(1, 5), title: 'SOMETHING COOKING', body: 'A door with light under it, and a smell coming out that makes everyone’s stomach turn over at once. Shinjiro breathes it in and his face shuts like a door of its own.', say: ['Too much sugar. Whoever’s cookin’ that wants you to come in. Don’t.', 'idle'],
      choices: [{ v: 'ok', label: 'Don’t', run: c => { steps(c, -3); ward(c); return 'He stands between the party and the door until everyone’s past it. The Mother is 3 steps further off, and the next fight starts with Defense up.'; } }] },
    { id: 'wl-hc-snow', who: 'haechan', when: inBlock(2), title: 'A SNOWBALL', body: 'Haechan scrapes snow off a railing, packs it, weighs it, and throws it hard at the nearest stage light. It hits the face square on the nose. The face opens its eyes.', say: ['What? It was staring. Somebody had to say something.', 'win'],
      choices: [
        { v: 'run', label: 'Run', run: c => { edge(c); steps(c, -2); return 'Everyone runs, and everyone is laughing by the end of the corridor, which is not the correct response. The next fight starts with Attack up, and the Mother is 2 steps further off.'; } },
        { v: 'sorry', label: 'Make him apologise', run: c => { heal(c, 0, 0.1); return '“…Sorry.” The face closes its eyes again. Everyone gets 10% SP back from the sheer relief.'; } }] },
    { id: 'wl-jun-seat', who: 'junpei', when: inBlock(2), title: 'FRONT ROW', body: 'Junpei drops into a coffin seat in the front row, arms spread along the edges like it’s a recliner.', say: ['Front row, baby. Best seat in the house. …Why’s it warm.', 'win'],
      choices: [{ v: 'ok', label: '“Get out of the coffin, Junpei.”', run: c => { edge(c); return 'He gets out a lot faster than he got in. The lid, which nobody saw move, is a little more closed than it was. The next fight starts with Attack up.'; } }] },
    { id: 'wl-mj-count', who: 'minji', when: (c, f) => f.bi >= 2, title: 'ONE MORE', body: 'Minji lowers the camera, looks at the party, raises it again, and goes very quiet.', say: ['Count us. …Okay. Count us again. In the viewfinder.', 'hurt'],
      choices: [
        { v: 'stop', label: '“Stop filming.”', run: c => { steps(c, -2); return 'She stops. Nobody counts again. The Mother is 2 steps further off.'; } },
        { v: 'roll', label: '“Keep rolling.”', run: c => { look(c, 2); steps(c, 2); return 'The extra one walks off screen and through a wall that turns out to be thin. The rooms nearby show on the map, and the Mother comes 2 steps sooner.'; } }] },
    { id: 'wl-yuk-shoe', who: 'yukari', when: inBlock(3), title: 'A SHOE IN THE MUD', body: 'The mud takes Yukari’s left shoe in one swallow. Everyone stares at the place it went. A minute later the mud gives it back, cleaner than it went in.', say: ['I’m not putting that on. …I’m putting it on. Don’t look at me.', 'hurt'],
      choices: [{ v: 'ok', label: 'Don’t look at her', run: c => { ward(c); return 'It fits better than before, which she says is the worst part. The next fight starts with Defense up.'; } }] },
    { id: 'wl-ken-phone', who: 'ken', when: inBlock(4), title: 'HIS PHONE', body: 'Ken’s phone buzzes in his pocket. He looks at the screen for one second, and turns it off, and puts it back.', say: ['It’s fine. It was just a phone.', 'idle'],
      choices: [{ v: 'ok', label: 'Let it be just a phone', run: c => { th(c, 15); return 'He walks a little closer to Solar for the rest of the floor and doesn’t notice. Everyone’s Theurgy gauge rises.'; } }] },
    { id: 'wl-aig-signal', who: 'aigis', when: inBlock(4), title: 'FOUR HUNDRED AND TWELVE', body: 'Aigis stops in the hall, her head on one side, listening to something on a frequency nobody else has.', say: ['I am receiving every phone on this floor at once. There are four hundred and twelve messages. They all say the same thing. I have not answered.', 'idle'],
      choices: [{ v: 'ok', label: '“Good. Don’t.”', run: c => { look(c, 3); return '“Understood.” She files them somewhere and maps the floor off their echoes instead. The rooms nearby show on the map.'; } }] },
    { id: 'wl-jh-poster', who: 'jihoon', when: inBlock(4), title: 'A POSTER', body: 'A school festival poster on the notice board, thirty smiling students. Every face on it has been scratched out with something sharp, except one. It’s Jihoon’s.', say: ['…Okay, I’m flattered, but I’m also scared.', 'idle'],
      choices: [
        { v: 'take', label: 'Take it down', run: (c, f) => `He rolls it up and keeps it, which nobody comments on. Pinned under it: ${cash(c, f, 50)}.` },
        { v: 'leave', label: 'Leave it', run: c => { edge(c); return '“The almighty Hoon is a survivor. Noted.” He’s rattled enough to hit hard: the next fight starts with Attack up.'; } }] },
    { id: 'wl-aki-loop', who: 'akihiko', when: inBlock(5), title: 'THE ROAD LOOPS', body: 'Akihiko jogs ahead to scout the road and is back in under a minute, from behind, breathing hard, which isn’t possible.', say: ['It loops. I ran out that way and came in behind you. …I’d like a different road.', 'idle'],
      choices: [{ v: 'ok', label: 'Find a different road', run: c => { toStairs(c); return 'He finds the one that doesn’t loop by running every other one. The way to the stairs is marked on the map.'; } }] },
    { id: 'wl-koro-steps', who: 'koromaru', when: inBlock(5), title: 'THE LONG WAY', body: 'Koromaru stops at the bottom of a flight of steps, sniffs once, sneezes, and very deliberately leads the party the long way round, looking back to check you’re following.', say: ['*a short, firm woof*', 'idle'],
      choices: [{ v: 'ok', label: 'Follow him', run: c => { steps(c, -3); return 'Nobody asks what was on the steps. Good boy. The Mother is 3 steps further off.'; } }] },
    { id: 'wl-hc-fruit', who: 'haechan', when: inBlock(6), title: 'A TALKING FRUIT', body: 'A persimmon by Haechan’s foot whispers at him. He crouches down, listens politely, and whispers something back. It stops talking.', say: ['I told it I’d already given. It’s fine. Don’t ask me what I said.', 'idle'],
      choices: [{ v: 'ok', label: 'Don’t ask', run: c => { th(c, 15); return 'He doesn’t let go of Solar’s sleeve for the next three rooms. Everyone’s Theurgy gauge rises.'; } }] },
    { id: 'wl-mit-rows', who: 'mitsuru', when: inBlock(7), title: 'EVERY ROW', body: 'Mitsuru has a notebook out and is marking the rows on a hand-drawn map as you pass them, the way she would file a report, very neatly, without looking at what’s in them.', say: ['Every row accounted for. If we can come back for them, we’ll know where to look.', 'idle'],
      choices: [{ v: 'ok', label: 'Help her count', run: c => { toStairs(c); return 'She doesn’t miss one. The way to the stairs is marked on the map.'; } }] },
    { id: 'wl-jw-hc', when: (c, f) => f.bi >= 3 && has(c, 'jungwon', 'haechan'), title: 'TWO OF THEM', body: 'Somewhere around the third turn Jungwon and Haechan end up walking either side of Solar without anyone deciding it. Haechan says something under his breath in Korean. Jungwon answers in the same words, and they both look surprised, and neither of them explains.',
      choices: [{ v: 'ok', label: 'Don’t ask', run: c => { ward(c, 2); return 'It’s the safest she’s felt all night. The next two fights start with Defense up.'; } }] },

    /* ── Home bleeds (from October; the First, Second and Third Hills): a door onto a place from home, empty of people ── */
    { id: 'wl-bleed', weight: 0.6, when: (c, f) => [2, 3, 4].includes(f.bi) && since(c, '10/1') && !c.run.wlBleed, title: 'A DOOR FROM HOME',
      body: (c, f) => `A door stands on its own in the middle of ${String(f.block).replace(/^The /, 'the ')}, with no wall round it: ${BLEED_DOOR[f.bi]} Light comes from under it. It isn’t the Well’s light.`,
      choices: [
        { v: 'in', label: 'Go through', small: 'A few rooms · the block’s strongest Shadows', run: (c, f) => bleed(c, f) },
        { v: 'no', label: 'Leave it shut', run: () => 'Nobody touches it. When Solar looks back from the next room, it’s gone, and there’s only wall.' }] },
    /* ── Dec 11 2026 (Kat: "more gore … would help add to the creepy horror factor"): two gorier rooms per block. Same format and
       helpers as above; no member speaks, nobody named is ever the body, effects reuse the existing ones. ── */
    { id: 'wl-g-hair', when: inBlock(0), title: 'THE ROPE', body: 'Something is knotted into the rope along with the rope. Hair: a long dark hank of it, braided in tight, still attached at one end to a flap of scalp the size of a palm, dry as paper, the parting neat.',
      choices: [
        { v: 'cut', label: 'Cut it out', run: c => { ward(c); return 'It comes away with a sound like tape. Nobody wants to hold it, so Solar drops it down the shaft. It doesn’t land. The next fight starts with Defense up.'; } },
        { v: 'leave', label: 'Climb past it', run: c => { th(c, 10); return 'Everyone climbs down past it without touching it, and nobody looks at the parting. Everyone’s Theurgy gauge rises a little.'; } }] },
    { id: 'wl-g-bucket', when: inBlock(0), title: 'THE BUCKET', body: 'An old well bucket on a chain, full to the brim. It isn’t water. It’s dark and thick and still warm, and something small and pale turns over in it, slowly, when the chain moves.',
      choices: [
        { v: 'tip', label: 'Tip it out', run: async (c, f) => (c.rand() < 0.5 ? `It goes everywhere. It goes on everyone’s shoes. At the bottom of the bucket, clean, as if somebody washed it first: a ${item(c, f)}.` : ambush(c, f)) },
        { v: 'round', label: 'Walk around it', run: c => { steps(c, -2); return 'The chain creaks after you for a long time. The Mother is 2 steps further off.'; } }] },
    { id: 'wl-g-mat', when: inBlock(1), title: 'WELCOME', body: 'A welcome mat outside a door in the floor, soaked through and squelching. Something has been wiped on it over and over, the way you’d wipe muddy shoes, and the trail leading up to it is red, and the width of bare toes.',
      choices: [
        { v: 'knock', label: 'Knock', run: async (c, f) => (c.rand() < 0.4 ? `A voice says come in, you’re letting the warm out. Nobody goes in. On the mat, folded small and wet: ${cash(c, f, 50)}.` : ambush(c, f)) },
        { v: 'over', label: 'Step over the trail', run: c => { steps(c, -2); return 'Everyone steps over it, high, like a puddle. Nobody looks at the toes. The Mother is 2 steps further off.'; } }] },
    { id: 'wl-g-letterbox', when: inBlock(1), title: 'THE LETTERBOX', body: 'A letterbox in a door in the wall, its flap held open from inside by four fingers. They’re grey. The nails are gone. When the light touches them they curl, very slowly, the way you’d beckon a cat.',
      choices: [
        { v: 'post', label: 'Post a coin through', run: c => { heal(c, 0.15, 0); return 'The fingers close on the coin and pull it in, and the flap shuts with a satisfied clack. Everyone feels oddly rested: 15% HP back.'; } },
        { v: 'shut', label: 'Shut the flap on them', run: c => { edge(c); return 'The flap comes down hard. Something behind the door makes a wet, startled noise. Nobody apologises. The next fight starts with Attack up.'; } }] },
    { id: 'wl-g-encore', when: inBlock(2), title: 'ENCORE', body: 'A theatre seat bolted to the slope, and in it an audience member, still clapping, slow, wet. The palms have worn through. You can see the bones of the hands meeting, click, click, in time with nothing.',
      choices: [
        { v: 'bow', label: 'Take a bow', run: c => { edge(c); return 'Solar bows. The clapping speeds up, and something gives in one wrist and the hand hangs on by a thread and keeps clapping anyway. The next fight starts with Attack up.'; } },
        { v: 'hold', label: 'Hold their hands still', run: c => { heal(c, 0, 0.15); return 'Solar holds them. They’re cold and they keep trying. After a while they stop, and the seat sighs, and everyone’s head clears: 15% SP back.'; } }] },
    { id: 'wl-g-snowman', when: inBlock(2), title: 'SNOWMAN', body: 'Somebody has built a snowman on the hill. The snow is pink all the way through. The eyes aren’t coal, and they move to follow the lantern; the nose is a finger, and there’s a ring on it.',
      choices: [
        { v: 'ring', label: 'Take the ring', run: async (c, f) => (c.rand() < 0.5 ? `It slides off easily. Too easily. Wrapped inside the band, small: a ${item(c, f)}.` : ambush(c, f)) },
        { v: 'head', label: 'Knock its head off', run: c => { th(c, 15); steps(c, 1); return 'The head rolls a long way down the hill, still watching you the whole way. Everyone’s Theurgy gauge rises. The Mother comes 1 step sooner.'; } }] },
    { id: 'wl-g-tideline', when: inBlock(3), title: 'THE TIDE LINE', body: 'Along the tide wall, where the water should reach and never moves: a line of things the sea gave back. Shoes with the feet still in them. A wedding glove, full to the wrist. A jaw, very white, every tooth in it, set down neatly as if it were waiting for the rest.',
      choices: [
        { v: 'search', label: 'Search the line', run: (c, f) => `Nobody looks at what they’re moving. Tucked inside the glove, folded small and dry: ${cash(c, f, 60)}.` },
        { v: 'leave', label: 'Leave it all for the tide', run: c => { ward(c); return 'It seems like the respectful thing. The water doesn’t move, but something in it approves. The next fight starts with Defense up.'; } }] },
    { id: 'wl-g-breath', when: inBlock(3), title: 'HELD BREATH', body: 'A swimmer floats face down in the still water, arms out, grey and swollen, the skin of the hands slipping loose like wet gloves about to come off. Every few seconds a bubble rises from under them. They are still holding their breath.',
      choices: [
        { v: 'turn', label: 'Turn them over', run: async (c, f) => (c.rand() < 0.5 ? `There’s no face left. Only the teeth, and held carefully in them: a ${item(c, f)}.` : ambush(c, f)) },
        { v: 'breathe', label: 'Breathe out for them', run: c => { heal(c, 0.1, 0.1); return 'Solar breathes out, slow and long, over the water. The bubbles stop. Everyone feels lighter: 10% HP and SP back.'; } }] },
    { id: 'wl-g-screen', when: inBlock(4), title: 'CRACKED SCREEN', body: 'A phone face up on the floor, screen spiderwebbed and lit. On it, a video is playing: a hand pressing on the glass from the inside, from under it, hard enough that the cracks are bleeding. The phone is warm. The battery says 100%. It always will.',
      choices: [
        { v: 'answer', label: 'Answer it', run: c => { th(c, 20); steps(c, 2); return 'The hand stops pressing. On the screen, slowly, it waves. Everyone’s Theurgy gauge rises, and the Mother comes 2 steps sooner.'; } },
        { v: 'down', label: 'Turn it face down', run: c => { look(c, 2); return 'It keeps pressing from underneath, against the floor now. With the light off, the dark is easier to read. The rooms nearby show on the map.'; } }] },
    { id: 'wl-g-desk', when: inBlock(4), title: 'THE DESK', body: 'An office desk in the static, the chair pushed back, a mug of coffee still steaming. The keyboard is red to the space bar. Somebody typed until there was nothing left to type with, and the screen says: I’M STILL HERE I’M STILL HERE I’M STILL',
      choices: [
        { v: 'finish', label: 'Finish the sentence', run: c => { favour(c); return 'Solar types the last word. The screen goes dark, satisfied. The next fight gives 25% more EXP.'; } },
        { v: 'plug', label: 'Pull the plug', run: c => { edge(c); return 'The screen dies screaming, in capitals. Everyone wants to hit something: the next fight starts with Attack up.'; } }] },
    { id: 'wl-g-smear', when: inBlock(5), title: 'ON THE ROAD', body: 'Something was hit on the road home and dragged. A long red smear under the streetlamps, a school shoe at the start of it, a bag strap halfway along. At the end of it, nothing. The smear goes on into the dark, still wet, a little further every time you look.',
      choices: [
        { v: 'follow', label: 'Follow the smear', run: c => { toStairs(c); return 'It knows the way. That’s the worst part. The way to the stairs is marked on the map.'; } },
        { v: 'cross', label: 'Walk on the other side', run: c => { steps(c, -3); return 'Everyone crosses. Nobody looks. The Mother is 3 steps further off.'; } }] },
    { id: 'wl-g-porch', when: inBlock(5), title: 'PORCH LIGHT', body: 'A house on the road with the porch light on and the door open. In the hall, someone has waited up for a long time: in the chair facing the door, gone soft and dark and sunk into the upholstery, the clock above them stopped at 11:47.',
      choices: [
        { v: 'off', label: 'Turn the porch light off', run: c => { ward(c); return 'The light clicks off. In the dark hall, the chair creaks once, as if someone in it finally let their shoulders go. The next fight starts with Defense up.'; } },
        { v: 'home', label: 'Say you’re home', run: c => { heal(c, 0.2, 0); return 'Solar says it from the step: I’m home. Something in the chair settles with a sound like a long breath out. Everyone gets 20% HP back.'; } }] },
    { id: 'wl-g-ripe', when: inBlock(6), title: 'RIPE', body: 'The fruit on the low branches has split in the heat. Packed inside each one where the seeds should be: teeth. Human, milk-white, dozens to a fruit, and the juice running down the bark is thick and red and smells like a cut lip.',
      choices: [
        { v: 'pick', label: 'Pick one', run: async (c, f) => (c.rand() < 0.5 ? `It comes away warm and heavy in the hand. Under the teeth, where a stone would be: a ${item(c, f)}.` : ambush(c, f)) },
        { v: 'leave', label: 'Leave the tree alone', run: c => { steps(c, -2); return 'Behind you, one of the fruit drops and bursts, and something in it rattles. The Mother is 2 steps further off.'; } }] },
    { id: 'wl-g-roots', when: inBlock(6), title: 'THE ROOTS', body: 'The roots have come up through someone. Not a Shadow: someone, lying where they sat down to rest, the roots threaded in through the ribs and out of the open mouth, and flowering. The flowers turn toward your light.',
      choices: [
        { v: 'cut', label: 'Cut them free', run: c => { th(c, 10); ward(c); return 'It takes everyone. The roots bleed when they’re cut, and nobody mentions it. The body settles, lighter. Theurgy rises, and the next fight starts with Defense up.'; } },
        { v: 'flower', label: 'Pick a flower', run: c => { heal(c, 0, 0.2); return 'It’s warm. It smells like somebody’s home. Everyone’s head clears: 20% SP back.'; } }] },
    { id: 'wl-g-scarecrow', when: inBlock(7), title: 'SCARECROW', body: 'A scarecrow in the sorghum, arms out, in a school uniform nobody has worn for years. It isn’t stuffed with straw. Where the stitching has opened at the belly it’s packed with the sorghum, red heads of grain pushed in wet, and the face under the hat is real, and very patient.',
      choices: [
        { v: 'stitch', label: 'Close the stitching', run: c => { ward(c); return 'Solar holds it shut while someone ties it. It’s warm under the cloth. The face closes its eyes. The next fight starts with Defense up.'; } },
        { v: 'hat', label: 'Take its hat', run: async (c, f) => (c.rand() < 0.5 ? `Tucked in the band, folded small: ${cash(c, f, 80)}. The face doesn’t seem to mind.` : ambush(c, f)) }] },
    { id: 'wl-g-harvest', when: inBlock(7), title: 'HARVEST', body: 'A sickle stuck in the earth, dark to the handle. Around it the stalks are cut in a perfect ring and laid down in rows, and between the rows, laid down just as neatly, in the same careful rows: the harvesters.',
      choices: [
        { v: 'leave', label: 'Leave the sickle', run: c => { steps(c, -3); return 'Nobody touches it. Nobody walks between the rows. The Mother is 3 steps further off.'; } },
        { v: 'pull', label: 'Pull it out', run: c => { edge(c); return 'It comes out wet. Whoever pulls it carries it a few steps and doesn’t want to put it down. The next fight starts with Attack up.'; } }] }
  ];
  TT.EVENTS.push(...WELL_EVENTS);

  /* Home bleeds (§8 "Home bleeds"): one a night at most. Three rooms of the place (existing epilogue backgrounds, as themselves),
     the block's strong groups fought on that backdrop (battle.js fight({ bg })), then the ask at the end: refuse = a Velvet Plume;
     give = the whole party healed, and it takes one of whatever Solar carries most of (the tale's rice cake). */
  const BLEED_DOOR = {
    2: 'a back door with a porch light over it, and a welcome mat worn half away by boots.',
    3: 'a plain door with a brass knob, standing in the mud as if the house had been rinsed away from round it.',
    4: 'a front door with a shoe rack beside it and a sticker on it from a school club.'
  };
  const BLEEDS = {
    2: [
      { place: 'A House at Night', rooms: [
        ['epi-r-home-night', 'A living room at night, the lamps on, the heating ticking. A throw on the sofa still holding the shape of someone curled up in it. The TV is on with the sound off, showing snow.'],
        ['epi-r-her-room-night', 'A bedroom with the bed made badly, the way you make it when you’re late. A phone charger plugged in with nothing on the end of it. The window is black.'],
        ['epi-r-dining-hall', 'A dining hall after close, chairs up on the tables, one tray left out with a full meal on it, still steaming.']] },
      { place: 'A Campus in Snow', rooms: [
        ['epi-r-bird-library', 'A library at two in the morning, every desk lamp on, every chair pushed back. Open textbooks. Highlighters with the caps off. Nobody.'],
        ['epi-r-lecture-hall', 'A lecture hall, the projector humming, a slide on the screen that’s only the date. Every seat folded down, as if everyone stood up at once.'],
        ['epi-r-marshall-st', 'A street of shops with the lights on and the doors open and the snow coming in. Music from somewhere. Footprints going in and none coming out.']] }],
    3: [
      { place: 'A House in Incheon', rooms: [
        ['epi-s-lee-kitchen', 'A kitchen: rice cooker on warm, its little light on, a pot on the stove gone cold. Two bowls set out. A radio murmuring under the table about the weather.'],
        ['epi-s-her-room-night', 'A bedroom with the curtains open on a dark town. School things on the desk. The bed turned down for someone who hasn’t come.'],
        ['epi-s-harbor-night', 'The harbour at night, the boats knocking together. Lights on in every cabin. Not a single person, not on the boats, not on the quay.']] },
      { place: 'A Town at Low Tide', rooms: [
        ['epi-s-garden-night', 'A garden after dark. A hose left running into a flowerbed. Washing on the line, stiff with cold.'],
        ['epi-s-dining-room', 'A dining room set for a meal, the good dishes out, every chair pulled back an inch. The food is real. Nobody touches it.'],
        ['epi-s-stairs-night', 'Steps up a hill between houses, every window lit, every door shut. Somewhere above, a television laughing.']] }],
    4: [
      { place: 'A House After Dark', rooms: [
        ['epi-h-kim-kitchen', 'A kitchen with the rice cooker on warm and a note under the salt cellar in a hand you can’t read from here. The fridge humming.'],
        ['epi-h-her-room-night', 'A bedroom, the desk lamp on over homework half done, a pencil laid down mid-sentence. The window shows a street with no cars.'],
        ['epi-h-hallway-night', 'A school corridor at night, the exit signs lit over the doors, every classroom door open an inch. A mop in a bucket. The water still moving.']] },
      { place: 'A Neighbourhood After Dark', rooms: [
        ['epi-h-yeobos-night', 'A little restaurant at closing time, chairs not yet up, a grill still ticking as it cools. Two glasses on a table, both half full.'],
        ['epi-h-winter-street', 'A winter street of lit shopfronts and nobody. The crossing lights change, and change, and change, for nobody.'],
        ['epi-h-noraebang', 'A karaoke room with the screen on and a song queued, the lyrics scrolling, the microphones lying on the table, warm.']] }]
  };
  async function bleed(c, f) {
    const set = one(c, BLEEDS[f.bi]), out = [];
    c.run.wlBleed = true; c.mark('well-bleed');
    for (let i = 0; i < set.rooms.length; i++) {
      const [bg, text] = set.rooms[i], url = `${BG}${bg}.webp`;
      await c.roomPanel({ bg: url, cls: 'event tt-event', kicker: `${f.label} · ${set.place}`, title: i ? 'FURTHER IN' : 'A DOOR FROM HOME', name: 'well-bleed', body: `<p>${c.esc(text)}</p>`,
        buttons: [{ v: 'on', label: i ? 'Go on' : 'Look round', pink: true }], fuuka: bleedLine(c, f, i) });
      const r = await c.fight({ group: one(c, f.strong).slice(), strong: true, music: 'danger', bg: url });
      if (r === 'over' || r === 'savepoint') return r;
      if (r !== 'win') return 'You back out through the door the way you came. When you look round, it’s a wall.';
    }
    const last = `${BG}${set.rooms[set.rooms.length - 1][0]}.webp`;
    const v = await c.roomPanel({ bg: last, cls: 'event tt-event', kicker: `${f.label} · ${set.place}`, title: 'IT ASKS', name: 'well-bleed-ask',
      body: '<p>When the last of them is gone the room is very quiet, and very warm, and from somewhere in it, from everywhere, comes a voice that sounds like whoever you most want it to be. It isn’t angry. It’s only asking.</p><p>“You look so tired. Stay a minute. Just give me one thing, and you can rest.”</p>',
      buttons: [{ v: 'give', label: 'Give it one', small: 'Everyone fully healed · it takes something', pink: true }, { v: 'no', label: '“No.”', small: 'Walk out' }], fuuka: bleedLine(c, f, 3) });
    if (v === 'give') {
      heal(c, 1, 1); const t = take(c); c.mark('well-bleed-give');
      out.push(`Solar’s whole body unknots at once, everyone’s does, like sitting down after a long day: full HP and SP.${t ? ` Afterwards she can’t find one ${t}. She’s sure she had it.` : ' Afterwards she can’t say what she gave. Her pockets were empty already.'}`);
    } else {
      c.plumes(1); c.mark('well-bleed-refuse');
      out.push('Solar says no, out loud, and walks out, and everyone walks out behind her. The door is a wall when she turns. Something light is caught in her collar: a Velvet Plume.');
    }
    return out.join(' ');
  }
  // Who speaks in a bleed: Chenle where he's navigating (he sees the doors; Fuuka can't hear inside them), else Fuuka.
  const BLEED_SAY = {
    fuuka: [['It’s a door from somewhere else. I can see it, but I can’t hear anything behind it. Please be careful.', 'surprised'], ['There’s nothing on my readings in there. Not even you. Say something!', 'sad'], ['I lost you for a second. You’re back. You’re back, right?', 'surprised'], ['I can’t hear what it’s saying. I can only hear you all going quiet.', 'sad']],
    chenle: [['That’s not the Well. That’s a room. Somebody’s room. Fuuka-noona can’t see it at all.', 'surprised'], ['Shadows. Big ones. And nobody else. Like a lobby with the game already over.', 'serious'], ['Two more rooms, I think. Maybe one. It keeps changing its mind.', 'neutral'], ['Don’t listen to the voice. Listen to me. I’m the voice. Okay?', 'serious']]
  };
  const bleedLine = (c, f, i) => { const who = navOn(c, f) ? 'chenle' : 'fuuka', l = BLEED_SAY[who][Math.min(i, 3)]; return [l[0], l[1], null, who]; };

  /* ── Chenle, the second navigator (§8): from the Third Hill down (B96), from his first night navigating (7/26). battle.js (nav2)
     gives him the map, room and fight lines below that floor; a key he has no line for stays Fuuka's, from the top of the rope.
     Faces: config.js faces chenle → portraits/chenle-equinox (flustered, happy, neutral, sad, serious, surprised). ── */
  const CHENLE_FROM = 96, CHENLE_DATE = '7/26';
  // Act VI (an Act VI night past the year's end, skyOn): Chenle navigates 3/10-3/19/2011 only; else null (the year's rule).
  const skyWin = d => { const iso = String((d && d.iso) || ''); return skyOn && iso >= '2011-03-07' ? iso >= '2011-03-10' && iso <= '2011-03-19' : null; };
  const navOn = (c, f) => (f.gameFloor || 0) >= CHENLE_FROM && (c.HO && c.HO.date && skyWin(c.HO.date) != null ? skyWin(c.HO.date) : since(c, CHENLE_DATE));
  D.navigator2 = { id: 'chenle', name: 'Chenle', from: CHENLE_FROM,
    on: ho => !!(ho && ho.date && ho.date.md) && (skyWin(ho.date) != null ? skyWin(ho.date) : (lateYear(ho.date) || ord(ho.date.md) >= ord(CHENLE_DATE))),
    lines: {
      block_thirdhill: ['Chenle here. Fuuka-noona hands you over at the static. Left side’s loud, right side’s louder. Go down the middle.', 'serious'],
      block_roadhome: ['The Road Home. It’s a straight line on my map and it is not a straight line. Walk, don’t run. Running’s loud.', 'serious'],
      block_tree: ['There’s a tree growing down through all of it. I can hear the roots going. Like a hard drive. Stay off the soft floor.', 'surprised'],
      block_field: ['The field. Everything here is breathing slow. Don’t match it. If you catch yourself matching it, say so.', 'sad'],
      floor: [['Shadows. Callout: they’re in front. Go.', 'Contact ahead. I’ll call weaknesses.', 'More of them. They’re not quiet but they think they are.'], 'serious'],
      mapStart: [['Okay. I’ve got you. Stairs are somewhere ahead, I’ll call it when I hear them.', 'You’re on. Back two steps if anything stops.'], 'neutral'],
      mapScan: ['Fuuka-noona’s scan, through me. Here’s what we’ve got.', 'neutral'],
      mapScanJuno: ['Fuuka-noona sent the whole floor down the rope. Got it. Marked.', 'happy'],
      stairs: ['Stairs. Clean. Down when you’re ready.', 'neutral'],
      stairsNear: ['Stairs right ahead. You’re basically there.', 'happy'],
      skip: ['I know these floors. Straight through, no stops.', 'happy'],
      barrier: ['Sealed. Something big is sitting under this one. It’s waiting for the moon. So are we.', 'serious'],
      barrierOpen: ['Open. We already cleared what was under it.', 'happy'],
      sealed: ['Sealed. The Well hasn’t opened deeper than this. Don’t push it.', 'neutral'],
      arrive: ['Hold up. Something’s right at the bottom of the stairs.', 'surprised'],
      access: ['Access point. Saved. We can pull you up from here.', 'happy'],
      chest: [['Chest. Loot. Nice.', 'Something shiny on the left.'], 'happy'],
      locked: ['Locked. A Well Key gets it. I don’t make the rules.', 'neutral'],
      vault: ['Vault. A Well Key opens it, or beat what’s guarding it.', 'neutral'],
      empty: [['Nothing here.', 'Empty. Keep moving.'], 'neutral'],
      guardian: ['That’s the block’s guardian. Big. It’s sitting on the stairs like it pays rent there.', 'surprised'],
      guardianSpot: ['There’s something huge between you and the stairs.', 'surprised'],
      guardianWin: ['Guardian down. Stairs are open. GG.', 'happy'],
      crackFound: [['That wall’s hollow. I hear the space behind it.', 'Thin wall. There’s a room back there.'], 'surprised'],
      hiddenRoom: ['A room nobody was meant to find. I like it already.', 'happy'],
      rest: ['Quiet corner. Real quiet. Sit for a second.', 'happy'],
      rareSpot: ['Golden one! It’s gonna run. Go go go.', 'surprised'],
      rareGone: ['It’s gone. They never stay.', 'sad'],
      rareWin: ['Got it! Okay that was actually sick.', 'happy'],
      trapSpot: ['Trap marked. Walk round it.', 'neutral'],
      trapHit: ['Sorry. Sorry. I heard it a second late.', 'sad'],
      puzzle: ['There’s a mechanism in here. Puzzle room. You got this.', 'neutral'],
      reaperNear: ['Someone’s humming on my channel and it isn’t any of you. It isn’t hurrying. That’s worse. Stairs.', 'surprised'],
      reaperCame: ['Two knocks. She’s in. Stairs. Now. Don’t fight her, just go.', 'sad'],
      reaper: [['Nope. No. That’s the Mother. Run, run, run.', 'Don’t let her get a hand on anyone. Go!', 'She’s humming into my headset. Please run.'], 'sad'],
      reaperWin: ['She… knelt down. She’s just kneeling there. GG? I never want a rematch.', 'surprised'],
      weak: [['Weakness! Down!', 'That’s the one. It’s down.', 'Bullseye.'], 'happy'],
      crit: [['Crit!', 'Huge hit.'], 'happy'],
      allDown: ['They’re all down. All-out. Now.', 'surprised'],
      null: [['No effect. Swap.', 'It ate that. Try something else.'], 'sad'],
      repel: ['It bounced that back! Careful!', 'surprised'],
      drain: ['It drank that. Don’t feed it.', 'surprised'],
      resist: [['Resisted. Not that.', 'It’s tanking that one.'], 'neutral'],
      danger: ['{name}, you’re low. Heal. Heal now.', 'surprised'],
      hurt: ['{name}, that’s your weak spot. Watch it.', 'surprised'],
      ko: ['{name}’s down! Revival Bead!', 'sad'],
      solarDown: ['Solar— Solar. Get up. Please get up.', 'sad'],
      last: ['One left.', 'neutral'],
      telegraph: ['It’s winding up. Guard.', 'surprised'],
      charge: ['Big one coming. Guard, everyone, guard.', 'surprised'],
      summon: ['It called friends. Of course it did.', 'surprised'],
      win: [['Clear. Nice.', 'GG. Keep moving.', 'Clean.'], 'happy'],
      escape: ['You’re out. Okay. Breathe.', 'neutral'],
      escapeFail: ['Couldn’t shake it!', 'sad'],
      analyze: ['Scan’s in. Here.', 'neutral'],
      tired: ['{name} sounds wrecked. Heavy breathing on my end. A Clock or home would help.', 'sad'],
      theurgyReady: ['{name}’s ready. Send it.', 'happy'],
      rushOn: ['Rush. I’ll watch the HP bars. Go.', 'happy'],
      rushStop: ['{name}’s hurt. Taking you off Rush.', 'surprised'],
      rushBoss: ['No Rush on this one. Too big. Hands on.', 'surprised'],
      rushNo: ['Rush is off for fights like this. Settings, if you want it back.', 'neutral']
    } };

  /* ── The Mother in tartarus.js's shared rooms: its events, the bell-wire trap and the Hushed Steps offer still said "the
     Reaper". Equinox only (this file); Tartarus's own strings never change in Solstice. ── */
  const unreap = t => (typeof t === 'string' ? t.replace(/the Reaper/g, 'the Mother').replace(/The Reaper/g, 'The Mother') : t);
  const OWN = new Set(WELL_EVENTS);
  TT.EVENTS.forEach(e => {
    if (OWN.has(e)) return;
    if (typeof e.body === 'string') e.body = unreap(e.body); else if (typeof e.body === 'function') { const b = e.body; e.body = (c, f) => unreap(b(c, f)); }
    (e.choices || []).forEach(x => { x.label = unreap(x.label); x.small = unreap(x.small); const r = x.run; x.run = async (c, f) => unreap(await r(c, f)); });
  });
  Object.values(TT.TRAPS || {}).forEach(t => { ['desc', 'hit', 'brace'].forEach(k => { t[k] = unreap(t[k]); }); });
  Object.values(TT.OFFERS || {}).forEach(o => { o.desc = unreap(o.desc); });

  /* ══════════ Reflection rooms (Nov 23 2026; Kat's picks on mockups/equinox-ideas/reflections.html: B "even creepier", C "a refused
     ask comes back"; EQUINOX-TECH.md "Reflection rooms") ══════════
     An event room (below the Mouth, at most one a night, on about one night in two (NIGHT)): the floor is still black water and one party member's reflection looks up and asks
     them a question. Three answers in a shuffled order: the truth (it sinks; Defense up for two fights, Theurgy +10), a lie (it
     knows: the party starts slowed and fights that reflection, which is fast and hits its own fighter's weakness), silence (it keeps
     asking; the Mother 3 steps sooner, and the refusal is kept in the battle save, `save.eqxAsks.refused[id] = { at: gameFloor }`).
     A refused one comes back RETURN floors deeper (any later night too) as its returned form, alone, and you can't stay silent twice:
     let it go (a Velvet Plume, Defense up) or answer it badly and fight it (acts twice a turn; a win pays a plume and ends it).
     Only fighters whose reflection art is in FEMC_SHADOW_ART (`eqx-reflection-<id>`, Kat's art list 34) ever ask; a refusal comes back
     only once `eqx-returned-<id>` exists (list 35) and its lines are written (ASKS[id].back); until then it simply never comes back.
     Nothing here sets a story flag (asks.*, cakes, choose): these are the Well's, not the year's.
     Test hooks: window.__ttEvent = 'wl-reflect' / 'wl-returned' (tartarus.js), window.__eqxReflect = '<member id>' (who asks),
     window.__eqxAnswer = 'truth' | 'lie' | 'silence' (answers for you), window.__eqxReturnNow = true (ignore the depth rule). */
  const RETURN = 10, NIGHT = 0.5;
  // About one night in two has a reflection room at all (Kat, Nov 24): rolled once a night on the first room that asks; window.__eqxNight
  // = true / false forces it.
  const tonight = c => (W.__eqxNight != null ? !!W.__eqxNight : c.run.eqrNight != null ? c.run.eqrNight : (c.run.eqrNight = c.rand() < NIGHT));
  const ART = () => W.FEMC_SHADOW_ART || {};
  const ROOM_BG = `${BG}eqx-well-reflection-room.webp`, GLASS = 'assets/femc/equinox/art/well/reflection-glass.webp?v=1';
  // [truth, lie, silence]; back: the returned one's line and [let it go, fight it]. Lines never touch who lives or dies, or the year's asks.
  const ASKS = {
    solar: { ask: 'You came down again. <i>Who are you looking for tonight?</i>', a: ['Everyone.', 'You.', '(Look away.)'],
      back: 'You looked away. <i>I didn’t.</i> I’ve been looking up at you every night since. <i>Who are you looking for?</i>', b: ['I’m looking now.', 'Leave me alone.'] },
    haechan: { ask: 'You always stand in front of her. <i>Does she know why?</i>', a: ['She knows.', 'Not yet.', '(Say nothing.)'],
      back: 'You said nothing last time. <i>So I kept saying it for you, down here, every night.</i> Do you want to hear how it sounds?', b: ['Then say it.', 'Stop.'] },
    minji: { ask: 'You smile first so nobody has to ask. <i>Who was tonight’s smile for?</i>', a: ['Them.', 'Me.', '(Smile anyway.)'],
      back: 'You smiled at me and walked away. <i>I kept the smile.</i> It’s been down here with me. <i>Do you want it back?</i>', b: ['Keep it.', 'Give it back.'] },
    jungwon: { ask: 'Two lives, one face. <i>Which one of you is looking at me?</i>', a: ['Both.', 'The one she knows.', '(Look away.)'],
      back: 'You looked away, so I chose for you. <i>I wear the other one now.</i> Which of us did you come back for?', b: ['Both.', 'Neither.'] },
    akihiko: { ask: 'You count every round so you never have to count anything else. <i>Who are you still fighting for?</i>', a: ['Everyone behind me.', 'Just myself.', '(Raise his guard.)'],
      back: 'You put your guard up last time. <i>So did I.</i> I’ve been down here every night since, guard up, counting rounds in an empty ring. <i>How many more?</i>', b: ['None. It’s over.', 'One more.'] },
    mitsuru: { ask: 'You decide for everyone, so nobody else has to. <i>Who decides for you?</i>', a: ['I do.', 'It doesn’t matter.', '(Turn away.)'],
      back: 'You turned away, so I decided for you. <i>Every night, down here, alone, I decided.</i> Nobody ever told me to stop. <i>Shall I tell you what I chose?</i>', b: ['I’ll decide now.', 'You don’t get to.'] },
    yukari: { ask: 'You always want to know what really happened. <i>Do you still?</i>', a: ['Yes.', 'Not anymore.', '(Draw the bow.)'],
      back: 'You drew on me instead of answering. <i>I’m still holding the string.</i> My arm stopped hurting a long time ago. <i>Do you still want to know?</i>', b: ['Yes. I do.', 'Not from you.'] },
    junpei: { ask: 'You make them laugh before anyone can look too close. <i>What are you scared they’ll see?</i>', a: ['That I’m scared too.', 'Nothing, dude.', '(Crack a joke.)'],
      back: 'You cracked a joke and walked off. <i>I’ve been laughing at it ever since, down here, on my own.</i> It stopped being funny the first night. <i>Wanna hear me laugh?</i>', b: ['…Yeah. I’m scared.', 'Shut up, man.'] },
    jihoon: { ask: 'Everyone knows your face. <i>Does anyone know you?</i>', a: ['One person.', 'Everyone does.', '(Pull the hood up.)'],
      back: 'You pulled the hood up. <i>So I took the face and kept it down here.</i> Nobody up there has noticed it’s gone. <i>What does that tell you?</i>', b: ['Enough.', 'Give it back.'] },
    hanni: { ask: 'You stay up so everyone else can sleep. <i>Who stays up for you?</i>', a: ['Nobody. That’s fine.', 'Everybody does.', '(Hum something.)'],
      back: 'You hummed at me instead of answering. <i>I learned the tune.</i> I’ve been humming it down here every night, so you could sleep. <i>Have you been sleeping?</i>', b: ['Not really. Thank you.', 'Stop humming.'] },
    yunjin: { ask: 'You sing it like you mean it, every single time. <i>Who is it for?</i>', a: ['Me. Finally.', 'The crowd.', '(Keep singing.)'],
      back: 'You kept singing over me. <i>I sang the harmony.</i> Every night, one beat behind you, down here where nobody claps. <i>Who is it for now?</i>', b: ['Me. Still me.', 'Not you.'] },
    hyein: { ask: 'Everyone checks that you’ve eaten. <i>Do you tell them the truth?</i>', a: ['Not always.', 'Always.', '(Smile at it.)'],
      back: 'You smiled at me and said nothing. <i>I’ve been setting a place for you down here.</i> Every night the food goes cold and I set it again. <i>Are you hungry yet?</i>', b: ['A little. Honestly.', 'I’m fine.'] },
    aigis: { ask: 'You keep watch so the others can sleep. <i>What do you do when nobody needs watching?</i>', a: ['I do not know yet.', 'Maintenance.', '(Turn her head away.)'],
      back: 'You turned your head away. <i>I did not.</i> Nobody needed watching down here, so I watched the water, every night, without blinking. <i>Have you found out yet?</i>', b: ['Not yet. I am still looking.', 'Stand down.'] },
    ken: { ask: 'You carry everything yourself so nobody treats you like a kid. <i>Who do you let carry you?</i>', a: ['…Koromaru, sometimes.', 'Nobody. I’m fine.', '(Grip the spear.)'],
      back: 'You gripped the spear and said nothing. <i>So I carried it all down here.</i> Every night, the whole weight, on my own, and nobody told me I was too small for it. <i>Is it heavy up there, too?</i>', b: ['…Yeah. It is.', 'I can carry it.'] },
    koromaru: { ask: 'It whines up at him once, and tilts its head the way he does. <i>Who are you guarding tonight?</i>', a: ['(Stand in front of Solar.)', '(Wag.)', '(Look away.)'],
      back: 'It doesn’t whine this time. It sits in the water, very straight, the way he sits by the door at night, and waits. Its fur is soaked through; it has been sitting there a long time. It looks at Solar, and back at him, and back.', b: ['(Sit down beside it.)', '(Bare his teeth.)'] },
    shinjiro: { ask: 'You growl so nobody gets close. <i>Who got close anyway?</i>', a: ['Too many of ’em.', 'Nobody.', '(Turn his back.)'],
      back: 'You turned your back on me. <i>So I stood behind you.</i> Every night, close enough to touch. Nobody else ever got that close. <i>Feel me there now?</i>', b: ['…Yeah. I feel it.', 'Get off me.'] }
  };
  // Hyein's reflection never asks on the Tree (block 6): that block's water belongs to the story.
  const SKIP = { hyein: [6] };
  const refl = id => !!ASKS[id] && !!ART()['eqx-reflection-' + id];
  const back = id => !!(ASKS[id] && ASKS[id].back) && !!ART()['eqx-returned-' + id];
  const asks = c => { const s = c.save; if (!s.eqxAsks || typeof s.eqxAsks !== 'object') s.eqxAsks = {}; if (!s.eqxAsks.refused || typeof s.eqxAsks.refused !== 'object') s.eqxAsks.refused = {}; return s.eqxAsks; };
  const refused = c => (c.save.eqxAsks && c.save.eqxAsks.refused) || {}; // read-only (a room's when() never writes the save)
  const askers = (c, f) => team(c).filter(id => refl(id) && !(SKIP[id] || []).includes(f.bi) && !refused(c)[id]);
  const returners = (c, f) => team(c).filter(id => { const r = refused(c)[id]; return r && back(id) && (W.__eqxReturnNow || (f.gameFloor || 0) >= (r.at || 0) + RETURN); });
  const nameOf = (c, id) => (c.member(id) || { name: id }).name;

  // The reflection as an enemy: the fighter's Persona affinities turned over (weak ↔ resist, a null becomes a weakness), and skills
  // that go for its own fighter's weakness. Built when the room plays (fighters.js adds Hanni / Yunjin / Hyein after this file loads).
  Object.assign(D.skills, {
    eqr_undertow: { name: 'Undertow', el: 'dark', type: 'dmg', target: 'one', power: 64, desc: '' },
    eqr_glare: { name: 'Glare', el: 'light', type: 'dmg', target: 'one', power: 64, desc: '' },
    eqr_echo: { name: 'Your Own Words', el: 'almighty', type: 'dmg', target: 'one', power: 48, sure: true, desc: '' }
  });
  const HIT = { fire: ['e_agi', 'e_agilao', 'e_maragion'], ice: ['e_bufu', 'e_bufula', 'e_bufudyne'], elec: ['e_zio', 'e_zionga', 'e_ziodyne'], wind: ['e_garu', 'e_garula', 'e_magarula'], light: ['eqr_glare', 'eqr_glare', 'eqr_glare'], dark: ['eqr_undertow', 'eqr_undertow', 'eqr_undertow'] };
  const PHYS = { slash: 'e_power_slash', pierce: 'e_holy_arrow', strike: 'e_kill_rush' };
  function mirrorFoe(id, lvl, ret) {
    const m = D.party.find(p => p.id === id) || {}, per = (D.personas || {})[m.persona] || {}, pa = per.aff || {}, aff = {};
    Object.keys(pa).forEach(k => { aff[k] = pa[k] === 'weak' ? 'resist' : pa[k] === 'resist' || pa[k] === 'null' ? 'weak' : pa[k]; });
    const weakEl = Object.keys(pa).find(k => pa[k] === 'weak'), tier = lvl < 20 ? 0 : lvl < 36 ? 1 : 2;
    const skills = [PHYS[m.weapon] || 'e_power_slash', HIT[weakEl] ? HIT[weakEl][tier] : 'e_megido', 'e_evil_smile', 'eqr_echo'].concat(ret ? ['e_tarukaja', 'e_megidola'] : []);
    const k = (ret ? 'eqrb_' : 'eqr_') + id;
    E[k] = Object.assign(S(lvl, ret ? { hp: 3.4, st: 1.15, ma: 1.15, en: 1.15, ag: 1.6 } : { hp: 2.2, st: 1.05, ma: 1.05, en: 1.05, ag: 1.5 }), {
      name: `${m.name || id}’s Reflection`, arcana: per.arcana || 'Moon', aff, skills, ai: 'exploit', img: (ret ? 'eqx-returned-' : 'eqx-reflection-') + id,
      svg: E.maya && E.maya.svg, idle: 'breathe', h: ret ? 300 : 270, exp: Math.round(P.expFor(lvl) * (ret ? 6 : 3)), yen: P.yenFor(lvl) * (ret ? 5 : 3),
      story: false, boss: false, ailImmune: ['charm', 'fear'], alloutResist: ret ? 0.35 : 0.2,
      note: ret ? 'A reflection that was refused, come back from deeper down. It remembers what you didn’t say.' : 'Someone you know, upside down, a beat late, smiling a little too long. It asked first.' }, ret ? { acts: 2 } : {});
    return k;
  }

  // The room's look: Kat's backdrop (its water line sits at 60%), the reflection hanging upside down under the surface (the sheets
  // are drawn mirror-reversed already: never flip them sideways), the glass overlay, cracks, words coming up out of the water, the
  // ask typing itself out unevenly. Reduce flashes (.bt-calm) stops the twitch and the eye pulse; reduced motion holds it all still.
  const CSS = `.eqr-layer{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden}
.eqr-water{position:absolute;left:0;right:0;top:60%;bottom:0;background:linear-gradient(rgba(143,11,31,.22),rgba(8,2,3,.62))}
.eqr-fig{position:absolute;top:60%;left:86%;height:54%;transform:translateX(-50%);opacity:0;animation:eqr-rise 3.4s ease-out .3s forwards}
.eqr-fig img{display:block;height:100%;width:auto;transform-origin:50% 0;transform:scaleY(-.74) translateY(-100%);filter:brightness(1.05) saturate(1.1) drop-shadow(0 0 1.6vh rgba(215,16,44,.7))}
.eqr-sway{height:100%;animation:eqr-sway 7s ease-in-out 1.8s infinite}
.eqr-glass{position:absolute;left:0;top:57%;width:100%;opacity:0;animation:eqr-in 4s ease-out 1s forwards;mix-blend-mode:screen}
.eqr-cracks{position:absolute;inset:0;width:100%;height:100%}
.eqr-cracks path{fill:none;stroke:rgba(246,239,233,.7);stroke-width:1.2;vector-effect:non-scaling-stroke;stroke-dasharray:1;stroke-dashoffset:1;filter:drop-shadow(0 0 2px rgba(215,16,44,.9));animation:eqr-crack var(--t,8s) cubic-bezier(.3,0,.2,1) var(--d,1s) forwards}
.eqr-wh span{position:absolute;white-space:nowrap;font:italic 600 clamp(13px,2.2vh,20px)/1 inherit;letter-spacing:.2em;text-transform:lowercase;color:rgba(246,239,233,.6);text-shadow:0 0 1vh rgba(215,16,44,.8);opacity:0;animation:eqr-whisper 7s ease-in-out forwards}
.eqr-wh span.rev{transform:scaleX(-1)}.eqr-wh span.red{color:#ff3b3b}
.eqr-rip{position:absolute;top:60%;width:18vw;height:3vh;margin-left:-9vw;border-radius:50%;border:.25vh solid rgba(255,90,95,.5);opacity:0;animation:eqr-rip 4.5s ease-out infinite}
.eqr-who{display:inline-block;padding:4px 14px 3px 10px;background:#d7102c;color:#0a0304;font-weight:900;font-style:italic;letter-spacing:.14em;text-transform:uppercase;clip-path:polygon(0 0,100% 0,94% 100%,0 100%);transform:rotate(-2deg)}
.eqr-prev{opacity:.7;font-size:.9em}.eqr-prev s{text-decoration-color:#d7102c}
.eqr-line{min-height:3.2em;font-size:1.12em}.eqr-line i{color:#ff6b6b}
.eqr-cur{display:inline-block;width:.5em;height:1em;margin-left:2px;vertical-align:-.1em;background:#d7102c;animation:eqr-blink .9s steps(1) infinite}
.bt-room.eqr-room .bt-room-bg{opacity:1}.bt-room.eqr-room.back .eqr-water{background:linear-gradient(rgba(60,4,10,.5),rgba(2,0,1,.85))}
.bt-room.eqr-room.back .eqr-fig{height:58%;left:14%}.bt-room.eqr-room.back .eqr-sway{animation-duration:4.5s}
@keyframes eqr-rise{from{opacity:0;transform:translate(-50%,6%)}to{opacity:.95;transform:translate(-50%,0)}}
@keyframes eqr-in{to{opacity:.6}}
@keyframes eqr-sway{0%,100%{transform:none}38%{transform:none}46%{transform:translateX(-1.2vw) skewX(-3deg)}52%{transform:translateX(-1.6vw) skewX(-4deg)}60%{transform:translateX(.4vw)}63%{transform:translateX(-.2vw)}}
@keyframes eqr-crack{to{stroke-dashoffset:0}}
@keyframes eqr-whisper{0%{opacity:0;translate:0 2vh}25%,70%{opacity:1}100%{opacity:0;translate:0 -3vh}}
@keyframes eqr-rip{0%{opacity:0;transform:scale(.3)}20%{opacity:.8}100%{opacity:0;transform:scale(1.4)}}
@keyframes eqr-blink{50%{opacity:0}}
.bt-calm .eqr-sway{animation:none}.bt-calm .eqr-cur{animation:none}.bt-perf .eqr-rip,.bt-perf .eqr-wh{display:none}
@media (max-width:720px){.eqr-fig{left:50%;height:34%;opacity:.55}}
@media (prefers-reduced-motion:reduce){.eqr-layer *,.eqr-fig,.eqr-glass{animation:none!important;opacity:.85}.eqr-cracks path{stroke-dashoffset:0}.eqr-wh{display:none}}`;
  const style = () => { if (!document.getElementById('eqr-css')) { const s = document.createElement('style'); s.id = 'eqr-css'; s.textContent = CSS; document.head.appendChild(s); } };
  const WHISPER = ['look down', 'you blinked first', 'we stay when you go up', 'closer', 'it’s warmer down here', 'we counted your steps', 'don’t look away', 'say it again', 'we know the way you breathe', 'stay', 'it only hurts at the start', 'the teeth come out easy down here', 'we kept the warm parts', 'we’ll hold the pieces for you'];
  const WHISPER_BACK = ['you looked away', 'again', 'we remember', 'not twice', 'we kept it', 'it’s still here', 'you came back', 'you said nothing'];
  const still = () => !!(W.matchMedia && W.matchMedia('(prefers-reduced-motion: reduce)').matches);
  function cracks(rnd, n, ox) {
    let h = '';
    for (let i = 0; i < n; i++) {
      let ang = (i / n) * Math.PI * 1.2 - Math.PI * 0.1 + (rnd() - 0.5) * 0.5, x = ox, y = 60, d = `M${x} ${y}`;
      const segs = 4 + Math.floor(rnd() * 4);
      for (let k = 0; k < segs; k++) { ang += (rnd() - 0.5) * 0.9; const len = 1.5 + rnd() * 4; x += Math.cos(ang) * len; y += Math.abs(Math.sin(ang)) * len * 1.6; d += ` L${x.toFixed(1)} ${y.toFixed(1)}`; }
      h += `<path pathLength="1" d="${d}" style="--t:${(5 + rnd() * 6).toFixed(1)}s;--d:${(0.6 + rnd() * 2).toFixed(1)}s"/>`;
    }
    return h;
  }
  // Puts the layer into the room panel roomPanel just drew (its DOM exists as soon as the call returns), types the ask, starts the
  // whispers. Returns a stop() for the timers.
  function dressRoom(c, id, ret, html, words) {
    style();
    const el = [...document.querySelectorAll('.bt-room.eqr-room')].pop();
    if (!el) return () => {};
    if (ret) el.classList.add('back');
    const src = `assets/femc/battle/art/shadows/${(ret ? 'eqx-returned-' : 'eqx-reflection-') + id}-pose-0.webp?v=${c.ART_V}`;
    const lay = document.createElement('div'); lay.className = 'eqr-layer'; lay.setAttribute('aria-hidden', 'true');
    lay.innerHTML = `<div class="eqr-water"></div><i class="eqr-rip" style="left:22%"></i><i class="eqr-rip" style="left:50%;animation-delay:-1.5s"></i><i class="eqr-rip" style="left:76%;animation-delay:-3s"></i>
      <div class="eqr-fig"><div class="eqr-sway"><img src="${src}" alt=""></div></div><img class="eqr-glass" src="${GLASS}" alt="">
      <svg class="eqr-cracks" viewBox="0 0 100 100" preserveAspectRatio="none">${cracks(c.rand, ret ? 11 : 6, ret ? 14 : 86)}</svg><div class="eqr-wh"></div>`;
    const shade = el.querySelector('.bt-room-shade'); (shade || el.firstChild).after(lay);
    const line = el.querySelector('.eqr-line'), wh = lay.querySelector('.eqr-wh'), timers = [];
    if (still()) { if (line) line.innerHTML = html; return () => {}; }
    let i = 0;
    const step = () => {
      if (!line || !line.isConnected) return;
      if (html[i] === '<') i = html.indexOf('>', i) + 1; else i++;
      line.innerHTML = html.slice(0, i) + (i < html.length ? '<span class="eqr-cur"></span>' : '');
      if (i >= html.length) return;
      const ch = html[i - 1]; let wait = 30 + c.rand() * 70;
      if (ch === '.' || ch === '?' || ch === ',') wait += 520 + c.rand() * 500;
      if (c.rand() < 0.04) wait += 700; // it stops, as if listening
      timers.push(setTimeout(step, wait));
    };
    step();
    const whisper = () => {
      if (!wh.isConnected) return;
      const s = document.createElement('span'); s.textContent = words[Math.floor(Math.random() * words.length)];
      if (Math.random() < 0.3) s.className = 'rev'; if (ret && Math.random() < 0.5) s.className += ' red';
      s.style.left = (3 + Math.random() * 60) + '%'; s.style.top = (63 + Math.random() * 30) + '%';
      wh.appendChild(s); setTimeout(() => s.remove(), 7200);
    };
    const iv = setInterval(whisper, ret ? 1300 : 2600); timers.push(setTimeout(whisper, 900));
    return () => { timers.forEach(clearTimeout); clearInterval(iv); };
  }
  const reflLine = (c, f, ret) => {
    const ch = navOn(c, f), L = ret
      ? (ch ? ['Same signal as before. Deeper. It followed the rope down to wait for you.', 'serious'] : ['It’s the same one. It came further down to wait for you.', 'sad'])
      : (ch ? ['That’s not a Shadow on my screen. It’s reading as one of you. Twice.', 'surprised'] : ['There’s someone in the water with you. One of you. I count one too many.', 'surprised']);
    return [L[0], L[1], null, ch ? 'chenle' : 'fuuka'];
  };
  const fightIt = async (c, f, kind) => { c.run.ttSnare = true; return c.fight({ group: [kind], strong: true, music: 'danger', bg: ROOM_BG }); };

  async function reflect(c, f) {
    const list = askers(c, f), id = list.includes(W.__eqxReflect) ? W.__eqxReflect : one(c, list);
    if (!id) return 'The water is only water. Everyone’s reflection stands where it should.';
    c.run.eqrDone = true;
    const A = ASKS[id], name = nameOf(c, id), order = [0, 1, 2].sort(() => c.rand() - 0.5);
    const kinds = ['truth', 'lie', 'silence'];
    const p = c.roomPanel({ bg: ROOM_BG, cls: 'event tt-event eqr-room', kicker: `${f.label} · ${f.block}`, title: 'IT ASKS', name: 'reflect',
      body: `<p><span class="eqr-who">${name}’s reflection</span></p><p>It’s standing upside down under ${name}, a beat behind, and it’s looking up.</p><p class="eqr-line"></p>`,
      buttons: order.map((k, i) => ({ v: kinds[k], label: A.a[k], pink: i === 0 })), fuuka: reflLine(c, f, false) });
    const stop = dressRoom(c, id, false, A.ask, WHISPER.concat([name.toLowerCase()]));
    const v = W.__eqxAnswer || await p; stop();
    c.mark('reflect-' + id); c.mark('reflect-' + v);
    if (v === 'truth') { ward(c, 2); th(c, 10); return 'The reflection nods, slowly, and sinks out of sight. The water closes over the place it was, and it is only water. Everyone feels steadier: the next two fights start with Defense up, and Theurgy rises a little.'; }
    if (v === 'lie') {
      await c.roomPanel({ bg: ROOM_BG, cls: 'event tt-event eqr-room', kicker: `${f.label} · ${f.block}`, title: 'IT KNOWS', name: 'reflect-lie',
        body: `<p>It smiles ${name}’s smile back up at them, a little too wide, and says the lie back, word for word, in the same voice. Then the water breaks.</p>`, buttons: [{ v: 'go', label: 'Fight', pink: true }] });
      const r = await fightIt(c, f, mirrorFoe(id, (f.lvl || 10) + 2, false));
      return r === 'win' ? 'It goes back into the water in pieces, still mouthing the lie. For the rest of the floor, nobody looks down.' : r;
    }
    asks(c).refused[id] = { at: f.gameFloor || 0 }; steps(c, 3); c.persist();
    return 'It keeps asking, softer and softer, until it’s only a mouth moving under the water. The water climbs a step. Everyone walks on, and nobody says anything, and behind them it doesn’t look away. Somewhere, someone starts humming: the Mother comes 3 steps sooner.';
  }

  async function returned(c, f) {
    const id = c.run.eqrPick || returners(c, f)[0]; c.run.eqrPick = null;
    if (!id) return 'The water is only water.';
    c.run.eqrDone = true;
    const A = ASKS[id], name = nameOf(c, id);
    const p = c.roomPanel({ bg: ROOM_BG, cls: 'event tt-event eqr-room', kicker: `${f.label} · ${f.block}`, title: 'IT ASKS AGAIN', name: 'returned',
      body: `<p><span class="eqr-who">${name}’s reflection, again</span></p><p class="eqr-prev">Last time: <s>${A.a[2]}</s></p><p class="eqr-line"></p><p class="eqr-prev">You can’t look away twice.</p>`,
      buttons: [{ v: 'let', label: A.b[0], pink: true }, { v: 'fight', label: A.b[1] }], fuuka: reflLine(c, f, true) });
    const stop = dressRoom(c, id, true, A.back, WHISPER_BACK.concat([name.toLowerCase()]));
    const v = W.__eqxAnswer ? (W.__eqxAnswer === 'truth' ? 'let' : 'fight') : await p; stop();
    c.mark('returned-' + id); c.mark('returned-' + v);
    if (v === 'let') {
      delete asks(c).refused[id]; ward(c, 2); c.plumes(1); c.persist();
      return 'It lets go. It sinks, slower this time, still looking up, and something of it stays under the water where it was. Caught in the cracks of the glass: a Velvet Plume. The next two fights start with Defense up.';
    }
    await c.roomPanel({ bg: ROOM_BG, cls: 'event tt-event eqr-room back', kicker: `${f.label} · ${f.block}`, title: 'IT WAS WAITING', name: 'returned-fight',
      body: '<p>It was waiting for that one. The glass gives way all at once, and it comes up through it in pieces that still fit together.</p>', buttons: [{ v: 'go', label: 'Fight', pink: true }] });
    const r = await fightIt(c, f, mirrorFoe(id, (f.lvl || 10) + 5, true));
    if (r !== 'win') return r;
    delete asks(c).refused[id]; c.plumes(1); c.persist();
    return 'Whatever was left of it sinks, and this time the water is only water. Something light floats up where it went down: a Velvet Plume.';
  }

  TT.EVENTS.push(
    { id: 'wl-reflect', weight: 0.9, when: (c, f) => f.bi >= 1 && !c.run.eqrDone && askers(c, f).length > 0 && tonight(c), title: 'STILL BLACK WATER',
      body: 'The floor ends in water, wall to wall, so still it’s a mirror. Everyone’s reflection stands upside down under them, the way reflections do. One of them isn’t standing the way its owner is. It’s looking up.',
      choices: [{ v: 'look', label: 'Look down', run: (c, f) => reflect(c, f) }] },
    { id: 'wl-returned', weight: 2, when: (c, f) => f.bi >= 1 && !c.run.eqrDone && returners(c, f).length > 0 && tonight(c), title: 'THE WATER AGAIN',
      body: (c, f) => { const id = c.run.eqrPick = one(c, returners(c, f)); return `The water again, deeper down, and blacker. Only one reflection in it this time, and it isn’t standing under anyone. It’s ${nameOf(c, id)}’s. It’s been waiting.`; },
      choices: [{ v: 'look', label: 'Look down', run: (c, f) => returned(c, f) }] });
  /* ══════════ The sweep (Nov 27 2026; EQUINOX-TECH.md "Battle side 1" Not yet list): the last Tartarus words, the Mouth's own
     rooms, the new fighters' chatter, Fuuka in the Well's mood, and the Well's rest rule ══════════
     tartarus.js / battle.js read these through D.dungeon (unset = Tartarus's text, so Solstice never changes):
       hiddenLabel   a hidden floor's label: B12½F (the floor between B12F and B13F) instead of Tartarus's 12F·B.
       words         tartarus.js's own panels: a cracked wall, the hidden stairwell, a hidden floor's stairs.
       terminal      battle.js's access point line ("A green terminal hums quietly.").
       onRest        tartarus.js rest corners: sitting still is loud in the Well, so the Mother comes 2 steps sooner (only while
                     she hasn't come yet and the difficulty has her at all, c.calm()); returns the sentence that says so. */
  Object.assign(D.dungeon, {
    hiddenLabel: base => `B${base.gameFloor}½F`,
    words: {
      crack: 'The wet brick has given way here. Warm air breathes out of the gap, in, and out, slowly.',
      secretStairs: 'Narrow steps cut into the wall of the shaft, going down between the floors. They aren’t on any of Fuuka’s maps. Somebody has worn them smooth.',
      secretSmall: 'A hidden floor, then the next floor down',
      hiddenStairs: 'The narrow steps go on down through the rock and come out on',
      hiddenGo: 'Go down'
    },
    terminal: 'A terminal glows red in the dark, ticking like a clock in another room.',
    onRest: c => {
      const map = c.run.map;
      if (!map || map.reaper || map.reaperGone || (c.calm && c.calm())) return '';
      steps(c, 2);
      return 'Sitting still is loud down here, though. Somewhere on the floor a door opens: the Mother comes 2 steps sooner.';
    }
  });
  if (TT.REST_PLACES) TT.REST_PLACES.splice(0, TT.REST_PLACES.length,
    'Somebody set a lamp on an upturned bucket here and left it burning. The flame doesn’t move, even when you breathe on it.',
    'A dry ledge out of the drip, with a folded blanket on it that nobody brought down, still warm in the middle.',
    'The walls come in close here, close enough to touch on both sides, and for once that feels like being held instead of trapped.',
    'An alcove with a cushion in it, the kind of den a child makes to hide in. The cushion has a dent in it the size of a child.');
  // The three who joined in the autumn had no rest or map lines (tartarus.js REST / BANTER): theirs, in the Well's voice.
  if (TT.REST) Object.assign(TT.REST, {
    hanni: ['Sit. Eat something. I’m not asking.', 'Five minutes. I’ll wake you, I promise. I always do.'],
    yunjin: ['Water, then breathe from your stomach. Trust me, Sunbae.', 'Nobody talk for a minute. Just let it be quiet.'],
    hyein: ['Sol, sit with me? Just for a second.', 'I’m fine. I’m fine. …Can I lean on you?']
  });
  if (TT.BANTER) Object.assign(TT.BANTER, {
    hanni: ['Everyone stay where I can count you. One, two, three, four. Okay.', 'I packed snacks. Of course I packed snacks.', 'If something grabs you, scream. Don’t be polite about it.'],
    yunjin: ['The acoustics down here are amazing. I hate it.', 'Sunbae, walk in front of me. No, wait, behind. No, next to me.', 'I can hear my own heartbeat. That’s fine. That’s normal.'],
    hyein: ['Sol, is it always this cold, or is it just me?', 'I keep hearing my name. Is anyone saying my name?', 'I’m not scared. I’m just holding your sleeve for fun.']
  });
  // Fuuka's Solstice lines that sounded like Tartarus (bright, sure of herself) for rooms the Well uses; Chenle has his own already.
  Object.assign(D.nav, {
    floor: [['Shadows ahead. I’ll scan them as you go.', 'More of them. They’re standing very still. Be careful.'], 'neutral'],
    mapScan: ['Scanning… I’ve marked what I can see. There’s more I can’t.', 'neutral'],
    empty: [['Nothing here. I think.', 'It’s empty. It feels like someone just left it.'], 'neutral'],
    chest: [['A chest. It’s… just a chest. Go ahead.', 'Something in there. It isn’t moving. Good.'], 'happy'],
    rest: ['It’s quiet there. Too quiet, maybe… No. Rest. I’ll listen for all of you.', 'neutral'],
    access: ['An access point. I’ve saved where you are. If you want to come up, I can pull you up from here.', 'happy'],
    clock: ['The clock struck… everyone’s healed. It struck thirteen, though. I counted.', 'surprised'],
    secretFloor: ['This floor isn’t on any of my maps. Not one of them. Stay where I can hear you.', 'surprised'],
    hiddenRoom: ['A room nobody was meant to find… or one somebody hid. Be gentle in there.', 'surprised'],
    crackFound: [['That wall… there’s space behind it. Something’s breathing in there. It’s probably the draft.', 'There’s a hollow behind that wall. It’s warm. Do you want to look?'], 'surprised'],
    puzzle: ['There’s a mechanism in here. It’s waiting for someone. I think it’s been waiting a long time.', 'neutral'],
    puzzleFail: ['It locked itself… it sounded pleased about it. Let’s keep moving.', 'sad'],
    altar: ['A little shrine… it’s asking for an offering. Only give it money. Please, only money.', 'neutral'],
    trapHit: ['Are you okay? I should have heard that… it was so quiet.', 'sad'],
    tired: ['{name} sounds so tired… A Clock would help, or come back up for the night.', 'sad'],
    escape: ['You got away. It isn’t following. …It isn’t following, right?', 'neutral'],
    win: [['It’s over. Is everyone still there? Say your names.', 'All clear. I can read every one of you. Good.'], 'happy']
  });
  Object.assign(D.navigator2.lines, {
    secretFloor: ['Not on the map. Not on any map. I’m drawing it as you go, so walk slow.', 'serious'],
    clock: ['Clock chimed. Everyone’s full. Don’t ask me why it chimed thirteen.', 'surprised'],
    puzzleWin: ['Solved. Easy. …That was easy, right?', 'happy'],
    puzzleFail: ['It locked. It locked itself on purpose. Leave it.', 'sad'],
    altar: ['Shrine. It wants yen. Only yen. Don’t give it anything else.', 'neutral']
  });
  // Dec 12 2026 (Kat): more gore. Extra variants for Fuuka's floor and empty-room lines.
  if (D.nav.floor && Array.isArray(D.nav.floor[0])) D.nav.floor[0].push('Shadows ahead. Something’s been eating down there. There are… pieces. Go round them if you can.', 'They’re standing over something on the floor. They stop when you look. Be careful.');
  if (D.nav.empty && Array.isArray(D.nav.empty[0])) D.nav.empty[0].push('Empty. Just a chair, and what’s on it. It’s not a Shadow. It’s not anyone anymore.', 'Nothing alive. There’s a red line on the floor going out under the far door. Don’t follow it.');
  // Tired, the access points and bond perks in the glossary and the link perks (build.js, loaded before this file) said Tartarus.
  const unT = t => (typeof t !== 'string' ? t : t.replace(/after a Tartarus night/g, 'after a night in the Well').replace(/next Tartarus night/g, 'next night in the Well')
    .replace(/Going to Tartarus/g, 'Going down the Well').replace(/Tartarus Key/g, 'Well Key').replace(/leaving Tartarus/g, 'going back up').replace(/leave Tartarus/g, 'go back up')
    .replace(/Tartarus perks/g, 'Well perks').replace(/^Tartarus\b/, 'The Well').replace(/\bTartarus\b/g, 'the Well'));
  (D.glossary || []).forEach(g => { if (['fatigue', 'access', 'bonds'].includes(g.id)) g.text = unT(g.text).replace(/^Green terminals/, 'Red terminals'); });
  const BLD = W.FemcBuild;
  if (BLD) {
    if (BLD.TYPE_NAME) BLD.TYPE_NAME.tartarus = 'Well';
    (BLD.PERKS || []).forEach(p => { p.desc = unT(p.desc); });
  }
  // Nov 27 2026: the gear lists' "where it comes from" named Tartarus's blocks ("Locked chests (Arqa and up)"). A block's chest
  // tables go by its place in the order (tartarus.js: tier ≤ block index + 2), so each Tartarus block maps to the Well's block
  // at the same index, "and up" to "and deeper". A new array each time (the build tables' arrays are left alone).
  const TT_BLOCKS = ['Thebel', 'Arqa', 'Yabbashah', 'Tziah', 'Harabah', 'Adamah', 'Empyrean', 'Monad'];
  const wellAt = nm => { const i = TT_BLOCKS.indexOf(nm); return i >= 0 && well[i] ? well[i].name.replace(/^The /, 'the ') : null; };
  const unSrc = s => (typeof s !== 'string' ? s : s.replace(/\((\w+) and up\)/, (m, nm) => (wellAt(nm) ? `(${wellAt(nm)} and deeper)` : m)).replace(/^Tartarus chests/, 'Well chests'));
  Object.keys(D.gear || {}).forEach(id => { const g = D.gear[id]; if (Array.isArray(g.src) && g.src.some(s => /Tartarus|\b(Thebel|Arqa|Yabbashah|Tziah|Harabah|Adamah|Empyrean|Monad)\b/.test(s))) g.src = g.src.map(unSrc); });
  // The practice hub and the bottom of the Well (battle.js HW; unset = Tartarus's words).
  D.dungeon.hubWords = { caps: 'THE WELL', enter: 'Go down the Well', restart: 'Start from the top', cycled: 'Descended', stronger: 'The Well is deeper now (descent',
    topKick: 'The bottom of the Well · descent', topDone: 'You reached the bottom of the Well and the moon is quiet. It will be deeper next time you go down.' };

  // Fuuka humming over the comms is cosy in Tartarus. In the Well somebody hums, and it isn't her.
  TT.EVENTS.forEach(e => {
    if (e.id !== 'hum') return;
    e.body = 'Someone has been humming over the comms for a whole floor, very softly, a lullaby. It isn’t a song any of you know. It isn’t Fuuka.';
    e.choices = [
      { v: 'tell', label: 'Tell her', run: c => { heal(c, 0, 0.1); return '“Humming? I haven’t said anything since the stairs.” Fuuka’s voice goes very small, and then she starts talking and doesn’t stop until the next room, about nothing, on purpose. It helps: 10% SP back.'; } },
      { v: 'let', label: 'Let it hum', run: c => { ward(c); return 'Nobody says anything. The lullaby goes round and round, patient, a little closer each time it comes back to the start. The next fight starts with Defense up.'; } }];
  });

  /* The Mouth (block 0, B1F to B5F) had none of the Well's rooms (they start on the Doorstep): four of its own and one of Haechan's,
     quieter than the deep ones but already wrong. */
  TT.EVENTS.push(
    { id: 'wl-wishes', when: inBlock(0), title: 'WISHES', body: 'The floor is paved with coins, the way the bottom of a wishing well is, thousands of them, black with age and some of them still bright. Each one, when a shoe touches it, says a few words in a small voice and stops. Most of them are wishing for somebody to come home.',
      choices: [
        { v: 'take', label: 'Pick up a handful', run: (c, f) => { const y = cash(c, f, 70); steps(c, 2); return `They’re only coins once they’re in her pocket. They’re quiet there. Somewhere on the floor something heard the clink: ${y}, and the Mother comes 2 steps sooner.`; } },
        { v: 'leave', label: 'Step only where there aren’t any', run: c => { ward(c); return 'It takes a long time. Nobody steps on any more of them than they have to. The next fight starts with Defense up.'; } }] },
    { id: 'wl-marks', when: inBlock(0), title: 'HEIGHT MARKS', body: 'Pencil lines on the stone, one above another, the way a parent marks a child’s height on a door frame, each one dated. They go up past where anyone could reach. The newest, low down, is at exactly Solar’s height. It has tonight’s date on it.',
      choices: [
        { v: 'rub', label: 'Rub it out', run: c => { edge(c); return 'It comes off on her thumb, grey and soft. The stone underneath is warm. The next fight starts with Attack up.'; } },
        { v: 'leave', label: 'Leave it', run: c => { heal(c, 0, 0.1); return 'It’s only a line. Everyone gets 10% SP back, and nobody looks at that wall again.'; } }] },
    { id: 'wl-echo', when: inBlock(0), title: 'THE ECHO', body: 'Solar says something into the dark, just to hear how far it goes. The echo comes back too early, before she has finished, in a voice that is nearly hers, and it ends the sentence differently.',
      choices: [
        { v: 'again', label: 'Call again', run: c => { look(c, 2); steps(c, 2); return 'This time it answers before she opens her mouth. In the quiet after, Fuuka’s reading sharpens: the rooms nearby show on the map, and the Mother comes 2 steps sooner.'; } },
        { v: 'quiet', label: 'Keep quiet', run: c => { steps(c, -2); return 'Nobody says anything for a whole room. The echo goes on by itself for a while, more and more softly, and then gives up. The Mother is 2 steps further off.'; } }] },
    { id: 'wl-lunch', when: inBlock(0), title: 'A LUNCHBOX', body: 'A child’s lunchbox on a ledge, the clasp shut, the name label on the lid picked off. It’s heavier than it should be. Something inside shifts when Solar lifts it, and then shifts back.',
      choices: [
        { v: 'open', label: 'Open it', run: (c, f) => `Rice, still warm, packed neatly round a ${item(c, f)}. Nobody eats the rice.` },
        { v: 'back', label: 'Put it back where it was', run: c => { ward(c); return 'She sets it down exactly where it was, clasp facing the same way. From inside, very faintly, a spoon taps the lid twice. The next fight starts with Defense up.'; } }] },
    { id: 'wl-hc-knock', who: 'haechan', when: inBlock(0, 1), title: 'HIS KNUCKLES', body: 'Haechan has been knocking on the walls as he walks, idly, the way he drums on his desk in class. Two knocks, every few steps. Then he hears himself, and stops, and puts his hand in his pocket.', say: ['I’m not doing that anymore. Don’t look at me like that, Princess. I know.', 'hurt'],
      choices: [
        { v: 'three', label: '“Three, then.”', run: c => { ward(c); return '“Three,” he agrees, and does it on every wall from there to the stairs, very deliberately, three every time. It’s stupid. It helps. The next fight starts with Defense up.'; } },
        { v: 'hand', label: 'Take his hand out of his pocket', run: c => { heal(c, 0, 0.15, 'solar'); return 'She doesn’t say anything about it, and neither does he. His hand is cold and it doesn’t stay cold. Solar gets 15% SP back.'; } }] },
    /* The autumn's three (they join in November, so the Road Home down): one moment each, nothing that touches the story. */
    { id: 'wl-han-pear', who: 'hanni', when: (c, f) => f.bi >= 5, title: 'A SPARE SLICE', body: 'Hanni hands round slices of pear from a container in her bag, one each, the way she does in the kitchen at midnight. There is one slice left over. She counts the party, and doesn’t put the lid back on.', say: ['That one’s for whoever’s been walking behind us. …What? It’s polite.', 'idle'],
      choices: [
        { v: 'eat', label: 'Eat yours', run: c => { heal(c, 0.1, 0); return 'It’s cold and sweet and completely normal. Everyone gets 10% HP back. When they look round, the spare slice on the lid is gone.'; } },
        { v: 'no', label: '“Hanni. Put it away.”', run: c => { steps(c, -2); return 'She puts it away. Nobody turns round. The Mother is 2 steps further off.'; } }] },
    { id: 'wl-yun-note', who: 'yunjin', when: (c, f) => f.bi >= 5, title: 'ONE NOTE HIGHER', body: 'Yunjin is humming a warm-up scale under her breath to keep her nerve. Somewhere ahead in the dark, a voice picks the scale up where she stops, one note higher, and holds it.', say: ['…Okay. Somebody down here has perfect pitch. I hate that.', 'hurt'],
      choices: [
        { v: 'over', label: '“Sing over it.”', run: c => { edge(c); return 'She does, loud, a whole chorus of something, and the other voice gives up halfway through. The next fight starts with Attack up.'; } },
        { v: 'let', label: '“Stop. Let it have the last note.”', run: c => { steps(c, -3); return 'She stops. The note goes on for a long time on its own, and then it’s quiet, and the floor feels emptier than before. The Mother is 3 steps further off.'; } }] },
    { id: 'wl-hy-coat', who: 'hyein', when: (c, f) => f.bi >= 5, title: 'A COAT ON A HOOK', body: 'A child’s winter coat on a hook in the wall, buttoned up to the chin as if someone were still in it. Hyein undoes the top button without thinking, the way you would for a little kid who couldn’t breathe.', say: ['Sorry. It looked too tight. …Is that weird? That’s weird.', 'hurt'],
      choices: [
        { v: 'fine', label: '“It’s not weird.”', run: c => { ward(c); heal(c, 0, 0.1, 'hyein'); return 'Hyein lets her breath out and stays close for the next few rooms. Hyein gets 10% SP back, and the next fight starts with Defense up.'; } },
        { v: 'button', label: 'Button it back up', run: c => { th(c, 10); return 'Solar does the button up again. From inside the coat, very faintly, someone sighs. Everyone’s Theurgy gauge rises.'; } }] });

  /* ══════════ Sweep 2 (Nov 28 2026): the Well's talk, so a long block doesn't repeat itself ══════════
     - Floor chatter (TT.BLOCK_LINES): four more per block. Fuuka speaks them down to the Second Hill (B95); from the Third Hill
       (B96, open from 7/27) Chenle always has the floor (well.js navOn), so those are in his voice.
     - Banter (TT.BANTER): one Tartarus line that only fit a tower swapped, and more lines for everyone in the Well's mood.
     - Pairs and the lost (D.dungeon.chatter, read by tartarus.js chatter()'s default-off hook): a line between two people who are
       both in tonight's party, and, once the year has lost someone (the game save's dead.<id> flags, read from the parent page
       like duo.js; none in practice), now and then the one who misses them most says so. Each line at most once a night, a lost
       one at most once a night in all. Nothing here sets a flag or changes a step. [INVENTED — confirm] the lines.
     - Fuuka's event-room lines and the rest places: a few more.
     - Help (H): four Well topics in Fuuka's notes (the walk's keys, Dread, the scan, the eyes in the dark). */
  if (TT.BLOCK_LINES) {
    const more = {
      mouth: ['Your footsteps are coming back to me a little late. It’s the echo. Probably.', 'The rope’s swinging a little, and nobody’s touching it. I’m only telling you. I’m not worried.',
        'Everyone’s readings are fine. Solar, yours keeps going quiet and coming back. Say something?', 'It smells like rain on my end. I’m sitting in the courtyard. It isn’t raining.'],
      doorstep: ['I can see Iwatodai on my map, upside down, every street. The dorm is there. Its lights are on.', 'There’s a door near you that’s warmer than the others. Please don’t open the warm one.',
        'Someone’s walking the streets on the ceiling, the same way you are. They stopped when you did.', 'Every doorbell on the block keeps ringing on my channel. Nobody’s pressing them.'],
      firsthill: ['The snow isn’t falling on you, it’s falling up off you. Is anyone cold? Tell me if you’re cold.', 'There’s a stage on my map with nobody on it, and a spotlight that keeps finding you.',
        'I can hear a crowd going quiet, the way it does before a show. I don’t want to know what the show is.', 'Your breath’s showing up on my readings. Everyone’s. Good. Keep breathing.'],
      secondhill: ['The tide’s out, all the way, as far as I can scan. It’s going to come back. Not tonight, I think.', 'The mud’s soft on your left. Something’s lying in it, very flat. Stay on the right.',
        'There’s a boat on my map that isn’t on the water. It moves when I stop looking at it.', 'I can hear gulls. Down there, at night. Please don’t look up.'],
      thirdhill: ['A school bell just went on my channel. Second period. It’s two in the morning, so. Ignore it.', 'Lockers both sides. Some have names on. Don’t read them out loud, it’s weird when you read them out loud.',
        'The PA keeps clearing its throat like it’s about to call someone to the office. Walk faster.', 'Every classroom’s got the lights on and nobody in it. I checked them all. Twice.'],
      roadhome: ['The road goes uphill on my map and downhill on yours. I’m trusting yours.', 'Rice cakes on the road. Don’t eat road rice cakes. That’s a rule now.',
        'There’s a porch light on, way off. It’s been way off for an hour. It doesn’t get closer.', 'Footprints on the road going home. None coming back. Yours will. I’m counting.'],
      tree: ['Roots through the ceiling. They’re warm on my scan. Like hands.', 'There’s fruit all over my map. All of it’s facing you.',
        'The tree’s breathing. Slower than you. Don’t slow down to match it.', 'Something’s knocking on the bark from inside. Twice. I’m not saying anything. I’m just saying.'],
      field: ['The stalks are taller than you. That’s normal for sorghum. Leaning toward you isn’t.', 'Red moon on the floor again, under you. Don’t stand on it long.',
        'Somebody’s breathing in the rows. Slow, like sleeping. I’m not checking the scan for who.', 'My headset’s full of wind. There’s no wind down there. Just you, walking.']
    };
    Object.keys(more).forEach(k => { if (TT.BLOCK_LINES[k]) TT.BLOCK_LINES[k].push(...more[k]); });
  }
  if (TT.BANTER) {
    const sw2 = (id, a, b) => { const L = TT.BANTER[id]; if (L) L.forEach((t, i) => { if (t === a) L[i] = b; }); };
    sw2('akihiko', 'This floor has a decent incline. Good for sprints.', 'Every floor slopes down a little. My legs noticed before I did.');
    const add = {
      akihiko: ['If something grabs you, go for the joints. Everything down here has joints. Mostly.', 'Keep your breathing even. It listens for the fast ones.'],
      yukari: ['If one more thing down here hums, I’m screaming. Just so everyone’s ready.', 'Stay where I can see you. I mean it, Solar. No wandering off to look at stuff.'],
      junpei: ['Okay, nobody say “what was that.” Every time somebody says it, there’s a that.', 'Real talk, I miss when the scariest thing was a floor with a lotta stairs.'],
      mitsuru: ['Report anything that moves while you aren’t looking at it. Yes, I’m serious.', 'Fuuka breaks up below the stairs. Stay within earshot of one another.'],
      aigis: ['The temperature drops when we pass a door and rises again behind us. Something is following the warmth.', 'I am keeping count of all of you. It is a very short count. I prefer it short.'],
      koromaru: ['*growls low at a door, then presses against Solar’s leg*', '*looks back down the corridor, ears up, for a long time*'],
      ken: ['If I say run, it isn’t a joke. I don’t joke about that anymore.', 'I counted the stairs on the way down. I’m going to count them on the way up, too.'],
      shinjiro: ['Smells like somebody’s kitchen. Nobody’s kitchen smells like that.', 'Eyes front. Whatever’s behind us can stay there.'],
      haechan: ['Princess, if anything down here asks you for something, the answer’s no. Practice it.', 'Say something, Sol. Anything. I just want to hear it be you.'],
      jungwon: ['Sunbae, your laces. …No, sorry, they’re fine. I just wanted you to stop for a second.', 'There are more doors than there were a minute ago. I’m sure of it.'],
      jihoon: ['For the record, the almighty Hoon did not flinch just now. That was a tactical repositioning.', 'Sol, walk on my left. It’s my good side. For fighting. Obviously.'],
      minji: ['The camera keeps focusing on something behind us. I’m not turning round. You turn round.', 'This is the worst lighting I’ve ever worked in. Somebody remind me why I’m filming.'],
      hanni: ['Sol, you’ve got dust on your cheek. Hold still. …There. Better.'],
      yunjin: ['I’m writing a song about this place. It’s going to be extremely sad and nobody’s allowed to hear it.'],
      hyein: ['If I go quiet, poke me. I go quiet when I’m scared. Sorry.']
    };
    Object.keys(add).forEach(k => { if (TT.BANTER[k]) TT.BANTER[k].push(...add[k]); });
  }
  // [who, with (all must be in tonight's party), line, face key]
  const PAIRS = [
    ['haechan', ['jungwon'], 'Yang. Walk on her other side. …I didn’t say it was a favour.', 'idle'],
    ['jungwon', ['haechan'], 'Hyung, you’re doing the knocking thing again.', 'idle'],
    ['junpei', ['akihiko'], 'Senpai, you jog on the spot every time we stop. You know that, right?', 'win'],
    ['akihiko', ['shinjiro'], 'Shinji, you’re walking slower than you used to. …I’m not complaining.', 'idle'],
    ['shinjiro', ['ken'], 'Ken. Stay where I can see you. …That’s all.', 'idle'],
    ['yukari', ['mitsuru'], 'Mitsuru-senpai, you can lean on the wall. Nobody’s watching. Okay, I’m watching.', 'idle'],
    ['mitsuru', ['akihiko'], 'Akihiko, you’re ahead of the formation again. That isn’t a compliment.', 'idle'],
    ['minji', ['jihoon'], 'Hoon, stop posing. The camera’s off. …Okay, now it’s on.', 'win'],
    ['jihoon', ['haechan'], 'Haechan. Rock paper scissors for who opens the next door. No? Coward.', 'win'],
    ['hanni', ['hyein'], 'Hyein-ah, hold my sleeve, not my hair. …Thank you.', 'idle'],
    ['yunjin', ['hanni'], 'Hanni, keep humming. Whatever that was. It’s helping.', 'idle'],
    ['aigis', ['koromaru'], 'Koromaru’s ears went back. On this floor I am trusting his ears over my sensors.', 'idle'],
    ['ken', ['koromaru'], 'Koro, heel. …Good. Stay right there, okay?', 'idle'],
    ['hyein', ['haechan'], 'Haechan-oppa, you walk really loud. …No, keep doing it. It’s nice knowing where you are.', 'idle']
  ].map(([who, wth, t, k], i) => ({ id: 'p' + i, who, with: wth, t, k }));
  // [who, the one they lost (dead.<id>), line, face key]: only once that flag is set in the game save.
  const LOST = [
    ['akihiko', 'shinjiro', 'Shinji would’ve found the kitchen on this floor by now. …Keep moving.', 'hurt'],
    ['ken', 'shinjiro', 'Shinjiro-san always walked at the back. Somebody should. …I’ll do it.', 'hurt'],
    ['koromaru', 'shinjiro', '*stops at a door that smells of cooking, and waits a long time before he follows*', 'idle'],
    ['mitsuru', 'aigis', 'Aigis would have counted the doors for us by now. …Fourteen. I counted.', 'hurt'],
    ['yukari', 'aigis', 'She always walked on Solar’s left. …I’ve got the left.', 'hurt'],
    ['hyein', 'aigis', 'I don’t like the water floors. …Sorry. I know. I just don’t.', 'hurt'],
    ['akihiko', 'junpei', 'He’d have made some stupid joke about this floor. I keep waiting for it.', 'hurt'],
    ['yukari', 'junpei', 'I keep turning round to tell Stupei to be quiet. …Nobody’s talking.', 'hurt']
  ].map(([who, dead, t, k], i) => ({ id: 'l' + i, who, dead, t, k }));
  const gameFlags = () => { try { const G = W.parent !== W ? W.parent.FemcGame : W.FemcGame; return (G && G.S && G.S.flags) || {}; } catch (e) { return {}; } };
  const faceOf = (c, who, k) => { const m = c.member(who); return (m && m.faces && (m.faces[k] || m.faces.idle)) || 'neutral'; };
  D.dungeon.chatter = (c, f, t) => {
    const r = c.run; if (!r) return null;
    const said = r.wlChat || (r.wlChat = []), fl = gameFlags();
    const lost = r.wlLost ? [] : LOST.filter(l => t.includes(l.who) && !t.includes(l.dead) && fl['dead.' + l.dead] && !said.includes(l.id));
    let L = null;
    if (lost.length && c.rand() < 0.3) { L = one(c, lost); r.wlLost = true; }
    else { const pairs = PAIRS.filter(p => t.includes(p.who) && p.with.every(w => t.includes(w)) && !said.includes(p.id)); if (pairs.length && c.rand() < 0.2) L = one(c, pairs); }
    if (!L) return null;
    said.push(L.id); c.mark('banter-' + (L.dead ? 'lost' : 'pair'));
    return [L.t, faceOf(c, L.who, L.k), L.who];
  };
  D.events.lines.push(...[
    ['The comms are clear. Too clear. I can hear you blink.', 'neutral'], ['Haenim’s reading is very bright tonight. Brighter than the rope.', 'happy'],
    ['Something passed under my map just now. Under it. I didn’t know there was an under.', 'surprised'], ['Everyone say your name for me? …Okay. That was everyone. Good.', 'happy'],
    ['I keep smelling soup. Somebody down there is cooking, and it isn’t any of you.', 'surprised'], ['The Well’s quieter when you talk to each other. Please keep talking to each other.', 'neutral']
  ].map(l => [l[0], l[1], null, 'fuuka']));
  if (TT.REST_PLACES) TT.REST_PLACES.push(
    'A child’s chair, the small wooden kind from a classroom, set facing the wall. Turned round, it’s only a chair. Sitting on it, everyone’s knees come up to their chins.',
    'A dry patch of floor under a skylight that looks up into the Well, so far up the rope is one red thread. For a minute, nothing on this floor is looking at you.',
    'Somebody’s coat folded into a pillow, the lining still warm. Nobody asks whose. Everyone takes a turn.',
    'A niche where the drip doesn’t reach, lined with dry leaves, like a fox’s den. It smells of autumn instead of the Well.');
  // Fuuka's notes (battle.js openHelp, H / ?): the Well's own topics, in front of the shared ones.
  if (Array.isArray(D.glossary)) D.glossary.unshift(
    { id: 'eqx-walk', name: 'Walking the Well', text: 'Left and right (A / D) walk; hold Shift to run; Space jumps (hold it to go higher). Up or Enter goes in at a door with light under it, rests at a lamp, opens a chest, or takes the way down; Down at the way down goes down too. C sneaks (slower, quieter), F aims your phone light up, level or down, Q calls the others to hurry up, S scans, M shows or hides the floor strip at the top, I or Esc opens the menu. Doors without light under them won’t open from where you are: get through the rooms in front of them first. On a phone, use the pad under the picture, or tap a lit door to walk there and go in.' },
    { id: 'eqx-dread', name: 'Dread', text: 'The meter top left is how long you’ve been on this floor: Quiet, Uneasy, Wrong, Lying. The longer you take, the closer the Mother comes, and the more the dark does: something follows at the edge of the screen, and from Wrong on it may step out and take hold of someone (struggle, or run back for them). When the meter fills she’s on the floor; head for the way down. On Story difficulty the meter stops at Wrong, the Mother stays away and the Worn never charge.' },
    { id: 'eqx-scan', name: 'Scan in the Well', text: 'Fuuka’s scan (S, or the Scan button) shows every room within a few doors of you: what’s behind each door, hidden rooms in the walls, traps. Afterwards a line under the floor strip sums up what it found and which way the stairs are, and the strip marks each room: ! a Shadow, ◆ a chest, ✦ a lamp, ✣ a puzzle, ※ a trap, ▼ the way down, ? not known yet. Once Fuuka’s Persona has grown into Juno, the scan covers the whole floor. One scan a floor.' },
    { id: 'eqx-eyes', name: 'Eyes in the dark', text: 'A Shadow’s room has its Worn pacing outside. In the dark you only see its eyes; in your light you see all of it. If it notices you (a “!”), it charges, and if it reaches you the fight in its room begins. Sneaking (C) lets you get closer before it notices, and your light makes you easier to see. Walk away and it loses interest. It can only drag you into a room you could have walked into anyway.' });

  /* Event choices follow the game's rule (Kat): plain text = Solar speaks, (parentheses) = she acts, no wrapping quotes. Tartarus's
     buttons were imperatives and quoted speech; in the Well a quoted line loses its quotes and an action goes in brackets (a price
     stays outside). The few unquoted ones that are things Solar says are listed. Runs last, once, on every event in the Well. */
  // Act VI: the Well's own events (everything this file added) stay off the Sky's floors (floor.sky); Tartarus's shared ones may
  // happen up there. Only on an Act VI night.
  if (skyOn) TT.EVENTS.forEach(e => { if (SHARED.has(e) || e.eqxSky) return; const w = e.when; e.eqxSky = true; e.when = (c, f) => !(f && f.sky) && (!w || w(c, f)); });
  /* Act VI: the Sky's own event rooms (Dec 19 2026), only on its floors (onSky by blockId: noon, night, garden, hall). Over-lit and
     kind and wrong: everything up here is a wish already granted. The Usher is the stalker, so steps() moves the Usher, not the
     Mother. eqxSky marks them so the filter above leaves them be. Choice labels follow the rule (quotes = Solar speaks). */
  const onSky = (...ids) => (c, f) => !!(f && f.sky) && (!ids.length || ids.includes(f.blockId));
  const SKY_EVENTS = [
    /* ── The Noon Side: rooftops hanging as clouds, birds stopped mid-wing, every window lit by the same noon ── */
    { id: 'sk-bird', when: onSky('noon'), title: 'A BIRD, STOPPED', body: 'A sparrow hangs in the air at head height, wings up, mid-beat, a crumb in its beak. It isn’t dead. Its eye follows Solar when she moves. It has been about to land for a very long time.',
      choices: [
        { v: 'nudge', label: 'Nudge it on its way', run: c => { steps(c, 2); th(c, 12); return 'It doesn’t move. Your finger comes away warm. Everyone’s Theurgy gauge rises, and the Usher’s lantern shows a little closer.'; } },
        { v: 'crumb', label: 'Leave a crumb of your own beside it', run: c => { heal(c, 0.1, 0.06); return 'Solar breaks off a corner of something from her bag and sets it in the air. It stays there too. It feels like a small, stubborn kindness: 10% HP and 6% SP back.'; } }] },
    { id: 'sk-window', when: onSky('noon'), title: 'EVERY WINDOW', body: 'A row of lit windows hangs overhead, upside down, one for every room in Iwatodai. In each one somebody is sitting at a table with the lunch they always wanted, smiling at nothing, not eating it.',
      choices: [
        { v: 'wave', label: 'Wave up at them', run: (c, f) => `One of them waves back without looking away from the plate. A ${item(c, f)} drops out of the window, very slowly, into Solar’s hands.` },
        { v: 'away', label: 'Don’t look up again', run: c => { toStairs(c); return 'Eyes on the stone, nobody counting windows. The way up is marked on the map.'; } }] },
    { id: 'sk-shadow', when: onSky('noon'), title: 'NO SHADOWS', body: 'The noon is straight overhead, and nobody in the party has a shadow. Then Solar notices one on the stone, a little way off, exactly her shape. It is waiting for her to come and stand in it.',
      choices: [
        { v: 'stand', label: '(Stand in it) That’s mine.', run: c => { ward(c); steps(c, 1); return 'It fits. It’s cold. For a second she weighs more than she should. The next fight starts with Defense up, and the Usher is a step nearer.'; } },
        { v: 'leave', label: 'Leave it there', run: c => { steps(c, -2); return 'It stays where it is, patient. Everyone walks a little faster: the Usher is 2 steps further off.'; } }] },

    /* ── The Night Side: the moon enormous and caged, still black water for a floor, stars like nail heads ── */
    { id: 'sk-reflect', when: onSky('night'), title: 'THE FLOOR', body: 'The floor here is still black water, and it holds the party up. In it, underneath, the party walks along upside down, a step behind. The reflection of Solar is smiling. Solar isn’t.',
      choices: [
        { v: 'kneel', label: 'Kneel and look closer', run: c => { th(c, 15); steps(c, 2); return 'The reflection kneels too, a moment late, and puts its palm flat to the underside of the water, waiting for hers. Nobody lets her. Everyone’s Theurgy gauge rises, and the Usher comes 2 steps sooner.'; } },
        { v: 'walk', label: 'Keep walking, don’t look down', run: c => { steps(c, -2); return 'Six pairs of eyes on the moon, nobody on the floor. The Usher is 2 steps further off.'; } }] },
    { id: 'sk-nail', when: onSky('night'), title: 'A LOOSE STAR', body: 'One of the stars is low enough to reach: a nail head in the black, silver and warm, already half pulled out, as if somebody tried before you and gave up.',
      choices: [
        { v: 'pull', label: 'Pull it the rest of the way', run: async (c, f) => (c.rand() < 0.55 ? `It comes out with a sound like a held note ending. Behind it, in the hole, wrapped in white paper: ${cash(c, f, 70)}.` : ambush(c, f)) },
        { v: 'push', label: 'Push it back in', run: c => { edge(c); return 'It goes in easily, as if it wanted to. Everyone feels the sky hold a little tighter, and wants to hit something: the next fight starts with Attack up.'; } }] },
    { id: 'sk-cage', when: onSky('night'), title: 'THE BARS', body: 'Up close the cage round the moon is made of white ribbon, hundreds of lengths of it, every one tied in a careful bow. Someone has written a name on each ribbon. The ones within reach are all names you know.',
      choices: [
        { v: 'read', label: 'Read them', run: c => { look(c, 2); return 'Nobody reads them out. Afterwards everyone is very quiet and very awake, and the rooms nearby show on the map.'; } },
        { v: 'untie', label: 'Untie one', run: c => { heal(c, 0, 0.12); steps(c, 1); return 'The bow comes loose. The ribbon floats up and ties itself again, a little higher. Solar’s hands are steadier for having tried: 12% SP back, and the Usher is a step nearer.'; } }] },

    /* ── The West Heaven Garden: a flower for every life, the year’s dead bloomed back white, the living pruned to keep ── */
    { id: 'sk-shears', when: onSky('garden'), title: 'THE SHEARS', body: 'A pair of garden shears lies open on the white path, clean and oiled, the way a gardener leaves them when they’ve only stepped away for a moment. A tag on the handle says, in neat writing: FOR YOU. YOU DON’T HAVE TO.',
      choices: [
        { v: 'take', label: 'Take them', run: c => { edge(c, 2); steps(c, 2); return 'They’re heavier than they look and lighter than they should be. The next two fights start with Attack up, and the Usher comes 2 steps sooner.'; } },
        { v: 'close', label: 'Close them and leave them', run: c => { ward(c); return 'Solar snaps them shut and lays them in the grass, blades away from the path. The next fight starts with Defense up.'; } }] },
    { id: 'sk-bloom', when: onSky('garden'), title: 'A WHITE BLOOM', body: 'One flower in the bed is wrong for the garden: not white yet. A plain red camellia, a bit ragged, leaning toward the party as if it has been waiting a long time for somebody it knew.',
      choices: [
        { v: 'shade', label: 'Stand between it and the light', run: c => { heal(c, 0.12, 0.08); return 'Everyone does, without being asked, shoulder to shoulder in the noon. It stays red a little longer. Everyone gets 12% HP and 8% SP back.'; } },
        { v: 'pick', label: 'Pick it and keep it', run: (c, f) => `It comes away easily. It doesn’t wilt. Tucked among the roots where it stood: a ${item(c, f, 1)}.` }] },
    { id: 'sk-watering', when: onSky('garden'), title: 'THE WATERING CAN', body: 'A watering can stands full at the end of a row. The water inside is perfectly clear and perfectly still and it isn’t water. Every flower in the row is turned toward it.',
      choices: [
        { v: 'pour', label: 'Pour it out on the path', run: c => { steps(c, -3); return 'The flowers all turn away at once with a sound like a sigh. Nothing up here likes you much now. The Usher is 3 steps further off.'; } },
        { v: 'leave', label: 'Leave it full', run: c => { favour(c); return 'The row seems to relax. The next fight gives 25% more EXP.'; } }] },

    /* ── The Answering Hall: endless jade rooms, each a granted prayer, stamped paper falling like snow ── */
    { id: 'sk-stamp', when: onSky('hall'), title: 'A FORM', body: 'A single form sits on a jade desk with a pen beside it. NAME. WHAT YOU WANT. Below that, already stamped in white before anything is written: GRANTED.',
      choices: [
        { v: 'blank', label: 'Hand it in blank', run: c => { look(c, 2); steps(c, -1); return 'Somewhere a long way off something pauses, confused. In the pause the rooms nearby show on the map, and the Usher is a step further off.'; } },
        { v: 'tear', label: 'Tear it up', run: async (c, f) => (c.rand() < 0.5 ? `The pieces fall with the rest of the paper snow. One of them is heavier: ${cash(c, f, 80)}, folded small.` : ambush(c, f)) }] },
    { id: 'sk-room', when: onSky('hall'), title: 'A ROOM WITH SOMEONE IN IT', body: 'Through one doorway, a granted prayer: a small kitchen, warm, a family at the table laughing at the same joke forever. The joke never quite reaches the end. The youngest keeps looking at the door as if expecting someone.',
      choices: [
        { v: 'knock', label: 'Knock on the doorframe', run: c => { th(c, 18); steps(c, 2); return 'The youngest looks right at Solar, delighted, and starts to get up. The joke reaches the end. Everyone at the table goes still. Everyone’s Theurgy gauge rises, and the Usher comes 2 steps sooner.'; } },
        { v: 'pass', label: 'Walk past quietly', run: c => { heal(c, 0.06, 0.06); return 'Nobody says anything until the next corner. It helps to be six: 6% HP and SP back.'; } }] },
    { id: 'sk-ledger', when: onSky('hall'), title: 'THE LEDGER', body: 'A ledger the size of a door lies open on a lectern, every line a prayer and a date and a white stamp. Near the bottom of the page, the ink still wet: a line in handwriting every one of the six recognises as their own.',
      choices: [
        { v: 'cross', label: 'Cross it out', run: c => { ward(c); edge(c); return 'Six hands on one pen. It takes all of them. The next fight starts with Attack and Defense up.'; } },
        { v: 'turn', label: 'Turn the page', run: (c, f) => `The next page is blank, waiting. Pressed flat between the pages like a flower: a ${item(c, f, 1)}.` }] },
  ];
  if (skyOn) { SKY_EVENTS.forEach(e => { e.eqxSky = true; }); TT.EVENTS.push(...SKY_EVENTS); }
  const SAID = ['Neither', 'Don’t', 'Don’t ask', 'Exit, stage left', 'Leave. Fast.', 'The warm one', 'The cold one'];
  TT.EVENTS.forEach(e => (Array.isArray(e.choices) ? e.choices : []).forEach(x => {
    const l = x.label;
    if (typeof l !== 'string' || x.eqxLabel) return;
    x.eqxLabel = true;
    const q = l.match(/^“(.*)”$/);
    if (q) { x.label = q[1]; return; }
    if (/^\(/.test(l) || SAID.includes(l)) return;
    const [act, ...rest] = l.split(' · ');
    x.label = `(${act})${rest.length ? ` · ${rest.join(' · ')}` : ''}`;
  }));
})();
