/* Persona 3: Equinox · section 71's battle art (art batch 246, Dec 13 2026; EQUINOX-ART-TODO 71, EQUINOX-TECH.md "Section 71's
   battle art"). femc-battle.html writes this file in only inside an Equinox game, right after battle/art/revamp/index.js
   (window.EQX_REVAMP, cut by tools/equinox-battle-ui.py skill strike cards theurgy finish); a no-op unless FEMC_GAME_CONFIG.id is
   'equinox' and that index is there, so Solstice and practice never change. It registers Kat's Equinox pieces where battle.js
   already looks for a fighter's art (every one of them is an equinox/ path, so battle.js solArt never hides it):
   - "1 MORE!" eye strips and entrance cards: D.fighterArt.onemore / .entrance { who: path } (battle.js eqxLooks puts them into
     LOOKS for a fighter in their own clothes; a worn look's own art still wins).
   - Theurgy: each returning fighter's theurgy gets layers { bg (the shared sky), persona (where drawn: not Akihiko, Shinjiro or
     Ken), char } on the 16:9 cut-in canvas, focus = the face on it, and sheet = their Equinox strike sheet (three panels, played
     like Hanni's). Persona forms (Solar's) get the sky and Solar only (the Persona layer is her base Persona) and the same sheet.
     The Solstice still / clip are already dropped by battle.js scrubTh. Hanni, Yunjin and Hyein keep their own (drawn for
     Equinox, wired Nov 19).
   - Skill effects: every Equinox sheet (index.skill: elements, -heavy, -<who> signatures, heals, buffs, Hama / Mudo, ailments)
     replaces fx.js's sheet of the same name through window.FEMC_FX_ART (entries with src, blend source-over: solid art on
     transparent, not light on black; spark = the impact sparks' colour). fx/index.js assigns FEMC_FX_ART after this file runs,
     so a setter merges them in whenever it is assigned. Solstice's <element>-crit sheets are dropped for every element that has
     an Equinox base sheet (a crit would otherwise pick the glowing Solstice one first). Solstice sheets with no Equinox one stay
     (base light, shatter, theurgy-burst, crit / weak, the All-Out cloud, outfit themes).
   - The finish (71A / 71B): window.FemcEqxFinish { has(mid), srcs(mid), play(o) }, called by battle.js allOutSequence in place of
     the finish card (Equinox shows none). About 2.7 s at 1x: black; the calling card spins in face down (the pierced heart),
     flips to the clock; the two clock hands behind it snap to midnight; the red thread pulls tight across the screen and snaps;
     on the snap the card cracks and blows apart, the red slash (69B) cuts behind and ink stains land (65D3), the fighter bursts
     through; the line stamps in on the torn strip in cut-out letters. Rush or cut-ins Off: the burst, slash and line only (~1.2 s). Reduced
     motion: the fighter, slash and line fade in and out, nothing moves. Performance: no shake, no drop shadows, no ink. Reduce
     flashes: no flash. Battle speed divides every beat.
   Debug: window.__eqxBattleArt.state(), .finish(mid) (plays the finish over the page). */
