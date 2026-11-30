/* Persona 3: Equinox · the fusion rite (Nov 29 2026; Kat's yes to demo 63 `mockups/equinox-ideas/battle-fusion.html`:
   "Also add in the fusion. Would love to animate this as much as we can!"). Look: equinox/battle/fusion-rite.css.
   Loaded only by femc-equinox-game.html, after game/echoes-ui.js; it does nothing unless FEMC_GAME_CONFIG.id is 'equinox', so
   Solstice's fusion screen is exactly as before. No shared file is edited.

   How it hooks in: it wraps FemcEchoes.fuse (echoes-ui.js fuse() calls X.fuse at click time). When Fuse is pressed on the
   Velvet Room's fusion screen, the first call commits nothing: it returns { ok: false, why: <the line already showing> }, so
   echoes-ui just repaints the same picks, and the rite plays over the screen. At the reveal it "arms" itself and clicks the
   screen's own Fuse button again; that second call goes through (the real X.fuse, or the accident below), so echoes-ui saves,
   plays its sound, draws the result card and pays milestones exactly as it always has, under the rite, which then fades.
   Anything odd (no Fuse button, an error) falls straight through to the plain fusion.

   Kat's rulings:
   1. Both styles at random each fusion: the thread (Elizabeth sews the two cards together with red thread; the new Echo keeps
      a seam) and the water (both cards sink into a basin of dark water; the new one is drawn back up, dripping).
   2. Accidents, rare (1 in 20, never the very first fusion): halfway through it goes wrong (the thread snaps / the water
      goes black) and a different Echo comes out, usually a few levels stronger than the planned one (one Solar can hold),
      sometimes any other. Keep commits it (the planned result is never made or registered); Let go commits nothing, so
      both Echoes are simply still there and the picks stay on the screen.
   3. Elizabeth speaks on the first fusion (the save's es.fused === 0), on every accident, and otherwise about one rite in
      six, from pools that avoid the last several lines (localStorage `kg-femc-eqx-rite`). Her face reacts either way.
   The mark: the new Echo's instance gets `rite: 'thread' | 'water' | 'odd'` in the battle save (es() keeps unknown keys), and
   any stock tile or equipped slot showing it gets a stitched seam / a damp lower edge / a faint flicker (fusion-rite.css).
   Skip: a tap, click, Enter, Space or Escape jumps to the end (at an accident, to the Keep / Let go choice; Escape there is
   Let go). Short version: after three rites a "Short version" toggle shows in the corner; the choice is remembered.
   Motion: html.eqx-still (equinox/ui.js: prefers-reduced-motion or Performance) plays a calm cross-fade; html.eqx-calm
   (Reduce flashes) drops the flashes and the glitch; settings().shake off drops the shakes. Transforms and opacity only,
   except the thread's stroke drawing on (SVG dash offset).
   Debug: window.__eqxFusion.force('thread' | 'water' | 'accident' | 'accident-thread' | 'accident-water') sets the next real
   fusion; __eqxFusion.demo('thread' | 'water' | 'accident' ...) plays the rite with two Echoes from the set and changes no
   save; __eqxFusion.short(true/false) sets the short version. */
