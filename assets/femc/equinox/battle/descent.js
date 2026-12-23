/* Persona 3: Equinox · New Game+'s deeper descent (Dec 23 2026; EQUINOX-NGPLUS-PLAN.md §4-5 and §9, Kat: "let's start a deeper new
   game plus because that is super important", "I trust your picks and educated decisions"). Loaded after well.js in both the
   battle frame (femc-battle.html's Equinox line) and the life sim (femc-equinox-game.html: Shadows and floors only, for the
   Compendium and the Velvet Trials). Returns at once unless FEMC_GAME_CONFIG.id is 'equinox', so Solstice never runs it.

   Shape (Kat's picks): three blocks below the Well's bottom and one last floor, internal floors 314-481 (labels B233F-B400F,
   config.js dungeon.floor and floorLabel below): The Drowned Floors 314-366 (regulars Lv 60-74, guardian Lv 75), The Wrong
   House 367-421 (73-87, 88), The Clockworks 422-480 (86-99, 99), The Nadir 481 (the superboss, Lv 105, alone). Floors are
   `secret` + `ngp` + `descent`, so tartarus.js owns their stairs and gates them through floorOpen (one hook line there →
   FemcDescent.floorOpen). The way in: a hatch (a hidden-room node, secret 'hatch', always shown) on the first floor of every
   Well block once the descent is open; it drops the party to B233F (battle.js's 'monad' route: the first `secret` floor).
   Opening (story, New Game+ only: request.ngp > 0): by the night's date, never the calendar's floor caps (so the Sky's caps never
   leak): drowned 12/25, wronghouse 1/22, clockworks 2/7, nadir 2/23 (checked against the story days, full moons, trips and the
   act-six window; data/calendar.js ngpDescent keeps a copy for the life sim). Act VI nights (3/7+) count as past all of them.
   Practice: once this browser has an Equinox clear (kg-femc-equinox-clears) or window.__descentOpen = true.
   Teleport: each block's first floor and one partway down are gates (tartarus.js gates(): once stood on, this year).
   Rewards: Velvet Plumes the first time each part is reached in a year (save.tt.dsc), guardians and the superboss through
   tartarus.js's own loot (ngp: ★5 cards, 3 plumes); the battle save's eqxDscBeat keeps every descent boss ever beaten (carried
   by New Game+; the life sim's ngplus.js reads it for the title and the sign-out book's keepsake).
   Art: every picture has a fallback until Kat's art batch 110 is cut (EQUINOX-TECH.md "New Game+ descent" lists the wiring):
     backdrops → the borrowed Well block's (4 / 2 / 5 / 8); walk layers → that block's set (walk.js blockOf asks walkKey(): a
     block's own EQX_WELL_LAYERS[id] once it exists, else '4' / '2' / '5'; on a borrowed set the walk skips events art and the
     title card); new Shadows → an existing Shadow's art (ART() checked at load: own slug `eqx-dsc-<name>` when cut);
     guardians → the borrowed blocks' guardians' art; the superboss → Horangi's art with a dark grade (--sb-tint).
   Extras (plan §5, Kat's picks): the stalker remembers (eqxLinger: a floor lingered on last year brings the Mother sooner,
   every Equinox floor in New Game+), burdens (request.eqx.burdens, picked in the life sim's ngplus.js), reflection rematches
   (a room on descent floors: the party's reflections together, darker), the one that got away deeper (grudge.js's grudge waits
   down here), navigator lines and scenes (data/descent-text.js, written in the existing voices; never shown outside the game).
   Test hooks: window.FemcDescent { floorOpen, walkKey, open, DATES, BLOCKS, play(c, floor, id), text }, window.__descentOpen,
   window.__descentDate = 'M/D' (pretend the night is this date), window.__dscEvent = '<event id>' (forces it on the next event room). */