(function () {
  'use strict';
  const W = window;
  let cfg = W.FEMC_GAME_CONFIG;
  try { if (!cfg && W.parent !== W) cfg = W.parent.FEMC_GAME_CONFIG; } catch (e) {}
  const D = W.FEMC_BATTLE_DATA, R = W.EQX_REVAMP;
  if (!D || !R || !cfg || cfg.id !== 'equinox' || W.FemcEqxFinish) return;
  const BASE = 'assets/femc/equinox/battle/art/revamp/', V = '?v=' + (R.v || 1);
  const src = p => BASE + p + V;
  const FA = D.fighterArt = D.fighterArt || {};

  /* ── 1 MORE strips and entrance cards ── */
  // Equinox Act VI (fighters-act6.js EQX_ART_ALIAS, read once: the battle frame loads fresh for every fight): on an Act VI save
  // Solar's and Yunjin's awakened art stands in for theirs (strips, cards, Theurgy, strike sheets, finish); else the id itself.
  const ALIAS = W.EQX_ART_ALIAS || {}, AL = w => (ALIAS[w] && (R.fighters || {})[ALIAS[w]] ? ALIAS[w] : w);
  const A6 = W.FemcEqxAct6;
  FA.onemore = {}; FA.entrance = {};
  Object.keys(R.onemore || {}).forEach(w => { FA.onemore[w] = src('onemore/' + w + '.webp'); });
  Object.keys(R.entrance || {}).forEach(w => { FA.entrance[w] = src('entrance/' + w + '.webp'); });
  Object.keys(ALIAS).forEach(w => { const a = ALIAS[w]; if ((R.onemore || {})[a]) FA.onemore[w] = FA.onemore[a]; if ((R.entrance || {})[a]) FA.entrance[w] = FA.entrance[a]; });

  /* ── Theurgy layers and strike sheets ── */
  const T = R.theurgy || {}, thDone = [];
  if (T.bg) D.party.forEach(m => {
    const cid = T.char && T.char[AL(m.id)] ? AL(m.id) : m.id, th = m.theurgy, face = T.char && T.char[cid];
    if (!th || !face) return;
    const sky = { bg: src('theurgy/bg.webp'), char: src('theurgy/' + cid + '-char.webp') };
    // Act VI's girls: the evolved Persona layer once evolved (fighters-act6.js evolved(), rank 13), where Kat's art has one.
    const evo = A6 && A6.girls.includes(m.id) && A6.evolved(m.id) && (T.persona_evolved || []).includes(cid);
    const layers = (T.persona || []).includes(cid) ? { bg: sky.bg, persona: src('theurgy/' + cid + (evo ? '-persona-evolved' : '-persona') + '.webp'), char: sky.char } : sky;
    // a look with no strike sheet of its own keeps the fighter's (Dec 18: Haechan's moon look uses his own strike sheet)
    const sid = R.strike && (R.strike[cid] ? cid : R.strike[m.id] ? m.id : null);
    const sheet = sid ? { frames: [0, 1, 2].map(i => src('strike/' + sid + '-' + i + '.webp')) } : null;
    th.layers = layers; th.focus = face.slice(0, 2);
    if (sheet) th.sheet = sheet;
    Object.values(th.forms || {}).forEach(f => { f.layers = Object.assign({}, sky); f.focus = face.slice(0, 2); if (sheet) f.sheet = sheet; });
    thDone.push(m.id);
  });

  /* ── Skill-effect sheets ── */
  const SK = R.skill || {}, eqFx = {};
  Object.keys(SK).forEach(n => { eqFx[n] = Object.assign({}, SK[n], { src: BASE + 'skill/' + n + '.webp?v=' + (SK[n].v || 1) }); });
  const bases = new Set(Object.keys(eqFx).filter(n => !n.includes('-'))); // elements with an Equinox base sheet
  const mergeFx = o => {
    if (!o || typeof o !== 'object') return o;
    Object.keys(o).forEach(n => { const m = /^([a-z]+)-crit$/.exec(n); if (m && bases.has(m[1]) && !eqFx[n]) delete o[n]; });
    return Object.assign(o, eqFx);
  };
  let fxArt = mergeFx(W.FEMC_FX_ART);
  if (Object.keys(eqFx).length) {
    try { Object.defineProperty(W, 'FEMC_FX_ART', { configurable: true, enumerable: true, get: () => fxArt, set: v => { fxArt = mergeFx(v); } }); } catch (e) {}
  }

  /* ── The finish ── */
  const F = R.finish || {}, CUT = F.cut || {};
  const piece = n => src('finish/' + n + '.webp');
  const PIECES = ['card-back', 'card-front', 'hand-hour', 'hand-minute', 'strip'].filter(n => F[n]);
  const frames = n => (F[n] ? Array.from({ length: F[n].n || 6 }, (_, i) => piece(n + '-' + i)) : []);
  const SLASH = R.allout && R.allout.slash ? src('allout/slash.webp') : null;
  const INK = R.fx && R.fx.ink ? Array.from({ length: R.fx.ink.n || 0 }, (_, i) => src('fx/ink-' + i + '.webp')) : [];
  const ready = () => PIECES.length === 5 && !!F.break && !!F.thread;
  const srcs = mid => (CUT[AL(mid)] ? [piece(AL(mid))] : []).concat(PIECES.map(piece), frames('break'), frames('thread'), SLASH ? [SLASH] : []);
  // Preload the shared pieces when the page is idle (the fighter's cut-out comes with battle.js's stills() before the cloud).
  const kept = [];
  const preload = () => srcs('').forEach(s => { const im = new Image(); im.decoding = 'async'; im.src = s; kept.push(im); });
  if (ready()) (W.requestIdleCallback || (f => setTimeout(f, 1500)))(preload);

  const CSS = `
.eqf{--u:min(1vh,.5625vw);--ink:#0a0304;--bone:#f6efe9;--red:#d7102c;--crim:#8f0b1f;--spd:1;position:absolute;inset:0;z-index:4;overflow:hidden;pointer-events:none;background:var(--ink);animation:eqf-in calc(120ms/var(--spd)) ease-out both}
.eqf.out{animation:eqf-out calc(220ms/var(--spd)) ease-in both}
@keyframes eqf-in{from{opacity:0}}@keyframes eqf-out{to{opacity:0}}
.eqf::after{content:"";position:absolute;inset:0;background:radial-gradient(ellipse at 60% 50%,transparent 40%,rgba(42,5,9,.85) 100%);pointer-events:none;z-index:9}
.eqf img{position:absolute;display:block;user-select:none;-webkit-user-drag:none}
.eqf-c{position:absolute;left:60%;top:50%;width:0;height:0}
.eqf-hand{transform:rotate(var(--a0));animation:eqf-snap calc(300ms/var(--spd)) cubic-bezier(.3,1.9,.45,1) calc(var(--t)/var(--spd)) both;filter:drop-shadow(0 0 calc(1.2*var(--u)) rgba(215,16,44,.55));opacity:.92}
@keyframes eqf-snap{from{transform:rotate(var(--a0))}to{transform:rotate(0deg)}}
.eqf-card{position:absolute;left:calc(-.5*var(--cw));top:calc(-.5*var(--ch));width:var(--cw);height:var(--ch);perspective:calc(160*var(--u));animation:eqf-spin calc(440ms/var(--spd)) cubic-bezier(.2,.9,.25,1) both}
@keyframes eqf-spin{from{transform:translate(70vw,-14vh) rotate(-560deg) scale(.35);opacity:0}30%{opacity:1}to{transform:translate(0,0) rotate(-6deg) scale(1)}}
.eqf-card>i{position:absolute;inset:0;transform-style:preserve-3d;animation:eqf-flip calc(260ms/var(--spd)) cubic-bezier(.5,0,.3,1.25) calc(470ms/var(--spd)) both}
@keyframes eqf-flip{from{transform:rotateY(0)}to{transform:rotateY(180deg)}}
.eqf-card img{inset:0;width:100%;height:100%;backface-visibility:hidden;-webkit-backface-visibility:hidden;filter:drop-shadow(calc(.8*var(--u)) calc(.8*var(--u)) 0 var(--red))}
.eqf-card img.f{transform:rotateY(180deg)}
.eqf.broke .eqf-card{visibility:hidden}
.eqf-break{visibility:hidden;transform:rotate(-6deg)}.eqf.broke .eqf-break{visibility:visible}
.eqf-thread{left:-6vw;width:112vw;height:auto;top:50%;transform:translateY(calc(-1*var(--ty,50%))) scaleX(.2);transform-origin:50% 50%;opacity:0;transition:transform calc(240ms/var(--spd)) cubic-bezier(.6,0,.2,1),opacity calc(80ms/var(--spd))}
.eqf.pull .eqf-thread{transform:translateY(calc(-1*var(--ty,50%))) scaleX(1);opacity:1}
.eqf-slash{inset:0;width:100%;height:100%;object-fit:cover;clip-path:inset(0 100% 0 0);transition:clip-path calc(200ms/var(--spd)) cubic-bezier(.7,0,.2,1)}
.eqf.burst .eqf-slash{clip-path:inset(0 0 0 0)}
.eqf-ink{width:calc(var(--s)*var(--u));opacity:0;transform:translate(-50%,-50%) scale(.4) rotate(var(--r));transition:opacity calc(90ms/var(--spd)),transform calc(160ms/var(--spd)) cubic-bezier(.2,1.6,.4,1)}
.eqf.burst .eqf-ink{opacity:.9;transform:translate(-50%,-50%) scale(1) rotate(var(--r))}
.eqf-fig{left:62%;bottom:0;height:calc(98*var(--u));width:auto;max-width:72vw;object-fit:contain;object-position:50% 100%;transform:translateX(-50%) scale(.3);transform-origin:50% 58%;opacity:0;filter:drop-shadow(calc(-1.2*var(--u)) 0 0 var(--red)) drop-shadow(calc(1*var(--u)) calc(1*var(--u)) 0 var(--ink))}
.eqf.burst .eqf-fig{animation:eqf-burst calc(380ms/var(--spd)) cubic-bezier(.2,1.5,.35,1) both}
@keyframes eqf-burst{from{transform:translateX(-50%) scale(.3);opacity:0}25%{opacity:1}to{transform:translateX(-50%) scale(1);opacity:1}}
.eqf-strip{position:absolute;left:-3vw;bottom:calc(9*var(--u));width:min(60vw,calc(118*var(--u)));transform:translateX(-110%) rotate(-2deg);transition:transform calc(260ms/var(--spd)) cubic-bezier(.2,1.3,.35,1);z-index:3}
.eqf.line .eqf-strip{transform:translateX(0) rotate(-2deg)}
.eqf-strip img{position:relative;width:100%;height:auto;filter:drop-shadow(calc(.6*var(--u)) calc(.8*var(--u)) 0 rgba(10,3,4,.9))}
.eqf-say{position:absolute;display:flex;align-items:center;justify-content:center;white-space:nowrap;transform:rotate(var(--tilt));font:italic 900 var(--fs)/1 "Avenir Next Condensed","Barlow Condensed","Arial Narrow",sans-serif;color:var(--ink);letter-spacing:.01em}
.eqf-say i{display:inline-block;font-style:normal;padding:0 .04em;opacity:0;transform:translateY(var(--y)) rotate(var(--r)) scale(1.9);transition:opacity calc(60ms/var(--spd)),transform calc(140ms/var(--spd)) cubic-bezier(.2,1.8,.4,1);font-size:calc(var(--s)*1em)}
.eqf-say i.on{opacity:1;transform:translateY(var(--y)) rotate(var(--r)) scale(1)}
.eqf-say i.inv{background:var(--ink);color:var(--bone);padding:.02em .1em}
.eqf-say i.red{background:var(--red);color:var(--bone);padding:.02em .1em}
.eqf-say i.sp{width:.32em}
.eqf.fig-only .eqf-fig{opacity:1;transform:translateX(-50%) scale(1)}
.eqf.still,.eqf.still *{animation:none!important;transition:none!important}
.eqf.still .eqf-slash{clip-path:none}.eqf.still .eqf-say i{opacity:1;transform:translateY(var(--y)) rotate(var(--r))}
.eqf.perf .eqf-fig,.eqf.perf .eqf-card img,.eqf.perf .eqf-hand,.eqf.perf .eqf-strip img{filter:none}
`;
  function style(doc) {
    if (doc.getElementById('eqf-css')) return;
    const st = doc.createElement('style'); st.id = 'eqf-css'; st.textContent = CSS; doc.head.appendChild(st);
  }
  // the line in cut-out letters (gothic.js's ransom note: sizes, tilts and lifts cycle; every few letters inverted or red)
  const SZ = [1, .84, .95, 1.08, .88, 1, .86], RT = [-5, 4, -3, 6, -2, 5, -4], LY = [0, -.06, .05, -.03, .07, -.05, .03];
  const esc = c => (c === '<' ? '&lt;' : c === '&' ? '&amp;' : c);
  const ransom = t => String(t).toUpperCase().split('').map((c, i) => c === ' ' ? '<i class="sp"></i>'
    : '<i class="' + (i === 0 ? '' : (i * 7 + t.length) % 5 === 2 ? 'inv' : (i * 3 + t.length) % 11 === 4 ? 'red' : '') + '" style="--s:' + (i === 0 ? 1.2 : SZ[i % 7]) + ';--r:' + RT[(i + t.length) % 7] + 'deg;--y:' + LY[i % 7] + 'em">' + esc(c) + '</i>').join('');

  function play(o) {
    const host = o.host, doc = host.ownerDocument, spd = Math.max(.25, o.speed || 1);
    style(doc);
    const mark = k => { try { o.mark && o.mark(k); } catch (e) {} };
    const sfx = k => { try { o.sfx && o.sfx(k); } catch (e) {} };
    const mode = o.reduced ? 'still' : o.rush ? 'rush' : 'full';
    const el = doc.createElement('div');
    el.className = 'eqf ' + mode + (o.perf ? ' perf' : '');
    el.style.setProperty('--spd', spd);
    el.dataset.mid = o.mid;
    const vh = Math.min(doc.documentElement.clientHeight || 900, (doc.documentElement.clientWidth || 1600) * .5625) / 100;
    const cardH = 62 * vh, cs = F['card-front'] || [1, 1.5], cardW = cardH * cs[0] / cs[1];
    let h = '';
    if (mode === 'full') {
      // the clock hands behind the card (pivot = the ring at each foot), then the card's two faces, then its break frames
      const hand = (n, len, a0) => { const d = F['hand-' + n]; if (!d) return ''; const hh = len * vh, ww = hh * d.size[0] / d.size[1];
        return '<img class="eqf-hand" alt="" src="' + piece('hand-' + n) + '" style="width:' + ww + 'px;height:' + hh + 'px;left:' + (-d.pivot[0] * ww) + 'px;top:' + (-d.pivot[1] * hh) + 'px;transform-origin:' + d.pivot[0] * 100 + '% ' + d.pivot[1] * 100 + '%;--a0:' + a0 + 'deg;--t:660ms">'; };
      // break-0 holds the whole card at 89% of a frame's height (measured on the cut)
      const B = F.break, bk = B ? (B.card || 0.89) : 0.89, bh = cardH / bk, bw = B ? bh * B.size[0] / B.size[1] : 0;
      h += '<div class="eqf-c">' + hand('minute', 88, 250) + hand('hour', 58, 130)
        + '<div class="eqf-card" style="--cw:' + cardW + 'px;--ch:' + cardH + 'px"><i><img class="b" alt="" src="' + piece('card-back') + '"><img class="f" alt="" src="' + piece('card-front') + '"></i></div>'
        + (B ? '<img class="eqf-break" alt="" src="' + piece('break-0') + '" style="width:' + bw + 'px;height:' + bh + 'px;left:' + (-(B.c ? B.c[0] : .5) * bw) + 'px;top:' + (-(B.c ? B.c[1] : .5) * bh) + 'px">' : '') + '</div>';
      if (F.thread) h += '<img class="eqf-thread" alt="" src="' + piece('thread-0') + '" style="--ty:' + (F.thread.c ? F.thread.c[1] * 100 : 50) + '%">';   // the thread's line on the card's middle
    }
    if (SLASH) h += '<img class="eqf-slash" alt="" src="' + SLASH + '">';
    if (INK.length && mode === 'full' && !o.perf) {
      const k = (o.mid.length * 7) % INK.length;
      [[28, 30, 30, -12], [84, 70, 24, 18], [44, 78, 18, 40]].forEach(([x, y, s, r], i) => { h += '<img class="eqf-ink" alt="" src="' + INK[(k + i * 2) % INK.length] + '" style="left:' + x + '%;top:' + y + '%;--s:' + s + ';--r:' + r + 'deg">'; });
    }
    if (CUT[AL(o.mid)]) h += '<img class="eqf-fig" alt="' + esc(o.name || '') + ': All-Out Attack finish" src="' + piece(AL(o.mid)) + '">';
    const S = F.strip, line = String(o.line || '').trim();
    if (S && line) {
      // the paper runs on a slant (tilt) across its box (band): the line sits on the slant, as long as the run, as tall as the
      // paper is thick there (the box's height less the rise across it)
      const b = S.band || [.05, .25, .95, .75], t = (S.tilt || 0) * Math.PI / 180, sw = Math.min(doc.documentElement.clientWidth * .6, 118 * vh), shh = sw * S.size[1] / S.size[0];
      const bwPx = (b[2] - b[0]) * sw, bhPx = (b[3] - b[1]) * shh, run = bwPx / Math.cos(t) * .84, thick = Math.max(bhPx * .3, bhPx - bwPx * Math.abs(Math.tan(t)));
      const fs = Math.min(7.4 * vh, thick * .5, run / Math.max(4, line.length * .62));
      const cx = (b[0] + b[2]) / 2 * 100, cy = (b[1] + b[3]) / 2 * 100;
      h += '<div class="eqf-strip"><img alt="" src="' + piece('strip') + '"><div class="eqf-say" aria-label="' + esc(line).replace(/"/g, '&quot;') + '" style="left:calc(' + cx + '% - ' + run / 2 + 'px);top:calc(' + cy + '% - ' + thick / 2 + 'px);width:' + run + 'px;height:' + thick + 'px;--tilt:' + (S.tilt || 0) + 'deg;--fs:' + fs + 'px">' + ransom(line) + '</div></div>';
    }
    el.innerHTML = h;
    host.appendChild(el);
    const at = (ms, fn) => new Promise(r => setTimeout(() => { try { fn && fn(); } catch (e) {} r(); }, ms / spd));
    const letters = () => { const ls = [...el.querySelectorAll('.eqf-say i')]; ls.forEach((l, i) => setTimeout(() => l.classList.add('on'), i * 30 / spd)); return ls.length * 30; };
    const burst = () => { el.classList.add('burst'); mark('eqf-burst'); if (!o.calm && o.flash) o.flash(); if (!o.perf && o.shake) o.shake(); sfx('crit'); };
    if (mode === 'still') {
      el.classList.add('burst', 'line', 'fig-only'); mark('eqf-still');
      return at(1500, () => el.classList.add('out')).then(() => at(220, () => el.remove()));
    }
    if (mode === 'rush') {
      mark('eqf-rush');
      return at(60, burst).then(() => at(260, () => el.classList.add('line'))).then(() => at(Math.min(500, letters()) + 520, () => el.classList.add('out'))).then(() => at(220, () => el.remove()));
    }
    mark('eqf-full'); sfx('move');
    const th = el.querySelector('.eqf-thread'), br = el.querySelector('.eqf-break');
    const step = (img, name, from, to, ms) => { if (!img) return Promise.resolve(); let p = Promise.resolve(); for (let i = from; i <= to; i++) p = p.then(() => at(ms, () => { img.src = piece(name + '-' + i); })); return p; };
    return at(700, () => sfx('ok'))                                                     // the hands snap to midnight
      .then(() => at(60, () => { el.classList.add('pull'); mark('eqf-thread'); }))      // the thread pulls tight
      .then(() => step(th, 'thread', 1, 2, 90))
      .then(() => at(80, () => { if (th) th.src = piece('thread-3'); el.classList.add('broke'); burst(); }))   // the snap
      .then(() => Promise.all([step(br, 'break', 1, 5, 70), step(th, 'thread', 4, 5, 110)]))
      .then(() => at(40, () => { el.classList.add('line'); mark('eqf-line'); }))
      .then(() => at(Math.min(700, letters()) + 760, () => el.classList.add('out')))
      .then(() => at(220, () => el.remove()));
  }

  W.FemcEqxFinish = { has: mid => ready() && !!CUT[AL(mid)], srcs, play };
  W.__eqxBattleArt = {
    state: () => ({ onemore: Object.keys(FA.onemore), entrance: Object.keys(FA.entrance), theurgy: thDone, skill: Object.keys(eqFx), finish: Object.keys(CUT), ready: ready() }),
    finish: (mid, opt) => play(Object.assign({ host: document.querySelector('.bt-cut') || document.body, mid: mid || 'solar', name: mid || 'solar',
      line: ((D.party.find(m => m.id === (mid || 'solar')) || {}).lines || {}).finish || '' }, opt || {}))
  };
})();
