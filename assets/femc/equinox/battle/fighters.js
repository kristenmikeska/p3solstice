/* Persona 3: Equinox · the new fighters (EQUINOX-TECH.md "New fighters: Hanni and Yunjin", Nov 19 2026; Kat picked "use your design").
   Loaded only inside Equinox, right after well.js (femc-battle.html writes it in when its parent page is Equinox;
   femc-equinox-game.html loads it after well.js), and a no-op unless FEMC_GAME_CONFIG.id is 'equinox', so Solstice and practice
   never change. It adds, in place, to the arrays and maps data.js returned (every reader of D.party / D.personas / D.ptrees …
   sees them):
   - D.personas: Âu Cơ (Hanni, Councillor), Bari (Yunjin, Judgement) and Jiknyeo (Hyein, Lovers), art cut from the front figure of Kat's concept sheets
     (equinox/art/personas/au-co.webp, bari.webp).
   - D.skills: each one's signature skills (twin_gale, feather_veil, mountain_mother; bell_lash, lantern_road, spirit_bells).
   - D.party: both as searchers (like Haechan's group: they fight only in the life sim, once awake; story.js `{ join }` lines and
     config.js `party` flags joined-<id> bring them in on 11/22 and 11/6).
   - Weapons: Hanni uses the knife line (her curved short swords). Yunjin's chain whip is a new weapon type, `chain`
     (gear chain0..chain7, the knife line's attack and prices; icons.js draws a chain icon).
   - D.ptrees: a full orbit each (core 4, three builds of 10, a Solar ray of 5, a crown, the MAX evolution), the same shape and
     costs as the searchers'. Their crowns are engine.js letThemTalk / bringHome.
   - D.fighterArt: what battle.js reads into its fighter tables (pose sheet scale, sheet 2, finish cards).
   Art in: both pose sheets and second sheets (battle/art/poses/<id>-pose-0..5, -pose2-0..5), Theurgy cut-ins and strike sheets,
   finish cards, eye strips (two beats each) and entrance cards. Not yet (each falls back as for any fighter without it): both
   Evoker close-ups, chibi brawl sheets, bond art. Hyein (Jiknyeo, Lovers, Ice; shuttle blades, a new weapon type `shuttle` on the bow
   line's numbers; crown sewShut) is built too: pose sheets, Theurgy cut-in, strike sheet, eye strips, entrance and finish cards in.
   Dec 28 2026: a third signature for everyone (20 skills for the four searchers and the eight S.E.E.S. members, learned from
   extra core nodes of their orbits; the block after the skill trees below). */
