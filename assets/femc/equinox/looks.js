/* Persona 3: Equinox · Solar's looks: what she is wearing (Dec 22 2026; EQUINOX-WARDROBE-PLAN.md section 11, EQUINOX-TECH.md
   "The Equinox Wardrobe and Wish"). Equinox's own catalog, kept apart from Solstice's cosmetics.js ITEMS: Solstice never loads
   this file, and inside Equinox no Solstice look is ever worn (cosmetics.js offHere).
   - Loaded on femc-equinox-game.html (after art/menu/index.js and looks/index.js) and in the battle frame (femc-battle.html's
     Equinox list, after revamp/index.js, before battle-art.js / gothic.js / encounter.js, which read the merged art at load).
     A no-op unless FEMC_GAME_CONFIG.id === 'equinox' (the frame reads its parent's).
   - Catalog: LOOKS (Showcase looks, one per wish month; `keep` = the wish's keepsakes, collectibles for now) and EARNED (looks
     from play, never from a wish; none drawn yet: each entry is `{ id, slug, name, line, how, keep, earn: { flag | event | guardian | trials ('all' = every trial) }, preview? }`; its keepsakes are granted with it, granted by earnCheck() when the Wardrobe opens). A look counts only once tools/equinox-looks.py has cut
     its art (EQX_LOOKS_ART.looks[slug]).
   - Save (the shared Wardrobe save, so New Game+ keeps owned looks): S.gacha.cos.own holds the eqx-look-… / eqx-kp-… ids,
     S.gacha.cos.on['eqx-look:solar'] the worn look; the Wish's own state is S.gacha.cos.eqxw (wardrobe.js; `red` = the Red
     Hour dress setting, default on). Solstice's cosmetics never read these keys (cs() keeps unknown keys as they are).
   - What a worn look swaps (everywhere her Equinox art shows; never story CGs, walk sets, the eye strips or the HUD heads):
     the battle fighter (window.EQX_LOOK_ALIAS: EQX_ART_ALIAS plus solar → solar-<slug>; read by gothic.js frames, battle-art.js
     entrance / Theurgy figure / finish, encounter.js, party.js cards), the party card (EQX_MENU_ART.partycard.looks), scene
     faces (FEMC_GAME_CONFIG.faces.solar → portraits/solar-eqx-<slug>, registered here with solar-equinox's size, placement and
     log crop), the evening poses and menu figure (live getters on FEMC_GAME_CONFIG.homePoses / homeFig) and the Well hub's
     figure (hub.js → hubFig()). Faces, evening poses and the menu figure follow "Outfits in scene portraits" (cosmetics
     portraitsOn('solar')), as Solstice's looks do; fights always show the look.
   - The Red Hour dress (plan idea 1, Kat's pick): every fight is in the Red Hour, so while the setting is on the battle frame
     wears the look's -red copies (white turned blood red, black oxblood: tools/equinox-looks.py --red). Daylight screens and
     the Wardrobe show the look as drawn.
   - Act VI: a worn look wins over her awakened art (the player's pick; take it off to see the awakened look again).
   API window.FemcEqxLooks: LOOKS, EARNED, all(), soon() (showcase-only looks, `preview`), byId, art(slug), owns, worn(), wornId(), wear(id | null), grant(id), red(),
   hd(look, pose[, red]), fig(look, pose), faceSrc(look, face), showcase(look), frame(look, sheet, n), hubFig(), earnCheck(),
   facesOn(), wishState(), own (her own clothes: dir, v, poses, fig), SLOT. */
