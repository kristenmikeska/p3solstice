/* Persona 3: Equinox · In between (Nov 30 2026; Kat's pick of demo 116, mockups/equinox-ideas/save-load.html: look A "Walking",
   "the walking is my favorite by far", with look B's tarot card for the tip).
   One file, two pages:
   - femc-equinox-game.html (FEMC_GAME_CONFIG.id === 'equinox'; load after game/ui.js and game/tips.js):
     · The fight loading screen (ui.js openBattle's .g-dh, the only loading screen the game has: the Well, full moons, story
       fights; its still comes from config.js loading()): once the still is up, Solar's Well walk cycle
       (equinox/art/walk/solar-walk-0..5) walks across the bottom as a black silhouette with a red edge, on a red dashed road
       with posts sliding by, and a tarot card (the emblem on its back) turns over to show a tip. It all fades with the still
       when the fight is ready. Not on Go Out trips (equinox/arrival.js has those) and no new loading screen anywhere.
       Tips are the game's own first-time tips (game/tips.js TIPS with Equinox's FEMC_GAME_TIPS edits, equinox/ui.js): the
       ones the player has already seen first, else the basics; long ones and any that name Tartarus are skipped.
     · The autosave mark: the engine saves after everything you do (core.js save → onChange), so the mark shows only when the
       autosave moves to a new part of the day (day or time-of-day changed), at most once every 8 seconds, and waits while a
       scene, rank-up, date card, fight or the save screen is up (dropped after 30 s). A pen signs a line of ink, "Signed" is
       stamped, bottom right; it never takes clicks or focus.
   - femc-equinox.html: TURNED OFF (Kat, Nov 30: too busy); the title page no longer loads this file. Was: while Continue is the chosen entry, a page torn out
     of the sign-out book sits above the menu: the autosave's date, where she left off (the sign-out book's rule, ledger.js
     where()), the time of day and 24-hour time, play time and level, when it was signed, and the last party she took down
     the Well (the battle save's party). Read straight from localStorage 'kg-femc-equinox' (the title page has no engine);
     day types use window.FEMC_GAME_CALENDAR when the page loads equinox/data/calendar.js, else Sundays only.
   Reduced motion (prefers-reduced-motion, html.eqx-still / the Performance setting): no walking (a still silhouette), the card
   already turned, the ink already written, fades only. Nothing is saved and no engine file is touched.
   `?nobetween=1` turns it all off. Debug: window.__eqxBetween.loading() / .mark() / .tips(). */
