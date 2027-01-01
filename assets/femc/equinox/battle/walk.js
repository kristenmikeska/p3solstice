/* Persona 3: Equinox · the side-on Well (Nov 24 2026; Kat's pick Nov 23: "Down in the dark", EQUINOX-ART-WIRING 38,
   EQUINOX-TECH.md "The side-on Well (block 1)"). Loaded only inside Equinox, with well.js (femc-battle.html's Equinox line).
   It does nothing unless FEMC_GAME_CONFIG.id is 'equinox' (this page's or the parent's).

   What it is: a floor of the Well seen from the side. Solar walks left / right with the party trailing her (snake-follow on her
   trail), her phone light drawn in code, the dread meter and the follower behind the party. It replaces the node map's VIEW
   only: battle.js explore() still owns the floor (run.map), the moves (go → map.js move, the Mother, tartarus.js afterMove) and
   every room (room() → panels and fights, unchanged). Rooms are laid out along the floor by map layer:
     fight / event / other rooms = doors (props 0, opening open 0-2), stairs = the way down (prop 1), rest / shrine = a lamp
     (prop 2), chest / locked / vault = a chest (props 3 / 4, opening open 3), the arrival point = the ladder down (build 0)
     (a landing floor: a ledge end, build 3), dressing prop 5 beside it; jump rubble (build 5) between some layers, drips
     (build 4). A door can be walked into only when the map could pick that room from here (map.js neighbours: battle.js
     `opts`); the others stay shut ("not from this side").
   Same outcomes as the map: nothing here changes a rule, a step count or a room. The dread meter is the map's step meter
   (map.steps / reaperSteps; full when the Mother is on the floor); Story difficulty's calm floors only show its mood
   (stage at most "Wrong", the meter says Story).
   Save / resume: the map isn't saved mid-floor, so neither is the walk (Solar's spot is always derived from map.pos).

   battle.js hook (default-off): explore() render() calls window.FemcWalk.on(floor, map); true → FemcWalk.render(api) instead
   of the map (api: floor, map, opts, go, act, show, sfx, units, danger, navHtml, setCtl, busy …). Back Roads (a perk) shows the
   map for that one pick. pad.js hook: a ctl with `prompts` gives the pad bar its own list.
   When: a Well floor (floor.blockId, not a hidden floor) whose block has its layers in EQX_WELL_LAYERS (far, floor, prop, open)
   and Solar's walk in EQX_WALK_INDEX. Today (Nov 28): blocks 1-7. The Field (block 8) keeps the map until its open sheet is in.
   Who walks: Solar and the party in battle order (up to three) that have a walk sheet; a fighter with no walk art (Ken)
   stays off-screen. Koromaru has every kind since art batch 223a (Dec 4 2026) but is never a rescuer or a helper (FULL, startTrip). The follower: its walk (creep), fading with the meter; with its `appear` / `vanish` sheets
   (art batch 189) it gathers when it shows and comes apart when Solar faces it (fades instead under reduced motion);
   `close`, `reach` and `peek` play in the grabs and peeks ("The follower's grabs and peeks", Nov 27). A kind someone lacks falls back (run / sneak / scared / stairs → walk, jump → walk with
   the arc, act / hurt / light / signal → idle → walk frame 0). Solar's signal 5 is her hiding pose (Dec 13 2026, Kat's yes:
   "Hiding" below; V / pad LT / the HIDE button by cover; the party's `hide` sheets when cut).
   Keys: ← → / A D walk, Shift / R run (hold), Space / L jump (hold = higher), ↑ / W / Enter / E enter a door, rest at a lamp,
   take the way down (↑ with nothing there jumps), ↓ crouch / at the way down: go down, ↓ + ← → back away (scared), C / [
   sneak, F / ] aim the light, Q / Tab "come on", S / Y scan, I / Esc items. Pad: the same keys (pad.js); its bar reads
   `ctl.prompts`. Touch: on-screen pad on phones / coarse pointers; tap a lit door to walk to it and go in.
   Settings: reduced motion (no arrival climb / slam / shake / sway; frames still change), Performance (DPR 1, no motes,
   fewer particles), Reduce flashes (no flicker, no red pulse, no shake).
   The Sky (Act VI, Dec 19 2026; art batch 249 S6B / S6C1-6): its four walked blocks (noon, night, garden, hall: floor.sky,
   keyed by id in EQX_WELL_LAYERS) walk here too, climbed instead of descended: the party arrives climbing UP the ladder that
   hangs down the ledge's face (build 1), the stairs are the way up (prop 1: climb out into the light), the floors are
   over-lit (no dark mask, phone cone, fog, red specks, follower, grabs, peeks or well-dark.js), the Granted wander the
   Shadow rooms like the Worn, and the stalker is the Usher (it never fights; battle.js passes noReaper for floor.stalker
   'usher'): when the step meter fills it appears at the way up and waits; walking up to it, it offers a way down (the
   waydown picture in place of the way up). ↑ keep climbing: it goes, the meter resets. ↓ follow it down: the night ends
   with what you have (api.leave, explore's 'leave'). Story difficulty: never. The summit is fought, never walked (no layers).
   Test hooks: window.__eqxWalk = false keeps the map everywhere; window.__eqxWalkState() → state; __eqxWalkKey(k, on) presses /
   releases a key; __eqxWalkStep(n) runs n frames of 1/60 s and draws (a hidden pane barely runs requestAnimationFrame);
   __eqxUsher() brings the Usher out now (a Sky floor). */
