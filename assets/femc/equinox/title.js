/* Persona 3: Equinox · the title page (femc-equinox.html; build batch 1, Nov 15 2026).
   The Equilux title from the approved mockup (mockups/equinox-ui/equilux.html, screen A): a 12-hour clock whose hand ticks
   once a second and splits the bone day from the red-black night; any pointer movement, touch or key brings the night over
   the whole screen (dusk) until six seconds of rest.
   Menu: Continue (once an Equinox save exists) · Load (once a slot is signed; Dec 31 2026) · New Game · Import from Solstice · The Story So Far (the recap) · Back to Solstice.
     New Game   → a fresh start (nothing carried over).
     Import     → FemcEquinoxImport.slots() (Solstice's autosave and slots, read only); a finished year can be picked; its
                  preview is FemcEquinoxImport.read(key) (looks, leftover Velvet Plumes, album, finished epilogues).
     Continue   → femc-equinox-game.html?go=continue (the Equinox autosave, 'kg-femc-equinox').
     Load       → the signed slots ('kg-femc-equinox-slot1' to 10, read only here); a pick asks first, then opens
                  femc-equinox-game.html?go=load&slot=N (config.js titleScreen: the engine's own loadSlot).
   New Game and Import write the starting point to localStorage 'kg-femc-equinox-start' = { v: 1, at, fresh: true } or
   { v: 1, at, from: { slot, savedAt }, import: <read() result> }, then open femc-equinox-game.html?go=new, which starts the
   year from it (config.js: newGame, FemcEquinoxImport.apply, the eqx-from-* flags) and deletes it. Solstice's keys are never
   written. Starting over when an Equinox autosave exists asks first (the ten slots stay).
   Keys: ↑↓ move, Enter / ✕ press, Esc / ○ back (pad.js turns the controller into these keys and clicks the focused button
   on ✕). Reduced motion: no ticking, no sweep. */
