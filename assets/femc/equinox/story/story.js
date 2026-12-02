/* The Story So Far (../p3equinox/femc-equinox-story.html; Dec 1 2026): the "previously on" recap before Equinox.
   Data: window.EQX_STORY (data.js; its header documents every field). The page is a flat list of slides:
     for each chapter: a title card, then its screens; at the very end, the Play screen (EQX_STORY.end, optional).
   Moving: Next / Back buttons, a click or tap anywhere on the picture (= Next), ← / → / Space / PageUp / PageDown,
   Home / End, a sideways swipe on phones. Esc closes the Read more drawer or the chapter menu.
   Place: localStorage 'kg-eqx-story-pos' = { v: 1, ch: <chapter id>, sc: <screen id | 'title' | 'end'>, i, at } (try/catch;
   found again by ids so a rewritten script still lands near the right spot). URL: ?at=<chapter or screen id> jumps there,
   ?debug=1 shows each screen's id and the writer's picture notes (art.want / art.hints / art.src).
   Pictures: two layers crossfade; the new one waits for its image (at most 0.7 s); the next three slides' pictures preload.
   A screen with no art.src shows its chapter's colours and a big ghost word. Reduced motion: no drift, fades only (CSS).
   No sound, no framework. */
(function () {
  'use strict';
  var DATA = window.EQX_STORY || { chapters: [] };
  var CHAPTERS = (DATA.chapters || []).filter(function (c) { return c && c.screens && c.screens.length; });
  var KEY = 'kg-eqx-story-pos';
  var TITLE_URL = '../p3equinox/femc-equinox.html', PLAY_URL = '../p3equinox/femc-equinox.html';
  var WORLDS = ['runners', 'strangers', 'hoax', 'solstice', 'equinox'];
  var WCOL = { runners: '#ff7a1a', strangers: '#a8102a', hoax: '#e9dcc0', solstice: '#ff4f9e', equinox: '#d7102c' };
  var DEBUG = /[?&]debug=1\b/.test(location.search);
  var TOUCH = window.matchMedia && matchMedia('(hover: none)').matches;
  var st = document.querySelector('[data-story]');
  if (!st) return;

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function fmt(s) { return esc(s).replace(/\*([^*]+)\*/g, '<em>$1</em>'); }
  function paras(m) {
    var list = Array.isArray(m) ? m : String(m || '').split(/\n\s*\n/);
    return list.filter(function (p) { return p && String(p).trim(); }).map(function (p) { return '<p>' + fmt(p) + '</p>'; }).join('');
  }
  function two(n) { return n < 10 ? '0' + n : String(n); }
  function lsGet() { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } }
  function lsSet(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { /* private window: no memory */ } }
  function worldOf(ch) {
    if (ch.world && WORLDS.indexOf(ch.world) >= 0) return ch.world;
    var s = ((ch.id || '') + ' ' + (ch.kicker || '') + ' ' + (ch.title || '')).toLowerCase();
    for (var k = 0; k < WORLDS.length; k++) if (s.indexOf(WORLDS[k]) >= 0) return WORLDS[k];
    return 'equinox';
  }
  function hasSrc(a) { return !!(a && a.src); }

  /* ── The slides ── */
  var slides = [], chStart = [];
  CHAPTERS.forEach(function (ch, c) {
    var w = worldOf(ch);
    chStart.push(slides.length);
    var first = null;
    ch.screens.forEach(function (sc) { if (!first && hasSrc(sc.art)) first = sc.art; });
    slides.push({ type: 'title', c: c, ch: ch, w: w, art: hasSrc(ch.art) ? ch.art : first, id: 'title' });
    ch.screens.forEach(function (sc, k) {
      slides.push({ type: 'screen', c: c, k: k, ch: ch, sc: sc, w: WORLDS.indexOf(sc.world) >= 0 ? sc.world : w, art: sc.art || null, id: sc.id || ('s' + k) });
    });
  });
  var END = DATA.end || {};
  var lastArt = null;
  slides.forEach(function (s) { if (hasSrc(s.art)) lastArt = s.art; });
  slides.push({ type: 'end', c: CHAPTERS.length - 1, ch: CHAPTERS[CHAPTERS.length - 1] || {}, w: 'equinox', art: hasSrc(END.art) ? END.art : lastArt, id: 'end' });
  var N = slides.length;

  /* ── The page ── */
  var arrow = function (d) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + (d > 0 ? 'M8 4l9 8-9 8' : 'M16 4l-9 8 9 8') + '" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="miter"/></svg>'; };
  st.innerHTML =
    '<div class="st-pics" aria-hidden="true"><div class="st-pic"></div><div class="st-pic"></div></div><div class="st-shade"></div><div class="st-grain"></div>' +
    '<section class="st-slide" aria-live="polite"></section>' +
    '<header class="st-top"><a class="st-back" href="' + TITLE_URL + '">‹ <span class="long">Back to the </span>title</a><div class="st-where"></div>' +
      '<button class="st-mbtn" type="button" data-menu aria-haspopup="dialog"><i aria-hidden="true"></i><span>Chapters</span></button></header>' +
    '<div class="st-prog" aria-hidden="true"><i class="fill"></i></div>' +
    '<nav class="st-nav" aria-label="Story"><span class="st-count"></span><button type="button" data-prev aria-label="Back">' + arrow(-1) + '</button>' +
      '<button type="button" data-next aria-label="Next">' + arrow(1) + '</button></nav>' +
    '<div class="st-toast" role="status"><span></span><button type="button" data-restart>Start over</button></div>' +
    '<div class="st-veil" data-close></div>' +
    '<aside class="st-drawer" role="dialog" aria-modal="true" aria-labelledby="st-dr-h"><button type="button" class="st-x" data-close aria-label="Close">×</button>' +
      '<div class="kick"></div><h2 id="st-dr-h">Read more</h2><div class="body"></div></aside>' +
    '<div class="st-menu" role="dialog" aria-modal="true" aria-labelledby="st-mn-h"><div class="box"><button type="button" class="st-x" data-close aria-label="Close">×</button>' +
      '<h2 id="st-mn-h">Chapters</h2><ol>' + CHAPTERS.map(function (ch, c) {
        return '<li data-c="' + c + '" style="--w:' + WCOL[worldOf(ch)] + '"><button type="button" data-jump="' + c + '"><span class="n">' + two(c + 1) + '</span>' +
          '<span class="t">' + esc(ch.title) + (ch.kicker ? '<span class="k">' + esc(ch.kicker) + '</span>' : '') + '</span></button></li>';
      }).join('') +
      '<li style="--w:' + WCOL.equinox + '"><button type="button" data-jump="end"><span class="n">▶</span><span class="t">The end<span class="k">Play Persona 3: Equinox</span></span></button></li>' +
      '</ol><div class="foot"><button type="button" data-restart>Start over</button><a href="' + TITLE_URL + '">Back to the title</a></div></div></div>';

  var slide = st.querySelector('.st-slide'), where = st.querySelector('.st-where'), count = st.querySelector('.st-count');
  var fill = st.querySelector('.st-prog .fill'), prog = st.querySelector('.st-prog');
  var bPrev = st.querySelector('[data-prev]'), bNext = st.querySelector('[data-next]');
  var drawer = st.querySelector('.st-drawer'), menu = st.querySelector('.st-menu'), toast = st.querySelector('.st-toast');
  var layers = [].slice.call(st.querySelectorAll('.st-pic'));
  chStart.forEach(function (at, c) {
    var t = document.createElement('i');
    t.className = 'tick'; t.style.left = (N > 1 ? at / (N - 1) * 100 : 0) + '%'; t.dataset.at = at;
    prog.appendChild(t);
  });
  var ticks = [].slice.call(prog.querySelectorAll('.tick'));

  /* ── Pictures ── */
  var front = 0, picToken = 0, shownSrc = null;
  function showPic(art, i, ghost) {
    var src = hasSrc(art) ? art.src : null, focus = (art && art.focus) || '50% 50%';
    var key = src ? src + '|' + focus : 'none|' + ghost;
    if (key === shownSrc) return;             // same picture: keep it drifting
    shownSrc = key;
    var tok = ++picToken, next = layers[front ^ 1], prev = layers[front];
    next.className = 'st-pic'; next.innerHTML = ''; next.dataset.ghost = ghost || '';
    next.style.setProperty('--focus', focus);
    next.style.setProperty('--kx', ((i * 37) % 5 - 2) * 0.9 + '%');
    next.style.setProperty('--ky', ((i * 53) % 3 - 1) * 1.1 + '%');
    function swap() {
      if (tok !== picToken) return;
      next.classList.add('on'); prev.classList.remove('on'); front ^= 1;
    }
    if (!src) { next.classList.add('none'); swap(); return; }
    var img = new Image(), done = false;
    img.alt = ''; img.decoding = 'async';
    function go() { if (done) return; done = true; swap(); }
    img.onload = go;
    img.onerror = function () { if (tok !== picToken) return; img.remove(); next.classList.add('none'); go(); };
    img.src = src;
    next.appendChild(img);
    if (img.complete && img.naturalWidth) go(); else setTimeout(go, 700);
  }
  var preloaded = {};
  function preload(i) {
    for (var j = i + 1; j <= i + 3 && j < N; j++) {
      var s = slides[j], list = [];
      if (hasSrc(s.art)) list.push(s.art.src);
      if (s.sc && s.sc.cards) s.sc.cards.forEach(function (cd) { if (hasSrc(cd.art)) list.push(cd.art.src); });
      list.forEach(function (u) { if (!preloaded[u]) { preloaded[u] = 1; var im = new Image(); im.decoding = 'async'; im.src = u; } });
    }
  }

  /* ── One slide ── */
  function screenHtml(s) {
    var sc = s.sc, h = '';
    if (sc.kind === 'cards' && sc.cards && sc.cards.length) {
      h += '<div class="st-cards">' + sc.cards.map(function (cd, k) {
        var a = cd.art || {};
        return '<button type="button" class="st-card" style="--k:' + k + ';--focus:' + esc(a.focus || '50% 30%') + '" aria-pressed="false" aria-label="' + esc(cd.name) + '">' +
          '<span class="in"><span class="face front' + (hasSrc(a) ? '' : ' blank') + '">' + (hasSrc(a) ? '<img src="' + esc(a.src) + '" alt="" decoding="async">' : '') +
          '<span class="nm">' + esc(cd.name) + '</span><span class="flip" aria-hidden="true">' + (TOUCH ? 'Tap' : 'Flip') + '</span></span>' +
          '<span class="face back"><b>' + esc(cd.name) + '</b><span>' + fmt(cd.line) + '</span></span></span></button>';
      }).join('') + '</div>';
    }
    h += '<div class="st-cap"><span class="tag">' + esc(s.ch.title) + '</span><div class="plate"><p>' + fmt(sc.text) + '</p>' +
      (sc.more && paras(sc.more) ? '<button type="button" class="st-more" data-more>Read more</button>' : '') + '</div></div>';
    if (DEBUG) {
      var a = sc.art || {};
      h += '<div class="st-dbg">' + esc(s.ch.id + ' / ' + (sc.id || '?')) + (a.src ? '\nsrc: ' + esc(a.src) + (a.focus ? ' @ ' + esc(a.focus) : '') : '\nsrc: (none)') +
        (a.want ? '\nwant: ' + esc(a.want) : '') + (a.hints ? '\nhints: ' + esc(typeof a.hints === 'string' ? a.hints : JSON.stringify(a.hints)) : '') + '</div>';
    }
    return h;
  }
  function titleHtml(s) {
    return '<div class="st-tc"><span class="slash" aria-hidden="true"></span><span class="num" aria-hidden="true">' + two(s.c + 1) + '</span>' +
      (s.ch.kicker ? '<span class="kick">' + esc(s.ch.kicker) + '</span>' : '') + '<h1>' + esc(s.ch.title) + '</h1>' +
      '<div class="go">' + (s.c === 0 ? (TOUCH ? 'Tap or swipe to begin' : 'Click or press → to begin') : (TOUCH ? 'Tap to go on' : 'Click or press → to go on')) + '</div></div>';
  }
  function endHtml() {
    return '<div class="st-end"><h1>' + esc(END.title || 'Your turn.') + '</h1>' + (END.text ? '<p>' + fmt(END.text) + '</p>' : '') +
      '<a class="st-play" href="' + PLAY_URL + '">Play Persona 3: Equinox</a>' +
      '<div class="quiet"><button type="button" data-restart>Watch again</button><button type="button" data-menu>Chapters</button><a href="' + TITLE_URL + '">Back to the title</a></div></div>';
  }

  var i = 0;
  function paint() {
    var s = slides[i];
    st.dataset.world = s.w; st.dataset.mode = s.type;
    showPic(s.art, i, s.type === 'end' ? 'Equinox' : (s.ch.title || ''));
    slide.classList.remove('in');
    slide.innerHTML = s.type === 'title' ? titleHtml(s) : s.type === 'end' ? endHtml() : screenHtml(s);
    void slide.offsetWidth;
    slide.classList.add('in');
    measure();
    where.innerHTML = s.type === 'end' ? '<b>The end</b>' : '<b>Chapter ' + (s.c + 1) + '</b>' + esc(s.ch.title);
    count.textContent = (i + 1) + ' / ' + N;
    fill.style.width = (N > 1 ? i / (N - 1) * 100 : 100) + '%';
    ticks.forEach(function (t) { t.classList.toggle('done', i >= +t.dataset.at); });
    [].forEach.call(menu.querySelectorAll('li'), function (li) { li.classList.toggle('cur', s.type !== 'end' && +li.dataset.c === s.c && li.dataset.c != null); });
    bPrev.disabled = i === 0;
    bNext.disabled = i === N - 1;
    preload(i);
    lsSet({ v: 1, ch: s.type === 'end' ? 'end' : s.ch.id, sc: s.id, i: i, at: Date.now() });
    if (s.type === 'end') { var p = slide.querySelector('.st-play'); if (p) setTimeout(function () { if (slides[i].type === 'end') p.focus({ preventScroll: true }); }, 600); }
  }
  function measure() {
    var cap = slide.querySelector('.st-cap');
    if (cap) st.style.setProperty('--cap-h', cap.offsetHeight + 'px');
  }
  function go(n) {
    n = Math.max(0, Math.min(N - 1, n));
    if (n === i && slide.innerHTML) return;
    i = n; hideToast(); paint();
  }
  function next() { if (i < N - 1) go(i + 1); }
  function prev() { if (i > 0) go(i - 1); }

  /* ── Drawer and menu ── */
  var opener = null;
  function openDrawer(btn) {
    var s = slides[i]; if (!s.sc || !s.sc.more) return;
    opener = btn || document.activeElement;
    drawer.querySelector('.kick').textContent = 'Chapter ' + (s.c + 1) + ' · ' + (s.ch.title || '');
    drawer.querySelector('.body').innerHTML = paras(s.sc.more);
    drawer.scrollTop = 0;
    st.classList.add('drawer');
    setTimeout(function () { drawer.querySelector('.st-x').focus({ preventScroll: true }); }, 30);
  }
  function openMenu(btn) {
    opener = btn || document.activeElement;
    st.classList.remove('drawer'); st.classList.add('menu');
    var cur = menu.querySelector('li.cur button') || menu.querySelector('li button');
    setTimeout(function () { if (cur) cur.focus({ preventScroll: true }); }, 30);
  }
  function overlay() { return st.classList.contains('drawer') || st.classList.contains('menu'); }
  function closeAll() {
    if (!overlay()) return;
    st.classList.remove('drawer', 'menu');
    if (opener && document.contains(opener)) opener.focus({ preventScroll: true }); else bNext.focus({ preventScroll: true });
    opener = null;
  }

  /* ── Toast ── */
  var toastT = 0;
  function showToast(msg) {
    toast.querySelector('span').textContent = msg; toast.classList.add('on');
    clearTimeout(toastT); toastT = setTimeout(hideToast, 7000);
  }
  function hideToast() { toast.classList.remove('on'); }

  /* ── Input ── */
  var swipedAt = 0;
  st.addEventListener('click', function (e) {
    var t = e.target;
    var b = t.closest('button, a');
    if (b) {
      if (b.hasAttribute('data-next')) next();
      else if (b.hasAttribute('data-prev')) prev();
      else if (b.hasAttribute('data-more')) openDrawer(b);
      else if (b.hasAttribute('data-menu')) openMenu(b);
      else if (b.hasAttribute('data-restart')) { closeAll(); go(0); bNext.focus({ preventScroll: true }); }
      else if (b.dataset.jump != null) { st.classList.remove('drawer', 'menu'); opener = null; go(b.dataset.jump === 'end' ? N - 1 : chStart[+b.dataset.jump]); bNext.focus({ preventScroll: true }); }
      else if (b.hasAttribute('data-close')) closeAll();
      else if (b.classList.contains('st-card')) { var o = b.classList.toggle('open'); b.setAttribute('aria-pressed', o ? 'true' : 'false'); }
      return;
    }
    if (t.closest('[data-close]')) { closeAll(); return; }
    if (overlay() || Date.now() - swipedAt < 400) return;
    if (t.closest('.st-drawer, .st-menu, .st-toast, .st-top, .st-prog, .st-nav, .st-cards')) return;
    if (window.getSelection && String(window.getSelection())) return;
    next();
  });
  var sx = 0, sy = 0, sOk = false;
  st.addEventListener('touchstart', function (e) {
    var tt = e.touches[0];
    sOk = e.touches.length === 1 && !overlay() && !e.target.closest('.st-cards, .st-drawer, .st-menu');
    sx = tt.clientX; sy = tt.clientY;
  }, { passive: true });
  st.addEventListener('touchend', function (e) {
    if (!sOk) return; sOk = false;
    var tt = e.changedTouches[0], dx = tt.clientX - sx, dy = tt.clientY - sy;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) { swipedAt = Date.now(); if (dx < 0) next(); else prev(); }
  }, { passive: true });
  document.addEventListener('keydown', function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    var k = e.key;
    if (k === 'Escape') { if (overlay()) { e.preventDefault(); closeAll(); } return; }
    if (overlay()) return;
    var a = document.activeElement, onCtl = a && a !== document.body && a.matches && a.matches('button, a');
    if (k === 'ArrowRight' || k === 'PageDown') { e.preventDefault(); next(); }
    else if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); prev(); }
    else if (k === ' ' || k === 'Spacebar') { if (onCtl && !a.matches('[data-next], [data-prev]')) return; e.preventDefault(); if (e.shiftKey) prev(); else next(); }
    else if (k === 'Home') { e.preventDefault(); go(0); }
    else if (k === 'End') { e.preventDefault(); go(N - 1); }
  });
  var rz = 0;
  window.addEventListener('resize', function () { cancelAnimationFrame(rz); rz = requestAnimationFrame(measure); });

  /* ── Start: ?at=, else the saved place, else the beginning ── */
  function find(ch, sc) {
    for (var j = 0; j < N; j++) {
      var s = slides[j];
      if (sc != null && (s.type === 'end' ? 'end' : s.ch.id) === ch && s.id === sc) return j;
    }
    for (j = 0; j < N; j++) if (slides[j].type === 'title' && slides[j].ch.id === ch) return j;
    return -1;
  }
  var start = 0, welcome = false, m = /[?&]at=([^&]+)/.exec(location.search);
  if (m) {
    var want = decodeURIComponent(m[1]);
    for (var j = 0; j < N; j++) if ((slides[j].type === 'screen' && slides[j].id === want) || (slides[j].type === 'title' && slides[j].ch.id === want)) { start = j; break; }
  } else {
    var pos = lsGet();
    if (pos && pos.v === 1 && pos.sc !== 'end') {
      var f = find(pos.ch, pos.sc);
      if (f < 0 && typeof pos.i === 'number') f = Math.min(pos.i, N - 2);
      if (f > 0) { start = f; welcome = true; }
    }
  }
  i = start; paint();
  if (welcome) {
    var s0 = slides[i];
    showToast('Welcome back. Picking up in chapter ' + (s0.c + 1) + ', ' + (s0.ch.title || '') + '.');
  }
  window.EqxStory = { go: go, next: next, prev: prev, at: function () { return i; }, slides: function () { return slides.length; } };   // for checks
})();
