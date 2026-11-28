/* Persona 3: Equinox · Echoes (2026-11-27; EQUINOX-TECH.md "Equinox Echoes", EQUINOX-ART-WIRING 32, EQUINOX-PLAN "A new Echo set").
   Loaded only inside Equinox, right after assets/femc/battle/echoes.js: femc-equinox-game.html (after its art index
   equinox/art/echoes/index.js) and femc-battle.html's second Equinox document.write (same pair). It does nothing unless
   FEMC_GAME_CONFIG.id is 'equinox' (this page's or, in the battle frame, its parent's), so Solstice and practice never change.

   What it does: FemcEchoes.swap() replaces Solstice's sets in place with Equinox's one set of twelve (plan: Solstice's sets
   don't carry over, and an import brings no Echoes), so Shuffle Time (build.js), the Well's loot (tartarus.js), fusion, the
   Compendium, the Personas tab and the milestones all read these. Never add these ids to Solstice's ECHOES.
     - The set: Korean house gods and the animals of the old stories. Levels 4–53, one Echo per arcana (12 arcana), so the
       fusion chart steps past arcana with no Echo (swap `fill`); the same arcana fuses into nothing (one Echo each).
     - Skills: two existing skills + its own signature (ids ec_eqx_*, registered only here), within echoes.js's balance lines
       (audit() passes). The engine has no money / drop passive, so Eopsin's "wealth of the house" is SP regen.
     - The Shaggy Dog (sapsalgae): Koromaru's rule, never shown hurt; no weakness, nothing in its words about harm.
     - Gift: Gotgam after the first full moon (gift id 'eqx-starter'; an Equinox save that got Solstice's starter before this
       file existed loses that Echo, since es() drops ids it doesn't know, and gets this one).
     - Milestone: the whole set (id 'eqx:set': 10 plumes + a ★5 card + the House Gods Title, `eqx-tt-house`, Nov 27). The +1 plume per registered Echo is
       Elizabeth's claim as in Solstice ('echo:<id>').
     - Art: Kat's two transparent sheets cut by `python3 tools/femc-echoes.py equinox cut …` into equinox/art/echoes/<id>.webp,
       listed in equinox/art/echoes/index.js (FEMC_EQX_ECHO_ART, FEMC_EQX_ECHO_ART_V). The card faces are tinted blood red. */