(function () {
  'use strict';
  const W = window;
  let P = null;
  try { P = W.parent !== W && W.parent.FEMC_GAME_CONFIG ? W.parent : null; } catch (e) { P = null; }
  const pget = k => { try { return W[k] || (P && P[k]) || null; } catch (e) { return W[k] || null; } };
  const CFG = pget('FEMC_GAME_CONFIG');
  if (!CFG || CFG.id !== 'equinox' || W.FemcEqxLooks) return;
  const FRAME = !!P;
  const LA = pget('EQX_LOOKS_ART') || { v: 1, looks: {} };
  const LV = LA.v || 1, SLOT = 'eqx-look:solar';
  const DIR = 'assets/femc/equinox/art/looks/', RV = 'assets/femc/equinox/battle/art/revamp/';

  /* ── The catalog ── */
  const LOOKS = [
    { id: 'eqx-look-funeral-lilies', slug: 'funeral-lilies', name: 'Funeral Lilies', month: 4, ghost: 'Lilies', kind: 'Showcase',
      line: 'White lace for a funeral nobody announced. Lilies in her hair, a red corset laced tight, and the hem already damp.',
      keep: [['pressed-lily', 'Pressed Lily', 'A lily pressed flat in a hymn book. Still white. Still cold.'],
        ['black-edge', 'Black-Edged Card', 'An invitation to the service. The name of the deceased is left blank.'],
        ['mourning-ribbon', 'Mourning Ribbon', 'Black silk. It was tied round her wrist when she woke.']] },
    { id: 'eqx-look-dolls-house', slug: 'dolls-house', name: 'The Doll\u2019s House', month: 5, ghost: 'Doll', kind: 'Showcase',
      line: 'Porcelain black and white, red bows and a tiny top hat with a clock in its band. Sit still. Someone is rearranging the furniture.',
      keep: [['wind-key', 'Wind-Up Key', 'Brass, and warm, as if somebody was just holding it.'],
        ['glass-eye', 'Glass Eye', 'Brown, like hers. It follows you round the room.'],
        ['house-key', 'Key to the House', 'For a front door that is only painted on.']] },
    // Dec 23: the seven skin-demo looks Kat approved (demo 176; EQUINOX-WARDROBE-PLAN.md section 12, art list section 111).
    // Declared now, shown only once their art is cut (all() below), so a month with no art yet keeps the last wish open.
    { id: 'eqx-look-weeping-season', slug: 'weeping-season', name: 'The Weeping Season', month: 6, ghost: 'Rain', kind: 'Showcase',
      line: 'See-through black over lace, a clear umbrella with one red rib. It has rained for nine days. It rains under the umbrella too.',
      keep: [['red-rib', 'Red Rib', 'From the clear umbrella. Somebody has been carrying the rest of it.'],
        ['teru-teru', 'Teru Teru B\u014dzu', 'A paper charm to ask for sun. Its face has been drawn crying.'],
        ['raindrop', 'Glass Raindrop', 'A drop that never dried. It runs uphill on a flat table.']] },
    { id: 'eqx-look-low-tide', slug: 'low-tide', name: 'Low Tide', month: 7, ghost: 'Tide', kind: 'Showcase',
      line: 'A black swim dress under long bone lace and a hat the size of a parasol: a widow on holiday. The sea went out and has not come back.',
      keep: [['white-shell', 'White Shell', 'Hold it to your ear. No sea, just somebody breathing.'],
        ['heart-shades', 'Heart Sunglasses', 'Black, heart-shaped. Through them the sea is red.'],
        ['ankle-ribbon', 'Ankle Ribbon', 'Red, tied at the ankle. The knot is wet every morning.']] },
    { id: 'eqx-look-other-shore', slug: 'other-shore', name: 'The Other Shore', month: 8, ghost: 'Shore', kind: 'Showcase',
      line: 'A black yukata and red spider lilies, the flower that grows where people say goodbye. The lanterns are lit for someone coming home.',
      keep: [['spider-lily', 'Spider Lily', 'It grows where people say goodbye. Nobody planted this one.'],
        ['paper-fan', 'Paper Fan', 'One red lily painted on black. One side of it is always cold.'],
        ['lantern', 'Floating Lantern', 'Her name is on it, in her own hand. She does not remember writing it.']] },
    { id: 'eqx-look-red-corner', slug: 'red-corner', name: 'The Red Corner', month: 10, ghost: 'Bell', kind: 'Showcase',
      line: 'Red hand wraps, a satin ring jacket and lace at the hem. She trains pretty and hits hard. The bell rings on its own.',
      keep: [['hand-wraps', 'Red Hand Wraps', 'Wound and ready. The red comes off on everything.'],
        ['ring-bell', 'Ring Bell', 'Brass, from a ring nobody can find. It rings for rounds no one is fighting.'],
        ['plaster', 'Plaster', 'For the cheek. It is never where she was hurt.']] },
    { id: 'eqx-look-dead-of-winter', slug: 'dead-of-winter', name: 'Dead of Winter', month: 1, ghost: 'Winter', kind: 'Showcase',
      line: 'A bone-white doll coat, a black fur hood and a red bow at the throat. The one bright thing in a white street, and the footprints behind her stop.',
      keep: [['odd-mitten', 'Odd Mitten', 'Black velvet, on a red cord. The other one was never found.'],
        ['snow-globe', 'Snow Globe', 'A tiny dorm in the snow. Shake it and a light comes on in her window.'],
        ['red-ribbon', 'Red Ribbon', 'From her collar. It stays warm, even outside.']] },
    { id: 'eqx-look-devils-food', slug: 'devils-food', name: 'Devil\u2019s Food', month: 2, ghost: 'Sugar', kind: 'Showcase',
      line: 'A black ruffled apron, a heart pocket and a wooden spoon. Sweet, and slightly worrying about what is in the bowl.',
      keep: [['wooden-spoon', 'Wooden Spoon', 'Stained dark red to the handle. Chocolate. Probably.'],
        ['recipe-card', 'Recipe Card', 'Devil\u2019s food cake, for one. The last line says to serve it at midnight.'],
        ['heart-tin', 'Heart Tin', 'A tin heart for cutting biscuits. Everything it cuts comes out warm.']] }
  ];
  // Earned looks (plan idea 4): from play, never from a wish. None drawn yet; an entry here does nothing until its art is cut.
  const EARNED = [
    // Dec 23 (plan section 12): the graduation look, earned on 3/4 (story event eqx-graduation); its keepsakes come with it.
    { id: 'eqx-look-second-button', slug: 'second-button', name: 'The Second Button', ghost: 'Farewell', kind: 'Earned',
      line: 'Her uniform one last time, a red-and-white corsage, and somebody\u2019s second button on a ribbon at her throat.',
      how: 'Earned at graduation, March 4. Never wished for.', earn: { event: 'eqx-graduation' },
      keep: [['second-button', 'The Second Button', 'Brass, from a boy\u2019s uniform: the one closest to the heart.'],
        ['corsage', 'Graduation Corsage', 'A red rose and a white lily. Pressed, it keeps its colour.'],
        ['diploma', 'Diploma Tube', 'Black, tied with red cord. The certificate inside has her name on it, and a date nobody has reached yet.']] },
    // Dec 28 (Kat's pick of demo 177 card 5, version A): earned by clearing all seven Velvet Trials (New Game+). Only its showcase
    // is drawn so far (`preview`: the showcase's figure metrics, from femc-hd-poses.py cut()), so the Wardrobe lists it as
    // "art coming" with that one picture; it can't be earned or worn until tools/equinox-looks.py cuts its art (prompts L10-*).
    { id: 'eqx-look-examined', slug: 'examined', name: 'The Examined', ghost: 'Examined', kind: 'Earned',
      line: 'Oxblood velvet where the attendants wear blue, a capelet edged in tarot-suit lace, and her own record of the trials on a chain at her hip.',
      how: 'Earned by clearing all seven Velvet Trials. Never wished for.', earn: { trials: 'all' }, preview: [0.445, 0.003, 0.14, 0.592],
      keep: [['record', 'The Record of Trials', 'A small black book tied shut with one red ribbon. Seven entries, each one signed.']] }
  ];
  LOOKS.concat(EARNED).forEach(L => { L.keep = (L.keep || []).map(k => ({ id: `eqx-kp-${L.slug}-${k[0]}`, name: k[1], line: k[2], look: L.id })); });
  const art = slug => (LA.looks || {})[slug] || null;
  const all = () => LOOKS.concat(EARNED).filter(L => art(L.slug));
  // Looks with only a showcase picture so far (an entry's `preview`): the Wardrobe shows them as "art coming", nothing else does.
  const soon = () => LOOKS.concat(EARNED).filter(L => !art(L.slug) && L.preview);
  const byId = id => LOOKS.concat(EARNED).find(L => L.id === id) || null;

  /* ── The save ── */
  const game = () => { try { return W.FemcGame || (P && P.FemcGame) || null; } catch (e) { return null; } };
  function cos() {
    const C = W.FemcCosmetics || (P && P.FemcCosmetics);
    if (C && C.cs) { try { return C.cs(); } catch (e) {} }
    const g = game(), S = g && g.S; if (!S) return null;
    const ga = S.gacha || (S.gacha = {}), c = ga.cos || (ga.cos = {});
    if (!Array.isArray(c.own)) c.own = []; if (!c.on || typeof c.on !== 'object') c.on = {};
    return c;
  }
  const owns = id => { const c = cos(); return !!c && c.own.includes(id); };
  const wornId = () => { const c = cos(), id = c && c.on[SLOT], L = id && byId(id); return L && art(L.slug) && c.own.includes(id) ? id : null; };
  const worn = () => byId(wornId());
  function wear(id) {
    const c = cos(); if (!c) return false;
    if (!id) delete c.on[SLOT];
    else { const L = byId(id); if (!L || !art(L.slug) || !c.own.includes(id)) return false; c.on[SLOT] = id; }
    const g = game(); if (g && g.save) g.save();
    return true;
  }
  function grant(id) {
    const c = cos(); if (!c) return false;
    if (c.own.includes(id)) return false;
    c.own.push(id);
    const g = game(); if (c.got && typeof c.got === 'object' && g && g.S && c.got[id] == null) c.got[id] = g.S.day;
    return true;
  }
  const wishState = () => { const c = cos(); return (c && c.eqxw && typeof c.eqxw === 'object') ? c.eqxw : {}; };
  // The Red Hour dress: in fights (the battle frame), while the Wardrobe's setting is on, for a look with its -red copies.
  const red = () => FRAME && wishState().red !== false;
  const facesOn = () => { const C = W.FemcCosmetics || (P && P.FemcCosmetics); try { return C ? (C.portraitsOn ? C.portraitsOn('solar') : C.cs().portraits !== false) : true; } catch (e) { return true; } };

  /* ── Earned looks ── */
  // earn.trials: 'all' = every Velvet Trial in config.js trials.list cleared (best holds cleared ones only); else any one.
  function trialsOk(t, best) {
    if (t !== 'all') return Object.keys(best).length > 0;
    const ids = ((CFG.trials || {}).list || []).map(x => x.id);
    return ids.length > 0 && ids.every(id => best[id]);
  }
  function earnCheck() {
    const g = game(), S = g && g.S; if (!S) return [];
    const got = [];
    EARNED.forEach(L => {
      if (!art(L.slug) || owns(L.id)) return;
      const e = L.earn || {}, flags = S.flags || {}, tt = (S.battleSave || {}).tt || {};
      const ok = (e.flag && flags[e.flag]) || (e.guardian && (tt.guardians || []).includes(e.guardian)) ||
        (e.event && (S.events || []).includes(e.event)) ||
        (e.trials && trialsOk(e.trials, ((S.gacha || {}).trials || {}).best || {}));
      if (ok && grant(L.id)) { got.push(L); (L.keep || []).forEach(k => grant(k.id)); }   // an earned look's keepsakes come with it
    });
    if (got.length && g.save) g.save();
    return got;
  }

  /* ── Pictures ── */
  const hd = (L, pose, r) => `${DIR}${L.slug}/hd/${pose}${r ? '-red' : ''}.webp?v=${LV}`;
  const fig = (L, pose) => { const h = (art(L.slug) || {}).hd || {}; return h[pose] || h['arms-crossed'] || [.42, .02, .14, .47]; };
  const showcase = L => `${DIR}${L.slug}/showcase.webp?v=${LV}`;
  const faceSrc = (L, f) => `assets/femc/portraits/solar-eqx-${L.slug}/${f}.webp?v=${LV}`;
  const frame = (L, s, n) => `${RV}fighters/solar-${L.slug}/${s}-${n}.webp?v=${LV}`;
  function hubFig() {
    const L = worn(); if (!L) return null;
    const a = art(L.slug), r = red() && a.red && a.red.hub;
    return hd(L, 'arms-crossed', r);
  }

  /* ── The art alias every Equinox battle file reads ── */
  try {
    Object.defineProperty(W, 'EQX_LOOK_ALIAS', { configurable: true, get: () => {
      const o = Object.assign({}, W.EQX_ART_ALIAS || {}), L = worn();
      if (L) { const a = art(L.slug); o.solar = `solar-${L.slug}` + (red() && a.red && a.red.fighter ? '-red' : ''); }
      return o;
    } });
  } catch (e) {}

  /* ── The battle frame: the looks' art into EQX_REVAMP (gothic.js, battle-art.js and encounter.js read it at load) ── */
  const R = W.EQX_REVAMP;
  if (R && R.fighters && !R.looks) {
    R.looks = 1; R.v = `${R.v || 1}.${LV}`;
    R.lookBase = R.lookBase || {}; R.lookOwner = R.lookOwner || {}; R.anim = R.anim || {};
    const T = R.theurgy = R.theurgy || {}; T.char = T.char || {};
    const F = R.finish = R.finish || {}; F.cut = F.cut || {};
    R.entrance = R.entrance || {};
    Object.keys(LA.looks || {}).forEach(slug => {
      const a = LA.looks[slug], k = a.key || `solar-${slug}`, rk = `${k}-red`, rd = a.red || {};
      R.fighters[k] = a.fighter; R.lookOwner[k] = 'solar';
      if (a.entrance) R.entrance[k] = a.entrance;
      if (a.theurgy) T.char[k] = a.theurgy;
      if (a.finish) F.cut[k] = a.finish;
      if (a.anim) R.anim[k] = 1;
      if (rd.fighter) {
        R.fighters[rk] = a.fighter; R.lookOwner[rk] = 'solar'; R.lookBase[rk] = k;
        if (rd.theurgy && a.theurgy) T.char[rk] = a.theurgy;
        if (rd.finish && a.finish) { F.cut[rk] = a.finish; if (a.anim) R.anim[rk] = 1; }
      }
    });
  }

  // Her own Equinox clothes (the Wardrobe's first entry), read before the live getters below take over.
  const HP0 = CFG.homePoses || {}, HF0 = CFG.homeFig || {};
  const OWN = { dir: HP0.dir, v: HP0.v || 1, poses: (HP0.poses || []).slice(), fig: [HF0.ar || .42, HF0.ht || .02, HF0.hf || .14, HF0.hx || .47] };

  /* ── The game page: faces, party card, evening poses and the menu figure ── */
  if (!FRAME) {
    const MA = W.EQX_MENU_ART;
    if (MA && MA.partycard && LA.partycard) { MA.partycard.looks = LA.partycard; MA.partycard.looks.v = LV; }
    const PO = W.FEMC_PORTRAITS, SC = W.FEMC_PORTRAIT_SCALE, PL = W.FEMC_PORTRAIT_PLACE, LF = W.FEMC_LOG_FACE;
    Object.keys(LA.looks || {}).forEach(slug => {
      const f = 'solar-eqx-' + slug, faces = (LA.looks[slug].faces || []).slice().sort();
      if (PO && faces.length) PO[f] = faces;
      if (SC && SC['solar-equinox'] && SC[f] == null) SC[f] = SC['solar-equinox'];
      if (PL && PL['solar-equinox'] && !PL[f]) PL[f] = PL['solar-equinox'].slice();
      if (LF && LF['solar-equinox'] && !LF[f]) LF[f] = LF['solar-equinox'].slice();
    });
    const live = (o, key, base, fn) => { try { Object.defineProperty(o, key, { configurable: true, enumerable: true, get: () => { const v = fn(); return v === undefined ? base : v; } }); } catch (e) {} };
    // scene faces: faces.solar → the worn look's folder (core.js gameFace, battle/faces.js)
    if (CFG.faces && CFG.faces.solar) {
      const f0 = CFG.faces.solar;
      live(CFG.faces, 'solar', f0, () => { const L = worn(); return L && facesOn() && ((art(L.slug) || {}).faces || []).length ? 'solar-eqx-' + L.slug : undefined; });
    }
    const hdOn = () => { const L = worn(); return L && facesOn() && Object.keys((art(L.slug) || {}).hd || {}).length ? L : null; };
    const HP = CFG.homePoses;
    if (HP) {
      const b = { dir: HP.dir, v: HP.v, poses: (HP.poses || []).slice() };
      live(HP, 'dir', b.dir, () => { const L = hdOn(); return L ? `${DIR}${L.slug}/hd/` : undefined; });
      live(HP, 'v', b.v, () => (hdOn() ? LV : undefined));
      live(HP, 'poses', b.poses, () => { const L = hdOn(); return L ? b.poses.filter(p => art(L.slug).hd[p]) : undefined; });
    }
    const HF = CFG.homeFig;
    if (HF) {
      const b = Object.assign({}, HF), ac = () => { const L = hdOn(); return L && art(L.slug).hd['arms-crossed'] ? L : null; };
      live(HF, 'src', b.src, () => { const L = ac(); return L ? hd(L, 'arms-crossed') : undefined; });
      ['ar', 'ht', 'hf', 'hx'].forEach((k, i) => live(HF, k, b[k], () => { const L = ac(); return L ? fig(L, 'arms-crossed')[i] : undefined; }));
    }
  }

  W.FemcEqxLooks = { LOOKS, EARNED, SLOT, all, soon, byId, art, owns, worn, wornId, wear, grant, red, hd, fig, faceSrc, showcase, frame, hubFig, earnCheck, facesOn, wishState, own: OWN, v: LV };
})();
