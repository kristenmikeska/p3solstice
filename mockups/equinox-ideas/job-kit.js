/* Strange jobs (demos 94-101, Nov 29 2026). DESIGN MOCKUP ONLY, not wired to the game.
   A tiny shared shift runner for the job-*.html pages: builds the HUD (job, clock, pay), the task meter, the speaker cut-in
   (portrait or a silhouette marked "art to make"), choices, toasts, the red hour, the start and end cards, and the Shift / Week
   controls under the frame. Each page supplies its own minigame through hooks:
     JobKit({ frame, job: { name, place, pay, stats: 'Courage +1', start: [23,0], end: [3,0], boss },
              shifts: [['A','Ordinary shift'],...], weeks: [['1','Week 1'],...], start: { title, text, hint },
              reset(k), begin(k), weekNote(k), endLines(k) })
   k (the kit) offers: k.v (shift), k.w (week), k.later(ms, fn), k.say(who, face, text, choices), k.hush(), k.toast(t, bad),
   k.task(label, frac), k.time(frac), k.clockWrong(text), k.red(on), k.flash(), k.shake(), k.end(extra), k.alive(), k.RM. */
(function () {
  var P = '../../assets/femc/portraits/';
  window.JobKit = function (o) {
    var F = o.frame, RM = window.matchMedia('(prefers-reduced-motion: reduce)'), T = [], gen = 0;
    var k = { v: o.shifts[0][0], w: o.weeks[0][0], RM: RM, F: F, gen: 0, on: false };
    function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
    var hud = el('div', 'jk-hud', '<div class="j">' + o.job.name + '<small>' + o.job.place + '</small></div><div class="c" id="jkc"></div><div class="p"><small>Pay</small><span id="jkp"></span></div>');
    var task = el('div', 'jk-task', '<b>Tonight</b><span id="jkt"></span><i id="jkm"></i>');
    var say = el('div', 'jk-say', '<span class="f" id="jkf"></span><div class="t"><b id="jkw"></b><span id="jks"></span><div class="ch" id="jkch"></div></div>');
    var toasts = el('div', 'jk-toasts');
    var rh = el('i', 'jk-redhour'), moon = el('i', 'jk-moon'), fl = el('i', 'jk-flash');
    var start = el('div', 'jk-start', '<span class="k">' + (o.start.kick || 'Part-time job') + '</span><h3>' + o.start.title + '</h3><p>' + o.start.text + '</p><button type="button" class="go" data-jk-go>Start the shift</button><small>' + (o.start.hint || '') + '</small>');
    var endc = el('div', 'jk-end', '<span class="k">Shift over</span><h3 id="jkeh"></h3><div class="row"><div><small>Pay</small><span id="jkep"></span></div><div><small>Stat</small>' + o.job.stats + '</div><div><small>Raise</small><span id="jker"></span></div></div><p id="jkel"></p><div class="arc" id="jkea"></div><button type="button" class="go" data-jk-go>Next shift</button>');
    [hud, task, toasts, rh, moon, say, start, endc, fl].forEach(function (x) { F.appendChild(x); });
    if (!F.querySelector('.vig')) { F.appendChild(el('i', 'vig')); F.appendChild(el('i', 'grain')); }
    var $ = function (id) { return document.getElementById(id); };

    function pad(n) { return (n < 10 ? '0' : '') + n; }
    k.later = function (ms, fn) { var g = gen; T.push(setTimeout(function () { if (g === gen) fn(); }, RM.matches ? Math.min(ms, 80) : ms)); };
    k.alive = function () { var g = gen; return function () { return g === gen; }; };
    k.time = function (f) {
      var s = o.job.start[0] * 60 + o.job.start[1], e = o.job.end[0] * 60 + o.job.end[1]; if (e <= s) e += 1440;
      var m = Math.round(s + (e - s) * Math.max(0, Math.min(1, f))) % 1440;
      $('jkc').textContent = Math.floor(m / 60) + ':' + pad(m % 60); $('jkc').classList.remove('wrong');
      k.minute = m; return m;
    };
    k.clockWrong = function (t) { $('jkc').textContent = t; $('jkc').classList.add('wrong'); };
    k.task = function (t, f) { $('jkt').textContent = t; $('jkm').style.setProperty('--k', Math.round((f || 0) * 100) + '%'); };
    k.say = function (who, face, text, choices) {
      var f = $('jkf'); f.className = 'f'; f.innerHTML = '';
      if (face && face.indexOf('/') > 0) f.innerHTML = '<img src="' + P + face + '.webp" alt="">';
      else { f.classList.add('sil'); f.innerHTML = '<span class="atm">Art to make</span>'; }
      $('jkw').textContent = who; $('jks').textContent = text;
      var ch = $('jkch'); ch.innerHTML = '';
      (choices || []).forEach(function (c) {
        var b = el('button'); b.type = 'button'; b.textContent = c[0];
        b.addEventListener('click', function (e) { e.stopPropagation(); ch.innerHTML = ''; c[1](); });
        ch.appendChild(b);
      });
      say.classList.add('on');
    };
    k.hush = function () { say.classList.remove('on'); };
    k.toast = function (t, bad) { var d = el('div', bad ? 'bad' : '', t); toasts.appendChild(d); setTimeout(function () { d.remove(); }, 2700); };
    k.red = function (on) { F.classList.toggle('jk-red', !!on); };
    k.flash = function () { fl.classList.remove('go'); void fl.offsetWidth; fl.classList.add('go'); };
    k.shake = function () { F.classList.remove('jk-shake'); void F.offsetWidth; F.classList.add('jk-shake'); };
    k.pay = function (n) { k.earned = n; $('jkp').textContent = '¥' + n.toLocaleString(); };
    k.end = function (x) {
      if (!k.on) return; k.on = false; k.hush();
      x = x || {};
      $('jkeh').textContent = x.title || 'Clocked out';
      $('jkep').textContent = '¥' + (x.pay != null ? x.pay : o.job.pay).toLocaleString();
      $('jker').textContent = x.raise || 'Raise 1 of 3';
      $('jkel').innerHTML = '<b>' + o.job.boss + ':</b> ' + (x.line || '');
      $('jkea').innerHTML = o.weekNote ? o.weekNote(k) : '';
      F.classList.remove('jk-on'); F.classList.add('jk-done');
    };
    function reset() {
      T.forEach(clearTimeout); T = []; gen++; k.gen = gen; k.on = false;
      F.classList.remove('jk-on', 'jk-done', 'jk-red', 'jk-shake'); k.hush(); toasts.innerHTML = '';
      k.time(0); k.pay(0); k.task(o.taskIdle || 'Not started', 0);
      o.reset && o.reset(k);
    }
    function begin() { reset(); k.on = true; F.classList.add('jk-on'); o.begin(k); }
    k.reset = reset;
    F.addEventListener('click', function (e) { if (e.target.closest('[data-jk-go]')) { e.stopPropagation(); begin(); } });

    // controls under the frame
    function group(lbl, list, key) {
      var c = el('div', 'ctrl'); c.appendChild(el('span', 'lbl', lbl));
      list.forEach(function (x, i) {
        var b = el('button', '', x[1]); b.type = 'button'; b.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');
        b.addEventListener('click', function () { c.querySelectorAll('button').forEach(function (y) { y.setAttribute('aria-pressed', y === b ? 'true' : 'false'); }); k[key] = x[0]; reset(); });
        c.appendChild(b);
      });
      return c;
    }
    var g1 = group('Shift', o.shifts, 'v'), g2 = group('Week', o.weeks, 'w');
    F.after(g1); g1.after(g2);
    reset();
    return k;
  };
})();