(function () {
  'use strict';
  const W = window;
  let CFG = W.FEMC_GAME_CONFIG;
  try { if (!CFG && W.parent !== W) CFG = W.parent.FEMC_GAME_CONFIG; } catch (e) {}
  const D = W.FEMC_BATTLE_DATA;
  if (!D || !CFG || CFG.id !== 'equinox' || W.FemcDescent) return;
  const E = D.enemies, P = D.progression, TT = W.FemcTartarus;
  const BATTLE = /femc-battle/.test(String((W.location && W.location.pathname) || ''));
  const BG = 'assets/femc/bg/';
  const T = () => W.FEMC_EQX_DESCENT_TEXT || { scenes: {}, events: [], nav: { fuuka: {}, chenle: {} }, superAsk: {}, superLines: {} };
  const ART = () => W.FEMC_SHADOW_ART || {};
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  const pick = (R, a) => a[Math.floor(R() * a.length)];

  /* ══════════ The night ══════════ */
  const HO0 = (() => { try { const B = W.parent !== W ? W.parent.FemcBridge : null, h = B && B.handoff && B.handoff(); return h || null; } catch (e) { return null; } })();
  const REQ = (HO0 && HO0.request) || null;
  const EQ = (REQ && REQ.eqx) || {};
  const PREV = EQ.prev || null;
  const ord = md => { const [m, d] = String(md).split('/').map(Number); return (m >= 4 ? m - 4 : m + 8) * 100 + d; };
  const DATES = { drowned: '12/25', wronghouse: '1/22', clockworks: '2/7', nadir: '2/23' };
  const clears = () => { try { return JSON.parse(localStorage.getItem((CFG && CFG.clearsKey) || 'kg-femc-equinox-clears') || '[]') || []; } catch (e) { return []; } };
  // Does this night have the descent at all (its floors are added only then)?
  const ON = (() => {
    if (!BATTLE) return true; // the life sim: floors for the Compendium / Trials catalogue only
    if (typeof W.__descentOpen === 'boolean') return W.__descentOpen;
    if (REQ) return (+REQ.ngp || 0) > 0;
    return clears().length > 0;
  })();
  function nightMd(c) {
    if (typeof W.__descentDate === 'string') return W.__descentDate;
    const h = (c && c.HO) || HO0; return (h && h.date && h.date.md) || null;
  }
  function lateYear(c) { const h = (c && c.HO) || HO0, iso = String((h && h.date && h.date.iso) || ''); return iso >= '2011-03-07'; }
  function partOpen(c, id) {
    const h = c && c.HO;
    if (!h && typeof W.__descentDate !== 'string') return ON; // practice
    if (h && !((+h.request.ngp || 0) > 0)) return false;
    if (lateYear(c)) return true;
    const md = nightMd(c); return !!md && ord(md) >= ord(DATES[id]);
  }
  const runId = c => (c && c.HO && c.HO.request && c.HO.request.run) || 'practice';
  // `if` conditions in descent-text.js: prev-end-x, prev-max-id, prev-rom-id, prev-extra, rom-id (romancing now), team-id; '!' negates
  function cond(s, team) {
    if (!s) return true;
    const neg = s[0] === '!', k = neg ? s.slice(1) : s;
    let v = false;
    const p = PREV || {};
    if (k.startsWith('prev-end-')) v = (p.end || 'none') === k.slice(9) || (k === 'prev-end-equinox' && (p.end === 'held' || p.end === 'turning'));
    else if (k.startsWith('prev-max-')) v = (p.max || []).includes(k.slice(9));
    else if (k.startsWith('prev-rom-')) v = (p.romance || []).includes(k.slice(9));
    else if (k === 'prev-extra') v = !!p.extra;
    else if (k.startsWith('rom-')) v = (EQ.rom || []).includes(k.slice(4));
    else if (k.startsWith('team-')) v = !!team && team.includes(k.slice(5));
    return neg ? !v : v;
  }

  /* ══════════ Shadows (always defined: the Compendium and the Trials need them on both pages) ══════════ */
  const S = (lvl, k = {}) => ({ lvl, hp: Math.round((26 + lvl * 13.5) * (k.hp || 1)), st: +(4 + lvl * 0.95 * (k.st || 1)).toFixed(1), ma: +(4 + lvl * 0.95 * (k.ma || 1)).toFixed(1),
    en: +(3 + lvl * 0.7 * (k.en || 1)).toFixed(1), ag: +(4 + lvl * 0.8 * (k.ag || 1)).toFixed(1), lu: +(3 + lvl * 0.5 * (k.lu || 1)).toFixed(1) });
  const IMMUNE = ['charm', 'fear', 'bind', 'freeze', 'shock', 'poison', 'distress'];
  const NG = { hp: 3, atk: 2, guardHp: 6, guardAtk: 2.3, bossHp: 3, bossAtk: 2.8 }; // climb.js's balance (its sim set them)
  const scale = (o, hp, atk) => Object.assign(o, { hp: Math.round(o.hp * hp), st: +(o.st * atk).toFixed(1), ma: +(o.ma * atk).toFixed(1) });
  const imgOf = (own, base) => (ART()[own] ? own : (E[base] || {}).img);
  // A regular: its own art once cut (eqx-dsc-<slug>), else its base's, a little smaller.
  const kin = (base, lvl, name, note, o) => {
    const b = E[base] || E.maya || {}, st = S(lvl, Object.assign({ hp: 1.45, st: 1.1, ma: 1.12, en: 1.12, ag: 1.05 }, o.k || {}));
    const own = o.own && ART()[o.own];
    return Object.assign(scale(st, NG.hp, NG.atk), {
      name, arcana: b.arcana || 'Moon', aff: o.aff, skills: o.skills, ai: o.ai || 'random', img: own ? o.own : b.img, svg: b.svg, idle: b.idle || 'breathe',
      h: own ? (o.h || 240) : Math.round((b.h || 240) * (o.size || 0.85)), exp: Math.round(P.expFor(lvl) * 2.5), yen: P.yenFor(lvl) * 2, drop: o.drop || 'monad_sand',
      alloutResist: 0.5, story: false, boss: false, descent: true, note });
  };
  Object.assign(E, {
    // The Drowned Floors
    dsc_floater: kin('wn_net', 60, 'Floater', 'It drifts face down at the height of a head, and turns over when you pass.',
      { own: 'eqx-dsc-floater', aff: { elec: 'weak', ice: 'drain', fire: 'resist', dark: 'null' }, skills: ['e_bufudyne', 'e_mabufula', 'e_rakunda', 'e_marin_karin'], k: { ma: 1.2 } }),
    dsc_tidemark: kin('tide_shadow', 62, 'Tidemark', 'The line the water reached, peeled off the wall. It wants everything below it.',
      { own: 'eqx-dsc-tidemark', aff: { wind: 'weak', ice: 'resist', strike: 'resist', light: 'null' }, skills: ['e_marakunda', 'e_bufudyne', 'e_power_slash', 'e_mabufula'], k: { en: 1.25 } }),
    dsc_dr_net: kin('wn_net', 64, 'The Drowned Net', 'A net that came up heavy every time. Nobody looked at what was in it.',
      { aff: { fire: 'weak', slash: 'resist', ice: 'null' }, skills: ['e_herculean', 'e_mabufula', 'e_rakunda', 'e_power_slash'], k: { st: 1.25 }, size: 0.95 }),
    dsc_dr_diver: kin('pesce', 66, 'Pale Diver', 'It went down for something and stayed. Its eyes are open.',
      { aff: { elec: 'weak', ice: 'resist', dark: 'resist' }, skills: ['e_bufudyne', 'e_mediarama', 'e_mabufula', 'e_evil_smile'], ai: 'healer', k: { ma: 1.2 } }),
    // The Wrong House
    dsc_guest: kin('wn_mask', 73, 'The Extra Guest', 'There is always one more at the table than anyone invited. It has your seat.',
      { own: 'eqx-dsc-guest', aff: { light: 'weak', dark: 'null', fire: 'resist', ice: 'resist' }, skills: ['e_evil_smile', 'e_megidola', 'e_maragion', 'e_ominous'], ai: 'exploit', k: { ag: 1.25 } }),
    dsc_portrait: kin('wn_audience', 75, 'Family Portrait', 'Everyone in the frame is smiling at the same thing, just behind you.',
      { own: 'eqx-dsc-portrait', aff: { pierce: 'weak', dark: 'resist', elec: 'resist' }, skills: ['e_marin_karin', 'e_mazionga', 'e_matarunda', 'e_ziodyne'], k: { ma: 1.25 } }),
    dsc_wh_rules: kin('wn_uniform', 77, 'House Rules', 'A list on the fridge that gets longer while you read it. Rule one is your name.',
      { aff: { fire: 'weak', strike: 'resist', dark: 'null' }, skills: ['e_masukunda', 'e_mazionga', 'e_herculean', 'e_rakukaja'], k: { en: 1.3, hp: 1.5 } }),
    dsc_wh_table: kin('table', 79, 'The Long Table', 'Set for a house of twelve. The plates are still warm. Nobody has eaten.',
      { aff: { ice: 'weak', fire: 'resist', slash: 'resist' }, skills: ['e_power_slash', 'e_heat_wave', 'e_maragion', 'e_tarukaja'], ai: 'weakest', k: { st: 1.25 }, size: 0.95 }),
    // The Clockworks
    dsc_pendulum: kin('wn_harvester', 86, 'Pendulum', 'It swings the same way every time. You will still be standing there when it comes back.',
      { own: 'eqx-dsc-pendulum', aff: { elec: 'weak', slash: 'resist', pierce: 'resist', light: 'null' }, skills: ['e_vorpal', 'e_heat_wave', 'e_herculean', 'e_matarunda'], k: { st: 1.3, ag: 0.9 } }),
    dsc_cuckoo: kin('sx_twelve', 87, 'Cuckoo', 'It comes out on the hour and calls a name. Then another. It has a long list.',
      { own: 'eqx-dsc-cuckoo', aff: { wind: 'weak', dark: 'null', fire: 'resist' }, skills: ['e_magarula', 'e_garula', 'e_evil_smile', 'e_megidola'], ai: 'exploit', k: { ag: 1.35 } }),
    dsc_cw_pilgrim: kin('wn_pilgrim', 89, 'Late Pilgrim', 'It set out on time. It has been setting out on time for a very long while.',
      { aff: { ice: 'weak', fire: 'resist', strike: 'resist' }, skills: ['e_kill_rush', 'e_maragion', 'e_tarukaja', 'e_herculean'], k: { st: 1.2, hp: 1.55 } }),
    dsc_cw_fruit: kin('wn_fruit', 91, 'Overripe', 'Everything here fell when its time came, and kept on falling.',
      { aff: { fire: 'weak', ice: 'resist', dark: 'resist' }, skills: ['e_mabufula', 'e_mediarama', 'e_marin_karin', 'e_megidola'], ai: 'healer', k: { ma: 1.25 } })
  });
  // Guardians: an older guardian's art (its own once cut), a second form at half HP (phase.js, `descentPhase` + eqxPhaseKey).
  const guard = (base, own, lvl, name, note, o) => {
    const b = E[base] || {};
    return Object.assign(scale(S(lvl, Object.assign({ hp: 3.6, st: 1.15, ma: 1.15, en: 1.22, ag: 1.06 }, o.k || {})), NG.guardHp, NG.guardAtk), {
      name, arcana: b.arcana || 'Moon', aff: Object.assign({ light: 'null', dark: 'null' }, o.aff), skills: o.skills, ai: 'exploit', img: imgOf(own, base), svg: b.svg, idle: b.idle || 'breathe',
      h: Math.round((b.h || 260) * 1.15), phoneK: 0.65, exp: Math.round(P.expFor(lvl) * 10), yen: P.yenFor(lvl) * 12, drop: 'guardian_crest', dropChance: 1, cls: 'guardian', guardian: true,
      ailImmune: ['charm', 'fear', 'bind', 'freeze'], alloutResist: 0.6, story: false, descent: true, descentPhase: true, eqxPhaseKey: o.key, note });
  };
  Object.assign(E, {
    dsc_g_highwater: guard('wg_slack_water', 'eqx-dsc-highwater', 75, 'The High Water', 'The highest the water ever came, standing up to see how much higher it can go.',
      { key: 'dsc-highwater', aff: { elec: 'weak', ice: 'drain', fire: 'resist' }, skills: ['e_bufudyne', 'e_mabufula', 'e_marakunda', 'e_megidola', 'e_rakunda'] }),
    dsc_g_host: guard('wg_latch', 'eqx-dsc-host', 88, 'The Host', 'It has kept a place for you. It has kept every place for you. Sit down.',
      { key: 'dsc-host', aff: { light: 'weak', fire: 'resist', strike: 'resist', dark: 'null' }, skills: ['e_maragion', 'e_evil_smile', 'e_ominous', 'e_megidola', 'e_tarukaja'] }),
    dsc_g_hour: guard('wg_roll_call', 'eqx-dsc-hour', 99, 'The Hour Hand', 'It points at you. It has always pointed at you. It only now came round.',
      { key: 'dsc-hour', aff: { wind: 'weak', slash: 'resist', pierce: 'resist', elec: 'resist' }, skills: ['e_vorpal', 'e_herculean', 'e_magarula', 'e_megidola', 'e_matarunda'] })
  });
  // The superboss (Lv 105; engine.js gimmick 'zenith': phases at 66% / 33%, an escort each from climb.js's hills when loaded).
  (() => {
    const lvl = 105, own = ART()['eqx-dsc-climber'];
    const hill = k => (E[k] ? [k] : []);
    E.dsc_super = Object.assign(scale(S(lvl, { hp: 11.5, st: 1.32, ma: 1.24, en: 1.34, ag: 1.2, lu: 1.3 }), NG.bossHp, NG.bossAtk), {
      name: 'The One Who Climbed', arcana: 'Sun', aff: { fire: 'weak', ice: 'resist', strike: 'resist', light: 'null', dark: 'null' },
      skills: ['e_herculean', 'e_kill_rush', 'e_vorpal', 'e_megidola', 'e_evil_smile', 'e_tarukaja'], ai: 'exploit', acts: 2, gimmick: 'zenith',
      phases: [
        { at: 0.66, summon: hill('zn_hill_s'), aff: { ice: 'weak', fire: 'resist', strike: 'resist', slash: 'resist', light: 'null', dark: 'null' },
          skills: ['e_herculean', 'e_vorpal', 'e_megidola', 'e_mabufula', 'e_marakunda', 'e_tarukaja'], line: null, img: own ? 'eqx-dsc-climber-2' : null },
        { at: 0.33, summon: hill('zn_hill_h'), acts: 3, aff: { fire: 'resist', ice: 'resist', elec: 'resist', wind: 'resist', strike: 'resist', slash: 'resist', pierce: 'resist', light: 'null', dark: 'null' },
          skills: ['e_herculean', 'e_kill_rush', 'e_megidolaon', 'e_vorpal', 'e_evil_smile', 'e_matarunda'], line: null, img: own ? 'eqx-dsc-climber-3' : null }
      ],
      img: own ? 'eqx-dsc-climber' : 'climb-horangi', tint: own ? null : 'grayscale(.85) brightness(.42) sepia(.55) hue-rotate(-28deg) contrast(1.25)',
      svg: (E.beast || {}).svg, idle: 'breathe', h: 390, escort: hill('zn_hill_r'),
      exp: Math.round(P.expFor(lvl) * 15), yen: P.yenFor(lvl) * 22, drop: 'guardian_crest', dropChance: 1, cls: 'superboss', superboss: true,
      ailImmune: IMMUNE, alloutResist: 0.7, story: false, descent: true,
      note: 'At the very bottom. It knows the way up. It has been waiting for someone to hold the rope.' });
    const L = T().superLines || {};
    if (L.p2) E.dsc_super.phases[0].line = L.p2;
    if (L.p3) E.dsc_super.phases[1].line = L.p3;
  })();
  // Second forms (phase.js reads D.eqxFormsExtra at load; it loads after this file in the battle frame).
  const X = D.eqxFormsExtra || (D.eqxFormsExtra = {});
  X.forms = X.forms || {}; X.lines = X.lines || {}; X.skills = X.skills || {};
  Object.assign(X.lines, {
    'dsc-highwater': 'Higher. Higher. Look how high I came. Look how far down you are.',
    'dsc-host': 'You left your chair. Don’t worry. I set another one. I always set another one.',
    'dsc-hour': 'Now. It is now. It has been now the whole time.'
  });
  Object.assign(X.forms, {
    // The water rises: two actions, and it drowns what helps you (Defense down every other turn).
    'dsc-highwater': { nav: 'eqxForm_dscHighwater', aff: { elec: 'weak', ice: 'drain', fire: 'null', wind: 'resist', light: 'null', dark: 'null' }, skills: ['e_bufudyne', 'e_mabufula', 'e_marakunda', 'e_megidola'], acts: 2, stats: { ma: 1.1 } },
    // It sets a place for everyone: tougher, and its weakness moves to dark.
    'dsc-host': { nav: 'eqxForm_dscHost', aff: { dark: 'weak', light: 'null', fire: 'resist', ice: 'resist', strike: 'resist' }, skills: ['e_maragion', 'e_megidola', 'e_marin_karin', 'e_ominous'], stats: { en: 1.15, st: 1.08 } },
    // It strikes on the hour: three actions, no weakness left but the wind it started with.
    'dsc-hour': { nav: 'eqxForm_dscHour', aff: { wind: 'weak', slash: 'resist', pierce: 'resist', strike: 'resist', elec: 'resist', fire: 'resist', light: 'null', dark: 'null' }, skills: ['e_vorpal', 'e_kill_rush', 'e_megidolaon', 'e_matarunda'], acts: 3 }
  });
  if (D.nav) Object.assign(D.nav, {
    eqxForm_dscHighwater: ['It’s still rising! It moves twice now. Keep your heads up!', 'surprised'],
    eqxForm_dscHost: ['It changed what it’s afraid of. The light doesn’t hurt it now. Try the dark.', 'surprised'],
    eqxForm_dscHour: ['Three moves a turn! Only the wind gets through. Hurry!', 'surprised']
  });

  /* ══════════ Blocks and floors ══════════ */
  const floorLabel = n => `B${n - 81}F`;
  const span = (a, b, step) => { const fl = []; for (let n = a; n < b; n += step) fl.push(n); fl.push(b); return fl; };
  const at = (fl, p) => fl[Math.min(fl.length - 2, Math.round((fl.length - 1) * p))];
  const BLOCKS = [
    { id: 'drowned', name: 'The Drowned Floors', a: 314, b: 366, step: 5, lvl: 60, gl: 75, from: 4, color: '#c98a7a', tint: '#2a0c0c', guardian: 'dsc_g_highwater',
      rooms: { trap: 1.4, event: 1.4, rest: 1.1, crack: 0.9, vault: 1.1 },
      pool: [['dsc_floater', 'dsc_dr_net'], ['dsc_tidemark', 'dsc_floater'], ['dsc_dr_diver', 'dsc_dr_net', 'dsc_floater'], ['dsc_tidemark', 'dsc_dr_diver'], ['dsc_floater', 'dsc_floater', 'dsc_tidemark'], ['dsc_dr_net', 'dsc_dr_diver', 'dsc_tidemark']],
      strong: [['dsc_tidemark', 'dsc_dr_net', 'dsc_dr_net'], ['dsc_dr_diver', 'dsc_floater', 'dsc_tidemark']] },
    { id: 'wronghouse', name: 'The Wrong House', a: 367, b: 421, step: 5, lvl: 73, gl: 88, from: 2, color: '#e0c2b4', tint: '#2e1410', guardian: 'dsc_g_host',
      rooms: { event: 1.5, chest: 1.2, puzzle: 1.2, rest: 1.0, altar: 1.0 },
      pool: [['dsc_guest', 'dsc_wh_rules'], ['dsc_portrait', 'dsc_guest'], ['dsc_wh_table', 'dsc_portrait', 'dsc_guest'], ['dsc_wh_rules', 'dsc_wh_table'], ['dsc_guest', 'dsc_guest', 'dsc_portrait'], ['dsc_wh_table', 'dsc_wh_rules', 'dsc_portrait']],
      strong: [['dsc_wh_table', 'dsc_guest', 'dsc_guest'], ['dsc_portrait', 'dsc_wh_rules', 'dsc_wh_rules']] },
    { id: 'clockworks', name: 'The Clockworks', a: 422, b: 480, step: 5, lvl: 86, gl: 99, from: 5, color: '#d8b98a', tint: '#2a1a08', guardian: 'dsc_g_hour',
      rooms: { puzzle: 1.5, strong: 1.3, vault: 1.3, rare: 1.1, trap: 1.1 },
      pool: [['dsc_pendulum', 'dsc_cw_pilgrim'], ['dsc_cuckoo', 'dsc_pendulum'], ['dsc_cw_fruit', 'dsc_cuckoo', 'dsc_cw_pilgrim'], ['dsc_pendulum', 'dsc_cw_fruit'], ['dsc_cuckoo', 'dsc_cuckoo', 'dsc_pendulum'], ['dsc_cw_pilgrim', 'dsc_cw_fruit', 'dsc_cuckoo']],
      strong: [['dsc_pendulum', 'dsc_pendulum', 'dsc_cw_pilgrim'], ['dsc_cuckoo', 'dsc_cw_fruit', 'dsc_cw_pilgrim']] },
    { id: 'nadir', name: 'The Nadir', a: 481, b: 481, step: 1, lvl: 99, from: 8, color: '#f0e6d8', tint: '#140606', superboss: 'dsc_super',
      rooms: { rest: 1 }, pool: [['dsc_cw_pilgrim', 'dsc_pendulum']], strong: [['dsc_pendulum', 'dsc_cuckoo', 'dsc_cw_pilgrim']] }
  ];
  // A block's own backdrop once cut (bg/eqx-dsc-<id>.webp, added to OWN_BG when wired), else the borrowed Well block's.
  const OWN_BG = {};
  const bgOf = b => (OWN_BG[b.id] ? `${BG}eqx-dsc-${b.id}.webp?v=${OWN_BG[b.id]}` : `${BG}eq-well-${b.from}.webp`);
  const lv = (k, n) => (k.includes('@') || !E[k] ? k : `${k}@${Math.max(E[k].lvl || 1, n)}`);
  if (ON) {
    const bi0 = D.blocks.length, floors = [];
    BLOCKS.forEach((b, j) => {
      const main = span(b.a, b.b, b.step), lands = [];
      for (let i = 0; i < main.length - 1; i++) { const g = main[i + 1] - main[i]; if (g >= 3) lands.push(main[i] + Math.floor(g / 2)); } // a landing halfway along each gap, as the Well
      const all = main.concat(lands).sort((x, y) => x - y), N = all.length, Pn = b.pool.length, win = Math.max(2, Math.ceil(Pn * 0.6));
      const gates = [main[0]].concat(main.length > 4 ? [at(main, 0.5)] : []), gAt = b.guardian ? at(main, 0.65) : null, bi = bi0 + j;
      D.blocks.push({ id: b.id, name: b.name, bg: bgOf(b), floors: main, landings: lands, color: b.color, tint: b.tint, secret: true, ngp: true, descent: true, lvl: b.lvl,
        rooms: b.rooms, pool: b.pool, strong: b.strong.map(g => g.map(k => lv(k, b.lvl + 2))), guardian: gAt ? { at: [gAt], kind: b.guardian } : null });
      all.forEach((n, fi) => {
        const t = N > 1 ? fi / (N - 1) : 0, off = N > 1 ? Math.round(fi * (Pn - win) / (N - 1)) : 0, top = fi === N - 1, landing = lands.includes(n);
        const pool = b.pool.slice(off, off + win).map(g => g.map(k => lv(k, b.lvl + Math.round(t * 12))));
        floors.push({ id: 'f' + n, label: floorLabel(n), gameFloor: n, sky: false, block: b.name, blockId: b.id, bi, fi, t, bg: bgOf(b), color: b.color, tint: b.tint,
          pool, strong: b.strong.map(g => g.map(k => lv(k, b.lvl + 2 + Math.round(t * 10)))), nav: fi === 0 ? 'block_' + b.id : 'floor', top, op: null, landing, gate: gates.includes(n),
          access: fi === 0 || gates.includes(n) ? 1 : landing ? 0.3 : 0.55, layers: b.superboss || landing ? 3 : 7, rooms: b.rooms, lvl: b.lvl + Math.round(t * 12),
          guardian: gAt === n ? b.guardian : null, superboss: b.superboss || null, secret: true, ngp: true, descent: true, last: false, tune: null, tuneAfter: null, walk: null, stalker: null });
      });
    });
    D.floors.push(...floors);
    // Labels past the Sky (well.js's floorLabel stops at ↑81F): internal 314+ read B233F…
    if (D.dungeon && typeof D.dungeon.floor === 'function') { const f0 = D.dungeon.floor; D.dungeon.floor = n => (n > 313 ? floorLabel(n) : f0(n)); }
  }
  const blockById = id => BLOCKS.find(b => b.id === id);
  const firstFloor = () => D.floors.find(f => f.descent);
  function floorOpen(c, f) { return !!f && !!f.descent && ON && partOpen(c, f.blockId); }
  // walk.js: which layer set draws this floor (its own once cut, else the borrowed Well block's), 0 = the node map
  function walkKey(floor, LAY) {
    if (!floor || !floor.descent || floor.superboss) return LAY && LAY[floor && floor.blockId] && floor.superboss ? floor.blockId : 0;
    if (LAY && LAY[floor.blockId]) return floor.blockId;
    const b = blockById(floor.blockId); return b ? String(b.from) : 0;
  }

  const API = { floorOpen, walkKey, open: () => ON, DATES, BLOCKS, text: T, cond };
  W.FemcDescent = API;
  if (!BATTLE || !TT || !ON) return;

  /* ══════════ The battle frame: navigators, burdens, the hatch, stairs, scenes, events ══════════ */
  const NV = T().nav || {};
  Object.keys(NV.fuuka || {}).forEach(k => { if (D.nav && !D.nav['dsc_' + k]) D.nav['dsc_' + k] = NV.fuuka[k]; });
  ['drowned', 'wronghouse', 'clockworks', 'nadir'].forEach(id => { const l = (NV.fuuka || {})['block_' + id]; if (l && D.nav) D.nav['block_' + id] = l; });
  if (D.navigator2 && D.navigator2.lines) {
    const L2 = D.navigator2.lines;
    Object.keys(NV.chenle || {}).forEach(k => { L2['dsc_' + k] = NV.chenle[k]; });
    ['drowned', 'wronghouse', 'clockworks', 'nadir'].forEach(id => { const l = (NV.chenle || {})['block_' + id]; if (l) L2['block_' + id] = l; });
  }
  const navKey = k => 'dsc_' + k;

  // Burdens (life sim ngplus.js; request.eqx.burdens). Items are blanked by config.js request; the rest once, before the first floor.
  const BUR = EQ.burdens || null;
  const BASE_STEPS = D.map.reaperSteps;
  let burdened = false;
  function applyBurdens() {
    if (burdened) return; burdened = true;
    if (!BUR) return;
    const n = ['items', 'stalker', 'hour', 'hard'].filter(k => BUR[k]).length;
    if (BUR.hour) P.tiredAfter = Math.min(P.tiredAfter || 6, 4);
    const k = 1 + 0.15 * n;
    Object.keys(E).forEach(id => {
      const e = E[id]; if (!e || e.story || e.reaper || id === 'reaper') return;
      if (BUR.hard) { e.st = +(e.st * 1.2).toFixed(1); e.ma = +(e.ma * 1.2).toFixed(1); }
      if (n) { if (e.exp) e.exp = Math.round(e.exp * k); if (e.yen) e.yen = Math.round(e.yen * k); }
    });
  }
  // The stalker remembers (battle save eqxLinger { floorId: { r: run, s: steps } }, kept across New Game+): a floor lingered on
  // (18+ steps) in an earlier year brings the Mother on sooner (about 40%). The stalker burden halves its steps everywhere.
  const LINGER = 18;
  const lingerOf = c => { const s = c.save; if (!s.eqxLinger || typeof s.eqxLinger !== 'object') s.eqxLinger = {}; return s.eqxLinger; };
  function remembered(c, f) { const l = (c.save.eqxLinger || {})[f.id]; return !!(l && l.r !== runId(c) && l.s >= LINGER && (+((c.HO && c.HO.request.ngp) || 0) > 0)); }
  function setSteps(c, f) {
    let s = BASE_STEPS;
    if (BUR && BUR.stalker) s *= 0.5;
    if (f && remembered(c, f)) s *= 0.6;
    D.map.reaperSteps = Math.max(6, Math.round(s));
  }
  if (typeof TT.afterMove === 'function') {
    const am = TT.afterMove;
    TT.afterMove = function (c) {
      const out = am.apply(this, arguments);
      try { const f = c.floor, m = c.run && c.run.map; if (f && m && !f.hiddenFloor && +(c.HO ? c.HO.request.ngp : 0) > 0) { const L = lingerOf(c), cur = L[f.id]; if (!cur || cur.r !== runId(c) || m.steps > cur.s) L[f.id] = { r: runId(c), s: m.steps }; } } catch (e) {}
      return out;
    };
  }

  // The hatch: on every Well block's first floor (not the Sky's) once the descent is open tonight; always in sight.
  const hatchHere = (c, f) => !!f && !f.descent && !f.secret && !f.sky && !f.hiddenFloor && f.fi === 0 && !f.top && floorOpen(c, firstFloor());
  const plan0 = TT.plan;
  TT.plan = function (floor, c) {
    applyBurdens();
    const p = plan0.apply(this, arguments);
    try { if (hatchHere(c, floor)) p.crack = 'hatch'; } catch (e) {}
    return p;
  };
  const dress0 = TT.dress;
  TT.dress = function (map, floor, c) {
    const out = dress0.apply(this, arguments);
    (map.nodes || []).forEach(n => { if (n.type === 'crack' && n.secret === 'hatch') { n.found = true; n.seen = n.known = true; } });
    return out;
  };
  const info0 = TT.info;
  TT.info = function (n) {
    if (n && n.type === 'crack' && n.secret === 'hatch') return `<b>A hatch</b><span>${n.used ? 'Open. The ladder goes down.' : 'Set into the floor. Below it, the Well goes on.'}</span>`;
    return info0.apply(this, arguments);
  };
  const crack0 = TT.rooms.crack;
  TT.rooms.crack = async function (c, floor, n) {
    if (!(n && n.secret === 'hatch')) return crack0.apply(this, arguments);
    const f1 = firstFloor();
    const v = await c.roomPanel({ bg: floor.bg, cls: 'event tt-crack', kicker: `${floor.label} · ${floor.block}`, title: 'A HATCH', name: 'dsc-hatch',
      body: `<p>An iron hatch in the floor, rusted at the hinges, warm to the touch. Under it a ladder goes down further than the Well has ever gone, to <b>${esc(f1 ? f1.label : '')}</b>.</p>`,
      buttons: [{ v: 'go', label: 'Climb down', pink: true, small: f1 ? f1.block : '' }, { v: 'no', label: 'Not tonight' }], fuuka: c.navLine(navKey('hatch')) });
    if (v !== 'go') return null;
    n.used = true; c.save.tt.dscHatch = true; c.mark('dsc-hatch'); c.persist();
    const l = c.navLine(navKey('hatchDrop')); if (l) c.line(l);
    return 'monad'; // battle.js: run.fi → the first secret floor, B233F
  };
  // The descent's own stairs (tartarus.js owns secret floors' stairs): going down, the next part when open, landings skipped.
  const stairs0 = TT.rooms.stairs;
  TT.rooms.stairs = async function (c, floor, n) {
    if (!floor || !floor.descent) return stairs0.apply(this, arguments);
    const next = c.D.floors[c.run.fi + 1], onward = !!next && next.descent && floorOpen(c, next);
    if (!onward) {
      const bottom = !next || !next.descent;
      const v = await c.roomPanel({ bg: floor.bg, cls: 'barrier', kicker: `${floor.label} · ${floor.block}`, title: bottom ? 'THE BOTTOM' : 'SEALED', name: 'dsc-sealed',
        body: bottom ? '<p>There are no more stairs. This is as far down as anything goes.</p>' : `<p>The stairs end at a grate, and the dark under it is still settling. ${esc(next.block)} hasn’t opened yet.</p>`,
        buttons: [{ v: 'no', label: 'Back to the map', pink: true }, { v: 'leave', label: 'Leave the Well' }], fuuka: c.navLine(navKey(bottom ? 'bottom' : 'sealed')) });
      if (v === 'leave') { c.mark('leave'); return 'leave'; }
      return null;
    }
    const sk = TT.skipTo(c, c.run.fi), far = sk >= 0 ? c.D.floors[sk] : null;
    const v = await c.roomPanel({ bg: floor.bg, cls: 'stairs', kicker: `${floor.label} · ${floor.block}`, title: 'STAIRS', name: 'stairs',
      body: `<p>The stairs go down to <b>${esc(next.label)}</b>${next.block !== floor.block ? `, into <b>${esc(next.block)}</b>` : ''}.</p>`,
      buttons: [{ v: 'up', label: `Go down to ${next.label}`, pink: true }].concat(far ? [{ v: 'skip', label: `Go on down to ${far.label}` }] : [], [{ v: 'no', label: 'Not yet' }]), fuuka: c.navLine(navKey('stairs')) });
    if (v === 'skip' && far) { c.run.skipTo = sk; c.mark('stairs-skip'); return 'up'; }
    return v === 'up' ? 'up' : null;
  };

  /* ── Scenes (descent-text.js scenes; once a year each, save.tt.dscScenes) ── */
  const ANY = id => id !== 'solar' && id !== 'koromaru';
  const seenScenes = c => { const tt = c.save.tt || (c.save.tt = {}); return tt.dscScenes || (tt.dscScenes = []); };
  function sayOf(c, who, line, face) {
    const m = c.member(who); if (!m) return '';
    const f = (m.faces && m.faces[face]) || (m.faces && m.faces.idle) || 'neutral';
    return `<div class="tt-say" style="--c:${m.color || '#c98a7a'}"><span class="pic fcb">${c.fimg(who, f)}</span><p><b>${esc(m.name)}</b>${esc(line)}</p></div>`;
  }
  function lineHtml(c, l, team, said) {
    if (!cond(l.if, team)) return '';
    if (l.n) return `<p>${esc(l.n)}</p>`;
    if (l.solar) return sayOf(c, 'solar', l.solar, l.face || 'idle');
    if (l.pick) {
      const opts = l.pick.filter(p => cond(p.if, team));
      const x = opts.find(p => (p.who === '*' ? team.some(id => ANY(id) && !said.includes(id)) : team.includes(p.who) && !said.includes(p.who)));
      if (!x) return '';
      const who = x.who === '*' ? team.find(id => ANY(id) && !said.includes(id)) : x.who;
      said.push(who);
      return sayOf(c, who, x.t, x.face || 'idle');
    }
    return '';
  }
  async function play(c, floor, id, { force = false, pre = null } = {}) {
    const sc = (T().scenes || {})[id], done = seenScenes(c);
    if (!sc || (!force && done.includes(id))) return false;
    if (!done.includes(id)) done.push(id);
    c.persist(); c.mark('dsc-scene'); c.mark('dsc-' + id);
    const team = c.roster().map(m => m.id), said = [];
    const pages = (pre ? [[{ n: pre }]] : []).concat(sc.pages || []);
    for (let i = 0; i < pages.length; i++) {
      const page = pages[i], nav = page.find(l => l.nav && cond(l.if, team));
      const body = page.map(l => lineHtml(c, l, team, said)).join('');
      await c.roomPanel({ bg: floor.bg, cls: 'event tt-event tt-climb', kicker: `${floor.label} · ${sc.kicker || floor.block}`, title: sc.title || floor.block.toUpperCase(), name: 'dsc-scene', body,
        buttons: [{ v: 'ok', label: i < pages.length - 1 ? 'Continue' : 'Go on', pink: true }], fuuka: nav ? [nav.nav, nav.face || 'neutral', null, nav.who || 'chenle'] : null });
    }
    return true;
  }
  API.play = play;

  // Milestones: the first time each part is reached this year (save.tt.dsc), Velvet Plumes (story nights only: c.plumes).
  const MILE = { drowned: 2, wronghouse: 2, clockworks: 3, nadir: 5 };
  function milestone(c, f) {
    if (f.fi !== 0) return;
    const tt = c.save.tt, got = tt.dsc || (tt.dsc = []);
    if (got.includes(f.blockId)) return;
    got.push(f.blockId); c.plumes(MILE[f.blockId] || 1); c.mark('dsc-reach-' + f.blockId);
    if (f.blockId === 'nadir') c.save.eqxDscBottom = runId(c);
    c.persist();
  }
  // The one that got away, deeper (grudge.js): a grudge still out there waits on the deeper floors and comes for the last time.
  function grudgeDeeper(c, f) {
    try {
      const G = W.FemcGrudge, g = G && G.mem && G.mem();
      if (!g || !g.cur || c.run.dscGrudge || f.fi < 2 || f.superboss || c.rand() >= 0.35) return;
      c.run.dscGrudge = true;
      if (W.__eqxGrudge && W.__eqxGrudge.meet(4)) c.mark('dsc-grudge');
    } catch (e) {}
  }
  const arrive0 = TT.arrive;
  TT.arrive = async function (c, floor) {
    setSteps(c, floor);
    if (!floor || !floor.descent || floor.hiddenFloor || !c.run) {
      const out = await arrive0.apply(this, arguments);
      if (floor && !floor.descent && remembered(c, floor) && !c.run.dscLingerSaid) { c.run.dscLingerSaid = true; const l = c.navLine(navKey('linger')); if (l) c.line(l); }
      return out;
    }
    milestone(c, floor);
    grudgeDeeper(c, floor);
    const tt = c.save.tt || {};
    let played = false;
    if (floor.fi === 0) played = await play(c, floor, `${floor.blockId}-arrive`);
    if (!played && floor.blockId !== 'nadir') {
      const g = D.floors.find(x => x.blockId === floor.blockId && x.guardian);
      if (g && (tt.guardians || []).includes(g.id) && floor.gameFloor > g.gameFloor) played = await play(c, floor, `${floor.blockId}-deep`);
    }
    if (played) { c.run.ttSince = 0; return null; }
    if (remembered(c, floor) && !c.run.dscLingerSaid) { c.run.dscLingerSaid = true; const l = c.navLine(navKey('linger')); if (l) c.line(l); }
    return arrive0.apply(this, arguments);
  };
  // The superboss: its ask first (in the voice of last year's closest link), then the door; after its first fall, the last scene.
  const MEMBER = { 'ken-koromaru': 'ken', 'rio-saori': null };
  function askLine() {
    const A = T().superAsk || {}, p = PREV || {};
    const ids = (p.romance || []).concat(p.max || []).map(k => (k in MEMBER ? MEMBER[k] : k)).filter(Boolean);
    const id = ids.find(k => A[k]);
    return A[id] || A.default || '';
  }
  const super0 = TT.rooms.super;
  TT.rooms.super = async function (c, floor, n) {
    if (!floor || !floor.descent || !n || n.cleared) return super0.apply(this, arguments);
    if (!c.run.dscAsked) {
      c.run.dscAsked = true;
      const ask = askLine();
      if (ask) await c.roomPanel({ bg: floor.bg, cls: 'event tt-event tt-guardian', kicker: `${floor.label} · ${floor.block}`, title: '…', name: 'dsc-ask',
        body: `<p class="tt-note">Something in the dark says it in a voice you know.</p><p><i>${esc(ask)}</i></p>`, buttons: [{ v: 'ok', label: 'Go on', pink: true }], fuuka: c.navLine(navKey('superboss')) });
    }
    const beat = ((c.save.tt || {}).supers || []).includes('dsc_super');
    const out = await super0.apply(this, arguments);
    if (n.cleared) {
      const b = c.save.eqxDscBeat || (c.save.eqxDscBeat = []);
      if (!b.includes('dsc_super')) b.push('dsc_super');
      c.persist();
      if (!beat) await play(c, floor, 'nadir-after', { pre: (T().superLines || {}).fall || null });
    }
    return out;
  };
  const guard0 = TT.rooms.guardian;
  TT.rooms.guardian = async function (c, floor, n) {
    const out = await guard0.apply(this, arguments);
    if (floor && floor.descent && n && n.cleared && floor.guardian) {
      const b = c.save.eqxDscBeat || (c.save.eqxDscBeat = []);
      if (!b.includes(floor.guardian)) { b.push(floor.guardian); c.persist(); }
    }
    return out;
  };

  /* ── Events (descent-text.js events) and the reflection rematch, in a descent floor's event rooms ── */
  const heal = (c, hp, sp) => c.carryEach(u => { u.hp = Math.min(u.maxHp, Math.round(u.hp + u.maxHp * hp)); u.sp = Math.min(u.maxSp, Math.round(u.sp + u.maxSp * sp)); });
  const steps = (c, n) => { if (c.run.map) c.run.map.steps = Math.max(0, c.run.map.steps + n); };
  const giveItem = c => { const Tb = D.map.chest.items, id = pick(c.rand, Tb[Tb.length - 1]); c.addItem(id, 1); return D.items[id].name; };
  const yenGift = c => { const y = Math.round(2400 * (1.6 + c.rand()) / 10) * 10; c.save.yen += y; return y; };
  function toStairs(c) { const map = c.run.map; if (!map) return; const { prev } = c.MAP.bfs(map, map.stairs); let k = map.pos, i = 0; while (k && k !== map.stairs && i++ < 40) { const nn = c.MAP.get(map, k); nn.seen = nn.known = true; nn.route = true; k = prev[k]; } }
  async function outcome(c, f, out, text, title) {
    switch (out) {
      case 'heal': heal(c, 0.2, 0.2); break;
      case 'bigheal': heal(c, 0.4, 0.4); break;
      case 'sp': heal(c, 0, 0.3); break;
      case 'ward': c.run.ttWard = (c.run.ttWard || 0) + 2; break;
      case 'edge': c.run.ttEdge = (c.run.ttEdge || 0) + 2; break;
      case 'item': giveItem(c); break;
      case 'cash': yenGift(c); break;
      case 'plume': c.plumes(1); break;
      case 'stalker': steps(c, 4); break;
      case 'calm': steps(c, -4); break;
      case 'stairs': toStairs(c); break;
      case 'fight': {
        await c.roomPanel({ bg: f.bg, cls: 'event tt-event', kicker: `${f.label} · ${f.block}`, title, name: 'dsc-event-out', body: `<p>${esc(text)}</p>`, buttons: [{ v: 'ok', label: 'Fight', pink: true }] });
        return c.fight({ group: pick(c.rand, f.strong || f.pool).slice(), strong: true });
      }
      default: break;
    }
    c.persist();
    if (text) await c.roomPanel({ bg: f.bg, cls: 'event tt-event', kicker: `${f.label} · ${f.block}`, title, name: 'dsc-event-out', body: `<p>${esc(text)}</p>` });
    return null;
  }
  const evSeen = c => c.run.ttSeen || (c.run.ttSeen = []);
  const fitsEv = (c, f, e, team) => e.block === f.blockId && (!e.who || team.includes(e.who)) && !evSeen(c).includes(e.id);
  async function runEv(c, f, e) {
    const team = c.roster().map(m => m.id);
    evSeen(c).push(e.id); c.mark('event'); c.mark('event-' + e.id);
    const ch = (e.choices || []).filter(x => cond(x.if, team));
    const say = e.say;
    const memberSay = e.who && say ? sayOf(c, e.who, say[0], say[1] || 'idle') : '';
    const navSay = !e.who && say ? [say[0], say[1] || 'neutral', null, say[2] || 'chenle'] : null;
    const v = await c.roomPanel({ bg: f.bg, cls: 'event tt-event', kicker: `${f.label} · ${f.block}`, title: e.title, name: 'event',
      body: String(e.body || '').split(/\n\n+/).map(p => `<p>${esc(p).replace(/&lt;(\/?)i&gt;/g, '<$1i>')}</p>`).join('') + memberSay,
      buttons: ch.map((x, i) => ({ v: 'c' + i, label: x.label, pink: i === 0 })), fuuka: navSay });
    const x = ch[+String(v).slice(1)] || ch[ch.length - 1];
    if (!x) return null;
    const r = await outcome(c, f, x.out, x.text, e.title);
    if (r === 'over' || r === 'savepoint') return r;
    return null;
  }
  // The reflection rematch (plan §5.6): the party's reflections, all together, darker and at full strength. Once a night, on
  // about one descent event room in eight. Built from the fighters' Persona affinities turned over, like well.js's room.
  const HIT = { fire: 'e_maragion', ice: 'e_mabufula', elec: 'e_mazionga', wind: 'e_magarula', light: 'eqr_glare', dark: 'eqr_undertow' };
  function mirror(id, lvl) {
    const m = D.party.find(p => p.id === id) || {}, per = (D.personas || {})[m.persona] || {}, pa = per.aff || {}, aff = {};
    Object.keys(pa).forEach(k => { aff[k] = pa[k] === 'weak' ? 'resist' : pa[k] === 'resist' || pa[k] === 'null' ? 'weak' : pa[k]; });
    const weak = Object.keys(pa).find(k => pa[k] === 'weak'), k = 'dsc_mirror_' + id;
    const hit = HIT[weak] && D.skills[HIT[weak]] ? HIT[weak] : 'e_megidola';
    E[k] = Object.assign(scale(S(lvl, { hp: 1.9, st: 1.1, ma: 1.1, en: 1.05, ag: 1.4 }), NG.hp * 0.8, NG.atk * 0.9), {
      name: `${m.name || id}’s Reflection`, arcana: per.arcana || 'Moon', aff, skills: ['e_power_slash', hit, 'e_evil_smile', D.skills.eqr_echo ? 'eqr_echo' : 'e_megido'], ai: 'exploit',
      img: 'eqx-reflection-' + id, svg: (E.maya || {}).svg, idle: 'breathe', h: 270, exp: Math.round(P.expFor(lvl) * 4), yen: P.yenFor(lvl) * 4, story: false, boss: false,
      ailImmune: ['charm', 'fear'], alloutResist: 0.4, descent: true, note: 'Your own party, the other way up, from further down than the Well has ever been.' });
    return k;
  }
  async function mirrorRoom(c, f) {
    const team = c.roster().map(m => m.id).filter(id => id !== 'solar' && ART()['eqx-reflection-' + id]);
    if (!team.length) return null;
    c.run.dscMirror = true; c.mark('dsc-mirror');
    const v = await c.roomPanel({ bg: `${BG}eqx-well-reflection-room.webp`, cls: 'event tt-event eqr-room', kicker: `${f.label} · ${f.block}`, title: 'ALL OF YOU', name: 'dsc-mirror',
      body: '<p>The floor is black water from wall to wall. Every one of you is in it, upside down, all at once, and this time nobody is asking anything.</p>',
      buttons: [{ v: 'fight', label: 'Look down', pink: true, small: 'Your reflections · together' }, { v: 'no', label: '(Look away.)' }] });
    if (v !== 'fight') { steps(c, 3); return null; }
    const group = team.slice(0, 3).map(id => `${mirror(id, (f.lvl || 80) + 4)}`);
    const r = await c.fight({ group, strong: true, bg: `${BG}eqx-well-reflection-room.webp` });
    if (r === 'over' || r === 'savepoint') return r;
    if (r === 'win') { c.plumes(1); c.run.ttWard = (c.run.ttWard || 0) + 2; c.persist(); await c.roomPanel({ bg: f.bg, cls: 'event tt-event', kicker: `${f.label} · ${f.block}`, title: 'ALL OF YOU', name: 'dsc-mirror-out', body: '<p>The water goes still and gives nothing back. The next two fights start with Defense up.</p>' }); }
    return null;
  }
  const event0 = TT.rooms.event;
  TT.rooms.event = async function (c, floor, n) {
    if (!floor || !floor.descent || !n || n.used) return event0.apply(this, arguments);
    const team = c.roster().map(m => m.id), list = T().events || [];
    const forced = W.__dscEvent && list.find(e => e.id === W.__dscEvent);
    if (W.__dscEvent === 'dsc-mirror' || (!forced && !c.run.dscMirror && floor.fi >= 2 && c.rand() < 0.125)) { W.__dscEvent = null; n.used = true; return mirrorRoom(c, floor); }
    const pre = n.evPre && list.find(e => e.id === n.evPre && fitsEv(c, floor, e, team));
    const fit = list.filter(e => fitsEv(c, floor, e, team));
    const e = forced || pre || (fit.length && c.rand() < 0.7 ? pick(c.rand, fit) : null);
    if (!e) return event0.apply(this, arguments);
    W.__dscEvent = null; n.used = true;
    return runEv(c, floor, e);
  };
})();
