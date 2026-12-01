/* Phone revamp (demos 154-156, Nov 30 2026). DESIGN MOCKUP ONLY, not wired to the game.
   Shared by phone-home.html, phone-merge.html and phone-dial.html: builds Kat's flip phone on the stage (PK.mount), holds the
   sample content (PK.D: written for these pages, mood only, no story), draws every app's screen as HTML (PK.R), today's
   cluttered screen for the Before toggle (PK.before), the painted keys + keyboard (PK.keys), a list selection (PK.sel) and the
   small shared actions (Go now, Call, Keep, voicemail playback). Each page supplies only its own navigation.
   Glyphs: copied from equinox/icons.js (Kat's cut-paper set). Painted tiles: equinox/art/phone/eq-app-<photos|voicemail|calls>[-dark]. */
(function () {
  'use strict';
  var A = '../../assets/femc/', BG = A + 'bg/', PT = A + 'portraits/', PH = A + 'equinox/art/phone/';
  var RM = matchMedia('(prefers-reduced-motion: reduce)');
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  /* ── Glyphs (icons.js) ── */
  var C = function (x, y, r, c) { return '<circle class="' + (c || 's') + '" cx="' + x + '" cy="' + y + '" r="' + r + '"/>'; };
  var P = function (d, c) { return '<path class="' + (c || 's') + '" d="' + d + '"/>'; };
  var CLOUD = function (dy) { return P('M7 ' + (18 - dy) + 'h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.3 1.5A3.3 3.3 0 0 0 7 ' + (18 - dy) + 'z'); };
  var G = {
    messages: P('M3 4.5h18v11.5H10l-5 4.5V16H3z') + P('M7 9h10M7 12.5h6', 'rl'),
    free: C(9, 7.5, 3.4) + P('M2.5 20.5c0-5 2.9-8 6.5-8s6.5 3 6.5 8z') + P('M15.5 13l2.5 2.5 4-5', 'rl'),
    jobs: P('M3 8.5h18v12H3z') + P('M9 8.5V5.5h6v3', 'l') + P('M3 13h18', 'rl'),
    contacts: P('M4 3h16v18H4z') + C(12, 9.5, 2.8, 'k') + P('M7.5 17.5c.6-2.8 2.4-4.3 4.5-4.3s3.9 1.5 4.5 4.3z', 'k') + P('M2 7h3M2 12h3M2 17h3', 'rl'),
    photos: P('M4 2.5h16v19H4z') + P('M6.5 5h11v10.5h-11z', 'k') + P('M14 13.5a3.5 3.5 0 1 1 0-7 4.4 4.4 0 0 0 0 7z'),
    voicemail: C(6.8, 12.5, 3.6, 'l') + C(17.2, 12.5, 3.6, 'l') + P('M6.8 16.1h10.4', 'l'),
    calls: P('M6.3 2.8l3.9 1 1 4-2.2 2c1.1 2.2 2.9 4 5.1 5.1l2-2.2 4 1 1 3.9c-1 2.1-3 3.2-5.2 3.2C9 20.8 3.2 15 3.2 8c0-2.2 1.1-4.2 3.1-5.2z') + P('M15 3a6 6 0 0 1 6 6', 'rl'),
    clear: C(12, 12, 4.6) + P('M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9L7 7M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1', 'rl'),
    cloudy: CLOUD(0) + P('M15 6.5a4 4 0 0 1 6 3.5', 'l'),
    drizzle: CLOUD(4) + P('M9.5 17.5l-.6 2M14.5 17.5l-.6 2', 'rl'),
    rain: CLOUD(4) + P('M8 17l-1.2 3.5M12 17l-1.2 3.5M16 17l-1.2 3.5', 'rl'),
    darkhour: P('M15 2.5a9.5 9.5 0 1 0 6.5 14A7.5 7.5 0 0 1 15 2.5z') + P('M7 20v2M10.5 21v1.5M4.5 17.5v2', 'l')
  };
  var variant = function (k) { var h = 0; for (var i = 0; i < k.length; i++) h = (h * 31 + k.charCodeAt(i)) >>> 0; return h % 3; };
  function icon(k, cls) { return '<i class="eqi v' + variant(k) + (cls ? ' ' + cls : '') + '" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false">' + (G[k] || '') + '</svg></i>'; }
  var PAINTED = { photos: 1, voicemail: 1, calls: 1 };
  // An app's tile: Kat's painted tile where one exists and `painted` is asked for, else the cut-paper glyph on a tile.
  function tile(k, painted) {
    if (painted && PAINTED[k]) return '<i class="pk-tile" aria-hidden="true"><img alt="" src="' + PH + 'eq-app-' + k + (PK.dark ? '-dark' : '') + '.webp"></i>';
    return icon(k, 'tile');
  }

  /* ── Sample content (mood samples written for these pages; nothing here is story) ── */
  var face = function (id, ex) { return PT + id + '-equinox/' + (ex || 'neutral') + '.webp'; };
  var PEOPLE = {
    haechan: { name: 'Haechan', rk: 3, rel: 'Classmate · 3-F', find: 'Gekkoukan roof, after school', likes: 'Karaoke, your fries', bday: '6/6' },
    yunjin: { name: 'Yunjin', rk: 4, rel: 'Kirijo exchange student', find: 'Paulownia Mall, after school', likes: 'Strawberry anything, singing in stairwells', bday: '10/8' },
    shinjiro: { name: 'Shinjiro', rk: 6, rel: 'Dorm', find: 'Dorm kitchen, evenings', likes: 'Cooking for people who say they aren’t hungry' },
    akihiko: { name: 'Akihiko', rk: 5, rel: 'Dorm', find: 'Station boxing gym, evenings', likes: 'Six a.m. runs, protein' },
    mitsuru: { name: 'Mitsuru', rk: 5, rel: 'Kirijo Group', find: 'Student council room, Thursdays', likes: 'Things done properly' },
    junpei: { name: 'Junpei', rk: 3, rel: 'Dorm', find: 'Hagakure, any evening', likes: 'Ramen, an audience' },
    jungwon: { name: 'Jungwon', rk: 2, rel: 'Classmate · 3-F', find: 'School library, after school', likes: 'Quiet, a plan' },
    minji: { name: 'Minji', rk: 2, rel: 'Kirijo exchange student', find: 'Seaside park, weekends', likes: 'Bread, long walks' }
  };
  var D = {
    now: { day: 'Tue', md: '6/9', time: '4:12', ap: 'PM', slot: 'After school' },
    wx: [
      { d: 'Tue', md: '6/9', k: 'cloudy', name: 'Cloudy', hi: 21, lo: 16 },
      { d: 'Wed', md: '6/10', k: 'rain', name: 'Rain', hi: 19, lo: 16 },
      { d: 'Thu', md: '6/11', k: 'rain', name: 'Rain', hi: 18, lo: 15 },
      { d: 'Fri', md: '6/12', k: 'drizzle', name: 'Drizzle', hi: 20, lo: 16 },
      { d: 'Sat', md: '6/13', k: 'clear', name: 'Clear', hi: 24, lo: 17 }
    ],
    wxNote: 'Rainy season from tomorrow. Take the umbrella.',
    threads: [
      { id: 'haechan', unread: 2, at: '4:05 PM', msgs: [['me', 'library till 4, then home', '3:40'], ['them', 'boring. proud of you', '3:41'], ['them', 'you’re walking back alone again?', '3:58'], ['them', 'wait at the gate. 5 min.', '4:05']] },
      { id: 'yunjin', unread: 1, at: '2:47 PM', msgs: [['me', 'how was practice', '12:10'], ['them', 'my legs are gone. anyway', '2:46'], ['them', 'the café by the canal has a strawberry thing now. friday??', '2:47']] },
      { id: 'shinjiro', unread: 0, at: '1:30 PM', msgs: [['them', 'Curry’s in the fridge. Top shelf.', '1:29'], ['them', 'Don’t let Junpei near it.', '1:30'], ['me', 'noted', '1:34']] },
      { id: 'junpei', unread: 0, at: 'Mon', msgs: [['them', { img: 'eqx-hagakure-ramen', t: 'ramen club meeting. attendance: me' }, '7:02'], ['them', 'u should join. dues are one (1) egg', '7:03'], ['me', 'I’ll think about it', '7:20']] },
      { id: 'mitsuru', unread: 0, at: 'Mon', msgs: [['them', 'The council room is free Thursday after school, if you still need it.', '5:15'], ['me', 'I do. Thank you.', '5:31'], ['them', 'I’ll leave the key with the office.', '5:32']] },
      { id: '3f', name: '3-F', group: true, unread: 0, at: 'Mon', msgs: [['jungwon', 'does anyone have the english handout', '8:01'], ['haechan', 'page 4 is the answer key btw', '8:02'], ['jungwon', 'It is not.', '8:02'], ['me', 'I’ll bring mine', '8:05']] }
    ],
    free: [
      { label: 'Today', md: '6/9', rows: [{ id: 'yunjin', where: 'Paulownia Mall', slot: 'After school', now: true }, { id: 'akihiko', where: 'Station boxing gym', slot: 'Evening' }, { id: 'shinjiro', where: 'Dorm kitchen', slot: 'Evening' }] },
      { label: 'Tomorrow', md: '6/10', rows: [{ id: 'haechan', where: 'Gekkoukan roof', slot: 'After school' }, { id: 'jungwon', where: 'School library', slot: 'After school' }] },
      { label: 'Thu 6/11', rows: [{ id: 'mitsuru', where: 'Student council room', slot: 'After school' }, { id: 'junpei', where: 'Hagakure', slot: 'Evening' }] },
      { label: 'Fri 6/12', rows: [{ id: 'yunjin', where: 'Café by the canal', slot: 'After school' }, { id: 'minji', where: 'Seaside park', slot: 'Daytime' }] }
    ],
    jobs: [
      { label: 'Today', md: '6/9', rows: [{ name: 'Hagakure kitchen', slot: 'Evening', pay: 3200, stat: 'Courage +2', st: 'Hired · 7 shifts', tonight: true }, { name: 'Bookworms', slot: 'After school', pay: 2400, stat: 'Knowledge +2', st: 'No shifts on Tuesdays', off: true }] },
      { label: 'Tomorrow', md: '6/10', rows: [{ name: 'Chagall Café', slot: 'Evening', pay: 2800, stat: 'Charm +2', st: 'Not hired yet: apply at Paulownia Mall' }, { name: 'Bookworms', slot: 'After school', pay: 2400, stat: 'Knowledge +2', st: 'Hired · 3 shifts' }] },
      { label: 'Thu 6/11', rows: [{ name: 'Hagakure kitchen', slot: 'Evening', pay: 3200, stat: 'Courage +2', st: 'Busy that evening', off: true }] }
    ],
    contacts: ['akihiko', 'haechan', 'jungwon', 'junpei', 'minji', 'mitsuru', 'shinjiro', 'yunjin'],
    photos: [
      { bg: 'eqx-paulownia-photo-booth', who: 'yunjin', ex: 'happy', md: '6/6', mon: 'June', place: 'Paulownia Mall' },
      { bg: 'eqx-hagakure-ramen', who: 'junpei', ex: 'happy', md: '6/2', mon: 'June', place: 'Hagakure' },
      { bg: 'eqx-iwatodaidorm-roof-planters', who: 'shinjiro', md: '5/30', mon: 'May', place: 'Dorm roof', dark: 'eq-photo-dark-iwatodaidorm-roof-night' },
      { bg: 'eqx-port-island-seaside-park', who: 'haechan', ex: 'smirk', md: '5/24', mon: 'May', place: 'Seaside park', dark: 'eq-photo-dark-port-island-seaside-park' },
      { bg: 'eqx-station-boxing-gym', who: 'akihiko', ex: 'competitive', md: '5/20', mon: 'May', place: 'Boxing gym' },
      { bg: 'eqx-naganaki-shrine-spring', who: 'jungwon', ex: 'happy', md: '5/12', mon: 'May', place: 'Naganaki Shrine' }
    ],
    vm: [
      { who: 'akihiko', name: 'Akihiko', md: '6/8', at: '7:40 AM', len: '0:14', heard: false, t: 'Morning run’s at six tomorrow. If you’re not at the door I’m knocking. That’s not a threat. It’s a promise.' },
      { who: null, name: 'Mom', md: '6/5', at: '6:02 PM', len: '0:21', heard: true, star: true, t: 'It’s me. Just calling. Eat something warm, the weather’s turning. Call back when you can. No rush.' }
    ],
    ghostVm: { who: null, name: '· · ·', ghost: true, md: '—', at: '0:00', len: '0:00', heard: false, t: '[static]          [static]          [a breath]' },
    calls: [
      { id: 'haechan', name: 'Haechan', kind: 'missed', md: 'Today', at: '3:58 PM' },
      { id: 'akihiko', name: 'Akihiko', kind: 'missed', md: '6/8', at: '7:40 AM', vm: 0 },
      { id: 'yunjin', name: 'Yunjin', kind: 'out', md: '6/7', at: '9:15 PM', len: '4 min' },
      { id: null, name: 'Mom', kind: 'missed', md: '6/5', at: '6:02 PM', vm: 1 },
      { id: 'shinjiro', name: 'Shinjiro', kind: 'in', md: '6/3', at: '12:48 AM', len: '1 min' }
    ],
    ghostCall: { id: null, name: 'No caller ID', kind: 'missed', ghost: true, md: 'Today', at: '0:00' },
    seenCalls: false
  };
  var person = function (id) { return PEOPLE[id] || { name: id }; };
  function av(id, cls) {
    if (id && PEOPLE[id]) return '<i class="pk-av' + (cls ? ' ' + cls : '') + '"><img alt="" src="' + face(id) + '"></i>';
    return '<i class="pk-av' + (cls ? ' ' + cls : '') + '">' + esc(id === '3f' ? '3F' : (cls === 'tape' ? '▭' : 'M')) + '</i>';
  }
  var threadOf = function (id) { for (var i = 0; i < D.threads.length; i++) if (D.threads[i].id === id) return D.threads[i]; return null; };
  var unread = function () { return D.threads.reduce(function (n, t) { return n + t.unread; }, 0); };
  var vmList = function () { return PK.dark ? [D.ghostVm].concat(D.vm) : D.vm; };
  var callList = function () { return PK.dark ? [D.ghostCall].concat(D.calls) : D.calls; };
  var badge = {
    messages: unread,
    voicemail: function () { return vmList().filter(function (v) { return !v.heard; }).length; },
    calls: function () { return D.seenCalls ? 0 : callList().filter(function (c) { return c.kind === 'missed'; }).length; },
    free: function () { return 0; }, jobs: function () { return 0; }, contacts: function () { return 0; }, photos: function () { return 0; }, weather: function () { return 0; }
  };
  function clock() { return PK.dark ? { day: '', md: '', time: '0:00', ap: '', slot: 'The Dark Hour' } : D.now; }
  function wxLine() {
    if (PK.dark) return { k: 'darkhour', t: 'The Dark Hour' };
    var w = D.wx[0]; return { k: w.k, t: w.name + ' ' + w.hi + '°', next: 'Rain from Wed' };
  }

  /* ── Screens (HTML) ── */
  var R = {};
  R.sb = function (mid) {
    var c = clock();
    return '<div class="pk-sb"><span class="sig" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span>' + esc(mid || '') + '</span><span style="display:inline-flex;gap:.5em;align-items:center">' + esc(c.time + (c.ap ? ' ' + c.ap : '')) + '<i class="bat" aria-hidden="true"></i></span></div>';
  };
  R.threads = function () {
    return '<div class="pk-pad">' + D.threads.map(function (t) {
      var last = t.msgs[t.msgs.length - 1], lt = typeof last[1] === 'string' ? last[1] : 'Sent a photo', who = t.group ? (last[0] === 'me' ? 'You' : person(last[0]).name) + ': ' : last[0] === 'me' ? 'You: ' : '';
      return '<button type="button" class="pk-row' + (t.unread ? ' unread' : '') + '" data-open="thread:' + t.id + '">' + av(t.id, t.group ? 'sq' : '') + '<span><b>' + esc(t.name || person(t.id).name) + '</b><small>' + esc(who + lt) + '</small></span><span class="meta">' + esc(t.at) + (t.unread ? '<span class="pk-badge">' + t.unread + '</span>' : '') + '</span></button>';
    }).join('') + '</div>';
  };
  R.thread = function (id) {
    var t = threadOf(id); if (!t) return '';
    t.unread = 0;
    return '<div class="pk-msgs"><span class="day">' + esc(t.at === 'Mon' ? 'Monday' : 'Today') + '</span>' + t.msgs.map(function (m) {
      var me = m[0] === 'me', who = t.group && !me ? '<small>' + esc(person(m[0]).name) + '</small>' : '';
      if (typeof m[1] === 'object') return '<div class="pk-b ph">' + who + '<img alt="" src="' + BG + m[1].img + '.webp"><span>' + esc(m[1].t) + '</span></div>';
      return '<div class="pk-b' + (me ? ' me' : '') + '">' + who + esc(m[1]) + '<time>' + esc(m[2]) + '</time></div>';
    }).join('') + '</div>';
  };
  R.reply = function () { return '<div class="pk-reply"><span>Reply…</span></div>'; };
  function rk(id) { return '<em class="pk-rk">R' + person(id).rk + '</em>'; }
  R.freeRow = function (r) {
    return '<button type="button" class="pk-row" data-open="card:' + r.id + '">' + av(r.id) + '<span><b>' + esc(person(r.id).name) + ' ' + rk(r.id) + '</b><small>' + esc(r.where + ' · ' + r.slot) + '</small></span><span class="meta">' + (r.now && !PK.dark ? '<span class="go" data-act="go:' + r.id + '">Go now ›</span>' : '') + '</span></button>';
  };
  R.free = function (from) {
    return '<div class="pk-pad">' + D.free.slice(from || 0).map(function (d) {
      return '<h3 class="pk-h3">' + esc(d.label) + (d.md ? ' <small>' + esc(d.md) + '</small>' : '') + '</h3>' + d.rows.map(R.freeRow).join('');
    }).join('') + '</div>';
  };
  R.jobs = function () {
    return '<div class="pk-pad"><p class="pk-lede">Shifts you could work, and what they pay.</p>' + D.jobs.map(function (d) {
      return '<h3 class="pk-h3">' + esc(d.label) + (d.md ? ' <small>' + esc(d.md) + '</small>' : '') + '</h3>' + d.rows.map(function (j) {
        return '<button type="button" class="pk-row' + (j.off ? ' off' : '') + '" data-act="job:' + esc(j.name) + '"' + (j.off ? ' aria-disabled="true"' : '') + '><i class="pk-av sq">' + (j.slot === 'Evening' ? '☾' : '☀') + '</i><span><b>' + esc(j.name) + '</b><small>' + esc(j.slot + ' · ¥' + j.pay.toLocaleString() + ' · ' + j.stat) + '</small><small>' + esc(j.st) + '</small></span><span class="meta">' + (j.tonight ? 'Tonight' : '') + '</span></button>';
      }).join('');
    }).join('') + '</div>';
  };
  R.contacts = function () {
    return '<div class="pk-pad">' + D.contacts.map(function (id) {
      var p = person(id);
      return '<button type="button" class="pk-row" data-open="card:' + id + '">' + av(id) + '<span><b>' + esc(p.name) + ' ' + rk(id) + '</b><small>' + esc(p.rel) + '</small></span><span class="meta"></span></button>';
    }).join('') + '</div>';
  };
  R.card = function (id, o) {
    var p = person(id), pics = D.photos.map(function (x, i) { return [x, i]; }).filter(function (x) { return x[0].who === id; });
    return '<article class="pk-card"><header>' + av(id) + '<div><h4>' + esc(p.name) + '</h4><small>' + esc(p.rel) + ' · Rank ' + p.rk + '</small></div></header>' +
      '<div class="pk-btns"><button type="button" class="pk-btn" data-act="call:' + id + '">Call</button><button type="button" class="pk-btn alt" data-open="thread:' + id + '">Message</button></div>' +
      '<dl><dt>Find</dt><dd>' + esc(p.find) + '</dd>' + (p.bday ? '<dt>Birthday</dt><dd>' + esc(p.bday) + '</dd>' : '') + '<dt>Likes</dt><dd>' + esc(p.likes) + '</dd></dl>' +
      (o && o.photos && pics.length ? '<h3 class="pk-h3">Photos together</h3><div class="pk-grid">' + pics.map(function (x) { return R.th(x[0], x[1]); }).join('') + '</div>' : '') + '</article>';
  };
  R.th = function (x, i) {
    var dh = PK.dark && x.dark;
    return '<button type="button" class="pk-th' + (dh ? ' hasdh' : '') + '" data-open="photo:' + i + '" aria-label="' + esc(x.place + ', ' + x.md) + '"><img class="bg' + (dh ? ' dharm' : '') + '" alt="" src="' + (dh ? PH + 'photos/' + x.dark : BG + x.bg) + '.webp"><img class="who" alt="" src="' + face(x.who, x.ex) + '"><span>' + esc(x.md) + '</span>' + (dh ? '<i class="pk-static"></i>' : '') + '</button>';
  };
  R.photos = function () {
    var by = {}; D.photos.forEach(function (x, i) { (by[x.mon] = by[x.mon] || []).push([x, i]); });
    return '<div class="pk-pad">' + Object.keys(by).map(function (m) {
      return '<h3 class="pk-h3">' + esc(m) + ' <small>' + by[m].length + '</small></h3><div class="pk-grid">' + by[m].map(function (x) { return R.th(x[0], x[1]); }).join('') + '</div>';
    }).join('') + '</div>';
  };
  R.photo = function (i, o) {
    var x = D.photos[i], dh = PK.dark && x.dark;
    return '<figure class="pk-pic"><img class="bg' + (dh ? ' dharm' : '') + '" alt="" src="' + (dh ? PH + 'photos/' + x.dark : BG + x.bg) + '.webp"><div class="faces"><img alt="" src="' + face(x.who, x.ex) + '"></div>' + (dh ? '<i class="pk-static"></i>' : '') + '<figcaption>' + esc(PK.dark ? '' : x.place + ' · ' + x.md) + '</figcaption></figure>' +
      '<p class="pk-meta">' + (PK.dark ? '<small>Too dark to see.</small>' : 'With ' + esc(person(x.who).name) + '<br><small>' + esc(x.place) + ' · ' + esc(x.md) + '</small>') + '</p>' +
      (o && o.wall ? '<div class="pk-btns" style="padding:0 .55em"><button type="button" class="pk-btn alt" data-act="wall:' + i + '">Set as wallpaper</button></div>' : '');
  };
  R.voice = function () {
    return '<div class="pk-pad">' + vmList().map(function (v, i) {
      return '<button type="button" class="pk-row' + (v.heard ? '' : ' unread') + (v.ghost ? ' missed' : '') + '" data-open="vm:' + i + '">' + av(v.who, v.who ? '' : 'tape') + '<span><b>' + esc(v.name) + '</b><small>' + esc(v.md + ' · ' + v.at + ' · ' + v.len) + '</small></span><span class="meta">' + (v.star ? '★' : '') + '</span></button>';
    }).join('') + '<p class="pk-lede" style="text-align:center">Keep up to ten. ★ = kept.</p></div>';
  };
  R.vm = function (i) {
    var v = vmList()[i]; if (!v) return '';
    var bars = ''; for (var b = 0; b < 34; b++) bars += '<i style="height:' + (v.ghost ? 8 + (b % 3) * 4 : 18 + Math.round(Math.abs(Math.sin(b * 1.7 + i)) * 70)) + '%"></i>';
    return '<div class="pk-vm" data-vm="' + i + '"><header>' + av(v.who, v.who ? '' : 'tape') + '<div><b>' + esc(v.name) + '</b><small>' + esc(v.md + ' · ' + v.at + ' · ' + v.len) + '</small></div></header>' +
      '<div class="pk-wave">' + bars + '</div><div class="pk-tx"></div>' +
      '<div class="pk-btns"><button type="button" class="pk-btn" data-act="play:' + i + '">Play</button>' + (v.ghost ? '' : '<button type="button" class="pk-btn alt' + (v.star ? ' on' : '') + '" data-act="keep:' + i + '">' + (v.star ? '★ Kept' : '☆ Keep') + '</button>') + '</div></div>';
  };
  R.callRow = function (c) {
    var sub = c.kind === 'missed' ? 'Missed' : c.kind === 'out' ? 'Outgoing · ' + c.len : 'Incoming · ' + c.len;
    return '<button type="button" class="pk-row' + (c.kind === 'missed' ? ' missed' : '') + '" ' + (c.id ? 'data-open="card:' + c.id + '"' : 'data-act="none"') + '>' + av(c.id, c.id ? '' : 'tape') + '<span><b>' + esc(c.name) + '</b><small>' + esc(sub) + '</small></span><span class="meta">' + esc(c.md) + '<span>' + esc(c.at) + '</span></span></button>';
  };
  R.calls = function () { D.seenCalls = true; return '<div class="pk-pad">' + callList().map(R.callRow).join('') + '</div>'; };
  R.weather = function () {
    if (PK.dark) return '<div class="pk-pad"><p class="pk-empty">' + icon('darkhour', 'bare') + '<br>No forecast. The clock isn’t counting.</p></div>';
    return '<div class="pk-pad"><h3 class="pk-h3">Iwatodai <small>5 days</small></h3>' + D.wx.map(function (w, i) {
      return '<div class="pk-wx' + (i ? '' : ' today') + '">' + icon(w.k) + '<span><b>' + (i ? esc(w.d) : 'Today') + '</b> <small>' + esc(w.md) + '</small><br><small>' + esc(w.name) + '</small></span><em>' + w.hi + '° <small>' + w.lo + '°</small></em></div>';
    }).join('') + '<p class="pk-lede" style="margin-top:.6em">' + esc(D.wxNote) + '</p></div>';
  };

  /* ── Before: today's screen ── */
  function before() {
    var pills = [['messages', 'Message', 1], ['free', 'Who’s fre'], ['jobs', 'Jobs'], ['contacts', 'Contact']].map(function (p, i) {
      return '<span class="' + (i === 0 ? 'on' : '') + '">' + icon(p[0], 'tile') + '<em>' + esc(p[1]) + '</em></span>';
    }).join('') + [['photos', 'Photos'], ['voicemail', 'Voicemail', 1], ['calls', 'Calls']].map(function (p) {
      return '<span class="row2"><i class="pk-tile"><img alt="" src="' + PH + 'eq-app-' + p[0] + (PK.dark ? '-dark' : '') + '.webp"></i><em>' + esc(p[1]) + '</em>' + (p[2] ? '<em class="n">1</em>' : '') + '</span>';
    }).join('');
    var wx = '<div class="pk-bf-wx"><p>Iwatodai weather <span>5 days</span></p><ol>' + D.wx.map(function (w, i) { return '<li class="' + (i ? '' : 'today') + '"><b>' + (i ? w.d : 'Today') + '</b>' + icon(w.k) + '<small>' + w.hi + '°</small></li>'; }).join('') + '</ol></div>';
    var list = D.threads.slice(0, 4).map(function (t) {
      var last = t.msgs[t.msgs.length - 1];
      return '<div class="pk-row' + (t.unread ? ' unread' : '') + '">' + av(t.id, t.group ? 'sq' : '') + '<span><b>' + esc(t.name || person(t.id).name) + '</b><small>' + esc(typeof last[1] === 'string' ? last[1] : 'Sent a photo') + '</small></span><span class="meta">' + esc(t.at) + '</span></div>';
    }).join('');
    return '<div class="pk-bf"><div class="pk-bf-top"><i>‹</i><span>Messages</span><i>✕</i></div><nav class="pk-bf-tabs" aria-label="Today’s tabs (Before)">' + pills + '</nav>' +
      '<div class="pk-body">' + wx + '<p class="pk-bf-un"><span>3 unread</span><b>Read all</b></p>' + list + '</div></div>';
  }

  /* ── Stage ── */
  function mount(F, o) {
    o = o || {};
    F.classList.add('pk-frame');
    if (/[?&]outline=1/.test(location.search)) F.classList.add('pk-debug');
    F.insertAdjacentHTML('afterbegin', '<img class="pk-room" alt="" src="' + BG + 'eqx-solar-dormroom-day.webp">' +
      '<div class="pk-phone"><img class="pk-art" alt="" src="' + A + 'equinox/art/phone-open.webp">' +
      '<div class="pk-scr" id="pkScr"></div>' +
      ['home', 'up', 'down', 'left', 'right', 'ok', 'back', 'soft'].map(function (k) {
        var lb = { home: 'The clock (home)', up: 'Up', down: 'Down', left: 'Left', right: 'Right', ok: 'Select', back: 'Left soft key (back)', soft: 'Right soft key' }[k];
        return '<button type="button" class="pk-key" data-key="' + k + '" aria-label="' + lb + '"></button>';
      }).join('') + (o.phoneExtra || '') + '</div>' + (o.side ? '<aside class="pk-side">' + o.side + '</aside>' : ''));
    return { phone: F.querySelector('.pk-phone'), scr: F.querySelector('.pk-scr'), room: F.querySelector('.pk-room'), side: F.querySelector('.pk-side') };
  }
  function setDark(F, on) {
    PK.dark = !!on; F.classList.toggle('dh', PK.dark);
    var room = F.querySelector('.pk-room'); if (room) room.src = BG + (PK.dark ? 'eqx-solar-dormroom-night' : 'eqx-solar-dormroom-day') + '.webp';
  }
  // Keys: the painted buttons and the keyboard both call fn(key). Keyboard only while the page isn't typing somewhere.
  function keys(F, fn) {
    F.querySelectorAll('.pk-key').forEach(function (b) { b.addEventListener('click', function () { flash(b); fn(b.dataset.key); }); });
    document.addEventListener('keydown', function (e) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      var t = e.target; if (t && (t.closest('.ctrl') || /INPUT|TEXTAREA|SELECT/.test(t.tagName))) return;
      var k = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', Enter: 'ok', ' ': 'ok', Escape: 'back', Backspace: 'back', Home: 'home', h: 'home' }[e.key];
      if (!k) return;
      var r = F.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
      if (k === 'ok' && t && t.closest && t.closest('.pk-scr button')) return; // a focused button inside the screen clicks itself
      e.preventDefault();
      var b = F.querySelector('.pk-key[data-key="' + k + '"]'); if (b) flash(b);
      fn(k);
    });
  }
  function flash(b) { b.classList.add('hit'); setTimeout(function () { b.classList.remove('hit'); }, 140); }
  // A selection that moves through a container's [data-open] / [data-act] items (never focus: the page doesn't jump).
  function sel(box, d) {
    var it = [].slice.call(box.querySelectorAll('[data-open], [data-act]:not([data-act="none"]):not(.go)')).filter(function (x) { return x.offsetParent !== null; });
    if (!it.length) return null;
    var cur = box.querySelector('.sel'), i = it.indexOf(cur);
    if (cur) cur.classList.remove('sel');
    i = i < 0 ? (d > 0 ? 0 : it.length - 1) : Math.max(0, Math.min(it.length - 1, i + d));
    it[i].classList.add('sel'); it[i].scrollIntoView({ block: 'nearest', behavior: RM.matches ? 'auto' : 'smooth' });
    return it[i];
  }
  function picked(box) { return box.querySelector('.sel'); }
  function toast(scr, t) { var old = scr.querySelector('.pk-toast'); if (old) old.remove(); scr.insertAdjacentHTML('beforeend', '<div class="pk-toast" role="status">' + t + '</div>'); setTimeout(function () { var x = scr.querySelector('.pk-toast'); if (x) x.remove(); }, 2700); }
  // Shared actions. Returns true when handled; rerender() repaints the current view.
  function act(a, scr, rerender) {
    var p = a.split(':'), k = p[0], v = p.slice(1).join(':');
    if (k === 'go') { toast(scr, 'The phone closes into Go Out: <b>' + esc(person(v).name) + '</b>’s spot opens.'); return true; }
    if (k === 'call') { toast(scr, PK.dark ? 'No signal.' : 'Calling <b>' + esc(person(v).name) + '</b>… (the call plays as a scene)'); return true; }
    if (k === 'job') {
      var j = null; D.jobs.forEach(function (d) { d.rows.forEach(function (r) { if (!j && r.name === v) j = r; }); });
      toast(scr, j && j.tonight ? 'Tonight’s shift: when evening comes, Go Out takes you there.' : esc(j ? j.st : v)); return true;
    }
    if (k === 'keep') { var vv = vmList()[+v]; if (vv) vv.star = !vv.star; rerender(); return true; }
    if (k === 'play') { play(scr, +v); return true; }
    if (k === 'wall') { PK.wall = D.photos[+v].bg; toast(scr, 'Wallpaper set.'); return true; }
    if (k === 'none') return true;
    return false;
  }
  function play(scr, i) {
    var v = vmList()[i], box = scr.querySelector('.pk-vm[data-vm="' + i + '"]'); if (!v || !box) return;
    v.heard = true;
    var tx = box.querySelector('.pk-tx'), bars = box.querySelectorAll('.pk-wave i'), n = 0, txt = v.t;
    clearInterval(PK._t);
    if (RM.matches) { tx.textContent = txt; bars.forEach(function (b) { b.classList.add('on'); }); return; }
    PK._t = setInterval(function () {
      n += 2; tx.innerHTML = esc(txt.slice(0, n)) + '<i class="pk-cur"></i>';
      var on = Math.round(bars.length * Math.min(1, n / txt.length)); for (var j = 0; j < bars.length; j++) bars[j].classList.toggle('on', j < on);
      if (n >= txt.length || !box.isConnected) { clearInterval(PK._t); if (box.isConnected) tx.textContent = txt; }
    }, 45);
  }

  var PK = window.PK = { D: D, R: R, icon: icon, tile: tile, face: face, person: person, av: av, esc: esc, badge: badge, clock: clock, wxLine: wxLine,
    before: before, mount: mount, setDark: setDark, keys: keys, sel: sel, picked: picked, toast: toast, act: act, dark: false, wall: null, BG: BG, RM: RM };
})();
