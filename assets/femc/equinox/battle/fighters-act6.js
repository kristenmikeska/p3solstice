/* Persona 3: Equinox · Act VI's fighters (Dec 16 2026; EQUINOX-TECH.md "Act VI fighters").
   Loaded only inside Equinox, right after fighters.js (femc-battle.html writes it in when its parent page is Equinox;
   femc-equinox-game.html loads it after fighters.js), and a no-op unless FEMC_GAME_CONFIG.id is 'equinox'. Like fighters.js it
   adds, in place, to what data.js returned:
   - D.personas: four new Personas and their evolved forms, Yunjin's second Persona and Solar's top form (none of them `form:
     true`, so the Personas tab's Forms list never shows them).
   - D.skills: three signature skills each, Solar's top-form signature, Yunjin's.
   - D.party: four searchers (config.js party rows join them on their story night with `joined-<id>`; until then available()
     never lists them, as with Hanni). Weapons: four new types on existing lines' numbers (baton = gloves, darts = bow,
     fans = knife, parasol = rapier; icons.js draws them).
   - D.ptrees: a full orbit each, the searchers' shape. Crowns: engine.js headCount / onTheRecord / heldPose / longExposure.
   - D.ailments: `stilled` (skips a turn, stacks toward a knockout: engine.js inflict `stack`) and `veiled` (the fighter swings
     wide: engine.js `wild`). Only the Sky's last fight inflicts them.
   - D.personaSwap(mid, save): read first by engine.js personaId. It returns another Persona only on an Act VI save, read live
     from the life sim (this page's FemcGame, or the battle frame's parent's): Solar's and Yunjin's awakened Personas once the
     story's `eqx-s6-awakened` flag is set, each new girl's evolved Persona at her link rank 13. Nothing is written to the
     battle save (no save.evo), so New Game+ and every other save keep their Personas.
   - window.EQX_ART_ALIAS: { solar: 'solar-awakened', yunjin: 'yunjin-awakened' } on the same Act VI saves (else {}), plus
     haechan: 'haechan-awakened' once eqx-s6-moon is set (his moon look, art HM, Dec 18): the file
     names battle.js posedFrames, battle-art.js, gothic.js, walk.js and party.js use for those two fighters' art.
   - D.fighterArt rows (pose sheets in equinox/art/poses/, both sheets, finish cards).
   - window.FemcEqxAct6: the live gates (on, awake, rank, flags) for six.js, well.js and tests.
   Not built here (see EQUINOX-TECH.md): Solar's Echo standing in for her Persona 3/7-3/13; a new kit for Haechan's moon look
   (his look and Dalnim, Umbra are art only: same skills, same Persona). */