(function () {
  const W = window;
  let cfg = W.FEMC_GAME_CONFIG;
  try { if (!cfg && W.parent !== W) cfg = W.parent.FEMC_GAME_CONFIG; } catch (e) {}
  if (!cfg || cfg.id !== 'equinox') return;

  const WALK = 'assets/femc/equinox/art/walk/', WL = 'assets/femc/equinox/art/well-layers/';
  const IDX = () => W.EQX_WALK_INDEX || {}, LAY = () => W.EQX_WELL_LAYERS || {}, PLACE = () => W.EQX_WALK_PLACE || {};
  const root = document.documentElement;
  const RMQ = W.matchMedia ? W.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  const RM = () => !!RMQ.matches, PERF = () => root.classList.contains('bt-perf'), CALM = () => root.classList.contains('bt-calm');

  /* ── The stage (world units: the stage is 540 tall; ground line at 82%, Solar 38% tall) ── */
  const VH = 540, GY = VH * 0.82, SH = VH * 0.38;
  const WALK_V = SH * 1.35, RUN_V = SH * 2.5, SNEAK_K = 0.55, STRIDE = SH * 0.9, RUN_STRIDE = SH * 1.5;
  const G = 3900, JV = 1180, HOLD = 0.24, HOLD_G = 0.42, CROUCH = 0.09;
  const STEP = 6, GAP = Math.round(SH * 0.55 / STEP);
  const FPS = { walk: 9, idle: 1.1, jump: 10, run: 15, climb: 8, stairs: 8, drop: 10, sneak: 7, hurt: 8, scared: 7, act: 6, light: 3, signal: 10,
    turn: 8, startle: 8, phone: 6, appear: 5, vanish: 6, hide: 1 };   // the follower's one-shots (~200 / ~170 ms a frame)
  const dreadOne = k => has('dread', k) && !RM();
  const FB = { run: 'walk', sneak: 'walk', scared: 'walk', stairs: 'walk', climb: 'walk', drop: 'jump', jump: 'walk', act: 'idle', hurt: 'idle', light: 'idle', signal: 'idle', turn: 'idle', startle: 'idle', phone: 'idle', idle: 'walk' };
  /* Art batch 207 (Nov 29; EQUINOX-ART-TODO 47T / 47S / 47P): `turn` (the whole body turning right -> left, 0-5), `startle`
     (0-5) and `phone` (a phone held up, 0-5), each only for whoever has the sheet; everyone else keeps the old frames exactly.
     A look back with a turn sheet is the turn played out (m.lk 0 -> 1: frames 0-4, then 5 once held a second) and back again
     (1 -> 0); a follower about to walk on turns back first (a short hold). Solar's own glance back at Wrong+ and her look at
     the hand use it too. */
  const STAGES = ['Quiet', 'Uneasy', 'Wrong', 'Lying', ''];

  const imgs = new Map();
  function img(src) {
    let im = imgs.get(src);
    if (!im) { im = new Image(); im.decoding = 'async'; im.src = src; imgs.set(src, im); }
    return im;
  }
  const ok = im => im && im.complete && im.naturalWidth > 0;
  // Equinox Act VI (fighters-act6.js EQX_ART_ALIAS): Solar's and Yunjin's awakened walk sets on Act VI saves; else the id.
  const AL = id => (W.EQX_ART_ALIAS || {})[id] || id;
  const sheet = (id, kind) => { const c = IDX()[AL(id)]; return c && c[kind] ? c[kind] : null; };
  const has = (id, kind) => !!sheet(id, kind);
  const frameSrc = (id, kind, n) => `${WALK}${AL(id)}-${kind}-${n}.webp?v=${sheet(id, kind).v}`;
  const layer = (bn, part, n) => { const L = LAY()[bn][part]; return `${WL}eq-well-${bn}-${part}${n != null ? '-' + n : ''}.webp?v=${L.v}`; };
  function place(id, kind) {
    const P = PLACE()[AL(id)] || PLACE()[id] || {}, a = P['*'] || {}, b = P[kind] || {};
    return { s: (a.s || 1) * (b.s || 1), x: (a.x || 0) + (b.x || 0), y: (a.y || 0) + (b.y || 0), m: (a.m ? 1 : 0) ^ (b.m ? 1 : 0), fps: b.fps || a.fps || FPS[kind] || 8 };
  }
  const hsh = i => { const v = Math.sin(i * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const rnd = (a, b) => a + Math.random() * (b - a);
  const strHash = s => { let h = 7; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 100003; return h; };

  /* ── When the walk draws a floor ── */
  function blockOf(floor) {
    // New Game+'s descent (descent.js, Dec 23 2026): its own layer set once cut (keyed by block id), else an older block's (fallback)
    if (floor && floor.descent && !floor.hiddenFloor) return W.FemcDescent ? W.FemcDescent.walkKey(floor, LAY()) : 0;
    if (!floor || !floor.blockId || floor.hiddenFloor || floor.secret) return 0;
    return floor.sky ? (LAY()[floor.blockId] ? floor.blockId : 0) : (floor.bi || 0) + 1;   // the Sky's blocks by id (noon …)
  }
  function ready(bn) { const L = LAY()[bn]; return !!(L && L.far && L.floor && L.prop && L.open && has('solar', 'walk')); }
  function on(floor) { if (W.__eqxWalk === false) return false; const bn = blockOf(floor); return !!bn && ready(bn); }

  /* ── State (one floor at a time; rebuilt when run.map changes) ── */
  let S = null, api = null, raf = 0, last = 0, dom = null;
  const WD = () => (S && S.sky ? null : W.FemcWellDark);   // well-dark.js: the Well only (the Sky is over-lit)
  const UPY = SH * 1.5;   // the Sky: how far below the ledge a climb up starts
  const keys = { left: false, right: false, run: false, jump: false, down: false, light: false };

  function layout(floor, map) {
    const L = map.layers || 5, byL = [];
    map.nodes.forEach(n => { (byL[n.layer] || (byL[n.layer] = [])).push(n); });
    const DOOR = SH * 1.15 / 516 * 460, spots = {}, rubble = [], drips = [];
    const LADX = SH * 1.6;
    let x = LADX;
    const start = map.nodes.find(n => n.type === 'start');
    spots[start.id] = LADX;
    const seed = strHash(String(floor.id));
    for (let l = 1; l < L; l++) {
      const row = (byL[l] || []).slice().sort((a, b) => (a.row - b.row) || (a.y - b.y));
      // hidden rooms (a cracked wall) sit right after their parent room
      const order = [];
      row.filter(n => !n.hidden).forEach(n => { order.push(n); row.filter(h => h.hidden && h.links.includes(n.id)).forEach(h => order.push(h)); });
      row.filter(n => n.hidden && !order.includes(n)).forEach(n => order.push(n));
      const gap = SH * 1.9;
      const gx = x + gap * 0.5 + DOOR * 0.3;
      if (l > 1 && hsh(seed + l * 7) < 0.55) rubble.push({ x: gx, w: SH * 0.84, h: SH * 0.27 });
      x += gap;
      order.forEach((n, i) => { x += DOOR * 0.5; spots[n.id] = x; x += DOOR * 0.5 + (i < order.length - 1 ? SH * 0.45 : 0); });
    }
    const end = x + SH * 2.4;
    for (let d = SH * 3; d < end; d += SH * (2.6 + hsh(seed + d) * 2.4)) drips.push({ x: d + hsh(d) * SH, next: 1 + hsh(d * 3) * 4, y: null, v: 0 });
    return { spots, rubble, drips, LADX, end, DOOR };
  }

  function fresh(floor, map) {
    const bn = blockOf(floor), lay = layout(floor, map);
    const party = (api.units || []).map(u => u.mid).filter(id => id !== 'solar' && has(id, 'walk')).slice(0, 3);
    const landing = !!floor.landing, arrive = map.steps === 0 && !RM();
    S = { map, floor, bn, lay, party, landing, sky: !!floor.sky, fb: !!floor.descent && bn !== floor.blockId,
      ush: null, ushN: 0, t: 0, cam: { x: 0 }, shake: { t: 0, m: 0, T: 1, x: 0, y: 0 },   // fb: the descent on a borrowed block's layers (no events art, no title card)
      P: mk('solar'), F: party.map((id, i) => Object.assign(mk(id), { i, look: 0, lookT: 2 + i * 1.7 })), crumbs: [], cBase: 0,
      doors: {}, parts: [], cues: [], motes: [], thing: { a: 0, x: -9999, ph: 0, gone: 0 }, phase: 'walk', enter: null,
      aim: 0, sneak: false, auto: null, stage: 0, lastTurn: -9, said: {}, knockT: 2, ambT: 3, title: arrive || map.steps === 0 ? 1 : 0, arrive: null,
      grab: null, grabN: 0, grabCD: rnd(8, 18), peek: null, peekCD: rnd(12, 30), bubs: [], hide: null, hk: 0, hideTip: false,
      mom: null, fx: [], wn: {}, stk: null, drift: [], glitch: null, glitchT: rnd(3, 6), later: [], tripT: rnd(40, 90), tripDone: false, shhCD: 6, stCD: 6, handDone: false, stillT: 0, afterT: null, mate: null };
    S.mate = mateOf();
    const P = S.P;
    P.x = lay.spots[map.pos] != null ? lay.spots[map.pos] : lay.LADX; P.y = GY; P.f = 1;
    seedCrumbs(P.x - (S.party.length + 2) * GAP * STEP, P.x);
    S.F.forEach((m, i) => { m.cn = S.crumbs.length - 1 - (i + 1) * GAP; const c = S.crumbs[m.cn]; m.x = c.x; m.y = c.y; });
    S.cam.x = P.x - viewW() * 0.38;
    map.nodes.forEach(n => { S.doors[n.id] = { f: isOpenNow(n) ? 3 : 0, t: 0, chest: 0 }; });
    // the follower's grab / peek frames, so the first grab doesn't blink in empty
    if (S.sky) ['wait', 'appear', 'offer', 'vanish', 'walk'].forEach(k => { const sh = sheet('usher', k); if (sh) for (let i = 0; i < sh.n; i++) img(frameSrc('usher', k, i)); });
    ['close', 'reach', 'vanish', 'peek'].forEach(k => { const sh = sheet('dread', k); if (sh) for (let i = 0; i < sh.n; i++) img(frameSrc('dread', k, i)); });
    // every sheet the walkers can play, loaded before it's needed, so no kind change (walk → idle → run → act …) shows a
    // blank or a held frame while its picture loads (Nov 29 smoothness pass; img() caches, so only the first floor loads them)
    ['solar'].concat(party).forEach(id => { const c = IDX()[AL(id)] || {}; Object.keys(c).forEach(k => { const sh = c[k]; if (sh && sh.n) for (let i = 0; i < sh.n; i++) img(frameSrc(id, k, i)); }); });
    if (arrive) startArrival();
    else if (map.steps === 0) arrivedLine();
    if (WD()) WD().floor(S);   // well-dark.js: Lights Out / It stops when you stop (rolls for this floor)
  }
  function mk(id) { return { id, x: 0, y: GY, f: 1, ph: 0, moving: false, st: 'walk', run: false, vx: 0, vy: 0, a: 1, jc: 0, jf: -1, landT: 0, coy: 0, hold: 0, jumped: false, one: null, idle: 0, hy: 0, turn: null, back: false, sink: 0 }; }
  function seedCrumbs(x0, x1) {
    S.crumbs = []; S.cBase = 0;
    for (let x = x0; x <= x1; x += STEP) S.crumbs.push({ x, y: GY, st: 'walk' });
    S.crumbs.push({ x: x1, y: GY, st: 'walk' });
  }
  const isOpenNow = n => n.type !== 'start' && (n.visited || n.opened || n.used || n.cleared);

  /* ── What each room is on the floor ── */
  function propOf(n) {
    if (n.type === 'start') return 'start';
    if (!n.known) return 'door';
    const t = api.look(n);
    if (t === 'stairs') return 'stairs';
    if (t === 'rest' || t === 'shrine') return 'lamp';
    if (t === 'chest' || t === 'locked' || t === 'vault') return 'chest';
    return 'door';
  }
  const live = n => api.opts.some(o => o.id === n.id);
  const visible = n => !n.hidden || n.found;
  function nameOf(n) {
    if (!n.known) return '???';
    const m = /<b>([^<]*)<\/b>/.exec(api.roomInfo(n) || '');
    return m ? m[1].replace(/&amp;/g, '&').replace(/&rsquo;|&#8217;/g, '’') : '';
  }
  function nearRoom() {
    const P = S.P; let best = null, bd = 1e9;
    S.map.nodes.forEach(n => {
      if (!visible(n)) return;
      const x = S.lay.spots[n.id]; if (x == null) return;
      const d = Math.abs(P.x - x), reach = propOf(n) === 'door' || propOf(n) === 'stairs' ? SH * 0.38 : SH * 0.5;
      if (d < reach && d < bd) { bd = d; best = n; }
    });
    return best;
  }
  function rubbleAt(x) { for (const r of S.lay.rubble) if (x > r.x - r.w * 0.36 && x < r.x + r.w * 0.36) return r; return null; }
  const groundAt = x => { const r = rubbleAt(x); return r ? GY - r.h : GY; };

  /* ── Input ── */
  const KEYS = { ArrowLeft: 'left', a: 'left', A: 'left', ArrowRight: 'right', d: 'right', D: 'right', ArrowUp: 'up', w: 'up', W: 'up',
    ArrowDown: 'down', ' ': 'jump', l: 'jump', L: 'jump', Enter: 'act', e: 'act', E: 'act', z: 'act', Z: 'act', Shift: 'run', r: 'run', R: 'run',
    c: 'sneak', C: 'sneak', '[': 'sneak', f: 'light', F: 'light', ']': 'light', q: 'come', Q: 'come', Tab: 'come',
    s: 'scan', S: 'scan', y: 'scan', Y: 'scan', i: 'items', I: 'items', Escape: 'items', Backspace: 'items', x: 'items', X: 'items',
    m: 'strip', M: 'strip', v: 'hide', V: 'hide', j: 'strike', J: 'strike' };   // M: the floor strip (walk-strip.js, Nov 28); V: hide, held (Dec 13)
  function keyDown(e) {
    let k = KEYS[e.key]; if (!k) return false;
    if (S && WD() && WD().key(k, e)) return true;   // Lights Out takes the keys while it's up
    if (S && S.phase === 'usher') { if (!e.repeat) ushKey(k); return true; }   // the Usher's offer
    if (S && S.grab && S.phase === 'grab') { if ((k === 'left' || k === 'right' || k === 'jump') && !e.repeat) struggle(); return true; }
    if (!S || frozen()) return true;
    // Hiding (Dec 13): Tab is the pad's LT; by cover it hides (held) instead of "come on". While hidden a held key's repeats
    // change nothing, and any other key (move, jump, go in, run, sneak, the light) brings her out first, then does its thing.
    if (k === 'come' && e.key === 'Tab' && (S.hide || coverNear())) k = 'hide';
    if (k === 'hide') { if (!e.repeat && !S.hide && !startHide(e.key)) noCover(); return true; }
    if (S.hide) { if (e.repeat) return true; if (k !== 'scan' && k !== 'items' && k !== 'strip') endHide(k === 'light' ? 'light' : 'move'); }
    if (k === 'left' || k === 'right' || k === 'run' || k === 'down') { keys[k] = true; if (k !== 'run' && k !== 'down') S.auto = null; if (k === 'down' && !e.repeat) press('down'); return true; }
    if (k === 'light') { keys.light = true; if (!e.repeat) aimLight(); return true; }
    if (e.repeat) return true;
    if (k === 'jump') { keys.jump = true; tryJump(); return true; }
    if (k === 'up') { keys.jump = true; press('up'); return true; }
    press(k); return true;
  }
  function keyUp(e) {
    const k = KEYS[e.key]; if (!k) return;
    if (k === 'left' || k === 'right' || k === 'run' || k === 'down' || k === 'light') keys[k] = false;
    if (k === 'jump' || k === 'up') keys.jump = false;
    if (e.key === 'Shift') keys.run = false;
    if (S && S.hide && (k === 'hide' || (e.key === 'Tab' && S.hide.src === 'Tab'))) endHide('let');   // let go: out of hiding
  }
  const clearKeys = () => { Object.keys(keys).forEach(k => { keys[k] = false; }); };
  document.addEventListener('keyup', keyUp);
  W.addEventListener('blur', clearKeys);
  const frozen = () => !api || api.busy() || S.phase !== 'walk' || S.arrive;
  function press(k) {
    if (S && WD() && WD().key(k, { key: '', repeat: false })) return;
    if (S && S.phase === 'usher') return ushKey(k);   // the pad's pick / the touch pad during the Usher's offer   // the pad's pick / back during Lights Out
    if (!S || frozen() || S.grab) return;
    const n = nearRoom();
    if (k === 'act' || k === 'up') { if (n) return use(n); if (k === 'up') return tryJump(); return; }
    if (k === 'down') { if (n && propOf(n) === 'stairs') return use(n); return; }
    if (k === 'sneak') { S.sneak = !S.sneak; api.sfx(S.sneak ? 'ok' : 'back'); flash(S.sneak ? 'Sneaking' : 'Walking'); return; }
    if (k === 'come') return comeOn();
    if (k === 'scan') { clearKeys(); return api.act('scan'); }
    if (k === 'items') { clearKeys(); return api.act('items'); }
    if (k === 'strip') { if (W.FemcWalkStrip) { api.sfx('move'); W.FemcWalkStrip.toggle(); } return; }
    if (k === 'strike') return strike();
  }
  /* Strike (Dec 31 2026, Kat: "an attack button to attack the wandering ones"; J). Solar swings at the nearest wandering
     Shadow in reach in front of her (or right on top of her). If its room can be fought from here she knocks it back into
     its room and the fight opens with "First strike!" and every Shadow hurt (battle.js reads window.__eqxStrike; the Shadow she hit starts knocked down and loses its first turn); a fight
     the party far outlevels is skipped as usual (Skip easy fights). From the wrong side it only reels and backs off. */
  function strike() {
    const P = S.P; if (P.st !== 'walk' || S.phase === 'going') return;
    let best = null, bd = 1e9;
    Object.keys(S.wn).forEach(id => {
      const w = S.wn[id]; if (!w || w.gone || w.st === 'caught' || w.st === 'struck' || w.a < 0.5) return;
      const dx = w.x - P.x, d = Math.abs(dx);
      if (d > SH * 0.95 || (d > SH * 0.25 && Math.sign(dx) !== P.f)) return;
      if (d < bd) { bd = d; best = w; }
    });
    play(P, 'act', [1], 0.35);
    if (!best) { api.sfx('move'); flash('Nothing in reach'); return; }
    const hy = GY - wornH(best) * 1.05;
    if (!live(best.n)) { shake(4, 0.2); api.sfx('down'); cue('!', best.x, hy, 'close', 4); best.st = 'wander'; best.cd = 4; best.bg = 1.4; flash('Its room won’t open from this side'); return; }
    best.st = 'struck'; shake(8, 0.3); api.sfx('ko'); cue('!', best.x, hy, 'close', 4);
    W.__eqxEnc = { kind: 'first', at: Date.now() };
    W.__eqxStrike = { at: Date.now(), node: best.n.id };
    const n = best.n; setTimeout(() => { if (S && S.phase !== 'going') use(n); }, 380);
  }
  function aimLight() { S.aim = S.aim === 0 ? 1 : S.aim === 1 ? -1 : 0; flash(S.aim > 0 ? 'Light up' : S.aim < 0 ? 'Light down' : 'Light level'); }
  function comeOn() { const P = S.P; if (P.st !== 'walk' || P.moving) return; play(P, 'signal', [4], 0.7); S.F.forEach(m => { m.hurry = 1.2; }); }
  function flash(t) { if (!dom) return; const el = dom.querySelector('.wk-flash'); if (!el) return; el.textContent = t; el.classList.remove('on'); void el.offsetWidth; el.classList.add('on'); }
  // a banner slammed over the walk (art batch 200, 38UI7-8: ui-caught when a Shadow gets her from behind, ui-caughtup when the
  // follower catches the party); only once its picture is cut (walk/fx/), else nothing. walk.css .wk-ban (calm / reduced: a fade)
  function banner(nm) {
    const src = uiSrc(nm, 0), el = dom && dom.querySelector('.wk-ban'); if (!src || !el) return;
    el.src = src; el.dataset.ban = nm; el.classList.remove('on'); void el.offsetWidth; el.classList.add('on');
  }

  /* one-shot animations: kind + frames, seconds total (or per frame with fps) */
  function play(e, kind, frames, dur, then) { e.one = { kind, frames, dur, t: 0, then }; }

  /* ── Walking into a room ── */
  function walkTo(x) { return new Promise(res => { S.auto = { x, res }; }); }
  async function use(n) {
    if (S.sky && S.ush && S.ush.st === 'wait' && n.id === S.map.stairs) return startOffer();   // the Usher is standing there
    if (!live(n)) {
      api.sfx('back');
      if (n.id === S.map.pos) say(n.type === 'start' ? 'This is where we came down. The rooms are ahead.' : 'We just came out of there.', 'neutral');
      else {
        // point at the nearest door that does open (a dead end, e.g. a cracked-wall room, only opens back the way we came)
        const px = S.P.x, cand = api.opts.map(o => S.map.nodes.find(m => m.id === o.id)).filter(m => m && S.lay.spots[m.id] != null);
        const nn = cand.length ? cand.reduce((a, b) => Math.abs(S.lay.spots[b.id] - px) < Math.abs(S.lay.spots[a.id] - px) ? b : a) : null;
        const near = nn ? S.lay.spots[nn.id] : null, what = nn ? ({ lamp: 'the lamp', chest: 'the chest' })[propOf(nn)] || 'a lit door' : '';
        const back = api.opts.length && api.opts.every(o => o.id === S.map.prev || (S.map.nodes.find(m => m.id === o.id) || {}).visited);
        const way = near == null ? '' : ` The way on is ${what}, ${near < px ? 'back to the left' : 'off to the right'}`;
        const hint = back ? ` This room’s a dead end, so we go back out the way we came.${way ? way + '.' : ''}` : (way ? `${way}.` : '');
        say((propOf(n) === 'stairs' ? (S.sky ? 'The way up won’t open from here.' : 'The way down won’t open from here.') + ' We have to get through the rooms next to it first.' : 'That one won’t open from this side. Try a door with light under it.') + hint, 'serious');
      }
      return;
    }
    if (S.hide) endHide('door');   // hiding (Dec 13): a Worn that already saw her still takes her in
    S.phase = 'going'; clearKeys();
    const P = S.P, x = S.lay.spots[n.id], kind = propOf(n), d = S.doors[n.id];
    await walkTo(x + (kind === 'lamp' ? -SH * 0.25 : 0));
    S.auto = null;
    const R = S.map.reaper && S.map.reaper.node === n.id;
    if (R) { play(P, 'hurt', [0, 1], 0.5); S.F.forEach(m => play(m, 'scared', [0], 0.6)); shake(10, 0.4); api.sfx('ko'); await wait(560); }
    if (kind === 'door' || kind === 'start') {
      play(P, 'act', [0], 0.2); await wait(200);
      if (kind === 'door' && d.f < 3) { api.sfx('move'); d.t = 0; d.opening = true; }
      play(P, 'act', [1], 0.45); await wait(420);
      api.sfx('ok'); fadeOut();
      await wait(380);
    } else if (kind === 'chest') {
      play(P, 'act', [2], 0.6);
      if (n.type === 'chest' && !(n.opened || n.used)) { d.chest = 1; d.t = 0; api.sfx('move'); fxPush('chest', [0, 1, 2], x, GY - SH * 0.42, SH * 0.75, 'c', 0.8); }
      await wait(560); api.sfx('ok');
    } else if (kind === 'lamp') {
      play(P, has('solar', 'light') ? 'light' : 'idle', has('solar', 'light') ? [3] : [4], 0.9);
      S.F.forEach((m, i) => play(m, 'idle', [5], 0.9 - i * 0.1));
      api.sfx('ok'); await wait(820);
    } else if (kind === 'stairs') {
      // the Sky: up the ladder into the light (climb played backwards); the Well: down the stairs
      api.sfx('ok'); P.st = S.sky ? 'up' : 'down'; P.sink = 0; S.upX = x; S.F.forEach((m, i) => { m.goDown = { x, t: -0.25 - i * 0.3, up: S.sky }; });
      await wait(RM() ? 300 : 1300 + S.F.length * 300);
    }
    S.phase = 'entering'; S.enter = { id: n.id, hp: hpSum(), was: { cleared: !!n.cleared, type: n.type } };
    api.go(n.id);
  }
  function fadeOut() { S.P.fade = -1; S.F.forEach((m, i) => { m.toDoor = { x: S.P.x, t: -i * 0.12 }; }); }
  const wait = ms => new Promise(r => setTimeout(r, RM() ? Math.min(ms, 250) : ms));
  const hpSum = () => (api.units || []).reduce((a, u) => a + (u.hp || 0), 0);

  /* Back out of a room (render after room() / a fight): Solar steps out of the door of map.pos. */
  function emerge() {
    const P = S.P, map = S.map, n = MAPget(map.pos), x = S.lay.spots[map.pos] != null ? S.lay.spots[map.pos] : P.x;
    const was = S.enter || {};
    S.phase = 'walk'; S.enter = null; S.hide = null;
    Object.values(S.wn).forEach(w => { if (w.st !== 'wander') w.st = 'wander'; w.cd = Math.max(w.cd, 4); });   // the floor's Shadows give her a moment
    P.x = x; P.y = GY; P.st = 'walk'; P.a = 0; P.fade = 1; P.sink = 0; P.vx = P.vy = 0; P.jf = -1; P.one = null;
    // everyone comes out of the same door: the trail starts there, so they spread out behind her as she walks off
    S.crumbs = []; S.cBase = 0; for (let k = 0; k <= (S.party.length + 1) * GAP; k++) S.crumbs.push({ x, y: GY, st: 'walk' });
    S.F.forEach((m, i) => { m.cn = S.crumbs.length - 1 - (i + 1) * GAP; m.x = x; m.y = GY; m.a = 0; m.fade = 1; m.delay = 0.25 + i * 0.22; m.toDoor = null; m.goDown = null; m.sinkOn = false; m.one = null; m.st = 'walk'; m.sink = 0; m.jf = -1; });
    Object.keys(S.doors).forEach(id => { const nn = MAPget(id); if (nn && isOpenNow(nn) && S.doors[id].f < 3) S.doors[id].f = 3; if (nn && (nn.opened || nn.used)) S.doors[id].chest = 2; });
    const hp = hpSum();
    if (was.hp && hp < was.hp * 0.7 && has('solar', 'hurt')) play(P, 'hurt', [3, 4, 5], 1.1);
    else if (n && (n.type === 'shadow' || n.type === 'guardian' || n.type === 'rare') && n.cleared && !(was.was && was.was.cleared)) { play(P, 'act', [4], 0.8, () => play(P, 'act', [5], 0.6)); if (Math.random() < (S.mate ? 0.8 : 0.45)) S.afterT = 1.6; }
    else if (n && (n.type === 'rest' || n.type === 'shrine')) play(P, 'act', [3], 0.9);
    else play(P, 'signal', [4], 0.7);
  }
  const MAPget = id => S.map.nodes.find(n => n.id === id);

  /* ── Arrival: down the ladder (a main floor) or off a ledge (a landing), then the title card ── */
  function startArrival() {
    const P = S.P, x = S.lay.LADX;
    S.arrive = { t: 0 };
    P.x = x; P.f = 1;
    if (S.sky) { P.st = 'climb'; P.y = GY + UPY; }   // the Sky: up the ladder from below (landings too)
    else if (S.landing) { P.st = 'ledge'; P.y = GY - SH * 0.95; P.x = x - SH * 0.4; P.vy = 0; P.vx = 0; P.t0 = 0; }
    else { P.st = 'climb'; P.y = GY - VH * 0.95; }
    S.F.forEach((m, i) => { m.arr = { t: -(0.9 + i * 0.7) }; m.a = 0; m.x = x; m.y = P.y; });
  }
  function arrivedLine() {
    say(S.landing ? 'A short landing. Find the way on; it’s close.' : S.sky ? 'Up the ladder… It’s so bright up here. Nothing’s moving. Stay close to each other.' : 'Down the ladder… The light from the top barely reaches here. Stay close to each other.', 'neutral');
  }
  function upArrival(dt) {
    const P = S.P, A = S.arrive; A.t += dt;
    if (P.st === 'climb') {
      const up = S.sky ? -1 : 1;   // the Sky climbs up: rising, the frames backwards
      P.y += up * SH * 1.35 * dt; P.ph += up * dt * place('solar', 'climb').fps;
      if (up > 0 ? P.y >= GY : P.y <= GY) { P.y = GY; P.st = 'walk'; dust(P.x, GY, 6); fxPush('land', [0, 1, 2], P.x, GY, SH * 0.5, 'b', 0.4); play(P, has('solar', 'light') ? 'light' : 'idle', has('solar', 'light') ? [5] : [2], 1.1, () => { S.auto = { x: S.lay.LADX + SH * 1.7, res: null }; }); }
    } else if (P.st === 'ledge') {
      P.t0 += dt;
      if (P.t0 > 0.5) { P.st = 'drop'; P.vx = SH * 0.9; P.vy = -SH * 1.2; P.df = 0; }
    } else if (P.st === 'drop') {
      P.vy += G * dt; P.x += P.vx * dt; P.y += P.vy * dt;
      if (P.y >= GY) { P.y = GY; P.st = 'walk'; P.vx = 0; dust(P.x, GY, 12); fxPush('land', [0, 1, 2], P.x, GY, SH * 0.7, 'b', 0.45); shake(9, 0.35); play(P, 'drop', [3, 4, 5], 0.7, () => { S.auto = { x: S.lay.LADX + SH * 1.6, res: null }; }); }
    }
    // the party follows, one at a time
    let all = P.st === 'walk' && !P.one;
    S.F.forEach((m, i) => {
      const r = m.arr; if (!r) return;
      r.t += dt; all = false;
      if (r.t < 0) return;
      if (!r.st && S.sky) { r.st = has(m.id, 'climb') && m.id !== 'koromaru' ? 'climb' : 'fade'; m.x = S.lay.LADX; m.y = r.st === 'climb' ? GY + UPY : GY; m.a = r.st === 'fade' ? 0 : 1; m.vy = 0; m.vx = 0; m.dt0 = 0; }
      if (!r.st) { r.st = S.landing ? (has(m.id, 'drop') || has(m.id, 'jump') ? 'drop' : 'fade') : (has(m.id, 'climb') ? 'climb' : has(m.id, 'jump') ? 'hop' : 'fade');
        m.x = S.lay.LADX + (S.landing ? -SH * 0.4 : 0); m.y = r.st === 'climb' ? GY - VH * 0.95 : r.st === 'hop' ? GY - SH * 0.75 : r.st === 'drop' ? GY - SH * 0.95 : GY; m.a = r.st === 'fade' ? 0 : 1; m.vy = 0; m.vx = 0; m.dt0 = 0; }
      if (r.st === 'climb') { const up = S.sky ? -1 : 1; m.st = 'climb'; m.y += up * SH * 1.35 * dt; m.ph += up * dt * place(m.id, 'climb').fps; if (up > 0 ? m.y >= GY : m.y <= GY) { m.y = GY; land(m); } }
      else if (r.st === 'hop') { m.st = 'air'; m.jf = 4; m.vy += G * dt; m.y += m.vy * dt; if (m.y >= GY) { m.y = GY; land(m); } }
      else if (r.st === 'drop') { m.dt0 += dt; if (m.dt0 < 0.3) { m.st = 'ledge'; } else { m.st = 'drop'; m.vx = SH * 0.9; if (!m.vy) m.vy = -SH * 1.2; m.vy += G * dt; m.x += m.vx * dt; m.y += m.vy * dt; if (m.y >= GY) { m.y = GY; dust(m.x, GY, 8); shake(4, 0.2); land(m); } } }
      else { m.a = Math.min(1, m.a + dt * 2.5); if (m.a >= 1) land(m); }
    });
    function land(m) {
      m.arr = null; m.st = 'walk'; m.a = 1; m.jf = -1;
      if (S.landing && has(m.id, 'drop')) play(m, 'drop', [3, 4, 5], 0.6);
      // join the trail where they touched down
      let best = 0, bd = 1e9; S.crumbs.forEach((c, k) => { const d = Math.abs(c.x - m.x); if (d < bd) { bd = d; best = k; } });
      m.cn = S.cBase + best;
    }
    if (all && S.F.every(m => !m.arr) && !S.auto && A.t > 1) { S.arrive = null; arrivedLine(); play(P, 'signal', [4], 0.7); }
  }

  /* ── The follower's grabs and peeks (Nov 27 2026; Kat: "she could get captured/grabbed and one of the characters can save
     her. Could make for some really good romance moments"; lines in grab-lines.js, EQX_GRAB_LINES). Nothing here changes a
     rule, a step or a room: they're moments on the floor.
     Grab: at Wrong or worse (stage 2+), once a floor (twice while the Mother is on it), some 8-18 s of walking after the floor
     turns Wrong, 75% each time. Two kinds:
       'solar'  it comes out of the dark AHEAD of her (the one time it's in front), `close`, then `reach`, and holds her
                (hurt 0-1), pulling her in; ← → / jump struggle (slows the pull). Her rescuer (a walker with run + act + hurt
                sheets: the romance partner in the party first, then Haechan, then anyone) shouts, runs between her and it,
                shoves it (act 1) and it comes apart (`vanish`); she goes down (hurt 2-3), they reach a hand down (act 0), she
                gets up (hurt 4-5, act 5), their line (romance / friend), her reply if it has one, their relief (act 3).
       'member' it takes the last one in line from behind; Solar can still walk: run back to them (within ~9 s) and she shoves
                it off and gives them a hand (their thanks line). Too slow: they tear free on their own.
     Peek (`peek` sheet: its own pillar): at Uneasy+ every 22-45 s while the follower isn't showing, a pillar gathers at the
     back edge of the screen and it looks round it; it ducks back if Solar turns to it, or after a few seconds.
     romance = the game save's link route (practice mode: always friend). Hooks: window.__eqxGrab(kind) starts one now,
     __eqxPeek() a peek; state() lists grab / peek. */
  // never Koromaru (art batch 223a: he has run / act / hurt now): a dog doesn't shove it off or give her a hand
  const FULL = id => id !== 'koromaru' && has(id, 'run') && has(id, 'act') && has(id, 'hurt');
  const NAMES = { solar: 'Solar', aigis: 'Aigis', akihiko: 'Akihiko', haechan: 'Haechan', hanni: 'Hanni', hyein: 'Hyein', jihoon: 'Jihoon',
    usher: '???', jungwon: 'Jungwon', junpei: 'Junpei', minji: 'Minji', mitsuru: 'Mitsuru', shinjiro: 'Shinjiro', yukari: 'Yukari', yunjin: 'Yunjin' };
  function gameS() { try { const G = W.parent !== W ? W.parent.FemcGame : W.FemcGame; return (G && G.S) || null; } catch (e) { return null; } }
  const romance = id => { const s = gameS(), p = s && s.links && s.links[id]; return !!(p && p.route === 'romance' && !p.reversed); };
  const glUsed = {};
  function pickLine(id, key, rom) {
    const set = ((W.EQX_GRAB_LINES || {})[id] || {})[key];
    const list = Array.isArray(set) ? set : set ? ((rom && set.romance) || set.friend || []) : [];
    if (!list.length) return null;
    const k = id + key + (rom ? 'r' : 'f');
    glUsed[k] = ((glUsed[k] != null ? glUsed[k] : Math.floor(Math.random() * list.length)) + 1) % list.length;
    return list[glUsed[k]];
  }
  function bubble(e, txt) { if (!txt) return; S.bubs = S.bubs.filter(b => b.e !== e); S.bubs.push({ e, txt, t: 0, life: clamp(1.8 + txt.length * 0.055, 2.2, 5.5) }); }
  const toward = (a, b) => Math.sign(b - a) || 1;
  function rejoin(m) {
    m.gc = false; m.one = null; m.run = false;
    let k = S.crumbs.length - 1, best = k, bd = 1e9;
    for (; k >= 0; k--) { const d = Math.abs(S.crumbs[k].x - m.x); if (d < bd) { bd = d; best = k; } if (d < STEP * 2) { best = k; break; } }
    m.cn = S.cBase + best; m.hurry = 1.2;
  }
  function runTo(m, x, dt, v) {
    const dx = x - m.x, s = Math.sign(dx) * Math.min(Math.abs(dx), (v || RUN_V * 1.05) * dt);
    m.x += s; m.f = Math.sign(dx) || m.f; m.moving = Math.abs(s) > 0.01; m.run = true; m.st = 'walk'; m.y = groundAt(m.x);
    if (m.moving) step(m, Math.abs(s), RUN_STRIDE, 'run');
    return Math.abs(dx) < 6;
  }
  function startGrab(force) {
    // never Koromaru: he's never hurt or endangered (Kat's rule); the last one in line who isn't him
    const P = S.P, T = S.thing, full = S.F.filter(m => FULL(m.id)), tail = S.F.filter(m => m.id !== 'koromaru').pop();
    if (!tail) return false;
    let kind = force || (full.length && Math.random() < 0.55 ? 'solar' : 'member');
    if (kind === 'solar' && !full.length) kind = 'member';
    if (S.hide) endHide('grab');   // hiding (Dec 13) doesn't hide anyone from the follower
    S.peek = null; S.auto = null; S.bubs = [];
    T.one = null; T.k = 'close'; T.fr = 0; T.a = 0.95; T.gone = 0;
    if (kind === 'solar') {
      const res = full.find(m => romance(m.id)) || full.find(m => m.id === 'haechan') || full[Math.floor(Math.random() * full.length)];
      S.grab = { kind, t: 0, st: 'show', res, rom: romance(res.id), pull: 0 };
      S.phase = 'grab'; clearKeys();
      T.x = P.x + P.f * SH * 1.05; T.face = -P.f;
      play(P, 'idle', [3], 0.45);
    } else {
      const back = toward(P.x, tail.x);
      S.grab = { kind, t: 0, st: 'show', vic: tail, rom: romance(tail.id) };
      tail.gc = true; tail.moving = false;
      T.x = tail.x + back * SH * 0.95; T.face = -back;
      play(tail, 'idle', [3], 0.45); play(P, 'idle', [3], 0.45);
    }
    S.F.forEach(m => { if (!m.gc && m !== (S.grab.res)) play(m, 'scared', [0], 0.9); });
    shake(8, 0.35); api.sfx('ko'); banner('ui-caughtup');
    cue('there.', T.x, GY - SH * 1.55, 'close');
    return true;
  }
  function upGrab(dt) {
    S.bubs = S.bubs.filter(b => (b.t += dt) < b.life);
    const P = S.P, T = S.thing, g = S.grab;
    if (!g) {
      if (S.sky) return;   // the Sky has no follower
      if (S.phase === 'walk' && !S.arrive && !S.auto && S.stage >= 2 && S.F.length && P.st === 'walk' && !S.peek
        && S.grabN < (S.map.reaper ? 2 : 1) && !api.busy()) {
        S.grabCD -= dt;
        if (S.grabCD <= 0) { S.grabCD = rnd(8, 18); if (Math.random() < 0.75) startGrab(); }
      }
      return;
    }
    g.t += dt;
    if (T.one) { T.one.t += dt; const sh = sheet('dread', T.one.k); if (!sh || T.one.t >= sh.n / place('dread', T.one.k).fps) { T.one = null; T.a = 0; } }
    else if (g.gone) T.a = Math.max(0, T.a - dt * 2.5);
    const vic = g.kind === 'solar' ? P : g.vic;
    const next = st => { g.st = st; g.t = 0; };
    const gone = () => { T.k = null; g.gone = true; if (dreadOne('vanish')) T.one = { k: 'vanish', t: 0 }; shake(6, 0.3); api.sfx('shatter'); };
    if (g.st === 'show') { if (g.t >= 0.45) { T.k = has('dread', 'reach') ? 'reach' : 'close'; next('reach'); play(vic, 'scared', [0], 9); } return; }
    if (g.st === 'reach') {
      T.fr = Math.min(4, Math.floor(g.t * 7));
      if (g.t >= 0.62) {
        play(vic, 'hurt', [0, 1], 0.35, () => play(vic, 'hurt', [1], 99));
        vic.f = g.kind === 'solar' ? toward(vic.x, T.x) : toward(vic.x, P.x);
        shake(5, 0.25); api.sfx('down');
        if (g.kind === 'solar') { g.res.gc = true; play(g.res, 'scared', [0], 0.3); bubble(g.res, pickLine(g.res.id, 'shout')); flash('Pull free! ← →'); }
        else { bubble(vic, pickLine(vic.id, 'cry') || 'Sol—!'); flash(`Go back for ${NAMES[vic.id] || 'them'}!`); }
        next('held');
      }
      return;
    }
    if (g.st === 'held') {
      const dir = toward(vic.x, T.x), gap = Math.abs(T.x - vic.x);
      if (gap > SH * 0.62) vic.x += dir * SH * (g.kind === 'solar' ? 0.32 : 0.24) * dt;
      vic.y = groundAt(vic.x);
      if (g.kind === 'solar') {
        if (g.t > 0.3) {
          const rx = P.x + dir * SH * 0.34;
          if (runTo(g.res, rx, dt)) { g.res.run = false; g.res.moving = false; g.res.f = toward(g.res.x, T.x); play(g.res, 'act', [1], 0.7); g.saver = g.res; next('shove'); }
        }
      } else {
        // Solar walks freely; reaching them in time she pulls them off it
        if (Math.abs(P.x - vic.x) < SH * 0.55 && P.st === 'walk') {
          S.phase = 'grab'; clearKeys(); S.auto = null;
          P.f = toward(P.x, T.x); play(P, 'act', [1], 0.7); g.saver = P; next('shove');
        } else if (g.t > 9) { g.saver = null; next('shove'); }
        else if (g.t > 3.5 && !g.hinted) { g.hinted = true; flash(`${NAMES[vic.id] || 'They'} — go back!`); }
      }
      return;
    }
    if (g.st === 'shove') {
      if (!g.gone && g.t >= (g.saver ? 0.18 : 0.1)) {
        gone();
        play(vic, 'hurt', [2, 3], 0.5, () => play(vic, 'hurt', [3], 99));
        if (!g.saver) bubble(vic, '…I’m okay. I’m okay.');
      }
      if (g.t >= 1.05) {
        if (g.saver) { g.saver.f = toward(g.saver.x, vic.x); play(g.saver, 'act', [0], 99); }
        const line = g.saver ? pickLine(g.kind === 'solar' ? g.saver.id : vic.id, g.kind === 'solar' ? 'rescue' : 'thanks', g.rom) : null;
        g.line = line;
        if (line && g.kind === 'solar') bubble(g.saver, line[0]);
        next('hand');
      }
      return;
    }
    if (g.st === 'hand') {
      if (g.t >= 0.9 && !g.up) {
        g.up = true;
        vic.f = g.saver ? toward(vic.x, g.saver.x) : vic.f;
        play(vic, 'hurt', [4, 5], 0.8, () => play(vic, 'act', [vic === P ? 5 : 3], 1.4));
        if (g.line && g.kind === 'member') bubble(vic, g.line[0]);
      }
      const reply = g.line && g.line[1], said = g.kind === 'solar' ? 1.9 : 2.6;
      if (g.t >= said && reply && !g.replied) { g.replied = true; bubble(g.kind === 'solar' ? P : g.saver, reply); if (g.saver && g.saver !== P) play(g.saver, 'act', [3], 1.4); }
      if (g.t >= said && !reply && g.saver && g.saver !== P && !g.relief) { g.relief = true; play(g.saver, 'act', [3], 1.4); }
      if (g.t >= said + (reply ? 2.2 : 1.4)) endGrab();
    }
  }
  function endGrab() {
    const g = S.grab, T = S.thing; if (!g) return;
    T.k = null; T.one = null; T.a = 0; T.gone = 8; T.face = 0;
    if (g.res) rejoin(g.res);
    if (g.vic) rejoin(g.vic);
    S.P.one = null; S.phase = 'walk'; S.grab = null; S.grabN++;
    S.F.forEach(m => { m.hurry = 1.2; });
  }
  function struggle() {
    const g = S.grab; if (!g || g.kind !== 'solar' || g.st !== 'held') return;
    const P = S.P; P.x -= toward(P.x, S.thing.x) * SH * 0.05; shake(2, 0.1);
  }
  function upPeek(dt) {
    const P = S.P, T = S.thing;
    if (!S.peek) {
      if (S.sky || !has('dread', 'peek') || S.grab || S.phase !== 'walk' || S.arrive || S.stage < 1 || T.a > 0.05) return;
      S.peekCD -= dt; if (S.peekCD > 0) return;
      S.peekCD = rnd(22, 45);
      startPeek();
      return;
    }
    const K = S.peek; K.t += dt; T.gone = Math.max(T.gone, 0.6);
    if (S.grab || S.phase !== 'walk') { S.peek = null; return; }
    const faced = toward(P.x, K.x) === P.f;
    if (K.st === 'in') { K.a = Math.min(1, K.a + dt * 0.8); K.fr = 0; if (K.a >= 1) { K.st = 'peek'; K.t = 0; } }
    else if (K.st === 'peek') {
      K.fr = Math.min(4, Math.floor(K.t * (RM() ? 9 : 2.2)));
      if (faced && K.fr >= 2) { K.st = 'duck'; K.t = 0; cue('—', K.x, GY - SH * 1.3, 'far'); }
      else if (K.t > 4.5) { K.st = 'duck'; K.t = 0; }
    } else { K.fr = K.t < 0.3 ? 5 : 0; if (K.t > 0.6) K.a = Math.max(0, K.a - dt * 1.1); if (K.a <= 0) S.peek = null; }
  }
  function startPeek() {
    const P = S.P, vw = viewW(), back = -P.f;
    const x = back < 0 ? S.cam.x + vw * rnd(0.05, 0.14) : S.cam.x + vw * rnd(0.86, 0.95);
    if (Math.abs(x - P.x) < SH * 1.2) return false;
    S.peek = { x, t: 0, a: 0, st: 'in', fr: 0, face: toward(x, P.x) };
    const tail = S.F[S.F.length - 1]; if (tail) { tail.look = 1; tail.lookT = 3; }
    return true;
  }
  function drawPeek() {
    const K = S.peek; if (!K || K.a < 0.02 || !has('dread', 'peek')) return;
    const sh = sheet('dread', 'peek'), idx = IDX().dread, pl = place('dread', 'peek'), k = SH * (idx.s || 1.5) * pl.s / sh.fig;
    const im = img(frameSrc('dread', 'peek', K.fr)), use = ok(im) ? im : K.lastIm; if (!use || !ok(use)) return; K.lastIm = use;
    cx.save(); tr(cx, 1); cx.globalAlpha = K.a * 0.9;
    if (!PERF()) { cx.shadowColor = 'rgba(200,18,40,.45)'; cx.shadowBlur = 5 * SC; }
    cx.translate(K.x, GY); if ((K.face < 0) !== !!pl.m) cx.scale(-1, 1);
    cx.drawImage(use, -sh.ax * k, -sh.gy * k, sh.w * k, sh.h * k);
    cx.restore();
  }
  function wrapText(t, n) { const out = []; let line = ''; t.split(' ').forEach(w => { if ((line + ' ' + w).trim().length > n && line) { out.push(line); line = w; } else line = (line + ' ' + w).trim(); }); if (line) out.push(line); return out; }
  function drawBubbles() {
    if (!S.bubs.length) return;
    tr(cx, 1);
    S.bubs.forEach(b => {
      const e = b.e, a = b.t < 0.18 ? b.t / 0.18 : b.t > b.life - 0.5 ? Math.max(0, (b.life - b.t) / 0.5) : 1;
      const hgt = SH * ((IDX()[AL(e.id)] || {}).s || 1), lines = wrapText(b.txt, 30), lh = 21;
      cx.font = 'italic 600 17px "Avenir Next Condensed", "Arial Narrow", sans-serif';
      const w = Math.max(90, ...lines.map(l => cx.measureText(l).width)) + 28, h = lines.length * lh + 30, vw = viewW();
      const x = clamp(e.x, S.cam.x + w / 2 + 8, S.cam.x + vw - w / 2 - 8), y = Math.max(10, e.y - hgt * 1.04 - h);
      cx.save(); cx.globalAlpha = a;
      cx.beginPath(); cx.moveTo(x - w / 2 + 8, y); cx.lineTo(x + w / 2, y); cx.lineTo(x + w / 2 - 8, y + h); cx.lineTo(x - w / 2, y + h); cx.closePath();
      cx.fillStyle = 'rgba(10,3,4,.88)'; cx.fill(); cx.strokeStyle = 'rgba(215,16,44,.85)'; cx.lineWidth = 1.5; cx.stroke();
      cx.fillStyle = '#d7102c'; cx.font = 'italic 800 12px "Avenir Next Condensed", "Arial Narrow", sans-serif'; cx.textAlign = 'left';
      cx.fillText((NAMES[e.id] || e.id).toUpperCase(), x - w / 2 + 14, y + 15);
      cx.fillStyle = '#f6efe9'; cx.font = 'italic 600 17px "Avenir Next Condensed", "Arial Narrow", sans-serif';
      lines.forEach((l, i) => cx.fillText(l, x - w / 2 + 14, y + 34 + i * lh));
      cx.restore();
    });
  }

  /* ── Small moments (Nov 27 2026; Kat: "lots of moments where there are interactions or events that use the various
     animations"; lines: grab-lines.js EQX_WALK_LINES). Moments only: no rule, step or room changes. Off while a grab, a door
     or an arrival is going on.
       trip    while walking, once a floor (40-90 s in): a walker with a hurt sheet goes down (hurt 1-3), the nearest other
               walker with an act sheet comes back and reaches a hand down (act 0), they get up (hurt 4-5); both say a line.
       shh     when the "breathing" behind a Shadow's door is close (Uneasy+): Solar signals for quiet (signal 3), everyone
               freezes a moment (scared 0), the nearest one whispers.
       startle a drip landing right by a walker (Uneasy+): they jump (idle 3) and laugh it off.
       huddle  at Lying and worse, standing still: everyone closes up behind her.
       shoulder the romance partner in the party (save's route) walks at her shoulder from Lying on; standing still a moment
               there, they reach for her hand (act 0, she looks back, idle 2) and say it; once a floor.
       after   after a won fight, sometimes (always-ish with the partner): one of them nods (act 5) or breathes out (act 3)
               and says a line; Solar answers if the line has a reply.
     Hooks: window.__eqxMoment('trip' | 'shh' | 'startle' | 'hand' | 'after'). */
  const WL_ = () => W.EQX_WALK_LINES || {};
  function walkLine(id, key, rom) {
    const set = (WL_()[id] || {})[key];
    const list = Array.isArray(set) ? set : set ? ((rom && set.romance) || set.friend || []) : [];
    if (!list.length) return null;
    const k = 'w' + id + key + (rom ? 'r' : 'f');
    glUsed[k] = ((glUsed[k] != null ? glUsed[k] : Math.floor(Math.random() * list.length)) + 1) % list.length;
    return list[glUsed[k]];
  }
  // delayed lines run on the walk's own clock (paused with it), not on wall time
  function later(sec, fn) { S.later.push({ t: sec, fn }); }
  const mateOf = () => S.F.find(m => has(m.id, 'act') && romance(m.id) && (WL_()[m.id] || {}).hand) || null;
  const calmNow = () => S.phase === 'walk' && !S.arrive && !S.grab && !S.mom && !S.hide && !api.busy();
  function startTrip() {
    const vs = S.F.filter(m => m.id !== 'koromaru' && has(m.id, 'hurt') && !m.gc && m.st === 'walk');
    if (!vs.length) return false;
    const v = vs[Math.floor(Math.random() * vs.length)];
    const hs = S.F.filter(m => m !== v && m.id !== 'koromaru' && has(m.id, 'act') && !m.gc).sort((a, b) => Math.abs(a.x - v.x) - Math.abs(b.x - v.x));
    const h = hs[0] || null;
    v.gc = true; v.moving = false; if (h) h.gc = true;
    play(v, 'hurt', [1, 2, 3], 0.55, () => play(v, 'hurt', [3], 99)); dust(v.x, GY, 6); cue('—!', v.x, GY - SH * 1.1, 'close');
    S.mom = { k: 'trip', t: 0, v, h };
    return true;
  }
  function upTrip(dt) {
    const g = S.mom, v = g.v, h = g.h; g.t += dt;
    if (h && !g.there) {
      const tx = v.x + (h.x > v.x ? 1 : -1) * SH * 0.32, dx = tx - h.x, s = Math.sign(dx) * Math.min(Math.abs(dx), WALK_V * 1.3 * dt);
      h.x += s; h.f = Math.sign(dx) || h.f; h.moving = Math.abs(s) > 0.01; h.y = groundAt(h.x);
      if (h.moving) step(h, Math.abs(s), STRIDE, 'walk');
      if (Math.abs(dx) < 4 || g.t > 2.5) { g.there = true; g.t = 0; h.moving = false; h.f = toward(h.x, v.x); play(h, 'act', [0], 99); bubble(h, walkLine(h.id, 'help')); }
      return;
    }
    if (!h && !g.there) { g.there = true; g.t = 0; }
    if (g.t > 0.8 && !g.up) { g.up = true; play(v, 'hurt', [4, 5], 0.7); later(RM() ? 0.1 : 0.5, () => { if (S.mom === g) bubble(v, walkLine(v.id, 'trip')); }); }
    if (g.t > 2.2) { if (h) { h.one = null; rejoin(h); } v.one = null; rejoin(v); S.mom = null; }
  }
  function shh(x) {
    const P = S.P; if (!calmNow() || S.shhCD > 0 || S.stage < 1) return false;
    S.shhCD = rnd(28, 45);
    if (has('solar', 'signal') && P.st === 'walk' && !P.one) play(P, 'signal', [3], 0.9);
    S.F.forEach((m, i) => { m.hold = 1.3 + i * 0.15; play(m, 'scared', [0], 1.1 + i * 0.1); });
    const near = S.F.slice().sort((a, b) => Math.abs(a.x - P.x) - Math.abs(b.x - P.x))[0];
    if (near) later(RM() ? 0.1 : 0.7, () => { if (!S.grab) bubble(near, walkLine(near.id, 'shh')); });
    return true;
  }
  function startle(x) {
    if (!calmNow() || S.stCD > 0 || S.stage < 1) return false;
    const m = S.F.find(e => Math.abs(e.x - x) < SH * 1.1 && !e.one && !e.gc); if (!m) return false;
    S.stCD = rnd(35, 60);
    const laugh = () => { if (S && !S.grab) bubble(m, walkLine(m.id, 'laugh')); };
    if (has(m.id, 'startle')) { m.hold = Math.max(m.hold || 0, 1.4); play(m, 'startle', [0, 1, 2, 3, 3, 4, 5], 1.4, laugh); }   // art batch 207
    else play(m, 'idle', [3], 0.5, laugh);
    return true;
  }
  function handMoment(force) {
    const P = S.P, mate = S.mate; if (!mate || (S.handDone && !force)) return false;
    S.handDone = true;
    mate.f = toward(mate.x, P.x); play(mate, 'act', [0], 2.2);
    if (has('solar', 'turn')) play(P, 'turn', [0, 1, 2, 3, 4, 4, 4, 4, 4, 3, 2, 1], 1.6); else play(P, 'idle', [2], 1.6);
    const line = walkLine(mate.id, 'hand', true); if (!line) return true;
    bubble(mate, line[0]);
    if (line[1]) later(RM() ? 0.3 : 2.0, () => { if (!S.grab) bubble(P, line[1]); });
    return true;
  }
  function afterFight() {
    const mate = S.mate, pool = S.F.filter(m => (WL_()[m.id] || {}).after);
    const who = mate && Math.random() < 0.85 ? mate : pool[Math.floor(Math.random() * pool.length)];
    if (!who) return false;
    const rom = who === mate, line = walkLine(who.id, 'after', rom); if (!line) return false;
    play(who, 'act', [rom ? 3 : 5], 1.2); who.f = toward(who.x, S.P.x);
    bubble(who, line[0]);
    if (line[1]) later(RM() ? 0.3 : 1.9, () => { if (!S.grab) bubble(S.P, line[1]); });
    return true;
  }
  function upMoments(dt) {
    const P = S.P;
    S.later = S.later.filter(l => { l.t -= dt; if (l.t > 0) return true; if (S) l.fn(); return false; });
    if (S.shhCD > 0) S.shhCD -= dt; if (S.stCD > 0) S.stCD -= dt;
    if (S.mom) { if (S.grab || S.phase !== 'walk') { const g = S.mom; [g.v, g.h].forEach(m => { if (m) { m.one = null; rejoin(m); } }); S.mom = null; } else upTrip(dt); return; }
    if (S.afterT != null) { S.afterT -= dt; if (S.afterT <= 0) { S.afterT = null; if (calmNow()) afterFight(); } }
    if (!calmNow()) return;
    // trip: once a floor, while she's walking
    if (!S.tripDone && P.moving && S.F.length >= 1) { S.tripT -= dt; if (S.tripT <= 0) { S.tripDone = true; if (Math.random() < 0.65) startTrip(); } }
    // the partner's hand: Lying or worse, standing still a moment, close by
    if (S.mate && S.stage >= 3 && !S.handDone && !P.moving) {
      S.stillT = (S.stillT || 0) + dt;
      if (S.stillT > 1.3 && Math.abs(S.mate.x - P.x) < SH * 0.9) handMoment();
    } else if (P.moving) S.stillT = 0;
  }
  W.__eqxMoment = k => {
    if (!S) return false;
    if (k === 'trip') { S.tripDone = true; return startTrip(); }
    if (k === 'shh') { S.shhCD = 0; return shh(S.P.x); }
    if (k === 'startle') { S.stCD = 0; const m = S.F[0]; return !!m && startle(m.x); }
    if (k === 'hand') { S.mate = S.mate || S.F.find(m => has(m.id, 'act') && (WL_()[m.id] || {}).hand) || null; return handMoment(true); }
    if (k === 'after') return afterFight();
    return false;
  };

  /* ── Hiding (Dec 13 2026; Kat: "yes we need to make hiding poses"; EQUINOX-ART-WIRING 38 signal 5 and 76) ──
     Cover, worked out from the floor's own layout (no new data): the wall beside every visible door and the way down (each
     side, 0.62 of a door's width out from its middle: just past the frame) and each pile of jump rubble (each side, crouched
     behind it). Spots closer than 0.35 Solar-heights merge into one; none where a lamp lights the floor (lampAt > 0.3).
     Hold V (the pad's LT, which arrives as Tab: by cover it hides instead of "come on"; phones: the HIDE button that shows
     by cover) within 0.35 of a spot: Solar slides onto it facing the door / the rubble, her phone light goes out (no cone,
     no glint, almost no glow round her: lightAt and drawMask fade with S.hk over 0.25 s), and the party tucks in behind her
     in a line (their `hide` sheet once it's cut: 0 pressed flat to the wall, 1 holding their breath, 2 crouched behind cover,
     3 crouched holding their breath, 4 peeking, 5 easing out; the breath frames while a Worn is within 1.3 Solar-heights, the
     first in line peeks once one has gone past; until the sheet exists: idle 4 crouching, Koromaru idle 5 lying down,
     dimmed). Solar: signal 5 at a wall, idle 4 behind rubble.
     The deal: a Worn that hasn't noticed her can't notice her while she hides (after a 0.15 s beat to get in place). If her
     spot is within 2.2 Solar-heights of its door it comes looking: it paces out past her (a little faster), ~0.8 beyond, and
     turns back. Once it has gone past, it walks on with its back to her (w.back) and won't notice her even out of cover until
     it turns round (+0.6 s): that's the moment to slip past its door. It doesn't help once it has seen her ("!": it keeps
     coming and takes her in), in a lamp's light, against the follower (a grab ends the hiding) or the Mother. Letting go,
     moving, jumping, going in, running, sneaking or the light (F) brings her out. No rule, step count or room changes.
     First time by cover: Fuuka's tip `eqx-hide` (battle.js api.tip, Equinox-only branch); her notes topic `eqx-hide` (Hiding).
     Hooks: __eqxHide(true | false), __eqxWalkState().hide / .covers, worn[5] = 1 while its back is to her. */
  const HIDE_R = 0.35, HIDE_SEEK = 2.2;
  function lampAt(x) {
    let l = 0;
    S.map.nodes.forEach(n => {
      if (!visible(n) || propOf(n) !== 'lamp') return; const lx = S.lay.spots[n.id]; if (lx == null) return;
      l = Math.max(l, (n.used ? 0.5 : 0.8) * (1 - Math.abs(x - lx) / (SH * (n.used ? 1.1 : 1.7))));
    });
    return l;
  }
  let covS = null, covT = -1, covL = [];
  function coverList() {
    if (covS === S && covT === S.t) return covL;
    const out = [], off = S.lay.DOOR * 0.62;
    S.map.nodes.forEach(n => {
      if (n.type === 'start' || !visible(n)) return; const x = S.lay.spots[n.id]; if (x == null) return;
      const k = propOf(n); if (k !== 'door' && k !== 'stairs') return;
      out.push({ x: x - off, f: 1, low: 0 }, { x: x + off, f: -1, low: 0 });   // facing the door, the party behind, away from it
    });
    S.lay.rubble.forEach(r => { out.push({ x: r.x - r.w * 0.56, f: 1, low: 1 }, { x: r.x + r.w * 0.56, f: -1, low: 1 }); });
    out.sort((a, b) => a.x - b.x);
    const m = [];
    out.forEach(c => { const p = m[m.length - 1]; if (p && p.low === c.low && c.x - p.x < SH * 0.35) { p.x = (p.x + c.x) / 2; p.f = 0; } else m.push(Object.assign({}, c)); });
    covS = S; covT = S.t;
    covL = m.filter(c => c.x > -SH * 0.3 && c.x < S.lay.end - SH * 0.5 && lampAt(c.x) <= 0.3);
    return covL;
  }
  function coverNear() {
    if (!S || S.P.st !== 'walk' || S.phase !== 'walk' || S.arrive) return null;
    let best = null, bd = SH * HIDE_R;
    coverList().forEach(c => { const d = Math.abs(c.x - S.P.x); if (d < bd) { bd = d; best = c; } });
    return best;
  }
  const hidNow = () => !!(S.hide && S.hide.t > 0.15);
  function startHide(src) {
    if (!S || S.hide || frozen() || S.grab || S.mom) return false;
    const P = S.P; if (P.st !== 'walk' || P.jc > 0) return false;
    const c = coverNear(); if (!c) return false;
    const seen = Object.values(S.wn).some(w => !w.gone && (w.st === 'notice' || w.st === 'chase'));
    S.hide = { c, t: 0, src: src || 'key', f: c.f || P.f, seen, near: false, peek: false, passed: 0 };
    S.auto = null; P.one = null; P.turn = null; P.run = false; P.back = false; P.moving = false;
    keys.left = keys.right = keys.run = keys.down = keys.light = false;
    S.F.forEach(m => { m.one = null; m.hurry = 0; });
    api.sfx('move');
    flash(seen ? 'It already saw you' : 'Hiding');
    return true;
  }
  let noCoverT = 0;
  function noCover() { if (S.t - noCoverT < 1.5) return; noCoverT = S.t; flash('Nothing to hide behind'); }
  function endHide(why) {
    const H = S && S.hide; if (!H) return;
    S.hide = null;
    const P = S.P;
    // everyone steps back onto her trail where they stand: a fresh trail from the last of them up to her, so nobody jumps
    if (S.F.length) {
      const far = S.F.reduce((a, m) => (Math.abs(m.x - P.x) > Math.abs(a - P.x) ? m.x : a), P.x);
      const n = Math.max(1, Math.ceil(Math.abs(P.x - far) / STEP));
      S.crumbs = []; S.cBase = 0;
      for (let k = 0; k <= n; k++) S.crumbs.push({ x: far + (P.x - far) * k / n, y: GY, st: 'walk' });
      S.F.forEach(m => {
        let bi = 0, bd = 1e9; S.crumbs.forEach((c, k) => { const d = Math.abs(c.x - m.x); if (d < bd) { bd = d; bi = k; } });
        m.cn = bi; m.hid = 0; m.y = GY; m.st = 'walk';
        if (why !== 'grab' && has(m.id, 'hide')) play(m, 'hide', [5], 0.45);
      });
    }
    if (why === 'let' && H.t > 1.2 && has('solar', 'signal')) play(P, 'signal', [4], 0.6);
    if (why === 'light') flash('Light on');
  }
  function upHide(dt) {
    const H = S.hide;
    S.hk = clamp(S.hk + (H ? 1 : -1) * dt / (RM() ? 0.08 : 0.25), 0, 1);
    if (!H) return;
    const P = S.P;
    if (frozen() || S.grab || P.st !== 'walk') return endHide('stop');
    H.t += dt;
    P.x += clamp(H.c.x - P.x, -SH * 2 * dt, SH * 2 * dt); P.f = H.f; P.y = GY; P.moving = false;
    const ws = Object.values(S.wn).filter(w => !w.gone && w.a > 0.05);
    H.near = ws.some(w => Math.abs(w.x - P.x) < SH * 1.3);
    H.peek = ws.some(w => w.back);
  }
  // the party tucks in behind her (called from upFollowers while she hides)
  function hideFollow(m, i, dt) {
    const H = S.hide, gap = SH * (m.id === 'koromaru' ? 0.16 : 0.2), tx = H.c.x - H.f * (SH * 0.26 + i * gap), dx = tx - m.x;
    if (Math.abs(dx) > 3) {
      const s = Math.sign(dx) * Math.min(Math.abs(dx), WALK_V * 0.9 * dt);
      m.x += s; m.f = Math.sign(dx); m.moving = true; m.sneak = true; m.run = false; m.hid = 0;
      step(m, Math.abs(s), STRIDE * 0.6, 'sneak');
    } else { m.moving = false; m.f = H.f; m.hid = Math.min(1, (m.hid || 0) + dt * 4); }
    m.y = GY; m.st = 'walk'; m.jf = -1; m.look = 0; m.lk = 0; m.hold = 0;
    return true;
  }
  // the frame of someone hiding: Solar's signal 5 / idle 4; the party's hide sheet, else crouched (Koromaru lying down)
  function hideFrame(e) {
    const H = S.hide, low = H.c.low;
    let kind, fr;
    if (e === S.P) {
      const sg = sheet('solar', 'signal');
      if (!low && sg && sg.n > 5) { kind = 'signal'; fr = 5; } else { kind = 'idle'; fr = 4; }
    } else if (has(e.id, 'hide')) {
      kind = 'hide'; fr = low ? (H.near ? 3 : 2) : (H.near ? 1 : 0);
      if (H.peek && S.F[0] === e) fr = 4;
    } else { kind = 'idle'; fr = e.id === 'koromaru' ? 5 : 4; }
    const sh = sheet(e.id, kind); if (!sh) return null;
    return { kind, fr: ((fr % sh.n) + sh.n) % sh.n, sh };
  }
  const hideKey = () => root.classList.contains('bt-pad') ? (root.classList.contains('bt-pad-ps') ? 'L2' : 'LT') : (W.matchMedia && W.matchMedia('(pointer: coarse)').matches ? 'HIDE' : 'V');
  // Fuuka's tip and her notes (battle.js D.tips / D.glossary; the tip shows through api.tip, the Equinox-only walk api)
  const BD = W.FEMC_BATTLE_DATA;
  if (BD && BD.tips) BD.tips['eqx-hide'] = ['eqx-hide', 'By a wall next to a door, or behind rubble, hold V (LT on a pad) to hide. Your light goes out, and a Worn that hasn’t seen you will walk right past. Move or let go to come out.'];
  if (BD && Array.isArray(BD.glossary) && !BD.glossary.some(g => g.id === 'eqx-hide')) {
    const at = BD.glossary.findIndex(g => g.id === 'eqx-eyes');
    BD.glossary.splice(at < 0 ? BD.glossary.length : at + 1, 0, { id: 'eqx-hide', name: 'Hiding', text: 'Next to a door (the wall just beside its frame), or behind a pile of rubble, hold V (LT on a pad; HIDE on a phone) to hide. Your phone light goes out and everyone tucks in behind you. A Worn that hasn’t noticed you can’t see you while you hide, and if you’re near its door it comes looking: it walks right past you, a little way on, then turns back. While its back is to you, it won’t notice you even out in the open, so that’s when to slip past its door. Hiding won’t help once it has seen you (a “!”), in a lamp’s light, or against whatever follows you. Moving, jumping, the light (F) or letting go brings you out.' });
  }

  /* ── Update ── */
  function viewW() { return dom ? dom.cv.clientWidth / Math.max(1, dom.cv.clientHeight) * VH : VH * 16 / 9; }
  function update(dt) {
    S.t += dt;
    const P = S.P;
    if (S.arrive) { upArrival(dt); if (S.arrive) { upPlayer(dt, true); } }
    else upPlayer(dt, false);
    upHide(dt);   // hiding (Dec 13)
    record();
    upFollowers(dt);
    upOne(P, dt); S.F.forEach(m => upOne(m, dt));
    upDread(dt);
    upGrab(dt);
    upPeek(dt);
    upMoments(dt);
    if (WD()) WD().update(dt, S);
    upDoors(dt);
    upSmall(dt);
    upWander(dt); upStalker(dt); upUsher(dt); upFx(dt); upDrift(dt);
    // camera: ahead of Solar the way she faces
    const vw = viewW(), gb = S.grab && S.grab.kind === 'member' && !S.grab.gone ? (P.x + S.thing.x) / 2 - vw / 2 : null;   // a grab behind: show both
    const want = gb != null ? gb : P.x - vw * (P.f > 0 ? 0.42 : 0.58);
    S.cam.x += (clamp(want, -SH * 0.6, Math.max(-SH * 0.6, S.lay.end - vw)) - S.cam.x) * Math.min(1, dt * (RM() ? 10 : 3.2));
    if (S.shake.t > 0) { S.shake.t -= dt; const k = S.shake.m * Math.max(0, S.shake.t / S.shake.T); S.shake.x = rnd(-k, k); S.shake.y = rnd(-k, k); } else S.shake.x = S.shake.y = 0;
    paintHud();
  }
  function upPlayer(dt, arriving) {
    const P = S.P;
    let dir = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
    if (S.auto && !arriving || (S.auto && arriving && P.st === 'walk' && !P.one)) {
      const dx = S.auto.x - P.x;
      if (Math.abs(dx) < 6) { const r = S.auto.res; S.auto = null; dir = 0; if (r) r(); }
      else dir = dx > 0 ? 1 : -1;
    } else if (arriving || S.phase !== 'walk') dir = S.auto ? dir : 0;
    if (S.phase === 'going' && !S.auto) dir = 0;
    P.moving = false; P.px = P.x;
    if (P.fade) { P.a = clamp(P.a + P.fade * dt * (P.fade < 0 ? 2.6 : 2.2), 0, 1); if ((P.fade < 0 && P.a <= 0) || (P.fade > 0 && P.a >= 1)) P.fade = 0; }
    if (P.st === 'down') { P.sink = Math.min(1, P.sink + dt * 0.95); P.ph += dt * place('solar', 'stairs').fps; P.x -= SH * 0.25 * dt; P.moving = true; return; }
    if (P.st === 'up') { P.sink = Math.min(1, P.sink + dt * 0.8); P.ph -= dt * place('solar', 'climb').fps; P.x += clamp((S.upX || P.x) - P.x, -SH * dt, SH * dt); P.moving = true; return; }
    if (P.st === 'climb' || P.st === 'drop' || P.st === 'ledge') return;
    if (S.hide) { if (keys.left || keys.right) endHide('move'); else { P.moving = false; return; } }   // hiding: still (the touch pad's arrows bring her out)
    if (P.landT > 0) P.landT -= dt;
    if (P.st === 'walk' && P.jc > 0) { P.jc -= dt; if (dir) face(P, dir); if (P.jc <= 0) takeoff(dir); return; }
    if (P.st === 'walk') {
      // Nov 30 fix (Kat: "Solar's walk freezes"): P.jf (the air frame) used to stay at its last value after landing, and frameOf
      // draws the jump sheet whenever jf >= 0, so after her first jump / fall off rubble she showed one jump frame (it looks like
      // her run) while walking, running or standing, until the next room. On the ground she has no air frame.
      P.jf = -1;
      if (P.one && (P.one.kind === 'act' || P.one.kind === 'hurt' || P.one.kind === 'drop' || (P.one.kind === 'light' && P.one.frames[0] >= 3))) dir = 0;
      const back = keys.down && dir !== 0 && !S.auto;
      P.back = back;
      if (dir && !back) face(P, dir);
      P.run = (keys.run || (S.auto && Math.abs(S.auto.x - P.x) > SH * 3)) && dir !== 0 && !back;
      const v = back ? WALK_V * 0.6 : P.run ? RUN_V : S.sneak ? WALK_V * SNEAK_K : WALK_V;
      const lk = P.landT > 0 ? 0.5 : 1;
      let nx = clamp(P.x + dir * v * dt * lk, -SH * 0.4, S.lay.end - SH * 0.4);
      const gF = dir ? groundAt(nx + dir * SH * 0.06) : GY;
      if (gF < P.y - 4) { nx = P.x; if (S.auto) tryJump(); }
      const d = Math.abs(nx - P.x); P.moving = d > 0.01; P.x = nx;
      const gN = groundAt(P.x);
      if (gN > P.y + 4) { P.st = 'air'; P.vx = dir * v; P.vy = 0; P.coy = 0.1; P.jumped = false; P.jt = 0; return; }
      P.y = gN;
      if (P.moving) step(P, d, P.run ? RUN_STRIDE : S.sneak && !back ? STRIDE * 0.6 : STRIDE, P.run ? 'run' : back ? 'scared' : S.sneak ? 'sneak' : 'walk');
    } else if (P.st === 'air') {
      P.coy -= dt; P.moving = true; P.jt += dt;
      if (dir) face(P, dir);
      const tv = dir * (keys.run ? RUN_V : WALK_V), ac = (dir ? 1500 : 500) * dt;
      P.vx += clamp(tv - P.vx, -ac, ac);
      const held = keys.jump && P.hold > 0 && P.vy < 0;
      P.hold = keys.jump ? P.hold - dt : 0;
      P.vy = Math.min(2400, P.vy + G * (held ? HOLD_G : 1) * dt);
      let ax = clamp(P.x + P.vx * dt, -SH * 0.4, S.lay.end - SH * 0.4);
      const ay = P.y + P.vy * dt;
      if (groundAt(ax) < Math.min(P.y, ay) - 1) { ax = P.x; P.vx = 0; }
      P.x = ax;
      const g = groundAt(P.x);
      if (P.vy >= 0 && ay >= g) { P.y = g; P.st = 'walk'; P.jf = -1; P.landT = 0.15; P.vy = 0; dust(P.x, g, 7); fxPush('land', [0, 1, 2], P.x, g, SH * 0.45, 'b', 0.36); const lc = S.crumbs[S.crumbs.length - 1]; if (lc && lc.st === 'air') S.crumbs.push({ x: P.x, y: g, st: 'air', jf: 5, j1: 1 }); P.jumped = false; return; }
      P.y = ay;
      P.jf = P.jumped && P.jt < 0.07 ? 1 : P.vy < -300 ? 2 : P.vy < 300 ? 3 : 4;
    }
  }
  function face(e, dir) {
    if (dir === e.f) return;
    if (e === S.P) { S.lastTurn = S.t; if (has('solar', 'signal') && !e.run && e.st === 'walk' && !RM()) e.turn = { from: e.f, t: 0 }; }
    e.f = dir;
  }
  function step(e, d, stride, kind) {
    const n = (sheet(e.id, kind) || sheet(e.id, 'walk')).n;
    const before = Math.floor(e.ph / (n / 2));
    e.ph += d / stride * n;
    if (e === S.P && Math.floor(e.ph / (n / 2)) !== before && !S.sneak) {
      cue(e.run ? 'step' : 'step.', e.x - e.f * 8, e.y - 6, 'step');
      // a scuff at the heel: running anywhere, every step on the wet blocks (the Doorstep, the Second Hill, the Tree)
      const wet = WET[S.bn]; if (e.run || wet) fxPush('steps', wet ? [3, 4, 5] : [0, 1, 2], e.x - e.f * SH * 0.12, e.y, SH * (e.run ? 0.3 : 0.22), 'b', 0.42, e.f < 0);
    }
  }
  function tryJump() {
    const P = S.P;
    if (!S || frozen() && !S.auto) return;
    if (P.st === 'walk' && P.jc <= 0 && !(P.one && P.one.kind !== 'signal')) { P.jc = RM() ? 0.04 : CROUCH; return; }
    if (P.st === 'air' && P.coy > 0 && !P.jumped) takeoff((keys.right ? 1 : 0) - (keys.left ? 1 : 0));
  }
  function takeoff(dir) {
    const P = S.P;
    P.st = 'air'; P.vy = -JV; P.vx = dir * (keys.run ? RUN_V : WALK_V); P.hold = keys.jump ? HOLD : 0; P.jt = 0; P.jumped = true; P.coy = 0; P.pj0 = true;
    dust(P.x, P.y, 4);
  }
  function record() {
    const P = S.P;
    if (S.arrive && P.st !== 'walk' && P.st !== 'air') return;
    if (P.st === 'down' || P.st === 'up') return;
    const air = P.st === 'air';
    let lc = S.crumbs[S.crumbs.length - 1], dx = P.x - lc.x, dy = P.y - lc.y, d = air ? Math.abs(dx) : Math.hypot(dx, dy);
    while (d >= STEP) {
      const u = STEP / d;
      lc = { x: lc.x + dx * u, y: lc.y + dy * u, st: air ? 'air' : 'walk', run: P.run, sneak: S.sneak, jf: air ? P.jf : -1 };
      if (P.pj0 && air) { lc.j0 = 1; P.pj0 = false; }
      S.crumbs.push(lc); dx = P.x - lc.x; dy = P.y - lc.y; d = air ? Math.abs(dx) : Math.hypot(dx, dy);
    }
    if (S.crumbs.length > 600) { const cut = S.crumbs.length - 600; S.crumbs.splice(0, cut); S.cBase += cut; }
  }
  const crumbAt = n => S.crumbs[clamp(Math.floor(n) - S.cBase, 0, S.crumbs.length - 1)];
  function upFollowers(dt) {
    const lastN = S.cBase + S.crumbs.length - 1, P = S.P;
    S.F.forEach((m, i) => {
      if (m.arr || m.gc) return;
      m.px = m.x;
      if (S.hide && hideFollow(m, i, dt)) return;   // hiding: tucked in behind her (Dec 13)
      if (m.fade) { if (m.delay > 0) { m.delay -= dt; } else { m.a = clamp(m.a + m.fade * dt * 2.4, 0, 1); if (m.a >= 1 || m.a <= 0) m.fade = 0; } }
      if (m.toDoor) { // following Solar through a door
        m.toDoor.t += dt; if (m.toDoor.t < 0) return;
        const dx = m.toDoor.x - m.x; if (Math.abs(dx) > 4) { const s = Math.sign(dx) * Math.min(Math.abs(dx), WALK_V * dt); m.x += s; m.f = Math.sign(dx); m.moving = true; step(m, Math.abs(s), STRIDE, 'walk'); }
        else { m.moving = false; m.a = Math.max(0, m.a - dt * 3); }
        return;
      }
      if (m.goDown) {
        m.goDown.t += dt; if (m.goDown.t < 0) return;
        const dx = m.goDown.x - m.x;
        if (Math.abs(dx) > 4 && !m.sinkOn) { const s = Math.sign(dx) * Math.min(Math.abs(dx), WALK_V * dt); m.x += s; m.f = Math.sign(dx); m.moving = true; step(m, Math.abs(s), STRIDE, 'walk'); }
        else if (m.goDown.up) { m.sinkOn = true; m.st = 'up'; m.moving = true; m.sink = Math.min(1, (m.sink || 0) + dt * 0.8); m.ph -= dt * place(m.id, 'climb').fps; }
        else { m.sinkOn = true; m.st = 'down'; m.moving = true; m.sink = Math.min(1, (m.sink || 0) + dt * 0.95); m.x -= SH * 0.25 * dt; m.ph += dt * place(m.id, 'stairs').fps; }
        return;
      }
      if (m.cn < S.cBase) m.cn = S.cBase;
      // huddle at Lying+ when she stops; the romance partner walks at her shoulder from Lying on (Small moments)
      const slot = m === S.mate && S.stage >= 3 ? 0.5 : (i + 1) * (S.stage >= 3 && !P.moving ? 0.62 : 1);
      let tgt = lastN - slot * GAP;
      const cur = crumbAt(m.cn);
      if (P.st === 'walk') while (tgt < lastN && crumbAt(tgt).st === 'air') tgt++;
      if (cur.st === 'air') tgt = Math.max(tgt, Math.min(lastN, m.cn + 44 * dt * (RUN_V / 230)));
      if (m.landT > 0) m.landT -= dt;
      if (m.lk > 0.02 && tgt > m.cn + 1 && !(m.hold > 0) && has(m.id, 'turn')) { m.look = 0; m.lkBack = true; m.hold = m.lk * 0.5 + 0.03; }   // turn back first
      if (m.hold > 0) m.hold -= dt;
      else if (tgt > m.cn) {
        const sp = (m.hurry > 0 ? 1.4 : 1) * (crumbAt(Math.max(m.cn, tgt)).run ? RUN_V : WALK_V) * 1.08 / STEP;
        let nn = Math.min(tgt, m.cn + sp * dt);
        for (let k = Math.floor(m.cn) + 1; k <= Math.floor(nn); k++) {
          const ck = crumbAt(k);
          if (ck.j0 && m.j0Seen !== k) { nn = k - 1; m.hold = 0.07 + rnd(0, 0.07) + i * 0.025; m.j0Seen = k; break; }
          if (ck.j1) { m.landT = 0.15; dust(ck.x, ck.y, 4); }
        }
        if (nn > m.cn) m.cn = nn;
        if (m.j0Seen && m.cn >= m.j0Seen) m.j0Seen = 0;
      }
      if (m.hurry > 0) m.hurry -= dt;
      m.cn = Math.min(m.cn, lastN);
      const c0 = crumbAt(m.cn), c1 = crumbAt(m.cn + 1), fr = Math.floor(m.cn) + 1 > lastN ? 0 : m.cn - Math.floor(m.cn);
      const nx = c0.x + (c1.x - c0.x) * fr, ny = c0.y + (c1.y - c0.y) * fr;
      const dx = nx - m.x, d = Math.abs(dx);
      m.moving = d > 0.05;
      m.run = !!c0.run; m.sneak = !!c0.sneak;
      if (m.moving && c0.st !== 'air') step(m, d, m.run ? RUN_STRIDE : m.sneak ? STRIDE * 0.6 : STRIDE, m.run ? 'run' : m.sneak ? 'sneak' : 'walk');
      if (m.moving && d > 0.05) m.f = dx > 0 ? 1 : -1;
      else if (!m.moving && m.faceT > 0) m.faceT -= dt;   // turned to something on purpose (well-dark.js: Koromaru at the dark)
      else if (!m.moving && Math.abs(P.x - m.x) > 2) m.f = P.x > m.x ? 1 : -1;
      m.x = nx; m.y = ny; m.st = c0.st === 'air' ? 'air' : 'walk';
      m.jf = m.hold > 0 ? 0 : c0.st === 'air' ? c0.jf : m.landT > 0 ? 5 : -1;
      // the turn sheet's progress (art batch 207): out while looking and standing, back otherwise (~0.5 s each way)
      if (has(m.id, 'turn')) {
        const want = m.look && !m.moving && !m.lkBack ? 1 : 0;
        m.lk = clamp((m.lk || 0) + (want ? 1 : -1) * dt / (RM() ? 0.15 : 0.5), 0, 1);
        m.lkT = m.lk >= 1 ? (m.lkT || 0) + dt : 0;
        if (m.lkBack && m.lk <= 0) m.lkBack = false;
      }
      // glancing back: more when standing; the last one keeps looking toward the follower once it shows
      m.lookT -= dt;
      if (i === S.F.length - 1 && S.thing.a > 0.3) { m.look = 1; m.lookT = 1; return; }
      if (m.lookT <= 0) {
        if (m.look) { m.look = 0; m.lookT = rnd(2.5, 6); }
        else if (Math.random() < (m.moving ? 0.15 : 0.5)) { m.look = 1; m.lookT = rnd(1, 2); }
        else m.lookT = rnd(1, 3);
      }
    });
  }
  function upOne(e, dt) {
    if (e.turn) { e.turn.t += dt; if (e.turn.t > 0.18) e.turn = null; }
    if (!e.one) return;
    e.one.t += dt;
    if (e.one.t >= e.one.dur) { const th = e.one.then; e.one = null; if (th) th(); }
  }

  /* ── Dread: the map's step meter as a mood ── */
  function dreadNow() {
    if (S.map.reaper) return 100;
    if (S.map.reaperGone) return 0;
    const v = S.map.steps / Math.max(1, api.stepsMax) * 100;
    return api.calm ? Math.min(60, v) : Math.min(100, v);
  }
  function upDread(dt) {
    const d = dreadNow(), st = S.map.reaper ? 4 : d >= 75 ? 3 : d >= 50 ? 2 : d >= 25 ? 1 : 0, P = S.P;
    if (st !== S.stage) {
      if (st > S.stage && S.phase === 'walk' && !S.arrive) {
        play(P, 'idle', [3], 0.45, () => { if (st === 2 && has('solar', 'signal')) play(P, 'signal', [3], 0.7); });
        S.F.forEach((m, i) => { if (st >= 3) play(m, 'scared', [0], 0.5 + i * 0.1); });
        if (st >= 2) shake(3, 0.2);
      }
      S.stage = st;
    }
    if (S.grab) return;   // a grab moves the follower itself (upGrab)
    // the follower: behind the tail, faint, closer as dread rises; it's never there when Solar turns to face it
    const T = S.thing, want = [0, 0.16, 0.36, 0.6, 0.82][st], dist = [9, 560, 430, 320, 230][st];
    const tail = S.F.length ? S.F[S.F.length - 1] : P;
    const facing = T.x > -9000 && Math.sign(T.x - P.x) === P.f;
    // art batch 189: with the `vanish` / `appear` sheets cut it comes apart when faced and gathers out of nothing when it
    // shows (one-shots, T.one); without them, or under reduced motion, the old fade
    const vanishing = T.one && T.one.k === 'vanish';
    if (facing && T.a > 0.02 && !vanishing) { T.gone = 2.5; if (dreadOne('vanish')) T.one = { k: 'vanish', t: 0 }; }
    if (T.gone > 0) T.gone -= dt;
    const tw = S.sky || T.gone > 0 || S.phase !== 'walk' || S.arrive ? 0 : want;
    // it keeps to the edge of the screen behind the party (never in front of Solar)
    const vw = viewW(), side = Math.sign(P.x - T.x) || P.f;
    let tx = tail.x - side * dist;
    tx = side > 0 ? Math.max(tx, S.cam.x + SH * 0.7) : Math.min(tx, S.cam.x + vw - SH * 0.7);
    if (T.a < 0.02 && tw > 0) {
      T.x = P.f > 0 ? Math.max(tail.x - dist, S.cam.x + SH * 0.7) : Math.min(tail.x + dist, S.cam.x + vw - SH * 0.7);
      if (dreadOne('appear') && Math.sign(T.x - P.x) !== P.f) { T.one = { k: 'appear', t: 0 }; T.a = tw; }
    }
    else T.x += clamp(tx - T.x, -90 * dt, 90 * dt);
    if (!(T.one && T.one.k === 'vanish')) T.a += (tw - T.a) * Math.min(1, dt * (tw < T.a ? 5 : 0.7));
    T.ph += dt * place('dread', 'walk').fps * (RM() ? 0 : 1);
    if (T.one && (T.one.t += dt) >= sheet('dread', T.one.k).n / place('dread', T.one.k).fps) { if (T.one.k === 'vanish') T.a = 0; T.one = null; }
    // sounds: knocking where the Mother is; humming when she's near
    S.knockT -= dt;
    if (S.map.reaper && S.knockT <= 0) {
      S.knockT = rnd(3, 4.5);
      const rx = S.lay.spots[S.map.reaper.node];
      if (S.stk) S.stk.knock = 0.9;
      if (rx != null) cue('knock. knock.', rx, GY - SH * 1.2, Math.abs(rx - P.x) < SH * 4 ? 'close' : 'far');
    }
    S.ambT -= dt;
    if (S.ambT <= 0) { S.ambT = rnd(3.5, 7); ambient(st); }
  }
  function ambient(st) {
    const P = S.P, pool = [];
    S.map.nodes.forEach(n => {
      const x = S.lay.spots[n.id]; if (x == null || !visible(n) || Math.abs(x - P.x) > SH * 6) return;
      if (n.known && n.type === 'shadow' && !n.cleared) pool.push(['breathing', x]);
      if (n.known && (n.type === 'chest' || n.type === 'locked') && !n.opened) pool.push(['tink… tink…', x]);
      if (n.known && n.type === 'event' && !n.used) pool.push(['…someone counting…', x]);
      if (n.known && (n.type === 'rest' || n.type === 'shrine') && !n.used) pool.push(['bzzz', x]);
    });
    if (S.map.warned && !S.map.reaper) pool.push(['humming, far off', P.x - P.f * SH * 5]);
    if (st >= 1 && !S.sky) pool.push(['step.', (S.F.length ? S.F[S.F.length - 1].x : P.x) - P.f * SH * 0.8]);
    if (!pool.length) return;
    const p = pool[Math.floor(Math.random() * pool.length)];
    if (p[0] === 'breathing' && Math.abs(p[1] - P.x) < SH * 3.5 && Math.random() < 0.6) shh(p[1]);
    cue(p[0], p[1], GY - SH * (0.7 + Math.random() * 0.5), Math.abs(p[1] - P.x) < SH * 2 ? 'close' : 'far');
  }
  function upDoors(dt) {
    Object.keys(S.doors).forEach(id => {
      const d = S.doors[id];
      if (d.opening) { d.t += dt; d.f = Math.min(3, Math.floor(d.t / (RM() ? 0.03 : 0.07)) + 1); if (d.f >= 3) d.opening = false; }
      if (d.chest === 1) { d.t += dt; if (d.t > 0.25) d.chest = 1.5; }
    });
  }
  function upSmall(dt) {
    S.parts = S.parts.filter(p => { p.l -= dt; p.vy += 600 * dt; p.x += p.vx * dt; p.y += p.vy * dt; return p.l > 0; });
    S.cues = S.cues.filter(c => { c.t += dt; c.y -= dt * 14; return c.t < c.life; });
    S.lay.drips.forEach(d => {
      if (d.y === null) { d.next -= dt; if (d.next <= 0) { d.y = SH * 0.55; d.v = 0; } }
      else { d.v += 1800 * dt; d.y += d.v * dt; if (d.y >= GY - 2) { d.y = null; d.next = rnd(2.4, 5.5); splash(d.x, GY); if (Math.random() < 0.5) startle(d.x); if (Math.abs(d.x - S.P.x) < SH * 5) cue('drip.', d.x, GY - SH * 0.15, Math.abs(d.x - S.P.x) < SH * 2 ? 'close' : 'far'); } }
    });
    if (!PERF() && !S.motes.length) for (let k = 0; k < 70; k++) S.motes.push({ x: rnd(0, 1), y: rnd(0, 1), vx: rnd(-8, 8), vy: rnd(-6, 8), r: rnd(1.4, 3) });
    S.motes.forEach(m => { m.x = (m.x + m.vx * dt / 2000 + 1) % 1; m.y = (m.y + m.vy * dt / 900 + 1) % 1; });
  }
  function dust(x, y, n) { if (PERF()) n = Math.ceil(n / 2); for (let i = 0; i < n; i++) S.parts.push({ x: x + rnd(-30, 30), y: y - rnd(0, 10), vx: rnd(-140, 140), vy: rnd(-150, -20), l: 0.8, m: 0.8, r: rnd(2.5, 5), c: '154,127,124' }); }
  function splash(x, y) { if (fxPush('drip', [3, 4, 5], x, y, SH * 0.34, 'b', 0.5)) return; for (let i = 0; i < 5; i++) S.parts.push({ x, y: y - 2, vx: rnd(-80, 80), vy: rnd(-180, -60), l: 0.45, m: 0.45, r: 3, c: '143,11,31' }); }
  function shake(m, t) { if (RM() || CALM()) return; S.shake.m = Math.max(S.shake.m, m); S.shake.t = Math.max(S.shake.t, t); S.shake.T = S.shake.t; }
  // mk: a ui-alert mark (art batch 200) drawn instead of the text once its picture is in
  function cue(txt, x, y, cls, mk) { if (S.cues.length > 14) S.cues.shift(); S.cues.push({ txt, x, y, cls, mk, t: 0, life: cls === 'step' ? 1.1 : mk != null && FXI()['ui-alert'] ? 1.4 : 3 }); }
  function say(t, face) { api.line([t, face || 'neutral']); const tx = dom && dom.querySelector('.wk-nav .tx'); if (tx) { if (api.typeInto) api.typeInto(tx, t); else tx.textContent = t; } }

  /* ── Which frame someone shows ── */
  function frameOf(e) {
    const id = e.id, moving = e.moving;
    if (S.hide && (e === S.P || e.hid > 0) && !moving) { const hf = hideFrame(e); if (hf) return hf; }   // hiding (Dec 13)
    let kind, fr;
    if (e.one) {
      const o = e.one, i = Math.min(o.frames.length - 1, Math.floor(o.t / o.dur * o.frames.length));
      kind = o.kind; fr = o.frames[i];
    } else if (e.turn && e === S.P) { kind = 'signal'; fr = Math.min(2, Math.floor(e.turn.t / 0.06)); }
    else if (e.st === 'climb') { kind = 'climb'; fr = Math.floor(e.ph); }
    else if (e.st === 'down') { kind = 'stairs'; fr = Math.floor(e.ph); }
    else if (e.st === 'up') { kind = 'climb'; fr = Math.floor(e.ph); }
    else if (e.st === 'ledge') { kind = 'drop'; fr = 0; }
    else if (e.st === 'drop') { kind = 'drop'; fr = 1 + Math.floor(S.t * 10) % 2; if (!has(id, 'drop')) { kind = 'jump'; fr = 4; } }
    else if (e.jc > 0) { kind = 'jump'; fr = 0; }
    else if (e.st === 'air' || e.jf >= 0) { kind = 'jump'; fr = e.jf >= 0 ? e.jf : 3; }
    else if (moving) {
      kind = e === S.P ? (e.back ? 'scared' : e.run ? 'run' : S.sneak ? 'sneak' : 'walk') : (e.run ? 'run' : e.sneak ? 'sneak' : 'walk');
      fr = Math.floor(e.ph);
      if (kind === 'scared') fr = 1 + Math.floor(e.ph) % 4;
    } else if (e === S.P) {
      if (keys.down) { kind = 'idle'; fr = 4; }
      else if (keys.light) { kind = 'idle'; fr = 5; }
      else if (S.aim && has(id, 'light')) { kind = 'light'; fr = S.aim > 0 ? 2 : 0; }
      else if (S.stage >= 2 && Math.sin(S.t * 0.9) > 0.75) {
        if (has(id, 'turn')) {   // the glance as a turn: out over the first third of the window, held, back over the last third
          const u = ((S.t * 0.9) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI), a0 = Math.asin(0.75), p = clamp((u - a0) / (Math.PI - 2 * a0), 0, 1);
          kind = 'turn'; fr = Math.round(clamp(Math.min(p, 1 - p) / 0.3, 0, 1) * 4);
        } else { kind = 'idle'; fr = 2; }
      }
      else { kind = 'idle'; fr = Math.floor(S.t / 0.9) % 2; }
    } else {
      if (S.stage >= 3 && has(id, 'scared') && S.F.indexOf(e) === S.F.length - 1) { kind = 'scared'; fr = 5; }
      else if (has(id, 'turn') && (e.look || e.lk > 0)) { kind = 'turn'; fr = e.lk >= 1 && e.lkT > 1 ? 5 : Math.min(4, Math.floor((e.lk || 0) * 5)); }
      else if (e.look) { kind = 'idle'; fr = 2; }
      else { kind = 'idle'; fr = Math.floor((S.t + e.i * 0.37) / 0.9) % 2; }
    }
    // fall back to what this character has
    let guard = 0;
    while (!has(id, kind) && guard++ < 5) {
      const nk = FB[kind]; if (!nk) break;
      if (nk === 'walk') fr = moving || kind === 'jump' ? (kind === 'jump' ? 2 : Math.floor(e.ph)) : 0;
      else if (nk === 'idle') fr = kind === 'hurt' || kind === 'act' && fr === 2 ? 4 : Math.floor(S.t / 0.9) % 2;
      else if (nk === 'jump') fr = 4;
      kind = nk;
    }
    const sh = sheet(id, kind);
    if (!sh) return null;
    return { kind, fr: ((fr % sh.n) + sh.n) % sh.n, sh };
  }

  /* ── Shadows on the floor, the stalker, effects (art batch 198, Nov 28 2026; EQUINOX-ART-WIRING 38Z, 38 "Effects") ──
     Every known Shadow room not yet cleared has its block's Worn (well.js pools them by block) pacing beside its door. In the
     dark only its eyes show (eq-dark-eyes), half-lit a shape (eq-dark-shape), in Solar's light or a lamp's the Worn itself.
     Close enough (closer while sneaking) it notices ("!", frame 3) and charges (4-5); if it reaches her she is taken into that
     same room (use(n): the room's own fight, so nothing changes), and only when the map could pick that room from here
     (live); from the wrong side it only watches. Never in its first 5 s on screen. Far enough away it loses her ("?") and goes back to its door. Calm floors
     (Story difficulty): it never charges. A block whose Worn has no wander sheet shows none (every block has one since art batch 200).
     Art batch 200: the marks over it are ui-alert (0 notice, 1 charging, 2 lost you, 4 struck; text while missing); when it
     reaches Solar from behind (she faces away) the CAUGHT FROM BEHIND banner (ui-caught) slams in before its room.
     The Mother on the floor (map.reaper) is the stalker (eq-wander-stalker): it walks to her room and knocks there (4-5).
     Effects (walk/fx/, fx/index.js): motes, the drip's fall and splash, landing dust, step scuffs, the phone's glint. Each
     falls back to the old drawn shape while its picture is missing. */
  const FXI = () => W.EQX_WALK_FX || {};
  const WORN_BY_BLOCK = { 1: ['mask', 'glove'], 2: ['glove', 'mask'], 3: ['audience'], 4: ['net'], 5: ['uniform'], 6: ['pilgrim'], 7: ['windfall'], 8: ['harvester'],
    // the Sky: its two Granted a block (art batch 249, eq-wander-<slug>), as well.js's pools pair them
    noon: ['applause', 'seat'], night: ['return', 'lullaby'], garden: ['bloom', 'keepsake'], hall: ['stamp', 'file'] };
  const WET = { 2: 1, 4: 1, 7: 1, night: 1 };
  const smooth = (a, b, v) => { const k = clamp((v - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };
  function wornFor(n) {
    const ks = (WORN_BY_BLOCK[S.bn] || []).filter(k => has('wander-' + k, 'wander'));
    return ks.length ? 'wander-' + ks[strHash(String(n.id) + S.floor.id) % ks.length] : null;
  }
  // how lit a spot on the floor is, 0..1: Solar's phone (ahead of her), the little light round her, the lamps
  function lightAt(x) {
    if (S.sky) return 1;   // the Sky is over-lit: everything is seen
    const P = S.P, hx = P.x + P.f * SH * 0.2, dx = x - hx, R = SH * (keys.light && !P.moving ? 3 : 2.6) * Math.max(0.2, P.a), hk = S.hk || 0;
    let l = 0;
    if (Math.sign(dx) === P.f || Math.abs(dx) < SH * 0.3) l = Math.max(l, (1 - Math.abs(dx) / R) * (1 - hk));   // hiding: the cone goes out
    l = Math.max(l, (0.75 - 0.63 * hk) * (1 - Math.abs(x - P.x) / (SH * 0.95)));
    l = Math.max(l, lampAt(x));
    return clamp(l * flicker(), 0, 1);
  }
  const wornH = w => SH * ((IDX()[AL(w.id)] || {}).s || 1);
  function upWander(dt) {
    const P = S.P, calm = !!api.calm;   // Story's calm floors only (Reduce flashes is a look setting, not a rule)
    S.map.nodes.forEach(n => {
      const x0 = S.lay.spots[n.id], want = x0 != null && visible(n) && n.known && n.type === 'shadow' && !n.cleared;
      let w = S.wn[n.id];
      if (!want) { if (w && !w.gone) { w.gone = true; if (n.cleared) fxPush('shadowgone', [0, 1, 2, 3, 4, 5], w.x, GY - wornH(w) * 0.5, wornH(w) * 1.3, 'c', 0.9); } return; }
      if (!w) {
        const id = wornFor(n); if (!id) return;
        const h0 = hsh(strHash(String(n.id) + S.floor.id));
        w = S.wn[n.id] = { id, n, x0, x: x0 + (h0 - 0.5) * SH * 1.4, f: h0 < 0.5 ? 1 : -1, st: 'wander', t: 0, ph: h0 * 3, a: 0, l: 0, cd: 5 };   // cd: a few seconds' grace on arriving / coming out of a room
        for (let i = 0; i < sheet(id, 'wander').n; i++) img(frameSrc(id, 'wander', i));
      }
    });
    Object.keys(S.wn).forEach(id => {
      const w = S.wn[id];
      if (w.gone) { w.a -= dt * 2.5; if (w.a <= 0) delete S.wn[id]; return; }
      w.a = Math.min(1, w.a + dt * 1.2); w.t += dt; w.cd -= dt; w.l = lightAt(w.x);
      const n = w.n, dx = P.x - w.x, d = Math.abs(dx), hgt = wornH(w);
      const reach = SH * (S.sneak ? 0.8 : 1.5) * (w.l > 0.3 ? 1.25 : 1);
      const free = !frozen() && !S.grab && P.st === 'walk' && live(n);
      if (w.st === 'wander') {
        const out = w.x - w.x0;
        // hiding (Dec 13): with her hidden near its door it comes looking, past her and a little beyond, then turns back
        const hx = hidNow() ? S.hide.c.x : null, seek = hx != null && Math.abs(hx - w.x0) < SH * HIDE_SEEK;
        let lim = seek && Math.sign(out) === Math.sign(hx - w.x0) ? Math.max(SH * 0.9, Math.abs(hx - w.x0) + SH * 0.8) : SH * 0.9;
        if (seek) w.far = Math.max(w.far || 0, lim); else if (w.back && w.far) lim = Math.max(lim, w.far);   // it walks on to where it was going
        if (Math.abs(out) > lim && Math.sign(out) === w.f) { w.f = -w.f; w.far = 0; if (w.back) { w.back = false; w.bg = 0.6; } }
        const wx = w.x;
        w.x += w.f * SH * (seek ? 0.22 : 0.13) * dt; w.ph = (w.ph + dt * (seek ? 6 : 5)) % 3;
        if (hx != null && Math.sign(wx - P.x) !== Math.sign(w.x - P.x) && Math.abs(w.x - P.x) < SH * 0.6) {   // it went past her
          w.back = true; S.hide.passed++; if (S.hide.passed === 1) flash('It went past');
        }
        if (w.bg > 0) w.bg -= dt;
        const away = (w.back && Math.sign(dx) !== w.f) || w.bg > 0;   // its back is to her
        if (!calm && free && w.cd <= 0 && d < reach && !hidNow() && !away) { w.st = 'notice'; w.t = 0; w.f = Math.sign(dx) || 1; cue('!', w.x, GY - hgt * 1.05, 'close', 0); }
      } else if (w.st === 'notice') {
        if (w.t > 0.35) { w.st = 'chase'; w.t = 0; if (FXI()['ui-alert']) { S.cues = S.cues.filter(c => !(c.mk === 0 && Math.abs(c.x - w.x) < SH)); cue('!', w.x, GY - hgt * 1.05, 'close', 1); } }
      } else if (w.st === 'chase') {
        w.f = Math.sign(dx) || w.f; w.x += w.f * SH * 0.45 * dt; w.ph = (w.ph + dt * 6) % 2;
        if (d < SH * 0.3 && free) {
          w.st = 'caught'; shake(6, 0.3); api.sfx('ko'); cue('—!', P.x, GY - SH * 1.1, 'close', 4);
          const back = Math.sign(w.x - P.x) === -P.f;
          if (back) banner('ui-caught');   // it came at her back
          W.__eqxEnc = { kind: back ? 'amb' : 'even', at: Date.now() };   // encounter.js: which cut into the fight plays (demo 117 G)
          W.__eqxVoiceEnc = { kind: back ? 'amb' : 'even', at: Date.now() };   // battle.js voices: ambushed / start (read once at the fight's start)
          use(n);
        }
        else if (d > SH * 3.2 || !live(n) || calm) { w.st = 'wander'; w.cd = 3; cue('?', w.x, GY - hgt * 1.05, 'far', 2); }
      }
    });
  }
  function drawSheet(id, kind, fr, x, h, f, a, edge) {
    const sh = sheet(id, kind); if (!sh || a < 0.01) return;
    const im = img(frameSrc(id, kind, fr)); if (!ok(im)) return;
    const k = h / sh.fig;
    cx.save(); cx.globalAlpha = a;
    if (edge && !PERF()) { cx.shadowColor = edge; cx.shadowBlur = 6 * SC; }
    cx.translate(x, GY); if (f < 0) cx.scale(-1, 1);
    cx.drawImage(im, -sh.ax * k, -sh.gy * k, sh.w * k, sh.h * k);
    cx.restore();
  }
  // before the dark: the Worn (lit) and its shape (half-lit); after the dark (`after`): its eyes (unlit)
  function drawWander(after) {
    tr(cx, 1);
    Object.values(S.wn).forEach(w => {
      if (w.a < 0.02) return;
      const hgt = wornH(w), lit = smooth(0.35, 0.65, w.l), half = smooth(0.06, 0.3, w.l) * (1 - lit), dark = 1 - smooth(0.15, 0.45, w.l);
      const fr = w.st === 'notice' ? 3 : w.st === 'chase' || w.st === 'caught' ? 4 + Math.floor(w.ph) % 2 : Math.floor(w.ph) % 3;
      if (!after) {
        drawSheet(w.id, 'wander', fr, w.x, hgt, w.f, w.a * lit, 'rgba(200,18,40,.5)');
        if (half > 0.01) fxDraw('dark-shape', Math.floor(S.t * 2 + w.x0) % 6, w.x, GY, hgt * 1.15, 'b', w.a * half * 0.9, w.f < 0);
      } else if (dark > 0.01) {
        const cyc = (S.t + w.x0 * 0.01) % 4.2, e = w.st === 'notice' ? 3 : w.st === 'chase' || w.st === 'caught' ? 4 : cyc < 0.1 ? 1 : cyc < 0.2 ? 2 : 0;
        fxDraw('dark-eyes', e, w.x + w.f * hgt * 0.08, GY - hgt * 0.72, SH * 0.5, 'c', w.a * dark * 0.95, w.f < 0);
      }
    });
  }
  function upStalker(dt) {
    const R = S.map.reaper, k0 = S.stk;
    if (!R || !has('wander-stalker', 'wander')) { if (k0) k0.a = Math.max(0, k0.a - dt * 2); return; }
    const rx = S.lay.spots[R.node]; if (rx == null) return;
    if (!k0) S.stk = { x: rx + SH * 2.5 * (rx >= S.P.x ? 1 : -1), a: 0, ph: 0, f: -1, knock: 0 };
    const k = S.stk, dx = rx - k.x;
    k.a = Math.min(1, k.a + dt * 0.8);
    if (Math.abs(dx) > 2) { k.f = Math.sign(dx); k.x += clamp(dx, -SH * 0.35 * dt, SH * 0.35 * dt); k.ph = (k.ph + dt * 4) % 4; k.moving = true; }
    else { k.moving = false; k.f = Math.sign(S.P.x - k.x) || k.f; }
    if (k.knock > 0) k.knock -= dt;
  }
  function drawStalker() {
    const k = S.stk; if (!k || k.a < 0.02) return;
    const fr = k.knock > 0 && !k.moving ? 4 + Math.floor(k.knock / 0.22) % 2 : k.moving ? Math.floor(k.ph) : 0;
    tr(cx, 1);
    drawSheet('wander-stalker', 'wander', fr, k.x, SH * ((IDX()['wander-stalker'] || {}).s || 1) * 1.2, k.f, k.a * (0.55 + 0.45 * lightAt(k.x)), 'rgba(220,16,40,.7)');
  }
  /* ── The Usher (Act VI, the Sky's stalker; art batch 249 S6C1-6: walk index `usher`, the shared eq-sky-waydown) ──
     It never chases and never fights. When the step meter fills (map.steps reaches api.stepsMax; battle.js keeps the Reaper
     away on these floors) it gathers out of nothing (`appear`) beside the way up, on the side Solar will come from, and waits
     (`wait`, a slow back-and-forth). When she walks up to it (or tries the way up) it bows and opens a way down (`offer`, the
     waydown picture crossfading over the way up) and the choice comes up (S.phase 'usher'): ↑ / Keep climbing: it comes
     apart (`vanish`) and the meter starts again from nothing (map.steps = 0; it can come back); ↓ / Follow it down: it walks
     ahead into its way down (`walk`), the party follows it in, and the night ends with what they have (api.leave). Story
     difficulty (api.calm) never shows it. Under reduced motion the one-shots still play (frames only). */
  const UF = { appear: 5, wait: 3, offer: 5, vanish: 6, walk: 5 };
  const ushN = k => (sheet('usher', k) || { n: 6 }).n;
  function upUsher(dt) {
    if (!S.sky) return;
    const P = S.P;
    if (!S.ush) {
      if (api.calm || !api.reaperOn || !has('usher', 'wait') || S.phase !== 'walk' || S.arrive || S.map.steps < api.stepsMax) return;
      const sx = S.lay.spots[S.map.stairs]; if (sx == null) return;
      const side = Math.sign(P.x - sx) || -1;
      S.ush = { st: has('usher', 'appear') ? 'appear' : 'wait', t: 0, x: sx + side * SH * 0.62, f: side, a: has('usher', 'appear') ? 1 : 0, way: 0, sel: 0, ph: 0, sink: 0 };
      say(S.ushN ? 'It’s back. Standing at the way up again, holding its lantern.' : 'There’s someone at the way up. Tall, all in white, with a lantern. It isn’t moving. It isn’t a Shadow.', 'surprised');
      api.sfx('move');
      return;
    }
    const U = S.ush; U.t += dt;
    if (U.st === 'appear') { if (U.t >= ushN('appear') / UF.appear) { U.st = 'wait'; U.t = 0; } }
    else if (U.st === 'wait') {
      U.a = Math.min(1, U.a + dt * 2);
      if (S.phase === 'walk' && !S.arrive && !S.grab) {
        U.f = Math.sign(P.x - U.x) || U.f;
        if (P.st === 'walk' && Math.abs(P.x - U.x) < SH * 0.95) startOffer();
      }
    }
    else if (U.st === 'offer') U.way = Math.min(1, U.way + dt * 1.4);
    else if (U.st === 'vanish') { U.way = Math.max(0, U.way - dt * 1.6); if (U.t >= ushN('vanish') / UF.vanish + 0.15 && U.way <= 0) S.ush = null; }
    else if (U.st === 'lead') {
      const sx = S.lay.spots[S.map.stairs], dx = sx - U.x;
      if (Math.abs(dx) > 3) { U.f = Math.sign(dx); U.x += clamp(dx, -SH * 0.32 * dt, SH * 0.32 * dt); }
      else U.sink = Math.min(1, U.sink + dt * 0.9);
      U.ph += dt * UF.walk;
    }
  }
  function startOffer() {
    const U = S.ush, P = S.P; if (!U || U.st !== 'wait') return;
    if (S.hide) endHide('door');
    U.st = 'offer'; U.t = 0; U.sel = 0; U.f = Math.sign(P.x - U.x) || U.f;
    S.phase = 'usher'; S.auto = null; clearKeys();
    P.f = Math.sign(U.x - P.x) || P.f;
    S.F.forEach(m => { m.look = 0; });
    api.sfx('ok');
    S.later.push({ t: 0.5, fn: () => { if (S && S.ush === U) bubble({ id: 'usher', x: U.x, y: GY }, 'You don’t have to.'); } });
  }
  function ushKey(k) {
    const U = S.ush; if (!U || U.st !== 'offer' || U.t < 0.7) return;
    if (k === 'up') return ushChoose('stay');
    if (k === 'down') return ushChoose('follow');
    if (k === 'left' || k === 'right' || k === 'sneak' || k === 'light') { U.sel = 1 - U.sel; api.sfx('move'); return; }
    if (k === 'act' || k === 'jump') return ushChoose(U.sel ? 'follow' : 'stay');
  }
  async function ushChoose(v) {
    const U = S.ush, P = S.P; if (!U || U.st !== 'offer') return;
    S.bubs = S.bubs.filter(b => b.e.id !== 'usher');
    if (v !== 'follow' || !api.leave) {   // keep climbing (also if this battle.js can't end the night)
      U.st = 'vanish'; U.t = 0; S.ushN++;
      S.map.steps = 0; S.map.warned = false;   // the meter starts again from nothing
      api.sfx('back'); api.mark && api.mark('usher-refused');
      S.phase = 'walk';
      say('It’s gone. Like it was never there. …Let’s keep going up.', 'serious');
      return;
    }
    api.mark && api.mark('usher-follow');
    U.st = 'lead'; U.t = 0; S.phase = 'going'; clearKeys();
    const sx = S.lay.spots[S.map.stairs];
    await wait(700);
    await walkTo(sx); S.auto = null;
    api.sfx('ok'); P.st = 'down'; P.sink = 0; S.F.forEach((m, i) => { m.goDown = { x: sx, t: -0.25 - i * 0.3 }; });
    await wait(RM() ? 300 : 1300 + S.F.length * 300);
    S.phase = 'entering';
    api.leave();
  }
  function wayDown(x, a) {
    const L = LAY()[S.bn], d = L && L.waydown; if (!d) return;
    const im = img(`${WL}${d.file || `eq-well-${S.bn}-waydown`}.webp?v=${d.v}`); if (!ok(im)) return;
    const w = SH * 1.5, h = d.h * w / d.w;
    cx.save(); cx.globalAlpha = a; cx.drawImage(im, x - w / 2, GY - h * 0.86, w, h); cx.restore();
  }
  function drawUsher() {
    const U = S.ush; if (!U || U.a < 0.02) return;
    let kind = U.st === 'lead' ? 'walk' : U.st, fr;
    if (!has('usher', kind)) kind = 'wait';
    const n = ushN(kind);
    if (kind === 'wait') { const c = Math.floor(U.t * UF.wait) % (2 * n - 2); fr = c < n ? c : 2 * n - 2 - c; }   // 0-5-0
    else if (kind === 'walk') fr = Math.floor(U.ph) % n;
    else fr = Math.min(n - 1, Math.floor(U.t * UF[kind]));
    tr(cx, 1);
    drawSheet('usher', kind, fr, U.x, SH * ((IDX().usher || {}).s || 1.33), U.f, U.a * (1 - U.sink), PERF() ? null : 'rgba(10,3,4,.35)');
  }
  // a screen piece's file (38UI, cut into walk/fx/ as ui-<name>), or null while it isn't made
  function uiSrc(nm, i) { const f = FXI()[nm]; return f && i < f.n ? `${WALK}fx/${nm}-${i}.webp?v=${f.v}` : null; }
  function fxImg(nm, i) { const f = FXI()[nm]; return f && i < f.n ? img(`${WALK}fx/${nm}-${i}.webp?v=${f.v}`) : null; }
  // cell i of an effect sheet; h = the grid cell's height in world units; anchor 'c' = cell centre on (x, y), 'b' = its bottom
  function fxDraw(nm, i, x, y, h, anchor, a, flip) {
    const f = FXI()[nm]; if (!f || !f.c[i] || a < 0.01) return !!(f && f.c[i]);
    const im = fxImg(nm, i); if (!ok(im)) return false;
    const [w, hh, ox, oy, cw, ch] = f.c[i], s = h / ch, x0 = x - cw * s / 2, y0 = anchor === 'b' ? y - ch * s : anchor === 'g' ? y - (oy + hh) * s : y - ch * s / 2;   // 'g': what's drawn ends on y
    cx.save(); cx.globalAlpha = a;
    if (flip) { cx.translate(x, 0); cx.scale(-1, 1); cx.translate(-x, 0); }
    cx.drawImage(im, x0 + ox * s, y0 + oy * s, w * s, hh * s);
    cx.restore();
    return true;
  }
  function fxPush(nm, frames, x, y, h, anchor, dur, flip) {
    const f = FXI()[nm]; if (!f || (PERF() && S.fx.length > 6)) return false;
    if (S.fx.length > 24) S.fx.shift();
    frames.forEach(i => fxImg(nm, i));
    S.fx.push({ nm, frames, x, y, h, anchor, dur, t: 0, flip });
    return true;
  }
  function upFx(dt) { S.fx = S.fx.filter(e => (e.t += dt) < e.dur); }
  function drawFx() {
    tr(cx, 1);
    S.fx.forEach(e => {
      const i = Math.min(e.frames.length - 1, Math.floor(e.t / e.dur * e.frames.length)), fade = 1 - Math.max(0, e.t / e.dur - 0.7) / 0.3;
      fxDraw(e.nm, e.frames[i], e.x, e.y, e.h, e.anchor, 0.9 * fade, e.flip);
    });
  }

  /* ── The air of the floor (art batch 199, Nov 28 2026; EQUINOX-ART-WIRING 38FX6-16) ──
     Fog (fog-low ×0.9, fog-high ×0.5, thicker with the dread stage), red specks (the Dark Hour: always, more as dread rises),
     each block's own drift (blocks: 0 the Doorstep, 1 the First Hill (falls UP), 2 the Second Hill's bubbles, 3 the Third
     Hill, 4 the Tree, 5 the Field; the Mouth and the Road Home have motes only), the dark closing in at the screen's edges
     (edges, opacity (dread − 50) / 50), and from Wrong on a glitch panel now and then (glitch; not with Reduce flashes or
     reduced motion). Lamps burn (flame), light spills under the doors you can take (doorlight), a chest gives a puff (chest),
     a Shadow whose room is cleared comes apart (shadowgone). */
  const DRIFT = { 2: 0, 3: 1, 4: 2, 5: 3, 7: 4, 8: 5 };
  function upDrift(dt) {
    const vw = viewW(), st = S.stage, want = PERF() ? 6 : 10 + st * 6, c = DRIFT[S.bn];
    S.drift = S.drift.filter(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.vr * dt; p.l -= dt; return p.l > 0 && p.y > -40 && p.y < VH + 40; });
    let reds = 0, own = 0; S.drift.forEach(p => { if (p.nm === 'red') reds++; else own++; });
    if (FXI().red && reds < want && Math.random() < dt * 6) {
      S.drift.push({ nm: 'red', k: Math.floor(Math.random() * 6), x: S.cam.x + rnd(-0.1, 1.1) * vw, y: rnd(VH * 0.2, VH), vx: rnd(-12, 12), vy: rnd(-26, -8), r: rnd(0, 6), vr: rnd(-1, 1), h: rnd(0.04, 0.09) * SH, l: rnd(5, 9), m: 0 });
    }
    if (c != null && FXI().blocks && own < (PERF() ? 5 : 12) && Math.random() < dt * 3) {
      const up = c === 1 || c === 2;
      S.drift.push({ nm: 'blocks', k: c, x: S.cam.x + rnd(-0.1, 1.1) * vw, y: up ? VH + 20 : -20, vx: rnd(-14, 14), vy: (up ? -1 : 1) * rnd(18, 40), r: rnd(0, 6), vr: c === 2 ? 0 : rnd(-1.2, 1.2), h: rnd(0.06, 0.11) * SH, l: 30, m: 0 });
    }
    if (S.glitch) { S.glitch.t -= dt; if (S.glitch.t <= 0) S.glitch = null; }
    if (st >= 2 && !RM() && !CALM() && FXI().glitch && (S.glitchT -= dt) <= 0) {
      S.glitchT = st >= 3 ? rnd(1.5, 4) : rnd(4, 9);
      S.glitch = { k: Math.floor(Math.random() * 6), x: rnd(0.15, 0.85), y: rnd(0.15, 0.75), t: rnd(0.08, 0.2) };
    }
  }
  function drawDrift() {
    tr(cx, 1);
    S.drift.forEach(p => {
      p.m = Math.min(1, p.m + 0.05);
      const a = p.m * Math.min(1, p.l) * (p.nm === 'red' ? 0.55 + S.stage * 0.1 : 0.75);
      cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r);
      fxDraw(p.nm, p.k, 0, 0, p.h * (p.nm === 'red' ? 5 : 3), 'c', a);
      cx.restore();
    });
  }
  function drawFog() {
    const st = S.stage;
    [['fog-high', 0.5, 0.12 + st * 0.06, 9], ['fog-low', 0.9, 0.2 + st * 0.08, -14]].forEach(([nm, kf, a, sp]) => {
      const f = FXI()[nm]; if (!f) return; const im = fxImg(nm, 0); if (!ok(im)) return;
      const c = f.c[0], h = VH, w = c[0] * h / c[1], vw = viewW(), x0 = S.cam.x * kf - (RM() ? 0 : S.t * sp);
      cx.save(); cx.setTransform(SC, 0, 0, SC, S.shake.x * SC, S.shake.y * SC); cx.globalAlpha = Math.min(0.6, a);
      const off = ((x0 % w) + w) % w;
      for (let x = -off; x < vw + 2; x += w) cx.drawImage(im, x, 0, w + 1, h);
      cx.restore();
    });
  }
  function drawScreenFx() {
    const d = dreadNow(), vw = viewW();
    cx.save(); cx.setTransform(SC, 0, 0, SC, 0, 0);
    if (d > 50 && FXI().edges) { const im = fxImg('edges', 0); if (ok(im)) { cx.globalAlpha = Math.min(1, (d - 50) / 50); cx.drawImage(im, 0, 0, vw, VH); } }
    const g = S.glitch;
    if (g) {
      const f = FXI().glitch, c = f && f.c[g.k], im = fxImg('glitch', g.k);
      if (c && ok(im)) { const h = VH * 0.22, w = c[0] * h / c[1]; cx.globalAlpha = 0.85; cx.globalCompositeOperation = g.k < 3 ? 'screen' : 'source-over'; cx.drawImage(im, g.x * vw - w / 2, g.y * VH - h / 2, w, h); }
    }
    cx.restore();
  }

  /* ── Drawing ── */
  let cx = null, mx = null, mk2 = null, Wpx = 0, Hpx = 0, SC = 1;
  function tr(c, kf) { c.setTransform(SC, 0, 0, SC, (-S.cam.x * kf) * SC + S.shake.x * SC, S.shake.y * SC); }
  function tiled(c, src, w, h, kf, y) {
    const im = img(src); if (!ok(im)) return;
    const vw = viewW(), x0 = S.cam.x * kf;
    tr(c, kf);
    for (let i = Math.floor((x0 - 2) / w); i * w < x0 + vw + 2; i++) c.drawImage(im, i * w, y, w + 1, h);
  }
  function sprite(c, id, x, y, f, alpha, clipY) {
    const e = typeof id === 'object' ? id : null;
    const pick = e ? frameOf(e) : null; if (!pick) return null;
    const wid = e.id, idx = IDX()[wid], pl = place(wid, pick.kind), sh = pick.sh;
    const hgt = SH * (idx.s || 1) * pl.s, k = hgt / sh.fig;
    const im = img(frameSrc(wid, pick.kind, pick.fr));
    // keep the old frame up while the new one loads, so nobody blinks out
    let use = im;
    if (!ok(im)) { use = e.lastIm && ok(e.lastIm) ? e.lastIm : null; } else e.lastIm = im;
    const face = e.turn && e === S.P ? e.turn.from : f, flip = (face < 0) !== !!pl.m;
    const nx = x + (pl.x / 100 * VH) * face, ny = y + pl.y / 100 * VH;
    if (use && alpha > 0.01) {
      c.save(); c.globalAlpha = alpha;
      if (clipY != null) { c.beginPath(); c.rect(nx - SH * 3, ny - SH * 4, SH * 6, clipY - (ny - SH * 4)); c.clip(); }
      c.translate(nx, ny); if (flip) c.scale(-1, 1);
      const sq = e.jc > 0 && !RM() ? 0.06 : 0;
      if (sq) c.scale(1 + sq, 1 - sq);
      c.drawImage(use, -sh.ax * k, -sh.gy * k, sh.w * k, sh.h * k);
      c.restore();
    }
    const hx = -sh.ax * k + sh.w * k * 0.64, hy = -sh.gy * k + sh.h * k * (0.35 + (pick.kind === 'light' ? (pick.fr === 0 ? 0.06 : pick.fr === 2 ? -0.06 : 0) : 0));
    return { hx: nx + (face < 0 ? -hx : hx), hy: ny + hy, kind: pick.kind, fr: pick.fr };
  }
  function prop(c, src, x, scale, w, h, alpha) {
    const im = img(src); if (!ok(im)) return;
    c.globalAlpha = alpha == null ? 1 : alpha;
    c.drawImage(im, x - w * scale / 2, GY - h * scale, w * scale, h * scale);
    c.globalAlpha = 1;
  }
  // going down the stairs (sinking, clipped at the floor) / up the Sky's ladder (rising into the light); both fade at the end
  const goneY = e => (e.st === 'down' ? e.sink * SH * 0.9 : e.st === 'up' ? -e.sink * SH * 1.05 : 0);
  const goneA = e => (e.st === 'down' || e.st === 'up' ? 1 - Math.max(0, e.sink - 0.6) / 0.4 : 1);
  function render() {
    const L = LAY()[S.bn], vw = viewW(), P = S.P;
    cx.setTransform(1, 0, 0, 1, 0, 0);
    cx.fillStyle = '#050102'; cx.fillRect(0, 0, Wpx, Hpx);
    // far ×0.25 (tiled), mid ×0.7
    const fh = VH, fw = L.far.w * fh / L.far.h;
    tiled(cx, layer(S.bn, 'far'), fw, fh, 0.25, 0);
    if (L.mid) { const mh = VH * 0.86, mw = L.mid.w * mh / L.mid.h; tiled(cx, layer(S.bn, 'mid'), mw, mh, 0.7, 0); }
    // the floor strip, its top on the ground line
    const flh = VH * 0.26, flw = L.floor.w * flh / L.floor.h;
    tiled(cx, layer(S.bn, 'floor'), flw, flh, 1, GY - (L.floor.top || 0) * flh / L.floor.h);
    tr(cx, 1);
    drawProps();
    drawStalker();
    drawUsher();
    drawWander(false);
    // people: last in line first, Solar on top
    const lit = [];
    for (let i = S.F.length - 1; i >= 0; i--) {
      const m = S.F[i]; if (m.a <= 0.01 && !m.arr) continue;
      const clip = m.st === 'down' ? GY + 2 - 0 : null;
      sprite(cx, m, m.x, m.y + goneY(m), m.f, m.a * goneA(m) * (m.hid > 0 && S.hide ? 1 - 0.22 * m.hid : 1), clip);   // hiding: dimmed
      lit.push(m);
    }
    const sp = sprite(cx, P, P.x, P.y + goneY(P), P.f, P.a * goneA(P), P.st === 'down' ? GY + 2 : null);
    if (!S.sky) drawMask(sp);   // the Sky: no dark
    drawWander(true);
    drawGlows(sp);
    if (!S.sky) { drawPeek(); drawThing(); }
    if (WD()) { tr(cx, 1); WD().draw(cx, S); }   // well-dark.js: the prints, the thing at the edge of the light
    drawParts();
    drawFx();
    if (!S.sky) { drawDrift(); drawFog(); }
    // near ×1.3, over everything
    if (L.near) { const nh = VH, nw = L.near.w * nh / L.near.h; tiled(cx, layer(S.bn, 'near'), nw, nh, 1.3, 0); }
    drawScreenFx();
    drawCues();
    drawBubbles();
    cx.setTransform(1, 0, 0, 1, 0, 0);
  }
  /* ── Event pieces (art batch 191, Nov 26 2026; EQUINOX-ART-WIRING 38 `-ev-0..5`) ──
     A known event room on a block with `ev` art is given one of that block's Well events the first time it's drawn
     (n.evPre, never one this run has seen: api.ttSeen(); tartarus.js event() then plays exactly that one), and the event's set
     piece is drawn with its door. at: 'front' lies flat in the floor beside the door; 'door' is the door itself while shut;
     'ceil' hangs from the top (flip: drawn upside down); 'side' stands beside the door on the roomier side (face: cell 0 looks
     left, cell 1 right, it turns to Solar); 'behind' / 'far' stand behind the door (far: dim, the crowd). Two cells and no
     face: the first before the room is played, the second after. h = height in Solar-heights. */
  const EV_ART = {
    2: { 'wl-knock': { at: 'front', cells: [0, 1], h: 0.2 }, 'wl-sign': { at: 'door', cells: [2] },
      'wl-ceiling': { at: 'ceil', cells: [3, 4], flip: 1, h: 1.0 }, 'wl-milk': { at: 'ceil', cells: [5], h: 0.42 } },
    3: { 'wl-light': { at: 'side', cells: [0, 1], face: 1, h: 0.95 }, 'wl-seats': { at: 'behind', cells: [2, 3], h: 0.9 },
      'wl-encore': { at: 'far', cells: [4], h: 0.5 }, 'wl-snow': { at: 'side', cells: [5], h: 1.0 } },
    // the Second Hill (Kat's eq-well-4-events, Nov 27): the bucket knocks (cells 0 / 1 every 1.5 s), the wall of water loses its
    // shape once the room is played (side, two cells, no face: its cell by n.used)
    4: { 'wl-bucket': { at: 'side', cells: [0, 1], loop: 1.5, h: 0.34 }, 'wl-boat': { at: 'side', cells: [2], h: 0.62 },
      'wl-salt': { at: 'front', cells: [3], h: 0.2 }, 'wl-tide': { at: 'side', cells: [4, 5], h: 1.35 } },
    // the Third Hill (Kat's eq-well-5-events, Nov 27): the lockers leak flour; once opened, only the padlocked one is left;
    // the speaker hangs from the top; cell 6 is the television (wl-tv, written for it)
    5: { 'wl-lockers': { at: 'side', cells: [0, 1], h: 1.15 }, 'wl-phones': { at: 'behind', cells: [2], h: 0.55 },
      'wl-pa': { at: 'ceil', cells: [3], h: 0.32 }, 'wl-ballot': { at: 'side', cells: [4], h: 0.78 }, 'wl-tv': { at: 'side', cells: [5], h: 0.95 } },
    // the Road Home (Kat's eq-well-6-events, Nov 28): the house's lamp goes out once the room is played; cell 5 (a signpost)
    // is dressing, not drawn
    6: { 'wl-stone': { at: 'side', cells: [0], h: 0.62 }, 'wl-lamp': { at: 'side', cells: [1, 2], h: 1.15 },
      'wl-shoes': { at: 'side', cells: [3], h: 0.72 }, 'wl-basket': { at: 'side', cells: [4], h: 0.45 } },
    // the Tree (Kat's eq-well-7-events, Nov 28): the swing hangs from a root beside the door (ceil + side) and sways 0-1-2-1;
    // the still pool lies flat in the floor; the dripping root hangs over the door
    7: { 'wl-swing': { at: 'ceil', side: 1, cells: [0, 1, 2, 1], loop: 0.4, h: 1.75 }, 'wl-still': { at: 'front', cells: [3] },
      'wl-windfall': { at: 'side', cells: [4], h: 0.42 }, 'wl-drip': { at: 'ceil', cells: [5], h: 0.85 } },
    // the Sorghum Field (Kat's eq-well-8-events, Nov 28, art batch 200): the man asleep in the row breathes (0-1), his coat
    // buttoned after "Button his coat" (alt 2: well.js sets n.evAlt); only until 1/20 (`until`: well.js wl-row's own date
    // rule, else the walk would promise a man the date has taken away); the sign beside the door; the moon under the soil
    // set into the floor (front, sink: its soil top on the ground line). Cell 5, the ribboned marker post, marks the rooms
    // on the way to the stairs once the map knows it (ROUTE_POST)
    8: { 'wl-row': { at: 'side', cells: [0, 1], loop: 1.6, alt: 2, until: '1/20', h: 1.1 }, 'wl-keepoff': { at: 'side', cells: [3], h: 0.62 },
      'wl-moon': { at: 'front', cells: [4], sink: 0.68 } }
  };
  const ROUTE_POST = { 8: 5 };
  // the night's date (M/D) from the game's handoff, or null (practice); the year runs April → March, as well.js
  const mdOrd = md => { const [m, d] = String(md).split('/').map(Number); return (m >= 4 ? m - 4 : m + 8) * 100 + d; };
  function nightMd() { try { const B = W.parent !== W ? W.parent.FemcBridge : null, h = B && B.handoff(); return (h && h.date && h.date.md) || null; } catch (e) { return null; } }
  const past = md => { const t = nightMd(); return !!t && mdOrd(t) >= mdOrd(md); };
  function evOf(n) {
    const A = S.fb ? null : EV_ART[S.bn], L = LAY()[S.bn];
    if (!A || !L.ev || !n.known || api.look(n) !== 'event') return null;
    if (n.evPre === undefined) {
      const seen = (api.ttSeen && api.ttSeen()) || [], taken = S.map.nodes.map(m => m.evPre).filter(Boolean);
      const free = Object.keys(A).filter(id => !seen.includes(id) && !taken.includes(id) && !(A[id].until && past(A[id].until)));
      n.evPre = free.length ? free[strHash(String(n.id) + S.floor.id) % free.length] : null;
    }
    return n.evPre && A[n.evPre] ? A[n.evPre] : null;
  }
  // room beside a door: the distance to the nearest neighbour's spot on each side (the ladder / the floor's end at the edges)
  function evRoom(n, x) {
    let l = x - S.lay.LADX, r = S.lay.end - x;
    S.map.nodes.forEach(m => { const mx = S.lay.spots[m.id]; if (m === n || mx == null) return; if (mx < x) l = Math.min(l, x - mx); else r = Math.min(r, mx - x); });
    return { l, r };
  }
  function evDraw(i, x, bottom, h, a, flip) {
    const wh = LAY()[S.bn].ev.wh[i], im = img(layer(S.bn, 'ev', i)); if (!ok(im)) return 0;
    const s = h / wh[1], w = wh[0] * s;
    cx.globalAlpha = a;
    if (flip) { cx.save(); cx.translate(x, bottom - h); cx.scale(1, -1); cx.drawImage(im, -w / 2, -h, w, h); cx.restore(); }
    else cx.drawImage(im, x - w / 2, bottom - h, w, h);
    cx.globalAlpha = 1;
    return w;
  }
  const evCell = (e, n) => e.cells[e.cells.length > 1 && n.used ? 1 : 0];
  // behind the door (drawn before it)
  function evBack(n, x, a) {
    const e = evOf(n); if (!e) return;
    if (e.at === 'far') evDraw(e.cells[0], x, GY - SH * 0.08, SH * e.h, a * 0.6);
    else if (e.at === 'wall') evDraw(evCell(e, n), x, GY, SH * e.h, a * 0.9);
    else if (e.at === 'behind') {
      const L = LAY()[S.bn], dw = L.prop.w * SH * 1.15 / L.prop.h * 0.85, h = SH * e.h;
      const w0 = L.ev.wh[e.cells[0]][0] * h / L.ev.wh[e.cells[0]][1], w1 = L.ev.wh[e.cells[1]][0] * h / L.ev.wh[e.cells[1]][1];
      evDraw(e.cells[0], x - dw * 0.42 - w0 * 0.3, GY, h, a * 0.95);
      evDraw(e.cells[1], x + dw * 0.42 + w1 * 0.3, GY, h, a * 0.95);
    }
  }
  // the door itself (true: drawn here, skip the plain door)
  function evDoor(n, x, a, d) {
    const e = evOf(n); if (!e || e.at !== 'door' || d.f !== 0) return false;
    return evDraw(e.cells[0], x, GY, SH * 1.15 * 0.95, a) > 0;
  }
  // over / beside the door (drawn after it)
  function evFront(n, x, a) {
    const e = evOf(n); if (!e) return;
    const L = LAY()[S.bn], dw = L.prop.w * SH * 1.15 / L.prop.h * 0.85;
    if (e.at === 'front') {             // flat in the floor beside the door, on the roomier side (a cellar hatch)
      const i = evCell(e, n), wh = L.ev.wh[i], room = evRoom(n, x), right = room.r >= room.l;
      const w = Math.min(dw * 1.15, (right ? room.r : room.l) - dw - SH * 0.2); if (w <= SH * 0.3) return;
      const h = wh[1] * w / wh[0], px = right ? x + dw / 2 + SH * 0.12 + w / 2 : x - dw / 2 - SH * 0.12 - w / 2;
      evDraw(i, px, GY + h * (e.sink != null ? e.sink : 0.3), h, a);
    } else if (e.at === 'ceil') {         // from the top; side: beside the door on the roomier side instead of over it
      const i = e.loop ? e.cells[RM() ? 0 : Math.floor(S.t / e.loop) % e.cells.length] : evCell(e, n);
      let px = x;
      if (e.side) {
        const room = evRoom(n, x), right = room.r >= room.l, wh = L.ev.wh[i], w = wh[0] * SH * e.h / wh[1];
        if ((right ? room.r : room.l) - dw < w + SH * 0.3) return;
        px = right ? x + dw / 2 + SH * 0.15 + w / 2 : x - dw / 2 - SH * 0.15 - w / 2;
      }
      evDraw(i, px, -SH * 0.04 + SH * e.h, SH * e.h, a, e.flip);
    } else if (e.at === 'side') {
      const room = evRoom(n, x), right = room.r >= room.l, gap = (right ? room.r : room.l) - dw / 2 - SH * 0.12;
      let i = e.cells[0], h = SH * e.h;
      const wh = L.ev.wh[i], w = Math.min(wh[0] * h / wh[1], Math.max(0, gap - dw * 0.5 - SH * 0.08));
      if (w <= SH * 0.15) return;                       // no room beside this door: the piece stays off
      h = Math.min(h, wh[1] * w / wh[0]);
      const px = right ? x + dw / 2 + SH * 0.1 + w / 2 : x - dw / 2 - SH * 0.1 - w / 2;
      if (e.face) i = S.P.x < px ? e.cells[0] : e.cells[1];
      else if (e.alt != null && n.evAlt) i = e.alt;
      else if (e.loop) i = RM() ? e.cells[0] : e.cells[Math.floor(S.t / e.loop) % e.cells.length];
      else if (e.cells.length > 1) i = evCell(e, n);
      evDraw(i, px, GY, h, a);
    }
  }
  // a marker post beside a room on the marked way to the stairs (the map's route ring), on the side away from its set piece
  function routePost(n, x, a, kind) {
    const L = LAY()[S.bn], i = ROUTE_POST[S.bn], wh = L.ev.wh[i]; if (!wh) return;
    const dw = kind === 'door' ? L.prop.w * SH * 1.15 / L.prop.h * 0.85 : SH * 0.9, h = SH * 0.62, w = wh[0] * h / wh[1];
    const room = evRoom(n, x), e = evOf(n), roomy = room.r >= room.l;
    const right = e && (e.at === 'side' || e.at === 'front') ? !roomy : roomy;
    if ((right ? room.r : room.l) - dw / 2 < w + SH * 0.9) return;   // too tight: leave it out
    evDraw(i, right ? x + dw / 2 + SH * 0.12 + w / 2 : x - dw / 2 - SH * 0.12 - w / 2, GY, h, a);
  }
  function drawProps() {
    const L = LAY()[S.bn], ps = SH * 1.15 / L.prop.h, P = S.P;
    // the arrival: a ladder down from above (main floors) or a ledge end (landings), the block's dressing beside it
    const lx = S.lay.LADX;
    if (L.build) {
      if (S.sky) {   // the ladder hanging down the ledge's face, its rail above the floor (build 1: ledge top ~10.5% down the cell)
        const b = L.build.wh[1], bw = SH * 1.0, bh = b[1] * bw / b[0];
        const im = img(layer(S.bn, 'build', 1)); if (ok(im)) cx.drawImage(im, lx - bw / 2, GY - bh * 0.105, bw, bh);
      } else if (S.landing) {
        const b = L.build.wh[3], s = SH * 0.85 / b[1], bw = b[0] * s, bh = b[1] * s;
        const im = img(layer(S.bn, 'build', 3)); if (ok(im)) cx.drawImage(im, lx - SH * 0.15 - bw, GY - SH * 0.95 - bh * 0.1, bw, bh);
      } else {
        const b = L.build.wh[0], s = SH * 0.42 / b[0] * (b[0] / 148), bw = b[0] * s, bh = b[1] * s;
        const im = img(layer(S.bn, 'build', 0));
        if (ok(im)) for (let y = GY - bh; y > -bh - 40; y -= bh - 2) cx.drawImage(im, lx - bw / 2, y, bw, bh);
      }
      if (L.prop.n > 5) prop(cx, layer(S.bn, 'prop', 5), lx - SH * 0.95, ps * 0.8, L.prop.w, L.prop.h, 0.95);
      // jump rubble, drip sources
      S.lay.rubble.forEach(r => { const b = L.build.wh[5], s = r.w / b[0]; const im = img(layer(S.bn, 'build', 5)); if (ok(im)) cx.drawImage(im, r.x - r.w / 2, GY - b[1] * s + SH * 0.04, r.w, b[1] * s); });
      S.lay.drips.forEach(d => {
        const b = L.build.wh[4], s = SH * 0.62 / b[1]; const im = img(layer(S.bn, 'build', 4));
        if (ok(im)) cx.drawImage(im, d.x - b[0] * s / 2, -SH * 0.08, b[0] * s, b[1] * s);
        if (d.y !== null && fxDraw('drip', 2, d.x, d.y, SH * 0.3, 'c', 0.95)) return;
        if (d.y !== null) { cx.fillStyle = 'rgba(106,16,25,.9)'; cx.beginPath(); cx.ellipse(d.x, d.y, 3.5, 8, 0, 0, 7); cx.fill(); }
      });
    }
    S.map.nodes.forEach(n => {
      if (!visible(n) || n.type === 'start') return;
      const x = S.lay.spots[n.id]; if (x == null) return;
      const kind = propOf(n), d = S.doors[n.id], wa = S.sky && S.ush && n.id === S.map.stairs ? S.ush.way : 0, a = (n.seen ? 1 : 0.55) * (1 - wa);
      if (wa > 0) wayDown(x, wa);   // the Usher's way down, in place of the way up
      if (a < 0.01) return;
      if (kind === 'door') {
        const f = d.f;
        evBack(n, x, a);
        // the descent's hatch (descent.js; a crack room with secret 'hatch'): every open sheet's cells 4 (shut) and 5 (open)
        if (n.secret === 'hatch' && L.open.n > 5) prop(cx, layer(S.bn, 'open', n.used || f > 0 ? 5 : 4), x, ps, L.prop.w, L.prop.h, a);
        else if (!evDoor(n, x, a, d)) prop(cx, f === 0 ? layer(S.bn, 'prop', 0) : layer(S.bn, 'open', f - 1), x, ps, L.prop.w, L.prop.h, a);
        evFront(n, x, a);
      } else if (kind === 'stairs') prop(cx, layer(S.bn, 'prop', 1), x, ps * 1.05, L.prop.w, L.prop.h, a);
      else if (kind === 'lamp') prop(cx, layer(S.bn, 'prop', 2), x, ps, L.prop.w, L.prop.h, a);
      else if (kind === 'chest') {
        const opened = n.opened || n.used || (n.type === 'vault' && n.cleared) || d.chest >= 2;
        const src = opened ? layer(S.bn, 'prop', 4) : d.chest >= 1 ? layer(S.bn, 'open', 3) : layer(S.bn, 'prop', 3);
        prop(cx, src, x, ps * 0.9, L.prop.w, L.prop.h, a);
      }
      if (n.route && !n.visited && ROUTE_POST[S.bn] != null && L.ev && kind !== 'stairs') routePost(n, x, a, kind);
    });
  }
  function drawMask(sp) {
    const P = S.P, st = S.stage;
    mx.setTransform(1, 0, 0, 1, 0, 0);
    mx.globalCompositeOperation = 'source-over';
    mx.clearRect(0, 0, Wpx, Hpx);
    const flick = flicker();
    mx.fillStyle = `rgba(3,0,1,${(0.8 + st * 0.03).toFixed(3)})`; mx.fillRect(0, 0, Wpx, Hpx);
    mx.globalCompositeOperation = 'destination-out';
    tr(mx, 1);
    const hand = sp && P.a > 0.05 ? [sp.hx, sp.hy] : [P.x + P.f * SH * 0.2, P.y - SH * 0.65];
    const up = keys.light && !P.moving, aim = P.st === 'climb' ? Math.PI / 2 : (S.aim > 0 ? -0.6 : S.aim < 0 ? 0.45 : 0.05) + (sp && sp.kind === 'light' && sp.fr === 5 ? -1 : 0);
    const ang = P.f > 0 ? aim : Math.PI - aim, R = SH * (up ? 3 : 2.6) * Math.max(0.2, P.a), half = up ? 0.55 : 0.38;
    const hk = S.hk || 0;   // hiding (Dec 13): the cone fades out, the glow round them shrinks
    (hk >= 1 ? [] : [[half * 1.45, 0.45 * (1 - hk)], [half, 1 - hk]]).forEach(([h, k]) => {
      const g = mx.createRadialGradient(hand[0], hand[1], 0, hand[0], hand[1], R);
      g.addColorStop(0, `rgba(0,0,0,${k * flick})`); g.addColorStop(0.55, `rgba(0,0,0,${0.8 * k * flick})`); g.addColorStop(1, 'rgba(0,0,0,0)');
      mx.fillStyle = g; mx.beginPath(); mx.moveTo(hand[0], hand[1]); mx.arc(hand[0], hand[1], R, ang - h, ang + h); mx.closePath(); mx.fill();
    });
    hole(mx, P.x, P.y - SH * 0.45, SH * 0.95, (0.62 - 0.42 * hk) * Math.max(0.3, P.a));
    S.F.forEach(m => { if (m.a > 0.05) hole(mx, m.x, m.y - SH * 0.45, SH * 0.8, 0.5 - 0.34 * hk); });
    // lamps (rest spots), lit doors, the ladder's light from above
    const L = LAY()[S.bn], ps = SH * 1.15 / L.prop.h;
    S.map.nodes.forEach(n => {
      if (!visible(n)) return; const x = S.lay.spots[n.id]; if (x == null) return;
      const kind = propOf(n);
      if (kind === 'lamp') hole(mx, x + (0.42 - 0.5) * L.prop.w * ps, GY - (1 - 0.33) * L.prop.h * ps, SH * (n.used ? 1.1 : 1.7), RM() ? 0.9 : 0.86 + Math.sin(S.t * 2.3) * 0.05);
      else if (live(n)) hole(mx, x, GY - SH * 0.25, SH * 0.55, 0.32);
    });
    if (!S.landing) hole(mx, S.lay.LADX, GY - SH * 1.4, SH * 1.2, 0.35);
    mx.globalCompositeOperation = 'source-over';
    cx.setTransform(1, 0, 0, 1, 0, 0); cx.drawImage(mk2, 0, 0);
    tr(cx, 1);
  }
  function flicker() {
    if (RM() || CALM() || S.stage < 3) return 1;
    const t = S.t, v = Math.sin(t * 13) * Math.sin(t * 7.3) * Math.sin(t * 2.1);
    return v > 0.55 ? 0.45 : 1;
  }
  function hole(c, x, y, r, a) { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(0,0,0,${a})`); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
  function glow(x, y, r, col) { const g = cx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); cx.fillStyle = g; cx.beginPath(); cx.arc(x, y, r, 0, 7); cx.fill(); }
  function drawGlows(sp) {
    const L = LAY()[S.bn], ps = SH * 1.15 / L.prop.h, P = S.P;
    tr(cx, 1);
    cx.globalCompositeOperation = 'lighter';
    S.map.nodes.forEach((n, i) => {
      if (!visible(n)) return; const x = S.lay.spots[n.id]; if (x == null) return;
      const kind = propOf(n);
      if (kind === 'lamp') {
        const fl = RM() ? 1 : 0.85 + Math.sin(S.t * 9 + i) * 0.08 + Math.sin(S.t * 23 + i * 3) * 0.05, lx = x + (0.42 - 0.5) * L.prop.w * ps, ly = GY - (1 - 0.33) * L.prop.h * ps;
        glow(lx, ly, SH * 0.9, `rgba(143,11,31,${(n.used ? 0.12 : 0.3) * fl})`); glow(lx, ly, SH * 0.1, `rgba(255,110,90,${(n.used ? 0.3 : 0.8) * fl})`);
        fxDraw('flame', RM() ? 0 : Math.floor(S.t * 8 + i * 2) % 6, lx, ly + SH * 0.02, SH * (n.used ? 0.13 : 0.18), 'c', n.used ? 0.55 : 0.95);
      }
      // a strip of red light under every door you can go through from here; the Mother's door pulses
      if (live(n) && kind !== 'lamp') {
        const a = RM() ? 0.55 : 0.4 + 0.25 * Math.sin(S.t * 1.4 + i * 2), w = kind === 'door' ? SH * 0.42 : SH * 0.6;
        const dd = S.doors[n.id], dc = kind !== 'door' ? 0 : dd.f === 0 ? 0 : dd.opening ? Math.min(3, dd.f) : 4 + Math.floor(S.t / 0.5) % 2;
        if (!fxDraw('doorlight', dc, x, GY, SH * (dc >= 4 ? 0.9 : 0.55), 'g', Math.min(1, a * 1.6))) { cx.fillStyle = `rgba(215,16,44,${a})`; cx.fillRect(x - w / 2, GY - 4, w, 3.5); }
        glow(x, GY - 2, SH * 0.3, `rgba(143,11,31,${a * 0.4})`);
      }
      if (S.map.reaper && S.map.reaper.node === n.id && !CALM()) glow(x, GY - SH * 0.5, SH * 1.1, `rgba(200,10,30,${0.18 + (RM() ? 0 : 0.12 * Math.sin(S.t * 3))})`);
    });
    const lit = S.sky ? 0 : 1 - (S.hk || 0);   // hiding: no phone glint, no motes in a light that's out (the Sky: no phone light at all)
    if (sp && P.a > 0.05 && lit > 0.01) { glow(sp.hx, sp.hy, SH * 0.3, `rgba(246,239,233,${0.08 * P.a * lit})`); fxDraw('light', S.stage >= 3 && flicker() < 0.8 ? 3 : 0, sp.hx, sp.hy, SH * (0.2 + (RM() ? 0 : 0.03 * Math.sin(S.t * 5))), 'c', 0.55 * P.a * lit); }
    if (!PERF() && lit > 0.5) {
      const vw = viewW();
      S.motes.forEach(m => {
        const x = S.cam.x + m.x * vw, y = m.y * VH;
        const dx = x - (sp ? sp.hx : P.x), dy = y - (sp ? sp.hy : P.y - SH * 0.6), d = Math.hypot(dx, dy);
        if (d > SH * 2.4 || Math.sign(dx) !== P.f) return;
        const ma = 0.5 * (1 - d / (SH * 2.4));
        if (m.k == null) m.k = Math.random() < 0.85 ? Math.floor(Math.random() * 3) : 3 + Math.floor(Math.random() * 3);
        if (!fxDraw('motes', m.k, x, y, m.r * (m.k < 3 ? 9 : 14), 'c', Math.min(1, ma * 1.6))) { cx.fillStyle = `rgba(246,239,233,${ma.toFixed(3)})`; cx.fillRect(x, y, m.r, m.r); }
      });
    }
    cx.globalCompositeOperation = 'source-over';
  }
  function drawThing() {
    const T = S.thing; if (T.a < 0.02 || !has('dread', 'walk')) return;
    const o = T.one && has('dread', T.one.k) ? T.one : null, kind = o ? o.k : T.k && has('dread', T.k) ? T.k : 'walk';
    const sh = sheet('dread', kind), idx = IDX().dread, pl = place('dread', kind), k = SH * (idx.s || 1.5) * pl.s / sh.fig;
    const fr = o ? Math.min(sh.n - 1, Math.floor(o.t * pl.fps)) : kind !== 'walk' ? Math.min(sh.n - 1, T.fr || 0) : Math.floor(T.ph) % sh.n;
    const im = img(frameSrc('dread', kind, fr)); const use = ok(im) ? im : T.lastIm;
    if (!use || !ok(use)) return; T.lastIm = use;
    const toward = T.face || Math.sign(S.P.x - T.x) || 1;
    cx.save(); tr(cx, 1); cx.globalAlpha = T.a * (S.grab ? 1 : 0.85);
    if (!PERF() || S.grab) { cx.shadowColor = S.grab ? 'rgba(235,24,50,.9)' : 'rgba(200,18,40,.6)'; cx.shadowBlur = (S.grab ? 16 : 7) * SC; } // a faint red edge, so the black shape reads in the dark (stronger while it holds someone)
    cx.translate(T.x, GY); if ((toward < 0) !== !!pl.m) cx.scale(-1, 1);
    cx.drawImage(use, -sh.ax * k, -sh.gy * k, sh.w * k, sh.h * k);
    cx.restore();
  }
  function drawParts() {
    tr(cx, 1);
    S.parts.forEach(p => { cx.fillStyle = `rgba(${p.c},${(p.l / p.m * 0.8).toFixed(3)})`; cx.fillRect(p.x, p.y, p.r, p.r); });
  }
  function drawCues() {
    tr(cx, 1);
    cx.textAlign = 'center';
    S.cues.forEach(c => {
      const a = c.t < 0.3 ? c.t / 0.3 : c.t > c.life - 0.8 ? (c.life - c.t) / 0.8 : 1;
      const sz = c.cls === 'close' ? 26 : c.cls === 'step' ? 15 : 19;
      cx.font = `italic 700 ${sz}px "Avenir Next Condensed", "Arial Narrow", sans-serif`;
      if (c.mk != null && FXI()['ui-alert']) {   // the mark pops in (scale 1.3 → 1 over 0.15 s), rising with the cue
        const pop = RM() ? 1 : 1 + 0.3 * Math.max(0, 1 - c.t / 0.15);
        if (fxDraw('ui-alert', c.mk, c.x, c.y - SH * 0.05, SH * (c.mk === 4 ? 0.5 : 0.34) * pop, 'c', a)) return;
      }
      cx.fillStyle = c.cls === 'them' ? `rgba(255,90,95,${a * 0.85})` : c.cls === 'close' && /knock/.test(c.txt) ? `rgba(255,90,95,${a})` : c.cls === 'step' ? `rgba(154,127,124,${a * 0.8})` : `rgba(240,226,220,${a * (c.cls === 'far' ? 0.6 : 0.9)})`;
      cx.shadowColor = '#000'; cx.shadowBlur = 8; cx.fillText(c.txt, c.x, c.y); cx.shadowBlur = 0;
    });
    // names over the doors near Solar
    const P = S.P;
    cx.font = 'italic 800 15px "Avenir Next Condensed", "Arial Narrow", sans-serif';
    S.map.nodes.forEach(n => {
      if (!visible(n) || n.type === 'start') return; const x = S.lay.spots[n.id]; if (x == null || Math.abs(x - P.x) > SH * 2.2) return;
      const nm = nameOf(n).toUpperCase(), lv = live(n);
      cx.fillStyle = lv ? 'rgba(255,214,200,.92)' : 'rgba(154,127,124,.55)';
      cx.shadowColor = '#000'; cx.shadowBlur = 6; cx.fillText(nm, x, GY - SH * (propOf(n) === 'door' ? 1.24 : 0.75)); cx.shadowBlur = 0;
    });
  }

  /* ── HUD ── */
  function hudHtml() {
    const f = S.floor, a = api;
    const units = a.units || [];
    const party = units.map(u => { const m = a.member(u.mid) || {}; return `<div class="wk-pc${u.hp <= 0 ? ' ko' : ''}" style="--c:${m.color || '#d7102c'}"><i class="fcb">${a.fimg(u.mid, (m.faces && m.faces.idle) || 'neutral')}</i><b>${a.esc(u.name)}<small>Lv ${u.lvl}</small></b><span class="bar hp"><i style="width:${(u.hp / u.maxHp * 100).toFixed(1)}%"></i></span><span class="bar sp"><i style="width:${(u.sp / u.maxSp * 100).toFixed(1)}%"></i></span></div>`; }).join('');
    const gl = a.goal;
    return `<div class="wk-stage"><canvas class="wk-cv" aria-hidden="true"></canvas>
      <div class="wk-hud"><div class="wk-fl"><b>${a.esc(f.label)}</b><span>${a.esc(f.block)}</span></div>
        <div class="wk-meter"><div class="l"><span>Dread</span><b class="wk-dv">0</b></div>${uiSrc('ui-dread', 0) ? `<div class="bar art"><i class="wk-db"></i><img alt="" src="${uiSrc('ui-dread', 0)}"></div>` : '<div class="bar"><i class="wk-db"></i><span class="ticks"></span></div>'}<div class="wk-stgw">${uiSrc('ui-dread-marks', 0) ? '<img class="wk-mk" alt="" hidden>' : ''}<div class="wk-stg"></div></div></div>
        ${gl ? `<div class="wk-goal"><span class="${gl.stairs ? 'ok' : ''}">${S.sky ? 'Find the way up' : 'Find the way down'}</span><span>Side rooms ${gl.done} / ${gl.side}</span></div>` : ''}</div>
      <div class="wk-top bt-tools">${a.tools}</div>
      ${uiSrc('ui-phone', 0) ? `<div class="wk-phone" aria-hidden="true"><img alt="" src="${uiSrc('ui-phone', 0)}"><b>0%</b></div>` : ''}
      <div class="wk-hint${uiSrc('ui-tags', 0) ? ' art' : ''}" aria-live="polite"></div>
      <div class="wk-flash"></div><img class="wk-ban" alt="" aria-hidden="true">
      ${S.sky ? '<div class="wk-usher" hidden><p>It opens a way down. Following it ends tonight’s climb; you keep everything you found.</p><div><button type="button" data-us="stay">↑ Keep climbing</button><button type="button" data-us="follow">↓ Follow it down</button></div></div>' : ''}
      <button type="button" class="wk-hidebtn" aria-label="Hide (hold)">HIDE</button>
      <div class="wk-title" hidden>${!S.fb && (LAY()[S.bn] || {}).title ? `<img alt="" src="${layer(S.bn, 'title')}">` : ''}<p><b>${a.esc(f.label)}</b><span>${a.esc(f.block)}</span></p></div>
      </div>
      <div class="wk-low">
      <div class="wk-pad" aria-label="Controls">
        <button type="button" data-k="left" aria-label="Walk left">◀</button><button type="button" data-k="up" aria-label="Go in / up">▲</button><button type="button" data-k="right" aria-label="Walk right">▶</button>
        <button type="button" data-k="run" aria-label="Run (toggle)">RUN</button><button type="button" data-k="down" aria-label="Down">▼</button><button type="button" data-k="jump" aria-label="Jump">JUMP</button>
      </div>
        <div class="bt-map-nav wk-nav"${a.navColor ? ` style="--mc:${a.navColor}"` : ''}>${a.navHtml}</div>
        <div class="wk-side"><div class="wk-info bt-map-info"></div>
          <div class="wk-acts">
            <button type="button" class="bt-btn" data-wk="scan"${a.scans ? '' : ' disabled'}><span>Scan</span><small>${a.scans ? (a.juno ? 'Whole floor' : 'Nearby rooms') : 'Used'}</small></button>
            <button type="button" class="bt-btn" data-wk="items"><span>Menu</span><small>${a.items} items</small></button>
            ${a.roads != null ? `<button type="button" class="bt-btn" data-wk="roads"${a.roads ? '' : ' disabled'}><span>Back Roads</span><small>${a.roads ? 'Pick on the map' : 'Used'}</small></button>` : ''}
            ${a.ticket != null ? `<button type="button" class="bt-btn" data-wk="ticket"${a.ticket ? '' : ' disabled'}><span>Through Ticket</span><small>${a.ticket ? 'Straight to the stairs' : 'Used tonight'}</small></button>` : ''}
          </div>
          <div class="wk-party">${party}</div>
          <p class="wk-keys">← → walk · Shift run · Space jump · ↑ / Enter go in · J strike · ↓ crouch · C sneak · F light · hold V by cover hide · Q come on · S scan · M floor map · I menu · H help</p></div>
      </div>`;
  }
  let hudSig = '';
  function paintHud() {
    if (!dom) return;
    const d = Math.round(dreadNow()), st = S.stage;
    const sig = d + '|' + st + '|' + (S.map.reaper ? 1 : 0) + (S.ush ? S.ush.st : '');
    if (sig !== hudSig) {
      hudSig = sig;
      dom.querySelector('.wk-dv').textContent = S.map.reaper ? '!!' : String(d);
      const db = dom.querySelector('.wk-db'); db.style.width = (db.parentNode.classList.contains('art') ? d * 0.819 : d) + '%';   // the art frame's hole is 81.9% of its width
      dom.querySelector('.wk-stg').textContent = S.ush && S.ush.st !== 'vanish' ? 'Someone is waiting' : S.map.reaper ? (api.reaperOn ? `${api.reaperName} is here` : `${api.reaperName} isn’t chasing`) : api.calm ? 'Story · calm' : STAGES[st];
      dom.root.dataset.stage = String(st);
      const mk = dom.querySelector('.wk-mk'), mi = S.map.reaper ? 4 : st;
      if (mk) { const src = uiSrc('ui-dread-marks', mi); if (src) { mk.src = src; mk.hidden = false; } else mk.hidden = true; }
    }
    const up = dom.querySelector('.wk-usher');
    if (up) {
      const on = !!(S.ush && S.ush.st === 'offer' && S.phase === 'usher' && S.ush.t > 0.7);
      if (up.hidden === on) up.hidden = !on;
      if (on) up.querySelectorAll('[data-us]').forEach((b, i) => b.classList.toggle('sel', i === S.ush.sel));
    }
    // the hint over Solar
    const n = !frozen() ? nearRoom() : null, hint = dom.querySelector('.wk-hint');
    const cv = !n && !frozen() ? (S.hide ? S.hide.c : coverNear()) : null;   // hiding (Dec 13): cover close by
    const key = n ? n.id + (live(n) ? 'L' : '') : cv ? 'cv' + Math.round(cv.x) + (S.hide ? 'h' : '') + hideKey() : '';
    const hb = dom.querySelector('.wk-hidebtn'); if (hb) hb.classList.toggle('near', !!cv);
    if (cv && !S.hideTip && api.tip) { S.hideTip = true; api.tip('eqx-hide'); }
    if (key !== dom.hintKey && !n && cv) {
      dom.hintKey = key;
      const txt = S.hide ? 'Hidden · move to come out' : `Hold ${hideKey()} · Hide`;
      if (hint.classList.contains('art') && uiSrc('ui-tags', S.hide ? 4 : 0)) {
        hint.innerHTML = '<span></span>'; hint.querySelector('span').textContent = txt;
        hint.style.backgroundImage = `url("${uiSrc('ui-tags', S.hide ? 4 : 0)}")`; hint.dataset.tag = S.hide ? '4' : '0';
      } else hint.textContent = txt;
      hint.classList.toggle('dim', !!S.hide); hint.classList.add('on');
    }
    if (key !== dom.hintKey) {
      dom.hintKey = key;
      if (n && n.type !== 'start' || n && live(n)) {
        const k = propOf(n), lv = live(n);
        const txt = !lv ? (n.id === S.map.pos ? 'Came from here' : 'Shut from this side') : k === 'stairs' ? (S.sky ? '↑ Climb up' : '↓ Go down') : k === 'lamp' ? '↑ Rest here' : k === 'chest' ? '↑ Open' : k === 'start' ? '↑ Back to the ladder' : '↑ Go in';
        // art tags (38UI4 / UI5): bone = normal, red = a Shadow's room, black = shut or the light lying; the icon by what's here
        const tag = !lv || S.stage >= 3 ? 4 : n.known && n.type === 'shadow' && !n.cleared ? 2 : 0;
        const ic = k === 'stairs' ? 2 : k === 'lamp' ? 3 : k === 'chest' ? 4 : k === 'start' ? 1 : n.id === S.map.pos ? 5 : 0;
        if (hint.classList.contains('art') && uiSrc('ui-tags', tag)) {
          hint.innerHTML = `${uiSrc('ui-actions', ic) ? `<img class="ic" alt="" src="${uiSrc('ui-actions', ic)}">` : ''}<span></span>`;
          hint.style.backgroundImage = `url("${uiSrc('ui-tags', tag)}")`; hint.dataset.tag = String(tag);
          hint.querySelector('span').textContent = txt.replace(/^[↑↓] /, '');
        } else hint.textContent = txt;
        hint.classList.toggle('dim', !lv); hint.classList.add('on');
        const info = dom.querySelector('.wk-info'); if (info) info.innerHTML = api.roomInfo(n) || '';
      } else { hint.classList.remove('on'); }
    }
    if (hint.classList.contains('on')) {
      const x = (S.P.x - S.cam.x) / viewW() * 100;
      hint.style.left = clamp(x, 6, 94) + '%';
    }
  }
  function showTitle() {
    const t = dom.querySelector('.wk-title'); if (!t) return;
    t.hidden = false; t.classList.toggle('rm', RM());
    setTimeout(() => { if (t.isConnected) t.hidden = true; }, RM() ? 1800 : 2600);
  }

  /* ── The loop ── */
  function size() {
    const cv = dom.cv, r = cv.getBoundingClientRect(), dpr = Math.min(W.devicePixelRatio || 1, PERF() ? 1 : 1.5);
    const w = Math.max(2, Math.round(r.width * dpr)), h = Math.max(2, Math.round(r.height * dpr));
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; mk2.width = w; mk2.height = h; }
    Wpx = w; Hpx = h; SC = h / VH;
  }
  function frame(ts) {
    if (!dom || !dom.cv.isConnected) { raf = 0; return; }
    const dt = Math.min(0.05, last ? (ts - last) / 1000 : 0.016); last = ts;
    if (!api.isCtl(dom.ctl)) clearKeys();
    size();
    if (!(W.FemcBattle && W.FemcBattle.frozen)) update(dt);
    render();
    raf = requestAnimationFrame(frame);
  }

  /* ── battle.js calls this instead of drawing the map ── */
  function renderWalk(a) {
    api = a;
    const newFloor = !S || S.map !== a.map;
    if (newFloor) fresh(a.floor, a.map);
    else if (S.phase === 'entering' && !a.busy()) emerge();
    const el = a.show(hudHtml(), 'bt-walk');
    root.classList.remove('bt-in-battle');
    a.wireTools(el);
    const cv = el.querySelector('.wk-cv');
    mk2 = document.createElement('canvas'); mx = mk2.getContext('2d'); cx = cv.getContext('2d');
    dom = { root: el, cv, hintKey: null };
    dom.querySelector = s => el.querySelector(s);
    hudSig = '';
    el.querySelectorAll('[data-us]').forEach(b => b.addEventListener('click', () => { if (S && S.phase === 'usher') ushChoose(b.dataset.us); }));
    el.querySelectorAll('[data-wk]').forEach(b => b.addEventListener('click', () => { if (frozen()) return; clearKeys(); a.act(b.dataset.wk); }));
    // touch pad
    let padRun = false;
    el.querySelectorAll('.wk-pad [data-k]').forEach(b => {
      const k = b.dataset.k;
      const down = e => { e.preventDefault(); b.classList.add('on');
        if (k === 'left' || k === 'right') { keys[k] = true; S.auto = null; }
        else if (k === 'run') { padRun = !padRun; keys.run = padRun; b.classList.toggle('lock', padRun); }
        else if (k === 'jump') { keys.jump = true; tryJump(); }
        else if (k === 'up') { keys.jump = true; press('up'); }
        else if (k === 'down') press('down'); };
      const up = () => { b.classList.remove('on'); if (k === 'left' || k === 'right') keys[k] = false; if (k === 'jump' || k === 'up') keys.jump = false; };
      b.addEventListener('pointerdown', down); b.addEventListener('pointerup', up); b.addEventListener('pointerleave', up); b.addEventListener('pointercancel', up);
      b.addEventListener('contextmenu', e => e.preventDefault());
    });
    // hiding (Dec 13): the HIDE button (phones; shown by cover, walk.css .wk-hidebtn.near), held
    const hbt = el.querySelector('.wk-hidebtn');
    if (hbt) {
      const hOn = e => { e.preventDefault(); if (S && !S.hide && !startHide('touch')) noCover(); hbt.classList.toggle('on', !!(S && S.hide)); };
      const hOff = () => { hbt.classList.remove('on'); if (S && S.hide && S.hide.src === 'touch') endHide('let'); };
      hbt.addEventListener('pointerdown', hOn); ['pointerup', 'pointerleave', 'pointercancel'].forEach(t => hbt.addEventListener(t, hOff));
      hbt.addEventListener('contextmenu', e => e.preventDefault());
    }
    // tap the floor: walk there; tap a lit door: walk there and go in
    cv.addEventListener('click', e => {
      if (frozen() || S.grab) return;
      if (S.hide) endHide('move');   // hiding: a tap on the floor brings her out
      const r = cv.getBoundingClientRect(), wx = S.cam.x + (e.clientX - r.left) / r.width * viewW();
      let hit = null;
      S.map.nodes.forEach(n => { const x = S.lay.spots[n.id]; if (x != null && visible(n) && Math.abs(x - wx) < SH * 0.4) hit = n; });
      if (hit && live(hit)) use(hit); else S.auto = { x: wx, res: null };
    });
    dom.ctl = {
      kind: 'map', prompts: [['dpad', 'Walk'], ['a', 'Go in'], ['x', 'Jump'], ['rt', 'Run'], ['lb', 'Sneak'], ['rb', 'Light'], ['lt', 'Hide (hold)'], ['b', 'Menu'], ['y', 'Scan']],
      key: keyDown, move() {}, pick() { press('act'); }, back() { press('items'); }, go: id => a.go(id)
    };
    a.setCtl(dom.ctl);
    if (a.newLine) { const tx = el.querySelector('.wk-nav .tx'); if (tx && a.typeInto) a.typeInto(tx, tx.textContent); }
    if (WD()) WD().mount(el);
    if (newFloor && S.title && !S.fb && (LAY()[S.bn] || {}).title) showTitle();   // a block without its title art yet (block 4, Nov 26) skips the card
    if (!raf) { last = 0; raf = requestAnimationFrame(frame); }
  }

  // peek (Nov 28): read-only state for walk-strip.js (the floor strip and the scan summary); null when no floor is drawn.
  W.FemcWalk = { on, render: renderWalk, ready, blockOf, peek: () => (S && dom && dom.cv.isConnected ? { S, api, root: dom.root, viewW: viewW(), visible, live } : null),
    // kit (Nov 29): the pieces well-dark.js plays its events with (walk clock, bubbles, cues, one-shots, the sheets)
    kit: { api: () => api, play, bubble, cue, later, shake, has, sheet, frameSrc, img, ok, place, idx: id => IDX()[AL(id)] || {}, clearKeys, NAMES, SH, GY, VH,
      fxImg, fxDraw, fx: nm => FXI()[nm] || null, RM } };   // art batch 207: the effect pictures (prints, dread-lit) for well-dark.js
  // well-dark.js (Nov 29: Lights Out, It stops when you stop) loads itself from here, so no page needs a new script tag
  if (!W.FemcWellDark && !document.getElementById('eqx-well-dark')) { const sc = document.createElement('script'); sc.id = 'eqx-well-dark'; sc.src = 'assets/femc/equinox/battle/well-dark.js?v=2'; document.head.appendChild(sc); }
  // tests
  W.__eqxWalkState = () => S && { x: Math.round(S.P.x), st: S.P.st, phase: S.phase, pos: S.map.pos, stage: S.stage, dread: Math.round(dreadNow()), party: S.F.map(m => [m.id, Math.round(m.x), m.st]),
    near: (nearRoom() || {}).id || null, live: api.opts.map(o => o.id), spots: S.lay.spots, frame: (frameOf(S.P) || {}).kind, thing: +S.thing.a.toFixed(2), tx: Math.round(S.thing.x), cam: Math.round(S.cam.x), arrive: !!S.arrive,
    grab: S.grab && { kind: S.grab.kind, st: S.grab.st, who: (S.grab.res || S.grab.vic).id, rom: S.grab.rom, saver: S.grab.saver && S.grab.saver.id }, grabN: S.grabN, sky: S.sky, usher: S.ush && { st: S.ush.st, x: Math.round(S.ush.x), way: +S.ush.way.toFixed(2) }, peek: S.peek && S.peek.st, mom: S.mom && S.mom.k, mate: S.mate && S.mate.id, bubs: S.bubs.map(b => [b.e.id, b.txt]),
    worn: Object.values(S.wn || {}).map(w => [w.n.id, w.id, w.st, +w.l.toFixed(2), Math.round(w.x), w.back ? 1 : 0]),
    hide: S.hide && { x: Math.round(S.hide.c.x), low: S.hide.c.low, t: +S.hide.t.toFixed(2), near: S.hide.near, passed: S.hide.passed, seen: S.hide.seen }, covers: coverList().map(c => [Math.round(c.x), c.low]), stalker: S.stk && [Math.round(S.stk.x), +S.stk.a.toFixed(2)], fx: S.fx.length };
  W.__eqxWalkStep = n => { if (!S || !dom) return; size(); for (let i = 0; i < (n || 1); i++) update(1 / 60); render(); return W.__eqxWalkState(); };
  W.__eqxGrab = kind => !!(S && !S.grab && S.F.length && startGrab(kind));
  W.__eqxUsher = () => { if (!S || !S.sky) return false; if (api) S.map.steps = Math.max(S.map.steps, api.stepsMax); return true; };
  W.__eqxPeek = () => !!(S && !S.peek && startPeek());
  W.__eqxHide = on => { if (!S) return false; if (on) return startHide('test'); endHide('let'); return true; };
  W.__eqxWalkKey = (k, on) => { if (on) keyDown({ key: k, repeat: false }); else keyUp({ key: k }); };
})();
