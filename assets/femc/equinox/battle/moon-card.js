/* Persona 3: Equinox · Full-moon cards (idea 20, demo mockups/equinox-ideas/battle-fullmoon.html; Kat's yes Nov 28 / build
   Nov 30 2026). Loaded only inside Equinox's fights (femc-battle.html's Equinox document.write line, with
   equinox/art/fullmoon/index.js and moon-card.css) and a no-op unless FEMC_GAME_CONFIG.id is 'equinox', so Solstice and
   practice outside Equinox never see it.

   What plays: before every Equinox full-moon fight (any battle() spec with `boss` and an `op` whose id starts `eqx-`: the Well's
   D.ops from well.js and the story SCRIPTS full moons in battle.js) this card replaces battle.js's plain "Full moon" intro card:
     1 · the moon fills red (Kat's painted disc, EQX_FULLMOON.moon) with THE MOON IS FULL under it;
     2 · the moon goes up to the corner with the op's kicker (op.arcana: "Full Moon · April" … "The Last Night");
     3 · Kat's painted splash for that op (EQX_FULLMOON.ops[op.id]) rises out of the dark on the right;
     4 · the op's own name (op.name, the same name the game already shows) slams in: one hit, a shake, a red flash, the glass
         cracks around the first letter (the demo's A · Slam, Kat's pick); or, for an op in BLEED, B · Bleed: no hit, the
         letters soak through one by one like ink and then run (Kat: "bleed for the worst ones"; which ones is her call, so
         BLEED is empty until she names them);
     5 · a short hold, then it fades into the fight.
   About 5.4 s at 1x (battle speed applies). Every month has its splash since art batch 213 (Nov 30). An op missing from
   EQX_FULLMOON gets no stand-in picture: the moon stays big in the middle and the name slams in under it (the demo's art-less
   path, minus the stand-in bosses). A splash that fails to load drops the same way.
   Skip: click / tap anywhere, Enter, Space or Esc (window-capture keys while it's up, so the battle never sees them; pad.js
   sends keys). A retry of the same op in this page (a lost fight's Retry, a replay) plays the short version (moon already
   full, splash and name together, ~2.2 s).
   Settings: reduced motion (prefers-reduced-motion / FX.reduced()) = the finished card fades in, holds, fades out (nothing moves,
   no flash, no shake); Performance (.bt-perf) = no shake, no blur; Reduce flashes (.bt-calm) = no red flash. No audio (the plain
   card it replaces has none either).
   The navigator's line (Kat, Nov 30): see NAV_LINES. Kat said no to a mood line under the name and, for now, to a card for
   block guardians.

   Hook (battle.js intro(), default-off): `window.FemcMoonCard.on(spec)` true → `await FemcMoonCard.run({ BT, spec, speed,
   reduced, perf, calm, mark })` instead of the plain card. Unset: unchanged.
   Debug: window.__eqxMoonCard = false turns it off; window.__eqxMoonStyle = 'bleed' | 'slam' forces a style;
   FemcMoonCard.demo('eqx-1122'[, 'bleed']) plays a card over the page (no fight; the style stays forced until cleared);
   FemcMoonCard.state(). */