(function () {
  'use strict';
  if (/[?&]nobetween=1/.test((window.location && window.location.search) || '')) return;
  const W = window, CFG = W.FEMC_GAME_CONFIG;
  const TITLE = !CFG && document.querySelector('.eq-stage.f-title');
  // Kat, Nov 30: no Continue card on the title ("it makes the screen too busy"); its code below is kept but never runs.
  if (TITLE) return;
  if (!TITLE && (!CFG || CFG.id !== 'equinox')) return;
  const G = () => W.FemcGame;
  const reduced = W.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  const still = () => reduced.matches || document.documentElement.classList.contains('eqx-still');
  const esc = t => String(t == null ? '' : t).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  const HOURS = { early: 7.5, morning: 9.5, lunch: 12.5, afternoon: 14.5, after: 16.5, evening: 19.5, late: 24 }; // as ledger.js
  const hhmm = h => `${String(Math.floor(h)).padStart(2, '0')}:${h % 1 ? '30' : '00'}`;
  const ROMAN = ['0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI'];
  const PEN = '<svg viewBox="0 0 100 34" aria-hidden="true"><path class="ink" d="M4 22c6-14 10-14 14-10s-2 14 6 10 8-18 14-12-4 16 4 12 10-14 16-14-2 16 6 14 8-12 14-10 4 8 10 6 6-4 8-2"/><g class="nib"><path d="M0 0l6-10 3 2-6 10z"/></g></svg>';

  const css = document.createElement('style');
  css.id = 'eqx-between-css';
  const VARS = `--red: #d7102c; --red2: #ff5a5f; --crim: #8f0b1f; --blood: #2a0509; --clot: #4a0a12; --ink: #0a0304; --bone: #f6efe9; --ash: #9a7f7c;
  --loud: "Avenir Next Condensed", "Barlow Condensed", "Arial Narrow", sans-serif; --body: "Avenir Next", "Barlow Semi Condensed", "Helvetica Neue", sans-serif;
  --swing: cubic-bezier(.6, 0, .2, 1); --spring: cubic-bezier(.2, 1.4, .4, 1);`;
  css.textContent = TITLE ? `
/* The title's Continue: a page torn out of the sign-out book */
.eqb-cont { ${VARS} position: absolute; z-index: 4; right: 8cqw; top: 3.4cqw; width: 25cqw; padding: 1.3cqw 1.4cqw 1.5cqw; pointer-events: none;
  background: #efe5dc; color: var(--ink); background-image: repeating-linear-gradient(transparent 0 2.2cqw, rgba(143, 11, 31, .18) 2.2cqw 2.3cqw);
  clip-path: polygon(0 1%, 4% 0, 9% 1.5%, 15% 0, 22% 1.2%, 30% 0, 38% 1.4%, 47% 0, 56% 1.2%, 64% 0, 73% 1.5%, 82% 0, 91% 1.2%, 100% 0, 100% 100%, 0 100%);
  filter: drop-shadow(0 .6cqw .8cqw rgba(10, 3, 4, .5)); opacity: 0; transform: translateX(3cqw) rotate(-2deg); transition: opacity .35s, transform .5s var(--spring); }
.eqb-cont.on { opacity: 1; transform: rotate(-2deg); }
.eqb-cont .k { display: block; font: italic 800 .95cqw/1 var(--loud); letter-spacing: .3em; text-transform: uppercase; color: var(--crim); }
.eqb-cont .big { margin-top: .35cqw; font: italic 900 2.9cqw/1 var(--loud); text-transform: uppercase; color: var(--crim); }
.eqb-cont .pic { position: relative; height: 8.6cqw; margin: .8cqw 0; overflow: hidden; background: var(--blood); }
.eqb-cont .pic img { width: 100%; height: 100%; object-fit: cover; display: block; filter: sepia(.5) hue-rotate(-30deg) saturate(1.4) brightness(.85); }
.eqb-cont dl { display: grid; grid-template-columns: auto 1fr; gap: .35cqw .9cqw; margin: 0; font: 600 1.15cqw/1.2 var(--body); }
.eqb-cont dt { font: italic 800 1cqw/1.2 var(--loud); letter-spacing: .2em; text-transform: uppercase; color: var(--crim); }
.eqb-cont dd { margin: 0; }
.eqb-cont .party { display: flex; gap: .4cqw; margin-top: .8cqw; }
.eqb-cont .party img { width: 3.2cqw; height: 3.2cqw; object-fit: cover; object-position: 50% 12%; border-radius: 50%; background: var(--blood); box-shadow: 0 0 0 .18cqw var(--crim); }
@media (prefers-reduced-motion: reduce) { .eqb-cont { transition: opacity .2s; transform: rotate(-2deg); } }` : `
/* The fight loading screen: Solar walking, a tarot card with a tip */
.eqb { ${VARS} position: absolute; inset: 0; z-index: 3; pointer-events: none; opacity: 0; animation: eqbIn .5s 1.1s ease both; }
@keyframes eqbIn { to { opacity: 1; } }
.eqb .posts { position: absolute; left: 0; right: 0; bottom: 12vh; height: 26vh; background: repeating-linear-gradient(90deg, transparent 0 22vw, rgba(143, 11, 31, .55) 22vw 22.6vw);
  animation: eqbRoad 2.8s linear infinite; -webkit-mask: linear-gradient(transparent, #000 60%); mask: linear-gradient(transparent, #000 60%); }
@keyframes eqbRoad { to { background-position: -22.6vw 0; } }
.eqb .ground { position: absolute; left: 0; right: 0; bottom: 12vh; height: 3px; background: repeating-linear-gradient(90deg, var(--red) 0 6vw, transparent 6vw 7vw); animation: eqbGround .9s linear infinite; }
@keyframes eqbGround { to { background-position: -7vw 0; } }
.eqb .walker { position: absolute; left: 0; bottom: 12vh; height: min(34vh, 60vw); aspect-ratio: 367 / 517; background: center bottom / contain no-repeat; will-change: transform;
  filter: brightness(0) drop-shadow(.35vh 0 0 var(--red)) drop-shadow(-.2vh 0 0 var(--red2)); }
/* Kat, Nov 30: the card mustn't feel overwhelming: about two-thirds of its first size (and a touch wider, so a long tip still fits). */
.eqb .card { position: absolute; right: 5vw; top: 8vh; height: min(32vh, 56vw); aspect-ratio: 5 / 7; perspective: 110vh; }
.eqb .in { position: absolute; inset: 0; transform-style: preserve-3d; transition: transform 1s var(--swing); }
.eqb.turn .in { transform: rotateY(180deg); }
.eqb .face, .eqb .back { position: absolute; inset: 0; backface-visibility: hidden; -webkit-backface-visibility: hidden; border-radius: 1vh;
  box-shadow: 0 0 0 .3vh var(--bone), 0 0 0 .65vh var(--blood), 0 0 0 .8vh var(--crim), 0 1.4vh 3.5vh rgba(0, 0, 0, .7); }
.eqb .back { background: radial-gradient(circle at 50% 45%, var(--clot), var(--blood) 55%, var(--ink)); display: grid; place-items: center; }
.eqb .back img { width: 80%; filter: drop-shadow(0 0 1vh rgba(0, 0, 0, .6)); }
.eqb .face { transform: rotateY(180deg); background: linear-gradient(170deg, #f6efe9, #e3d2c9); color: var(--ink); padding: 1.9vh 1.6vh 1.6vh; display: flex; flex-direction: column; align-items: center; text-align: center; box-sizing: border-box; overflow: hidden; }
.eqb .face i { font: 900 2.9vh/1 Georgia, serif; color: var(--crim); font-style: normal; }
.eqb .face h4 { margin: .8vh 0 .7vh; font: italic 900 1.85vh/1.05 var(--loud); letter-spacing: .12em; text-transform: uppercase; }
.eqb .face p { margin: 0; font: 500 1.45vh/1.35 var(--body); }
.eqb .face .rule { width: 60%; height: .25vh; margin: auto 0 0; background: var(--crim); flex: none; }
.eqb .face small { margin-top: .7vh; font: 700 1.1vh/1 var(--body); letter-spacing: .24em; text-transform: uppercase; color: var(--crim); }
.eqb.turn .card { animation: eqbHover 3s ease-in-out infinite; }
@keyframes eqbHover { 50% { transform: translateY(-1.2vh) rotate(-1.5deg); } }
.eqb.still { animation-duration: .3s; animation-delay: .1s; }
.eqb.still .posts, .eqb.still .ground, .eqb.still .card { animation: none; }
.eqb.still .in { transition: none; }
.eqb.still .walker { left: 50%; transform: translateX(-50%); }
@media (max-width: 640px) { .eqb .card { right: 50%; margin-right: calc(min(26vh, 56vw) * -5 / 14); top: 5vh; height: min(26vh, 56vw); } .eqb .posts, .eqb .ground, .eqb .walker { bottom: 9vh; } .eqb .walker { height: min(26vh, 50vw); } }

/* The autosave mark */
.eqb-mark { ${VARS} position: fixed; z-index: 2200; right: max(16px, 2.4vw); bottom: max(16px, 3vh); display: flex; align-items: center; gap: 12px; padding: 10px 16px 10px 18px;
  background: rgba(10, 3, 4, .92); border: 2px solid var(--clot); color: var(--bone); pointer-events: none; clip-path: polygon(3% 0, 100% 0, 97% 100%, 0 100%);
  opacity: 0; transform: translateY(14px); transition: opacity .35s, transform .45s var(--spring); }
.eqb-mark.on { opacity: 1; transform: none; }
.eqb-mark .w { font: italic 800 15px/1 var(--loud); letter-spacing: .2em; text-transform: uppercase; }
.eqb-mark .w small { display: block; margin-top: 4px; font: 600 11px/1 var(--body); letter-spacing: .08em; text-transform: none; color: var(--ash); }
.eqb-mark .g { position: relative; width: 110px; height: 38px; }
.eqb-mark svg { width: 100%; height: 100%; overflow: visible; }
.eqb-mark .ink { fill: none; stroke: var(--bone); stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 240; stroke-dashoffset: 240; }
.eqb-mark.on .ink { animation: eqbInk 1.3s .2s ease-in-out forwards; }
.eqb-mark .nib { fill: var(--red); transform: translate(4px, 22px); }
.eqb-mark.on .nib { animation: eqbNib 1.3s .2s ease-in-out forwards; }
@keyframes eqbInk { to { stroke-dashoffset: 0; } }
@keyframes eqbNib { 0% { transform: translate(4px, 22px); } 20% { transform: translate(18px, 12px); } 40% { transform: translate(34px, 26px); } 60% { transform: translate(52px, 10px); } 80% { transform: translate(70px, 24px); } 100% { transform: translate(92px, 16px); } }
.eqb-mark .stamp { position: absolute; right: 10px; top: -12px; padding: 2px 7px; font: italic 900 13px/1 var(--loud); letter-spacing: .14em; text-transform: uppercase;
  border: 2px solid var(--red); color: var(--red); background: rgba(10, 3, 4, .9); transform: rotate(-12deg) scale(2); opacity: 0; }
.eqb-mark.on .stamp { animation: eqbStamp .35s cubic-bezier(.3, 1.9, .45, 1) 1.5s forwards; }
@keyframes eqbStamp { to { transform: rotate(-12deg) scale(1); opacity: 1; } }
.eqb-mark.still { transform: none; transition: opacity .3s; }
.eqb-mark.still .ink { stroke-dashoffset: 0; animation: none; }
.eqb-mark.still .nib { transform: translate(92px, 16px); animation: none; }
.eqb-mark.still .stamp { animation: none; transform: rotate(-12deg); opacity: 1; }
@media (max-width: 640px) { .eqb-mark .g { width: 80px; height: 28px; } }`;
  document.head.appendChild(css);

  /* ════ The title page: the Continue card ════ */
  if (TITLE) {
    const SAVE_KEY = 'kg-femc-equinox';
    const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const SLOTN = { early: 'Early Morning', morning: 'Morning', lunch: 'Lunchtime', afternoon: 'Afternoon', after: 'After School', evening: 'Evening', late: 'Late Night', darkhour: 'Dark Hour' };
    const read = () => { try { const s = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'); return s && s.started ? s : null; } catch (e) { return null; } };
    // Day 0 is 4/6/2010 (equinox/data/calendar.js); a month before April is in 2011.
    const cal = () => W.FEMC_GAME_CALENDAR || { year: 2010, start: '4/6' };
    const dateOf = d => { const c = cal(), [m, dd] = String(c.start).split('/').map(Number); return new Date(c.year, m - 1, dd + d); };
    const mdDate = md => { const c = cal(), [m, d] = String(md).split('/').map(Number), [sm] = String(c.start).split('/').map(Number); return new Date(c.year + (m < sm ? 1 : 0), m - 1, d); };
    function dayType(t) { // school / exam / off, as core.js dayInfo reads the calendar
      const c = W.FEMC_GAME_CALENDAR, md = `${t.getMonth() + 1}/${t.getDate()}`;
      if (c && (c.exams || []).some(e => (e.days || []).includes(md))) return 'exam';
      if ((c && c.weekend || [0]).includes(t.getDay())) return 'off';
      if (c && c.holidays && c.holidays[md]) return 'off';
      if (c && (c.breaks || []).some(b => t >= mdDate(b.from) && t <= mdDate(b.to))) return 'off';
      return 'school';
    }
    function where(s, t) { // ledger.js where(), on the raw save
      if (s.handoff && s.handoff.status === 'pending') return ['The Dark Hour', 'darkhour-dorm-lounge'];
      if (s.phase === 'prologue') return ['Iwatodai Dorm', 'iwotodaidorm-outside'];
      const type = dayType(t), school = type === 'school' || type === 'exam';
      switch (s.slot) {
        case 'early': return school ? ['Monorail', 'train-car-inside'] : ['Dorm · her room', 'solar-dormroom-day'];
        case 'morning': case 'afternoon': return school ? ['Gekkoukan · classroom', 'gekkoukan-classroom-day'] : ['Dorm · lounge', 'iwatodaidorm-livingroom'];
        case 'lunch': return school ? ['Gekkoukan · hallway', 'school-hallway'] : ['Dorm · dining room', 'iwatodaidorm-diningroom'];
        case 'after': return school ? ['Gekkoukan · after class', 'gekkoukan-classroom-evening'] : ['Iwatodai Dorm · front', 'iwotodaidorm-outside'];
        case 'evening': return ['Dorm · lounge', 'iwatodaidorm-livingroom-night'];
        case 'late': return ['Dorm · her room', 'solar-dormroom-night'];
        default: return ['Iwatodai Dorm', 'iwotodaidorm-outside'];
      }
    }
    function cardHtml(s) {
      if (s.epi) return ''; // Equinox has no epilogue saves; nothing to guess at
      const t = dateOf(s.day || 0), md = `${t.getMonth() + 1}/${t.getDate()}`, [w, bg] = where(s, t), type = dayType(t);
      const fight = !!(s.handoff && s.handoff.status === 'pending'), dark = fight || s.slot === 'late';
      const slot = s.slot === 'after' && type !== 'school' && type !== 'exam' ? 'Daytime' : SLOTN[s.slot] || s.slot || '';
      const m = Math.max(0, s.playMinutes || 0), b = s.battleSave || {};
      const party = ['solar'].concat(Array.isArray(b.party) ? b.party.slice(0, 3) : []).filter(id => typeof id === 'string' && /^[a-z-]+$/.test(id));
      const signed = s.savedAt ? new Date(s.savedAt).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) : '';
      return `<span class="k">Where she left off</span><div class="big">${esc(DAYS[t.getDay()])} ${esc(md)}</div>` +
        `<div class="pic"><img alt="" src="assets/femc/bg/eqx-${esc(bg)}.webp?v=3" onerror="this.remove()"></div>` +
        `<dl><dt>Where</dt><dd>${esc(w)} · ${esc(slot)}, ${dark ? '—:—' : esc(hhmm(HOURS[s.slot] ?? 12))}</dd>` +
        `<dt>Played</dt><dd>${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')} m${s.phase === 'prologue' ? ' · Prologue' : b.lvl ? ` · Level ${esc(b.lvl)}` : ''}</dd>` +
        (signed ? `<dt>Signed</dt><dd>Autosave · ${esc(signed)}</dd>` : '') + '</dl>' +
        (party.length > 1 ? `<div class="party">${party.map(id => `<img alt="" src="assets/femc/portraits/${id}-equinox/neutral.webp" onerror="this.remove()">`).join('')}</div>` : '');
    }
    const menu = TITLE.querySelector('[data-menu]'), panel = TITLE.querySelector('[data-panel]');
    let card = null;
    function sync() {
      const s = read(), li = menu && menu.querySelector('li.sel'), on = !!(s && li && li.querySelector('[data-go="continue"]') && (!panel || panel.hidden));
      if (on && !card) {
        const html = cardHtml(s); if (!html) return;
        card = document.createElement('aside'); card.className = 'eqb-cont'; card.setAttribute('aria-hidden', 'true'); card.innerHTML = html;
        TITLE.appendChild(card); void card.offsetWidth;
      }
      if (card) card.classList.toggle('on', on);
    }
    if (menu) new MutationObserver(sync).observe(menu, { subtree: true, attributes: true, attributeFilter: ['class'], childList: true });
    if (panel) new MutationObserver(sync).observe(panel, { attributes: true, attributeFilter: ['hidden'] });
    // The menu's plate slides in after 1.1 s; the page follows it.
    setTimeout(sync, reduced.matches ? 0 : 1300);
    W.__eqxBetween = { sync, card: () => card };
    return;
  }

  /* ════ The game page ════ */
  /* ── Tips: the game's own (tips.js), with Equinox's edits applied to a copy ── */
  // Never-seen fallbacks: the basics everyone meets in the first days.
  const BASICS = ['menu', 'goout', 'area', 'evening', 'battle', 'tartarus', 'shuffle', 'theurgy', 'links'];
  function tipPool() {
    const T = W.FemcTips; if (!T || !Array.isArray(T.TIPS)) return [];
    const list = T.TIPS.map(t => t.slice()), X = W.FEMC_GAME_TIPS;
    if (X && typeof X === 'object') {
      Object.entries(X.edit || {}).forEach(([id, v]) => {
        const i = list.findIndex(t => t[0] === id); if (i < 0) return;
        if (v === null) list.splice(i, 1); else if (Array.isArray(v)) list[i] = [id, v[0] ?? list[i][1], v[1] ?? list[i][2]];
      });
      (X.add || []).forEach(t => { if (Array.isArray(t) && t.length >= 3 && !list.some(x => x[0] === t[0])) list.push(t.slice()); });
    }
    const ok = list.filter(t => t[2] && String(t[2]).length <= 175 && !/tartarus/i.test(t[1] + ' ' + t[2]));
    let seen = []; try { seen = ok.filter(t => T.seen(t[0])); } catch (e) {}
    return seen.length >= 3 ? seen : seen.concat(ok.filter(t => BASICS.includes(t[0]) && !seen.includes(t)));
  }
  let tipN = Math.floor(Math.random() * 50);
  function nextTip() {
    const pool = tipPool(); if (!pool.length) return null;
    const t = pool[tipN++ % pool.length], k = W.FemcTips.TIPS.findIndex(x => x[0] === t[0]);
    return { head: t[1], text: t[2], num: ROMAN[((k < 0 ? tipN : k) % 21) + 1] };
  }

  /* ── The loading screen ── */
  const FRAMES = [0, 1, 2, 3, 4, 5].map(i => `assets/femc/equinox/art/walk/solar-walk-${i}.webp`);
  let pre = false;
  function preload() { if (pre) return; pre = true; const base = (G() && G().base) || ''; FRAMES.concat(['assets/femc/equinox/art/emblem.webp']).forEach(f => { const im = new Image(); im.src = base + f; }); }
  function dress(dh) {
    const fx = dh.querySelector('.g-dh-fx'); if (!fx || fx.querySelector('.eqb')) return;
    const base = (G() && G().base) || '', calm = still() || dh.classList.contains('calm'), tip = nextTip();
    const el = document.createElement('div');
    el.className = 'eqb' + (calm ? ' still turn' : '');
    el.innerHTML = '<i class="posts"></i><i class="ground"></i><div class="walker"></div>' + (tip ? `<div class="card"><div class="in"><div class="back"><img alt="" src="${esc(base)}assets/femc/equinox/art/emblem.webp"></div>` +
      `<div class="face"><i>${esc(tip.num)}</i><h4>${esc(tip.head)}</h4><p>${esc(tip.text)}</p><span class="rule"></span><small>Tip</small></div></div></div>` : '');
    fx.appendChild(el);
    const man = el.querySelector('.walker');
    man.style.backgroundImage = `url('${base}${FRAMES[0]}')`;
    if (calm) return;
    setTimeout(() => el.classList.add('turn'), 1700);
    const t0 = performance.now(), speed = 13; // vw a second
    const step = t => {
      if (!el.isConnected || dh.classList.contains('out') || dh.classList.contains('gone')) return;
      const w = man.offsetWidth / innerWidth * 100 || 12, span = 100 + w * 2;
      const x = ((((t - t0) / 1000) * speed + 8) % span) - w; // starts a little way in, wraps round if the fight is slow
      man.style.transform = `translateX(${x.toFixed(2)}vw)`;
      man.style.backgroundImage = `url('${base}${FRAMES[Math.floor(t / 105) % 6]}')`;
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ── The autosave mark ── */
  const busy = () => !!document.querySelector('.gs:not(.out), .gs-rank, .g-datecard, .g-actcard, .g-dh:not(.gone), .g-title, .g-saves-ov, .eqa, .g-overlay:not(.out)');
  let lastKey = null, lastAt = 0, waitT = 0, markEl = null, hideT = 0;
  function label() {
    const g = G(); try { return g.slotLabel ? g.slotLabel(g.S) : ''; } catch (e) { return ''; }
  }
  function mark(force) {
    clearTimeout(waitT);
    const g = G(); if (!g || !g.S || !g.S.started) return;
    const t0 = Date.now();
    const tryShow = () => {
      if (!force && busy()) { if (Date.now() - t0 < 30000) waitT = setTimeout(tryShow, 900); return; }
      lastAt = Date.now();
      if (!markEl) {
        markEl = document.createElement('div'); markEl.className = 'eqb-mark'; markEl.setAttribute('role', 'status');
        markEl.innerHTML = `<div class="w">Saved<small></small></div><div class="g">${PEN}<span class="stamp">Signed</span></div>`;
        document.body.appendChild(markEl);
      }
      markEl.querySelector('small').textContent = `Autosave · ${label()}`;
      markEl.classList.toggle('still', still());
      markEl.classList.remove('on'); void markEl.offsetWidth; markEl.classList.add('on');
      clearTimeout(hideT); hideT = setTimeout(() => markEl && markEl.classList.remove('on'), still() ? 2600 : 3600);
    };
    tryShow();
  }
  function onSave() {
    const g = G(), S = g && g.S; if (!S || !S.started || S.phase === 'title') return;
    if (g.sandboxed && g.sandboxed()) return; // the epilogue sim's own key, not the autosave
    const key = `${S.day}|${S.slot}`;
    if (lastKey === null) { lastKey = key; return; } // the save a load or Continue makes
    if (key === lastKey) return;
    lastKey = key;
    if (Date.now() - lastAt < 8000) return;
    mark();
  }

  function start() {
    const g = G();
    if (!g) return setTimeout(start, 300);
    try { if (g.S && g.S.started) lastKey = `${g.S.day}|${g.S.slot}`; } catch (e) {}
    g.onChange && g.onChange(onSave);
    new MutationObserver(muts => {
      for (const m of muts) for (const n of m.addedNodes) if (n.nodeType === 1 && n.classList.contains('g-dh')) { try { dress(n); } catch (e) {} }
    }).observe(document.body, { childList: true });
    const dh = document.querySelector('.g-dh:not(.gone)'); if (dh) dress(dh);
    setTimeout(preload, 2500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();

  W.__eqxBetween = {
    loading() { // a stand-in loading screen to look at (click to close)
      const el = document.createElement('div'); el.className = 'g-dh go' + (still() ? ' calm' : ''); el.style.background = '#040208';
      el.innerHTML = '<div class="g-dh-fx"></div>'; el.addEventListener('click', () => el.remove()); el.style.pointerEvents = 'auto';
      document.body.appendChild(el);
      setTimeout(() => el.isConnected && el.remove(), 12000);
      return el;
    },
    mark: () => mark(true), tips: () => tipPool().map(t => t[1])
  };
})();
