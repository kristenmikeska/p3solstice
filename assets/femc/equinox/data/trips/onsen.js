/* Persona 3: Equinox · the hot-spring inn (demo 104, mockups/equinox-ideas/trip-onsen.html, ported Dec 2 2026; the engine is
   equinox/trips.js, whose header documents the data shape). Dates (lead, Dec 2): Tue 1/4 to Thu 1/6 in the winter break: they
   leave after the 1/4 early-morning story scene (it plays first and takes that slot; the trip starts in the next one) and are
   home before the 1/7 Nanakusa custom. Who comes: the dorm and the friends Solar has met, each if around. Declinable: the
   invitation has "(Stay home this time.)", which gives the three days back.
   The day:   1/4  early    depart (title card, the invitation; after the story scene: the next slot)
                   after    plan1 (Day 1 afternoon) · evening night1 + pong (the inn at night, table tennis)
                   late     slippers (midnight, the rack; the rare wet footprints)
              1/5  early    plan2 (Day 2 morning) · evening lanterns (the snow huts) · late sleep2
              1/6  early    checkout (the guest book; the rare line above hers), then the bus down
   Ported as the demo plays, with: the dates (the card, the guest book: her own name dated 1/5/2010, a year ago to the night;
   check-out 1/6/2011), "snowed in" for the long weekend, the party size counted from who came, pick lists filtered by who
   came, the walk-in on the planner (Kat's inn walk sheets), ♪ (planner picks +1, a table-tennis win +1 to the one she beat,
   the snow-hut pick +2 and +1 more when dating them). The yukata as an earned Wardrobe outfit is for the wardrobe revamp
   (Kat, Dec 2): not built here. The guest book is one rare beat only (Kat, Dec 2).
   Art in use: every inn background (bath-corridor, genkan-red for the rare, the lantern path, the hut, the front desk…), the walk
   sheets, CGs hut-haechan, hut-jungwon and (art batch 223b, Dec 4) hut-minji, hut-jihoon, coffeemilk, slippers, soaked and
   guestbook; the title card and the planner badges; the paddles and ball (pong: her red paddle, the opponent's black one on
   their face, the ball squashed on a smash), everyone's slippers in the rack (slippers cells in OWN's order; MORE people keep
   the drawn pair) and Solar's soaked pair on the rare night (innkit cell 6), the wet prints (fx-wetprints cells 1-2 per step),
   snow lanterns lit along the lantern path (fx-snowlantern, flickering cells 3-4), the guest-book page behind the names (ui-
   guestbook). Jihoon is a snow-hut pick now (Dec 4, NEW lines). Art batch 225a (Dec 4): hut-friends, for Hanni (Kat's picture
   is Hanni, Solar and Hyein, so Akihiko's hut keeps his standing portrait). Art batch 227 (Dec 5): pingpong, the CG after the
   match (the drawn table stays for the game itself). Nothing is a placeholder now.
   The pong / inn sheets aren't used yet (the demo has no slot for them: the table is seen from Solar's end, the opponent a
   face across it). Art batch 239 (Dec 11; EQUINOX-ART-TODO 73C, Kat's trip group): S.E.E.S.'s inn sheets (walk for Mitsuru,
   Akihiko, Junpei, Shinjiro, Yukari: the planner's walk-ins; inn for all five; pong for Mitsuru, Akihiko, Junpei) are cut and
   indexed, the inn / pong ones unused like the mains'. New lines (not in the demo) are marked NEW. */
