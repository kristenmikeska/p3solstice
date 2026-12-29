/* Persona 3: Equinox · The exam board (Dec 28 2026; Kat's yes to demo 122, version A, mockups/equinox-ideas/exam-board.html:
   "An animation of Solar looking up at the board could be lovely. Yes, the friends who are also classmates in her grade, who
   would have taken the exam too, should show.").
   On every exam-results morning (calendar.js `exams[].results`: 5/24, 7/17, 10/25, 12/18) game/ui.js resultsBoard() calls
   G.postExam(id) and draws the static rankings list. This file, without touching ui.js or core.js:
     1. Wraps FemcGame.postExam / examResult (ui.js reads them through the same FemcGame object at call time) and renames the
        board: Solar's place, every score and the stat rewards are exactly core.js examResult's (her real rank); only the
        other 40 names change. Instead of Solstice's 40 rivals the list is her year at Gekkoukan as Equinox has it: her 3-F
        classmates (Haechan, Yukari, Junpei, Fuuka, Aigis, Hanni, Hyein, Minji) and the third-years in the other classes
        (EQUINOX-PLAN "Everyone's days": Jungwon, Jihoon, Cherry, Jaehyun, Yunjin, Chaewon, Sakura, Kazuha, Mark, Danielle,
        Jaemin, Chenle, Sunoo, Jay, Sunghoon, the Hate Club four, and Rio), each only once they'd have sat that exam (their
        first school day on or before its first day), never someone lost (dead.<id>), and, outside S.E.E.S. and 3-F, only
        once Solar has met them. Eunchae and Niki are second-years and Mitsuru and Akihiko have graduated, so none of them.
        The rest is Solstice's own year (questions.js `rivals`: Kenji, Kazushi, Yuko, Hidetoshi, Ayane, Kondo…). Names are
        surname first, as a Japanese school posts them; Solar's surname box is empty, as on the register. Who ranks where is
        seeded per save (S.runId) and exam, so a reload shows the same sheet: each person has a strength (Aigis near the
        top, Jungwon and Fuuka high, Haechan aiming for the middle, Junpei low…) and the sorted names fill the board's slots
        around Solar's.
     2. Plays version A over the static list, as a full-screen layer: the hallway (or the board close-up once
        EQUINOX-ART-TODO 118A exists), the sheet is dropped and pinned (page + two taps), the rows fill in from the top, friends
        get a small red tick, a red ring hunts down the list (a short pause on each friend) and lands on her name, and a red
        marker circle is drawn round it. Solar looks up at it from the bottom-left corner: her Equinox bust rising and
        tilting slightly (code only) until her look-up sheet exists (EQUINOX-ART-TODO 118B, a 3×2 flipbook played once and
        held on its last frame). Then it fades away to the usual list, its note and Continue.
   Skip: a click / tap or any key jumps to the end state; a second one (or 2.6 s on the end state) closes it. Keys are
   caught on window in the capture phase so the list's Continue underneath never sees them (and the keyup after the close
   is swallowed too). Reduced motion / `html.eqx-still` / Performance: no drop, hunt or rise; the end state fades in.
   Sound: equinox/scenesfx.js's player (FemcEqxSfx.play, else __eqxSfx), so it follows the SFX settings and volume.
   Art (wired, safe if missing; an image that fails to load just isn't used):
     BOARD_BG    assets/femc/bg/eqx-exam-board.webp                   (118A; else bg/eqx-school-hallway.webp)
     LOOK_SHEET  assets/femc/equinox/art/exam/solar-lookup.webp        (118B, 3 columns × 2 rows, frames left to right, top row first)
   Loads on femc-equinox-game.html after core.js (anywhere after it; before or after game/ui.js). Returns at once unless
   FEMC_GAME_CONFIG.id === 'equinox'. `?noexamboard=1` turns the animation off (the names stay).
   Debug: window.__eqxExamBoard('midterm1') plays it now over whatever is up (no rewards, nothing saved);
   window.__eqxExamBoard.board('final2') returns the renamed board; window.__eqxExamBoard.close(). */
