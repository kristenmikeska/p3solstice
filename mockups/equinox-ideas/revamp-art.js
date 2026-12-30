/* Kat's battle revamp art for the demos (EQUINOX-ART-TODO 64 / 65, cut by tools/equinox-battle-ui.py). DESIGN MOCKUPS ONLY.
   Load ../../assets/femc/equinox/battle/art/revamp/index.js (window.EQX_REVAMP) first, then this file. It gives every demo the
   same small toolkit (window.EQXArt):
     EQXArt.ok                 true when the art's index loaded
     EQXArt.ui(name)           url of a UI piece (word-attack, cmd2-plate-on, danger, onemore, allout, el-fi, corner-tl ...)
     EQXArt.hasUI(name)        is that piece cut yet
     EQXArt.uiImg(name, cls)   an <img> string for a UI piece ('' when it isn't cut)
     EQXArt.head(who) / hasHead(who) / headImg(who, cls)   the black-and-white cut-out heads (64P)
     EQXArt.el(code)           element icon name for 'fi' / 'fire' / 'Fire' ... ('' when none)
     EQXArt.word(cmd)          command word piece for 'attack' / 'persona' / 'skill' / 'guard' / 'item' / 'tactics' / 'rush' / 'pass'
     EQXArt.fighter(box, who, opts)  puts a big fighter (65B) in box and returns a player (below), or null if none
   The fighter: box is any positioned element whose HEIGHT is the figure's head-to-heel height and whose bottom edge is the
   ground. The figure's own canvas is placed so its ground line sits on the box's bottom and its centre line on the box's
   centre, so every frame of every sheet lines up. opts.face 'left' (default) or 'right' turns the figure to look that way
   (DRAWN below says which way each was drawn; the dash frames of Aigis, Mitsuru and Junpei turn the other way, DASH_FLIP).
   Player: .idle() breathing loop · .pose(sheet, n) one frame · .act(name) a named frame (guard, item, tactics, pass, hurt,
   low, kneel, down, win, dash, dodge, evoke, shatter, strike, lunge, windup) · .play(sheet, ms, then) all six frames, then
   'idle' (default), 'hold' or a function · .seq([[sheet, n], ...], ms, then) · .face(dir) · .stop(). Reduced motion: no loop.
   Sizes come only from the manifest's ratios (canvas, baseline, cx, fig), so a re-cut at another pixel size changes nothing on screen.
   Dec 1 (late): Pass it on (65C) and the damage pops (65D):
     EQXArt.hasPass(who) / pass(who, n)   the hand pictures (who = slap haechan jungwon akihiko jihoon minji shinjiro), frames 0-5
     EQXArt.hasFx(name) / fx(name, n)     crit, weak, hit (six frames each, cut on one box) and ink (six separate stains)
     EQXArt.fxPlay(parent, name, o)       plays crit / weak / hit once as an <img> in parent: o.x / o.y (px) where the anchor goes,
                                          o.h its height (any CSS length), o.ax / o.ay the anchor in the picture (0-1, default the
                                          cell's centre; crit: the dark middle), o.ms per frame (70), o.z, o.cls. Reduced motion:
                                          one still frame. Returns the <img> (removed when done). */