(function () {
  'use strict';
  const W = window, CFG = W.FEMC_GAME_CONFIG || {};
  if (CFG.id !== 'equinox' || W.__eqxFusion) return;
  const X = W.FemcEchoes;
  if (!X || typeof X.fuse !== 'function' || !W.document) return;
  const G = () => W.FemcGame;
  const doc = W.document, root = doc.documentElement;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const NS = 'http://www.w3.org/2000/svg';
  const ACC_CHANCE = 1 / 20, SPEAK_CHANCE = 1 / 6, SHORT_AFTER = 3, MEM = 'kg-femc-eqx-rite';
  const st = () => { try { return (G() && G().settings && G().settings()) || {}; } catch (e) { return {}; } };
  const still = () => root.classList.contains('eqx-still') || (W.matchMedia && W.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const calm = () => root.classList.contains('eqx-calm') || !!st().calm;
  const shakeOk = () => st().shake !== false && !still();
  const mem = () => { try { return JSON.parse(localStorage.getItem(MEM)) || {}; } catch (e) { return {}; } };
  const memSet = o => { try { localStorage.setItem(MEM, JSON.stringify(Object.assign(mem(), o))); } catch (e) {} };
  const rnd = a => a[Math.floor(Math.random() * a.length)];

  /* ── Elizabeth's lines (her Equinox voice: polite, literal, a little odd, fond; nothing about the story) ── */
  const L = {
    first: [
      'Your first in here this year. Sit, please. No, closer. Watch my hands, not my face.',
      'Two cards, one question. I do it differently now. Most things are different now; I’m told that’s normal.',
      'Ah. You’ve brought me two. Hold still, and don’t mind the needle. It only looks sharp.'
    ],
    firstEnd: [
      'There. Your first. Keep it close; first ones remember whose hands they came out of.',
      'Done. I’ll write it down twice, once for the book and once for me.'
    ],
    thread: [
      'Hold them by the edges. Thread doesn’t care whose fingers it goes through.',
      'Two answers to one question. I’ll sew them shut and see which one does the talking.',
      'I used to fold them together. This year I sew. Folding never felt like it would hold.',
      'Every stitch is a small promise. I keep count. I’m up to a very large number.',
      'Theodore says I pull too tight. Theodore has never sewn anything in his life.',
      'I pricked my thumb on the last one. It didn’t bleed. I’ve decided that’s good news.',
      'Red thread. It was the only colour that would stay put.',
      'Listen. You can hear it pull. That’s how you know it’s taking.'
    ],
    threadEnd: [
      'There. It will hold. It always holds; that’s the trouble with red thread.',
      'Don’t pick at the seam. It’s meant to show.',
      'Look at it looking at you. That’s how you know it took.',
      'A neat little seam. I’m rather proud of that one.'
    ],
    water: [
      'Both of them, all the way under. Don’t lean over the edge. It shows more than your face.',
      'The water decides. I only hold the bowl.',
      'If it takes a moment too long, that’s normal. Mostly.',
      'I warmed the water once. It didn’t care for that at all.',
      'Listen. That isn’t bubbling. That’s it, deciding.',
      'It always comes back up. I’ve stopped asking what it does down there.',
      'Cold, isn’t it. It’s always cold. I’ve put my hand in. I don’t recommend it.',
      'Shh. It works better if nobody talks. I’m talking. I’ll stop.'
    ],
    waterEnd: [
      'Wring it out. Gently. It’s yours now, and it’s cold.',
      'Wet at the edges. It’ll dry. Most of it.',
      'There it is. A little wet behind the ears, as they say. I’ve always wanted to say that.',
      'Up it comes. It took its time. The good ones do.'
    ],
    any: [
      'I adore this part. I’m not supposed to have a favourite part. I do.',
      'You chose well. Or quickly. In here they’re nearly the same thing.',
      'Again? Good. I was hoping you’d say again.',
      'It’s a little warm. Echoes come out warm. I don’t know why. I like it.'
    ],
    oops: {
      thread: ['Oh.', 'It’s gone slack. It’s never gone slack.', 'Wait. Hold still. Don’t let go of anything.'],
      water: ['Oh.', 'It’s gone dark. It isn’t supposed to go dark.', 'Don’t look in. Look at me. Look at me.']
    },
    odd: [
      '…That isn’t what I asked for. It came anyway. Will you keep it?',
      'Something else answered. I don’t know who sent it. It’s yours, if you want it.',
      'Well. That’s a surprise for both of us. It seems very sure it belongs to you.',
      'Not the one we asked for. It came up anyway, and it’s looking at you. Keep it, or let it go?'
    ],
    keep: [
      'Wise. Or brave. I can never tell which with you.',
      'Then it’s yours. I’ll write it down before it changes its mind.',
      'Good. Things that arrive uninvited usually stay the longest.'
    ],
    letgo: {
      thread: ['Then I’ll pull the thread out. There. Both of them, exactly as they were.', 'Of course. Unpicked, both of them. Not a mark on either.'],
      water: ['Then I’ll fish them back out. A little cold, that’s all. Both of them, exactly as they were.', 'Of course. Back up they come, both of them. I’ll dry them on my sleeve.']
    }
  };
  // A line from a pool, avoiding the last few used in it (remembered across visits).
  function line(key, pool) {
    const m = mem(), seen = (m.seen || {})[key] || [];
    const fresh = pool.map((t, i) => i).filter(i => !seen.includes(i));
    const i = rnd(fresh.length ? fresh : pool.map((t, j) => j));
    const keep = Math.max(1, Math.min(pool.length - 1, 5));
    memSet({ seen: Object.assign({}, m.seen, { [key]: seen.concat(i).slice(-keep) }) });
    return pool[i];
  }

  /* ── Art ── */
  const face = f => { try { return G() && G().portrait ? G().portrait('elizabeth', f) : null; } catch (e) { return null; } };
  const FACES = ['neutral', 'happy', 'serious', 'surprised', 'wink', 'sad'];
  const artOf = id => { try { return X.art(id); } catch (e) { return null; } };
  function preload(urls) {
    return Promise.race([
      Promise.all(urls.filter(Boolean).map(u => new Promise(res => { const im = new Image(); im.onload = im.onerror = () => (im.decode ? im.decode().catch(() => {}).then(res) : res()); im.src = u; }))),
      new Promise(res => setTimeout(res, 700))
    ]);
  }
  /* Kat's pictures (EQUINOX-ART-TODO 52, art batch 209; cut by tools/equinox-fusion.py into equinox/art/fusion/). Every piece
     is optional: a picture that hasn't loaded by the time the rite starts leaves the drawn version in place.
       needle-1 the needle (threaded)   needle-2 slack curl (Let go)   needle-3 taut thread   needle-4 knot   needle-5 the seam
       snap-v1-0..5 / snap-v2-0..5 the thread snapping (Kat's two versions, Nov 29: "we can use both versions interchangeably",
         so each snap picks one at random)
       basin / basin-wrong (the water gone black)   ripples-0..5   drops-0..5 (0 drop, 1 drip, 3 crown splash, 4 wide splash,
         5 bubbles)   embers-0..5 (0 burst, 1 ring, 2 rising, 3 big embers, 4 ash, 5 shaft of light)   card-back */
  const ART_DIR = 'assets/femc/equinox/art/fusion/';
  const artUrl = n => `${(G() && G().base) || ''}${ART_DIR}${n}.webp`;
  const ART_OK = {};
  const has = n => ART_OK[n] === true;
  function artLoad(names) {
    const one = n => new Promise(res => {
      if (ART_OK[n] !== undefined && ART_OK[n] !== null) return res();
      const im = new Image(); im.onload = () => { ART_OK[n] = true; res(); }; im.onerror = () => { ART_OK[n] = false; res(); };
      ART_OK[n] = null; im.src = artUrl(n);
    });
    return Promise.race([Promise.all(names.map(one)), new Promise(res => setTimeout(res, 700))]);
  }
  const frames = (k, list) => list.map(i => `${k}-${i}`);
  function artFor(job) {
    const fx = frames('embers', [0, 1, 2, 3, 4, 5]);
    if (job.style === 'water') return fx.concat('basin', 'basin-wrong', frames('ripples', [1, 2, 5]), frames('drops', [0, 1, 3, 4, 5]));
    return fx.concat('card-back', frames('needle', [1, 2, 3, 4, 5]), job.acc ? frames('snap-v1', [1, 2, 3, 4, 5]).concat(frames('snap-v2', [1, 2, 3, 4, 5])) : []);
  }

  function cardHtml(id, lvl, kick, cls = '') {
    const x = X.byId(id); if (!x) return '';
    return `<div class="fr-card ${cls}" data-id="${esc(id)}"><div class="fr-face">${X.cardHtml(id, { cls: 'fr-pic' })}<i class="fr-sheen"></i></div><small>${esc(kick)}</small><b>${esc(x.name)}</b><em>Lv ${lvl}</em></div>`;
  }

  /* ── The accident roll: something else answers ── */
  function rollAccident(s, p, opts, force) {
    if (!force && (X.es(s).fused === 0 || Math.random() >= ACC_CHANCE)) return null;
    const solar = opts.solarLvl ?? s.lvl ?? 99, planned = X.byId(p.result.id);
    const pool = X.collectable().filter(x => x.id !== p.a.id && x.id !== p.b.id && x.id !== planned.id && x.lvl <= solar && !(X.isSecret && X.isSecret(x)));
    if (!pool.length) return null;
    const up = pool.filter(x => x.lvl > planned.lvl && x.lvl <= planned.lvl + 14);
    return (up.length && Math.random() < 0.7 ? rnd(up) : rnd(pool)).id;
  }
  function commitAccident(s, uA, uB, opts, accId) {
    const p = X.preview(s, uA, uB, opts);
    if (!p.ok) return orig.call(X, s, uA, uB, opts);
    const x = X.byId(accId), lvl = Math.max(x.lvl, Math.min(99, p.result.lvl));
    X.remove(s, uA); X.remove(s, uB);
    const r = X.add(s, accId, { via: 'fusion', lvl, exp: 0, inh: p.result.inh, day: opts.day ?? null });
    X.es(s).fused++;
    const inst = r.inst;
    const result = Object.assign({}, p.result, { id: accId, lvl: inst ? inst.lvl : lvl, isNew: r.isNew, skills: inst ? X.skillsOf(inst) : X.skillsOf({ id: accId, lvl, exp: 0, inh: [] }) });
    return { ok: true, inst, isNew: r.isNew, preview: Object.assign({}, p, { result }), accident: true };
  }

  /* ── The wrapper ── */
  const orig = X.fuse;
  let armed = null, forced = null, playing = false;
  X.fuse = function (s, uA, uB, opts = {}) {
    const k = `${uA}|${uB}`;
    if (armed && armed.k === k) {
      const a = armed; armed = null;
      const r = a.acc ? commitAccident(s, uA, uB, opts, a.acc) : orig.call(X, s, uA, uB, opts);
      if (r && r.ok && r.inst) r.inst.rite = a.acc ? 'odd' : a.style;
      return r;
    }
    armed = null;
    const btn = doc.querySelector('.g-ec-fuse .g-ec-prev [data-fuse]');
    if (playing || !btn || !doc.body) return orig.call(X, s, uA, uB, opts);
    let p;
    try { p = X.preview(s, uA, uB, opts); } catch (e) { return orig.call(X, s, uA, uB, opts); }
    if (!p || !p.ok || !p.result) return orig.call(X, s, uA, uB, opts);
    const f = forced; forced = null;
    const style = f && /water/.test(f) ? 'water' : f && /thread/.test(f) ? 'thread' : (Math.random() < 0.5 ? 'thread' : 'water');
    const acc = rollAccident(s, p, opts, f && /accident/.test(f));
    const ov = btn.closest('.g-overlay');
    const say = (ov && ov.querySelector('.g-ec-say') || {}).textContent || '';
    const job = {
      style, acc, first: X.es(s).fused === 0,
      a: { id: p.a.id, lvl: p.a.lvl }, b: { id: p.b.id, lvl: p.b.lvl }, res: { id: p.result.id, lvl: p.result.lvl },
      sayOnScreen: t => { const el = ov && ov.querySelector('.g-ec-say'); if (el && t) el.textContent = `“${t}”`; },
      markResult: () => { const pic = ov && ov.querySelector('.g-ec-prev .g-ec-born .ec-pic'); if (pic) pic.classList.add(acc ? 'eqx-rite-odd' : style === 'thread' ? 'eqx-rite-thread' : 'eqx-rite-water'); }
    };
    if (acc) job.acc = { id: acc, lvl: Math.max(X.byId(acc).lvl, Math.min(99, p.result.lvl)) };
    // At the reveal (or Keep): arm, and press the screen's own Fuse again so echoes-ui draws the result as always.
    job.commit = keep => {
      if (!keep) return true;
      armed = { k, acc, style };
      const again = ov && ov.isConnected && ov.querySelector('.g-ec-prev [data-fuse]');
      if (again && !again.disabled) { again.click(); if (!armed) return true; }
      armed = null;
      try { const r = acc ? commitAccident(s, uA, uB, opts, acc) : orig.call(X, s, uA, uB, opts); if (r && r.ok && r.inst) r.inst.rite = acc ? 'odd' : style; G() && G().saveQuiet && G().saveQuiet(); return r && r.ok; } catch (e) { return false; }
    };
    setTimeout(() => { try { play(job); } catch (e) { playing = false; job.commit(true); } }, 0);
    return { ok: false, why: say, preview: p, rite: true };
  };

  /* ── The rite ── */
  function play(job) {
    playing = true;
    const short = !!mem().short && !job.first && !job.acc;
    const calmNow = calm(), stillNow = still();
    const speak = job.first || !!job.acc || Math.random() < SPEAK_CHANCE;
    const T = [], A = [];
    let phase = 'run', done = false, revealed = false;
    const later = (ms, fn) => { T.push(setTimeout(() => { if (!done) fn(); }, ms)); };
    const an = (el, k, o) => { if (!el || !el.animate) return null; const a = el.animate(k, o); A.push(a); return a; };

    const el = doc.createElement('div');
    el.className = `eqx-fr ${job.style}${stillNow ? ' still' : ''}${calmNow ? ' calm' : ''}${short ? ' short' : ''}`;
    el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Echo Fusion');
    el.tabIndex = -1;
    const kickA = `${X.byId(job.a.id).arcana}`, kickB = `${X.byId(job.b.id).arcana}`;
    const out = job.acc || job.res;
    const zig = []; for (let i = 0; i < 10; i++) zig.push(`${i % 2 ? 54 : 6} ${8 + i * 13.6}`);
    el.innerHTML = `<i class="fr-bg"></i><i class="fr-dim"></i><i class="fr-vig"></i><i class="fr-grain"></i>
      <img class="fr-liz" alt="" src="${esc(face('neutral') || '')}">
      <div class="fr-say" aria-live="polite"><b>Elizabeth</b><span></span></div>
      <div class="fr-shake"><div class="fr-stage">
        <div class="fr-fx fr-fxb"></div>
        <div class="fr-basin" aria-hidden="true"><img class="fr-art fr-bimg" alt="" data-art="basin"><img class="fr-art fr-bimg w" alt="" data-art="basin-wrong"><i class="fr-rim"></i><i class="fr-surf"></i><i class="fr-ring r1"></i><i class="fr-ring r2"></i><i class="fr-ring r3"></i><i class="fr-glint"></i><i class="fr-black"></i></div>
        <div class="fr-well">${cardHtml(job.a.id, job.a.lvl, kickA, 'fr-a')}${cardHtml(job.b.id, job.b.lvl, kickB, 'fr-b')}
        <svg class="fr-thread" viewBox="0 0 60 140" preserveAspectRatio="none" aria-hidden="true">
          <path class="fr-th glow" pathLength="1" d="M${zig.join(' L')}"/><path class="fr-th" pathLength="1" d="M${zig.join(' L')}"/>
          <g class="fr-snapA"><path class="fr-th cut" d="M${zig.slice(0, 5).join(' L')}"/></g><g class="fr-snapB"><path class="fr-th cut" d="M${zig.slice(4).join(' L')}"/></g>
        </svg>
        <img class="fr-art fr-taut" alt="" data-art="needle-3">
        <div class="fr-needle" aria-hidden="true"><svg viewBox="0 0 12 60"><path d="M6 0 L7.4 46 Q6 60 6 60 Q6 60 4.6 46 Z" class="n"/><ellipse cx="6" cy="9" rx="1.1" ry="3.2" class="eye"/></svg><img class="fr-art" alt="" data-art="needle-1"></div>
        <div class="fr-resw">${cardHtml(out.id, out.lvl, job.acc ? 'Something else' : 'New Echo', 'fr-res')}<i class="fr-back"></i>
          <svg class="fr-seam" viewBox="0 0 20 140" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M10 4 L10 132"/><path class="x" pathLength="1" d="${Array.from({ length: 9 }, (_, i) => `M5 ${10 + i * 14} L15 ${16 + i * 14}`).join(' ')}"/></svg>
          <img class="fr-art fr-seamimg" alt="" data-art="needle-5">
          <i class="fr-wet"></i></div></div>
        <i class="fr-lip" aria-hidden="true"></i>
        <i class="fr-burst"></i><div class="fr-fx"></div>
      </div></div><i class="fr-flash"></i>
      <div class="fr-glitch" aria-hidden="true"><i></i><i></i><i></i></div>
      <div class="fr-choice" hidden><p></p><div><button type="button" data-keep>Keep it</button><button type="button" data-go>Let go</button></div></div>
      <div class="fr-foot"><button type="button" class="fr-short" hidden aria-pressed="${short}">Short version · ${short ? 'on' : 'off'}</button><span class="fr-hint">Tap to skip</span></div>`;
    const $ = q => el.querySelector(q);
    const ca = $('.fr-a'), cb = $('.fr-b'), res = $('.fr-res'), resw = $('.fr-resw'), stage = $('.fr-stage'), shaker = $('.fr-shake');
    const liz = $('.fr-liz'), sayEl = $('.fr-say'), fx = $('.fr-fx:not(.fr-fxb)'), fxb = $('.fr-fxb');
    // Kat's art: each picture that loaded marks the overlay `a-<name>` (fusion-rite.css swaps the drawn piece for it).
    const ART = artFor(job), snapV = Math.random() < .5 ? 'snap-v1' : 'snap-v2';
    el.querySelectorAll('img[data-art]').forEach(im => { if (ART.includes(im.dataset.art)) im.src = artUrl(im.dataset.art); });
    ['card-back', 'ripples-1', 'ripples-2', 'ripples-5', 'drops-0', 'drops-5', 'embers-0', 'embers-4'].forEach(n => { if (ART.includes(n)) el.style.setProperty(`--fa-${n}`, `url("${artUrl(n)}")`); });
    const artify = () => ART.forEach(n => el.classList.toggle(`a-${n}`, has(n)));
    const setFace = f => { const u = face(f); if (u && liz.getAttribute('src') !== u) { liz.classList.remove('react'); void liz.offsetWidth; liz.src = u; liz.classList.add('react'); } };
    const say = t => { if (!t) return; sayEl.querySelector('span').textContent = t; sayEl.classList.remove('on'); void sayEl.offsetWidth; sayEl.classList.add('on'); };
    const n = (mem().n || 0) + 1;
    if (n > SHORT_AFTER || mem().short) { const sb = $('.fr-short'); sb.hidden = false; }
    doc.body.appendChild(el);
    el.focus({ preventScroll: true });

    // Sizes (px), read once: the stage's card width and the join between the cards.
    const box = stage.getBoundingClientRect(), cw = ca.getBoundingClientRect().width || 160;
    const gap = Math.min(box.width * 0.34, cw * 1.25);
    const ease = 'cubic-bezier(.6,0,.2,1)', spring = 'cubic-bezier(.2,1.4,.4,1)';

    const shake = (amp = 1, ms = 360) => { if (!shakeOk()) return; const a = 6 * amp; an(shaker, [{ transform: 'none' }, { transform: `translate(${a}px,${-a / 2}px)` }, { transform: `translate(${-a}px,${a / 3}px)` }, { transform: `translate(${a / 2}px,${a / 2}px)` }, { transform: 'none' }], { duration: ms, easing: 'linear' }); };
    const flash = (o = .8, ms = 420) => { if (calmNow) o = Math.min(o, .18); else o = Math.min(o, .6); an($('.fr-flash'), [{ opacity: o }, { opacity: 0 }], { duration: ms, easing: 'ease-out', fill: 'forwards' }); };
    const burst = (dark) => { const b = $('.fr-burst'); b.classList.toggle('dark', !!dark); an(b, [{ transform: 'scale(.1)', opacity: 1 }, { transform: 'scale(9)', opacity: 0 }], { duration: 900, easing: 'cubic-bezier(.1,.7,.3,1)', fill: 'forwards' }); };
    function sparks(nn, cls, x0, y0, spread, rise, dur) {
      if (stillNow) return;
      for (let i = 0; i < nn; i++) {
        const p = doc.createElement('i'); p.className = `fr-p ${cls}`; fx.appendChild(p);
        const x = x0 + (Math.random() - .5) * spread, y = y0 + (Math.random() - .5) * spread * .4, dx = (Math.random() - .5) * spread * .8, dy = rise * (.5 + Math.random());
        const a = an(p, [{ transform: `translate(${x}px,${y}px) scale(${.6 + Math.random() * .8})`, opacity: 0 }, { opacity: 1, offset: .15 }, { transform: `translate(${x + dx}px,${y + dy}px) scale(.2)`, opacity: 0 }], { duration: dur * (.7 + Math.random() * .6), delay: Math.random() * 220, easing: 'cubic-bezier(.2,.6,.4,1)', fill: 'forwards' });
        if (a) a.onfinish = () => p.remove(); else p.remove();
      }
    }
    // One of Kat's pictures as a one-shot sprite, centred on (x, y) in the stage's pixels, w px wide (nothing without the art).
    function spr(name, x, y, w, kf, o = {}, back = false) {
      if (stillNow || !has(name)) return null;
      const im = doc.createElement('img'); im.className = 'fr-spr'; im.alt = ''; im.src = artUrl(name);
      im.style.cssText = `left:${x}px;top:${y}px;width:${w}px`;
      (back ? fxb : fx).appendChild(im);
      const a = an(im, kf, Object.assign({ fill: 'forwards', easing: 'ease-out' }, o));
      if (a) a.onfinish = () => im.remove(); else im.remove();
      return im;
    }
    // The snap (thread accidents): Kat's frames 1-5 of one of her two versions, picked at random, across the join.
    function snapArt(x, y) {
      const v = [snapV, snapV === 'snap-v1' ? 'snap-v2' : 'snap-v1'].find(s => has(`${s}-1`) && has(`${s}-5`));
      if (!v) return false;
      const r = 'rotate(90deg)';
      const im = spr(`${v}-1`, x, y, cw * 1.3, [{ transform: r, opacity: 1 }, { transform: r, opacity: 1, offset: .8 }, { transform: `${r} translateY(6px)`, opacity: 0 }], { duration: 1800, easing: 'linear' });
      if (!im) return false;
      [[2, 130], [3, 300], [4, 620], [5, 1000]].forEach(([k, ms]) => later(ms, () => { if (has(`${v}-${k}`)) im.src = artUrl(`${v}-${k}`); }));
      return true;
    }
    const bob = (c, dir) => an(c, [{ transform: `translate(${dir * gap}px,-6px) rotate(${dir * 3}deg)` }, { transform: `translate(${dir * gap}px,6px) rotate(${dir * 2}deg)` }], { duration: 1500, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' });

    // Elizabeth's opening line (or none: she watches).
    if (speak) later(stillNow ? 0 : 250, () => say(job.first ? line('first', L.first) : job.acc ? line(job.style, L[job.style]) : line(Math.random() < .25 ? 'any' : job.style, Math.random() < .25 ? L.any : L[job.style])));
    setFace(job.first ? 'happy' : 'neutral');

    // 1. The cards drift in (both styles).
    const enter = (c, dir) => an(c, [{ transform: `translate(${dir * box.width * .7}px,${-30}px) rotate(${dir * 18}deg)`, opacity: 0 }, { opacity: 1, offset: .4 }, { transform: `translate(${dir * gap}px,0) rotate(${dir * 3}deg)`, opacity: 1 }], { duration: short ? 380 : 900, easing: spring, fill: 'forwards' });

    function reveal(dark) {
      if (revealed) return; revealed = true;
      A.forEach(a => { if (a.effect && a.effect.target && (a.effect.target === ca || a.effect.target === cb)) a.cancel(); });
      ca.style.opacity = cb.style.opacity = '0';
      burst(dark); flash(dark ? .5 : .85, 520); shake(dark ? 1.4 : .9, 420);
      resw.classList.add('on');
      if (job.acc) resw.classList.add('odd');
      if (stillNow) { resw.style.opacity = '1'; }
      else if (job.style === 'water') {
        an(resw, [{ transform: `translateY(${cw * 1.6}px) scaleY(.8)`, opacity: 0 }, { opacity: 1, offset: .25 }, { transform: 'translateY(-14px) scaleY(1.04)', offset: .75 }, { transform: 'none', opacity: 1 }], { duration: short ? 520 : 1300, easing: 'cubic-bezier(.2,.9,.3,1)', fill: 'forwards' });
        // Dripping: drops fall off the bottom edge for a while, the wet sheen drains away.
        const r0 = resw.getBoundingClientRect(), b0 = stage.getBoundingClientRect();
        const drip = (k) => sparks(1, 'drop', r0.left - b0.left + r0.width * (.15 + Math.random() * .7), r0.bottom - b0.top - 6, 4, cw * .9, 700);
        if (!job.acc) for (let i = 0; i < (short ? 4 : 14); i++) later((short ? 300 : 700) + i * 140, drip);
        sparks(short ? 6 : 16, 'splash', b0.width / 2, r0.bottom - b0.top, cw * 1.4, -cw * .35, 700);
        an($('.fr-wet'), [{ opacity: 1 }, { opacity: .25 }], { duration: 3200, delay: 600, easing: 'ease-out', fill: 'forwards' });
        // Kat's art: the wide splash at the waterline, a shaft of red light up from below, a drip off the new card's edge.
        const wl = b0.height / 2 + cw * .86;
        spr('drops-4', b0.width / 2, wl - cw * .12, cw * 1.7, [{ transform: 'scale(.5,.2)', opacity: 1 }, { transform: 'scale(1,1)', opacity: 1, offset: .4 }, { transform: 'scale(1.05,1.1)', opacity: 0 }], { duration: short ? 600 : 1000 });
        if (!dark) spr('embers-5', b0.width / 2, b0.height / 2, cw * .22, [{ transform: 'scaleY(.2)', opacity: 0 }, { transform: 'scaleY(1)', opacity: .9, offset: .3 }, { transform: 'scaleY(1.1)', opacity: 0 }], { duration: short ? 900 : 1800 }, true);
        if (!job.acc) later(short ? 300 : 650, () => {
          const d = spr('drops-1', r0.left - b0.left + r0.width * .62, r0.bottom - b0.top + cw * .17, cw * .3, [{ transform: 'scaleY(0)', opacity: 1 }, { transform: 'scaleY(1)', opacity: 1, offset: .6 }, { transform: 'scaleY(1.05) translateY(8px)', opacity: 0 }], { duration: 1400, easing: 'ease-in' });
          if (d) d.style.transformOrigin = '50% 0';
        });
      } else {
        // With Kat's card back the new card turns over from its back; without it, in from edge-on as before.
        const flip = job.style === 'thread' && has('card-back'), from = flip ? 'rotateY(180deg) scale(.6)' : 'rotateY(90deg) scale(.6)';
        if (flip) resw.classList.add('flip');
        an(resw, [{ transform: from, opacity: 0 }, { opacity: 1, offset: .2 }, { transform: 'rotateY(-12deg) scale(1.06)', offset: .7 }, { transform: 'none', opacity: 1 }], { duration: short ? 480 : 950, easing: spring, fill: 'forwards' });
        if (job.style === 'thread' && !job.acc) later(short ? 200 : 450, () => {
          resw.classList.add('sewn');
          $('.fr-seam').querySelectorAll('path').forEach((pp, i) => an(pp, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: short ? 400 : 900, delay: i * 250, easing: 'ease-out', fill: 'forwards' }));
          if (has('needle-5')) an($('.fr-seamimg'), [{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)' }], { duration: short ? 500 : 1100, easing: 'ease-out', fill: 'forwards' });
        });
      }
      if (job.acc && !stillNow && !calmNow) an(res, [{ transform: 'none', opacity: 1 }, { transform: 'translateX(4px) skewX(-6deg)', opacity: .6 }, { transform: 'none', opacity: 1 }], { duration: 160, iterations: 6, delay: 300, easing: 'steps(2)' });
      const b0 = stage.getBoundingClientRect();
      sparks(short ? 8 : 22, job.acc ? 'ash' : 'ember', b0.width / 2, b0.height * .45, cw * 1.6, -cw * 1.1, 1400);
      // Kat's embers: a ring opening and embers rising, or ash falling when it went wrong.
      const cx = b0.width / 2, cy = b0.height * .46;
      if (job.acc) spr('embers-4', cx, cy, cw * 1.3, [{ transform: 'scale(.6) rotate(0deg)', opacity: 0 }, { transform: 'scale(1) rotate(8deg)', opacity: .9, offset: .25 }, { transform: `translateY(${cw * .45}px) scale(1.15) rotate(18deg)`, opacity: 0 }], { duration: 2200 });
      else {
        if (!calmNow) spr('embers-1', cx, cy, cw * .8, [{ transform: 'scale(.4)', opacity: .95 }, { transform: 'scale(2.8)', opacity: 0 }], { duration: short ? 600 : 950 });
        spr('embers-2', cx, cy, cw * 1.5, [{ transform: 'translateY(0) scale(.8)', opacity: 0 }, { opacity: 1, offset: .25 }, { transform: `translateY(${-cw * 1.1}px) scale(1.1)`, opacity: 0 }], { duration: short ? 1000 : 2000, delay: 120 });
        if (!short) spr('embers-3', cx + cw * .2, cy + cw * .2, cw * .9, [{ transform: 'translateY(0) scaleY(-1)', opacity: 0 }, { opacity: .9, offset: .2 }, { transform: `translateY(${-cw * 1.3}px) scaleY(-1)`, opacity: 0 }], { duration: 1700, delay: 250 });
      }
    }
    function ending() {
      if (job.acc) return toChoice();
      phase = 'end';
      const ok = job.commit(true);
      setFace(job.first ? 'happy' : rnd(['happy', 'happy', 'wink', 'neutral']));
      const endLine = job.first ? line('firstEnd', L.firstEnd) : speak ? line(job.style + 'End', L[job.style + 'End']) : '';
      if (endLine) { say(endLine); job.sayOnScreen(endLine); }
      if (ok) job.markResult();
      $('.fr-hint').textContent = 'Tap to continue';
      later(endLine ? 2600 : (short ? 700 : 1500), close);
    }
    function toChoice() {
      if (phase === 'choice') return;
      phase = 'choice';
      reveal(true);
      setFace('surprised');
      const t = line('odd', L.odd); say(t);
      const ch = $('.fr-choice');
      ch.querySelector('p').innerHTML = `<b>${esc(X.byId(job.acc.id).name)}</b> came up instead of <b>${esc(X.byId(job.res.id).name)}</b>.`;
      ch.hidden = false; $('.fr-hint').textContent = '';
      setTimeout(() => ch.querySelector('[data-keep]').focus({ preventScroll: true }), 30);
    }
    function choose(keep) {
      if (phase !== 'choice') return;
      phase = 'end'; $('.fr-choice').hidden = true;
      const t = keep ? line('keep', L.keep) : line('letgo-' + job.style, L.letgo[job.style]);
      say(t);
      if (keep) { setFace('wink'); job.commit(true); job.markResult(); }
      else {
        setFace('serious');
        // The cards come back: the result sinks or unravels, both Echoes return.
        if (!stillNow) {
          an(resw, [{ transform: 'none', opacity: 1 }, { transform: job.style === 'water' ? `translateY(${cw}px) scaleY(.6)` : 'scaleX(0)', opacity: 0 }], { duration: 600, easing: ease, fill: 'forwards' });
          if (job.style === 'thread') { const b = stage.getBoundingClientRect(); spr('needle-2', b.width / 2, b.height * .45, cw * .45, [{ transform: 'translateY(0) rotate(0deg)', opacity: 1 }, { transform: `translateY(${cw * .9}px) rotate(-25deg)`, opacity: 0 }], { duration: 1200, delay: 150, easing: 'ease-in' }); }
          [[ca, -1], [cb, 1]].forEach(([c, d]) => { c.style.opacity = ''; an(c, [{ transform: 'translate(0,0) scale(.6)', opacity: 0 }, { transform: `translate(${d * gap}px,0) rotate(${d * 3}deg)`, opacity: 1 }], { duration: 700, delay: 300, easing: spring, fill: 'forwards' }); });
        } else { resw.style.opacity = '0'; ca.style.opacity = cb.style.opacity = '1'; }
        job.commit(false);
      }
      job.sayOnScreen(t);
      $('.fr-hint').textContent = 'Tap to continue';
      later(2600, close);
    }
    function close() {
      if (done) return; done = true;
      T.forEach(clearTimeout);
      W.removeEventListener('keydown', onKey, true);
      memSet({ n });
      el.classList.add('out');
      const fin = () => { A.forEach(a => { try { a.cancel(); } catch (e) {} }); el.remove(); playing = false; };
      if (stillNow || !el.animate) setTimeout(fin, 160); else { const a = el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 380, easing: 'ease-in', fill: 'forwards' }); a.onfinish = fin; setTimeout(fin, 600); }
    }
    // Skip: to the end (an accident goes to its choice; at the choice only the buttons and Escape count).
    function skip() {
      if (phase === 'choice') return;
      if (phase === 'end') return close();
      T.forEach(clearTimeout); T.length = 0;
      A.forEach(a => { try { a.cancel(); } catch (e) {} }); A.length = 0;
      el.classList.add('skipped');
      ca.style.opacity = cb.style.opacity = '0';
      revealed = false;
      if (job.acc) { el.classList.add('wrong'); return toChoice(); }
      const was = stillNow; resw.classList.add('on'); resw.style.opacity = '1';
      if (job.style === 'thread') { resw.classList.add('sewn', 'drawn'); } else { $('.fr-wet').style.opacity = '.35'; }
      revealed = true; void was;
      ending();
    }
    function onKey(e) {
      if (!el.isConnected) return;
      if (['Enter', ' ', 'Escape', 'Spacebar'].includes(e.key)) {
        e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation?.();
        if (phase === 'choice') { if (e.key === 'Escape') choose(false); else if (doc.activeElement && doc.activeElement.closest && doc.activeElement.closest('.fr-choice')) doc.activeElement.click(); return; }
        skip();
      } else if (phase !== 'choice') { e.stopPropagation(); }
    }
    W.addEventListener('keydown', onKey, true);
    el.addEventListener('click', e => {
      e.stopPropagation();
      const sb = e.target.closest('.fr-short');
      if (sb) { const on = !mem().short; memSet({ short: on }); sb.setAttribute('aria-pressed', on); sb.textContent = `Short version · ${on ? 'on' : 'off'}`; return; }
      if (e.target.closest('[data-keep]')) return choose(true);
      if (e.target.closest('[data-go]')) return choose(false);
      skip();
    });

    Promise.all([preload([artOf(job.a.id), artOf(job.b.id), artOf(out.id)].concat(FACES.map(face))), artLoad(ART)]).then(() => { if (!done) { artify(); run(); } });

    function run() {
      el.classList.add('go');
      if (phase !== 'run' || el.classList.contains('skipped')) return;
      if (stillNow) {
        // Calm version: the two cards, a pause, the new one fades in.
        ca.style.transform = `translate(${-gap}px,0)`; cb.style.transform = `translate(${gap}px,0)`;
        ca.style.opacity = cb.style.opacity = '1';
        later(900, () => { ca.style.opacity = cb.style.opacity = '0'; if (job.acc) { setFace('surprised'); say(line('oops-' + job.style, L.oops[job.style])); later(700, toChoice); } else { reveal(false); if (job.style === 'thread') resw.classList.add('sewn', 'drawn'); later(300, ending); } });
        return;
      }
      enter(ca, -1); enter(cb, 1);
      // Underneath the moves: visible (later moves carry transform only; the entrance above fades them in).
      ca.style.opacity = cb.style.opacity = '1';
      const t0 = short ? 380 : 900;
      if (short) {
        later(t0, () => {
          [[ca, -1], [cb, 1]].forEach(([c, d]) => an(c, [{ transform: `translate(${d * gap}px,0) rotate(${d * 3}deg)`, opacity: 1 }, { transform: `translate(0,0) scaleX(.2)`, opacity: 0 }], { duration: 420, easing: ease, fill: 'forwards' }));
          if (job.style === 'water') { el.classList.add('sink'); }
        });
        later(t0 + 400, () => { reveal(false); later(500, ending); });
        return;
      }
      later(t0, () => { bob(ca, -1); bob(cb, 1); });
      if (job.style === 'thread') runThread(t0); else runWater(t0);
    }

    /* A · the thread: the cards come together, the needle sews down the join, the thread pulls taut, they fold into one. */
    function runThread(t0) {
      const join = cw * .18;
      let pts = null;
      later(t0 + 500, () => {
        A.forEach(a => { if (a.effect && (a.effect.target === ca || a.effect.target === cb)) a.cancel(); });
        [[ca, -1], [cb, 1]].forEach(([c, d]) => an(c, [{ transform: `translate(${d * gap}px,0) rotate(${d * 3}deg)` }, { transform: `translate(${d * (cw / 2 - join)}px,0) rotate(${d * .6}deg)` }], { duration: 700, easing: spring, fill: 'forwards' }));
        setFace('serious');
      });
      const tS = t0 + 1250, sewMs = 2000;
      later(tS, () => {
        el.classList.add('sewing');
        const ths = $('.fr-thread').querySelectorAll('.fr-th:not(.cut)');
        const stop = job.acc ? .46 : 1;
        ths.forEach(pp => an(pp, [{ strokeDashoffset: 1 }, { strokeDashoffset: 1 - stop }], { duration: sewMs * stop, easing: 'linear', fill: 'forwards' }));
        // The needle runs the zigzag (the same points as the thread, in the thread box's pixels).
        const tb = $('.fr-thread').getBoundingClientRect(), sb = stage.getBoundingClientRect(), nd = $('.fr-needle');
        pts = zig.map(z => z.split(' ').map(Number)).map(([x, y]) => [tb.left - sb.left + x / 60 * tb.width, tb.top - sb.top + y / 140 * tb.height]);
        const nUse = job.acc ? 5 : pts.length;
        const kf = pts.slice(0, nUse).map(([x, y], i) => ({ transform: `translate(${x}px,${y}px) rotate(${i % 2 ? -64 : 64}deg)`, opacity: 1 }));
        kf.unshift({ transform: `translate(${pts[0][0] - 40}px,${pts[0][1] - 40}px) rotate(40deg)`, opacity: 0 });
        an(nd, kf, { duration: sewMs * stop, easing: 'linear', fill: 'forwards' });
        // Each stitch tugs the cards together a little (the cloth's tension) and throws a few red sparks.
        for (let i = 1; i < nUse; i++) later(sewMs * stop * i / nUse, () => {
          [[ca, -1], [cb, 1]].forEach(([c, d]) => an(c, [{ transform: `translate(${d * (cw / 2 - join)}px,0)` }, { transform: `translate(${d * (cw / 2 - join - 3)}px,0) scaleX(.985)` }, { transform: `translate(${d * (cw / 2 - join)}px,0)` }], { duration: 220, easing: 'ease-out', composite: 'replace' }));
          sparks(3, 'stitch', pts[i][0], pts[i][1], 18, -14, 500);
        });
      });
      if (job.acc) {
        // It snaps: the halves recoil, the room glitches, the cards fold anyway, and something else comes out.
        later(tS + sewMs * .46, () => {
          el.classList.add('snap', 'wrong');
          $('.fr-thread').querySelectorAll('.fr-th:not(.cut)').forEach(pp => { pp.style.opacity = '0'; });
          an($('.fr-snapA'), [{ transform: 'none', opacity: 1 }, { transform: 'translate(-18px,-30px) rotate(-24deg)', opacity: 0 }], { duration: 700, easing: 'cubic-bezier(.1,.8,.3,1)', fill: 'forwards' });
          an($('.fr-snapB'), [{ transform: 'none', opacity: 1 }, { transform: 'translate(16px,34px) rotate(20deg)', opacity: 0 }], { duration: 700, easing: 'cubic-bezier(.1,.8,.3,1)', fill: 'forwards' });
          an($('.fr-needle'), [{ opacity: 1 }, { transform: 'translate(40px,220px) rotate(200deg)', opacity: 0 }], { duration: 800, easing: 'ease-in', fill: 'forwards', composite: 'add' });
          if (pts && snapArt(pts[4][0], pts[4][1])) el.classList.add('art-snap');
          setFace('surprised'); say(line('oops-thread', L.oops.thread)); shake(1.6, 520); flash(.6, 300); glitch();
        });
        later(tS + sewMs * .46 + 1300, () => fold(true));
        later(tS + sewMs * .46 + 1900, toChoice);
        return;
      }
      later(tS + sewMs, () => {
        el.classList.add('taut');
        an($('.fr-needle'), [{ opacity: 1 }, { opacity: 0, transform: 'translate(0,-40px)' }], { duration: 400, fill: 'forwards', composite: 'add' });
        // Kat's taut thread lies straight down the join as the zigzag pulls in, and the end is knotted off.
        if (has('needle-3')) { an($('.fr-taut'), [{ opacity: 0 }, { opacity: 1 }], { duration: 260, fill: 'forwards' }); an($('.fr-thread'), [{ opacity: 1 }, { opacity: .3 }], { duration: 260, fill: 'forwards' }); }
        if (pts) { const p = pts[pts.length - 1]; spr('needle-4', p[0], p[1], cw * .34, [{ transform: 'scale(.4)', opacity: 0 }, { transform: 'scale(1.1)', opacity: 1, offset: .3 }, { transform: 'scale(1)', opacity: 1, offset: .75 }, { transform: 'scale(.6)', opacity: 0 }], { duration: 1050 }); }
        shake(.5, 260);
      });
      later(tS + sewMs + 450, () => fold(false));
      later(tS + sewMs + 1050, () => { reveal(false); later(1300, ending); });
    }
    function fold(dark) {
      A.forEach(a => { if (a.effect && (a.effect.target === ca || a.effect.target === cb)) a.cancel(); });
      const join = cw * .18;
      [[ca, -1], [cb, 1]].forEach(([c, d]) => an(c, [{ transform: `translate(${d * (cw / 2 - join)}px,0)`, opacity: 1 }, { transform: `translate(${d * 6}px,0) scaleX(.5)`, opacity: 1, offset: .6 }, { transform: 'translate(0,0) scaleX(0)', opacity: 0 }], { duration: 600, easing: ease, fill: 'forwards' }));
      an($('.fr-thread'), [{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: 'forwards' });
      an($('.fr-taut'), [{ opacity: 0 }], { duration: 400, fill: 'forwards' });
      if (dark) el.classList.add('blackout');
    }

    /* B · the water: a basin rises, the cards slide under with a wobble, bubbles, a wait too long, the new one drawn up. */
    function runWater(t0) {
      later(t0 - 300, () => { el.classList.add('basin'); an($('.fr-basin'), [{ transform: 'translateY(40px) scaleX(.8)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 800, easing: spring, fill: 'forwards' }); });
      const tS = t0 + 700, sinkMs = 1700;
      later(tS, () => {
        A.forEach(a => { if (a.effect && (a.effect.target === ca || a.effect.target === cb)) a.cancel(); });
        el.classList.add('sink');
        [[ca, -1], [cb, 1]].forEach(([c, d]) => an(c, [
          { transform: `translate(${d * gap}px,0) rotate(${d * 3}deg)` },
          { transform: `translate(${d * cw * .34}px,-${cw * .12}px) rotate(${d * 9}deg)`, offset: .25 },
          { transform: `translate(${d * cw * .2}px,${cw * .5}px) rotate(${d * 4}deg) skewX(${d * 5}deg) scaleY(.94)`, offset: .5 },
          { transform: `translate(${d * cw * .14}px,${cw * .95}px) rotate(${-d * 3}deg) skewX(${-d * 6}deg) scale(.96,.86)`, offset: .75 },
          { transform: `translate(${d * cw * .1}px,${cw * 1.6}px) rotate(0deg) scale(.9,.7)` }
        ], { duration: sinkMs, easing: 'cubic-bezier(.5,0,.6,1)', fill: 'forwards' }));
        setFace('serious');
      });
      // The surface takes them: rings and bubbles.
      const b0 = () => stage.getBoundingClientRect();
      later(tS + sinkMs * .45, () => { el.classList.add('ripple'); shake(.35, 240); const b = b0(); sparks(10, 'splash', b.width / 2, b.height * .66, cw * 1.2, -cw * .3, 600);
        spr('drops-3', b.width / 2, b.height / 2 + cw * .62, cw * .95, [{ transform: 'scale(.6,.2)', opacity: 1 }, { transform: 'scale(1,1)', opacity: 1, offset: .45 }, { transform: 'scale(1.05,.9)', opacity: 0 }], { duration: 900 }); });
      for (let i = 0; i < 9; i++) later(tS + sinkMs * .5 + i * 170, () => { const b = b0(); sparks(2, 'bubble', b.width / 2, b.height * .7, cw * 1.1, -cw * .25, 900); });
      if (job.acc) {
        // The water goes black, the light goes red underneath, a glitch; something else is drawn up.
        later(tS + sinkMs + 200, () => { el.classList.add('wrong', 'blackout'); setFace('surprised'); say(line('oops-water', L.oops.water)); shake(1.5, 560); flash(.5, 320); glitch(); });
        later(tS + sinkMs + 1900, toChoice);
        return;
      }
      // The wait a beat too long: the surface goes still, the room dims, one last bubble.
      later(tS + sinkMs + 100, () => { el.classList.add('wait'); });
      later(tS + sinkMs + 900, () => { const b = b0(); sparks(1, 'bubble big', b.width / 2, b.height * .68, 4, -cw * .35, 1100); });
      later(tS + sinkMs + 1500, () => { el.classList.remove('wait'); el.classList.add('ripple2'); reveal(false); later(1900, ending); });
    }
    function glitch() {
      if (calmNow || stillNow) return;
      const g = $('.fr-glitch'); g.classList.add('on');
      g.querySelectorAll('i').forEach((s, i) => an(s, [{ transform: 'translateX(0)', opacity: 0 }, { transform: `translateX(${(i % 2 ? -1 : 1) * (10 + i * 8)}px)`, opacity: .9 }, { transform: 'translateX(0)', opacity: 0 }], { duration: 140 + i * 40, iterations: 4, easing: 'steps(3)', delay: i * 30 }));
      later(900, () => g.classList.remove('on'));
    }
  }

  /* ── The mark on the new Echo: stock tiles and the equipped slot ── */
  const MARK = { thread: 'eqx-rite-thread', water: 'eqx-rite-water', odd: 'eqx-rite-odd' };
  function markAll() {
    const g = G(); const b = g && g.S && g.S.battleSave; if (!b || !b.echo || !Array.isArray(b.echo.list)) return;
    doc.querySelectorAll('[data-ec-u]').forEach(bt => {
      const i = b.echo.list.find(z => z.u === +bt.dataset.ecU), pic = bt.querySelector('.ec-pic');
      if (pic && i && MARK[i.rite]) pic.classList.add(MARK[i.rite]);
    });
    const on = b.echo.on && b.echo.list.find(z => z.u === b.echo.on), slot = doc.querySelector('.g-ec-slot .ec-pic');
    if (slot && on && MARK[on.rite]) slot.classList.add(MARK[on.rite]);
    // Kat's seam picture for the thread mark, once it's known to exist (html.eqx-fr-seam; the drawn stitches otherwise).
    if (ART_OK['needle-5'] === undefined && doc.querySelector('.eqx-rite-thread')) artLoad(['needle-5']).then(() => setTimeout(() => root.classList.toggle('eqx-fr-seam', has('needle-5')), 800));
    else if (has('needle-5')) root.classList.add('eqx-fr-seam');
  }
  let q = false;
  const mo = new MutationObserver(() => { if (q) return; q = true; requestAnimationFrame(() => { q = false; try { markAll(); } catch (e) {} }); });
  const watch = () => { if (doc.body) mo.observe(doc.body, { childList: true, subtree: true }); };
  if (doc.body) watch(); else doc.addEventListener('DOMContentLoaded', watch, { once: true });

  /* ── Debug ── */
  W.__eqxFusion = {
    force(kind) { forced = kind || null; return forced; },
    short(on) { memSet({ short: !!on }); return !!on; },
    demo(kind = 'thread') {
      const ids = X.collectable().map(x => x.id); if (ids.length < 3) return false;
      const sh = ids.slice().sort(() => Math.random() - .5), a = X.byId(sh[0]), b = X.byId(sh[1]), r = X.byId(sh[2]);
      const acc = /accident/.test(kind) ? X.byId(sh[3] || sh[2]) : null;
      play({ style: /water/.test(kind) ? 'water' : 'thread', first: /first/.test(kind), a: { id: a.id, lvl: a.lvl }, b: { id: b.id, lvl: b.lvl }, res: { id: r.id, lvl: r.lvl },
        acc: acc ? { id: acc.id, lvl: acc.lvl } : null, commit: () => true, sayOnScreen() {}, markResult() {} });
      return true;
    },
    get playing() { return playing; }
  };
})();