(function () {
  'use strict';
  const W = window;
  if (W.FemcMoonCard) return;
  let cfg = null;
  try { cfg = W.parent !== W ? W.parent.FEMC_GAME_CONFIG : W.FEMC_GAME_CONFIG; } catch (e) {}
  if (!cfg) cfg = W.FEMC_GAME_CONFIG;
  if (!cfg || cfg.id !== 'equinox') return;

  const ART = 'assets/femc/equinox/art/fullmoon/';
  const SPLASH_V = 2; // bump when a splash is re-cut under the same name (2: Horangi remade, Dec 29 2026)
  const FM = () => W.EQX_FULLMOON || { moon: null, ops: {} };
  // Ops whose name bleeds in instead of slamming (Kat: "bleed for the worst ones"; Nov 30 she left the pick to Claude: the
  // three deepest moons, December's Red Moon, February's Rotten Rope and the Last Night).
  const BLEED = new Set(['eqx-1221', 'eqx-0218', 'eqx-0305']);
  // The navigator's one line (Kat, Nov 30: "whoever is navigating that night. But also, sometimes the navigator lines are
  // annoying"): one short line, only on the full card (never on a retry's short card), no voice, no box to dismiss, gone with
  // the card. Chenle from the Third Hill down (op.well >= 5, the Well's fifth backdrop = the Third Hill block, where battle.js
  // nav2 hands him the map) once he has started (api.navi2); else Fuuka (api.navi: Mitsuru before Fuuka joins, who gets none).
  const NAV_LINES = {
    'eqx-knock': { fuuka: 'It’s right outside. It knocked, and now it’s waiting for someone to answer.' },
    'eqx-first-hill': { fuuka: 'It’s bigger than anything on my readings. Please stay close to each other.' },
    'eqx-second-hill': { fuuka: 'It pulls like a tide. If your feet start to slide, tell me right away.' },
    'eqx-third-hill': { fuuka: 'There’s so much static down there. I can still hear you. Keep talking.', chenle: 'Third Hill. It’s loud down here. Good. Loud means I hear it coming.' },
    'eqx-1023': { fuuka: 'It’s standing at the top of the hill like it’s been waiting for you.', chenle: 'It’s standing up there like it owns the hill. Let’s take it off it.' },
    'eqx-1122': { fuuka: 'Something is hanging in the branches. It isn’t moving. Please be careful.', chenle: 'Something’s hanging in the branches. It isn’t moving. That’s worse.' },
    'eqx-1221': { fuuka: 'Even the moon is red tonight. Please don’t look at it for too long.', chenle: 'The moon’s red down here too. Don’t look at it too long.' },
    'eqx-0120': { fuuka: 'It’s holding on to something. A lot of somethings. Don’t let it hold on to you.', chenle: 'It keeps things. I can hear them in there. Don’t let it keep you.' },
    'eqx-0218': { fuuka: 'The rope is fraying on my readings. Don’t trust anything you’re standing on.', chenle: 'The rope’s rotten. Don’t trust anything you’re standing on.' },
    'eqx-0305': { fuuka: 'This is the last night. I’m right here, all the way down.', chenle: 'This is it. I’m not going anywhere. Neither are you, okay?' }
  };
  function navSay(api, op) {
    const L = NAV_LINES[op.id]; if (!L) return null;
    const n2 = api.navi2, deep = (op.well || 0) >= 5 || ((api.spec && api.spec.gameFloor) || 0) >= ((n2 && n2.from) || 1e9);
    const who = n2 && deep && L[n2.id] ? n2 : api.navi && L[api.navi.id] ? api.navi : !api.navi && L.fuuka ? { id: 'fuuka', name: 'Fuuka' } : null;
    return who ? { id: who.id, name: who.name, t: L[who.id] } : null;
  }
  const played = new Set();
  let live = null, last = null;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function on(spec) {
    if (W.__eqxMoonCard === false || !spec || !spec.boss || spec.reaper || spec.epi) return false;
    const op = spec.op;
    return !!(op && typeof op.id === 'string' && op.id.indexOf('eqx-') === 0 && op.name);
  }

  function letters(name) {
    // Words stay whole (a long name wraps between words, never inside one).
    // --x / --d place and size each letter's drip (Bleed only), as the demo.
    let k = 0;
    return name.split(/\s+/).filter(Boolean).map(w => `<span class="w">${[...w].map(c => { const i = k++; return `<i style="--k:${i};--x:${25 + (i * 37) % 50}%;--d:${18 + (i * 53) % 60}%">${esc(c)}</i>`; }).join('')}</span>`).join(' ');
  }

  function run(api) {
    const spec = api.spec, op = spec.op, fm = FM();
    const host = (api.BT && api.BT.root) || document.body;
    const spd = Math.max(0.5, Math.min(3, +api.speed || 1));
    const mq = W.matchMedia && W.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const reduced = !!(api.reduced || mq), perf = !!api.perf || host.classList.contains('bt-perf'),
      calm = !!api.calm || host.classList.contains('bt-calm');
    const short = played.has(op.id);
    played.add(op.id);
    const splash = fm.ops && fm.ops[op.id] ? ART + fm.ops[op.id] + '?v=' + SPLASH_V : null;
    const name = String(op.name);
    const style = W.__eqxMoonStyle === 'bleed' || W.__eqxMoonStyle === 'slam' ? W.__eqxMoonStyle : BLEED.has(op.id) ? 'bleed' : 'slam';
    const nav = short ? null : navSay(api, op);
    const bleedMs = style === 'bleed' ? 1400 + name.replace(/\s/g, '').length * 90 + 900 : 0;

    const el = document.createElement('div');
    el.className = 'eqx-mc' + (splash ? '' : ' nosplash') + (reduced ? ' reduced' : '') + (perf ? ' perf' : '') + (calm ? ' calm' : '') +
      (short ? ' short' : '') + (name.length > 14 ? ' long' : '') + ' ' + style;
    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', `${op.arcana || 'Full moon'}: ${name}`);
    el.style.setProperty('--spd', spd);
    el.innerHTML = `<i class="mc-bg"></i>
      <div class="mc-moon${fm.moon ? ' art' : ''}"${fm.moon ? ` style="--moonart:url('${new URL(ART + fm.moon, document.baseURI).href}')"` : ''}></div>
      <div class="mc-title">The moon is full</div>
      <div class="mc-corner">${esc(op.arcana || 'Full Moon')}</div>
      ${splash ? `<div class="mc-splash"><img src="${splash}" alt="" draggable="false"></div>` : ''}
      <svg class="mc-crack" viewBox="0 0 100 56.25" preserveAspectRatio="none" aria-hidden="true"><path d="M31 40 l-4 -6 l-3 -2 l-5 -7 M31 40 l6 -3 l4 -8 l7 -5 M31 40 l-2 7 l-6 4 l-3 6 M31 40 l8 4 l5 9 M27 34 l-5 2 M37 37 l3 4"/></svg>
      <div class="mc-name"><h2>${letters(name.toUpperCase())}</h2></div>
      ${nav ? `<div class="mc-nav" data-nav="${esc(nav.id)}"><b>${esc(nav.name)}</b><span>${esc(nav.t)}</span></div>` : ''}
      <i class="mc-flash"></i><i class="mc-vig"></i><span class="mc-hint">Tap to skip</span>`;
    const img = el.querySelector('.mc-splash img');
    if (img) img.addEventListener('error', () => { const s = el.querySelector('.mc-splash'); if (s) s.remove(); el.classList.add('nosplash'); });
    host.appendChild(el);
    if (api.mark) { api.mark('moon-card'); api.mark('moon-card-' + op.id); }

    return new Promise(resolve => {
      const timers = [];
      let done = false;
      const at = (ms, fn) => timers.push(setTimeout(fn, ms / spd));
      const step = n => { el.classList.remove('s1', 's2', 's3', 's4', 's5'); el.classList.add('s' + n); live.step = n; };
      function finish(fast) {
        if (done) return; done = true;
        timers.forEach(clearTimeout);
        W.removeEventListener('keydown', onKey, true);
        el.classList.add('out');
        setTimeout(() => { el.remove(); live = null; resolve(); }, fast ? 180 : 420 / spd);
      }
      function onKey(e) {
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape' || e.key === 'Spacebar') { e.preventDefault(); e.stopPropagation(); if (api.mark) api.mark('moon-card-skip'); finish(true); }
      }
      el.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); if (api.mark) api.mark('moon-card-skip'); finish(true); });
      W.addEventListener('keydown', onKey, true);
      live = { op: op.id, step: 0, short, splash: !!splash, reduced, finish };
      last = { op: op.id, name, style, splash: !!splash, short, reduced, nav: nav && nav.id };
      void el.offsetWidth;
      if (reduced) {
        step(5);
        at(2400, () => finish());
      } else if (short) {
        step(2);
        at(120, () => step(3));
        at(700, () => { step(4); slam(); });
        at(2200 + bleedMs, () => finish());
      } else {
        at(150, () => step(1));
        at(1700, () => step(2));
        at(2400, () => step(3));
        at(3500, () => { step(4); slam(); });
        at(5000 + bleedMs, () => finish());
      }
      function slam() {
        if (perf || style !== 'slam') return;
        el.classList.add('hit');
      }
    });
  }

  /* Debug: a card over the page, no fight. */
  function demo(id, style) {
    if (style) W.__eqxMoonStyle = style;
    const D = W.FEMC_BATTLE_DATA;
    const op = (D && D.ops || []).find(o => o.id === id) || { id: id || 'eqx-1122', name: 'Full Moon', arcana: 'Full Moon' };
    const f = document.querySelector('.bt-field'), root = (f && f.parentElement) || document.body;
    return run({ BT: { root }, spec: { boss: true, op }, speed: 1, mark: null });
  }

  W.FemcMoonCard = { on, run, demo, state: () => ({ live: live && { op: live.op, step: live.step, short: live.short, splash: live.splash }, last, played: [...played] }) };
})();
