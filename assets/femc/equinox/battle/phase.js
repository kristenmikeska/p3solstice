/* Persona 3: Equinox · a boss's phase change cut-scene (Dec 2 2026; Kat approved demo 151 `mockups/equinox-ideas/battle-phase.html`,
   look D "Now with your art": "the 151 cut scenes look great for now, also ready to go"). Loaded only on femc-battle.html's
   Equinox line (with phase.css and Kat's phase art manifest equinox/battle/art/revamp/phase/index.js, EQX_PHASE) and a no-op unless
   FEMC_GAME_CONFIG.id is 'equinox', so Solstice and practice never see it.
   - When: a monthly boss fight (a full-moon operation: spec.op and spec.boss) whose boss (the op's first group kind) wears art
     EQX_PHASE knows (its p1 slug) and whose next-phase sheet (<p1>-p2, battle/art/shadows/, tools/femc-shadow-poses.py) is in
     FEMC_SHADOW_ART. The first time that boss stands at half its HP or less after a batch of events (battle.js play(), so the
     fight waits while it plays), alive, with someone in the party standing: the cut-scene, once per fight. A boss killed outright
     from above half just dies. Since Dec 13 2026 (Kat: "Yes to deeper boss forms with new moves") the boss also takes its second form
     there (FORMS below: affinities, moves, a gimmick; applied when the cut-scene lands, so skipping or Rush still changes it) and the
     navigator warns about it as the HUD comes back. A boss with a form plays the cut-scene even without its p2 sheet (the art just stays).
   - The cut-scene (the demo's D, in order): the HUD slides away and black bars with red edges close in; the boss's NAME cuts in
     on Kat's slanted banner with the month on the little plate, its close-up face sliding in behind; the banner leaves, the camera
     pushes in and tilts at the boss, her red slash cracks the screen, a flash, the glass falls away as the boss shudders and grows
     into its next form (the p2 sheet's casting frame) with a red aura and two ink doubles splitting off; it speaks one line in the
     jagged bone plate (typed at the game's text speed); the bars leave and the HUD comes back on the boss's p2 idle, outlined red.
     The p2 sheet stays for the rest of the fight.
   - Rush (or battle speed 3x): the banner only, then the boss is in its next form. Reduced motion: no push, shudder, doubles or
     shards; the banner and line just appear; the two big changes crossfade through ink (the demo's rule). Reduce flashes: no
     flashes. Screen shake off: no shake. Enter / Esc / a pad button skips to the end (the art still changes). No sound.
   - Hook (battle.js play(), default-off): `await FemcPhase.check(api)`; api from battle.js phaseApi(): B, BT, spec, foeDef,
     enemyEl(u), reskin(u, slug), preload(slug), frame(u, n), release(u), hideMenu, reduced, calm, shake, short, cps, mark,
     getCtl / setCtl.
   - Debug: window.__eqxPhase(key?) (also on the parent page): in a fight, the next batch of events plays the cut-scene at once on
     the boss (or the first Shadow standing, if the fight has no phase boss), using EQX_PHASE's `key` art when given (e.g. 'sower');
     __eqxPhase(false) clears it. */