(function () {
  'use strict';
  var START_KEY = 'kg-femc-equinox-start';
  var IM = window.FemcEquinoxImport;
  var REDUCED = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var T = document.querySelector('.f-title'), menu = T.querySelector('[data-menu]'), plate = T.querySelector('.t-plate');
  var panel = T.querySelector('[data-panel]'), card = panel.querySelector('.eq-card'), hint = T.querySelector('[data-hint]');
  var SIN = function (d) { return Math.sin(d * Math.PI / 180); }, COS = function (d) { return Math.cos(d * Math.PI / 180); };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function retrigger(el, cls) { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }
  function start() { try { return JSON.parse(lsGet(START_KEY) || 'null'); } catch (e) { return null; } }
  // The Equinox autosave (the engine's save: femc-equinox-game.html, config.js key 'kg-femc-equinox').
  var GAME = '../p3equinox/femc-equinox-game.html', SAVE_KEY = 'kg-femc-equinox';
  function hasSave() { try { var s = JSON.parse(lsGet(SAVE_KEY) || 'null'); return !!(s && s.started); } catch (e) { return false; } }

  // The ten slots (core.js saveSlot: { at, label, state }), the signed ones only.
  function readSlot(n) { try { var x = JSON.parse(lsGet(SAVE_KEY + '-slot' + n) || 'null'); return x && x.state && x.state.v ? x : null; } catch (e) { return null; } }
  function slotList() { var out = []; for (var n = 1; n <= 10; n++) { var x = readSlot(n); if (x) out.push({ n: n, at: x.at, label: x.label || '' }); } return out; }

  /* ── Sound (Nov 23 2026, Kat: the title had none). Menu sounds are Solstice's (entrance-sounds.js, as femc-mode.js plays them);
     the title song loops at the game's music volume. Both follow the shared settings ('kg-femc-revamp-settings': music 0-100,
     sfx on / off) and the Sound badge's 'kg-femc-sound' = 'off'. Browsers block audio until the first click or key, so the song
     starts then. Leaving the page fades it out first. TITLE_SONG is any file in assets/femc/music/ (no .mp3). */
  var TITLE_SONG = 'dream-of-butterfly';
  function prefs() { try { return JSON.parse(lsGet('kg-femc-revamp-settings') || '{}') || {}; } catch (e) { return {}; } }
  function soundOff() { return lsGet('kg-femc-sound') === 'off'; }
  var sfxReady = null;
  function sfx(name) {
    if (soundOff() || prefs().sfx === false) return;
    if (!sfxReady) sfxReady = new Promise(function (res) {
      if (window.EntranceSounds) return res();
      var sc = document.createElement('script'); sc.src = 'entrance-sounds.js?v=22'; sc.onload = sc.onerror = function () { res(); }; document.head.appendChild(sc);
    });
    sfxReady.then(function () { try { window.EntranceSounds && window.EntranceSounds.home(name, { force: true }); } catch (e) {} });
  }
  var song = null;
  function musicVol() { var m = prefs().music; m = m == null ? 60 : +m; return Math.max(0, Math.min(100, m)) / 100 * 0.5; }
  function startSong() {
    if (soundOff() || !musicVol()) return;
    if (!song) { song = new Audio('assets/femc/music/' + TITLE_SONG + '.mp3'); song.loop = true; song.volume = 0; }
    if (!song.paused) return;
    song.play().then(function () { fadeSong(musicVol(), 1600); }).catch(function () {});
  }
  function fadeSong(to, ms, done) {
    if (!song) { if (done) done(); return; }
    clearInterval(song._f); var step = (to - song.volume) / Math.max(1, ms / 50);
    song._f = setInterval(function () {
      var v = song.volume + step;
      if ((step >= 0 && v >= to) || (step < 0 && v <= to)) { song.volume = Math.max(0, Math.min(1, to)); clearInterval(song._f); if (done) done(); }
      else song.volume = Math.max(0, Math.min(1, v));
    }, 50);
  }
  function leave(url) { if (song && !song.paused) fadeSong(0, 450, function () { location.href = url; }); else setTimeout(function () { location.href = url; }, 120); }
  startSong();
  ['pointerdown', 'keydown', 'touchstart'].forEach(function (ev) { document.addEventListener(ev, startSong, { passive: true }); });
  document.addEventListener('visibilitychange', function () { if (song) { if (document.hidden) song.pause(); else startSong(); } });

  /* ── The clock face, logos and drifting specks (drawn in code: no art files) ── */
  [].forEach.call(T.querySelectorAll('[data-logo]'), function (l) {
    l.innerHTML = '<span class="kick">Persona 3</span><span class="eq">' + 'EQUINOX'.split('').map(function (c, k) { return '<span style="--k:' + k + '">' + c + '</span>'; }).join('') + '</span><span class="tag">Day equals night</span>';
  });
  var f12 = '<svg viewBox="0 0 200 200" aria-hidden="true"><circle class="r1" cx="100" cy="100" r="98"/><circle class="r2" cx="100" cy="100" r="88"/><circle class="dash" cx="100" cy="100" r="70"/>';
  for (var m = 0; m < 60; m++) { var r1 = m % 5 ? 93 : 89; f12 += '<line class="m' + (m % 15 ? '' : ' M') + '" x1="' + (100 + r1 * SIN(m * 6)).toFixed(1) + '" y1="' + (100 - r1 * COS(m * 6)).toFixed(1) + '" x2="' + (100 + 97 * SIN(m * 6)).toFixed(1) + '" y2="' + (100 - 97 * COS(m * 6)).toFixed(1) + '"/>'; }
  f12 += '<text x="100" y="80">XII</text><text x="120" y="100">III</text><text x="100" y="120">VI</text><text x="80" y="100">IX</text></svg>';
  /* Art batch 1 (Nov 15 2026): Kat's covers behind the day and night layers and her clock face in the drawn face (title.css
     .art-covers / .art-clock). ?art=0 (or ART below set false) shows the all-code title as before. */
  var ART = { covers: true, clock: true };
  if (/[?&]art=0\b/.test(location.search)) ART = { covers: false, clock: false };
  T.classList.toggle('art-covers', ART.covers); T.classList.toggle('art-clock', ART.clock);
  [].forEach.call(T.querySelectorAll('.face12'), function (f) { f.innerHTML = (ART.clock ? '<img class="cf" src="assets/femc/equinox/art/clockface.webp?v=1" alt="" aria-hidden="true">' : '') + f12; });
  var sp = ''; for (var i = 0; i < 14; i++) sp += '<i style="left:' + (4 + i * 7) + 'cqw;animation-delay:' + (-i * .67).toFixed(2) + 's;animation-duration:' + (7 + i % 4 * 1.5) + 's"></i>';
  T.querySelector('.specks').innerHTML = sp;

  /* ── The ticking hand and dusk ── */
  var hand = 30, idle = null;
  // A worn title theme can change the clock (the theme block at the end sets these before the first tick):
  // STOP = the hand stays on twelve and only strains against it each second (the Thirteenth Hour); ARC = the 22 arcana
  // numerals, the one under the hand lit (Every Card Face Up).
  var STOP = false, ARC = null;
  function setHand(v, how) { T.style.transition = how || ''; T.style.setProperty('--hand', v + 'deg'); }
  function arcLight() {
    if (!ARC) return;
    var k = Math.round((((hand % 360) + 360) % 360) / 360 * 22) % 22;
    [].forEach.call(ARC, function (svg) { [].forEach.call(svg.querySelectorAll('text'), function (t, i) { t.classList.toggle('on', i === k); }); });
  }
  if (!REDUCED) { setHand(hand - 330, 'none'); void T.offsetWidth; setHand(hand, '--hand 1.8s cubic-bezier(.16, .84, .24, 1)'); setTimeout(function () { T.style.transition = ''; }, 1850); }
  setInterval(function () {
    if (T.classList.contains('dusk') || document.hidden || REDUCED) return;
    if (STOP) { setHand(hand + 2.5, '--hand .09s ease-out'); setTimeout(function () { setHand(hand, '--hand .5s cubic-bezier(.3, 1.9, .45, 1)'); }, 110); }
    else { hand += 6; setHand(hand); arcLight(); }
    T.classList.add('tock'); setTimeout(function () { T.classList.remove('tock'); }, 120);
  }, 1000);
  function dusk(on) {
    if (on && !T.classList.contains('dusk')) { T.classList.add('dusk'); [].forEach.call(T.querySelectorAll('.dring'), function (r) { retrigger(r, 'go'); }); }
    if (!on) T.classList.remove('dusk');
    clearTimeout(idle);
    if (on) idle = setTimeout(function () { if (panel.hidden) dusk(false); else dusk(true); }, 6000);
  }
  ['pointermove', 'pointerdown', 'touchstart'].forEach(function (ev) { T.addEventListener(ev, function () { dusk(true); }, { passive: true }); });

  /* ── The menu ── */
  var ITEMS = [
    { id: 'continue', label: 'Continue', hide: function () { return !hasSave(); } },
    { id: 'load', label: 'Load', hide: function () { return !slotList().length; } },
    { id: 'new', label: 'New Game' },
    { id: 'import', label: 'Import from Solstice' },
    { id: 'story', label: 'The Story So Far' },   // Dec 1 2026: the recap pages (../p3equinox/femc-equinox-story.html)
    { id: 'back', label: 'Back to Solstice' }
  ];
  function paintMenu(focusId) {
    menu.innerHTML = ITEMS.filter(function (it) { return !(it.hide && it.hide()); }).map(function (it, k) {
      var off = it.off && it.off();
      return '<li style="--i:' + k + '" data-i="' + k + '"><button class="it" type="button" data-go="' + it.id + '"' + (off ? ' disabled' : '') + '>' +
        '<i class="sl" aria-hidden="true"></i><i class="ol" aria-hidden="true"></i><i class="fx" aria-hidden="true"></i><span class="tx" data-t="' + esc(it.label) + '">' + esc(it.label) + '</span></button></li>';
    }).join('');
    var b = focusId && menu.querySelector('[data-go="' + focusId + '"]:not(:disabled)') || menu.querySelector('.it:not(:disabled)');
    select(b);
    if (b) b.focus({ preventScroll: true });
  }
  function select(btn) {
    [].forEach.call(menu.children, function (li) { li.classList.toggle('sel', !!btn && li.contains(btn)); });
    var li = btn && btn.closest('li'); if (li) plate.style.setProperty('--s', li.dataset.i);
  }
  var lastSel = null;
  menu.addEventListener('focusin', function (e) { var b = e.target.closest('.it'); if (b) { if (lastSel && lastSel !== b) sfx('femc-hover'); lastSel = b; select(b); dusk(true); } });
  menu.addEventListener('pointermove', function (e) { var b = e.target.closest('.it'); if (b && !b.disabled && document.activeElement !== b) b.focus({ preventScroll: true }); });
  menu.addEventListener('click', function (e) {
    var b = e.target.closest('[data-go]'); if (!b || b.disabled) return;
    var li = b.closest('li'); retrigger(li, 'pick'); dusk(true);
    var go = b.dataset.go;
    sfx(go === 'back' ? 'femc-back' : go === 'continue' ? 'femc-on' : 'femc-click');
    if (go === 'new') openNew();
    else if (go === 'load') openLoad();
    else if (go === 'import') openImport();
    else if (go === 'continue') leave(GAME + '?go=continue');
    else if (go === 'story') leave('../p3equinox/femc-equinox-story.html');
    else if (go === 'back') leave('femc-game.html');
  });

  /* ── Panels ── */
  var returnTo = null;
  function openPanel(html, focusSel) {
    returnTo = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.go : null;
    card.innerHTML = html; panel.hidden = false; dusk(true);
    var f = card.querySelector(focusSel || 'button:not(:disabled)'); if (f) f.focus({ preventScroll: true });
  }
  function closePanel() { sfx('femc-back'); panel.hidden = true; lastSel = null; paintMenu(returnTo); }
  panel.addEventListener('click', function (e) {
    if (e.target === panel) return closePanel();
    var b = e.target.closest('button'); if (!b || b.disabled) return;
    var a = b.dataset.act;
    if (a !== 'close') sfx(a === 'begin' || a === 'load-go' ? 'femc-on' : 'femc-click');
    if (a === 'close') closePanel();
    else if (a === 'fresh') { lsSet(START_KEY, JSON.stringify({ v: 1, at: Date.now(), fresh: true })); openSummary(start()); }
    else if (a === 'slot') previewSlot(b.dataset.key);
    else if (a === 'import-list') openImport();
    else if (a === 'load-list') openLoad();
    else if (a === 'load-pick') confirmLoad(+b.dataset.n);
    else if (a === 'load-go') leave(GAME + '?go=load&slot=' + (+b.dataset.n));
    else if (a === 'import-go') doImport(b.dataset.key);
    else if (a === 'begin') leave(GAME + '?go=new');
  });

  var WORLD = { runners: 'Runners', strangers: 'strangers', hoax: 'HOAX', stay: 'Stay', true: 'True' };
  function worlds(list) { return (list || []).map(function (e) { return WORLD[e.world] || e.world; }); }
  function when(t) { if (!t) return ''; var d = new Date(t); return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) + ', ' + d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' }); }
  function stats(im) {
    var c = im.cosmetics || {}, a = im.album || {};
    var album = (a.cg || []).length + (a.posts || []).length + (a.booth || []).length + (a.polaroids || []).length;
    return '<ul class="eq-stats">' +
      '<li><span>Looks</span><b>' + (c.own || []).length + '</b></li>' +
      '<li><span>Velvet Plumes</span><b>' + (im.plumes || 0) + '</b></li>' +
      '<li><span>Album</span><b>' + album + '</b></li>' +
      '<li><span>Epilogues</span><b>' + (im.epilogues || []).length + '</b></li></ul>' +
      ((im.epilogues || []).length ? '<p><small>Finished: ' + esc(worlds(im.epilogues).join(', ')) + '</small></p>' : '');
  }

  function openNew() {
    var s = start();
    openPanel('<span class="kick">New Game</span><h2>Start fresh</h2>' +
      '<p>A new year with nothing carried over from Solstice: no looks, no plumes.</p>' +
      (s ? '<p><small>This replaces the starting point you already set' + (s.import ? ' (your Solstice import)' : '') + '.</small></p>' : '') +
      '<div class="eq-acts"><button type="button" class="eq-btn main" data-act="fresh">Start fresh</button><button type="button" class="eq-btn" data-act="close">Back</button></div>');
  }

  function slotName(n) { return 'Slot ' + (n < 10 ? '0' : '') + n; }
  function openLoad() {
    var list = slotList().sort(function (a, b) { return b.at - a.at; }), newest = list[0]; // newest first
    openPanel('<span class="kick">Load</span><h2>Pick a save</h2><div class="eq-list">' + (list.map(function (s) {
      return '<button type="button" class="eq-row" data-act="load-pick" data-n="' + s.n + '"><b>' + slotName(s.n) + (s.label ? ' · ' + esc(s.label) : '') + '</b><em>' + (s === newest ? 'Newest' : '') + '</em>' +
        '<span>Saved ' + esc(when(s.at)) + '</span></button>';
    }).join('') || '<div class="eq-empty">No saved slots yet.</div>') + '</div>' +
      '<div class="eq-acts"><button type="button" class="eq-btn" data-act="close">Back</button></div>');
  }
  function confirmLoad(n) {
    var x = readSlot(n); if (!x) return openLoad();
    openPanel('<span class="kick">Load</span><h2>' + slotName(n) + '</h2><p>' + esc(x.label || '') + '</p>' +
      (hasSave() ? '<p><small>Continue will pick up from this save. Anything you played since you last saved to a slot is left behind.</small></p>' : '') +
      '<div class="eq-acts"><button type="button" class="eq-btn main" data-act="load-go" data-n="' + n + '">Load</button><button type="button" class="eq-btn" data-act="load-list">Back</button></div>');
  }

  function openImport() {
    var list = IM ? IM.slots() : [];
    var rows = list.map(function (s) {
      var name = s.n === 0 ? 'Autosave' : 'Slot ' + s.n;
      var sub = [s.date ? 'In-game ' + s.date : '', s.playthrough && s.playthrough.ngp ? 'New Game+ ' + s.playthrough.ngp : '', s.epilogues && s.epilogues.length ? 'Epilogues: ' + worlds(s.epilogues).join(', ') : ''].filter(Boolean).join(' · ');
      return '<button type="button" class="eq-row" data-act="slot" data-key="' + esc(s.slot) + '"' + (s.finished ? '' : ' disabled') + '>' +
        '<b>' + esc(name) + (s.label ? ' · ' + esc(s.label) : '') + '</b><em>' + (s.finished ? 'Year finished' : 'Not finished') + '</em>' +
        '<span>' + esc(sub || 'Saved ' + when(s.savedAt)) + (sub ? ' · saved ' + esc(when(s.savedAt)) : '') + '</span></button>';
    }).join('');
    openPanel('<span class="kick">Import from Solstice</span><h2>Pick a save</h2>' +
      '<p>Your looks, leftover Velvet Plumes and album come over, and Equinox remembers which epilogues you finished. Levels, links and items stay in Solstice. Your Solstice save isn\'t changed.</p>' +
      '<div class="eq-list">' + (rows || '<div class="eq-empty">No Solstice saves found in this browser.</div>') + '</div>' +
      (rows && !list.some(function (s) { return s.finished; }) ? '<p><small>Only a save from after the year is finished can be imported.</small></p>' : '') +
      '<div class="eq-acts"><button type="button" class="eq-btn" data-act="close">Back</button></div>', '.eq-row:not(:disabled), .eq-btn');
  }

  function previewSlot(key) {
    var im = IM && IM.read(key);
    if (!im) { openPanel('<span class="kick">Import</span><h2>Can\'t import this one</h2><p>That save\'s year isn\'t finished.</p><div class="eq-acts"><button type="button" class="eq-btn" data-act="import-list">Back</button></div>'); return; }
    var s = start();
    openPanel('<span class="kick">Import from Solstice</span><h2>This comes over</h2>' + stats(im) +
      (s ? '<p><small>This replaces the starting point you already set.</small></p>' : '') +
      '<div class="eq-acts"><button type="button" class="eq-btn main" data-act="import-go" data-key="' + esc(key) + '">Import</button><button type="button" class="eq-btn" data-act="import-list">Pick another</button></div>');
  }
  function doImport(key) {
    var im = IM && IM.read(key); if (!im) return previewSlot(key);
    lsSet(START_KEY, JSON.stringify({ v: 1, at: Date.now(), from: im.from || { slot: key }, import: im }));
    openSummary(start());
  }

  function openSummary(s) {
    if (!s) return closePanel();
    var body = s.import ? stats(s.import) + '<p><small>Imported ' + esc(when(s.at)) + '.</small></p>' : '<p>A fresh start: nothing carried over.</p>';
    openPanel('<span class="kick">Your Equinox save</span><h2>Ready</h2>' + body +
      '<p>The year begins on Tuesday, April 6, 2010, at midnight.</p>' +
      (hasSave() ? '<p><small>This starts over: it replaces your Equinox autosave. Your save slots stay.</small></p>' : '') +
      '<div class="eq-acts"><button type="button" class="eq-btn main" data-act="begin">Begin</button>' + (s.import ? '' : '<button type="button" class="eq-btn" data-act="import-list">Import instead</button>') + '<button type="button" class="eq-btn" data-act="close">Back</button></div>');
  }

  /* ── Keys (and the controller, through pad.js): ↑↓ move, Esc / ○ back ── */
  function focusables() {
    var scope = panel.hidden ? menu : card;
    return [].slice.call(scope.querySelectorAll('button:not(:disabled)'));
  }
  document.addEventListener('keydown', function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    dusk(true);
    var k = e.key;
    if (k === 'Escape') { if (!panel.hidden) { e.preventDefault(); closePanel(); } return; }
    if (k !== 'ArrowDown' && k !== 'ArrowUp' && k !== 'ArrowLeft' && k !== 'ArrowRight') return;
    var list = focusables(); if (!list.length) return;
    var i = list.indexOf(document.activeElement), d = k === 'ArrowDown' || k === 'ArrowRight' ? 1 : -1;
    var n = list[(i < 0 ? 0 : i + d + list.length) % list.length];
    e.preventDefault(); if (!panel.hidden && n !== document.activeElement) sfx('femc-hover'); n.focus({ preventScroll: true });
  });

  /* ── The equipped title theme (Dec 28 2026). The game's Wardrobe writes the worn title look's id and colours to
     'kg-femc-equinox-title-theme' (+ '-colors', cosmetics.js apply); this page loads no cosmetics, so it reads that copy.
     colours [a, b]: a takes the accent (the hand, the seam, the selected slash), b the night's depth. data-titletheme on
     <html> lets title.css give a title its own design on top. */
  (function () {
    var TK = 'kg-femc-equinox-title-theme', got = null;
    try { got = JSON.parse(lsGet(TK + '-colors') || 'null'); } catch (e) {}
    var id = lsGet(TK); if (!id || !got || got.id !== id || !Array.isArray(got.c)) return;
    var root = document.documentElement, st = T.style, a = got.c[0], b = got.c[1];
    root.dataset.titletheme = id;
    st.setProperty('--rose', a); st.setProperty('--rose-2', 'color-mix(in srgb, ' + a + ' 70%, #fff)');
    st.setProperty('--crim', 'color-mix(in srgb, ' + a + ' 65%, ' + b + ')');
    st.setProperty('--deep', b); st.setProperty('--plum', 'color-mix(in srgb, ' + a + ' 28%, ' + b + ')');
    /* Two titles with their own designs (Kat's picks from demo 177, Dec 28 2026; the look is in title.css):
       eqx-tr-tt-challenger  The Thirteenth Hour: a red 13 where the XII should be, and the hand stopped on it.
       eqx-tr-tt-champion    Every Card Face Up: the clock renumbered 0 to XXI with the Major Arcana, in gilt. */
    var faces = T.querySelectorAll('.face12'), NS = 'http://www.w3.org/2000/svg';
    function ring(build) {
      return [].map.call(faces, function (f) {
        var svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', '0 0 200 200'); svg.setAttribute('class', 'tt-ring'); svg.setAttribute('aria-hidden', 'true');
        svg.innerHTML = build(); f.appendChild(svg); return svg;
      });
    }
    if (id === 'eqx-tr-tt-challenger') {
      ring(function () { return '<text class="x13" x="100.4" y="26.6">13</text>'; });
      STOP = true; hand = 0; setHand(0, REDUCED ? 'none' : '--hand 1.8s cubic-bezier(.16, .84, .24, 1)');
    } else if (id === 'eqx-tr-tt-champion') {
      var R = ['0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI'];
      ARC = ring(function () {
        return R.map(function (n, i) { var d = i * 360 / 22; return '<text x="' + (100 + 74 * SIN(d)).toFixed(1) + '" y="' + (100 - 74 * COS(d)).toFixed(1) + '">' + n + '</text>'; }).join('');
      });
      arcLight();
    }
  })();

  hint.textContent = start() ? 'Your Equinox save is set: Continue shows it' : '';
  paintMenu();
})();