(function () {
  const W = window;
  let cfg = W.FEMC_GAME_CONFIG;
  try { if (!cfg && W.parent !== W) cfg = W.parent.FEMC_GAME_CONFIG; } catch (e) {}
  const D = W.FEMC_BATTLE_DATA;
  if (!D || !cfg || cfg.id !== 'equinox' || D.party.some(m => m.id === 'hanni')) return;
  const PA = 'assets/femc/equinox/art/personas/', TH = 'assets/femc/battle/art/theurgy/';
  const sheet3 = slug => ({ frames: [0, 1, 2].map(i => `${TH}${slug}-${i}.webp`) });

  /* ── Personas ── */
  Object.assign(D.personas, {
    'p-hanni': { name: 'Âu Cơ', arcana: 'Councillor', art: PA + 'au-co.webp', aff: { wind: 'resist', elec: 'weak' }, user: 'hanni',
      blurb: 'The mountain mother of the old stories, who laid a hundred eggs and kept every child she hatched. Mist and feathers, and a gold cord from her palms to everyone she’s holding on to.' },
    'p-yunjin': { name: 'Bari', arcana: 'Judgement', art: PA + 'bari.webp', aff: { fire: 'resist', ice: 'weak' }, user: 'yunjin',
      blurb: 'The abandoned princess who walked into the land of the dead to bring someone home, and became the one who guides the dead across. Mourning white, a fan, and bells that ring the way back.' },
    'p-hyein': { name: 'Jiknyeo', ko: '직녀', arcana: 'Lovers', art: PA + 'jiknyeo.webp', aff: { ice: 'resist', fire: 'weak' }, user: 'hyein',
      blurb: 'The Weaver Girl of the old stories, who weaves the stars and crosses the river of heaven one night a year on a bridge of magpies. A loom of moonlight, a shuttle, and threads that hold.' }
  });

  /* ── Skills ── */
  Object.assign(D.skills, {
    twin_gale: { name: 'Twin Gale', el: 'slash', type: 'dmg', target: 'one', power: 42, multi: [2, 2], cost: { hp: 8 }, crit: 8,
      desc: 'Both blades at once, spinning, the red tassels whipping round. Light slash damage to one foe, twice.' },
    feather_veil: { name: 'Feather Veil', el: 'support', type: 'buff', target: 'allies', stat: 'agi', cost: { sp: 12 },
      desc: 'Âu Cơ shakes out her wings over the party. Raises everyone’s agility for 3 turns.' },
    mountain_mother: { name: 'Mountain Mother', el: 'heal', type: 'heal', target: 'allies', power: 52, cost: { sp: 13 },
      desc: 'The gold cords pull tight and everyone holds. Restores a fair amount of HP to the whole party.' },
    bell_lash: { name: 'Bell Lash', el: 'strike', type: 'dmg', target: 'one', power: 60, cost: { hp: 8 }, crit: 8, ail: { id: 'fear', chance: 0.15 },
      desc: 'The chain cracks out and the bells ring on the hit. Medium strike damage to one foe; may Fear it.' },
    lantern_road: { name: 'Lantern Road', el: 'fire', type: 'dmg', target: 'all', power: 46, cost: { sp: 14 },
      desc: 'Bari lights the way down: a road of red lanterns burning through every foe. Medium fire damage to all foes.' },
    spirit_bells: { name: 'Spirit Bells', el: 'heal', type: 'cure', target: 'allies', cures: ['charm', 'fear', 'distress', 'freeze', 'shock', 'burn', 'poison', 'bind', 'disorient'], cost: { sp: 10 },
      desc: 'Bari rings her bells once over the party: everyone comes back to themselves. Cures the party’s ailments.' },
    shuttle_throw: { name: 'Shuttle Throw', el: 'pierce', type: 'dmg', target: 'one', power: 58, cost: { hp: 8 }, crit: 6, ail: { id: 'bind', chance: 0.2, rope: true },
      desc: 'A silver shuttle out on its thread and back. Medium pierce damage to one foe; may Bind it.' },
    star_stitch: { name: 'Star Stitch', el: 'pierce', type: 'dmg', target: 'rand', power: 30, multi: [2, 4], cost: { hp: 11 },
      desc: 'Both shuttles at once, in and out, too fast to follow. Light pierce damage to random foes, two to four times.' },
    frozen_loom: { name: 'Frozen Loom', el: 'ice', type: 'dmg', target: 'all', power: 46, cost: { sp: 14 }, ail: { id: 'freeze', chance: 0.1 },
      desc: 'Jiknyeo weaves frost across the whole floor. Medium ice damage to all foes; may Freeze them.' },
    mend: { name: 'Mend', el: 'heal', type: 'heal', target: 'ally', power: 70, cureAll: true, cost: { sp: 10 },
      desc: 'A few stitches, quick and neat. Restores a fair amount of HP to one ally and cures their ailments.' }
  });
  // Only the ailments this game knows (data.js ailments), so a cure never names one it can't clear.
  D.skills.spirit_bells.cures = D.skills.spirit_bells.cures.filter(a => D.ailments[a]);

  /* ── Yunjin's chain whip: a new weapon type with the knife line's numbers ── */
  const CHAIN = ['Bell Chain', 'Iron Chain', 'Shaman’s Chain', 'Mudang Bells', 'Spirit Rope', 'Funeral Chain', 'Ferryman’s Chain', 'Bari’s Bells'];
  CHAIN.forEach((name, t) => {
    const k = D.gear['knife' + t] || {};
    D.gear['chain' + t] = Object.assign({ name, slot: 'weapon', wtype: 'chain', atk: k.atk, tier: t, price: k.price }, t === 2 ? { acc: 4 } : t === 5 ? { ail: { id: 'fear', chance: 0.1 } } : {});
  });

  /* ── Hyein's shuttle blades: a new weapon type with the bow line's numbers (pierce, like the bows) ── */
  const SHUTTLE = ['Spool Shuttle', 'Steel Shuttle', 'Silver Shuttle', 'Loom Blades', 'Star Shuttle', 'Magpie Shuttle', 'Milky Way Shuttle', 'Jiknyeo’s Shuttle'];
  SHUTTLE.forEach((name, t) => {
    const k = D.gear['bow' + t] || {};
    D.gear['shuttle' + t] = Object.assign({ name, slot: 'weapon', wtype: 'shuttle', atk: k.atk, tier: t, price: k.price }, t === 3 ? { acc: 6 } : t === 6 ? { ail: { id: 'bind', chance: 0.1 } } : {});
  });

  /* ── The fighters ── */
  D.party.push(
    { id: 'hanni', name: 'Hanni', persona: 'p-hanni', weapon: 'slash', wtype: 'knife', color: '#f4b6c2', searcher: true,
      base: { hp: 92, sp: 58, st: 9, ma: 10, en: 8, ag: 11, lu: 9 }, growth: { hp: 7, sp: 4.5, st: 0.8, ma: 0.9, en: 0.7, ag: 1, lu: 0.8 },
      skills: ['garu', 'twin_gale', 'sukukaja', 'dia'], learn: [[36, 'garula', 'garu'], [40, 'feather_veil'], [44, 'magaru'], [48, 'mountain_mother']],
      sig: ['twin_gale', 'garula', 'feather_veil', 'mountain_mother'], th: { heal: 1.3, buff: 1.3 },
      theurgy: { name: 'Hundred Feathers', type: 'dmg', el: 'wind', look: 'wind', target: 'all', power: 145, down: 0.4, buffs: ['agi'], img: TH + 'hanni.webp', focus: [42, 40], sheet: sheet3('hanni-strike'),
        desc: 'Âu Cơ opens her wings over everyone she’s holding. Heavy Wind damage to all foes, and the party’s agility goes up.' },
      role: 'Wind · Slash · Protector', faces: { idle: 'serious', win: 'happy', hurt: 'surprised', ko: 'sad' },
      lines: { turn: 'Okay. I’ve got this one.', onemore: 'Again! Stay with me!', shift: 'Sol, go!', finish: 'And that’s that.', theurgy: 'Let them talk.',
        allyDown: ['{name}! Hey! Up. Hanni promise, remember?', 'No, no, no. {name}, look at me.'], allyLow: ['{name}, behind me. Now.', 'Hold on, {name}. I’ve got you.'],
        solarHurt: ['Sol! Who did that? Point.', 'Hey. Nobody touches her.'], weak: ['Found it!', 'There. Right there.'], downed: ['Ow. Okay. Ow.', 'I’m fine! I’m fine. Mostly.'],
        boss: ['That’s a big one. Everybody together.', 'Okay. Nobody does anything dumb.'], win: ['And that’s that.', 'See? Easy. Mostly.', 'Everybody okay? Count off.'],
        thReady: ['I can feel her. Âu Cơ’s ready.', 'Say the word, Sol.'] },
      banter: { crit: [{ r: 6, l: ['Sol! That was so good!', 'You’re supposed to be watching your own Shadow.'] }], hurt: [{ r: 6, l: ['Sol. Talk to me. You okay?', 'I’m okay. Don’t cry.'] }],
        win: [{ r: 6, l: ['Pinky and thumb. We’re fine.', 'Pinky and thumb.'] }, { r: 9, l: ['Same team. Every world.', 'Every world.'] }] } },
    { id: 'yunjin', name: 'Yunjin', persona: 'p-yunjin', weapon: 'strike', wtype: 'chain', color: '#ff5a4f', searcher: true,
      base: { hp: 98, sp: 54, st: 10, ma: 10, en: 8, ag: 9, lu: 8 }, growth: { hp: 7.5, sp: 4, st: 0.9, ma: 0.9, en: 0.7, ag: 0.8, lu: 0.7 },
      skills: ['agi', 'bell_lash', 'recarm', 'tarunda'], learn: [[34, 'agilao', 'agi'], [38, 'lantern_road'], [42, 'spirit_bells'], [46, 'maragion']],
      sig: ['bell_lash', 'agilao', 'lantern_road', 'recarm'], th: { heal: 1.4, kill: 1.3 },
      theurgy: { name: 'The Road Home', type: 'dmg', el: 'fire', look: 'fire', target: 'all', power: 150, down: 0.4, revive: 0.3, img: TH + 'yunjin.webp', focus: [40, 46], sheet: sheet3('yunjin-strike'),
        desc: 'Bari walks down into the dark and rings the way back. Heavy Fire damage to all foes, and anyone who has fallen comes home with 30% HP.' },
      role: 'Fire · Strike · Revival', faces: { idle: 'serious', win: 'happy', hurt: 'surprised', ko: 'sad' },
      lines: { turn: 'My count. Five, six, seven, eight.', onemore: 'Again. On the beat.', shift: 'Sol, you’re up.', finish: 'Nobody stays down here.', theurgy: 'I’m bringing everyone home.',
        allyDown: ['{name}! No. Not here. Not you.', 'Get up, {name}. I’m not counting you out.'], allyLow: ['{name}, back up. I’ve got the front.', 'Easy, {name}. Breathe.'],
        solarHurt: ['Sol! Hey. Eyes on me.', 'Who touched her? Wrong girl.'], weak: ['Got it.', 'That’s the spot.'], downed: ['…Okay. Fell. Getting up.', 'That’s fine. That’s choreography.'],
        boss: ['Big stage. Hit your marks.', 'Okay. Nobody dies tonight.'], win: ['Nobody stays down here.', 'Clean. From the top.', 'Everyone’s here. I counted.'],
        thReady: ['Bari’s ringing. I’m ready.', 'I know the way back. Say when.'] },
      banter: { crit: [{ r: 6, l: ['That was on the one. You heard it.', 'I always hear it.'] }], hurt: [{ r: 6, l: ['Sol. Two seconds. Breathe. Okay?', 'Okay.'] }],
        win: [{ r: 6, l: ['Mine to choose. I chose this.', 'I know.'] }, { r: 9, l: ['Midnight. Same place.', 'Same place.'] }] } },
    { id: 'hyein', name: 'Hyein', persona: 'p-hyein', weapon: 'pierce', wtype: 'shuttle', color: '#e9e4f2', searcher: true,
      base: { hp: 86, sp: 64, st: 8, ma: 11, en: 7, ag: 10, lu: 10 }, growth: { hp: 6.5, sp: 5, st: 0.7, ma: 1, en: 0.6, ag: 0.9, lu: 0.9 },
      skills: ['bufu', 'shuttle_throw', 'rakunda', 'mend'], learn: [[34, 'bufula', 'bufu'], [38, 'star_stitch'], [42, 'frozen_loom'], [46, 'mabufula']],
      sig: ['shuttle_throw', 'bufula', 'frozen_loom', 'mend'], th: { ail: 1.4, heal: 1.3 },
      theurgy: { name: 'Magpie Bridge', type: 'dmg', el: 'ice', look: 'ice', target: 'all', power: 145, down: 0.4, ail: { id: 'freeze', chance: 0.3 }, buffs: ['def'], img: TH + 'hyein.webp', focus: [30, 44], sheet: sheet3('hyein-strike'),
        desc: 'Jiknyeo calls the magpies and the bridge holds. Heavy Ice damage to all foes (may Freeze), and the party’s defense goes up.' },
      role: 'Ice · Pierce · Binds and mending', faces: { idle: 'serious', win: 'happy', hurt: 'surprised', ko: 'sad' },
      lines: { turn: 'Okay! Okay. Me. I’m on.', onemore: 'Again! Oh my God, again!', shift: 'Sol! Yours!', finish: 'Sewn shut.', theurgy: 'Hold. Everybody hold on.',
        allyDown: ['{name}! No, no, I’ve got a needle, I can fix it, get up!', '{name}, stay with me. Please.'], allyLow: ['{name}, you’re fraying. Back up!', 'Hold still, {name}. Two stitches.'],
        solarHurt: ['Sol! Who did that? I’ll sew its mouth shut.', 'Hey! Hands off her!'], weak: ['There’s the seam!', 'Got it. Right on the seam.'], downed: ['Ow. Rude.', 'I’m okay! I’m okay. My tights aren’t.'],
        boss: ['That is so big. Okay. We can do big.', 'Everybody, threads tight.'], win: ['Sewn shut.', 'See? Neat edges.', 'Oh my God, we’re so good.'],
        thReady: ['Jiknyeo’s ready. I can feel the threads.', 'Sol! Say when!'] },
      banter: { crit: [{ r: 6, l: ['SOL. That was so pretty.', 'You say that about everything.'] }], hurt: [{ r: 6, l: ['Sol. Hey. I’ve got you. Breathe.', 'I’m breathing.'] }],
        win: [{ r: 6, l: ['Matching wins. We should get matching jackets.', 'We already have matching jackets.'] }, { r: 9, l: ['I’ll always know which one’s you.', 'I know you will.'] }] } }
  );
  D.startGear.hanni = { weapon: 'knife0', armor: 'armor0', acc: null };
  D.startGear.yunjin = { weapon: 'chain0', armor: 'armor0', acc: null };
  D.startGear.hyein = { weapon: 'shuttle0', armor: 'armor0', acc: null };

  /* ── Skill trees (the searchers' shape: data.js ptrees header) ── */
  const pn = (id, name, desc, fx) => ({ id, name, desc, fx });
  const kin = n => `Each of these hits fills Solar’s Theurgy gauge a little (+${n}, double on a big hit).`;
  D.ptrees.hanni = {
    core: [pn('hn-c1', 'Hanni Promise', '+2 Ag and +15 max HP.', { ag: 2, hp: 15 }), pn('hn-c2', 'Tailwind', 'Her wind skills hit 8% harder.', { boost: { wind: 1.08 } }),
      pn('hn-c3', 'Light on Her Feet', 'A little evasion (+6).', { evade: 6 }), pn('hn-c4', 'Rakukaja', 'Learn Rakukaja: one ally’s defense up.', { learn: 'rakukaja' })],
    builds: [
      { id: 'gale', name: 'Gale', note: 'wind and blades', nodes: [
        pn('hn-g1', 'Updraft', '+2 Ma.', { ma: 2 }), pn('hn-g2', 'Crosswind', 'Her wind skills hit 10% harder.', { boost: { wind: 1.1 } }), pn('hn-g3', 'Twin Edge', 'Critical rate +4%.', { crit: 4 }),
        pn('hn-g4', 'Second Blade', 'A 15% chance of a quick follow-up slash after her single-target hits.', { followUp: 0.15 }), pn('hn-g5', 'Eye of the Storm', 'She hits a weakness 10% harder.', { weakUp: 0.1 }),
        pn('hn-g6', 'Feather Edge', 'Her wind skills ignore resistance.', { pierceEl: ['wind'] }), pn('hn-g7', 'High Wind', 'Her magic hits 8% harder.', { magicUp: 0.08 }),
        pn('hn-g8', 'Garudyne', 'Learn Garudyne: severe wind damage to one foe.', { learn: 'garudyne' }), pn('hn-g9', 'Squall', 'Her wind skills hit 10% harder still.', { boost: { wind: 1.1 } }),
        pn('hn-g10', 'Hundred Wings', 'Her wind skills hit 15% harder.', { boost: { wind: 1.15 } })] },
      { id: 'keeper', name: 'Keeper', note: 'heals and buffs', nodes: [
        pn('hn-k1', 'Head Count', 'Her healing is 10% stronger.', { healMult: 1.1 }), pn('hn-k2', 'Social Chair', 'Her buffs last a turn longer.', { buffTurns: 1 }),
        pn('hn-k3', 'Diarama', 'Learn Diarama: a lot of HP back for one ally.', { learn: 'diarama' }), pn('hn-k4', 'House Rules', 'At the start of each of her turns, the party regains 2% HP.', { partyRegen: 0.02 }),
        pn('hn-k5', 'On Every Night', '+15 max SP and 2 SP back each turn.', { sp: 15, spRegen: 2 }), pn('hn-k6', 'Matarukaja', 'Learn Matarukaja: the party’s attack up.', { learn: 'matarukaja' }),
        pn('hn-k7', 'Soft Landing', 'Her healing is 10% stronger.', { healMult: 1.1 }), pn('hn-k8', 'Everyone Counted', 'She starts every battle with the party’s agility up.', { partyOpen: ['agi'] }),
        pn('hn-k9', 'Mediarama', 'Learn Mediarama: a lot of HP back for the whole party.', { learn: 'mediarama' }), pn('hn-k10', 'Hold the Line', 'Her party regen rises by 2%, and her healing is 10% stronger.', { partyRegen: 0.02, healMult: 1.1 })] },
      { id: 'shield', name: 'Shield', note: 'standing in front', nodes: [
        pn('hn-s1', 'Thick Skin', '+2 En and +20 max HP.', { en: 2, hp: 20 }), pn('hn-s2', 'In Front of Her', 'A 10% chance to hit back when she’s hit.', { counter: 0.1 }),
        pn('hn-s3', 'Guarded', 'Guarding restores 6% of her HP.', { guardHeal: 0.06 }), pn('hn-s4', 'Stubborn', 'She survives one hit that would knock her out with 1 HP (once a battle).', { endure: true }),
        pn('hn-s5', 'Sidestep', 'More evasion (+8).', { evade: 8 }), pn('hn-s6', 'Wind Ward', 'She resists Elec.', { aff: { elec: 'resist' } }),
        pn('hn-s7', 'Let Them', 'She deals 25% more damage below a third of her HP.', { lowHpUp: 0.25 }), pn('hn-s8', 'Iron Will', '+3 En and +25 max HP.', { en: 3, hp: 25 }),
        pn('hn-s9', 'Stand Her Ground', 'A 15% chance to hit back when she’s hit, and more evasion (+6).', { counter: 0.15, evade: 6 }), pn('hn-s10', 'Unbothered', 'She restores 3% HP at the start of each turn.', { hpRegen: 0.03 })] }],
    solar: [pn('hn-r1', 'Got Your Back', 'A 15% chance to step in front of a single-target hit meant for Solar.', { cover: 0.15 }),
      pn('hn-r2', 'Best Friend Energy', 'Buffs she puts on Solar last a turn longer.', { sunlit: 1 }), pn('hn-r3', 'Hype Girl', kin(3), { kindle: 3 }),
      pn('hn-r4', 'Bodyguard', 'Her cover chance rises by 10%, and her hits fill Solar’s gauge a little more (+2).', { cover: 0.1, kindle: 2 }),
      pn('hn-r5', 'Same Team', 'While she’s in the party, Solar’s Wind hits are 10% stronger, and Solar starts every battle with agility up.', { resonance: 0.1, resEl: 'wind', sunOpen: ['agi'] })],
    crown: pn('hn-crown', 'Let Them Talk', 'Once per battle, the first hit that would knock anyone in the party out leaves them standing at 1 HP.', { crown: 'letThemTalk' }),
    max: { from: 'garula', to: 'garudyne', name: 'Garudyne' } };
  D.ptrees.yunjin = {
    core: [pn('yj-c1', 'Studio Hours', '+2 St and +15 max HP.', { st: 2, hp: 15 }), pn('yj-c2', 'Red Lanterns', 'Her fire skills hit 8% harder.', { boost: { fire: 1.08 } }),
      pn('yj-c3', 'On the One', 'Accuracy +6 and critical rate +4%.', { acc: 6, crit: 4 }), pn('yj-c4', 'Rakunda', 'Learn Rakunda: one foe’s defense down.', { learn: 'rakunda' })],
    builds: [
      { id: 'pyre', name: 'Pyre', note: 'fire damage', nodes: [
        pn('yj-p1', 'Kindling', '+2 Ma.', { ma: 2 }), pn('yj-p2', 'Bonfire', 'Her fire skills hit 10% harder.', { boost: { fire: 1.1 } }), pn('yj-p3', 'Embers', 'Her magic hits 8% harder.', { magicUp: 0.08 }),
        pn('yj-p4', 'Agidyne', 'Learn Agidyne: severe fire damage to one foe.', { learn: 'agidyne' }), pn('yj-p5', 'Witch Fire', 'She hits a weakness 10% harder.', { weakUp: 0.1 }),
        pn('yj-p6', 'Through the Smoke', 'Her fire skills ignore resistance.', { pierceEl: ['fire'] }), pn('yj-p7', 'Funeral Pyre', 'Her fire skills hit 10% harder still.', { boost: { fire: 1.1 } }),
        pn('yj-p8', 'Spotlight', 'Her magic hits 8% harder.', { magicUp: 0.08 }), pn('yj-p9', 'Maragidyne', 'Learn Maragidyne: severe fire damage to all foes.', { learn: 'maragidyne' }),
        pn('yj-p10', 'Burn the Floor', 'Her fire skills hit 15% harder.', { boost: { fire: 1.15 } })] },
      { id: 'ferry', name: 'Ferry', note: 'bringing them back', nodes: [
        pn('yj-f1', 'Count Them In', 'Her healing is 10% stronger.', { healMult: 1.1 }), pn('yj-f2', 'Dia', 'Learn Dia: a little HP back for one ally.', { learn: 'dia' }),
        pn('yj-f3', 'Head Count', '+15 max SP and 2 SP back each turn.', { sp: 15, spRegen: 2 }), pn('yj-f4', 'Media', 'Learn Media: a little HP back for the whole party.', { learn: 'media' }),
        pn('yj-f5', 'Steady Hands', 'Her healing is 10% stronger.', { healMult: 1.1 }), pn('yj-f6', 'Nobody Dies Here', 'At the start of each of her turns, the party regains 2% HP.', { partyRegen: 0.02 }),
        pn('yj-f7', 'Samarecarm', 'Learn Samarecarm: bring one fallen ally back with all their HP.', { learn: 'samarecarm' }), pn('yj-f8', 'Last Call', 'Her healing is 10% stronger.', { healMult: 1.1 }),
        pn('yj-f9', 'Midnight, Same Place', 'Her party regen rises by 2%.', { partyRegen: 0.02 }), pn('yj-f10', 'The Way Back', 'Her healing is 15% stronger, and +15 max SP.', { healMult: 1.15, sp: 15 })] },
      { id: 'chain', name: 'Chain', note: 'the whip and the bells', nodes: [
        pn('yj-w1', 'Grip', '+2 St.', { st: 2 }), pn('yj-w2', 'Crack', 'Critical rate +4%.', { crit: 4 }), pn('yj-w3', 'Ringing', 'Her ailments land 8% more often.', { ailUp: 0.08 }),
        pn('yj-w4', 'Long Reach', 'A 15% chance of a follow-up lash after her single-target hits.', { followUp: 0.15 }), pn('yj-w5', 'Bells in the Dark', 'She hits ailing foes 15% harder.', { ailDmg: 0.15 }),
        pn('yj-w6', 'Heavy Links', 'Her physical hits are 8% stronger.', { physUp: 0.08 }), pn('yj-w7', 'Showstopper', 'Her crits hit 10% harder.', { critAdd: 0.1 }),
        pn('yj-w8', 'Choreography', 'Critical rate +10% against a Down or ailing foe.', { critIf: 10 }), pn('yj-w9', 'Sonic Blitz', 'Learn Sonic Blitz: heavy strike damage to one foe, twice.', { learn: 'sonic_blitz' }),
        pn('yj-w10', 'Encore', 'Her physical hits are 10% stronger, and her ailments land 6% more often.', { physUp: 0.1, ailUp: 0.06 })] }],
    solar: [pn('yj-r1', 'Same Stage', 'When Solar hits a weakness, a 15% chance Yunjin strikes the same Shadow for free.', { assist: 0.15, assistOn: 'weak' }),
      pn('yj-r2', 'Wifey', 'Buffs she puts on Solar last a turn longer.', { sunlit: 1 }), pn('yj-r3', 'Five, Six, Seven, Eight', kin(3), { kindle: 3 }),
      pn('yj-r4', 'Two Seconds', 'Her free-strike chance rises by 15%.', { assist: 0.15 }),
      pn('yj-r5', 'Mine to Choose', 'While she’s in the party, Solar’s Fire hits are 10% stronger, and her hits fill Solar’s gauge a little more (+2).', { resonance: 0.1, resEl: 'fire', kindle: 2 })],
    crown: pn('yj-crown', 'Bring Them Home', 'Once per battle, the first party member to fall comes back at once with half their HP.', { crown: 'bringHome' }),
    max: { from: 'recarm', to: 'samarecarm', name: 'Samarecarm' } };
  D.ptrees.hyein = {
    core: [pn('hy-c1', 'Fashion Major', '+2 Ma and +15 max SP.', { ma: 2, sp: 15 }), pn('hy-c2', 'First Frost', 'Her ice skills hit 8% harder.', { boost: { ice: 1.08 } }),
      pn('hy-c3', 'Fine Thread', 'Her ailments (Binds too) land 6% more often.', { ailUp: 0.06 }), pn('hy-c4', 'Tarunda', 'Learn Tarunda: one foe’s attack down.', { learn: 'tarunda' })],
    builds: [
      { id: 'frost', name: 'Frost', note: 'ice damage', nodes: [
        pn('hy-f1', 'Cold Hands', '+2 Ma.', { ma: 2 }), pn('hy-f2', 'Hoarfrost', 'Her ice skills hit 10% harder.', { boost: { ice: 1.1 } }), pn('hy-f3', 'Starlight', 'Her magic hits 8% harder.', { magicUp: 0.08 }),
        pn('hy-f4', 'Bufudyne', 'Learn Bufudyne: severe ice damage to one foe.', { learn: 'bufudyne' }), pn('hy-f5', 'Black Ice', 'She hits a weakness 10% harder.', { weakUp: 0.1 }),
        pn('hy-f6', 'Through the Frost', 'Her ice skills ignore resistance.', { pierceEl: ['ice'] }), pn('hy-f7', 'River of Heaven', 'Her ice skills hit 10% harder still.', { boost: { ice: 1.1 } }),
        pn('hy-f8', 'Frozen Lake', 'Her Freezes land 6% more often.', { freezeUp: 0.06 }), pn('hy-f9', 'Mabufudyne', 'Learn Mabufudyne: severe ice damage to all foes.', { learn: 'mabufudyne' }),
        pn('hy-f10', 'Winter Star', 'Her ice skills hit 15% harder.', { boost: { ice: 1.15 } })] },
      { id: 'weaver', name: 'Weaver', note: 'binds and ailments', nodes: [
        pn('hy-w1', 'Threaded', 'Her ailments land 8% more often.', { ailUp: 0.08 }), pn('hy-w2', 'Snag', 'She hits ailing foes 15% harder.', { ailDmg: 0.15 }),
        pn('hy-w3', 'Double Knot', 'Her ailments land 6% more often.', { ailUp: 0.06 }), pn('hy-w4', 'Red Crane', 'Learn Red Crane: Binds one foe, nearly always.', { learn: 'red_crane' }),
        pn('hy-w5', 'Pattern', 'Critical rate +10% against a Down or ailing foe.', { critIf: 10 }), pn('hy-w6', 'Tight Seam', 'Her ailments last a turn longer.', { ailTurns: 1 }),
        pn('hy-w7', 'Pinned', 'She hits ailing foes 15% harder.', { ailDmg: 0.15 }), pn('hy-w8', 'Debilitate', 'Learn Debilitate: one foe’s attack, defense and agility down.', { learn: 'debilitate' }),
        pn('hy-w9', 'Silk Trap', 'Her ailments land 10% more often.', { ailUp: 0.1 }), pn('hy-w10', 'Sewn Shut', 'She hits ailing foes 20% harder, and her ailments land 6% more often.', { ailDmg: 0.2, ailUp: 0.06 })] },
      { id: 'mender', name: 'Mender', note: 'heals and cures', nodes: [
        pn('hy-m1', 'Quick Stitch', 'Her healing is 10% stronger.', { healMult: 1.1 }), pn('hy-m2', 'Me Patra', 'Learn Me Patra: cures the party’s ailments.', { learn: 'me_patra' }),
        pn('hy-m3', 'Pin Cushion', '+15 max SP and 2 SP back each turn.', { sp: 15, spRegen: 2 }), pn('hy-m4', 'Media', 'Learn Media: a little HP back for the whole party.', { learn: 'media' }),
        pn('hy-m5', 'Tailored', 'Her healing is 10% stronger.', { healMult: 1.1 }), pn('hy-m6', 'Ribbon', 'At the start of each of her turns, the party regains 2% HP.', { partyRegen: 0.02 }),
        pn('hy-m7', 'Mediarama', 'Learn Mediarama: a lot of HP back for the whole party.', { learn: 'mediarama' }), pn('hy-m8', 'Good as New', 'Her healing is 10% stronger.', { healMult: 1.1 }),
        pn('hy-m9', 'Hemline', 'Her party regen rises by 2%.', { partyRegen: 0.02 }), pn('hy-m10', 'Couture', 'Her healing is 15% stronger, and +15 max SP.', { healMult: 1.15, sp: 15 })] }],
    solar: [pn('hy-r1', 'Matching Jackets', 'When Solar hits a weakness, a 15% chance Hyein throws a free shuttle at the same Shadow.', { assist: 0.15, assistOn: 'weak' }),
      pn('hy-r2', 'Styled', 'Buffs she puts on Solar last a turn longer.', { sunlit: 1 }), pn('hy-r3', 'Hype', kin(3), { kindle: 3 }),
      pn('hy-r4', 'My Ribbon', 'Her free-shuttle chance rises by 15%.', { assist: 0.15 }),
      pn('hy-r5', 'I’ll Know It’s You', 'While she’s in the party, Solar’s Ice hits are 10% stronger, and Solar starts every battle with defense up.', { resonance: 0.1, resEl: 'ice', sunOpen: ['def'] })],
    crown: pn('hy-crown', 'Sew It Shut', 'At the start of every battle, the strongest foe is Bound for its first turn (unless it can’t be Bound).', { crown: 'sewShut' }),
    max: { from: 'bufula', to: 'bufudyne', name: 'Bufudyne' } };

  /* ── A third signature for everyone (Dec 28 2026; Kat: "design new signature skills for those who need them") ──
     Every fighter now has at least three named signature skills besides the Theurgy. Twenty new ones: one each for Haechan,
     Jungwon, Minji and Jihoon, two each for the eight S.E.E.S. members. Only flags engine.js already reads; each is priced
     against the same tier (data.js Sonic Punch / Double Fangs / the -la and Ma- spells, Media, Provoke, Gather Light), and
     each has its own effect in signature-fx.js.
     Where they're learned: extra CORE nodes of each fighter's own orbit (2 points each, the price of the second-signature
     nodes hc6 / ak6 …; the core ring has no level, rank or path gate, so a save from before this can buy them at once, and
     nothing a save already owns moves or changes price). D.ptreeShape.core gains two angles for them: 180° (the left of the
     heart) and 270° (the top, under the Solar ray). Each tree is replaced by a copy, never edited in place: engine.js
     ptreeNodes and sun.js orbit cache by the tree object. The ids also join the fighter's `sig` list (engine.js: +10 Theurgy
     on use, like every signature). */
  Object.assign(D.skills, {
    dark_of_moon: { name: 'Dark of the Moon', el: 'slash', type: 'dmg', target: 'one', power: 40, multi: [2, 2], cost: { hp: 9 }, crit: 6, critIf: true,
      desc: 'Geumeum, the night with no moon in it: two cuts nobody sees coming. Light slash damage to one foe, twice. Against a debuffed or ailing foe, or a weak spot, it crits far more often.' },
    north_wall: { name: 'North Wall', el: 'pierce', type: 'dmg', target: 'one', power: 62, cost: { hp: 9 }, crit: 8, debuffOnHit: 'atk',
      desc: 'Hyeonmu is painted on the north wall of the old tombs, to keep what’s inside. One exact thrust. Medium pierce damage to one foe; its attack drops a level.' },
    fill_light: { name: 'Fill Light', el: 'heal', type: 'heal', target: 'allies', power: 32, cureAll: true, cost: { sp: 16 },
      desc: 'Theia turns a soft light on everyone and takes the shadows off their faces. Restores a little HP to the whole party and cures their ailments.' },
    gold_come_out: { name: 'Gold, Come Out!', el: 'support', type: 'buff', target: 'allies', stat: 'atk', thGain: 6, cost: { sp: 14 },
      desc: 'Geum nawara, ttukttak! He knocks the goblin club on the floor twice and it rains coins. Raises the party’s attack for 3 turns, and everyone’s Theurgy gauge rises a little.' },
    bolt_cross: { name: 'Bolt Cross', el: 'strike', type: 'dmg', target: 'one', power: 66, cost: { hp: 10 }, crit: 8, weakEl: 'elec',
      desc: 'A straight right with the current still in the glove. Medium strike damage to one foe; a foe weak to Electricity takes it as a weakness.' },
    shadowboxing: { name: 'Shadowboxing', el: 'support', type: 'charge', target: 'self', phys: true, mult: 2, selfBuff: 'agi', cost: { sp: 14 },
      desc: 'Three rounds against nobody, to get his feet going. His next physical skill or attack deals double damage, and his agility rises for 3 turns.' },
    headwind: { name: 'Headwind', el: 'wind', type: 'dmg', target: 'all', power: 46, cost: { sp: 14 }, ail: { id: 'distress', chance: 0.15 },
      desc: 'A wind straight into their faces that doesn’t let up. Medium wind damage to all foes; may Distress them.' },
    windbreak: { name: 'Windbreak', el: 'heal', type: 'heal', target: 'allies', power: 40, partyBuff: ['def'], cost: { sp: 16 },
      desc: 'She puts her back to the wind and makes a still place behind her, wide enough for everyone. Restores some HP to the whole party and raises everyone’s defense for 3 turns.' },
    bases_loaded: { name: 'Bases Loaded', el: 'slash', type: 'dmg', target: 'all', power: 40, perFoe: 0.12, cost: { hp: 14 }, crit: 4,
      desc: 'One big swing through the lot of them. Light slash damage to all foes, stronger for every foe on the field.' },
    hey_batter: { name: 'Hey, Batter!', el: 'support', type: 'taunt', target: 'self', turns: 3, def: 1, cost: { sp: 10 },
      desc: 'He doesn’t shut up until every Shadow on the field is looking at him. Draws every single-target attack for 3 turns, and his defense rises.' },
    winter_rose: { name: 'Winter Rose', el: 'ice', type: 'dmg', target: 'one', power: 70, cost: { sp: 10 }, ail: { id: 'charm', chance: 0.2 },
      desc: 'A rose of frost opens on the point of her blade, and it’s hard to look away from. Medium ice damage to one foe; may Charm it.' },
    balestra: { name: 'Balestra', el: 'support', type: 'charge', target: 'self', mult: 2, selfBuff: 'agi', cost: { sp: 14 },
      desc: 'The short hop before the lunge. Her next magic skill deals double damage, and her agility rises for 3 turns.' },
    target_lock: { name: 'Target Lock', el: 'pierce', type: 'dmg', target: 'one', power: 70, cost: { hp: 11 }, sure: true, noResist: true,
      desc: 'Range, wind, heartbeat: solved. One round. Medium pierce damage to one foe; never misses, and ignores Resist.' },
    strafe: { name: 'Strafe', el: 'pierce', type: 'dmg', target: 'rand', power: 26, multi: [3, 4], cost: { hp: 12 }, debuffOnHit: 'agi',
      desc: 'She walks the fire across their feet. Light pierce damage to random foes, 3 to 4 times; every foe it hits loses a level of agility.' },
    tenderize: { name: 'Tenderize', el: 'strike', type: 'dmg', target: 'one', power: 56, cost: { hp: 10 }, debuffOnHit: 'def',
      desc: 'The flat of the axe, the way a cook uses a mallet. Medium strike damage to one foe; its defense drops a level.' },
    horsebreaker: { name: 'Horsebreaker', el: 'strike', type: 'dmg', target: 'one', power: 50, cost: { hp: 11 }, down: 0.25,
      desc: 'Castor broke horses; a Shadow goes down the same way. Medium strike damage to one foe; it may be knocked Down.' },
    wolfsbane: { name: 'Wolfsbane', el: 'slash', type: 'dmg', target: 'one', power: 54, cost: { hp: 9 }, crit: 8, ail: { id: 'poison', chance: 0.35 },
      desc: 'Where the three-headed dog’s spit fell, wolfsbane grew. A bite that stays. Medium slash damage to one foe; may Poison it.' },
    komainu: { name: 'Komainu', el: 'dark', type: 'dmg', target: 'all', power: 44, cost: { sp: 14 }, ail: { id: 'fear', chance: 0.12 },
      desc: 'The stone dogs at the shrine gate get up off their plinths. Medium dark damage to all foes; may Fear them.' },
    retribution: { name: 'Retribution', el: 'pierce', type: 'dmg', target: 'one', power: 60, cost: { hp: 9 }, crit: 6, lowHpBonus: 0.5,
      desc: 'Everything he’s taken, handed back on the point of the spear. Medium pierce damage to one foe, stronger the more hurt he is.' },
    turning_wheel: { name: 'Turning Wheel', el: 'elec', type: 'dmg', target: 'all', power: 46, cost: { sp: 14 }, partyHeal: 0.05,
      desc: 'The wheel comes round: what it takes from them, it gives back. Medium electric damage to all foes, and a little HP back for the whole party.' }
  });
  const SIG3 = { // fighter: [node id, skill, "his" / "her", which signature it is, what the node says it does]
    haechan: [['hc-sig3', 'dark_of_moon', 'his', 'third', 'two slashes that crit far more often on a debuffed or ailing foe, or a weak spot']],
    jungwon: [['jw-sig3', 'north_wall', 'his', 'third', 'a thrust that lowers the foe’s attack']],
    minji: [['mj-sig3', 'fill_light', 'her', 'third', 'a little HP back for the whole party, and their ailments cured']],
    jihoon: [['jh-sig3', 'gold_come_out', 'his', 'third', 'the party’s attack up, and everyone’s Theurgy gauge up a little']],
    akihiko: [['ak-sig2', 'bolt_cross', 'his', 'second', 'a strike that a foe weak to Electricity takes as a weakness'],
      ['ak-sig3', 'shadowboxing', 'his', 'third', 'his next physical hit deals double damage, and his agility rises']],
    yukari: [['yu-sig2', 'headwind', 'her', 'second', 'wind on all foes that may Distress them'],
      ['yu-sig3', 'windbreak', 'her', 'third', 'HP back for the whole party, and everyone’s defense up']],
    junpei: [['jp-sig2', 'bases_loaded', 'his', 'second', 'a slash on all foes, stronger for every foe on the field'],
      ['jp-sig3', 'hey_batter', 'his', 'third', 'he draws every single-target attack for 3 turns, and his defense rises']],
    mitsuru: [['mi-sig2', 'winter_rose', 'her', 'second', 'ice on one foe that may Charm it'],
      ['mi-sig3', 'balestra', 'her', 'third', 'her next magic skill deals double damage, and her agility rises']],
    aigis: [['ai-sig2', 'target_lock', 'her', 'second', 'one round that never misses and ignores Resist'],
      ['ai-sig3', 'strafe', 'her', 'third', '3 to 4 shots at random foes, each one hit losing agility']],
    shinjiro: [['sh-sig2', 'tenderize', 'his', 'second', 'a strike that lowers the foe’s defense'],
      ['sh-sig3', 'horsebreaker', 'his', 'third', 'a strike that may knock the foe Down']],
    koromaru: [['ko-sig2', 'wolfsbane', 'his', 'second', 'a bite that may Poison'],
      ['ko-sig3', 'komainu', 'his', 'third', 'dark on all foes that may Fear them']],
    ken: [['ke-sig2', 'retribution', 'his', 'second', 'a thrust that hits harder the more hurt he is'],
      ['ke-sig3', 'turning_wheel', 'his', 'third', 'electricity on all foes, and a little HP back for the party']]
  };
  Object.entries(SIG3).forEach(([mid, rows]) => {
    const m = D.party.find(x => x.id === mid), t = D.ptrees[mid];
    if (!m || !t) return;
    m.sig = (m.sig || []).concat(rows.map(r => r[1]));
    D.ptrees[mid] = Object.assign({}, t, { core: t.core.concat(rows.map(([id, sk, who, nth, does]) =>
      ({ id, name: D.skills[sk].name, cost: 2, desc: `Learn ${D.skills[sk].name}, ${who} ${nth} signature: ${does}.`, fx: { learn: sk } }))) });
  });
  if (D.ptreeShape.core.length < 6) D.ptreeShape.core = D.ptreeShape.core.concat([180, 270]);

  /* ── battle.js's fighter tables (read once there; see its "Equinox's own fighters" line) ── */
  D.fighterArt = { poses: { hanni: 1, yunjin: 1.03, hyein: 1.01 }, poses2: ['hanni', 'yunjin', 'hyein'], finish: ['hanni', 'yunjin', 'hyein'],
    // own: Equinox's own fighters, whose art (drawn for Equinox) sits in the shared Solstice folders; battle.js solArt never hides it.
    own: ['hanni', 'yunjin', 'hyein'] };

  /* ── Equinox battle bodies (art batch 18, Nov 23 2026; EQUINOX-ART-TODO 27) ──
     Kat's Equinox pose sheets for the returning fighters, both sheets cut by tools/equinox-poses.py into equinox/art/poses/
     (<id>-pose-0..5, -pose2-0..5); battle.js reads them through D.fighterArt.dir (a worn Wardrobe look still wins). Only ids with
     BOTH sheets are listed (battle.js never mixes one look's sheet 1 with another sheet 2). Art batch 19 added Junpei, Aigis, Ken,
     Koromaru (a dog: the cast "hand" is his raised paw, hand2 his collar gem, as Solstice's sit about mid-body) and Shinjiro;
     Ken has no Solstice frames, so his scale makes him about 80% of Yukari's height, and his clean cast frame joins FA.clean. scale =the on-screen figure height of the Solstice frames (FIGHTER_POSES × figure /
     canvas, in a 340 × 460 box); hand = the pose-3 cast hand, hand2 = the pose2-0 open hand (by eye); Haechan's new canvas is
     centred on his body, so his Solstice lunge shift is cleared. */
  const BODIES = {
    solar: { scale: 1.21, hand: [0.07, 0.17], hand2: [0.18, 0.26] },
    haechan: { scale: 1.14, hand: [0.19, 0.17], hand2: [0.77, 0.38] },
    jungwon: { scale: 1.25, hand: [0.08, 0.17], hand2: [0.21, 0.26] },
    jihoon: { scale: 1.05, hand: [0.16, 0.15], hand2: [0.18, 0.28] },
    minji: { scale: 1, hand: [0.2, 0.11], hand2: [0.27, 0.32] },
    akihiko: { scale: 0.97, hand: [0.21, 0.23], hand2: [0.23, 0.3] },
    mitsuru: { scale: 1.24, hand: [0.73, 0.3], hand2: [0.67, 0.36] },
    yukari: { scale: 1.02, hand: [0.26, 0.17], hand2: [0.26, 0.32] },
    junpei: { scale: 1.28, hand: [0.85, 0.17], hand2: [0.76, 0.28] },
    aigis: { scale: 0.95, hand: [0.19, 0.3], hand2: [0.75, 0.26] },
    ken: { scale: 0.97, hand: [0.8, 0.17], hand2: [0.75, 0.29] },
    koromaru: { scale: 0.87, hand: [0.12, 0.52], hand2: [0.48, 0.5] },
    shinjiro: { scale: 1.53, hand: [0.78, 0.16], hand2: [0.71, 0.28] }
  };
  const FA = D.fighterArt;
  FA.dir = {}; FA.hand = {}; FA.hand2 = {}; FA.shift = { haechan: '0%' }; FA.clean = ['minji', 'ken']; // their Equinox cast frames came clean (Minji's Solstice one isn't; Ken had none)
  Object.entries(BODIES).forEach(([id, b]) => {
    FA.dir[id] = 'assets/femc/equinox/art/poses/'; FA.poses[id] = b.scale; FA.hand[id] = b.hand; FA.hand2[id] = b.hand2;
    if (!FA.poses2.includes(id)) FA.poses2.push(id);
  });

  /* ── Kat's placement fixes (Nov 24 2026; EQUINOX-TECH.md "Battle body sizes") ──
     equinox/data/body-place.js (window.EQX_BODY_PLACE, loaded right before this file; its header has the format), made on
     mockups/equinox-ideas/battle-sizes.html. Each entry overrides that fighter's rows: scale → FA.poses, x → FA.shift (%),
     hand / hand2 → FA.hand / FA.hand2, y → a --pdy rule added below (only when some entry sets y). Empty or missing = no change. */
  let PL = W.EQX_BODY_PLACE;
  try { if (!PL && W.parent !== W) PL = W.parent.EQX_BODY_PLACE; } catch (e) {}
  const okPt = p => Array.isArray(p) && p.length === 2 && p.every(n => typeof n === 'number' && n >= 0 && n <= 1);
  const lift = [];
  Object.entries(PL || {}).forEach(([id, p]) => {
    if (!p || typeof p !== 'object' || !FA.poses[id]) return;
    if (typeof p.scale === 'number' && p.scale > 0) FA.poses[id] = p.scale;
    if (typeof p.x === 'number') FA.shift[id] = p.x + '%';
    if (okPt(p.hand)) FA.hand[id] = p.hand;
    if (okPt(p.hand2)) FA.hand2[id] = p.hand2;
    if (typeof p.y === 'number' && p.y) lift.push(`body .bt-fighter img.posed[data-mid="${id}"] { --pdy: ${p.y}%; }`);
  });
  if (lift.length && W.document && W.document.head) {
    const st = W.document.createElement('style'); st.id = 'eqx-body-place';
    st.textContent = 'body .bt-fighter img.posed { transform: translate(var(--pdx, 0%), var(--pdy, 0%)) scale(var(--pz, 1)); }\n' + lift.join('\n');
    W.document.head.appendChild(st);
  }
  FA.placed = PL ? Object.keys(PL) : []; // tests / the sizes page: which fighters the file touched
})();