(function () {
  'use strict';
  var R = window.EQX_REVAMP || null;
  var BASE = '../../assets/femc/equinox/battle/art/revamp/';
  var RM = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  // Which way each fighter was drawn (checked by eye on idle-0 / attack-0..3, Dec 2; the game's equinox/battle/gothic.js uses the
  // same map). DASH_FLIP: Aigis's, Mitsuru's and Junpei's dash frames (moves-0 / 1) were drawn the other way; Kat agreed they flip.
  var DRAWN = { solar: 'left', akihiko: 'left', mitsuru: 'left', junpei: 'left', shinjiro: 'left',
    haechan: 'right', jungwon: 'right', minji: 'right', jihoon: 'right', hanni: 'right', hyein: 'right', yunjin: 'right',
    yukari: 'right', aigis: 'right' };
  var DASH_FLIP = { aigis: 1, mitsuru: 1, junpei: 1 };
  var ELS = { sl: 'sl', slash: 'sl', st: 'st', strike: 'st', pi: 'pi', pierce: 'pi', fi: 'fi', fire: 'fi', ic: 'ic', ice: 'ic', bu: 'ic', bufu: 'ic',
    el: 'el', elec: 'el', electric: 'el', zio: 'el', wi: 'wi', wind: 'wi', garu: 'wi', li: 'li', light: 'li', bless: 'li', da: 'da', dark: 'da', curse: 'da',
    al: 'al', almighty: 'al', heal: 'heal', healing: 'heal', sup: 'sup', support: 'sup', agi: 'fi', eiha: 'da', kouha: 'li' };
  var WORDS = { attack: 'word-attack', persona: 'word-skill', skill: 'word-skill', guard: 'word-guard', item: 'word-item', tactics: 'word-tactics', rush: 'word-rush', pass: 'word-pass' };
  // the cells of each 3 x 2 sheet, in reading order (EQUINOX-ART-TODO 65B): a name for each one the demos use
  var ACTS = { ready: ['attack', 0], windup: ['attack', 1], lunge: ['attack', 2], strike: ['attack', 3], follow: ['attack', 4],
    reach: ['persona', 0], evoke: ['persona', 1], trigger: ['persona', 2], shatter: ['persona', 3], command: ['persona', 4],
    guard: ['commands', 0], brace: ['commands', 1], pocket: ['commands', 2], item: ['commands', 3], tactics: ['commands', 4], pass: ['commands', 5],
    hurt: ['hurt', 0], hit: ['hurt', 1], low: ['hurt', 2], kneel: ['hurt', 3], down: ['hurt', 4], rise: ['hurt', 5],
    dash: ['moves', 0], dodge: ['moves', 1], exhale: ['moves', 2], win: ['moves', 4] };

  function ui(n) { return BASE + 'ui/' + n + '.webp'; }
  function hasUI(n) { return !!(R && R.ui && R.ui[n]); }
  function uiImg(n, cls, alt) { return hasUI(n) ? '<img class="' + (cls || 'xa') + '" alt="' + (alt || '') + '" src="' + ui(n) + '">' : ''; }
  function head(w) { return BASE + 'heads/' + w + '.webp'; }
  function hasHead(w) { return !!(R && R.heads && R.heads[w]); }
  function headImg(w, cls, alt) { return hasHead(w) ? '<img class="' + (cls || 'xa-head') + '" alt="' + (alt || '') + '" src="' + head(w) + '">' : ''; }
  function el(code) { var k = ELS[String(code || '').toLowerCase()]; return k && hasUI('el-' + k) ? 'el-' + k : ''; }
  function word(c) { var n = WORDS[String(c || '').toLowerCase()]; return n && hasUI(n) ? n : ''; }
  function info(w) { return R && R.fighters && R.fighters[w] && R.fighters[w].sheets && R.fighters[w].sheets.idle ? R.fighters[w] : null; }
  function has(w, sheet) { var d = info(w); return !!(d && d.sheets[sheet]); }
  // a re-cut keeps the file names, so the fighters' frames carry the manifest's version (v, else res) to skip the browser's old copies
  var FV = R && (R.v || R.res) ? '?v=' + (R.v || R.res) : '';
  function frame(w, sheet, n) { return BASE + 'fighters/' + w + '/' + sheet + '-' + n + '.webp' + FV; }
  var kept = [];
  function preload(w, sheets) {
    var d = info(w); if (!d) return;
    (sheets || Object.keys(d.sheets)).forEach(function (s) { for (var n = 0; n < (d.sheets[s] || 0); n++) { var im = new Image(); im.src = frame(w, s, n); kept.push(im); } });
  }

  function fighter(box, w, opts) {
    var d = info(w); if (!box || !d) return null;
    opts = opts || {};
    var cw = d.canvas[0], ch = d.canvas[1], p = (d.cx / cw * 100).toFixed(2);
    var im = box.querySelector('img.xa-fig');
    if (!im) { im = document.createElement('img'); im.className = 'xa-fig'; im.alt = opts.alt || ''; box.appendChild(im); }
    im.style.cssText = 'position:absolute;left:50%;max-width:none;width:auto;pointer-events:none;height:' + (ch / d.fig * 100).toFixed(2) + '%;bottom:' +
      (-(ch - d.baseline) / d.fig * 100).toFixed(2) + '%;transform-origin:' + p + '% 50%;';
    var T = null, n = 0, dir = opts.face || 'left';
    var dash = false;
    function flip() { var m = (DRAWN[w] || 'left') !== dir; if (dash && DASH_FLIP[w]) m = !m; im.style.transform = 'translateX(-' + p + '%)' + (m ? ' scaleX(-1)' : ''); }
    function show(s, k) { if (!d.sheets[s]) { s = 'idle'; k = 0; } var dz = s === 'moves' && k <= 1; if (dz !== dash) { dash = dz; flip(); } var u = frame(w, s, k); if (im.getAttribute('src') !== u) im.src = u; }
    function stop() { if (T) { clearInterval(T); clearTimeout(T); T = null; } }
    var P = {
      who: w, img: im, info: d,
      stop: stop,
      face: function (x) { dir = x || 'left'; flip(); return P; },
      pose: function (s, k) { stop(); show(s, k || 0); return P; },
      act: function (name) { var a = ACTS[name] || ['idle', 0]; return P.pose(a[0], a[1]); },
      idle: function (ms) {
        stop(); show('idle', n % 6);
        if (!RM.matches) T = setInterval(function () { n = (n + 1) % 6; show('idle', n); }, ms || 340);
        return P;
      },
      seq: function (list, ms, then) {
        stop(); var i = 0; ms = RM.matches ? Math.max(60, (ms || 120) * .5) : (ms || 120);
        function next() {
          if (i < list.length) { show(list[i][0], list[i][1]); i++; T = setTimeout(next, ms); return; }
          T = null;
          if (typeof then === 'function') then(); else if (then !== 'hold') P.idle();
        }
        next(); return P;
      },
      play: function (s, ms, then) { var c = d.sheets[s] || 0, l = []; for (var k = 0; k < c; k++) l.push([s, k]); return P.seq(l.length ? l : [['idle', 0]], ms, then); }
    };
    flip(); show('idle', opts.start || 0);
    if (opts.preload !== false) preload(w);
    if (opts.idle !== false) { n = opts.start || 0; P.idle(); }
    return P;
  }

  function hasPass(w) { return !!(R && R.pass && R.pass[w]); }
  function pass(w, n) { return BASE + 'pass/' + w + '-' + n + '.webp' + FV; }
  function hasFx(nm) { return !!(R && R.fx && R.fx[nm]); }
  function fx(nm, n) { return BASE + 'fx/' + nm + '-' + n + '.webp' + FV; }
  function fxPlay(parent, nm, o) {
    var d = R && R.fx && R.fx[nm]; if (!parent || !d || !d.size) return null;
    o = o || {};
    var hole = d.hole && d.hole[2], ax = o.ax != null ? o.ax : hole ? hole[0] : d.c[0], ay = o.ay != null ? o.ay : hole ? hole[1] : d.c[1];
    var im = document.createElement('img'); im.alt = ''; im.className = o.cls || 'xa-fx';
    im.style.cssText = 'position:absolute;pointer-events:none;max-width:none;width:auto;left:' + o.x + 'px;top:' + o.y + 'px;height:' + (o.h || '20cqh') +
      ';transform:translate(' + (-ax * 100).toFixed(1) + '%,' + (-ay * 100).toFixed(1) + '%)' + (o.flip ? ' scaleX(-1)' : '') + ';z-index:' + (o.z == null ? 1 : o.z) + ';';
    parent.appendChild(im);
    var n = 0, ms = o.ms || 70, T;
    if (RM.matches) { im.src = fx(nm, o.still == null ? 2 : o.still); T = setTimeout(function () { im.remove(); }, 600); return im; }
    (function step() {
      if (n >= d.n) { im.remove(); return; }
      im.src = fx(nm, n++); T = setTimeout(step, ms);
    })();
    return im;
  }
  // warm the browser's cache for the pops (they play fast)
  if (R && R.fx) Object.keys(R.fx).forEach(function (nm) { for (var n = 0; n < (R.fx[nm].n || 0); n++) { var im = new Image(); im.src = fx(nm, n); kept.push(im); } });

  window.EQXArt = { ok: !!R, base: BASE, ui: ui, hasUI: hasUI, uiImg: uiImg, head: head, hasHead: hasHead, headImg: headImg, el: el, word: word,
    info: info, has: has, frame: frame, preload: preload, fighter: fighter, acts: ACTS, drawn: DRAWN, dashFlip: DASH_FLIP,
    hasPass: hasPass, pass: pass, hasFx: hasFx, fx: fx, fxPlay: fxPlay };
})();
