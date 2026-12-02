/* Persona 3: Equinox · a boss's phase change cut-scene (Dec 2 2026; Kat approved demo 151 `mockups/equinox-ideas/battle-phase.html`,
   look D "Now with your art": "the 151 cut scenes look great for now, also ready to go"). Loaded only on femc-battle.html's
   Equinox line (with phase.css and Kat's phase art manifest equinox/battle/art/revamp/phase/index.js, EQX_PHASE) and a no-op unless
   FEMC_GAME_CONFIG.id is 'equinox', so Solstice and practice never see it.
   - When: a monthly boss fight (a full-moon operation: spec.op and spec.boss) whose boss (the op's first group kind) wears art
     EQX_PHASE knows (its p1 slug) and whose next-phase sheet (<p1>-p2, battle/art/shadows/, tools/femc-shadow-poses.py) is in
     FEMC_SHADOW_ART. The first time that boss stands at half its HP or less after a batch of events (battle.js play(), so the
     fight waits while it plays), alive, with someone in the party standing: the cut-scene, once per fight. A boss killed outright
     from above half just dies. Only the art changes: its stats, moves and affinities stay the same (deeper phases aren't approved).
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

  const seen = new WeakMap(); // battle object → { done, u, key, p2 }
  let force = null, busy = false;

  function keyOfSlug(slug) { const PH = W.EQX_PHASE; if (!PH || !slug) return null; return Object.keys(PH.bosses).find(k => PH.bosses[k].p1 === slug) || null; }
  function plan(api) {
    const PH = W.EQX_PHASE, SA = W.FEMC_SHADOW_ART || {}, spec = api.spec, B = api.B;
    if (!PH || !spec || !spec.op || !spec.boss || spec.reaper) return null;
    const k0 = String((spec.group || [])[0] || '').split('@')[0];
    const u = B.foes().find(f => f.kind === k0); if (!u) return null;
    const d = api.foeDef(u) || {}, key = keyOfSlug(d.img);
    if (!key || !SA[PH.bosses[key].p2]) return null;
    return { u, key, p2: PH.bosses[key].p2 };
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
    if (st.done || !st.plan) return;
    const u = st.plan.u;
    if (u.dead || u.hp > u.maxHp * 0.5) return;
    if (!api.B.party().some(p => !p.dead)) return;
    if (api.B.foes().every(f => f.dead)) return;
    st.done = true;
    await play(api, st.plan);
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
        <img class="face" alt="" src="${hasFace ? `${PHB}faces/${P.key}.webp` : 'data:,'}">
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
      let landed = false;
      const land = () => {
        if (landed) return; landed = true;
        clearInterval(typer);
        $('.say2').classList.remove('on'); $('.ban').className = 'ban'; $('.face').className = 'face';
        hud(false); root.classList.remove('eqx-ph-cs');
        if (el) { el.classList.remove('eqx-ph-shud', 'eqx-ph-grow'); if (P.p2) el.classList.add('eqx-ph-p2'); }
        if (P.p2) { api.reskin(P.u, P.p2); api.release(P.u); }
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

  W.FemcPhase = { check, LINES };
  const dbg = k => { force = k === false ? null : (k || true); return force ? 'The cut-scene plays after the next action.' : 'cleared'; };
  W.__eqxPhase = dbg;
  try { if (W.parent !== W) W.parent.__eqxPhase = dbg; } catch (e) {}
})();
