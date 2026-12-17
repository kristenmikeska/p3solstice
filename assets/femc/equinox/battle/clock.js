/* Persona 3: Equinox · The Clock (Nov 28 2026; Kat's demo 7, mockups/equinox-ideas/battle-clock.html; her pick: big fights only).
   In a full-moon operation, a block guardian, a superboss or a scripted story fight, turn order is a 12-hour dial instead of
   rounds. Ordinary Well fights, the stalker, Velvet Trials and the epilogue's half-present fights are untouched.
   femc-battle.html writes this file in only inside Equinox (after well.js); it sets D.clock, which battle.js reads (clockFor ->
   E.create({ clock })). Without D.clock (Solstice, practice) nothing changes.

   The rules (kept modest on purpose):
   - Everyone, Shadows included, has a marker on the dial. The hand jumps to the nearest marker ahead; that fighter acts.
     The first turns follow the usual agility order (Quick Draw, Kitsune Rush included), a quarter hour apart.
   - Acting moves your marker on from the hand: Attack, Guard, an item or a failed escape 1 hour; a skill 2; a Bond 3;
     Theurgy or the duo Theurgy 4. A Shadow's turn is 2 hours (however many actions it takes). A turn lost to a Down, an
     ailment or tiredness is 2 hours. One More is free: a turn costs its biggest action, and a Shift's receiver pays for her own.
     Nothing moves less than 1 hour. Extra turns the engine already hands out (Papillon, Ride or Die, frenzy) still happen.
   - A new round (round perks, story rules that count rounds) starts once everyone standing has had a turn since the last one;
     a quick fighter may act more than once inside a round. Buffs and ailments still count each fighter's own turns.
   - Passing XII turns the field: day <-> night. By day Solar (Haenim, the sun) hits ×1.2, Haechan (Dalnim, the moon) ×0.9 and
     the Shadows ×0.95; by night Haechan ×1.2, Solar ×0.9, the Shadows ×1.1. Everyone else is steady (×1).
   - Full moons start at IX on the night side; every other big fight at IX on the day side, so the first turn comes early.
   UI: a dial in the top left of the battle (the clock face art, hand, a marker per fighter, the arc and a ghost marker for the
   highlighted command), hour costs on the command menu, a "Night falls / Day breaks" stamp and a red veil by night, the
   navigator's line on the first turn of the field (dialNight / dialDay) and Fuuka's one-time tip ('dial', glossary 'dial').
   Motion: reduced motion and Performance (.bt-perf) = no swing, fades only; Reduce flashes (.bt-calm) = no stamp flash.
   Test hook: window.FemcClock (rules, the live dial's state, a dry run of the math with no DOM: FemcClock.sim). */