(function () {
  const W = window;
  let cfg = W.FEMC_GAME_CONFIG;
  try { if (!cfg && W.parent !== W) cfg = W.parent.FEMC_GAME_CONFIG; } catch (e) {}
  const D = W.FEMC_BATTLE_DATA;
  if (!D || !cfg || cfg.id !== 'equinox' || D.party.some(m => m.id === 'chaewon')) return;
  const PA = 'assets/femc/equinox/art/personas/', TH = 'assets/femc/battle/art/theurgy/';
  const GIRLS = ['chaewon', 'sakura', 'kazuha', 'eunchae'];

  /* ── The live gates ── */
  const game = () => { try { return W.FemcGame || (W.parent !== W ? W.parent.FemcGame : null); } catch (e) { return null; } };
  const flags = () => { const g = game(); return (g && g.S && g.S.flags) || {}; };
  const on = () => !!flags()['eqx-s6-begun'];
  const awake = () => on() && !!flags()['eqx-s6-awakened'];
  const rank = id => { const g = game(), l = g && g.S && g.S.links && g.S.links[id]; return l && !l.reversed ? (l.rank || 0) : 0; };
  const evolved = id => on() && rank(id) >= 13;
  W.FemcEqxAct6 = { on, awake, rank, evolved, flags, girls: GIRLS.slice() };
  // Dec 18 2026 (Act VI art HM1-30): Haechan wears his moon look (haechan-awakened) from the story's eqx-s6-moon flag (3/20).
  const moon = () => on() && !!flags()['eqx-s6-moon'];
  W.FemcEqxAct6.moon = moon;
  try { Object.defineProperty(W, 'EQX_ART_ALIAS', { configurable: true, get: () => Object.assign(awake() ? { solar: 'solar-awakened', yunjin: 'yunjin-awakened' } : {}, moon() ? { haechan: 'haechan-awakened' } : {}) }); } catch (e) {}
  D.personaSwap = mid => {
    if (mid === 'solar') return awake() ? 'haenim-ascendant' : null;
    if (mid === 'yunjin') return awake() ? 'p-yunjin-returned' : null;
    if (GIRLS.includes(mid)) return evolved(mid) ? `p-${mid}-evolved` : null;
    return null; // Haechan keeps Dalnim (his moon look swaps the art only: config.js's live 'dalnim.webp' getter, Dalnim, Umbra)
  };

  /* ── Ailments (only the Sky's last fight inflicts them) ── */
  Object.assign(D.ailments, {
    stilled: { name: 'Stilled', color: '#f4f1ea', turns: [1, 1], noAct: true, stack: 3, desc: 'Stilled: content to stay. Loses its turn. Stilled again while it lasts, it goes deeper; three deep and it doesn’t get up.' },
    veiled: { name: 'Veiled', color: '#fffbe8', turns: [1, 1], wild: true, desc: 'Veiled: can’t look. Seeing what it wants most, it swings wide and often misses.' }
  });
  if (D.skills.spirit_bells && !D.skills.spirit_bells.cures.includes('stilled')) D.skills.spirit_bells.cures.push('stilled', 'veiled');

  /* ── Personas ── */
  Object.assign(D.personas, {
    'p-chaewon': { name: 'Samseung Halmang', ko: '삼승할망', arcana: 'Priestess', art: PA + 'samseung-concept.webp', aff: { wind: 'resist', fire: 'weak' }, user: 'chaewon', evolves: 'p-chaewon-evolved',
      blurb: 'The grandmother goddess of birth from Jeju, who decides when each child comes into the world. A cradle of wind, a ribbon for every birth, and the final word on who goes first.' },
    'p-chaewon-evolved': { name: 'Samseung Halmang, Midwife of Heaven', arcana: 'Priestess', art: PA + 'samseung-evolved.webp', aff: { wind: 'null', fire: 'weak' }, user: 'chaewon', bonus: { ma: 3, ag: 3, sp: 15 },
      learn: [[60, 'samsin_gale']], blurb: 'The goddess with every ribbon in her hands at once. Nothing on the field moves before she says it can.' },
    'p-sakura': { name: 'Ame-no-Uzume', arcana: 'World', art: PA + 'uzume-concept.webp', aff: { elec: 'resist', wind: 'weak' }, user: 'sakura', evolves: 'p-sakura-evolved',
      blurb: 'The goddess who danced outside the cave until the sun came out to see what everyone was laughing at. Bells, a sleeve of lightning, and a stage under her feet.' },
    'p-sakura-evolved': { name: 'Ame-no-Uzume, Iwato Open', arcana: 'World', art: PA + 'uzume-evolved.webp', aff: { elec: 'null', wind: 'weak' }, user: 'sakura', bonus: { ma: 3, lu: 3, sp: 15 },
      learn: [[60, 'iwato_spark']], blurb: 'The cave stands open. Everything she points at is in the light now, weak spots and all.' },
    'p-kazuha': { name: 'Benzaiten', arcana: 'Faith', art: PA + 'benzaiten-concept.webp', aff: { ice: 'resist', elec: 'weak' }, user: 'kazuha', evolves: 'p-kazuha-evolved',
      blurb: 'The goddess of everything that flows: water, music, words. A biwa, a river that bends around whatever is thrown into it, and a calm nothing ruffles.' },
    'p-kazuha-evolved': { name: 'Benzaiten, Still River', arcana: 'Faith', art: PA + 'benzaiten-evolved.webp', aff: { ice: 'null', elec: 'weak' }, user: 'kazuha', bonus: { ag: 3, en: 3, hp: 20 },
      learn: [[60, 'river_mirror']], blurb: 'The river doesn’t argue with the stone. It goes round, and comes back, and the stone is gone.' },
    'p-eunchae': { name: 'Gameunjang-agi', ko: '가믄장아기', arcana: 'Fortune', art: PA + 'gameunjang-concept.webp', aff: { light: 'resist', dark: 'weak' }, user: 'eunchae', evolves: 'p-eunchae-evolved',
      blurb: 'The youngest daughter from Jeju who said she lived by her own luck, was thrown out for it, and found gold in the ground where she dug. A parasol, a yam field, and nobody’s permission.' },
    'p-eunchae-evolved': { name: 'Gameunjang-agi, Her Own Luck', arcana: 'Fortune', art: PA + 'gameunjang-evolved.webp', aff: { light: 'null', dark: 'weak' }, user: 'eunchae', bonus: { lu: 4, ma: 2, sp: 15 },
      learn: [[60, 'lucky_strike']], blurb: 'She dug where everyone said there was nothing. There was gold. There still is.' },
    // Yunjin's second Persona and Solar's top form: swapped in by D.personaSwap on Act VI saves only (never `form: true`).
    'p-yunjin-returned': { name: 'Bari, Returned', arcana: 'Judgement', art: PA + 'bari-returned.webp', aff: { fire: 'null', dark: 'resist', ice: 'weak' }, user: 'yunjin', bonus: { ma: 3, en: 2, hp: 25, sp: 10 },
      learn: [[58, 'flower_road']], blurb: 'Bari, come back up the road with the dead’s white flowers in her hands. She knows the way now, both ways.' },
    'haenim-ascendant': { name: 'Haenim, Ascendant', base: 'haenim', arcana: 'Fool · Sun', art: PA + 'haenim-ascendant.webp', user: 'solar', color: '#fff6d8',
      aff: { light: 'null', dark: 'resist', ice: 'resist', wind: 'resist', elec: 'resist' }, lean: { st: 3, ma: 4, en: 3, ag: 3, lu: 3, hp: 25, sp: 20 },
      sig: 'ascendant_sun', theurgy: { mult: 1.45, down: 1, heal: 0.3 }, theme: 'Everything, on purpose',
      blurb: 'The light called home. Lady Sun, all the way up, and nobody else wearing her.' }
  });

  /* ── Skills ── */
  Object.assign(D.skills, {
    // Chaewon (turn control)
    baton_rap: { name: 'Baton Rap', el: 'strike', type: 'dmg', target: 'one', power: 70, cost: { hp: 9 }, crit: 8, ail: { id: 'bind', chance: 0.2, rope: true },
      desc: 'A conductor’s rap, right on the beat. Medium strike damage to one foe; may Bind it.' },
    birth_order: { name: 'Birth Order', el: 'support', type: 'buff', target: 'allies', stat: 'agi', cost: { sp: 12 },
      desc: 'Samseung Halmang decides who comes first. Raises everyone’s agility for 3 turns.' },
    samsin_gale: { name: 'Samsin Gale', el: 'wind', type: 'dmg', target: 'all', power: 58, cost: { sp: 16 },
      desc: 'A cradle-wind through every foe. Medium wind damage to all foes.' },
    // Sakura (analyst, debuffs)
    dart_flurry: { name: 'Dart Flurry', el: 'pierce', type: 'dmg', target: 'rand', power: 32, multi: [2, 4], cost: { hp: 11 },
      desc: 'Three darts, four, too fast to count. Light pierce damage to random foes, two to four times.' },
    stage_fright: { name: 'Stage Fright', el: 'support', type: 'debuff', target: 'all', stat: 'def', cost: { sp: 14 },
      desc: 'Uzume points, and everyone’s looking at them. Lowers every foe’s defense for 3 turns.' },
    iwato_spark: { name: 'Iwato Spark', el: 'elec', type: 'dmg', target: 'all', power: 58, cost: { sp: 16 }, ail: { id: 'shock', chance: 0.1 },
      desc: 'The bells crack like lightning. Medium electric damage to all foes; may Shock them.' },
    // Kazuha (evasion, counters)
    fan_cut: { name: 'Fan Cut', el: 'slash', type: 'dmg', target: 'one', power: 68, cost: { hp: 8 }, crit: 12,
      desc: 'Both fans open on the turn. Medium slash damage to one foe, often critical.' },
    still_water: { name: 'Still Water', el: 'support', type: 'buff', target: 'allies', stat: 'def', cost: { sp: 12 },
      desc: 'Benzaiten lays the river flat round everyone. Raises the party’s defense for 3 turns.' },
    river_mirror: { name: 'River Mirror', el: 'ice', type: 'dmg', target: 'all', power: 58, cost: { sp: 16 }, ail: { id: 'freeze', chance: 0.1 },
      desc: 'The river stands up and turns to glass. Medium ice damage to all foes; may Freeze them.' },
    // Eunchae (control)
    parasol_twirl: { name: 'Parasol Twirl', el: 'pierce', type: 'dmg', target: 'one', power: 66, cost: { hp: 8 }, crit: 8, ail: { id: 'disorient', chance: 0.25 },
      desc: 'Open, spin, point. Medium pierce damage to one foe; may Disorient it.' },
    yam_field: { name: 'Gold in the Yam Field', el: 'light', type: 'dmg', target: 'all', power: 56, cost: { sp: 16 },
      desc: 'She digs where nobody looked. Medium light damage to all foes.' },
    lucky_strike: { name: 'My Own Luck', el: 'light', type: 'dmg', target: 'one', power: 115, cost: { sp: 14 }, crit: 15,
      desc: 'Not given, not asked for. Heavy light damage to one foe, often critical.' },
    // Yunjin's second Persona, Solar's top form
    flower_road: { name: 'Flower Road', el: 'fire', type: 'dmg', target: 'all', power: 70, cost: { sp: 20 }, desc: 'Bari walks the white flowers back up the road, burning. Heavy fire damage to all foes.' },
    ascendant_sun: { name: 'Ascendant', el: 'light', type: 'dmg', target: 'all', power: 82, cost: { sp: 24 }, desc: 'The sun all the way up, and you can look at it. Heavy light damage to all foes.' }
  });

  /* ── Weapons: four new types on existing lines' numbers ── */
  const line = (type, from, names, extra) => names.forEach((name, t) => {
    const k = D.gear[from + t] || {};
    D.gear[type + t] = Object.assign({ name, slot: 'weapon', wtype: type, atk: k.atk, tier: t, price: k.price }, extra(t) || {});
  });
  line('baton', 'gloves', ['Practice Baton', 'Steel Baton', 'Marching Baton', 'Ribbon Baton', 'Conductor’s Baton', 'Midwife’s Rod', 'Birth-Bell Baton', 'Samseung’s Baton'], t => (t === 3 ? { acc: 5 } : t === 6 ? { ail: { id: 'bind', chance: 0.1 } } : null));
  line('darts', 'bow', ['Bar Darts', 'Steel Darts', 'Tour Darts', 'Kagura Darts', 'Sun-Lure Darts', 'Lightning Darts', 'Iwato Darts', 'Uzume’s Darts'], t => (t === 2 ? { acc: 6 } : t === 5 ? { ail: { id: 'shock', chance: 0.1 } } : null));
  line('fans', 'knife', ['Paper Fans', 'Steel Fans', 'Dancer’s Fans', 'River Fans', 'Biwa Fans', 'Mirror Fans', 'Still-Water Fans', 'Benzaiten’s Fans'], t => (t === 3 ? { acc: 4 } : t === 6 ? { ail: { id: 'freeze', chance: 0.1 } } : null));
  line('parasol', 'rapier', ['Paper Parasol', 'Steel Parasol', 'Lace Parasol', 'Yam-Field Parasol', 'Gold Parasol', 'Lucky Parasol', 'Jeju Parasol', 'Gameunjang’s Parasol'], t => (t === 2 ? { acc: 5 } : t === 5 ? { ail: { id: 'disorient', chance: 0.1 } } : null));

  /* ── The fighters (base ≈ the searchers'; they join at Solar's level − 1, battle.js catchUpRecruits) ── */
  const lines = (o) => Object.assign({ faces: { idle: 'serious', win: 'happy', hurt: 'surprised', ko: 'sad' } }, o);
  D.party.push(
    lines({ id: 'chaewon', name: 'Chaewon', persona: 'p-chaewon', weapon: 'strike', wtype: 'baton', color: '#f6c86b', searcher: true,
      base: { hp: 92, sp: 60, st: 9, ma: 10, en: 8, ag: 12, lu: 9 }, growth: { hp: 7, sp: 4.5, st: 0.8, ma: 0.9, en: 0.7, ag: 1.1, lu: 0.8 },
      skills: ['garula', 'baton_rap', 'birth_order', 'sukunda'], learn: [[60, 'samsin_gale'], [64, 'magarula'], [68, 'garudyne'], [72, 'magarudyne']],
      sig: ['baton_rap', 'birth_order', 'samsin_gale', 'garula'], th: { buff: 1.4, weak: 1.2 },
      theurgy: { name: 'Head Count', type: 'dmg', el: 'wind', look: 'wind', target: 'all', power: 148, down: 0.4, buffs: ['agi'], slow: true, img: TH + 'chaewon.webp', focus: [46, 40],
        desc: 'Samseung Halmang counts everyone in, and decides the order. Heavy Wind damage to all foes, the party’s agility goes up, and every foe loses its place in line for a turn.' },
      role: 'Wind · Strike · Turn order',
      lines: { turn: 'Okay. On my count.', onemore: 'Again. Same tempo.', shift: 'Sol, take it.', finish: 'Everyone accounted for.', theurgy: 'Head count. Nobody’s missing.',
        allyDown: ['{name}! Up. I need the whole count.', '{name}, don’t you dare.'], allyLow: ['{name}, fall back a step.', 'I’ve got the front, {name}.'],
        solarHurt: ['Sol! Who did that?', 'Hey. That’s my captain.'], weak: ['There. Hit that.', 'Found the soft spot.'], downed: ['…Fine. That happened.', 'I’m up. I’m up.'],
        boss: ['Big one. Formation.', 'Everybody, positions.'], win: ['Everyone accounted for.', 'Count off. Good.', 'Clean.'],
        thReady: ['She’s ready. Say go.', 'Samseung’s counting. Your call, Sol.'] },
      banter: { win: [{ r: 6, l: ['Captain’s count: six.', 'Six.'] }] } }),
    lines({ id: 'sakura', name: 'Sakura', persona: 'p-sakura', weapon: 'pierce', wtype: 'darts', color: '#ffb7d0', searcher: true,
      base: { hp: 86, sp: 64, st: 8, ma: 11, en: 7, ag: 10, lu: 11 }, growth: { hp: 6.5, sp: 5, st: 0.7, ma: 1, en: 0.6, ag: 0.9, lu: 1 },
      skills: ['zionga', 'dart_flurry', 'stage_fright', 'rakunda'], learn: [[60, 'iwato_spark'], [64, 'mazionga'], [68, 'ziodyne'], [72, 'maziodyne']],
      sig: ['dart_flurry', 'stage_fright', 'iwato_spark', 'zionga'], th: { weak: 1.4, ail: 1.2 },
      theurgy: { name: 'Iwato Kagura', type: 'dmg', el: 'elec', look: 'elec', target: 'all', power: 148, down: 0.4, ail: { id: 'shock', chance: 0.3 }, debuffs: ['def'], img: TH + 'sakura.webp', focus: [44, 42],
        desc: 'Uzume dances outside the cave until everything comes out to look. Heavy Electric damage to all foes (may Shock), and every foe’s defense goes down.' },
      role: 'Elec · Pierce · Debuffs',
      lines: { turn: 'Mm. My turn.', onemore: 'Ah, again!', shift: 'Sol-chan, go.', finish: 'And scene.', theurgy: 'Everyone, look this way.',
        allyDown: ['{name}! No, no, get up.', '{name}, please.'], allyLow: ['{name}, step back, I’ve got it.', 'Careful, {name}.'],
        solarHurt: ['Sol-chan! Hey!', 'Don’t touch her.'], weak: ['There it is.', 'Mm, that one.'], downed: ['Ow… okay.', 'Not cute. Getting up.'],
        boss: ['That’s a big audience.', 'Okay. Big stage.'], win: ['And scene.', 'Good work, everyone.', 'Mm, we were good.'],
        thReady: ['Uzume wants to dance.', 'Say when, Sol-chan.'] },
      banter: { win: [{ r: 6, l: ['On purpose, right?', 'On purpose.'] }] } }),
    lines({ id: 'kazuha', name: 'Kazuha', persona: 'p-kazuha', weapon: 'slash', wtype: 'fans', color: '#d8ecff', searcher: true,
      base: { hp: 90, sp: 58, st: 10, ma: 9, en: 8, ag: 12, lu: 9 }, growth: { hp: 7, sp: 4.3, st: 0.9, ma: 0.8, en: 0.7, ag: 1.1, lu: 0.8 },
      skills: ['bufula', 'fan_cut', 'still_water', 'tarunda'], learn: [[60, 'river_mirror'], [64, 'mabufula'], [68, 'bufudyne'], [72, 'mabufudyne']],
      sig: ['fan_cut', 'still_water', 'river_mirror', 'bufula'], th: { crit: 1.3, hurt: 1.3 },
      theurgy: { name: 'Ryūsui', type: 'dmg', el: 'ice', look: 'ice', target: 'all', power: 148, down: 0.4, ail: { id: 'freeze', chance: 0.25 }, buffs: ['def'], img: TH + 'kazuha.webp', focus: [44, 38],
        desc: 'Benzaiten lets the river through. Heavy Ice damage to all foes (may Freeze), and the party’s defense goes up.' },
      role: 'Ice · Slash · Evasion and counters',
      lines: { turn: 'Mine.', onemore: 'Once more.', shift: 'Sol. Go.', finish: 'Hold the pose.', theurgy: 'Let it flow.',
        allyDown: ['{name}. Get up.', '{name}! No.'], allyLow: ['{name}, behind me.', 'Breathe, {name}.'],
        solarHurt: ['Sol. Are you okay?', 'That was a mistake. Theirs.'], weak: ['There.', 'Open.'], downed: ['Hm. Fine.', '…Again.'],
        boss: ['Big. Fine.', 'Stay light on your feet.'], win: ['Hold the pose.', 'Good.', 'Nobody stumbled.'],
        thReady: ['Benzaiten’s ready.', 'Whenever you want, Sol.'] },
      banter: { win: [{ r: 6, l: ['Not bad. For a captain.', 'You love me.'] }] } }),
    lines({ id: 'eunchae', name: 'Eunchae', persona: 'p-eunchae', weapon: 'pierce', wtype: 'parasol', color: '#ffe3f1', searcher: true,
      base: { hp: 88, sp: 62, st: 9, ma: 10, en: 7, ag: 10, lu: 13 }, growth: { hp: 6.8, sp: 4.7, st: 0.8, ma: 0.9, en: 0.6, ag: 0.9, lu: 1.2 },
      skills: ['daybreak', 'parasol_twirl', 'yam_field', 'sukunda'], learn: [[60, 'lucky_strike'], [64, 'morning_glory'], [68, 'matarunda'], [72, 'high_noon']],
      sig: ['parasol_twirl', 'yam_field', 'lucky_strike', 'daybreak'], th: { ail: 1.4, crit: 1.2 },
      theurgy: { name: 'My Own Luck', type: 'dmg', el: 'light', look: 'light', target: 'all', power: 148, down: 0.4, ail: { id: 'disorient', chance: 0.35 }, img: TH + 'eunchae.webp', focus: [46, 40],
        desc: 'Gameunjang-agi digs where nobody looked, and finds gold. Heavy Light damage to all foes (may Disorient).' },
      role: 'Light · Pierce · Control',
      lines: { turn: 'Me! Okay, me.', onemore: 'Again! Lucky!', shift: 'Unnie, you go!', finish: 'Told you. Lucky.', theurgy: 'My own luck!',
        allyDown: ['{name}! Unnie, get up!', 'No no no, {name}!'], allyLow: ['{name}, back! Back!', 'Hold on, {name}!'],
        solarHurt: ['Sol-unnie! Hey!', 'Who did that?!'], weak: ['Ooh, there!', 'Got it!'], downed: ['Owww.', 'I’m fine! Mostly!'],
        boss: ['That’s so big.', 'Okay. Okay okay okay.'], win: ['Told you. Lucky.', 'We did it!', 'Maknae carried. Kidding.'],
        thReady: ['She’s ready! I can tell!', 'Unnie, say go!'] },
      banter: { win: [{ r: 6, l: ['Was that cool? That was cool.', 'That was cool.'] }] } })
  );
  GIRLS.forEach((id, i) => { D.startGear[id] = { weapon: ['baton0', 'darts0', 'fans0', 'parasol0'][i], armor: 'armor0', acc: null }; });
  // Solar's top form: her Theurgy keeps her own picture through the form table (battle-art.js gives it the layers).
  const solarM = D.party.find(m => m.id === 'solar');
  if (solarM && solarM.theurgy) (solarM.theurgy.forms || (solarM.theurgy.forms = {}))['haenim-ascendant'] = { name: 'Rise and Shine · Ascendant' };

  /* ── Skill trees (the searchers' shape) ── */
  const pn = (id, name, desc, fx) => ({ id, name, desc, fx });
  const kin = n => `Each of these hits fills Solar’s Theurgy gauge a little (+${n}, double on a big hit).`;
  const tree = (k, el, El, core4, builds, ray, crown, max) => ({
    core: core4.map(([s, n, d, fx]) => pn(`${k}-c${s}`, n, d, fx)),
    builds: builds.map(b => ({ id: b.id, name: b.name, note: b.note, nodes: b.nodes.map(([n, d, fx], i) => pn(`${k}-${b.id}${i + 1}`, n, d, fx)) })),
    solar: ray.map(([n, d, fx], i) => pn(`${k}-r${i + 1}`, n, d, fx)),
    crown: pn(`${k}-crown`, crown[0], crown[1], { crown: crown[2] }), max });
  const elBuild = (El, el, names, learn2, learn3) => [
    [names[0], '+2 Ma.', { ma: 2 }], [names[1], `Her ${el} skills hit 10% harder.`, { boost: { [el]: 1.1 } }], [names[2], 'Her magic hits 8% harder.', { magicUp: 0.08 }],
    [names[3], `Learn ${D.skills[learn2].name}.`, { learn: learn2 }], [names[4], 'She hits a weakness 10% harder.', { weakUp: 0.1 }],
    [names[5], `Her ${el} skills ignore resistance.`, { pierceEl: [el] }], [names[6], `Her ${el} skills hit 10% harder still.`, { boost: { [el]: 1.1 } }],
    [names[7], 'Her magic hits 8% harder.', { magicUp: 0.08 }], [names[8], `Learn ${D.skills[learn3].name}.`, { learn: learn3 }], [names[9], `Her ${el} skills hit 15% harder.`, { boost: { [el]: 1.15 } }]];
  D.ptrees.chaewon = tree('cw', 'wind', 'Wind',
    [[1, 'Captain', '+2 Ag and +15 max HP.', { ag: 2, hp: 15 }], [2, 'Downbeat', 'Her wind skills hit 8% harder.', { boost: { wind: 1.08 } }], [3, 'First in Line', 'She acts a little sooner (+5% speed).', { haste: 0.05 }], [4, 'Sukukaja', 'Learn Sukukaja: one ally’s agility up.', { learn: 'sukukaja' }]],
    [{ id: 'gale', name: 'Gale', note: 'wind damage', nodes: elBuild('Wind', 'wind', ['Updraft', 'Cradle Wind', 'Tailwind', 'Garudyne', 'Eye of the Storm', 'Through the Gust', 'Squall', 'High Wind', 'Magarudyne', 'Every Birth'], 'garudyne', 'magarudyne') },
      { id: 'tempo', name: 'Tempo', note: 'turn order and buffs', nodes: [['Count-In', 'Her buffs last a turn longer.', { buffTurns: 1 }], ['Quick Draw', 'She leads the first round.', { quick: true }], ['Pacing', '+15 max SP and 2 SP back each turn.', { sp: 15, spRegen: 2 }],
        ['Matarukaja', 'Learn Matarukaja: the party’s attack up.', { learn: 'matarukaja' }], ['Set the Tempo', 'She starts every battle with the party’s agility up.', { partyOpen: ['agi'] }], ['Accelerando', 'She acts sooner still (+6% speed).', { haste: 0.06 }],
        ['Heat Riser', 'Learn Heat Riser: one ally’s attack, defense and agility up.', { learn: 'heat_riser' }], ['Fermata', 'Her debuffs last a turn longer.', { debuffTurns: 1 }], ['Marakukaja', 'Learn Marakukaja: the party’s defense up.', { learn: 'marakukaja' }], ['Downbeat Again', 'Her buffs last a turn longer, and +4 Ag.', { buffTurns: 1, ag: 4 }]] },
      { id: 'rod', name: 'Rod', note: 'the baton', nodes: [['Grip', '+2 St.', { st: 2 }], ['Rap', 'Critical rate +4%.', { crit: 4 }], ['Snap', 'Her Binds land 8% more often.', { bindUp: 0.08 }], ['Double Time', 'A 15% chance of a follow-up rap after her single-target hits.', { followUp: 0.15 }],
        ['Off the Beat', 'She hits ailing foes 15% harder.', { ailDmg: 0.15 }], ['Heavy Rod', 'Her physical hits are 8% stronger.', { physUp: 0.08 }], ['Accent', 'Her crits hit 10% harder.', { critAdd: 0.1 }], ['Rest', 'Critical rate +10% against a Down or ailing foe.', { critIf: 10 }],
        ['Sonic Blitz', 'Learn Sonic Blitz: heavy strike damage to one foe, twice.', { learn: 'sonic_blitz' }], ['Finale', 'Her physical hits are 10% stronger, and her Binds land 6% more often.', { physUp: 0.1, bindUp: 0.06 }]] }],
    [['In Formation', 'A 15% chance to step in front of a single-target hit meant for Solar.', { cover: 0.15 }], ['Captain to Captain', 'Buffs she puts on Solar last a turn longer.', { sunlit: 1 }], ['Count Her In', kin(3), { kindle: 3 }],
      ['Front Row', 'Her cover chance rises by 10%, and her hits fill Solar’s gauge a little more (+2).', { cover: 0.1, kindle: 2 }], ['Six Count', 'While she’s in the party, Solar’s Wind hits are 10% stronger, and Solar starts every battle with agility up.', { resonance: 0.1, resEl: 'wind', sunOpen: ['agi'] }]],
    ['Head Count', 'Once per battle, the foes’ second turn of the battle is skipped: she counted it out.', 'headCount'], { from: 'garula', to: 'garudyne', name: 'Garudyne' });
  D.ptrees.sakura = tree('sk', 'elec', 'Elec',
    [[1, 'Big Stage', '+2 Ma and +15 max SP.', { ma: 2, sp: 15 }], [2, 'Bell Spark', 'Her elec skills hit 8% harder.', { boost: { elec: 1.08 } }], [3, 'Spotting', 'Her debuffs last a turn longer.', { debuffTurns: 1 }], [4, 'Tarunda', 'Learn Tarunda: one foe’s attack down.', { learn: 'tarunda' }]],
    [{ id: 'bolt', name: 'Bolt', note: 'elec damage', nodes: elBuild('Elec', 'elec', ['Static', 'Lightning Sleeve', 'Kagura', 'Ziodyne', 'Center Mark', 'Through the Storm', 'Thunderclap', 'Encore', 'Maziodyne', 'Iwato'], 'ziodyne', 'maziodyne') },
      { id: 'read', name: 'Read', note: 'debuffs and weak spots', nodes: [['Cue Card', 'She hits a weakness 10% harder.', { weakUp: 0.1 }], ['Matarunda', 'Learn Matarunda: every foe’s attack down.', { learn: 'matarunda' }], ['Stage Notes', 'Her debuffs last a turn longer.', { debuffTurns: 1 }],
        ['Marakunda', 'Learn Marakunda: every foe’s defense down.', { learn: 'marakunda' }], ['Weak Spot', 'Critical rate +10% against a Down or ailing foe.', { critIf: 10 }], ['Shock Value', 'Her ailments land 8% more often.', { ailUp: 0.08 }],
        ['Debilitate', 'Learn Debilitate: one foe’s attack, defense and agility down.', { learn: 'debilitate' }], ['Spotlight', 'She hits ailing foes 15% harder.', { ailDmg: 0.15 }], ['Rehearsed', '+15 max SP and 2 SP back each turn.', { sp: 15, spRegen: 2 }], ['Curtain Call', 'She hits a weakness 15% harder, and her ailments land 6% more often.', { weakUp: 0.15, ailUp: 0.06 }]] },
      { id: 'darts', name: 'Darts', note: 'the darts', nodes: [['Aim', '+2 St.', { st: 2 }], ['Bullseye', 'Critical rate +4%.', { crit: 4 }], ['Steady Hand', 'Accuracy +6.', { acc: 6 }], ['Second Dart', 'A 15% chance of a follow-up dart after her single-target hits.', { followUp: 0.15 }],
        ['Treble', 'Her physical hits are 8% stronger.', { physUp: 0.08 }], ['Double Bull', 'Her crits hit 10% harder.', { critAdd: 0.1 }], ['Wide Board', 'A little evasion (+6).', { evade: 6 }], ['Pin It', 'Critical rate +10% against a Down or ailing foe.', { critIf: 10 }],
        ['Dart Rain', 'Her physical hits are 10% stronger.', { physUp: 0.1 }], ['Ton-Eighty', 'Her crits hit 15% harder.', { critAdd: 0.15 }]] }],
    [['Same Stage', 'When Solar hits a weakness, a 15% chance Sakura throws a free dart at the same Shadow.', { assist: 0.15, assistOn: 'weak' }], ['Sol-chan', 'Buffs she puts on Solar last a turn longer.', { sunlit: 1 }], ['Cheering Section', kin(3), { kindle: 3 }],
      ['Duet', 'Her free-dart chance rises by 15%.', { assist: 0.15 }], ['On Purpose', 'While she’s in the party, Solar’s Elec hits are 10% stronger, and her hits fill Solar’s gauge a little more (+2).', { resonance: 0.1, resEl: 'elec', kindle: 2 }]],
    ['On the Record', 'Once per battle, the first time the party earns a 1 MORE, the next action earns another, hit or miss.', 'onTheRecord'], { from: 'zionga', to: 'ziodyne', name: 'Ziodyne' });
  D.ptrees.kazuha = tree('kz', 'ice', 'Ice',
    [[1, 'Ballet Feet', '+2 Ag and +15 max HP.', { ag: 2, hp: 15 }], [2, 'Cold Water', 'Her ice skills hit 8% harder.', { boost: { ice: 1.08 } }], [3, 'Light Step', 'More evasion (+6).', { evade: 6 }], [4, 'Rakukaja', 'Learn Rakukaja: one ally’s defense up.', { learn: 'rakukaja' }]],
    [{ id: 'river', name: 'River', note: 'ice damage', nodes: elBuild('Ice', 'ice', ['Snowmelt', 'Running Water', 'Biwa', 'Bufudyne', 'Clear Water', 'Through the Ice', 'Floodplain', 'Undertow', 'Mabufudyne', 'Still River'], 'bufudyne', 'mabufudyne') },
      { id: 'pose', name: 'Pose', note: 'evasion and counters', nodes: [['Turnout', 'A 10% chance to hit back when she’s hit.', { counter: 0.1 }], ['Relevé', 'More evasion (+8).', { evade: 8 }], ['Plié', 'Guarding restores 6% of her HP.', { guardHeal: 0.06 }],
        ['Balance', 'She survives one hit that would knock her out with 1 HP (once a battle).', { endure: true }], ['Arabesque', 'A 15% chance to hit back when she’s hit.', { counter: 0.15 }], ['Elec Ward', 'She resists Elec.', { aff: { elec: 'resist' } }],
        ['Pointe', 'More evasion (+8).', { evade: 8 }], ['Grand Jeté', 'She deals 25% more damage below a third of her HP.', { lowHpUp: 0.25 }], ['Port de Bras', '+3 En and +25 max HP.', { en: 3, hp: 25 }], ['Révérence', 'A 15% chance to hit back when she’s hit, and she restores 3% HP each turn.', { counter: 0.15, hpRegen: 0.03 }]] },
      { id: 'fans', name: 'Fans', note: 'the fans', nodes: [['Wrist', '+2 St.', { st: 2 }], ['Edge', 'Critical rate +4%.', { crit: 4 }], ['Fold', 'Accuracy +6.', { acc: 6 }], ['Second Fan', 'A 15% chance of a follow-up cut after her single-target hits.', { followUp: 0.15 }],
        ['Paper Cut', 'Her physical hits are 8% stronger.', { physUp: 0.08 }], ['Flourish', 'Her crits hit 10% harder.', { critAdd: 0.1 }], ['Spin', 'Critical rate +10% against a Down or ailing foe.', { critIf: 10 }], ['Open Fans', 'Her physical hits are 8% stronger.', { physUp: 0.08 }],
        ['Vorpal Blade', 'Learn Vorpal Blade: heavy slash damage to all foes.', { learn: 'vorpal_blade' }], ['Mirror Fans', 'Her physical hits are 10% stronger, and her crits hit 10% harder.', { physUp: 0.1, critAdd: 0.1 }]] }],
    [['Partner', 'A 15% chance to step in front of a single-target hit meant for Solar.', { cover: 0.15 }], ['Lift', 'Buffs she puts on Solar last a turn longer.', { sunlit: 1 }], ['Counterpoint', kin(3), { kindle: 3 }],
      ['Pas de Deux', 'Her cover chance rises by 10%, and her hits fill Solar’s gauge a little more (+2).', { cover: 0.1, kindle: 2 }], ['In Step', 'While she’s in the party, Solar’s Ice hits are 10% stronger, and Solar starts every battle with defense up.', { resonance: 0.1, resEl: 'ice', sunOpen: ['def'] }]],
    ['Held Pose', 'Once per battle, the first foe to hurt her takes a counter at once.', 'heldPose'], { from: 'bufula', to: 'bufudyne', name: 'Bufudyne' });
  D.ptrees.eunchae = tree('ec', 'light', 'Light',
    [[1, 'Maknae', '+2 Lu and +15 max SP.', { lu: 2, sp: 15 }], [2, 'Sunny', 'Her light skills hit 8% harder.', { boost: { light: 1.08 } }], [3, 'Beginner’s Luck', 'Her ailments land 6% more often.', { ailUp: 0.06 }], [4, 'Rakunda', 'Learn Rakunda: one foe’s defense down.', { learn: 'rakunda' }]],
    [{ id: 'gold', name: 'Gold', note: 'light damage', nodes: elBuild('Light', 'light', ['Glint', 'Sunlit', 'Dazzle', 'Morning Glory', 'Gold Vein', 'Through the Glare', 'Noonday', 'Bright Side', 'High Noon', 'Her Own Gold'], 'morning_glory', 'high_noon') },
      { id: 'luck', name: 'Luck', note: 'ailments and control', nodes: [['Lucky Day', 'Her ailments land 8% more often.', { ailUp: 0.08 }], ['Gotcha', 'She hits ailing foes 15% harder.', { ailDmg: 0.15 }], ['Long Odds', 'Her ailments last a turn longer.', { ailTurns: 1 }],
        ['Red Crane', 'Learn Red Crane: Binds one foe, nearly always.', { learn: 'red_crane' }], ['Charmed', 'Critical rate +10% against a Down or ailing foe.', { critIf: 10 }], ['Jackpot', 'Her ailments land 6% more often.', { ailUp: 0.06 }],
        ['Debilitate', 'Learn Debilitate: one foe’s attack, defense and agility down.', { learn: 'debilitate' }], ['Four-Leaf', 'She hits ailing foes 15% harder.', { ailDmg: 0.15 }], ['Rabbit’s Foot', 'Her ailments land 10% more often.', { ailUp: 0.1 }], ['Own Luck', 'She hits ailing foes 20% harder, and her ailments land 6% more often.', { ailDmg: 0.2, ailUp: 0.06 }]] },
      { id: 'parasol', name: 'Parasol', note: 'the parasol', nodes: [['Handle', '+2 St.', { st: 2 }], ['Tip', 'Critical rate +4%.', { crit: 4 }], ['Twirl', 'Accuracy +6.', { acc: 6 }], ['Open Up', 'A 15% chance of a follow-up jab after her single-target hits.', { followUp: 0.15 }],
        ['Shade', 'A little evasion (+6).', { evade: 6 }], ['Point', 'Her physical hits are 8% stronger.', { physUp: 0.08 }], ['Spoke', 'Her crits hit 10% harder.', { critAdd: 0.1 }], ['Rain or Shine', 'Critical rate +10% against a Down or ailing foe.', { critIf: 10 }],
        ['Lace', 'Her physical hits are 10% stronger.', { physUp: 0.1 }], ['Sunburst', 'Her crits hit 15% harder.', { critAdd: 0.15 }]] }],
    [['Unnie’s Shadow', 'When Solar hits a weakness, a 15% chance Eunchae jabs the same Shadow for free.', { assist: 0.15, assistOn: 'weak' }], ['Maknae Energy', 'Buffs she puts on Solar last a turn longer.', { sunlit: 1 }], ['Cheerleader', kin(3), { kindle: 3 }],
      ['Tag Along', 'Her free-jab chance rises by 15%.', { assist: 0.15 }], ['Lucky Charm', 'While she’s in the party, Solar’s Light hits are 10% stronger, and her hits fill Solar’s gauge a little more (+2).', { resonance: 0.1, resEl: 'light', kindle: 2 }]],
    ['Long Exposure', 'At the start of every battle, the fastest foe is Bound for its first turn (unless it can’t be Bound).', 'longExposure'], { from: 'daybreak', to: 'morning_glory', name: 'Morning Glory' });

  /* ── battle.js's fighter tables (fighters.js made D.fighterArt; these rows add to it) ── */
  const FA = D.fighterArt;
  if (FA) {
    // scale = on-screen figure height against Solar's (gothic.js HT has the same targets); hand points by eye on the cut frames.
    const BODIES = { chaewon: [1.0, [0.2, 0.18], [0.24, 0.3]], sakura: [0.98, [0.2, 0.18], [0.24, 0.3]], kazuha: [1.03, [0.2, 0.18], [0.24, 0.3]], eunchae: [0.97, [0.2, 0.18], [0.24, 0.3]] };
    Object.entries(BODIES).forEach(([id, [s, h, h2]]) => {
      FA.dir[id] = 'assets/femc/equinox/art/poses/'; FA.poses[id] = s; FA.hand[id] = h; FA.hand2[id] = h2;
      if (!FA.poses2.includes(id)) FA.poses2.push(id);
      if (!FA.own.includes(id)) FA.own.push(id);
    });
  }
})();
