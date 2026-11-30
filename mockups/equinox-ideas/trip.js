/* Persona 3: Equinox · trips and special events (demos 102-109, Nov 29 2026). DESIGN MOCKUP ONLY, not wired to the game.
   Shared helpers for the trip-*.html pages (with trip.css): one generation counter so a restart cancels every timer and loop,
   crossfading backdrops, a talk-box scene player (lines, choices, a standing portrait, a slot tag), title cards, the day planner
   (pick a place per slot, then who to spend it with, then a short montage of the day), toasts and flashes.
   Lines: { t, who, m (mood), name, bg, k (slot tag), stand: { id, m, l }, red, fx: 'shake' | 'flash' | 'redflash', pick: [{ t, go: [lines], fn }] }
   or a function (run, then go on). No audio. Reduced motion: timers shortened, typing instant.
   Art batch 211 (Nov 30): card(F, { …, art: url }) lays Kat's title-card picture behind the card (class .art, styled by the page);
   a planner place may carry icon: url (her day-plan badge, class .ic, styled by the page). */
window.Trip = (function () {
  var P = '../../assets/femc/portraits/', B = '../../assets/femc/bg/';
  var RM = window.matchMedia('(prefers-reduced-motion: reduce)');
  var NAMES = { solar: 'Solar', haechan: 'Haechan', jungwon: 'Jungwon', minji: 'Minji', yunjin: 'Yunjin', hanni: 'Hanni', hyein: 'Hyein', jihoon: 'Jihoon',
    yukari: 'Yukari', junpei: 'Junpei', fuuka: 'Fuuka', aigis: 'Aigis', akihiko: 'Akihiko', mitsuru: 'Mitsuru', ken: 'Ken', koromaru: 'Koromaru', shinjiro: 'Shinjiro' };
  var MOODS = ['flustered', 'happy', 'neutral', 'sad', 'serious', 'surprised'];
  var EXTRA = { haechan: ['smirk', 'angry', 'blushing', 'serious', 'slight-surprise'], akihiko: ['blushing', 'competitive', 'earnest'] };
  function face(id, m) { if (MOODS.indexOf(m) < 0 && (EXTRA[id] || []).indexOf(m) < 0) m = 'neutral'; return P + id + '-equinox/' + m + '.webp'; }
  function bg(n) { return B + n + '.webp'; }
  var gen = 0, T = [];
  function later(ms, fn) { var g = gen; T.push(setTimeout(function () { if (g === gen) fn(); }, RM.matches ? Math.min(ms, 150) : ms)); }
  function loop(fn) {
    var g = gen, last = performance.now();
    requestAnimationFrame(function f(t) { if (g !== gen) return; var dt = Math.min(0.05, Math.max(0, (t - last) / 1000)); last = t; if (fn(dt, t) !== false) requestAnimationFrame(f); });
  }
  function alive(g) { return g === gen; }
  function now() { return gen; }
  function el(tag, cls, html, parent) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; if (parent) parent.appendChild(e); return e; }
  function dyn(F, cls, html) { return el('div', 'dyn ' + (cls || ''), html, F); }
  function clear(F) { gen++; T.forEach(clearTimeout); T = []; F.querySelectorAll('.dyn').forEach(function (n) { n.remove(); }); F.classList.remove('shake'); }
  function init(F) { if (!F.querySelector('.redwash')) el('i', 'redwash', null, F); }
  function setBg(F, name, filter) {
    var cur = F.querySelectorAll('.bgl');
    var n = el('i', 'bgl'); n.style.backgroundImage = 'url(' + bg(name) + ')'; if (filter) n.style.filter = filter;
    F.insertBefore(n, F.firstChild); void n.offsetWidth; n.classList.add('on');
    cur.forEach(function (c) { c.classList.remove('on'); setTimeout(function () { c.remove(); }, 900); });
  }
  function fx(F, k) {
    if (k === 'shake') { F.classList.remove('shake'); void F.offsetWidth; F.classList.add('shake'); }
    if (k === 'flash' || k === 'redflash') { var f = dyn(F, 'tflash' + (k === 'redflash' ? ' red' : '')); setTimeout(function () { f.remove(); }, 600); }
  }
  function toast(F, t, dim) { var n = dyn(F, 'ttoast' + (dim ? ' dim' : ''), t); setTimeout(function () { n.remove(); }, 1900); }

  // ── the scene player ──
  function scene(F, lines, done) {
    lines = lines.slice();
    var g = gen, i = -1, typing = null, full = '', waiting = false, stand = null, tag = null;
    var box = dyn(F, 'tbox', '<span class="tf"><img alt=""></span><div class="tt"><b></b><p></p><div class="tch"></div></div><i class="tnext">▸</i>');
    var img = box.querySelector('img'), nm = box.querySelector('b'), p = box.querySelector('p'), ch = box.querySelector('.tch');
    function finish() { clearInterval(typing); typing = null; p.textContent = full; showPick(); }
    function type(t) {
      full = t; ch.innerHTML = '';
      if (RM.matches) { p.textContent = t; showPick(); return; }
      var k = 0; p.textContent = '';
      typing = setInterval(function () { if (g !== gen) { clearInterval(typing); return; } k += 2; p.textContent = t.slice(0, k); if (k >= t.length) finish(); }, 22);
    }
    var cur = null;
    function showPick() {
      if (!cur || !cur.pick || ch.childNodes.length) return;
      waiting = true;
      cur.pick.forEach(function (o) {
        var b = el('button', 'fb', null, ch); b.type = 'button'; b.textContent = o.t;
        b.addEventListener('click', function (e) {
          e.stopPropagation(); if (g !== gen) return;
          waiting = false; if (o.fn) o.fn(); if (o.go) Array.prototype.splice.apply(lines, [i + 1, 0].concat(o.go)); next();
        });
      });
      var first = ch.querySelector('button'); if (first) first.focus({ preventScroll: true });
    }
    function next() {
      if (g !== gen) return;
      if (typing) { finish(); return; }
      if (waiting) return;
      i++;
      if (i >= lines.length) { off(); box.remove(); if (stand) stand.remove(); if (tag) tag.remove(); if (done) setTimeout(function () { if (g === gen) done(); }, 0); return; }
      var L = lines[i];
      if (typeof L === 'function') { L(); next(); return; }
      cur = L;
      if (L.bg) setBg(F, L.bg, L.filter);
      if (L.fx) fx(F, L.fx);
      if ('k' in L) { if (tag) tag.remove(); tag = L.k ? dyn(F, 'tslot', L.k) : null; }
      if ('stand' in L) {
        if (stand) stand.remove(); stand = null;
        if (L.stand) { stand = el('img', 'dyn stand' + (L.stand.l ? ' l' : '')); stand.alt = ''; stand.src = face(L.stand.id, L.stand.m); F.appendChild(stand); }
      }
      if (L.t == null && !L.pick) { next(); return; }
      box.className = 'dyn tbox' + (L.who ? '' : ' nar') + (L.who === 'solar' ? ' me' : '') + (L.red ? ' red' : '');
      if (L.who) { img.src = face(L.who, L.m); nm.textContent = L.name || NAMES[L.who] || L.who; } else nm.textContent = '';
      type(L.t || '');
      if (L.auto) later(L.auto, function () { if (cur === L) next(); });
    }
    function onClick(e) { if (g !== gen) { off(); return; } if (e.target.closest('button') || e.target.closest('.ctrl')) return; next(); }
    function onKey(e) { if (g !== gen) { off(); return; } if ((e.key === 'Enter' || e.key === ' ') && !e.target.closest('button')) { e.preventDefault(); next(); } }
    function off() { F.removeEventListener('click', onClick); F.removeEventListener('keydown', onKey); }
    F.addEventListener('click', onClick); F.addEventListener('keydown', onKey);
    next();
  }

  // ── title card ──
  function card(F, o, done, ms) {
    var g = gen;
    var c = dyn(F, 'tcard', '<span class="k">' + (o.k || '') + '</span><h3>' + o.t + '</h3>' + (o.p ? '<p>' + o.p + '</p>' : '') + '<i class="bar"></i>');
    if (o.art) { c.classList.add('art'); c.style.backgroundImage = 'url(' + o.art + ')'; }
    var went = false;
    function go() { if (went || g !== gen) return; went = true; c.remove(); if (done) setTimeout(function () { if (g === gen) done(); }, 0); }
    c.addEventListener('click', go);
    later(ms || 2200, go);
  }

  // ── the day planner ──
  // cfg: { title, sub, slots: [{ k, q, places: [{ n, s, bg, who: [ids], lines: { <id> | _: line }, m }] }], alone, each }
  // each(pick, k): optional, called as each montage line starts (art batch 210: the school trip's walk-in)
  function planner(F, cfg, done) {
    var g = gen, si = 0, plan = [];
    var pl = dyn(F, 'plan');
    function paint() {
      if (g !== gen) return;
      var s = cfg.slots[si], pick = plan[si] || {};
      var chips = cfg.slots.map(function (x, k) {
        var d = plan[k], f = d && d.who ? '<i style="background-image:url(' + face(d.who, 'happy') + ')"></i>' : '';
        return '<span class="chip' + (k === si ? ' on' : '') + (d && d.place ? ' done' : '') + '">' + f + x.k + (d && d.place ? ' · ' + d.place.n : '') + '</span>';
      }).join('');
      var places = s.places.map(function (p, k) {
        return '<button type="button" class="pl' + (pick.place === p ? ' on' : '') + '" data-p="' + k + '"><img src="' + bg(p.bg) + '" alt="">' + (p.icon ? '<i class="ic" style="background-image:url(' + p.icon + ')"></i>' : '') + '<span>' + p.n + (p.s ? '<small>' + p.s + '</small>' : '') + '</span></button>';
      }).join('');
      var who = '';
      if (pick.place) {
        who = pick.place.who.map(function (id, k) {
          return '<button type="button" class="wb' + (pick.who === id ? ' on' : '') + '" data-w="' + id + '" style="animation-delay:' + (k * 50) + 'ms"><i style="background-image:url(' + face(id, 'happy') + ')"></i>' + NAMES[id] + '</button>';
        }).join('') + (cfg.alone === false ? '' : '<button type="button" class="wb alone' + (pick.who === '' ? ' on' : '') + '" data-w=""><i>…</i>On her own</button>');
      }
      var last = si === cfg.slots.length - 1, ready = pick.place && pick.who != null;
      pl.innerHTML = '<div class="ph"><h3>' + cfg.title + '</h3><em>' + (cfg.sub || '') + '</em></div><div class="chips">' + chips + '</div>' +
        '<p class="q">' + (s.q || 'Where to?') + '<small>' + s.k + '</small></p><div class="places">' + places + '</div>' +
        '<div class="who">' + (pick.place ? who : '<span class="q" style="color:var(--ash);font-size:2cqh">Pick a place to see who wants to come.</span>') + '</div>' +
        '<div class="foot">' + (si ? '<button type="button" class="fb ghost" data-back>‹ Back</button>' : '') +
        '<button type="button" class="fb" data-next' + (ready ? '' : ' disabled') + '>' + (last ? 'Set off ›' : 'Next slot ›') + '</button></div>';
    }
    pl.addEventListener('click', function (e) {
      if (g !== gen) return;
      var b = e.target.closest('button'); if (!b) return;
      var cur = plan[si] || (plan[si] = {});
      if (b.dataset.p != null) { var np = cfg.slots[si].places[+b.dataset.p]; if (cur.place !== np) { cur.place = np; cur.who = null; } }
      else if (b.dataset.w != null) cur.who = b.dataset.w;
      else if (b.hasAttribute('data-back')) si--;
      else if (b.hasAttribute('data-next')) {
        if (si < cfg.slots.length - 1) si++;
        else { pl.remove(); setTimeout(function () { if (g === gen) montage(); }, 0); return; }
      }
      paint();
    });
    function montage() {
      var L = [];
      plan.forEach(function (d, k) {
        var s = cfg.slots[k], p = d.place, line = (p.lines && (p.lines[d.who] || p.lines._)) || '';
        if (cfg.each) L.push(function () { cfg.each(d, k); });
        if (d.who) L.push({ bg: p.bg, k: s.k + '<small>' + p.n + '</small>', stand: { id: d.who, m: p.m || 'happy' }, who: d.who, m: p.m || 'happy', t: line });
        else L.push({ bg: p.bg, k: s.k + '<small>' + p.n + '</small>', stand: null, t: (p.lines && p.lines['']) || 'Solar takes it in on her own, slowly, and nobody hurries her.' });
      });
      scene(F, L, function () { if (done) done(plan.map(function (d, k) { return { slot: cfg.slots[k].k, place: d.place.n, who: d.who }; })); });
    }
    paint();
  }

  return { RM: RM, NAMES: NAMES, face: face, bg: bg, later: later, loop: loop, alive: alive, now: now, el: el, dyn: dyn, clear: clear, init: init,
    setBg: setBg, fx: fx, toast: toast, scene: scene, card: card, planner: planner };
})();