(function () {
  'use strict';
  const D = window.FEMC_BATTLE_DATA;
  if (!D || D.clock) return;
  let cfg = null;
  try { cfg = window.parent !== window ? window.parent.FEMC_GAME_CONFIG : window.FEMC_GAME_CONFIG; } catch (e) {}
  if (!cfg || cfg.id !== 'equinox') return;

  const COST = { attack: 1, guard: 1, item: 1, escape: 1, skill: 2, bond: 3, theurgy: 4, duo: 4, six: 4, shift: 0, enemy: 2 };
  const LOST = 2, STEP = 0.25, MIN = 1;
  const DAY = { sun: 1.2, moon: 0.9, shadow: 0.95 }, NIGHT = { sun: 0.9, moon: 1.2, shadow: 1.1 };
  const SIDE = { solar: 'sun', haechan: 'moon' };
  const FACE = 'assets/femc/equinox/art/clockface.webp'; // Kat's Equinox clock face (art batch 1)
  // ART: a night version of the clock face (bone numerals on near-black, a hairline crack) would replace the CSS darkening.
  const ROMAN = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  const isDay = t => Math.floor(t / 12) % 2 === 0;
  const roman = t => ROMAN[Math.floor(((t % 12) + 12) % 12)];
  const sideOf = u => (!u ? '' : u.side === 'enemy' ? 'shadow' : (u.side === 'party' && !u.assistOf && SIDE[u.mid]) || '');
  const costOf = a => (!a ? LOST : a.type === 'enemy' ? (a.cost || COST.enemy) : COST[a.type] != null ? COST[a.type] : 2); // a.cost: a Sky guardian that answers first (engine u.dialCost)

  /* Which fights run on the clock. */
  function big(spec, ctx) {
    if (!spec || spec.reaper) return false;
    ctx = ctx || {};
    if (ctx.kind === 'trial') return false;
    const R = ctx.rules || spec.rules;
    if (R && (R.epi || R.everyOther || R.fadeHp || R.fadeAlone)) return false;
    if (spec.op) return true;
    if (spec.nav === 'guardian' || spec.nav === 'superboss') return true;
    if ((spec.group || []).some(k => { const d = D.enemies[String(k).split('@')[0]]; return d && (d.guardian || d.cls === 'guardian' || d.cls === 'superboss'); })) return true;
    return !!ctx.scripted;
  }

  /* The dial's rules, no DOM: used by the fight and by FemcClock.sim. */
  function dial(night) {
    const st = { T: night ? 21 : 9, marks: {}, pending: {}, last: {}, acted: new Set(), cur: null, started: false, flips: 0 };
    const cmp = (a, b) => st.marks[a.id] - st.marks[b.id] || (a.side === 'party' ? 0 : 1) - (b.side === 'party' ? 0 : 1);
    return {
      st,
      next(units, S, order) {
        if (!units || !units.length) return null;
        Object.keys(st.pending).forEach(id => { const c = Math.max(MIN, st.pending[id]); st.marks[id] = st.T + c; st.last[id] = c; });
        if (st.cur && st.pending[st.cur] == null && st.marks[st.cur] != null && st.marks[st.cur] <= st.T) { st.marks[st.cur] = st.T + LOST; st.last[st.cur] = LOST; }
        st.pending = {};
        if (!st.started) {
          st.started = true;
          let ids = units.map(u => u.id);
          if (order) { const r0 = S ? S.round : 0; if (S) S.round = 1; try { ids = order(); } catch (e) {} if (S) S.round = r0; } // round 1 for Quick Draw
          ids.forEach((id, i) => { st.marks[id] = st.T + i * STEP; });
        }
        units.forEach(u => { if (st.marks[u.id] == null || st.marks[u.id] < st.T) st.marks[u.id] = st.T + MIN; }); // summons, the revived
        const u = units.slice().sort(cmp)[0];
        const was = isDay(st.T);
        st.T = Math.max(st.T, st.marks[u.id]);
        const day = isDay(st.T), flip = day !== was;
        if (flip) st.flips++;
        let round = false;
        if (!st.acted.size || units.every(x => st.acted.has(x.id))) { round = true; st.acted = new Set(); } // everyone standing has gone once
        st.acted.add(u.id);
        st.cur = u.id;
        return { id: u.id, round, flip, day };
      },
      spend(u, action) { if (u) st.pending[u.id] = Math.max(st.pending[u.id] || 0, costOf(action)); },
      mult(src) { const s = sideOf(src); return s ? (isDay(st.T) ? DAY : NIGHT)[s] : 1; },
      // When the current actor's next turn lands if her turn ended on an action costing c hours.
      land(c) { return st.T + Math.max(MIN, Math.max(st.pending[st.cur] || 0, c)); },
      upcoming(n, units) {
        if (!st.started) return [];
        const sim = units.map(u => {
          const c = st.last[u.id] || (u.side === 'enemy' ? COST.enemy : 2);
          const t = u.id === st.cur ? st.T + Math.max(MIN, st.pending[u.id] || c) : (st.marks[u.id] != null ? st.marks[u.id] : st.T + MIN);
          return { id: u.id, side: u.side, t, c };
        });
        const out = [];
        while (out.length < n && sim.length) {
          sim.sort((a, b) => a.t - b.t || (a.side === 'party' ? 0 : 1) - (b.side === 'party' ? 0 : 1));
          out.push(sim[0].id); sim[0].t += Math.max(MIN, sim[0].c);
        }
        return out;
      }
    };
  }

  /* ── The fight's dial: rules + the screen ── */
  const root = document.documentElement;
  const quiet = () => root.classList.contains('bt-perf') || matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const pos = (t, r) => { const a = ((t % 12) / 12) * Math.PI * 2; return [Math.sin(a) * r, -Math.cos(a) * r]; };
  const tag = u => esc(String(u.name || '?').replace(/^The /, '').slice(0, 2).toUpperCase());
  let live = null; // the dial on screen (test hook)

  function make(spec, ctx) {
    if (!big(spec, ctx)) return null;
    const R = dial(!!(spec.op || (ctx && ctx.date && ctx.date.fullMoon)));
    const st = R.st;
    let el = null, veil = null, B = null, obs = null, raf = 0, ghostC = null, lastC = null, scr = null;

    function paint() {
      raf = 0;
      if (!el) return;
      if (!el.isConnected) { if (obs) obs.disconnect(); obs = null; el = null; return; }
      const day = isDay(st.T), units = B ? B.S.units.filter(u => !u.dead) : [];
      if (scr) { scr.classList.toggle('eqx-night', !day); scr.classList.toggle('eqx-day', day); }
      el.classList.toggle('night', !day);
      let h = '';
      if (ghostC != null && st.cur) { // the arc this choice spends, and where the next turn lands
        const to = R.land(ghostC), a0 = (st.T % 12) / 12 * 360, a1 = a0 + (to - st.T) / 12 * 360, p0 = pos(st.T, 106), p1 = pos(to, 106);
        h += `<path class="arc" d="M${p0[0].toFixed(1)} ${p0[1].toFixed(1)} A106 106 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${p1[0].toFixed(1)} ${p1[1].toFixed(1)}"/>`;
      }
      h += `<g class="hand" style="transform:rotate(${(st.T * 30).toFixed(1)}deg)"><polygon points="-4.5,10 0,-80 4.5,10"/></g><circle class="pv" r="6"/>`;
      const seen = {};
      units.slice().sort((a, b) => (st.marks[a.id] || 0) - (st.marks[b.id] || 0)).forEach(u => {
        const m = st.marks[u.id]; if (m == null) return;
        const k = (m % 12).toFixed(2); seen[k] = (seen[k] || 0) + 1;
        const p = pos(m, 104 + 18 * (seen[k] - 1));
        h += `<g class="tok ${u.side === 'party' ? 'p' : 'e'}${u.id === st.cur ? ' now' : ''}" transform="translate(${p[0].toFixed(1)} ${p[1].toFixed(1)})"><circle r="11"/><text>${tag(u)}</text></g>`;
      });
      let fc = '';
      if (ghostC != null && st.cur) {
        const to = R.land(ghostC), g = pos(to, 104 + 18 * (seen[(to % 12).toFixed(2)] || 0)), cu = B && B.U(st.cur);
        h += `<g class="ghost" transform="translate(${g[0].toFixed(1)} ${g[1].toFixed(1)})"><circle r="11"/><text>${cu ? tag(cu) : ''}</text></g>`;
        const fl = isDay(to) !== day;
        fc = `Next turn at ${roman(to)}${fl ? ` · <b>passes XII: ${isDay(to) ? 'day' : 'night'}</b>` : ''}`;
      }
      el.querySelector('svg').innerHTML = h;
      const strong = day ? 'Sun ×1.2 · Shadows ×0.95' : 'Moon ×1.2 · Shadows ×1.1';
      el.querySelector('.ph').innerHTML = `${day ? 'Day' : 'Night'} · <b>${roman(st.T)}</b>`;
      el.querySelector('.sd').textContent = strong;
      el.querySelector('.fc').innerHTML = fc;
      el.setAttribute('aria-label', `Turn clock: ${day ? 'day' : 'night'}, the hand at ${roman(st.T)}. ${strong}.`);
    }
    const soon = () => { if (!raf && el) raf = requestAnimationFrame(paint); };

    /* The command menu: hour costs on the rows, the ghost marker for the highlighted one. */
    function costFor(v) {
      if (v == null) return null;
      if (COST[v] != null && v !== 'enemy') return COST[v];
      if (D.skills && D.skills[v]) return COST.skill;
      if (D.items && D.items[v]) return COST.item;
      return undefined; // a target or a bond: keep the cost picked before it
    }
    function watchMenu(cmd) {
      const mi = cmd.querySelectorAll('.bt-menu .bt-mi[data-v]');
      if (!mi.length || cmd.hidden) { if (ghostC != null) { ghostC = null; lastC = null; soon(); } return; }
      let sel = null;
      mi.forEach(b => {
        const c = costFor(b.dataset.v);
        if (c && !b.querySelector('.eqx-hr')) b.insertAdjacentHTML('beforeend', `<i class="eqx-hr" aria-hidden="true">${c}h</i>`);
        if (b.classList.contains('sel')) sel = b;
      });
      const c = sel ? costFor(sel.dataset.v) : undefined;
      const g = c === undefined ? lastC : c; // analyze / tactics are null: free, no ghost
      if (c !== undefined) lastC = c;
      if (g !== ghostC) { ghostC = g; soon(); }
    }

    const api = {
      next(units, S, order) { const r = R.next(units, S, order); ghostC = null; soon(); return r; },
      spend(u, a) { R.spend(u, a); },
      mult: src => R.mult(src),
      upcoming: (n, units) => R.upcoming(n, units),
      mount(scrEl, battle) {
        B = battle; scr = scrEl;
        if (!scr) return;
        veil = document.createElement('div'); veil.className = 'eqx-clock-veil'; veil.setAttribute('aria-hidden', 'true');
        const shade = scr.querySelector('.bt-shade'); if (shade) shade.after(veil); else scr.prepend(veil);
        el = document.createElement('div');
        el.className = 'eqx-clock';
        el.setAttribute('role', 'img');
        el.innerHTML = `<div class="dial" style="background-image:url('${FACE}')"><svg viewBox="-138 -138 276 276" aria-hidden="true"></svg></div><p class="ph"></p><p class="sd"></p><p class="fc"></p>`;
        scr.appendChild(el);
        scr.classList.add('eqx-clocked');
        const cmd = scr.querySelector('.bt-cmd');
        if (cmd && window.MutationObserver) {
          let mr = 0;
          obs = new MutationObserver(() => { if (!mr) mr = requestAnimationFrame(() => { mr = 0; if (!el) return; watchMenu(cmd); }); });
          obs.observe(cmd, { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'hidden'] });
        }
        live = api;
        paint();
      },
      // The hand passed XII: the stamp, then the screen turns.
      flip(e) {
        soon();
        if (!scr || !scr.isConnected) return Promise.resolve();
        const s = document.createElement('div');
        s.className = `eqx-clock-stamp${quiet() ? ' quiet' : ''}`;
        s.setAttribute('aria-hidden', 'true');
        s.innerHTML = `${e.day ? 'Day breaks' : 'Night falls'}<small>XII · the field turns</small>`;
        scr.appendChild(s);
        const ms = quiet() ? 700 : 1100;
        return new Promise(r => setTimeout(() => { r(); setTimeout(() => s.remove(), 600); }, ms));
      },
      get state() { return { T: st.T, day: isDay(st.T), hand: roman(st.T), marks: Object.assign({}, st.marks), pending: Object.assign({}, st.pending), cur: st.cur, flips: st.flips }; }
    };
    return api;
  }

  /* A dry run of the turn math with stand-in units (no engine, no DOM). plan(u) -> an action type for a party unit. */
  function sim({ units, turns = 20, night = false, plan = () => 'attack' }) {
    const R = dial(night), log = [];
    const S = { round: 0 };
    for (let i = 0; i < turns; i++) {
      const r = R.next(units, S, () => units.slice().sort((a, b) => b.ag - a.ag).map(u => u.id));
      if (r.round) S.round++;
      const u = units.find(x => x.id === r.id);
      const a = u.side === 'enemy' ? { type: 'enemy' } : { type: plan(u, R.st) };
      log.push({ at: +R.st.T.toFixed(2), hand: roman(R.st.T), day: r.day, flip: r.flip, round: S.round, who: u.id, act: a.type, mult: R.mult(u) });
      if (a.type !== 'lost') R.spend(u, a);
    }
    return log;
  }

  D.clock = { make, big, sim, COST, DAY, NIGHT };
  window.FemcClock = { rules: { COST, LOST, DAY, NIGHT, SIDE }, big, sim, get live() { return live ? live.state : null; } };

  /* Fuuka's tip, the glossary page and the navigators' lines on the first turn of the field (kat-voice; Chenle from the Third Hill). */
  if (D.tips) D.tips.dial = ['dial', 'This one’s on the clock. Attacks cost an hour, skills two, Theurgy four. Past XII, day turns to night.'];
  if (Array.isArray(D.glossary) && !D.glossary.some(g => g.id === 'dial')) D.glossary.push({ id: 'dial', name: 'The Clock',
    text: 'Full moons, guardians and story fights run on a 12-hour dial instead of rounds. Whoever’s marker the hand reaches next acts. Acting moves your marker on: Attack, Guard or an item 1 hour, a skill 2, a Bond 3, Theurgy 4; a turn lost to a Down or an ailment 2. Shadows take 2 hours a turn. One More is free: a turn costs only its biggest action. When the hand passes XII the field turns. By day Solar hits ×1.2, Haechan ×0.9 and the Shadows ×0.95; by night Haechan ×1.2, Solar ×0.9 and the Shadows ×1.1. Highlight a command to see where your next turn lands.' });
  if (D.nav) Object.assign(D.nav, {
    dialNight: ['It’s past twelve on the clock. Night side… they’re louder on my screen now. So is anything that belongs to the moon.', 'serious'],
    dialDay: ['Day side again. Haenim’s burning brighter. Use it before the hand comes back round.', 'neutral']
  });
  if (D.navigator2 && D.navigator2.lines) Object.assign(D.navigator2.lines, {
    dialNight: ['Hand’s past twelve. Night. They hit harder now, so don’t trade hits. Dalnim likes it, though.', 'serious'],
    dialDay: ['Day side. Haenim’s up. Spend it, it doesn’t last.', 'neutral']
  });
})();