(function () {
  'use strict';
  const W = window;
  let cfg = W.FEMC_GAME_CONFIG;
  try { if (!cfg && W.parent !== W) cfg = W.parent.FEMC_GAME_CONFIG; } catch (e) {}
  if (!cfg || cfg.id !== 'equinox' || W.FemcPhase) return;

  const PHB = 'assets/femc/equinox/battle/art/revamp/phase/';
  const FACE_V = 2; // bump when a boss's close-up is re-cut under the same name (2: Horangi remade, Dec 29 2026)
  /* One line each, in the boss's own voice (Dec 2 2026, written for this; none existed). Short, no story, the Equinox dread. */
  const LINES = {
    knock: 'Two knocks. You always open the door in the end.',
    'first-hill': 'Give me something, child, and I’ll let you pass. Just this once.',
    'second-hill': 'The tide doesn’t give back what it takes. Neither do I.',
    'third-hill': 'Can you hear them? Everyone’s talking about you now.',
    'long-table': 'Sit down. There’s a place set for you. There always was.',
    equinox: 'Day and night, even for one breath. Now watch it tip.',
    hill: 'Stand up straight when I’m talking to you.',
    tree: 'Come up into the branches. It’s quiet up here. Nobody comes down.',
    'red-moon': 'Look at me. Keep looking. See how red it gets.',
    sower: 'Everything I plant comes up. Even what you buried.',
    'rotten-rope': 'Hold on tight. I’ll hold on tighter. All the way down.',
    horangi: 'One rice cake, and I won’t eat you. You’re out of rice cakes.'
  };
  const LINE_ANY = 'You thought the clock would wait for you?';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));


  /* ── The second forms (Dec 13 2026; Kat: "Yes to deeper boss forms with new moves.") ──
     Each monthly boss changes how it fights once its cut-scene lands (applyForm, from land(): skipped or not, Rush or not): new
     affinities (only the changed ones are forgotten, so Analyze shows "?" there again), skills, AI, actions a turn, a little more of
     a stat, and one gimmick with its own signature move, always telegraphed (a popup on whoever it's about, a log line and, the first
     time, a navigator line; the form change itself gets one after the cut-scene, nav key `eqxForm_<key>`). The art can be missing:
     the form still changes. engine.js reads D.eqxForms (set below) only for a unit with `eqxForm`, so Solstice and every other
     fight never run any of this. Signature moves carry `eqxFx` (battle.js fxHitKind plays that sheet once Kat's art is cut into
     revamp/skill/, EQUINOX-ART-TODO 77); until then they use the existing element effects.
     Hooks per form (all optional): init(u, X) when applied (no events), turn(u, ev, X) at the start of its turn (after the gimmick's own
     turn hook, e.g. Horangi's `zenith`), hit(u, ev, h, X) after a party hit lands on it, downed(u, ev, X), move(u, ev, X) → a move
     ({ skill, target } or { eqx: true, skill, … } played by special(u, mv, ev, X), which ends its turn) or null for its AI. */
  const D = W.FEMC_BATTLE_DATA;
  const SK = {
    eqx_knock: { name: 'Knock', el: 'none', type: 'special', target: 'self', desc: 'Something knocks on the other side.' },
    eqx_come_in: { eqxFx: 'boss-knock', name: 'Come In', el: 'almighty', type: 'dmg', target: 'all', power: 70, sure: true, desc: 'After the second knock, it comes in.' },
    eqx_overexposure: { eqxFx: 'boss-first-hill', name: 'Overexposure', el: 'light', type: 'dmg', target: 'one', power: 50, desc: 'A flash that leaves one of you lit up for everything else to see.' },
    eqx_undertow: { eqxFx: 'boss-second-hill', name: 'Undertow', el: 'ice', type: 'dmg', target: 'one', power: 46, desc: 'The water takes hold of one of you and pulls them under.' },
    eqx_pile_on: { eqxFx: 'boss-third-hill', name: 'Pile-On', el: 'elec', type: 'dmg', target: 'one', power: 20, multi: [2, 3], desc: 'Everyone at once, at whoever is already hurt.' },
    eqx_second_helping: { eqxFx: 'boss-long-table', name: 'Second Helping', el: 'dark', type: 'dmg', target: 'one', power: 66, desc: 'It eats from one of you and heals by half of it.' },
    eqx_noon_bell: { eqxFx: 'boss-equinox', name: 'Noon Bell', el: 'light', type: 'dmg', target: 'all', power: 40, desc: 'By day: a bell that rings in your teeth.' },
    eqx_midnight_bell: { eqxFx: 'boss-equinox', name: 'Midnight Bell', el: 'dark', type: 'dmg', target: 'one', power: 72, desc: 'By night: one stroke, for one of you.' },
    eqx_stand_up: { eqxFx: 'boss-hill', name: 'Stand Up Straight', el: 'strike', type: 'dmg', target: 'one', power: 54, desc: 'For whoever talked back.' },
    eqx_reach: { name: 'The Branches Reach', el: 'none', type: 'special', target: 'self', desc: 'It picks one of you.' },
    eqx_branches: { eqxFx: 'boss-tree', name: 'Up Into the Branches', el: 'strike', type: 'dmg', target: 'one', power: 48, desc: 'Lifts one of you off the ground and holds them there.' },
    eqx_look_at_me: { eqxFx: 'boss-red-moon', name: 'Look at Me', el: 'almighty', type: 'dmg', target: 'all', power: 100, sure: true, ail: { id: 'fear', chance: 0.3 }, desc: 'When it is all the way red.' },
    eqx_sow: { name: 'Sow', el: 'none', type: 'special', target: 'self', desc: 'It plants something in one of you.' },
    eqx_sprout: { eqxFx: 'boss-sower', name: 'It Comes Up', el: 'almighty', type: 'special', target: 'self', desc: 'What it sowed, coming up through someone hurt.' },
    eqx_pull: { eqxFx: 'boss-rotten-rope', name: 'The Rope Pulls', el: 'almighty', type: 'special', target: 'self', desc: 'Every hit on the Rope pulls on whoever it holds.' },
    eqx_hold_on: { name: 'Hold On Tight', el: 'none', type: 'special', target: 'self', desc: 'It ties itself to one of you.' },
    eqx_eye: { name: 'Hungry', el: 'none', type: 'special', target: 'self', desc: 'It looks at one of you for a long time.' },
    eqx_devour: { eqxFx: 'boss-horangi', name: 'Devour', el: 'strike', type: 'dmg', target: 'one', power: 100, sure: true, desc: 'The one it was looking at.' }
  };
  if (D && D.skills) Object.keys(SK).forEach(k => { if (!D.skills[k]) D.skills[k] = SK[k]; });

  /* Fuuka's lines (D.nav; the Well's own voice: soft, frightened, precise). One for each form change, one for each gimmick's first time. */
  const NAV = {
    eqxForm_knock: ['It’s not behind the door anymore. Listen… when it knocks twice, it comes in. Guard on the second knock.', 'surprised'],
    eqxForm_firstHill: ['That flash… whoever it catches, everything aims at them. If it catches you, Guard. Look away and it loses you.', 'surprised'],
    eqxForm_secondHill: ['The water’s pulling now. If it takes one of you under, knock it down and they’ll come back up. Fast.', 'surprised'],
    eqxForm_thirdHill: ['It’s listening to everything you do now. Whatever hits it, it gets used to. It’s weak to wind as well now. Keep switching.', 'neutral'],
    eqxForm_longTable: ['It set more places. While anyone’s sitting at that table, it keeps eating. Clear the chairs first.', 'surprised'],
    eqxForm_equinox: ['It’s tipping with the clock. By day it’s weak to dark, by night to light. Watch the hand.', 'neutral'],
    eqxForm_hill: ['Don’t talk back to it. It remembers whoever casts a spell at it, and comes for them. Hands and blades… or something sharp. It isn’t standing straight anymore.', 'surprised'],
    eqxForm_tree: ['The fruit’s gone. It’s reaching for you instead. If the branches reach for you, Guard. …It’s dry now. I think it would burn.', 'surprised'],
    eqxForm_redMoon: ['It’s getting redder every turn. When it’s all the way red… Knock it down before then. Make it blink.', 'sad'],
    eqxForm_sower: ['It’s planting things in people. If you’re hurt when it comes up, it comes up through you. Keep everyone above half. And it… it caught fire, a little. Fire!', 'sad'],
    eqxForm_rope: ['It’s tying itself to us. When you hit it, it pulls on whoever it’s holding. Cut it. Slash it, it’s rotten through.', 'surprised'],
    eqxForm_horangi: ['It’s hungry. It looks at one of you before it jumps. Whoever it’s looking at: Guard.', 'sad'],
    eqxKnock2: ['Twice. Guard. Everyone, guard now.', 'surprised'],
    eqxFlash: ['{name}, you’re in the flash! Guard, look away!', 'surprised'],
    eqxFlashOff: ['It lost {name}. Good. Don’t look at it.', 'neutral'],
    eqxHeld: ['{name}’s under! Knock it down, please, knock it down!', 'sad'],
    eqxFree: ['{name}’s up. They’re breathing. Okay.', 'happy'],
    eqxHeard: ['It’s heard that one already. Switch to something else.', 'neutral'],
    eqxTable: ['It’s still eating. Break the chairs!', 'surprised'],
    eqxTip: ['It tipped. The weakness moved with it.', 'neutral'],
    eqxNoted: ['It noted that, {name}. It’ll come for you on its turn. Guard.', 'surprised'],
    eqxReach: ['The branches are reaching for {name}! Guard!', 'surprised'],
    eqxCaught: ['It’s got {name} up in the branches… Hit it, they’ll come down.', 'sad'],
    eqxRed: ['It’s almost all red. Knock it down now, or everyone Guard!', 'surprised'],
    eqxBlink: ['It blinked! The red’s gone… for now.', 'happy'],
    eqxSown: ['It planted something in {name}. Heal them, get them above half before it comes up.', 'sad'],
    eqxRegrow: ['Something you already beat is… coming up again.', 'sad'],
    eqxTied: ['It’s got {name}! Hitting it hurts them too. Cut the rope: slash it!', 'surprised'],
    eqxCut: ['It’s loose! Hit it now!', 'happy'],
    eqxEyed: ['It’s looking at {name}. {name}, Guard!', 'surprised']
  };
  if (D && D.nav) Object.keys(NAV).forEach(k => { if (!D.nav[k]) D.nav[k] = NAV[k]; });

  const PHYS = new Set(['slash', 'strike', 'pierce']);
  const hpPct = p => p.hp / p.maxHp;
  // The forms, by EQX_PHASE key. nav: the form change's line. Levels / parties: well.js D.ops and battle.js SCRIPTS.
  const FORMS = {
    // April (Lv 9). Two knocks, then it comes in: a four-turn rhythm (an ordinary move, Knock, Knock, Come In). Guard on the second.
    knock: {
      nav: 'eqxForm_knock', aff: { light: 'weak', dark: 'null', fire: 'null', slash: 'resist' }, skills: ['lunge', 'e_agi', 'e_maragi', 'e_tarunda'], stats: { ma: 1.08 },
      init(u) { u.eqx.n = 0; },
      move(u, ev, X) {
        const k = u.eqx.n++ % 4;
        if (k === 1 || k === 2) return { eqx: true, skill: 'eqx_knock', n: k };
        if (k === 3) return { skill: 'eqx_come_in' };
        return null;
      },
      special(u, mv, ev, X) {
        X.use(u, 'eqx_knock');
        if (mv.n === 1) { X.status(u, 'KNOCK', 'debuff'); X.msg('Something knocks on the other side. Once.', u); }
        else { X.status(u, 'KNOCK KNOCK', 'debuff', 'eqxKnock2'); X.msg('Twice. Whatever it is, it comes in next.', u); }
        return 0;
      }
    },
    // May (Lv 14). Overexposure every third turn: lights one of you up (they take 30% more, and its single attacks go to them) until
    // they Guard (look away) or two of its turns pass. Electricity now feeds it; light glances off.
    'first-hill': {
      nav: 'eqxForm_firstHill', aff: { dark: 'weak', elec: 'drain', light: 'resist' }, skills: ['e_zionga', 'e_evil_touch', 'e_mazionga', 'e_evil_smile'], stats: { ag: 1.08 },
      init(u) { u.eqx.n = 0; },
      death(u, ev, X) { const m = u.eqx.mark && X.A.U(u.eqx.mark); X.unmark(m); u.eqx.mark = null; },
      turn(u, ev, X) {
        const m = u.eqx.mark && X.A.U(u.eqx.mark);
        if (!m) return;
        if (m.dead || m.guard || --u.eqx.markT <= 0) {
          X.unmark(m);
          if (!m.dead) { X.status(m, 'LOOKED AWAY', 'buff', m.guard ? 'eqxFlashOff' : null, { name: m.name }); }
          u.eqx.mark = null;
        }
      },
      move(u, ev, X) {
        if (!u.eqx.mark && u.eqx.n++ % 3 === 2) { const t = X.pickOpen(); if (t) return { eqx: true, skill: 'eqx_overexposure', target: t.id }; }
        const m = u.eqx.mark && X.A.U(u.eqx.mark);
        if (m && !m.dead) { const s = X.A.pick(['e_zionga', 'e_zionga', 'e_evil_touch']); return { skill: s, target: m.id }; }
        return null;
      },
      special(u, mv, ev, X) {
        const t = X.A.U(mv.target), downs = X.A.useSkill(u, 'eqx_overexposure', mv.target, ev);
        if (t && !t.dead) {
          u.eqx.mark = t.id; u.eqx.markT = 2; t.eqxLit = t.dmgTaken === undefined ? null : t.dmgTaken; t.dmgTaken = (t.dmgTaken || 1) * 1.3;
          X.status(t, 'IN THE FLASH', 'debuff', 'eqxFlash', { name: t.name });
        }
        return downs;
      }
    },
    // June (Lv 19). Undertow every third turn (never while someone is under): Bound for two turns and drowning (8% a turn, never below
    // 1 HP) until the Tide is knocked Down, which lets them up at once. A Guard makes it miss its grab.
    'second-hill': {
      nav: 'eqxForm_secondHill', aff: { elec: 'weak', ice: 'drain', fire: 'resist', wind: 'resist' }, skills: ['e_bufudyne', 'e_mabufula', 'e_rakunda'], stats: { ma: 1.06 },
      init(u) { u.eqx.n = 0; },
      turn(u, ev, X) {
        const h = u.eqx.held && X.A.U(u.eqx.held);
        if (!h) return;
        if (h.dead || !h.ail || h.ail.id !== 'bind') { u.eqx.held = null; return; }
        X.chip(u, h, 0.06, 'ice'); X.msg(`${h.name} is still under the water.`, u);
      },
      downed(u, ev, X) {
        const h = u.eqx.held && X.A.U(u.eqx.held);
        u.eqx.held = null;
        if (h && !h.dead && h.ail && h.ail.id === 'bind') { X.A.cure(h, ['bind'], ev, u); X.status(h, 'SURFACED', 'buff', 'eqxFree', { name: h.name }); }
      },
      move(u, ev, X) {
        if (u.eqx.held || u.eqx.n++ % 3 !== 1) return null;
        const t = X.A.pick(X.A.alive(X.A.party())); return t ? { eqx: true, skill: 'eqx_undertow', target: t.id } : null;
      },
      special(u, mv, ev, X) {
        const t = X.A.U(mv.target);
        if (t && t.guard) { X.use(u, 'eqx_undertow'); X.msg(`The water closes on ${t.name} and finds nothing to hold. They were braced.`, u); X.status(t, 'BRACED', 'buff'); return 0; }
        const downs = X.A.useSkill(u, 'eqx_undertow', mv.target, ev);
        if (t && !t.dead && !(t.nullAil || []).includes('bind')) {
          t.ail = { id: 'bind', t: 2 }; ev.push({ t: 'ail', src: u.id, tgt: t.id, id: 'bind', turns: 2 });
          u.eqx.held = t.id; X.status(t, 'PULLED UNDER', 'debuff', 'eqxHeld', { name: t.name });
        }
        return downs;
      }
    },
    // July (Lv 24). It gets used to things: at the start of its turn the element that hit it last becomes Resist (the one before goes
    // back to normal). Fire and now wind are its weaknesses, so alternate. New move: Pile-On (several hits on whoever is lowest).
    'third-hill': {
      nav: 'eqxForm_thirdHill', aff: { fire: 'weak', wind: 'weak', strike: 'resist', dark: 'null' }, skills: ['eqx_pile_on', 'e_agilao', 'e_mazionga', 'e_ominous'], stats: {},
      hit(u, ev, h) { if (h.amount > 0 && h.sk && h.sk.el && h.sk.el !== 'almighty' && h.sk.el !== 'none') u.eqx.last = h.sk.el; },
      turn(u, ev, X) {
        const el = u.eqx.last; u.eqx.last = null;
        if (!el || el === u.eqx.heard || ['null', 'drain', 'repel'].includes(u.eqx.base[el])) return;
        if (u.eqx.heard) u.aff[u.eqx.heard] = u.eqx.base[u.eqx.heard] || 'normal';
        u.aff[el] = 'resist'; u.eqx.heard = el; X.A.learn(u, el);
        const nm = ((D.elements || {})[el] || {}).name || el;
        X.status(u, `HEARD IT: ${String(nm).toUpperCase()}`, 'debuff', 'eqxHeard'); X.msg(`Everyone’s heard that one. It shrugs off ${String(nm).toLowerCase()} now.`, u);
      },
      move(u, ev, X) { const t = X.lowest(); return t && X.A.R() < 0.3 ? { skill: 'eqx_pile_on', target: t.id } : null; }
    },
    // August (Lv 29). The wheel stops. It sets two more places (Empty Chairs come back) and, while anyone sits at the table, heals 6%
    // at the start of its turn. Second Helping every other turn: dark damage to one, half of it healed. Pierce gets in now.
    'long-table': {
      nav: 'eqxForm_longTable', aff: { elec: 'weak', pierce: 'weak', wind: 'resist', light: 'null', dark: 'null' }, skills: ['e_mazionga', 'e_magarula'], ai: 'random', stats: {},
      init(u) { u.eqx.n = 0; u.eqx.seated = false; },
      turn(u, ev, X) {
        if (!u.eqx.seated) {
          u.eqx.seated = true;
          const chairs = X.A.alive(X.A.foes()).filter(f => f.eqxChair || f.kind === 'maiden').length;
          if (chairs < 2) X.summon(u, Array(2 - chairs).fill('maiden@' + Math.max(1, u.lvl - 2)), 'Empty Chair', 'A PLACE SET FOR YOU', 'There always was', 'eqxTable', f => { f.eqxChair = true; });
        }
        if (u.down) return;
        if (X.A.alive(X.A.foes()).some(f => f !== u && (f.eqxChair || f.kind === 'maiden')) && u.hp < u.maxHp) {
          X.A.heal(u, u, u.maxHp * 0.06, ev); X.status(u, 'STILL EATING', 'debuff', 'eqxTable');
        }
      },
      move(u, ev, X) { if (u.eqx.n++ % 2 === 0) { const t = X.A.pick(X.A.alive(X.A.party())); if (t) return { eqx: true, skill: 'eqx_second_helping', target: t.id }; } return null; },
      special(u, mv, ev, X) {
        const t = X.A.U(mv.target), hp0 = t ? t.hp : 0, downs = X.A.useSkill(u, 'eqx_second_helping', mv.target, ev);
        const got = t ? Math.max(0, hp0 - t.hp) : 0;
        if (got > 0 && !u.dead) X.A.heal(u, u, got * 0.5, ev);
        return downs;
      }
    },
    // September (Lv 33). It tips with the Clock: by day weak to dark (light nulled) and rings the Noon Bell (light, everyone); by night
    // weak to light (dark nulled) and rings the Midnight Bell (dark, one). With no Clock it tips every turn. Both shown as known.
    equinox: {
      nav: 'eqxForm_equinox', aff: { ice: 'resist', elec: 'resist' }, skills: ['e_mazionga', 'e_diarama', 'e_tarukaja'], ai: 'random', stats: { ma: 1.05 },
      init(u, X) { u.eqx.n = 0; X.tip(u, X.isDay(u), true); },
      turn(u, ev, X) {
        u.eqx.n++;
        const day = X.isDay(u);
        if (day !== u.eqx.day) { X.tip(u, day); X.status(u, day ? 'DAY · DARK GETS IN' : 'NIGHT · LIGHT GETS IN', 'debuff', u.eqx.n > 1 ? 'eqxTip' : null); }
      },
      move(u, ev, X) {
        if (X.A.R() < 0.35) { const s = u.eqx.day ? 'eqx_noon_bell' : 'eqx_midnight_bell'; const t = X.lowest(); return { skill: s, target: t && t.id }; }
        if (u.hp < u.maxHp * 0.35 && !u.eqx.healed && X.A.R() < 0.5) { u.eqx.healed = true; return { skill: 'e_diarama', target: u.id }; }
        return { skill: X.A.R() < 0.6 ? 'e_mazionga' : 'e_tarukaja', target: u.id };
      }
    },
    // October (Lv 37). Don't talk back: whoever hits it with a spell is Noted, and at the start of its turn it strikes each of them
    // (Stand Up Straight; a Guard halves it). A Down shuts it up (the notes are dropped). Physical hits are never noted; pierce is
    // now a weakness beside ice.
    hill: {
      nav: 'eqxForm_hill', aff: { ice: 'weak', pierce: 'weak', strike: 'resist', fire: 'resist' }, skills: ['e_herculean', 'e_kill_rush', 'e_heat_wave', 'power_charge', 'e_tarukaja'], stats: {},
      init(u) { u.eqx.noted = []; },
      hit(u, ev, h, X) {
        // a spell: a skill paid for with SP that isn't physical (Attack, weapon elements and HP skills never count)
        if (!(h.amount > 0) || !h.src || h.src.dead || PHYS.has(h.sk.el) || h.sk.el === 'almighty' || !(h.sk.cost && h.sk.cost.sp)) return;
        if (u.eqx.noted.includes(h.src.id)) return;
        u.eqx.noted.push(h.src.id); X.status(h.src, 'NOTED', 'debuff', 'eqxNoted', { name: h.src.name });
      },
      downed(u) { u.eqx.noted = []; },
      turn(u, ev, X) {
        const list = u.eqx.noted.map(id => X.A.U(id)).filter(p => p && !p.dead); u.eqx.noted = [];
        if (u.down || !list.length) return;
        X.msg('“Stand up straight when I’m talking to you.”', u);
        list.forEach(p => { if (!p.dead && !u.dead) X.A.useSkill(u, 'eqx_stand_up', p.id, ev); });
        X.A.check();
      }
    },
    // November (Lv 42). Bare branches: the effigies' shield is gone for good, and it burns now. Every third turn it reaches for one of
    // you (The Branches Reach, which is its whole turn); at its next turn, unless they Guarded, Up Into the Branches lifts them (damage,
    // Bound for two turns). Still two actions a turn.
    tree: {
      nav: 'eqxForm_tree', aff: { light: 'weak', fire: 'weak', dark: 'null', elec: 'resist' }, skills: ['e_megidola', 'e_mazionga', 'e_mabufula', 'e_evil_smile'], ai: 'random', gimmick: null, stats: {},
      init(u) { u.eqx.n = 0; },
      turn(u, ev, X) {
        const t = u.eqx.reach && X.A.U(u.eqx.reach); u.eqx.reach = null;
        if (!t || t.dead) return;
        if (t.guard) { X.status(t, 'SLIPPED FREE', 'buff'); X.msg(`The branches close on nothing. ${t.name} was braced.`, u); return; }
        X.A.useSkill(u, 'eqx_branches', t.id, ev);
        if (!t.dead && !(t.nullAil || []).includes('bind') && !(t.ail && t.ail.id === 'bind')) { t.ail = { id: 'bind', t: 2 }; ev.push({ t: 'ail', src: u.id, tgt: t.id, id: 'bind', turns: 2 }); X.status(t, 'IN THE BRANCHES', 'debuff', 'eqxCaught', { name: t.name }); }
        X.A.check();
      },
      move(u, ev, X) {
        if (u.acted || u.eqx.reach || u.eqx.n++ % 3 !== 1) return null;
        const t = X.pickOpen(); return t ? { eqx: true, skill: 'eqx_reach', target: t.id } : null;
      },
      special(u, mv, ev, X) {
        const t = X.A.U(mv.target); X.use(u, 'eqx_reach');
        if (t) { u.eqx.reach = t.id; X.status(t, 'THE BRANCHES REACH', 'debuff', 'eqxReach', { name: t.name }); X.msg(`The branches turn toward ${t.name}.`, u); }
        return 0;
      }
    },
    // December (Lv 47). Keep looking: it goes one shade redder each turn (Magic +8% a shade); at the third it casts Look at Me
    // (Almighty on everyone, may frighten) and starts again. A Down makes it blink: back to no shades. Megidolaon is gone from its kit.
    'red-moon': {
      nav: 'eqxForm_redMoon', aff: { light: 'weak', dark: 'null', fire: 'resist', ice: 'resist', elec: 'resist', wind: 'resist' }, skills: ['e_maragion', 'e_megidola', 'e_evil_smile'], stats: {},
      init(u) { u.eqx.red = 0; u.eqx.ma0 = u.ma; },
      turn(u, ev, X) {
        if (u.down) return;
        u.eqx.red = Math.min(3, u.eqx.red + 1); u.ma = u.eqx.ma0 * (1 + 0.08 * u.eqx.red);
        X.status(u, u.eqx.red >= 3 ? 'ALL THE WAY RED' : `RED ×${u.eqx.red}`, 'debuff', u.eqx.red === 2 ? 'eqxRed' : null);
      },
      downed(u, ev, X) { if (u.eqx.red > 0) { u.eqx.red = 0; u.ma = u.eqx.ma0; X.status(u, 'IT BLINKED', 'buff', 'eqxBlink'); } },
      move(u) { if (u.eqx.red >= 3) { u.eqx.red = 0; return { skill: 'eqx_look_at_me' }; } return null; }
    },
    // January (Lv 49). Sow every third turn: a seed in one of you. At its next turn the seed comes up through them if they're below half
    // HP (35% of their max, never below 1), or withers if they're at half or more. Once, a Harvester you beat comes up again. And the
    // field caught: fire is its first weakness.
    sower: {
      nav: 'eqxForm_sower', aff: { fire: 'weak', light: 'null', dark: 'null', ice: 'resist', elec: 'resist', wind: 'resist' }, skills: ['e_megidola', 'e_evil_smile', 'e_ziodyne', 'e_bufudyne'], stats: { en: 1.08 },
      init(u) { u.eqx.n = 0; u.eqx.regrown = 0; },
      turn(u, ev, X) {
        const s = u.eqx.seed && X.A.U(u.eqx.seed); u.eqx.seed = null;
        if (s && !s.dead) {
          if (hpPct(s) >= 0.5) { X.status(s, 'THE SEED WITHERED', 'buff'); X.msg(`Nothing comes up in ${s.name}. It couldn’t find a way in.`, u); }
          else { X.msg(`It comes up through ${s.name}.`, u); X.chip(u, s, 0.35, 'almighty', null, 'eqx_sprout'); X.status(s, 'IT CAME UP', 'debuff'); }
        }
        if (!u.eqx.regrown && X.A.foes().some(f => f.dead && f.kind === 'wn_harvester') && X.A.alive(X.A.foes()).filter(f => f.kind === 'wn_harvester').length < 2) {
          u.eqx.regrown = 1;
          const dead = X.A.foes().find(f => f.dead && f.kind === 'wn_harvester');
          X.summon(u, ['wn_harvester@' + (dead ? dead.lvl : u.lvl - 3)], dead ? dead.name : null, 'IT COMES UP AGAIN', 'Something you buried', 'eqxRegrow');
        }
      },
      move(u, ev, X) {
        if (u.eqx.seed || u.eqx.n++ % 3 !== 1) return null;
        const t = X.A.pick(X.A.alive(X.A.party())); return t ? { eqx: true, skill: 'eqx_sow', target: t.id } : null;
      },
      special(u, mv, ev, X) {
        const t = X.A.U(mv.target); X.use(u, 'eqx_sow');
        if (t && !t.dead) { u.eqx.seed = t.id; X.status(t, 'SOWN', 'debuff', 'eqxSown', { name: t.name }); X.msg(`It presses something into ${t.name}’s skin. It’s already rooting.`, u); }
        return 0;
      }
    },
    // February (Lv 53). Hold On Tight every third turn: ties itself to one of you; while tied, every hit on the Rope pulls 30% of its
    // damage out of them too (never below 1 HP). A slash hit cuts the tie (slash is now a weakness: it's rotten through); so does their
    // falling, or three of its turns.
    'rotten-rope': {
      nav: 'eqxForm_rope', aff: { light: 'weak', slash: 'weak', dark: 'null', elec: 'resist', ice: 'resist' }, skills: ['e_megidola', 'e_mazionga', 'e_mabufula', 'e_matarunda'], stats: {},
      init(u) { u.eqx.n = 0; },
      hit(u, ev, h, X) {
        const t = u.eqx.tied && X.A.U(u.eqx.tied);
        if (!t) return;
        if (t.dead) { u.eqx.tied = null; return; }
        if (h.sk && h.sk.el === 'slash' && h.amount > 0) { u.eqx.tied = null; X.status(u, 'CUT LOOSE', 'buff', 'eqxCut'); X.msg(`The rope parts. ${t.name} is free.`, u); return; }
        if (h.amount > 0) X.chip(u, t, 0, 'almighty', Math.round(h.amount * 0.3), 'eqx_pull');
      },
      turn(u, ev, X) { if (u.eqx.tied && --u.eqx.tiedT <= 0) { const t = X.A.U(u.eqx.tied); u.eqx.tied = null; if (t && !t.dead) X.status(t, 'LET GO', 'buff'); } },
      move(u, ev, X) {
        if (u.eqx.tied || u.eqx.n++ % 3 !== 1) return null;
        const t = X.A.pick(X.A.alive(X.A.party())); return t ? { eqx: true, skill: 'eqx_hold_on', target: t.id } : null;
      },
      special(u, mv, ev, X) {
        const t = X.A.U(mv.target); X.use(u, 'eqx_hold_on');
        if (t && !t.dead) { u.eqx.tied = t.id; u.eqx.tiedT = 3; X.status(t, 'TIED', 'debuff', 'eqxTied', { name: t.name }); X.msg(`The rope loops round ${t.name} and pulls tight.`, u); }
        return 0;
      }
    },
    // March (Lv 58; its `zenith` phases at 66% / 33% stay as they were). Hungry: every third turn it eyes the one with the least HP (its
    // whole turn); on its next turn it Devours them (heavy, sure to hit) unless they Guarded, then misses. Its other moves are its own.
    horangi: {
      nav: 'eqxForm_horangi', stats: {},
      init(u) { u.eqx.n = 0; },
      move(u, ev, X) {
        if (u.acted) return null;
        const e = u.eqx.eyed && X.A.U(u.eqx.eyed);
        if (e) { u.eqx.eyed = null; if (!e.dead) return { eqx: true, skill: 'eqx_devour', target: e.id }; }
        if (u.eqx.n++ % 3 === 1) { const t = X.lowest(); if (t) return { eqx: true, skill: 'eqx_eye', target: t.id }; }
        return null;
      },
      special(u, mv, ev, X) {
        const t = X.A.U(mv.target);
        if (mv.skill === 'eqx_eye') { X.use(u, 'eqx_eye'); if (t) { u.eqx.eyed = t.id; X.status(t, 'EYED', 'debuff', 'eqxEyed', { name: t.name }); X.msg(`Horangi looks at ${t.name} for a long time.`, u); } return 0; }
        if (!t || t.dead) return 0;
        if (t.guard) { X.use(u, 'eqx_devour'); X.status(t, 'BRACED', 'buff'); X.msg(`It can’t get its teeth in. ${t.name} was braced.`, u); return 0; }
        return X.A.useSkill(u, 'eqx_devour', t.id, ev);
      }
    }
  };
  /* Equinox Act VI (well.js, the Sky's guardians, only on an Act VI night): D.eqxFormsExtra { forms, lines, skills } adds more
     second forms, keyed by a Shadow's own `eqxPhaseKey` (their art is reused, so EQX_PHASE doesn't know their slugs). Unset: nothing. */
  if (D && D.eqxFormsExtra) {
    Object.keys(D.eqxFormsExtra.forms || {}).forEach(k => { if (!FORMS[k]) FORMS[k] = D.eqxFormsExtra.forms[k]; });
    Object.keys(D.eqxFormsExtra.lines || {}).forEach(k => { if (!LINES[k]) LINES[k] = D.eqxFormsExtra.lines[k]; });
    Object.keys(D.eqxFormsExtra.skills || {}).forEach(k => { if (D.skills && !D.skills[k]) D.skills[k] = D.eqxFormsExtra.skills[k]; });
  }

  /* The helpers a form gets (X), built per battle from the engine's api (A). */
  function helpers(S, A) {
    const X = { A, S };
    let evq = null; // the events list of the hook running now
    X.bind = ev => { evq = ev; return X; };
    X.status = (t, label, cls, nav, vars) => { if (evq && t) evq.push(Object.assign({ t: 'status', tgt: t.id, label, cls: cls || 'debuff' }, nav ? { nav, navVars: vars || {} } : {})); };
    X.msg = (text, src) => { if (evq) evq.push({ t: 'msg', text, src: src && src.id }); };
    X.use = (u, id) => { const s = A.skillOf(id) || {}; if (evq) evq.push({ t: 'use', src: u.id, skill: id, name: s.name || id, el: 'none', tgts: [] }); };
    X.lowest = () => A.alive(A.party()).sort((a, b) => hpPct(a) - hpPct(b))[0] || null;
    X.pickOpen = () => { const all = A.alive(A.party()), open = all.filter(p => !p.ghost); return A.pick(open.length ? open : all) || null; };
    X.unmark = p => { if (p && 'eqxLit' in p) { if (p.eqxLit == null) delete p.dmgTaken; else p.dmgTaken = p.eqxLit; delete p.eqxLit; } };
    // Damage straight to one of the party, never below 1 HP: a share of max HP (pct), or a fixed amount. A Guard halves it.
    X.chip = (src, t, pct, el, fixed, skill) => {
      if (!t || t.dead || !evq) return;
      const amt = Math.max(1, Math.min(t.hp - 1, Math.round((fixed != null ? fixed : t.maxHp * pct) * (t.guard ? 0.5 : 1))));
      if (t.hp <= 1 || amt <= 0) return;
      t.hp -= amt; evq.push(Object.assign({ t: 'hit', src: src.id, tgt: t.id, el: el || 'almighty', aff: 'normal', amount: amt, hp: t.hp, maxHp: t.maxHp }, skill ? { skill } : {}));
    };
    X.summon = (u, kinds, name, word, sub, nav, each) => {
      const ids = kinds.map(k => { const e = A.makeEnemy(k, 'e' + S.uid++, 0); if (name) e.name = name; if (each) each(e); S.units.push(e); return e.id; });
      if (ids.length && evq) evq.push({ t: 'summon', src: u.id, ids, kind: u.kind, word, sub, nav });
    };
    // The Equinox's day and night: the live Clock's field when there is one, else it tips every turn.
    X.isDay = u => { try { const c = W.FemcClock && W.FemcClock.live; if (c && typeof c.day === 'boolean') return c.day; } catch (e) {} return (u.eqx.n || 0) % 2 === 0; };
    X.tip = (u, day, quiet) => {
      u.eqx.day = day;
      Object.assign(u.aff, day ? { dark: 'weak', light: 'null' } : { light: 'weak', dark: 'null' });
      A.learn(u, 'light'); A.learn(u, 'dark'); // the navigator reads it off the dial: both always shown
    };
    return X;
  }

  /* Puts a boss into its second form (from the cut-scene's land(), or a sim). B: the engine's battle; u: the boss; key: EQX_PHASE key. */
  function applyForm(B, u, key) {
    const f = FORMS[key];
    if (!f || !u || u.dead || u.eqxForm) return false;
    u.eqx = {};
    if (f.aff) {
      const next = Object.assign({}, f.aff), kn = B.S && B.S.known && B.S.known[u.kind];
      if (kn) Object.keys(kn).forEach(el => { if ((u.aff[el] || 'normal') !== (next[el] || 'normal')) delete kn[el]; });
      u.aff = next; u.eqx.base = Object.assign({}, next);
    }
    if (f.skills) u.skills = f.skills.slice();
    if (f.ai) u.ai = f.ai;
    if ('gimmick' in f) u.gimmick = f.gimmick;
    if (f.acts) u.acts = f.acts;
    Object.entries(f.stats || {}).forEach(([k, m]) => { if (typeof u[k] === 'number') u[k] *= m; });
    u.charged = false;
    u.eqxForm = key;
    const x = forms.cur && forms.cur.S === B.S ? forms.cur.X : null;
    if (f.init) f.init(u, x || helpers(B.S, { learn: (v, el) => { const k = B.S.known[v.kind] || (B.S.known[v.kind] = {}); k[el] = true; } }).bind(null));
    return true;
  }
  const forms = { cur: null };
  if (D) D.eqxForms = {
    attach(S, A) {
      const X = helpers(S, A); forms.cur = { S, X };
      return {
        move(u, ev) { const f = FORMS[u.eqxForm]; if (!f || !f.move) return null; try { return f.move(u, ev, X.bind(ev)) || null; } catch (e) { return null; } },
        special(u, mv, ev) { const f = FORMS[u.eqxForm]; try { return (f && f.special ? f.special(u, mv, ev, X.bind(ev)) : 0) || 0; } catch (e) { return 0; } },
        hook(u, name, orig) {
          const f = FORMS[u.eqxForm], own = f && f[name];
          if (!own) return orig || null;
          return (v, ev, h) => {
            if (orig) orig(v, ev, h);
            try { X.bind(ev); if (name === 'hit') own(v, ev, h, X); else own(v, ev, X); } catch (e) {}
          };
        }
      };
    }
  };

  const seen = new WeakMap(); // battle object → { done, u, key, p2 }
  let force = null, busy = false;

  function keyOfSlug(slug) { const PH = W.EQX_PHASE; if (!PH || !slug) return null; return Object.keys(PH.bosses).find(k => PH.bosses[k].p1 === slug) || null; }
  function plan(api) {
    const PH = W.EQX_PHASE, SA = W.FEMC_SHADOW_ART || {}, spec = api.spec, B = api.B;
    if (!PH || !spec || spec.reaper) return null;
    const k0 = String((spec.group || [])[0] || '').split('@')[0];
    // New Game+'s descent (descent.js, Dec 23 2026): its guardians are map fights (no op), marked `descentPhase` on their Shadow.
    if (!(spec.op && spec.boss) && !((D.enemies[k0] || {}).descentPhase)) return null;
    const u = B.foes().find(f => f.kind === k0); if (!u) return null;
    const d = api.foeDef(u) || {}, key = d.eqxPhaseKey || keyOfSlug(d.img); // eqxPhaseKey: Act VI's Sky guardians (well.js)
    if (!key) return null;
    const p2 = PH.bosses[key] && SA[PH.bosses[key].p2] ? PH.bosses[key].p2 : null;
    if (!p2 && !FORMS[key]) return null; // Dec 13: a boss with a second form changes even before its next-phase art exists
    return { u, key, p2 };
  }

  async function check(api) {
    if (busy || !api || !api.B || !api.BT) return;
    let st = seen.get(api.B);
    if (!st) {
      st = { done: false, plan: null };
      try { st.plan = plan(api); } catch (e) { st.plan = null; }
      if (st.plan) api.preload(st.plan.p2);
      seen.set(api.B, st);
    }
    if (force) {
      const PH = W.EQX_PHASE || { bosses: {} }, SA = W.FEMC_SHADOW_ART || {};
      const u = (st.plan && !st.plan.u.dead && st.plan.u) || api.B.foes().find(f => !f.dead);
      const key = typeof force === 'string' && PH.bosses[force] ? force : st.plan ? st.plan.key : keyOfSlug((api.foeDef(u) || {}).img);
      force = null;
      if (!u) return;
      const p2 = key && PH.bosses[key] && SA[PH.bosses[key].p2] ? PH.bosses[key].p2 : null;
      if (p2) api.preload(p2);
      st.done = true;
      await play(api, { u, key, p2 });
      return;
    }
    // Act VI (Dec 18 2026): the Answer changes on its own phases (well.js sky_answer, u.ansPh), not at half HP
    const ans = api.B.foes().find(f => f.kind === 'sg_answer' && !f.dead);
    if (ans) { await answerArt(api, ans, st); return; }
    if (st.done || !st.plan) return;
    const u = st.plan.u;
    if (u.dead || u.hp > u.maxHp * 0.5) return;
    if (!api.B.party().some(p => !p.dead)) return;
    if (api.B.foes().every(f => f.dead)) return;
    st.done = true;
    await play(api, st.plan);
  }

  /* Act VI's last fight (Dec 18 2026, Act VI art S6C40-42, S6B6): phase 2 (u.ansPh 2, its three wishes) plays the cut-scene into
     eqx-sky-answer-p2; phase 3 swaps in -p3 with no cut-scene (the story's beat carries it); once Eclipse is up (D.eclipseNow) the
     field's backdrop becomes the Summit in eclipse. Each happens once a fight; art that isn't there is skipped. */
  async function answerArt(api, u, st) {
    const SA = W.FEMC_SHADOW_ART || {}, ph = u.ansPh || 1;
    if (ph >= 2 && !st.ans2) {
      st.ans2 = st.done = true;
      const p2 = SA['eqx-sky-answer-p2'] ? 'eqx-sky-answer-p2' : null;
      if (p2) api.preload(p2);
      await play(api, { u, key: 'sky-answer', p2 });
    }
    if (ph >= 3 && !st.ans3) {
      st.ans3 = true;
      if (SA['eqx-sky-answer-p3'] && api.reskin(u, 'eqx-sky-answer-p3')) api.release(u);
    }
    if (D && D.eclipseNow && !st.ecl) {
      st.ecl = true;
      const bg = api.BT.root && api.BT.root.querySelector('.bt-bg');
      if (bg) bg.style.backgroundImage = "url('assets/femc/bg/eqx-sky-summit-eclipse.webp')";
    }
  }

  /* ── The cut-scene ── */
  function play(api, P) {
    return new Promise(resolve => {
      busy = true;
      const PH = W.EQX_PHASE || { bosses: {}, faces: {}, shards: [] }, info = (P.key && PH.bosses[P.key]) || {};
      const root = api.BT.root, el = api.enemyEl(P.u), rm = !!api.reduced, calm = !!api.calm, short = !!api.short;
      const SH = 'assets/femc/battle/art/shadows/';
      const castSlug = P.p2 ? P.p2 + '-pose-3' : null;
      const line = LINES[P.key] || LINE_ANY, name = P.u.name || info.name || '';
      const hasFace = !!(P.key && PH.faces && PH.faces[P.key]);
      try { api.hideMenu && api.hideMenu(); } catch (e) {}
      api.mark && api.mark('eqx-phase');

      // the overlay
      const ov = document.createElement('div');
      ov.className = 'eqx-ph' + (rm ? ' rm' : '') + (calm ? ' calm' : '');
      ov.setAttribute('aria-hidden', 'true');
      ov.innerHTML = `<div class="cb t"></div><div class="cb b"></div>
        <img class="face" alt="" src="${hasFace ? `${PHB}faces/${P.key}.webp?v=${FACE_V}` : 'data:,'}">
        <div class="ban"><img class="bart" alt="" src="${PHB}banner.webp"><span class="nm2">${esc(name)}</span><span class="sub"><img alt="" src="${PHB}sub.webp"><b>${esc(info.month || '')}</b></span></div>
        <img class="crack" alt="" src="${PHB}crack.webp"><div class="shards"></div>
        <div class="say2"><span class="who">${esc(name)}</span><p></p></div>
        <i class="flash"></i><i class="xf"></i>`;
      document.body.appendChild(ov);
      const $ = s => ov.querySelector(s);
      // a long name ("The Tree by the Well") shrinks to fit the banner's band
      try { const n = $('.nm2'), room = $('.ban').offsetWidth * .58; if (room && n.scrollWidth > room) n.style.fontSize = (parseFloat(getComputedStyle(n).fontSize) * room / n.scrollWidth).toFixed(1) + 'px'; } catch (e) {}
      // the live region: the line for screen readers
      try { const lg = api.BT.log; if (lg) lg.textContent = `${name}: “${line}”`; } catch (e) {}

      // the camera's pivot: the boss
      const r0 = root.getBoundingClientRect(), eb = el ? el.getBoundingClientRect() : null;
      const keepOrigin = root.style.transformOrigin;
      if (eb) root.style.transformOrigin = `${Math.round(eb.left + eb.width / 2 - r0.left)}px ${Math.round(eb.top + eb.height / 2 - r0.top)}px`;
      root.classList.add('eqx-ph-on'); if (rm) root.classList.add('eqx-ph-rm');
      let extras = [];
      if (el) {
        el.classList.add('eqx-ph-boss');
        const pic = el.querySelector('.sh-pic');
        if (pic) {
          pic.insertAdjacentHTML('afterbegin', `<i class="eqx-ph-aura"></i>${castSlug && !rm && !short ? `<img class="eqx-ph-gh g1" alt="" src="${SH}${castSlug}.webp"><img class="eqx-ph-gh g2" alt="" src="${SH}${castSlug}.webp">` : ''}`);
          extras = [...pic.querySelectorAll('.eqx-ph-aura, .eqx-ph-gh')];
        }
      }

      const timers = [];
      let typer = 0, over = false;
      const later = (fn, ms) => { timers.push(setTimeout(() => { if (!over) fn(); }, ms)); };
      const restart = (n, c) => { n.classList.remove(c); void n.offsetWidth; n.classList.add(c); };
      const flash = red => { if (calm) return; const f = $('.flash'); f.className = 'flash' + (red ? ' red' : ''); restart(f, 'go'); };
      const shake = () => { if (rm || !api.shake) return; restart(ov, 'shake'); };
      const xfade = fn => { $('.xf').animate([{ opacity: 0 }, { opacity: 1, offset: .45 }, { opacity: 1, offset: .55 }, { opacity: 0 }], { duration: 700 }); later(fn, 330); };
      const hud = on => { root.classList.toggle('eqx-ph-hud', on); ov.classList.toggle('bars', on); };
      const toP2Cast = () => { if (P.p2 && api.reskin(P.u, P.p2)) api.frame(P.u, 3); };
      const shards = () => {
        const box = $('.shards'); box.innerHTML = '';
        if (rm) return;
        (PH.shards || []).forEach((wh, i) => {
          const im = document.createElement('img'); im.className = 'shard'; im.alt = ''; im.src = `${PHB}shard-${i}.webp`;
          im.style.width = (wh[0] / 400 * 13).toFixed(1) + 'cqh'; box.appendChild(im);
          const x = 14 + i * 13 + (i % 2 ? 3 : -2), y = 78 - x * .62, dx = (i % 2 ? 1 : -1) * (4 + i * 1.5), r = (i % 2 ? 1 : -1) * (160 + i * 50);
          im.animate([{ opacity: 1, transform: `translate(${x}cqw,${y}cqh) rotate(0deg) scale(.6)` },
            { opacity: 1, transform: `translate(${x + dx * .3}cqw,${y - 6}cqh) rotate(${r * .2}deg) scale(1)`, offset: .18 },
            { opacity: 0, transform: `translate(${x + dx}cqw,112cqh) rotate(${r}deg) scale(1)` }],
            { duration: 1300 + i * 120, delay: i * 50, easing: 'cubic-bezier(.45,0,.8,.6)', fill: 'forwards' });
        });
      };
      const type = () => {
        const p = $('.say2 p'), cps = api.cps;
        if (rm || !cps) { p.textContent = line; return; }
        let i = 0; const per = Math.max(1, Math.round(cps / 30));
        typer = setInterval(() => { i = Math.min(line.length, i + per); p.textContent = line.slice(0, i); if (i >= line.length) clearInterval(typer); }, 1000 / 30);
      };
      // the end state, whether reached in order or skipped to: the next form, HUD back
      let landed = false, formed = null;
      const land = () => {
        if (landed) return; landed = true;
        clearInterval(typer);
        $('.say2').classList.remove('on'); $('.ban').className = 'ban'; $('.face').className = 'face';
        hud(false); root.classList.remove('eqx-ph-cs');
        if (el) { el.classList.remove('eqx-ph-shud', 'eqx-ph-grow'); if (P.p2) el.classList.add('eqx-ph-p2'); }
        if (P.p2) { api.reskin(P.u, P.p2); api.release(P.u); }
        // the second form (Dec 13): its affinities, moves and gimmick, the moment it lands
        if (P.key && FORMS[P.key] && !P.u.dead) { try { if (applyForm(api.B, P.u, P.key)) { formed = FORMS[P.key].nav; api.paint && api.paint(P.u); } } catch (e) {} }
      };
      const prevCtl = api.getCtl();
      function finish() {
        if (over) return; over = true;
        timers.forEach(clearTimeout); clearInterval(typer);
        land();
        // give the camera time to come back before the overlay goes
        setTimeout(() => {
          ov.remove(); extras.forEach(x => x.remove());
          root.classList.remove('eqx-ph-on', 'eqx-ph-rm', 'eqx-ph-hud', 'eqx-ph-cs'); root.style.transformOrigin = keepOrigin;
          if (el) el.classList.remove('eqx-ph-boss');
          busy = false;
          api.setCtl(prevCtl && prevCtl.kind !== 'cinematic' ? prevCtl : null);
          if (formed && api.nav) { try { api.nav(formed); } catch (e) {} } // the navigator's warning for the new form
          resolve();
        }, rm ? 50 : 650);
      }
      const skip = () => { if (landed) return; if (!rm && !calm) flash(true); finish(); };
      api.setCtl({ kind: 'cinematic', move() {}, pick: skip, back: skip });

      if (short) {
        // Rush / 3x: the banner only, then the next form
        if (rm) xfade(() => hud(true)); else hud(true);
        later(() => { $('.ban').className = 'ban go'; if (hasFace) $('.face').className = 'face go'; }, rm ? 400 : 250);
        later(() => { if (rm) xfade(land); else { land(); flash(true); } }, rm ? 2400 : 2550);
        later(finish, rm ? 2900 : 2700);
        return;
      }
      if (!rm) {
        hud(true);
        later(() => { $('.ban').className = 'ban go'; if (hasFace) $('.face').className = 'face go'; }, 250);
        later(() => { $('.ban').className = 'ban'; $('.face').className = 'face'; root.classList.add('eqx-ph-cs'); }, 2550);
        later(() => { $('.crack').className = 'crack go'; shake(); }, 3050);
        later(() => { toP2Cast(); if (el) el.classList.add('eqx-ph-shud', 'eqx-ph-grow'); flash(false); shards(); $('.crack').className = 'crack go out'; }, 3350);
        later(() => { if (el) el.classList.remove('eqx-ph-shud'); }, 4550);
        later(() => { $('.say2').classList.add('on'); type(); }, 4800);
        later(() => { land(); flash(true); }, 7900);
        later(finish, 8000);
      } else {
        xfade(() => hud(true));
        later(() => { $('.ban').className = 'ban go'; if (hasFace) $('.face').className = 'face go'; }, 400);
        later(() => { $('.ban').className = 'ban'; $('.face').className = 'face'; xfade(() => { root.classList.add('eqx-ph-cs'); toP2Cast(); if (el) el.classList.add('eqx-ph-grow'); }); }, 2400);
        later(() => { $('.crack').className = 'crack go'; }, 2900);
        later(() => { $('.say2').classList.add('on'); type(); }, 3400);
        later(() => { $('.crack').className = 'crack go out'; }, 3600);
        later(() => xfade(land), 5600);
        later(finish, 6300);
      }
    });
  }

  W.FemcPhase = { check, LINES, FORMS, form: applyForm };
  const dbg = k => { force = k === false ? null : (k || true); return force ? 'The cut-scene plays after the next action.' : 'cleared'; };
  W.__eqxPhase = dbg;
  try { if (W.parent !== W) W.parent.__eqxPhase = dbg; } catch (e) {}
})();
