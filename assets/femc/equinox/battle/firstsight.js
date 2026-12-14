/* Persona 3: Equinox · First sighting (Dec 13 2026; Kat's pick of demo 30, mockups/equinox-ideas/well-firstsight.html: "SO GOOD",
   the sweep; "Go ahead and add First sighting", Dec 13). Loaded only on femc-battle.html's Equinox lines (with firstsight.css)
   and a no-op unless FEMC_GAME_CONFIG.id is 'equinox' (this page's or the parent's), so Solstice and practice never see it.

   What it is: the first time the party meets a kind of Shadow in the Well, it isn't simply standing in the room. In the few
   seconds before the fight (an overlay over the whole page, before the battle screen opens and before battle.js's intro card)
   somebody finds it in the dark, one of three ways:
     A · the sweep: Solar's phone light crosses the room and finds nothing; on the way back it's there, and the light stops on it.
     B · the flash: the room is black; Solar takes a photo. One frame lit, a red after-image; the second flash, it's closer.
     C · too close: the navigator says it's ahead; a beat later, it isn't; the light snaps on with it filling the screen.
   Then its name card bleeds in (kicker "New Shadow · Worn | Guardian | <arcana>", the name letter by letter, the Shadow's own
   Compendium note, D.enemies[kind].note: nothing new is written there) with one navigator line and a choice: Fight / Back away.
   Art: the Shadow's existing battle art (the same frame battle.js's turn order uses) over the floor's own backdrop (spec.bg).
   A kind with no picture in FEMC_SHADOW_ART never gets one (and stays unseen). No new art; no audio.

   Which way (deterministic): a guardian is always C; any other kind by a hash of its id: 3 in 5 kinds A (Kat's favourite),
   1 in 5 B, 1 in 5 C. The same kind always plays the same way.
   Navigator: whoever navigates this floor (battle.js navHere(): Fuuka, Chenle on the deep floors, Mitsuru when she navigates).
   One line per Worn and guardian for Fuuka and Chenle (LINES, mood only), a small pool for everyone else (GENERIC).

   Which fights: plain Well fights in a story night only: battle.js calls run() for any fight with a run, no `rules`, no `op`,
   not solo; this file then also needs the handoff (HO: practice has none), a Well floor (floor.blockId), not the Mother
   (spec.reaper), not a boss, no grudge meeting (grudge.js's unit flag eqxGrudge: that one has its own moment). Rush on (Rush
   allowed in this fight and running): nothing plays and nothing is marked seen. Full moons, story fights (rules), rare
   Shadows (rules.fleeAt) and the epilogue never get here. A group with several new kinds shows the first one; the others keep
   their first sighting for a later fight. Easy fights skipped by battle.js (easySkip) return before the hook.
   Guardians: their room already shows a panel with the name, the note and Fight it / Not yet, so a guardian's first sighting is
   C with the navigator's line and no card or choice (then the fight); later meetings (a retry): nothing.

   Back away: a real escape. run() resolves 'back', battle.js returns { result: 'escaped' } without opening the battle screen, and
   the room does what it does after any escape (battle.js room(): MAP.retreat to the room before, the room stays uncleared, the
   Grappling Hook rule, the navigator's escape line; the Mother's steps tick as usual). The cost (the mockup's rule): the Shadow saw
   you, so the next fight with that kind it moves first: its units get engine.js's `quick` flag (first in round 1), once, then
   the mark is gone. Never offered to guardians (no choice) or in the short glint of a later meeting.

   The setting (Settings → Battle → First sighting, Equinox only; ui.js row `eqxSight`, the game's one settings store, read here
   through the parent's FemcBridge.settings() / FemcGame.settings()):
     Full (default): a new kind's first meeting plays the whole reveal; a kind already seen plays a half-second glint (the light
       finds it, "Seen before" and its name for a beat, no choice; Enter skips).
     Short: a new kind's first meeting is the glint with the full name card and the choice; later meetings nothing.
     Off: nothing (kinds are not marked seen, so turning it back on finds them).
   Battle speed 2x / 3x shortens every beat (÷ up to 2).

   Memory: the battle save's `eqxSight` { v: 1, kinds: [seen kind ids], ahead: [kinds that saw the party back away] } (saved with
   it, like grudge.js's eqxGrudge; persisted through battle.js persist()). The first time it's made, kinds already in the save's
   analysis (save.known with anything learned) count as seen, so a save from before this file doesn't replay every Shadow.
   New Game+: the carried battle save keeps both lists (save.js carry() keeps unknown keys), so a second year only finds the
   Shadows the first never met.
   Keys while it's up (window capture, so neither battle.js nor the walk sees them; pad.js sends keys): Enter / Space / Esc / a
   click skip to the card; on the card ← → choose, Enter / Space pick, Esc moves to Back away (never picks it by itself).
   Settings: reduced motion (prefers-reduced-motion / FX.reduced(): the light jumps instead of sweeping, no shake or tilt, the
   card crossfades), Performance (no grain, glow or blend), Reduce flashes (B never flashes: no bone flash, the Shadow fades in and
   out, the after-image faint), Screen shake Off (no shake).

   Hook (battle.js battle(), after easySkip, before the battle log line and buildBattle; default-off):
   `await FemcFirstSight.run(api)` → 'back' | 'fight' | null. api: { B, spec, save, floor, HO, rush, speed, reduced, perf, calm,
   shake, navi, navFace, fimg, foeArt(kind) → src | null, sfx, mark, persist }.
   Debug: window.__eqxSight = false turns it off; = 'full' | 'short' | 'off' overrides the setting; __eqxSightWay = 'A' | 'B' | 'C'
   forces the reveal; FemcFirstSight.state(), .forget(kind | undefined = all), .demo(kind, way) plays one over the page (no fight). */