(() => {
  const W = window;
  let cfg = W.FEMC_GAME_CONFIG;
  try { if (!cfg && W.parent !== W) cfg = W.parent.FEMC_GAME_CONFIG; } catch (err) {}
  const X = W.FemcEchoes, D = W.FEMC_BATTLE_DATA;
  if (!X || !D || !X.swap || !cfg || cfg.id !== 'equinox') return;
  const sig = X.sig, ECHOES = [];
  const e = (...a) => { ECHOES.push(X.make(...a)); };

  // e(id, name, native, set, arcana, lvl, aff, passive [name, desc, fx], [skill, skill 3 levels later, signature 6 later], myth, lore, standin, look)
  e('gotgam', 'Gotgam', '곶감', 'equinox', 'Fool', 4, { light: 'resist', fire: 'weak' }, ['Hung Up to Dry', 'A little more evasion (+3).', { evade: 3 }],
    ['dia', 'patra', sig('ec_eqx_dried_sweet', { name: 'Scarier Than a Tiger', el: 'light', type: 'dmg', target: 'one', power: 48, cost: { sp: 6 }, ail: { id: 'fear', chance: 0.15 }, desc: 'The one thing the tiger is afraid of. Light damage to one foe; may Fear it.' })],
    'A dried persimmon. In the folk tale a tiger outside the window hears a mother hush her crying child with "here, a gotgam", and runs, sure that a gotgam must be something more fearsome than a tiger.',
    'Small, wrinkled and sweet. Something out there is terrified of it.', null,
    'a round wrinkled dried persimmon creature with a sly grin, tiny arms, a string of little dried persimmons across it, standing on a coiled straw rope');
  e('dukkeobi', 'Dukkeobi', '두꺼비', 'equinox', 'Temperance', 7, { ice: 'resist', elec: 'weak' }, ['Plugged Jar', 'Regains 2% HP each turn.', { hpRegen: 0.02 }],
    ['bufu', 'dia', sig('ec_eqx_plug_the_jar', { name: 'Plug the Jar', el: 'heal', type: 'heal', target: 'allies', power: 32, cost: { sp: 10 }, desc: 'It sits in the crack so the water stays in. Restores some HP to the party.' })],
    'The toad of Kongjwi and Patjwi: told to fill a cracked water jar, the kind stepdaughter is helped by a toad that crawls in and plugs the hole with its own back. Toads keep a house lucky.',
    'It sat in the crack so she wouldn’t have to keep pouring.', null,
    'a fat warty toad in a red scarf sitting inside a cracked earthen water jar, water splashing over the rim, gold lines along the cracks');
  e('kkachi', 'Kkachi', '까치', 'equinox', 'Lovers', 10, { wind: 'resist', elec: 'weak' }, ['A Debt Repaid', 'Her crit chance on a Down or ailing foe +5%.', { critIf: 5 }],
    ['garu', 'marin_karin', sig('ec_eqx_bell_toll', { name: 'Three Bells', el: 'wind', type: 'dmg', target: 'rand', power: 17, multi: [3, 3], cost: { sp: 10 }, desc: 'It rings the temple bell three times to pay back a kindness. Wind damage to random foes, three times.' })],
    'The magpie that rang a mountain temple’s bell at dawn to repay the scholar who saved its chicks; magpies also make the bridge across the Milky Way so the Weaver and the Cowherd can meet once a year.',
    'It always pays back a kindness, one way or another.', null,
    'a black and white magpie with wings spread, a small gold bell in its beak, red ribbons trailing, three more magpies flying above');
  e('daltokki', 'Daltokki', '달토끼', 'equinox', 'Moon', 14, { ice: 'resist', light: 'resist', fire: 'weak' }, ['Pounding All Night', 'Regains 2 SP each turn.', { spRegen: 2 }],
    ['bufu', 'media', sig('ec_eqx_moon_mortar', { name: 'Moon Mortar', el: 'light', type: 'dmg', target: 'all', power: 34, cost: { sp: 12 }, partyHeal: 0.04, desc: 'The pestle comes down and the moon rings. Light damage to all foes; the party heals a little.' })],
    'The rabbit on the moon, pounding rice cakes with a mortar and pestle under the cinnamon tree; on Chuseok, people look up at the full moon to find it.',
    'Busy all night, every night, up where everyone can see.', null,
    'a white rabbit in red and white robes pounding rice cakes with a wooden pestle in a stone mortar, a red full moon behind it, a dish of white rice cakes');
  e('munsin', 'Munsin', '문신', 'equinox', 'Chariot', 18, { strike: 'resist', pierce: 'resist', wind: 'weak' }, ['Shut the Gate', 'Guarding restores a little more HP.', { guardHeal: 0.04 }],
    ['sonic_punch', 'rakukaja', sig('ec_eqx_door_guard', { name: 'Gate Guard', el: 'strike', type: 'dmg', target: 'one', power: 64, cost: { hp: 9 }, debuffOnHit: 'atk', desc: 'Nothing gets past the door he keeps. Medium strike damage to one foe; lowers its attack.' })],
    'The gate gods painted on the two leaves of a house’s front doors, armoured generals who turn away bad luck and wandering spirits before they can cross the threshold.',
    'He stands in the doorway, and that is the end of the argument.', null,
    'an armoured Korean general with a long glaive standing between two open wooden gate doors painted with charms');
  e('sapsalgae', 'Sapsalgae', '삽살개', 'equinox', 'Strength', 22, { dark: 'resist' }, ['Bark at the Dark', 'Her crit chance +4%.', { critUp: 4 }],
    ['daybreak', 'tarukaja', sig('ec_eqx_ghost_chaser', { name: 'Ghost Chaser', el: 'light', type: 'dmg', target: 'one', power: 70, cost: { sp: 9 }, ail: { id: 'fear', chance: 0.15 }, desc: 'One bark and whatever was in the dark runs. Medium light damage to one foe; may Fear it.' })],
    'The shaggy Korean dog whose name is said to mean "the dog that chases away ghosts". Kept by houses and temples, it was believed to drive off evil spirits with its bark.',
    'All fur and bravery. It barks, and the dark backs off.', null,
    'a big shaggy white and grey dog barking up at a curl of smoke, bells and a red cloth tied at its collar, standing firm');
  e('teoju', 'Teoju', '터주', 'equinox', 'Empress', 26, { strike: 'resist', wind: 'weak' }, ['The Ground Holds', 'Regains 3% HP each turn.', { hpRegen: 0.03 }],
    ['heat_wave', 'diarama', sig('ec_eqx_house_site', { name: 'House Site', el: 'strike', type: 'dmg', target: 'one', power: 74, cost: { hp: 10 }, partyHeal: 0.04, desc: 'The ground under the house holds everyone up. Heavy strike damage to one foe; the party heals a little.' })],
    'The goddess of the house site, the land a house stands on. Families kept a jar of rice for her in the yard, wrapped in a straw cone, and renewed it every autumn.',
    'She is the ground under the floor. She has never once let it drop.', null,
    'a calm goddess in a straw cone cloak and white hanbok holding a jar of rice, her skirt spreading into roots and earth');
  e('byeoljubu', 'Byeoljubu', '별주부', 'equinox', 'Hermit', 31, { ice: 'resist', elec: 'weak' }, ['Sweet Talk', 'Her ailments land a little more often.', { ailUp: 0.06 }],
    ['bufula', 'bewitch', sig('ec_eqx_dragon_palace', { name: 'Under the Sea', el: 'ice', type: 'dmg', target: 'one', power: 72, cost: { sp: 10 }, ail: { id: 'disorient', chance: 0.2 }, desc: 'He talks you all the way down to the Dragon King’s palace. Heavy ice damage to one foe; may Disorient it.' })],
    'The turtle official of the pansori Sugungga, sent up from the Dragon King’s undersea palace to talk a rabbit into coming back down with him.',
    'Very polite, very patient, and very good at getting people to follow him.', null,
    'a dignified sea turtle in red court robes and a black official’s hat reading a scroll, riding a curling wave');
  e('eopsin', 'Eopsin', '업신', 'equinox', 'Fortune', 36, { pierce: 'resist', ice: 'weak' }, ['Full Storehouse', 'Regains 3 SP each turn.', { spRegen: 3 }],
    ['waning_moon', 'marakunda', sig('ec_eqx_storehouse', { name: 'Full Storehouse', el: 'dark', type: 'dmg', target: 'all', power: 44, cost: { sp: 16 }, partyHeal: 0.04, desc: 'Coiled round the rice jars, the house never goes hungry. Dark damage to all foes; the party heals a little.' })],
    'The god of a household’s wealth, often a serpent living in the storehouse. As long as it stays, the family prospers; if it leaves, the luck leaves with it.',
    'As long as it stays, there is always enough.', null,
    'a long red and white serpent woman coiled around a rice jar and burlap sacks of rice, a gold pin in her long hair');
  e('jowangshin', 'Jowangshin', '조왕신', 'equinox', 'Judgement', 41, { fire: 'resist', ice: 'weak' }, ['Kitchen Fire Kept', 'Her Theurgy starts each battle at 8.', { thStart: 8 }],
    ['agilao', 'mediarama', sig('ec_eqx_report', { name: 'Up the Chimney', el: 'fire', type: 'dmg', target: 'all', power: 52, cost: { sp: 18 }, desc: 'She goes up with the smoke and tells heaven everything. Medium fire damage to all foes.' })],
    'The goddess of the kitchen hearth, given a bowl of clean water by the stove each morning; at the year’s end she rises to heaven to report what the household did.',
    'She sees everything that happens in the kitchen, and she writes it down.', null,
    'a graceful woman in a white hanbok sitting by a clay kitchen stove with a lidded pot, a bowl of water, red flames curling up around her, a book in her hand');
  e('cheuksin', 'Cheuksin', '측신', 'equinox', 'Devil', 47, { dark: 'resist', light: 'weak' }, ['Counting Hair', 'Her attacks deal more to a foe with an ailment (+8%).', { ailDmg: 0.08 }],
    ['evil_smile', 'mudoon', sig('ec_eqx_counted_hair', { name: 'Lose Count', el: 'dark', type: 'dmg', target: 'one', power: 86, cost: { sp: 14 }, ail: { id: 'distress', chance: 0.2 }, desc: 'She counts her long hair, and you had better not make her lose her place. Heavy dark damage to one foe; may Distress it.' })],
    'The goddess of the outhouse, a moody spirit who sits counting the strands of her very long hair; people coughed before going in so as not to startle her.',
    'Knock first. Always knock first.', null,
    'a pale woman with extremely long dark hair sitting in an old wooden outhouse doorway, counting strands of her hair, one hand reaching out');
  e('seongju', 'Seongju', '성주', 'equinox', 'Emperor', 53, { strike: 'resist', fire: 'resist', elec: 'weak' }, ['Under One Roof', 'A little more evasion (+5).', { evade: 5 }],
    ['marakukaja', 'landslide', sig('ec_eqx_ridge_beam', { name: 'Ridge Beam', el: 'almighty', type: 'dmg', target: 'all', power: 56, cost: { sp: 24 }, partyBuff: ['def'], desc: 'The beam that holds the whole house up. Almighty damage to all foes; the party’s defense rises.' })],
    'The lord of the house, the highest of the household gods, who lives in the ridge beam and guards the family and everything under its roof.',
    'The house stands because he does.', null,
    'a tall lordly man in pale robes and a black gat hat leaning against a great wooden pillar under a tiled roof, holding a paper lantern, rope and paper charms on the pillar');

  /* The set's title (Nov 27 2026; the Solstice sets give ec-tt-mirror and the rest, echoes-ui.js): Equinox's own look, pushed
     into cosmetics.js's ITEMS like echoes-ui.js does (pool: false, only this milestone gives it). This file loads before
     cosmetics.js on the game page, so it waits for it; cosmetics.js builds its title colours once, so the rule is written here
     too. The battle frame has no cosmetics (milestones are paid on the game page). */
  const TITLE = 'eqx-tt-house';
  const addTitle = () => {
    const C = W.FemcCosmetics; if (!C || !Array.isArray(C.ITEMS) || !C.byId) return false;
    if (!C.byId(TITLE)) C.ITEMS.push({ id: TITLE, kind: 'title', name: 'House Gods Title', r: 'UR', desc: 'Oxblood under the ridge beam, on black. The Equinox Echoes reward.', pool: false, title: ['#c8243a', '#0a0304'] });
    if (W.document && !W.document.getElementById('eqx-ec-title')) { const st = W.document.createElement('style'); st.id = 'eqx-ec-title'; st.textContent = `:root[data-titletheme="${TITLE}"] .g-title{background:#c8243a}:root[data-titletheme="${TITLE}"] .g-title::before{background:#0a0304}`; (W.document.head || W.document.documentElement).appendChild(st); }
    return true;
  };
  if (!addTitle() && W.document && W.document.addEventListener) W.document.addEventListener('DOMContentLoaded', addTitle, { once: true });

  X.swap({
    sets: { equinox: { name: 'Equinox', myth: 'House gods and old tales', color: '#c8243a', blurb: 'The gods of a Korean house and the animals of its old stories: the gate, the kitchen, the storehouse, the moon.' } },
    order: ['equinox'], first: [], echoes: ECHOES, fill: true,
    gifts: [{ id: 'eqx-starter', echo: 'gotgam', why: 'After the first full moon', ok: s => (((s.ops || {}).cleared) || []).length >= 1 }],
    milestones: api => [{ id: 'eqx:set', kind: 'set', name: 'Equinox · House gods and old tales', ids: api.collectable().map(x => x.id), reward: { plumes: 10, card: 5, cos: TITLE } }],
    art: { dir: 'assets/femc/equinox/art/echoes/', list: () => W.FEMC_EQX_ECHO_ART, v: () => W.FEMC_EQX_ECHO_ART_V },
    look: { bg: '#170608', band: 'rgba(22,5,7,.84)', lock1: '#1e080b', lock2: '#2a0c10' }
  });
})();