(function () {
  'use strict';
  const D = window.EQX_TRIP_DATA = window.EQX_TRIP_DATA || {};

  function snow(T) {
    const s = T.dyn(T.F, 'snow'); if (T.RM.matches) return;
    let h = ''; for (let i = 0; i < 46; i++) h += `<i style="left:${Math.random() * 100}%;animation-duration:${(4 + Math.random() * 5).toFixed(1)}s;animation-delay:-${(Math.random() * 8).toFixed(1)}s;opacity:${(0.3 + Math.random() * 0.6).toFixed(2)}"></i>`;
    s.innerHTML = h;
  }
  const PLAN = { title: 'The inn · <span>day plan</span>', sub: '1/4 – 1/6 · snowed in', slots: [
    { k: 'Day 1 · Afternoon', q: 'Snow on everything. Where first?', places: [
      { n: 'The old street', s: 'steam from the gutters, sweets', bg: 'eqx-trip-onsen-street', walk: { h: 58, y: 3, x: 46, gap: 10 }, ic: 0, who: ['haechan', 'hyein', 'junpei', 'ken', 'shinjiro'], lines: {
        haechan: 'He buys onsen eggs from a stall and eats his in one bite to prove something. It’s very hot. He does not admit this.',
        hyein: 'Hyein buys a hand-warmer in every color and hands them out like medals.', // Dec 13 2026 (Kat's answers) (American spelling)
        junpei: 'Junpei throws a snowball at Akihiko. It goes badly for Junpei for the rest of the street.',
        ken: 'Ken carries everyone’s bags and won’t be talked out of it.',
        shinjiro: 'Shinjiro buys one of every pickle at a stall “to see how they do it” and frowns at each one like it owes him a recipe. He saves her the best.' /* Kat, Dec 11: Shinjiro picks on his trips */, _: '' } },
      { n: 'The foot bath', s: 'in the open, under the snow', bg: 'eqx-trip-onsen-footbath', walk: { h: 54, y: 6, x: 30, gap: 12 }, ic: 1, who: ['minji', 'jungwon', 'fuuka'], m: 'happy', lines: {
        minji: 'Minji puts her feet in and makes a sound Solar has never heard her make before.',
        jungwon: 'Jungwon’s ears go red from the cold or from something else. He says it’s the cold.',
        fuuka: 'Fuuka’s glasses steam up and she leaves them that way, smiling at nothing.', _: '' } },
      { n: 'Snow garden', s: 'the inn’s garden, untouched', bg: 'eqx-trip-onsen-garden', walk: { h: 52, y: 7, x: 36, gap: 12 }, ic: 2, who: ['hanni', 'aigis', 'koromaru'], lines: {
        hanni: 'Hanni makes a snow angel, then a snow Solar, then a snow everyone, labeled with sticks.', // Dec 13 2026 (Kat's answers) (American spelling)
        aigis: 'Aigis stands in the falling snow until she is a little white. “It is very quiet,” she says. “I like it.”',
        koromaru: 'Koromaru discovers snow can be bitten. He bites all of it.', _: '' } }] },
    { k: 'Day 2 · Morning', q: 'Breakfast, then the morning.', places: [
      { n: 'The gorge walk', s: 'a frozen waterfall', bg: 'eqx-trip-onsen-gorge', walk: { h: 52, y: 5, x: 60, gap: 10, from: 'right' }, ic: 3, who: ['akihiko', 'haechan', 'yunjin'], lines: {
        akihiko: 'Akihiko jogs the whole gorge and back. Twice. He brings her a hot can from the top.',
        haechan: 'At the frozen waterfall he takes her photo, and then hands her the camera and stands very still for his.',
        yunjin: 'Yunjin sings at the frozen waterfall to hear it echo. It echoes. She sings louder.', _: '' } },
      { n: 'Game room', s: 'old cabinets, a claw machine', bg: 'eqx-trip-onsen-gameroom', walk: { h: 56, y: 5, x: 36, gap: 12 }, ic: 4, who: ['junpei', 'jihoon', 'hanni'], m: 'happy', lines: {
        junpei: 'Junpei finds a fighting game from 1994 and beats her eleven times. Then she wins once, and he talks about it all day.',
        jihoon: 'Jihoon wins her a stuffed snow monkey from the claw machine on the first try and acts like that’s normal.',
        hanni: 'Hanni and Solar get the high score on the shooting game and sign it HANSOL.', _: '' } },
      { n: 'Back to the bath', s: 'the outdoor one, nobody else up', bg: 'eqx-trip-onsen-bath-outside', walk: { h: 54, y: 6, x: 34, gap: 12 }, ic: 5, who: ['mitsuru', 'yukari', 'minji'], m: 'neutral', lines: {
        mitsuru: 'Mitsuru talks, for once, about nothing at all. The snow comes down into the water and melts before it lands.',
        yukari: 'Yukari and Solar float on their backs and count the snowflakes until they lose count.',
        minji: 'Minji falls asleep in the water and Solar holds her elbow so she doesn’t slide under.', _: '' } }] }] };
  function planPart(j) {
    return function (T, done) {
      const F = T.F, sl = PLAN.slots[j];
      T.setBg(F, j ? 'eqx-trip-onsen-inn-day' : 'eqx-trip-onsen-inn-day', 'brightness(.7)'); snow(T);
      const cfg = { title: PLAN.title, sub: PLAN.sub, each: d => T.walkIn(d),
        slots: [Object.assign({}, sl, { places: sl.places.map(p => Object.assign({}, p, { who: p.who.filter(T.came), icon: T.icon(p.ic) })) })] };
      T.planner(F, cfg, () => { const w = F.querySelector('.walkers'); if (w) w.remove(); done(); });
    };
  }

  /* ── 1 · the day ── */
  function depart(T, done) {
    const F = T.F, s = T.st;
    T.setBg(F, 'eqx-trip-onsen-inn-day', 'brightness(.7)'); snow(T);
    T.card(F, { k: 'Equinox · 1/4 · winter break', t: 'Hot-spring <span>inn</span>', p: 'Two hours up a mountain road. The bus driver says it’ll snow the whole three days.', art: T.uiSrc('ui-card') }, () => {
      let stay = false;
      T.scene(F, [
        { t: 'Mitsuru knows an inn in the mountains, and the inn has room for all of them. The bus leaves at noon. Is Solar coming?' /* NEW */,
          pick: [{ t: '(Pack a bag and go.)' }, { t: '(Stay home this time.)', fn: () => { stay = true; } }] }
      ], () => {
        if (stay) { s.declined = true; T.save(); return done({ declined: true }); }
        T.scene(F, [{ bg: 'eqx-trip-onsen-inn-day', k: 'Day 1 · Noon<small>The inn</small>', t: '(Solar steps off the bus into snow up to her shins and looks up at the inn.) It’s older than the photos. Icicles on every eave. I love it already.' }], () => done());
      });
    }, 2400);
  }
  function night1(T, done) {
    T.setBg(T.F, 'eqx-trip-onsen-inn-night'); snow(T);
    T.scene(T.F, [{ bg: 'eqx-trip-onsen-inn-night', k: 'Day 1 · Night<small>The inn</small>', t: '(Solar stops on the bridge and looks back: every window lit, steam off the roof and off the river.) Bath first. Then somebody owes me a game.' }], done);
  }

  /* ── 2 · table tennis ── */
  const FOES = { junpei: { miss: 0.18, sp: 0.85, n: 'wild' }, akihiko: { miss: 0.07, sp: 1.15, n: 'fast' }, mitsuru: { miss: 0.05, sp: 1, n: 'exact' } };
  function pong(T, done) {
    const F = T.F, s = T.st;
    T.setBg(F, 'eqx-trip-onsen-gameroom', 'brightness(.55)');
    const list = T.only(['junpei', 'akihiko', 'mitsuru'], ['junpei', 'akihiko', 'mitsuru']);
    s.picks.foe = list[0] || 'junpei';
    const pick = list.map(w => ({ t: `${T.name(w)} (${FOES[w].n})`, fn: () => { s.picks.foe = w; } }));
    T.scene(F, [{ t: 'After the bath, in borrowed yukata. The game room has one table with a sagging net and three paddles. Who does Solar challenge?', pick }], () => {
      T.card(F, { k: 'First to five', t: 'Table <span>tennis</span>', p: 'Move the paddle with the mouse or ← →. Click or Space just as the ball reaches you: smash.' }, () => playPong(T, done), 2600);
    });
  }
  function playPong(T, done) {
    const F = T.F, g = T.now(), foe = T.st.picks.foe, fo = FOES[foe] || FOES.junpei, Tt = T.dyn(F, 'ttn');
    let me = 0, them = 0, px = 0, keys = 0, smashAt = -9, t = 0, over = false;
    Tt.innerHTML = '<i class="tb"></i><i class="nt"></i><i class="op"></i><i class="bsh"></i><i class="ball"></i><i class="pad"></i>';
    Tt.querySelector('.op').style.backgroundImage = `url(${T.face(foe, 'happy')})`;
    const ball = Tt.querySelector('.ball'), bsh = Tt.querySelector('.bsh'), pad = Tt.querySelector('.pad'), op = Tt.querySelector('.op');
    // Kat's paddles and ball (56C-P1, art batch 223b): 0 her red paddle, 2 the opponent's black one, 3 the ball, 4 the ball squashed
    const PP = T.prop('pong'), pp = i => `url(${T.propSrc(PP, i)})`;
    if (PP) { Tt.classList.add('art'); pad.style.backgroundImage = pp(0); ball.style.backgroundImage = pp(3); op.style.setProperty('--opp', pp(2)); }
    const hud = T.dyn(F, 'hud', `<span class="t">Table tennis<small>Solar vs ${T.name(foe)} · click as it arrives to smash</small></span><span class="s"><b data-ps>0 – 0</b></span>`);
    const b = { x: 0, y: 0, vy: 0.55 * fo.sp, tx: 0, sx: 0, live: false, smash: false };
    const sc = () => { hud.querySelector('[data-ps]').textContent = `${me} – ${them}`; };
    function serve(toMe) { if (over) return; b.y = toMe ? 0 : 1; b.x = 0; b.sx = 0; b.tx = Math.random() * 1.6 - 0.8; b.vy = (toMe ? 1 : -1) * 0.55 * fo.sp; b.live = true; b.smash = false; }
    Tt.addEventListener('pointermove', e => { const r = Tt.getBoundingClientRect(); px = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2.4)); });
    function smash() { smashAt = t; pad.classList.add('sw'); setTimeout(() => pad.classList.remove('sw'), 140); }
    Tt.addEventListener('pointerdown', e => { if (T.alive(g)) { const r = Tt.getBoundingClientRect(); px = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2.4)); smash(); } });
    T.onKey(e => { if (e.key === 'ArrowLeft') { keys = -1; e.preventDefault(); } if (e.key === 'ArrowRight') { keys = 1; e.preventDefault(); } if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); smash(); } });
    T.onKey(e => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') keys = 0; }, true);
    T.skippable(() => { over = true; b.live = false; end(true); });
    function point(mine, why) {
      if (over) return;
      b.live = false; if (mine) me++; else them++; sc(); T.toast(F, why, !mine); if (mine) T.fx(F, 'shake');
      if (me >= 5 || them >= 5) { over = true; T.later(900, () => end()); return; }
      T.later(1000, () => serve(!mine));
    }
    T.loop(dt => {
      if (!Tt.isConnected) return false;
      t += dt; px = Math.max(-1, Math.min(1, px + keys * dt * 2.6));
      pad.style.left = `${50 + px * 36}%`;
      if (b.live) {
        b.y += b.vy * dt; const k = b.vy > 0 ? b.y : 1 - b.y; b.x = b.sx + (b.tx - b.sx) * Math.max(0, Math.min(1, k));
        if (b.vy > 0 && b.y >= 1) {
          if (Math.abs(b.x - px) < 0.34) {
            const sm = t - smashAt < 0.22; b.sx = b.x; b.tx = Math.random() * 1.6 - 0.8; b.smash = sm;
            b.vy = -Math.abs(b.vy) * (sm ? 1.45 : 1.04); if (sm) { T.fx(F, 'flash'); T.toast(F, 'Smash!', true); if (PP) { ball.style.backgroundImage = pp(4); T.later(220, () => { ball.style.backgroundImage = pp(3); }); } }
          } else if (b.y > 1.15) point(false, `${T.name(foe)}’s point`);
        } else if (b.vy < 0 && b.y <= 0) {
          op.style.left = `${50 + b.x * 22}%`;
          if (Math.random() < fo.miss + (b.smash ? 0.42 : 0)) point(true, 'Solar’s point');
          else { b.sx = b.x; b.tx = Math.random() * 1.7 - 0.85; b.smash = false; b.vy = Math.min(1.9, Math.abs(b.vy) * 1.03 + 0.02) * (fo.sp > 1 ? 1.02 : 1); }
        }
        const bounce = Math.abs(Math.sin(Math.min(1, Math.max(0, b.y)) * Math.PI * 2)) * 8;
        const sy = 24 + b.y * 62, w = 18 + b.y * 18;
        ball.style.top = `${sy - bounce}%`; ball.style.left = `${50 + b.x * w}%`; ball.style.transform = `scale(${0.6 + b.y * 0.7})`;
        bsh.style.top = `${sy + 2}%`; bsh.style.left = ball.style.left; bsh.style.transform = ball.style.transform;
        ball.style.opacity = bsh.style.opacity = 1;
      } else { ball.style.opacity = bsh.style.opacity = 0; }
    });
    sc(); T.later(500, () => serve(true));
    function end(skipped) {
      T.skippable(null);
      const win = !skipped && me > them;
      if (win) T.bond(foe, 1);
      Tt.remove();
      const lines = { junpei: win ? ['flustered', 'Best of three. Best of five. Best of however many it takes.'] : ['happy', 'Did you SEE that? Somebody write it down! In the guest book!'],
        akihiko: win ? ['competitive', 'Again. You read my backhand. I want to know how.'] : ['happy', 'Your footwork’s good. Your wrist gives you away.'],
        mitsuru: win ? ['surprised', 'Well played. Genuinely. I’ll want a rematch before we leave.'] : ['happy', 'I had a tutor for this, when I was nine. It would be unfair to pretend otherwise.'] }[foe];
      T.scene(F, [T.cgLine('eqx-trip-onsen-pingpong'),
        { stand: { id: foe, m: lines[0] }, who: foe, m: lines[0], t: lines[1] },
        T.cgLine('eqx-trip-onsen-coffeemilk'),
        { stand: null, t: skipped ? 'They call it a draw. The loser, whoever that is, buys the coffee milk.' : `${win ? 'Solar wins ' : `${T.name(foe)} wins `}${Math.max(me, them)} – ${Math.min(me, them)}. The loser buys the coffee milk.` },
        T.cgLine(null)],
        () => { hud.remove(); done({ won: win, grade: win ? 'A' : 'B', score: [me, them] }); });
    }
  }

  /* ── 3 · the slippers (midnight) ── */
  const OWN = [['solar', '#efe3de', '☀'], ['hanni', '#ff5a5f', '♥'], ['hyein', '#c9a8a2', '✿'], ['minji', '#9a7f7c', '◆'], ['haechan', '#d7102c', '★'], ['junpei', '#6b3a2a', '✕']];
  const MORE = [['yukari', '#b9a8a2', '♪'], ['jungwon', '#5a0d16', '▲'], ['akihiko', '#3a0a0f', '●'], ['fuuka', '#e4d6d0', '✦'], ['yunjin', '#8f0b1f', '♫'], ['jihoon', '#4a2a28', '■']];
  function slippers(T, done) {
    const F = T.F;
    T.setBg(F, 'eqx-trip-onsen-genkan', 'brightness(.5)');
    T.card(F, { k: '11:30 p.m.', t: 'The <span>slippers</span>', p: 'Somebody knocked the shoe rack over on the way back from the bath. Everyone’s slippers are in a heap.' }, () => { // Dec 13 2026 (review) (midnight starts the red hour; the bath closed at eleven, so this is the half hour between)
      T.card(F, { k: '11:30 p.m. · the genkan', t: 'Match the <span>pairs</span>', p: 'Flip two cubbies at a time. Find each pair and put them back.' }, () => playRack(T, done), 2200); // Dec 13 2026 (review) (as above)
    }, 1800);
  }
  function playRack(T, done) {
    const F = T.F, g = T.now(), eer = T.eer;
    const own = OWN.filter(o => T.came(o[0])); MORE.forEach(o => { if (own.length < 6 && T.came(o[0])) own.push(o); });
    const list = []; own.forEach(o => list.push(o, o));
    for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; }
    let moves = 0, open = [], got = 0, lock = false, over = false;
    const R = T.dyn(F, 'rack six');
    // Kat's slippers (56C-P2, art batch 223b): one pair per cell in OWN's order; anyone else (MORE) keeps the drawn pair
    const SP = T.prop('slippers'), KIT = T.prop('innkit');
    const slip = o => { const j = OWN.indexOf(o); return SP && j >= 0 && j < SP.e.n ? ` art" style="--c:${o[1]};--img:url(${T.propSrc(SP, j)})` : `" style="--c:${o[1]}`; };
    R.innerHTML = list.map((o, k) => `<button type="button" class="cub" data-k="${k}"><span class="in"><span class="fr">${k + 1}</span><span class="bk"><i class="sl${slip(o)}" data-m="${o[2]}"></i><small class="tag">RM ${1 + own.indexOf(o) % 6}</small></span></span></button>`).join('');
    const hud = T.dyn(F, 'hud', `<span class="t">The slipper rack<small>Match the pairs · ${own.length} pairs</small></span><span class="s"><b data-mv>0</b><small>flips</small></span>`);
    R.querySelector('.cub').focus({ preventScroll: true });
    T.onKey(e => {
      if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) return;
      e.preventDefault();
      const bs = [...R.querySelectorAll('.cub')], i = Math.max(0, bs.indexOf(document.activeElement)), cols = getComputedStyle(R).gridTemplateColumns.split(' ').length || 6;
      const d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -cols, ArrowDown: cols }[e.key];
      (bs[(i + d + bs.length) % bs.length] || bs[0]).focus({ preventScroll: true });
    });
    T.skippable(() => { if (over) return; over = true; R.querySelectorAll('.cub').forEach(c => { c.classList.remove('up'); c.classList.add('got'); }); T.later(600, () => end(false, true)); });
    R.addEventListener('click', e => {
      const c = e.target.closest('.cub'); if (!c || lock || over || !T.alive(g) || c.classList.contains('up') || c.classList.contains('got')) return;
      e.stopPropagation();
      c.classList.add('up'); open.push(c); if (open.length < 2) return;
      moves++; hud.querySelector('[data-mv]').textContent = moves; lock = true;
      const a = list[+open[0].dataset.k], b = list[+open[1].dataset.k];
      if (a === b) {
        open.forEach(x => { x.classList.remove('up'); x.classList.add('got'); }); got++;
        const r = open[1].getBoundingClientRect(), fr = F.getBoundingClientRect(), f = T.el('i', 'dyn mface', null, F);
        f.style.left = `${r.left - fr.left + r.width / 2}px`; f.style.top = `${r.top - fr.top}px`; f.style.backgroundImage = `url(${T.face(a[0], 'happy')})`;
        setTimeout(() => f.remove(), 1300); T.toast(F, a[0] === 'solar' ? 'Hers' : `${T.name(a[0])}’s`, true);
        open = []; lock = true;
        if (got === own.length) { over = true; T.skippable(null); T.later(900, () => { if (eer) prints(); else end(false); }); }
        else lock = false;
      } else T.later(750, () => { open.forEach(x => x.classList.remove('up')); open = []; lock = false; });
    });
    // the rare, staged (Kat, Nov 29): the light dies to red, wet bare footprints come up the corridor from the outdoor bath,
    // stop at the rack, and Solar's own cubby turns over by itself
    function prints() {
      const P = T.dyn(F, 'prints'), WP = T.prop('fx-wetprints'), mine = [...R.querySelectorAll('.cub')].filter(c => list[+c.dataset.k][0] === 'solar');
      const rr = R.getBoundingClientRect(), fr = F.getBoundingClientRect(), c0 = (mine[0] || R).getBoundingClientRect();
      const tx = (c0.left - fr.left + c0.width / 2) / fr.width * 100, ty = Math.min(94, (rr.bottom - fr.top) / fr.height * 100 + 4);
      T.toast(F, `${own.length === 6 ? 'Six' : own.length} pairs. All home.`, true);
      T.later(1300, () => { F.classList.add('dimmed', 'eer', 'redart'); T.setBg(F, 'eqx-trip-onsen-genkan-red'); T.fx(F, 'redflash'); });
      const N = 9;
      for (let k = 0; k < N; k++) {
        T.later(2600 + k * 620, () => {
          const e = k / (N - 1), x = -2 + (tx + 2) * e + (k % 2 ? 1.6 : -1.6), y = 96 - (96 - ty) * e;
          if (WP) {   // Kat's steaming prints (56C-FX2): left / right foot, then drying (cells 3-5 are pairs: only the fading steam is used)
            const c = T.cellEl(P, WP, k % 2, x, y, { mid: true, s: 0.8 });
            if (!T.RM.matches) { c.el.querySelector('img').style.animation = 'eqt-fpin .4s ease-out'; }
            return;
          }
          const f = T.el('i', 'fp', null, P); f.style.left = `${x}%`; f.style.top = `${y}%`;
          f.style.transform = `rotate(${70 - e * 70}deg)${k % 2 ? ' scaleX(-1)' : ''}`;
        });
      }
      const at = 2600 + N * 620 + 1400;
      T.later(at, () => mine.forEach(c => { c.classList.add('self'); c.classList.remove('got'); }));
      T.later(at + 1600, () => { mine.forEach(c => { c.classList.add('got'); const sl = c.querySelector('.sl'); sl.classList.add('wet'); if (KIT && sl.classList.contains('art')) sl.style.setProperty('--img', `url(${T.propSrc(KIT, 5)})`); }); T.fx(F, 'shake'); });
      T.later(at + 3400, () => end(true));
    }
    function end(rare, skipped) {
      T.skippable(null);
      let L = [T.cgLine('eqx-trip-onsen-slippers'), { t: skipped ? 'Somebody gives up and just puts them all back in a row. The genkan is dark and smells of cedar and wet wool.' : `${own.length === 6 ? 'Six' : own.length} pairs, back in the rack, in ${moves} flips. The genkan is dark and smells of cedar and wet wool.` }, T.cgLine(null)];
      if (rare) {
        const h = T.only(['haechan'], ['akihiko', 'mitsuru', 'yukari'])[0] || 'yukari';
        L = [
          { t: 'Footprints. Bare, small, wet through, steaming in the cold, up the corridor from the outdoor bath. The bath closes at eleven.', red: true },
          { t: 'They stop at the rack. In front of hers. Then her cubby turns over by itself, slowly, the way a hand would turn it.' },
          T.cgLine('eqx-trip-onsen-soaked'),
          { t: '(Solar reaches in.) Her slippers are soaked. They’re warm. Somebody wore them out to the bath and back, just now.', red: true },
          T.cgLine(null),
          { who: h, m: 'serious', stand: { id: h, m: 'serious' }, t: h === 'haechan' ? 'Leave them. Wear mine. Come back to the room. Now, Solar.' : 'Leave them. Wear mine. Come back to the room. Now, Solar.' },
          () => { F.classList.remove('dimmed', 'eer', 'redart'); F.querySelectorAll('.prints').forEach(n => n.remove()); T.setBg(F, 'eqx-trip-onsen-genkan', 'brightness(.5)'); },
          { stand: null, t: 'In the morning her slippers are dry and the floor is clean. The old woman, sweeping the step, says the outdoor bath was locked all night. It always is.' }];
      }
      T.scene(F, L, () => { hud.remove(); R.remove(); done({ won: !skipped, grade: skipped ? 'C' : moves <= own.length + 4 ? 'A' : 'B', moves, rare: !!rare }); });
    }
  }

  /* ── 4 · snow lanterns, check-out ── */
  const HUT = {
    haechan: [{ who: 'haechan', m: 'neutral', t: 'It’s smaller in here than it looked.' }, { who: 'solar', m: 'happy', t: 'You picked it.' },
      { who: 'haechan', m: 'smirk', t: 'I know. I’m very smart.' }, 'cg', { stand: null, t: 'The candle makes the snow walls glow red-gold. Their breath goes up together. He puts her hands inside his coat to warm them and doesn’t say anything about it.' }],
    jungwon: [{ who: 'jungwon', m: 'happy', t: 'Do you think whoever made these sat in them? After?' }, 'cg',
      { stand: null, t: 'They sit until the candle is half gone, talking about who made it, and who sat in it, and whether in a hundred years someone will sit where they’re sitting.' }],
    minji: [{ who: 'minji', m: 'neutral', t: 'Don’t talk. Just for a minute.' }, 'cg', { stand: null, t: 'They don’t talk. Snow falls off the river trees in soft heaps. It’s the best minute of the trip.' }],
    hanni: [{ who: 'hanni', m: 'happy', t: 'We’re in a snow house! Solar, we LIVE here now. This is our house. I’m putting up a picture.' }, 'cg', { stand: null, t: 'She draws a picture on the wall with her finger. It’s both of them. It’s very bad. Solar loves it.' }],
    akihiko: [{ who: 'akihiko', m: 'neutral', t: 'It’s warmer in here than outside. Physics. Insulation.' }, 'cg', { stand: null, t: 'He explains insulation for a while, and she lets him, because his voice is warm too.' }],
    // NEW (Dec 4): Jihoon's snow hut, for Kat's CG hut-jihoon (56C-CG4)
    jihoon: [{ who: 'jihoon', m: 'neutral', t: 'I brought a flask. Barley tea. I didn’t know if you’d come, so I brought two cups anyway.' }, 'cg',
      { stand: null, t: 'He pours. The steam goes up past the candle. He puts his coat round her shoulders as well as his own, as if that were simply how coats work.' }]
  };
  const HUT_CG = { haechan: 'hut-haechan', jungwon: 'hut-jungwon', minji: 'hut-minji', jihoon: 'hut-jihoon', hanni: 'hut-friends' };   // art batch 225a: not Akihiko (the friends' picture is the girls)
  // Kat's snow lantern (56C-FX1, art batch 223b): a few along the path's foot, lit one by one, then flickering (cells 2 / 3)
  function lightLanterns(T) {
    const SL = T.prop('fx-snowlantern'); if (!SL) return;
    const box = T.dyn(T.F, 'slan'), xs = T.PHONE.matches ? [16, 84] : [9, 24, 76, 91];
    const cs = xs.map((x, j) => { const c = T.cellEl(box, SL, 0, x, 95 - (j % 2) * 3, { h: T.PHONE.matches ? 22 : 28 }); T.later(500 + j * 450, () => c.set(1)); T.later(900 + j * 450, () => { c.lit = 1; c.set(2); }); return c; });
    if (T.RM.matches) return;
    let t = 0;
    T.loop(dt => { if (!box.isConnected) return false; t += dt; cs.forEach((c, j) => { if (c.lit) c.set(Math.sin(t * 5 + j * 1.7) > 0.55 ? 3 : 2); }); });
  }
  function lanterns(T, done) {
    const F = T.F, s = T.st;
    T.setBg(F, 'eqx-trip-onsen-lanternpath'); snow(T); lightLanterns(T);
    T.card(F, { k: 'Day 2 · night', t: 'Snow <span>lanterns</span>', p: 'The river path is lit with candles in little houses of snow.' }, () => {
      const list = T.only(['haechan', 'jungwon', 'minji', 'jihoon', 'hanni', 'akihiko'], ['yukari', 'hyein', 'yunjin']).filter(w => HUT[w]);
      const pick = list.map(w => ({ t: T.name(w), fn: () => { s.picks.hut = w; T.bond(w, 2); if (T.dating(w)) T.bond(w, 1); T.save(); },
        go: [() => F.querySelectorAll('.slan').forEach(n => n.remove()), { bg: 'eqx-trip-onsen-hut', stand: { id: w, m: 'happy' } }].concat(HUT[w].map(l => l === 'cg' ? (HUT_CG[w] ? T.cgLine(`eqx-trip-onsen-${HUT_CG[w]}`) : () => {}) : l), [T.cgLine(null)]) }));
      const L = pick.length ? [{ k: 'Day 2 · 8 p.m.', t: 'Hundreds of little snow huts along the river, a candle in each. There’s room for two inside. Who does she sit with?', pick }, { stand: null }]
        : [{ k: 'Day 2 · 8 p.m.', t: 'Hundreds of little snow huts along the river, a candle in each. Solar sits in one by herself and watches the candle until it’s half gone.' /* NEW */ }];
      T.scene(F, L, () => done());
    }, 1800);
  }
  // NEW (Dec 2): day two ends
  function sleep2(T, done) {
    T.setBg(T.F, 'eqx-trip-onsen-room', 'brightness(.5)');
    T.scene(T.F, [{ k: 'Day 2 · late<small>The room</small>', t: 'Futons in a row, the heater ticking, snow against the window. Somebody is already snoring. Solar is asleep before she can work out who.' }], done);
  }
  function checkout(T, done) {
    const F = T.F, eer = T.eer, n = (T.who || []).length + 1;
    T.setBg(F, 'eqx-trip-onsen-frontdesk'); snow(T);
    const host = T.came('mitsuru') ? 'Mitsuru Kirijo' : T.came('yukari') ? 'Yukari Takeba' : 'Junpei Iori';
    let L = [
      { bg: 'eqx-trip-onsen-frontdesk', k: 'Day 3 · check-out', t: 'At the front desk, the old woman turns the guest book round. Everyone signs. Solar signs last.' },
      () => {
        const bk = T.dyn(F, 'book'), GB = T.uiSrc('ui-guestbook');
        if (GB) { bk.classList.add('art'); bk.style.backgroundImage = `url(${GB})`; }   // Kat's page (56C-UI1); the names written in as before
        const rows = [[host, `party of ${n}`], [host === 'Yukari Takeba' ? 'Junpei Iori' : 'Yukari Takeba', ''], ...(T.came('haechan') ? [['Haechan', '“the good room pls”']] : [])];
        if (eer) rows.push(['<span>Solar</span>', '1/5/2010 · room 1']);
        bk.innerHTML = rows.map((r, k) => `<p class="${eer && k === rows.length - 1 ? 'me ghost' : ''}"><span>${r[0]}</span><small>${r[1]}</small></p>`).join('') + '<p class="me new"><span>Solar</span><small>1/6/2011</small></p>';
      }];
    if (eer) L = L.concat([() => { F.classList.add('eer'); T.cg('eqx-trip-onsen-guestbook'); },
      { t: '(Solar looks at the line above hers.) Her name. Her hand: the way she loops the S, the way the r runs off the line. Dated a year ago last night. Room 1: the room she slept in.', red: true },
      { who: 'solar', m: 'serious', t: 'Who wrote this?' },
      { t: 'The old woman looks at the book a long time. “You did, dear. Last winter. You said you’d come back.” She closes the book gently and smiles, and does not open it again.' },
      () => { T.cg(null); F.classList.remove('eer'); }]);
    else L.push({ bg: 'eqx-trip-onsen-inn-day', t: 'The old woman bows them out into the snow. “Come back next winter.” Everybody says they will.' });
    L.push(() => F.querySelectorAll('.book').forEach(x => x.remove()));
    T.scene(F, L, () => T.card(F, { k: 'Trip complete', t: 'Down the <span>mountain</span>', p: 'The bus down. Everybody is asleep by the second bend.' /* NEW */ }, () => done(), 3200));
  }

  D.onsen = {
    id: 'onsen', title: 'The hot-spring inn', place: 'The hot-spring inn', music: 'trip', bg: 'eqx-trip-onsen-inn-day',
    cal: { from: '1/4', to: '1/6', place: 'The hot-spring inn', slots: ['early', 'after', 'evening', 'late'], note: 'Three days snowed in at a hot-spring inn in the mountains.' },
    /* Trip groups (Kat, Dec 11 2026, EQUINOX-PLAN): the eight mains plus this trip's S.E.E.S. */ cast: ['mitsuru', 'akihiko', 'junpei', 'shinjiro', 'yukari', 'haechan', 'jungwon', 'minji', 'hanni', 'hyein', 'yunjin', 'jihoon'],
    days: {
      '1/4': { early: 'depart', after: 'plan1', evening: ['night1', 'pong'], late: 'slippers' },
      '1/5': { early: 'plan2', evening: 'lanterns', late: 'sleep2' },
      '1/6': { early: 'checkout' }
    },
    parts: { depart: Object.assign(depart, { noBegin: true }), plan1: planPart(0), night1, pong, slippers, plan2: planPart(1), lanterns, sleep2, checkout }
  };
})();