(function () {
  'use strict';
  const W = window;
  let cfg = W.FEMC_GAME_CONFIG;
  try { if (!cfg && W.parent !== W) cfg = W.parent.FEMC_GAME_CONFIG; } catch (e) {}
  const D = W.FEMC_BATTLE_DATA;
  if (!D || !cfg || cfg.id !== 'equinox' || W.FemcFirstSight) return;
  const E = D.enemies;
  const RMQ = W.matchMedia ? W.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };

  /* ── Lines (mood only; no story) ── */
  const NEAR = { fuuka: 'Something’s ahead of you. About ten metres.', chenle: 'Something ahead. Ten metres-ish. I think.', mitsuru: 'Contact ahead. Ten metres.' };
  const WRONG = { fuuka: '…No. It’s not ahead of you.', chenle: 'Wait. Wait, the number’s going down. It’s—', mitsuru: '…Correction. It isn’t ahead.' };
  const FLASH = { fuuka: 'I can’t read it. Can you see anything?', chenle: 'I’ve got nothing. Take a picture?', mitsuru: 'I can’t resolve it. Use your flash.' };
  const LINES = {
    wn_mask: { fuuka: 'It’s smiling at you. I don’t think that’s its face.', chenle: 'Okay so the smile is NOT friendly. Noted.' },
    wn_glove: { fuuka: 'It tapped the floor twice. Like it’s asking to come in.', chenle: 'Two knocks. Why is it always two knocks down here.' },
    wn_audience: { fuuka: 'It’s clapping. There’s nothing on the stage but you.', chenle: 'It’s clapping for you. Don’t bow. Seriously, don’t.' },
    wn_net: { fuuka: 'It’s dripping… and it’s still holding the shape of something.', chenle: 'There’s stuff caught in that. I’m not zooming in.' },
    wn_uniform: { fuuka: 'It’s standing like it’s waiting to be called on.', chenle: 'That’s our blazer. Why is that our blazer.' },
    wn_pilgrim: { fuuka: 'It’s been walking a long time. It doesn’t want to stop for you.', chenle: 'Its pockets are rattling. Don’t let it get close.' },
    wn_fruit: { fuuka: 'It’s humming. Please don’t hum it back.', chenle: 'It’s humming. It’s off-key. That’s somehow worse.' },
    wn_harvester: { fuuka: 'It isn’t in a hurry. That’s what scares me.', chenle: 'It’s just walking at you. Slowly. I hate that.' },
    wg_latch: { fuuka: 'It’s been holding that door shut from the inside. Please be careful.', chenle: 'Big door guy. Don’t let it lock you in with it.' },
    wg_front_row: { fuuka: 'It’s been waiting for you to take your seat.', chenle: 'Best seat in the house, and it’s watching you. Great.' },
    wg_slack_water: { fuuka: 'Nothing on my screen is moving around it. Not even you.', chenle: 'My numbers just stopped. All of them. Around it.' },
    wg_roll_call: { fuuka: 'It’s reading names. It hasn’t got to yours yet.', chenle: 'It’s reading names. Don’t answer to yours.' },
    wg_last_step: { fuuka: 'It’s so tall. I can’t find the top of it on my readings.', chenle: 'It’s huge. Okay. Huge is fine. We do huge.' },
    wg_old_root: { fuuka: 'It came down a long way to find you.', chenle: 'Something’s growing into my signal. It’s that.' },
    wg_scarecrow: { fuuka: 'This one is bigger than the rest. Please be careful.', chenle: 'I lost the signal around it. Like it’s eating it.' }
  };
  const GENERIC = {
    fuuka: ['I don’t know this one. Please be careful.', 'It isn’t on any of my readings from before.', 'It’s looking at you. I think it’s been looking for a while.', 'I don’t like how still it is.'],
    chenle: ['New one. No idea what it does. Love that for us.', 'Never seen this one. It’s seen you, though.', 'Okay, that’s new. Nobody blink.', 'It’s not moving. Why isn’t it moving.'],
    mitsuru: ['An unknown signature. Stay sharp.', 'I have no record of this one. Proceed carefully.', 'It’s been watching you. Don’t give it the first move.', 'Hold your positions. Let it show itself.']
  };
  const BACK_RES = 'It watches you go.';

  /* ── Helpers ── */
  const esc = s => String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', '\'': '&#39;' }[ch]));
  const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const isGuard = d => !!(d && (d.guardian || d.cls === 'guardian'));
  const wayOf = (kind, guard) => (W.__eqxSightWay && /^[ABC]$/.test(W.__eqxSightWay) ? W.__eqxSightWay : guard ? 'C' : ['A', 'A', 'A', 'B', 'C'][hash(kind) % 5]);
  const kicker = d => (/^Worn\b/.test(d.name || '') ? 'Worn' : isGuard(d) ? 'Guardian' : d.arcana || 'Shadow');
  function setting() {
    const o = W.__eqxSight;
    if (o === false) return 'off';
    if (o === 'full' || o === 'short' || o === 'off') return o;
    let s = null;
    try { const br = W.parent !== W ? W.parent.FemcBridge : null; s = br && br.settings ? br.settings() : null; } catch (e) {}
    if (!s) { try { const G = W.parent !== W ? W.parent.FemcGame : W.FemcGame; s = G && G.settings ? G.settings() : null; } catch (e) {} }
    const v = s && s.eqxSight;
    return v === 'short' || v === 'off' ? v : 'full';
  }
  let loose = null;
  function mem(save) {
    const m = save ? (save.eqxSight || (save.eqxSight = {})) : (loose || (loose = {}));
    if (!m.v) {
      const kn = (save && save.known) || {};
      Object.assign(m, { v: 1, kinds: Object.keys(kn).filter(k => kn[k] && Object.keys(kn[k]).some(el => kn[k][el])), ahead: [] });
    }
    if (!Array.isArray(m.kinds)) m.kinds = [];
    if (!Array.isArray(m.ahead)) m.ahead = [];
    return m;
  }
  function lineFor(kind, nav) {
    const id = nav && nav.id, own = LINES[kind] && LINES[kind][id];
    if (own) return own;
    const pool = GENERIC[id] || GENERIC.fuuka;
    return pool[hash(kind + ':' + id) % pool.length];
  }
  function preload(src, ms) {
    return new Promise(res => {
      if (!src) { res(false); return; }
      const im = new Image(); let done = false;
      const end = ok => { if (!done) { done = true; res(ok); } };
      im.onload = () => end(true); im.onerror = () => end(false);
      setTimeout(() => end(im.complete && im.naturalWidth > 0), ms);
      im.src = src;
    });
  }

  /* ── The overlay ── */
  let live = null, last = null;
  // o: { kind, def, src, bg, way: 'A'|'B'|'C', mode: 'full'|'short'|'glint', choice, guard, ahead, nav, api }
  function play(o) {
    const api = o.api || {};
    const reduced = !!(api.reduced || RMQ.matches), calm = !!api.calm, perf = !!api.perf, noshake = api.shake === false;
    const spd = Math.max(1, Math.min(2, +api.speed || 1));
    const el = document.createElement('div');
    el.className = `eqx-fs${reduced ? ' reduced' : ''}${perf ? ' perf' : ''}${calm ? ' calm' : ''}${noshake ? ' noshake' : ''}`;
    el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', o.mode === 'glint' ? o.def.name : 'Something is in this room');
    const nav = o.nav || { id: 'fuuka', name: 'Fuuka' };
    const name = String(o.def.name || '').split('').map((c, i) => `<i style="transition-delay:${reduced ? 0 : i * 45}ms">${c === ' ' ? '&nbsp;' : esc(c)}</i>`).join('');
    const kick = o.mode === 'glint' ? `Seen before · ${kicker(o.def)}${o.ahead ? ' · It saw you first' : ''}` : `New Shadow · ${kicker(o.def)}`;
    el.innerHTML = `<i class="fs-room"></i><img class="fs-sh" alt="" draggable="false"><img class="fs-ghost" alt="" draggable="false"><i class="fs-dark"></i><i class="fs-beam"></i>
      <div class="fs-nav" aria-live="polite"><span class="f"></span><span class="t"><b>${esc(nav.name)}</b><span></span></span></div>
      <div class="fs-card${o.mode === 'glint' ? ' glint' : ''}"><span class="k">${esc(kick)}</span><h3>${name}</h3>${o.def.note && o.mode !== 'glint' ? `<p>${esc(o.def.note)}</p>` : ''}
        ${o.choice ? '<div class="ch"><button type="button" data-c="fight">Fight</button><button type="button" data-c="back">Back away</button></div>' : ''}<div class="res" aria-live="polite"></div></div>
      <i class="fs-flash"></i><i class="fs-vig"></i>${perf || reduced ? '' : '<i class="fs-grain"></i>'}<span class="fs-skip">Enter · skip</span>`;
    el.querySelector('.fs-room').style.backgroundImage = o.bg ? `url("${String(o.bg).replace(/"/g, '%22')}")` : 'none';
    const sh = el.querySelector('.fs-sh'), gh = el.querySelector('.fs-ghost'), card = el.querySelector('.fs-card'), navEl = el.querySelector('.fs-nav');
    sh.src = gh.src = o.src; sh.alt = o.def.name || '';
    document.body.appendChild(el);

    return new Promise(resolve => {
      const T = []; let gen = 0, done = false, isNamed = false, sel = 0;
      const btns = [...el.querySelectorAll('.ch button')];
      // Reduced motion keeps the beats (nothing travels, so only the waits carry the scare); battle speed shortens them.
      const later = (ms, fn) => { const g = gen; T.push(setTimeout(() => { if (g === gen && !done) fn(); }, ms / spd)); };
      const L = (x, y, r) => { el.style.setProperty('--lx', x + '%'); el.style.setProperty('--ly', y + '%'); el.style.setProperty('--lr', r + 'cqw'); };
      const shake = () => { if (reduced || noshake || calm) return; el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); };
      function say(txt, face) {
        if (!txt) { navEl.classList.remove('on'); return; }
        let pic = '';
        try { pic = api.fimg ? api.fimg(nav.id, api.navFace ? api.navFace(face || 'serious', nav) : face || 'serious') : `<img src="assets/femc/portraits/${esc(nav.id)}-equinox/${esc(face || 'serious')}.webp" alt="">`; } catch (e) {}
        navEl.querySelector('.f').innerHTML = pic;
        navEl.querySelector('.t > span').textContent = txt;
        navEl.classList.remove('on'); void navEl.offsetWidth; navEl.classList.add('on');
      }
      function sweep(x0, x1, y, r, ms, fin) {
        if (reduced) { L(x1, y, r); if (fin) fin(); return; }
        const t0 = performance.now(), g = gen, dur = ms / spd;
        (function step(t) {
          if (g !== gen || done) return;
          const k = Math.min(1, (t - t0) / dur), e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
          L(x0 + (x1 - x0) * e, y + Math.sin(k * Math.PI * 3) * 1.5, r);
          if (k < 1) requestAnimationFrame(step); else if (fin) fin();
        })(t0);
      }
      function flash(scale) {
        if (scale) { sh.style.setProperty('--s', scale); gh.style.setProperty('--s', scale); }
        el.classList.add('there'); L(50, 55, calm ? 22 : 40);
        if (!calm && !reduced) { const f = el.querySelector('.fs-flash'); f.classList.remove('go'); void f.offsetWidth; f.classList.add('go'); }
        if (!reduced) { gh.classList.remove('go'); void gh.offsetWidth; gh.classList.add('go'); }
        try { api.sfx && api.sfx('move'); } catch (e) {}
        const g = gen;
        T.push(setTimeout(() => { if (g === gen && !done) { el.classList.remove('there'); L(50, 60, 0); } }, reduced ? 400 : calm ? 520 : 140));
      }
      function finish(v) {
        if (done) return; done = true; gen++;
        T.forEach(clearTimeout);
        W.removeEventListener('keydown', onKey, true);
        el.classList.add('out');
        setTimeout(() => el.remove(), 420);
        live = null;
        resolve(v);
      }
      function paintSel() { btns.forEach((b, i) => b.classList.toggle('sel', i === sel)); if (btns[sel]) btns[sel].focus({ preventScroll: true }); }
      let chosen = false;
      function choose(v) {
        if (!o.choice || !isNamed || done || chosen || !v) return;
        chosen = true;
        try { api.sfx && api.sfx('ok'); } catch (e) {}
        if (v === 'back') {
          // It watches you go: the light drops off it, a beat, then the room you came from.
          card.querySelector('.res').textContent = BACK_RES;
          btns.forEach(b => { b.disabled = true; });
          el.classList.remove('there', 'tilt'); L(50, 60, 4);
          gen++;
          setTimeout(() => finish('back'), 1000 / spd);
        } else finish('fight');
      }
      // The Shadow named: the navigator's line, then the card (and the choice, or the fight).
      function named(fast) {
        if (isNamed) return; isNamed = true;
        el.classList.add('named', 'there');
        if (o.def && /mask/i.test(o.kind) && o.mode !== 'glint') el.classList.add('tilt');
        if (o.mode === 'glint') {
          later(fast ? 0 : 120, () => card.classList.add('on'));
          later(fast ? 400 : 750, () => finish('fight'));
          return;
        }
        say(lineFor(o.kind, nav), o.way === 'C' ? 'surprised' : 'serious');
        if (o.guard) { later(fast ? 900 : 1700, () => finish('fight')); return; }
        later(fast ? 120 : 500, () => {
          card.classList.add('on');
          if (o.choice) { sel = 0; paintSel(); }
          else later(1600, () => finish('fight'));
        });
      }
      function skip() {
        if (isNamed) return;
        gen++; T.forEach(clearTimeout); T.length = 0;
        if (o.way === 'C' && o.mode === 'full') el.classList.add('close');
        if (o.way === 'B') { sh.style.setProperty('--s', 1.35); }
        L(50, o.way === 'C' ? 45 : 52, o.way === 'C' ? 26 : 15);
        try { api.mark && api.mark('first-sight-skip'); } catch (e) {}
        named(true);
      }
      function onKey(e) {
        const k = e.key;
        if (!['Enter', ' ', 'Spacebar', 'Escape', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'z', 'Z', 'x', 'X', 'Backspace'].includes(k)) {
          if (k && k.length === 1) { e.stopPropagation(); } // nothing typed reaches the walk while this is up
          return;
        }
        e.preventDefault(); e.stopPropagation();
        if (!isNamed) { skip(); return; }
        if (o.mode === 'glint' || o.guard || !o.choice) { if (k === 'Enter' || k === ' ' || k === 'Escape' || k === 'z' || k === 'Z') finish('fight'); return; }
        if (!card.classList.contains('on')) { card.classList.add('on'); sel = 0; paintSel(); return; }
        if (k === 'ArrowLeft' || k === 'ArrowUp') { sel = 0; paintSel(); try { api.sfx && api.sfx('move'); } catch (x) {} }
        else if (k === 'ArrowRight' || k === 'ArrowDown') { sel = 1; paintSel(); try { api.sfx && api.sfx('move'); } catch (x) {} }
        else if (k === 'Escape' || k === 'x' || k === 'X' || k === 'Backspace') { sel = 1; paintSel(); }
        else choose(btns[sel] && btns[sel].dataset.c);
      }
      W.addEventListener('keydown', onKey, true);
      el.addEventListener('click', e => {
        e.stopPropagation();
        const b = e.target.closest('[data-c]');
        if (b) { sel = btns.indexOf(b); choose(b.dataset.c); return; }
        if (!isNamed) skip();
        else if (o.mode === 'glint' || o.guard || !o.choice) finish('fight');
        else if (!card.classList.contains('on')) { card.classList.add('on'); sel = 0; paintSel(); }
      });
      live = { kind: o.kind, way: o.way, mode: o.mode, choice: o.choice, skip, finish, choose, named: () => isNamed };
      last = { kind: o.kind, way: o.way, mode: o.mode, choice: !!o.choice, guard: !!o.guard, nav: nav.id, reduced, calm, perf };
      try { api.mark && api.mark('first-sight-' + o.mode + (o.mode === 'full' ? '-' + o.way : '')); } catch (e) {}

      L(50, 62, 0);
      if (o.mode !== 'full') {  // the glint (later meetings) and Short's first meeting
        later(150, () => { el.classList.add('there'); L(50, 55, 14); });
        later(o.mode === 'glint' ? 350 : 700, () => named(false));
        return;
      }
      if (o.way === 'A') {
        say(NEAR[nav.id] || NEAR.fuuka, 'serious');
        later(600, () => sweep(8, 92, 60, 9, 1500, () => later(500, () => {
          el.classList.add('there');
          sweep(92, 50, 58, 9, 1300, () => { L(50, 55, 16); shake(); named(false); });
        })));
      } else if (o.way === 'B') {
        say(FLASH[nav.id] || FLASH.fuuka, 'serious'); L(50, 60, 0);
        later(1400, () => flash(0));
        later(3000, () => flash(1.35));
        later(4300, () => { el.classList.add('there'); L(50, 50, 12); named(false); });
      } else {
        say(NEAR[nav.id] || NEAR.fuuka, 'serious'); L(50, 60, 3);
        later(1800, () => { say(WRONG[nav.id] || WRONG.fuuka, 'surprised'); L(50, 60, 0); });
        later(3300, () => { el.classList.add('there', 'close'); shake(); L(50, 45, 26); named(false); });
      }
    });
  }

  /* ── The hook ── */
  async function run(api) {
    if (W.__eqxSight === false || !api || !api.B || !api.spec) return null;
    const { B, spec, save, floor } = api;
    if (!api.HO || !floor || !floor.blockId || spec.reaper || spec.boss || spec.op || spec.rules || spec.solo) return null;
    const foes = (B.foes ? B.foes() : []).filter(f => !f.dead && !f.hidden);
    if (!foes.length || foes.some(f => f.eqxGrudge || f.boss || f.reaper)) return null;
    const m = mem(save);
    // Backed away from last time: it moves first now (once).
    let ahead = false;
    foes.forEach(f => { if (m.ahead.includes(f.kind)) { f.quick = true; ahead = true; } });
    if (ahead) {
      m.ahead = m.ahead.filter(k => !foes.some(f => f.kind === k));
      try { api.mark && api.mark('first-sight-ahead'); api.persist && api.persist(); } catch (e) {}
    }
    if (api.rush) return null;
    const set = setting();
    if (set === 'off') return null;
    const kinds = [...new Set(foes.map(f => f.kind))].filter(k => E[k] && api.foeArt && api.foeArt(k));
    if (!kinds.length) return null;
    const guard = spec.nav === 'guardian' || kinds.some(k => isGuard(E[k]));
    const fresh = kinds.filter(k => !m.kinds.includes(k));
    let kind, mode;
    if (fresh.length) { kind = guard ? (fresh.find(k => isGuard(E[k])) || fresh[0]) : fresh[0]; mode = set === 'short' ? 'short' : 'full'; }
    else if (set === 'full' && !guard) { kind = kinds[0]; mode = 'glint'; }
    else return null;
    const def = E[kind], src = api.foeArt(kind);
    if (!(await preload(src, 1500))) return null;
    if (spec.bg) await preload(spec.bg, 800);
    if (fresh.length) {
      m.kinds.push(kind);
      try { api.persist && api.persist(); } catch (e) {}
    }
    const isG = guard && isGuard(def);
    const out = await play({ kind, def, src, bg: spec.bg, way: wayOf(kind, isG), mode, guard: isG && mode !== 'glint', choice: mode !== 'glint' && !isG,
      ahead: ahead && mode === 'glint', nav: api.navi, api });
    if (out === 'back' && !m.ahead.includes(kind)) { m.ahead.push(kind); try { api.persist && api.persist(); } catch (e) {} }
    return out;
  }

  W.FemcFirstSight = {
    run,
    state: () => ({ live: live && { kind: live.kind, way: live.way, mode: live.mode, named: live.named() }, last, setting: setting(),
      mem: (() => { try { const s = W.FemcBattle && W.FemcBattle.save; return s && s.eqxSight ? JSON.parse(JSON.stringify(s.eqxSight)) : loose; } catch (e) { return null; } })() }),
    forget(kind) { try { const s = W.FemcBattle && W.FemcBattle.save, m = mem(s); m.kinds = kind ? m.kinds.filter(k => k !== kind) : []; return m.kinds.length; } catch (e) { return -1; } },
    // A reveal over the page, no fight (debug): demo('wn_mask', 'B'[, 'glint' | 'short' | 'full']).
    demo(kind, way, mode) {
      const d = E[kind]; if (!d) return false;
      const a = (W.FEMC_SHADOW_ART || {})[d.img];
      const src = a ? `assets/femc/battle/art/shadows/${a.poses ? a.poses.frames[0] : d.img}.webp` : null;
      if (!src) return false;
      const fl = D.floors.find(f => f.blockId) || {};
      return play({ kind, def: d, src, bg: fl.bg, way: way || wayOf(kind, isGuard(d)), mode: mode || 'full', guard: isGuard(d), choice: !isGuard(d) && mode !== 'glint',
        nav: { id: 'fuuka', name: 'Fuuka' }, api: { reduced: RMQ.matches, calm: document.documentElement.classList.contains('bt-calm'), perf: document.documentElement.classList.contains('bt-perf') } });
    }
  };
})();