(function () {
  'use strict';
  const W = window;
  const CFG = W.FEMC_GAME_CONFIG;
  if (!CFG || CFG.id !== 'equinox') return;
  const OFF = /[?&]noexamboard=1/.test((W.location && W.location.search) || '');
  const G = () => W.FemcGame;
  const root = document.documentElement;
  const reduced = W.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  const still = () => reduced.matches || root.classList.contains('eqx-still') || root.classList.contains('g-perf');
  const BOARD_BG = 'assets/femc/bg/eqx-exam-board.webp?v=1';
  const HALL_BG = 'assets/femc/bg/eqx-school-hallway.webp';
  const LOOK_SHEET = 'assets/femc/equinox/art/exam/solar-lookup.webp?v=1';
  const FACE = 'assets/femc/portraits/solar-equinox/serious.webp';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

  /* ── Her year ──
     id (dead.<id> and the seed), name (surname first), link (isMet / deadLink), from (first school day), open (no meeting
     needed: S.E.E.S. and the 3-F exchange students), cls (3-F or not, for the tick's title), st / sp (strength and spread). */
  const YEAR = [
    { id: 'aigis', name: 'Aigis', link: 'aigis', open: true, f: 1, st: 0.995, sp: 0.01 },
    { id: 'yukari', name: 'Takeba Yukari', link: 'yukari', open: true, f: 1, st: 0.72, sp: 0.2 },
    { id: 'junpei', name: 'Iori Junpei', link: 'junpei', open: true, f: 1, st: 0.1, sp: 0.12 },
    { id: 'fuuka', name: 'Yamagishi Fuuka', link: 'fuuka-chenle', open: true, f: 1, st: 0.91, sp: 0.08, solo: false },
    { id: 'haechan', name: 'Lee Donghyuck', link: 'haechan', open: true, f: 1, from: '4/15', st: 0.5, sp: 0.1 },
    { id: 'hanni', name: 'Pham Hanni', link: 'hanni', open: true, f: 1, from: '4/15', st: 0.55, sp: 0.25 },
    { id: 'hyein', name: 'Lee Hyein', link: 'hyein', open: true, f: 1, from: '4/15', st: 0.42, sp: 0.2 },
    { id: 'minji', name: 'Kim Minji', link: 'minji', open: true, f: 1, from: '4/15', st: 0.7, sp: 0.2 },
    { id: 'jungwon', name: 'Yang Jungwon', link: 'jungwon', from: '4/15', st: 0.94, sp: 0.06 },
    { id: 'jihoon', name: 'Park Jihoon', link: 'jihoon', from: '4/15', st: 0.6, sp: 0.3 },
    { id: 'cherry', name: 'Kim Cherry', link: 'cherry', from: '4/15', st: 0.4, sp: 0.3 },
    { id: 'jaehyun', name: 'Lee Jaehyun', link: 'jaehyun', from: '4/15', st: 0.7, sp: 0.2 },
    { id: 'yunjin', name: 'Huh Yunjin', link: 'yunjin', from: '4/15', st: 0.55, sp: 0.25 },
    { id: 'rio', name: 'Iwasaki Rio', link: 'rio-saori', st: 0.35, sp: 0.25, solo: false },
    { id: 'chaewon', name: 'Kim Chaewon', link: 'chaewon', from: '6/28', st: 0.65, sp: 0.2 },
    { id: 'sakura', name: 'Miyawaki Sakura', link: 'sakura', from: '6/28', st: 0.6, sp: 0.25 },
    { id: 'kazuha', name: 'Nakamura Kazuha', link: 'kazuha', from: '6/28', st: 0.7, sp: 0.2 },
    { id: 'mark', name: 'Lee Mark', link: 'mark', from: '7/1', st: 0.7, sp: 0.25 },
    { id: 'danielle', name: 'Marsh Danielle', link: 'danielle', from: '7/7', st: 0.6, sp: 0.25 },
    { id: 'jaemin', name: 'Na Jaemin', link: 'jaemin-sunoo', from: '7/14', st: 0.45, sp: 0.3, solo: false },
    { id: 'chenle', name: 'Zhong Chenle', link: 'fuuka-chenle', from: '7/14', st: 0.8, sp: 0.15, solo: false },
    { id: 'sunoo', name: 'Kim Sunoo', link: 'jaemin-sunoo', from: '7/20', st: 0.5, sp: 0.25, solo: false },
    { id: 'jay', name: 'Park Jongseong', link: 'trio', from: '7/20', st: 0.45, sp: 0.3, solo: false },
    { id: 'sunghoon', name: 'Park Sunghoon', link: 'trio', from: '7/20', st: 0.5, sp: 0.3, solo: false },
    { id: 'junkyu', name: 'Kim Junkyu', link: 'hateclub', from: '9/1', st: 0.45, sp: 0.3, solo: false },
    { id: 'jaehyuk', name: 'Yoon Jaehyuk', link: 'hateclub', from: '9/1', st: 0.55, sp: 0.3, solo: false },
    { id: 'asahi', name: 'Hamada Asahi', link: 'hateclub', from: '9/1', st: 0.6, sp: 0.3, solo: false },
    { id: 'hyunsuk', name: 'Choi Hyunsuk', link: 'hateclub', from: '9/1', st: 0.5, sp: 0.3, solo: false }
  ];
  const CLASS_F = ['aigis', 'yukari', 'junpei', 'fuuka', 'haechan', 'hanni', 'hyein', 'minji'];

  function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rand(key) { let x = Math.sin(hash(key) % 100003 + 1) * 43758.5453; return x - Math.floor(x); }

  function examFirstDay(id) {
    const e = ((G().D.cal || {}).exams || []).find(x => x.id === id);
    return e && e.days && e.days[0];
  }
  function sat(p, id) {
    const g = G(), S = g.S, flags = S.flags || {};
    if (flags[`dead.${p.id}`]) return false;
    if (p.solo !== false && g.deadLink && g.deadLink(p.link)) return false;
    const first = examFirstDay(id);
    if (p.from && first && g.dayOf(p.from) > g.dayOf(first)) return false;
    if (!p.open && !(g.isMet && g.isMet(p.link))) return false;
    return true;
  }
  const flip = n => { const k = String(n).split(' '); return k.length === 2 ? `${k[1]} ${k[0]}` : n; };

  // The board core.js made, renamed (same order, scores, place and length). Leaves `r` alone and returns a copy.
  function rename(r, id) {
    if (!r || !Array.isArray(r.board) || r.eqxNamed) return r;
    const g = G(), run = (g.S && g.S.runId) || 'run';
    const slots = r.board.length - 1;
    const friends = YEAR.filter(p => sat(p, id));
    const fill = (g.D.q && g.D.q.rivals) || [];
    const people = friends.slice(0, slots).map(p => ({ name: p.name, friend: p.id, k: p.st + p.sp * (rand(`${run}|${id}|${p.id}`) - 0.5) }));
    for (let i = 0; people.length < slots && i < fill.length; i++) people.push({ name: flip(fill[i]), k: 0.08 + 0.84 * rand(`${run}|${id}|fill|${i}`) });
    for (let i = 0; people.length < slots; i++) people.push({ name: `Student ${i + 1}`, k: rand(`${run}|${id}|x|${i}`) });
    people.sort((a, b) => b.k - a.k);
    let n = 0;
    const board = r.board.map(b => b.me ? { ...b, name: 'Solar' } : { ...b, name: people[n].name, friend: people[n++].friend || null });
    return { ...r, board, eqxNamed: true };
  }

  /* ── The hooks ── */
  function hook() {
    const g = G();
    if (!g || g.__eqxExamBoard) return !!g;
    g.__eqxExamBoard = true;
    const post = g.postExam, res = g.examResult;
    if (typeof res === 'function') g.examResult = function (id) { return rename(res.apply(this, arguments), id); };
    if (typeof post === 'function') g.postExam = function (id) {
      const r = rename(post.apply(this, arguments), id);
      if (!OFF) setTimeout(() => play(id, r), 0); // after ui.js has drawn the static list
      return r;
    };
    return true;
  }
  if (!hook()) document.addEventListener('DOMContentLoaded', hook);

  /* ── The look ── */
  const css = document.createElement('style');
  css.id = 'eqx-examboard-css';
  css.textContent = `
.eqxb { position: fixed; inset: 0; z-index: 2147482500; overflow: hidden; container-type: size; background: #0a0304; color: #0a0304;
  --bone: #f6efe9; --red: #d7102c; --red2: #ff5a5f; --crim: #8f0b1f; --u: min(1cqh, 1.7cqw);
  font-family: "Avenir Next", "Barlow Semi Condensed", "Helvetica Neue", sans-serif; cursor: pointer; opacity: 0; transition: opacity .35s ease; }
.eqxb.on { opacity: 1; }
.eqxb.out { opacity: 0; transition-duration: .45s; }
.eqxb-bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; filter: brightness(.5) saturate(.8); }
.eqxb.art .eqxb-bg { filter: brightness(.72) saturate(.9); }
.eqxb-vig { position: absolute; inset: 0; pointer-events: none; background: radial-gradient(ellipse at 58% 45%, transparent 35%, rgba(10, 3, 4, .78) 100%); }
.eqxb-sheet { position: absolute; left: 58%; top: 5cqh; width: min(60cqw, 100cqh); height: 88cqh; box-sizing: border-box; padding: calc(var(--u) * 3.4) calc(var(--u) * 3) calc(var(--u) * 2.4);
  transform: translateX(-50%) rotate(-1deg); background: var(--bone); box-shadow: 0 2cqh 5cqh rgba(0, 0, 0, .7); display: flex; flex-direction: column; }
.eqxb.go .eqxb-sheet { animation: eqxb-pin .5s cubic-bezier(.3, 1.4, .5, 1) both; }
@keyframes eqxb-pin { from { transform: translateX(-50%) translateY(-95cqh) rotate(-8deg); } }
.eqxb-sheet::before, .eqxb-sheet::after { content: ""; position: absolute; top: calc(var(--u) * 1.3); width: calc(var(--u) * 2); height: calc(var(--u) * 2); border-radius: 50%;
  background: var(--red); box-shadow: 0 .4cqh .4cqh rgba(0, 0, 0, .5); }
.eqxb-sheet::before { left: calc(var(--u) * 2.4); } .eqxb-sheet::after { right: calc(var(--u) * 2.4); }
.eqxb-k { margin: 0; text-align: center; font: 600 calc(var(--u) * 1.4)/1 "Avenir Next", "Helvetica Neue", sans-serif; letter-spacing: .3em; text-transform: uppercase; color: #6b4a46; }
.eqxb-h { margin: calc(var(--u) * .8) 0 calc(var(--u) * 1.6); text-align: center; font: italic 900 calc(var(--u) * 2.9)/1.05 "Avenir Next Condensed", "Barlow Condensed", "Arial Narrow", sans-serif;
  letter-spacing: .12em; text-transform: uppercase; color: var(--crim); }
.eqxb-list { position: relative; flex: 1; display: grid; grid-auto-flow: column; grid-template-rows: repeat(var(--rows), 1fr); column-gap: calc(var(--u) * 3); }
.eqxb-row { position: relative; display: flex; align-items: center; gap: calc(var(--u) * 1); border-bottom: .15cqh solid #d8c9bc; font: 600 calc(var(--u) * 1.75)/1.1 "Avenir Next", "Helvetica Neue", sans-serif;
  opacity: 0; white-space: nowrap; }
.eqxb-row.in { animation: eqxb-row .22s ease-out forwards; }
.eqxb.flat .eqxb-row { opacity: 1; animation: none; }
@keyframes eqxb-row { from { opacity: 0; transform: translateX(-1cqw); } to { opacity: 1; } }
.eqxb-row b { width: calc(var(--u) * 3); text-align: right; font: italic 900 calc(var(--u) * 1.9)/1 "Avenir Next Condensed", "Barlow Condensed", sans-serif; color: var(--crim); }
.eqxb-row span { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.eqxb-row i { font: italic 800 calc(var(--u) * 1.7)/1 "Avenir Next Condensed", "Barlow Condensed", sans-serif; color: #5a3a36; }
.eqxb-row.me span { font-weight: 800; }
.eqxb-box { display: inline-block; width: calc(var(--u) * 3.6); height: calc(var(--u) * 1.5); margin-right: calc(var(--u) * .6); vertical-align: -.15em; border: .14cqh solid #9a7f7c; }
.eqxb-tk { position: absolute; left: calc(var(--u) * -1.9); top: 50%; width: calc(var(--u) * 1.6); height: calc(var(--u) * 1.6); margin-top: calc(var(--u) * -.85); }
.eqxb-tk path { fill: none; stroke: var(--red); stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 20; stroke-dashoffset: 20; }
.eqxb-row.in .eqxb-tk path, .eqxb.flat .eqxb-tk path { animation: eqxb-draw .3s .15s ease-out forwards; }
.eqxb.flat .eqxb-tk path { animation-delay: 0s; }
.eqxb-circ { position: absolute; left: calc(var(--u) * -2.2); right: calc(var(--u) * -1); top: -1.1cqh; bottom: -.4cqh; pointer-events: none; overflow: visible; }
.eqxb-circ ellipse { fill: none; stroke: var(--red); stroke-width: 2.2; stroke-dasharray: 260; stroke-dashoffset: 260; animation: eqxb-draw .6s .1s ease-out forwards; }
.eqxb.flat .eqxb-circ ellipse { animation-duration: .01s; animation-delay: 0s; }
@keyframes eqxb-draw { to { stroke-dashoffset: 0; } }
.eqxb-eye { position: absolute; z-index: 5; left: 0; top: 0; width: calc(var(--u) * 7); height: calc(var(--u) * 7); border-radius: 50%; border: .4cqh solid var(--red2);
  box-shadow: 0 0 2cqh var(--red), inset 0 0 1.4cqh rgba(215, 16, 44, .45); pointer-events: none; opacity: 0;
  transition: transform .26s cubic-bezier(.45, 0, .2, 1), opacity .2s; }
.eqxb-eye.on { opacity: 1; }
.eqxb-me { position: absolute; left: -2cqw; bottom: -14cqh; height: 74cqh; aspect-ratio: 899 / 992; transform-origin: 50% 100%; pointer-events: none;
  filter: drop-shadow(0 0 3cqh rgba(0, 0, 0, .65)) brightness(.92); transition: transform 1.6s cubic-bezier(.3, 0, .2, 1), filter 1.6s ease; }
.eqxb-me img { width: 100%; height: 100%; object-fit: contain; object-position: 50% 100%; }
.eqxb.up .eqxb-me { transform: translateY(-3.5cqh) rotate(-3.5deg); filter: drop-shadow(0 0 3cqh rgba(0, 0, 0, .65)) brightness(1.04); }
.eqxb-me.sheet { bottom: 0; left: 0; height: 80cqh; aspect-ratio: var(--ar, .75); background-repeat: no-repeat; background-size: 300% 200%; transition: none; }
.eqxb.up .eqxb-me.sheet { transform: none; }
.eqxb.flat .eqxb-me { transition: none; }
.eqxb-tap { position: absolute; right: 2.4cqw; bottom: 3cqh; font: italic 800 calc(var(--u) * 1.6)/1 "Avenir Next Condensed", "Barlow Condensed", sans-serif; letter-spacing: .2em;
  text-transform: uppercase; color: rgba(246, 239, 233, .55); pointer-events: none; }
@media (max-aspect-ratio: 1/1) {
  .eqxb { --u: min(.9cqh, 2cqw); }
  .eqxb-sheet { left: 50%; width: 94cqw; top: 4cqh; height: 74cqh; }
  .eqxb-me { height: 34cqh; bottom: -6cqh; left: -4cqw; }
  .eqxb-me.sheet { height: 30cqh; bottom: 0; }
}`;
  (document.head || document.documentElement).appendChild(css);

  /* ── Sound ── */
  function sfx(name) {
    try {
      if (W.FemcEqxSfx && W.FemcEqxSfx.play) W.FemcEqxSfx.play(name);
      else if (W.__eqxSfx) W.__eqxSfx(name);
    } catch (e) { /* sound is optional */ }
  }

  /* ── Art probes (each tried once a page; a missing file is remembered) ── */
  const probes = {};
  function probe(src) {
    return probes[src] ||= new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = src; });
  }

  /* ── The animation ── */
  let cur = null;
  function close(now) {
    if (!cur) return;
    const c = cur; cur = null;
    c.timers.forEach(clearTimeout);
    W.removeEventListener('keydown', c.key, true);
    W.removeEventListener('keyup', c.up, true);
    // swallow the keyup of the key that closed it, so a Space / Enter doesn't press Continue underneath
    if (c.closingKey) { const sw = e => { e.preventDefault(); e.stopImmediatePropagation(); W.removeEventListener('keyup', sw, true); }; W.addEventListener('keyup', sw, true); setTimeout(() => W.removeEventListener('keyup', sw, true), 700); }
    if (now || still()) { c.el.remove(); return; }
    c.el.classList.add('out');
    setTimeout(() => c.el.remove(), 480);
  }

  async function play(id, r) {
    if (!r || !r.board) return;
    close(true);
    const g = G();
    const name = (g.D.q.exams[id] && g.D.q.exams[id].name) || 'Exams';
    const rows = Math.ceil(r.board.length / 2);
    const el = document.createElement('div');
    el.className = 'eqxb';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-label', `${name} results: Solar is ranked ${r.place}`);
    const tick = '<svg class="eqxb-tk" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5 L6.5 12.5 L13.5 3.5"/></svg>';
    el.innerHTML = `<img class="eqxb-bg" alt="" src="${HALL_BG}"><i class="eqxb-vig"></i>
      <div class="eqxb-me" aria-hidden="true"><img alt="" src="${FACE}"></div>
      <div class="eqxb-sheet"><p class="eqxb-k">Gekkoukan High School</p><p class="eqxb-h">${esc(name)} · ${esc(CFG.yearLabel || 'Third-year')} rankings</p>
        <div class="eqxb-list" style="--rows:${rows}">${r.board.map((b, i) => `<div class="eqxb-row${b.me ? ' me' : ''}${b.friend ? ' fr' : ''}">${b.friend ? tick : ''}<b>${i + 1}</b><span>${b.me ? '<u class="eqxb-box"></u>' : ''}${esc(b.name)}</span><i>${b.score}</i></div>`).join('')}<i class="eqxb-eye"></i></div></div>
      <p class="eqxb-tap">Tap to skip</p>`;
    document.body.appendChild(el);
    const c = cur = { el, timers: [], done: false, closingKey: false };
    const flat = still();
    const rowsEl = [...el.querySelectorAll('.eqxb-row')], eye = el.querySelector('.eqxb-eye'), me = el.querySelector('.eqxb-me');
    const at = k => { const rw = rowsEl[k]; eye.style.transform = `translate(${rw.offsetLeft + rw.offsetWidth * 0.32 - eye.offsetWidth / 2}px, ${rw.offsetTop + rw.offsetHeight / 2 - eye.offsetHeight / 2}px)`; };
    const ring = () => { const rw = rowsEl[r.place - 1]; if (rw && !rw.querySelector('.eqxb-circ')) rw.insertAdjacentHTML('beforeend', '<svg class="eqxb-circ" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true"><ellipse cx="50" cy="10" rx="48" ry="8.5"/></svg>'); };
    let sheetIm = null, frameAt = -1;
    const frame = n => { if (!sheetIm || n === frameAt) return; frameAt = n; me.style.backgroundPosition = `${(n % 3) * 50}% ${n < 3 ? 0 : 100}%`; };
    const finish = () => {
      if (c.done || cur !== c) return;
      c.done = true;
      c.timers.forEach(clearTimeout); c.timers = [];
      el.classList.add('flat', 'up');
      rowsEl.forEach(x => x.classList.add('in'));
      eye.classList.remove('on');
      frame(5);
      ring();
      c.timers.push(setTimeout(() => close(), 2600));
    };
    c.key = e => {
      if (cur !== c) return;
      e.preventDefault(); e.stopImmediatePropagation();
      if (e.repeat) return;
      if (c.done) { c.closingKey = true; close(); } else finish();
    };
    c.up = e => { if (cur === c) { e.preventDefault(); e.stopImmediatePropagation(); } };
    W.addEventListener('keydown', c.key, true);
    W.addEventListener('keyup', c.up, true);
    el.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); if (c.done) close(); else finish(); });

    // Art, if it's there (a quick probe: up to 350 ms before the sheet drops; later art still swaps in).
    const art = Promise.all([probe(BOARD_BG), probe(LOOK_SHEET)]).then(([bg, sh]) => {
      if (cur !== c) return;
      if (bg) { el.querySelector('.eqxb-bg').src = BOARD_BG; el.classList.add('art'); }
      if (sh) {
        sheetIm = sh;
        me.innerHTML = ''; me.classList.add('sheet');
        me.style.setProperty('--ar', ((sh.naturalWidth / 3) / (sh.naturalHeight / 2)).toFixed(4));
        me.style.backgroundImage = `url("${LOOK_SHEET}")`;
        frame(c.done || flat ? 5 : 0);
      }
    });
    await Promise.race([art, new Promise(res => setTimeout(res, 350))]);
    if (cur !== c) return;
    requestAnimationFrame(() => el.classList.add('on'));
    if (flat) { finish(); return; }

    // The script. t = ms from now.
    const T = (ms, fn) => c.timers.push(setTimeout(() => { if (cur === c && !c.done) fn(); }, ms));
    el.classList.add('go');
    sfx('page');
    T(380, () => sfx('tap'));
    T(560, () => sfx('tap'));
    // she looks up as it goes up
    T(250, () => {
      el.classList.add('up');
      if (sheetIm) for (let n = 1; n < 6; n++) T(n * 230, () => frame(n));
    });
    let t = 750;
    const fillStep = Math.max(18, Math.min(60, 1500 / rowsEl.length));
    rowsEl.forEach(rw => { T(t, () => rw.classList.add('in')); t += fillStep; });
    t += 350;
    const stop = Math.max(0, Math.min(rowsEl.length - 1, r.place - 1));
    T(t, () => { at(0); eye.classList.add('on'); });
    t += 420;
    const base = Math.max(55, Math.min(240, 2600 / Math.max(1, stop)));
    for (let k = 1; k <= stop; k++) {
      const left = stop - k;
      T(t, () => at(k));
      t += left < 3 ? base + (3 - left) * 90 : base;
      if (rowsEl[k].classList.contains('fr') && k < stop) t += 110;
    }
    T(t + 160, () => { eye.classList.remove('on'); ring(); sfx('tap'); });
    T(t + 900, () => finish());
  }

  W.__eqxExamBoard = function (id) {
    const g = G();
    id = id || (((g.D.cal || {}).exams || [])[0] || {}).id;
    play(id, g.examResult(id));
    return id;
  };
  W.__eqxExamBoard.board = id => G().examResult(id);
  W.__eqxExamBoard.close = () => close(true);
})();
