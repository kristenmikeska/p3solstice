/* Persona 3: Equinox · two rare Well events on the side-on walk (Nov 29 2026; Kat's picks of mockups/equinox-ideas/
   well-lightsout.html, idea 39, "use each of those (a, b, c) … rare/random events", and well-footsteps.html, idea 40, "only a few
   times a year! love that rarity"). EQUINOX-TECH.md "Lights Out and It stops when you stop"; art: EQUINOX-ART-TODO 47.
   walk.js loads this file itself (its last lines) and calls the hooks below; it does nothing unless FEMC_GAME_CONFIG.id is
   'equinox' (this page's or the parent's), so Solstice and its fights never see it. Mood only: no rule, step, room, item or
   fight changes; nothing in the game save but this file's own memory (the battle save's `eqxDark`: floors walked, when each
   event last ran).

   LIGHTS OUT (three separate events, A / B / C). The lantern dies mid-floor; the walk is swapped for the room seen front-on (the
   floor's own backdrop, floor.bg), black but for Solar's phone light, which the player sweeps (mouse / finger / arrow keys / pad)
   to find the way down. Finding it ends it: the lantern comes back and the walk goes on where it was.
     A the second pass: a corner already lit isn't empty when the light comes back to it.
     B the battery: the phone light shrinks as it drains; at nothing the lantern lights itself, something standing by it.
     C someone else's light: a second light in the room finds hers, then shows the way down and goes out.
   When: each its own roll per floor (A 1.5 %, B 1.2 %, C 1 %) on a Well floor the walk draws, block 2 and deeper (not the
   Mouth), at most once a night, at least 12 floors after the last Lights Out and 30 after the same one; it starts after 8-20 s
   of walking, never with the Mother on the floor, a grab / small moment / door / arrival going on.
   IT STOPS WHEN YOU STOP (one event, three variants taken in turn A → B → C). For one stretch of a floor the party's steps are
   doubled: a step strip at the top left (Party / Behind or Ahead), and when Solar stops, one more step and a wet print at the
   edge of the light. A: one more step (3 stops). B: closer every time; the fourth stop it's right behind them for half a second
   and they walk on by themselves for a few seconds (the controls come back after). C: from ahead (3 stops; the third, Solar
   lifts her phone: just prints, coming this way).
   When: a few times a year: 70 game days at least since the last one (practice: 40 runs), then 8 % a floor, block 2 and deeper;
   it starts after 5-10 s of walking. Turning to face the prints while stopped: "only prints".
   People: lines only for who's in the party (the last in line, another, Solar); Koromaru never speaks, never menaced: he notices
   (turns to the dark and growls / presses close to Solar) and nothing is ever drawn near him. Dark Hour red throughout.
   Stand-ins until the art exists (47): the way down is drawn in CSS; the prints are drawn in code; the follower uses its own
   walk sheets (appear / vanish). Reduced motion: no shake, no slide, the light follows at once; Reduce flashes (bt-calm): no
   flicker, no shake. Performance: fewer prints.
   Art batch 207 (Nov 29; EQUINOX-ART-WIRING 47), each piece only when its picture is cut (else the stand-in above, unchanged):
     the prints are Kat's decals (walk/fx prints 0-5: a pair per stop, fresh 0 -> half dried 1 -> almost gone 2; the wrong ones
     3 -> 4 for B's last two stops and all of C; B's last, right behind them, 5: one print and a drag); the follower in Lights
     Out A / B is its front-on close-up (walk/fx dread-lit) faded in and out instead of the appear / vanish frames; the way down
     is that block's picture (well-layers eq-well-<n>-waydown) with the label over it; turning to the steps is the turn sheet
     (walk.js plays it for any look back), B's thing and C's prints startle whoever has a startle sheet, and when the lantern
     dies (Lights Out) and at C's last stop, whoever has a phone sheet gets their phone out; they put it away when Solar walks on.
   Hooks: window.__eqxDark = false turns both off; window.__eqxDarkForce = { lo: 'A' | 'B' | 'C' } or { fs: 'A' | 'B' | 'C' }
   plans that event on the next floor drawn (and starts it after 1 s of walking); __eqxDarkNow(k, v) starts one now (k 'lo' /
   'fs'); __eqxDarkStep(n) runs n Lights Out frames; FemcWellDark.state(). */
(function () {
  'use strict';
  const W = window;
  let cfg = W.FEMC_GAME_CONFIG;
  try { if (!cfg && W.parent !== W) cfg = W.parent.FEMC_GAME_CONFIG; } catch (e) {}
  if (!cfg || cfg.id !== 'equinox' || W.FemcWellDark) return;

  const root = document.documentElement;
  const RMQ = W.matchMedia ? W.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  const RM = () => !!RMQ.matches, CALM = () => root.classList.contains('bt-calm'), PERF = () => root.classList.contains('bt-perf');
  const K = () => (W.FemcWalk && W.FemcWalk.kit) || null;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const esc = s => String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', '\'': '&#39;' }[ch]));

  /* ── Odds (per floor the walk draws) ── */
  const LO = { A: 0.015, B: 0.012, C: 0.01 }, LO_GAP = 12, LO_SAME = 30, LO_AT = [8, 20];
  const FS = { p: 0.08, days: 70, runs: 40, at: [5, 10] }, FS_ORDER = ['A', 'B', 'C'];

  /* ── Memory: the battle save's eqxDark (saved with it; practice keeps it in its own save) ── */
  let loose = null;
  function mem() {
    const s = W.FemcBattle && W.FemcBattle.save;
    const m = s ? (s.eqxDark || (s.eqxDark = {})) : (loose || (loose = {}));
    if (m.fl == null) Object.assign(m, { fl: 0, lo: {}, loAt: -99, loNight: '', fsDay: null, fsRun: null, fsN: 0 });
    return m;
  }
  function night() {
    try { const ho = W.FemcBattle && W.FemcBattle.handoff, d = ho && ho.date; if (d && (d.day != null || d.iso || d.md)) return { day: d.day != null ? +d.day : null, key: String(d.iso || d.day || d.md) }; } catch (e) {}
    const s = W.FemcBattle && W.FemcBattle.save; return { day: null, key: 'run' + ((s && s.runs) || 0) };
  }
  const runs = () => { const s = W.FemcBattle && W.FemcBattle.save; return (s && s.runs) || 0; };

  /* ── Per floor ── */
  let plan = null, ev = null, stage = null, S = null;
  function floor(s) {
    end(true); S = s; plan = null; if (phones) phones.ms.forEach(m => { m.hold = 0; }); phones = null;
    const m = mem(); m.fl++;
    if (W.__eqxDark === false) return;
    const f = W.__eqxDarkForce; if (f) { W.__eqxDarkForce = null; if (f.lo) plan = { k: 'lo', v: f.lo, at: 1 }; else if (f.fs) plan = { k: 'fs', v: f.fs, at: 1 }; return; }
    const bi = (s.floor && s.floor.bi) || 0; if (bi < 1) return;
    const n = night();
    // It stops when you stop: a few times a year
    const fsOk = n.day != null ? (m.fsDay == null || n.day - m.fsDay >= FS.days) : (m.fsRun == null || runs() - m.fsRun >= FS.runs);
    if (fsOk && Math.random() < FS.p) { plan = { k: 'fs', v: FS_ORDER[(m.fsN || 0) % 3], at: rnd(FS.at[0], FS.at[1]) }; return; }
    // Lights Out: three separate rolls
    if (m.loNight === n.key || m.fl - m.loAt < LO_GAP) return;
    const vs = ['A', 'B', 'C'].sort(() => Math.random() - 0.5);
    for (const v of vs) if (m.fl - ((m.lo || {})[v] != null ? m.lo[v] : -99) >= LO_SAME && Math.random() < LO[v]) { plan = { k: 'lo', v, at: rnd(LO_AT[0], LO_AT[1]) }; return; }
  }
  const calm = () => { const k = K(), a = k && k.api(); return S && a && S.phase === 'walk' && !S.arrive && !S.grab && !S.mom && !S.peek && !a.busy() && !(S.map && S.map.reaper); };
  function update(dt, s) {
    S = s;
    if (phones) phonesTick(dt);
    if (ev && ev.k === 'fs') upFs(dt);
    if (ev || !plan || W.__eqxDark === false) return;
    if (!calm()) return;
    if (S.P.moving) plan.at -= dt;
    if (plan.at <= 0) { const p = plan; plan = null; start(p.k, p.v); }
  }
  function start(k, v) {
    if (!S || ev) return false;
    const m = mem(), n = night();
    if (k === 'lo') { m.lo[v] = m.fl; m.loAt = m.fl; m.loNight = n.key; return startLo(v); }
    if (n.day != null) m.fsDay = n.day; m.fsRun = runs(); m.fsN = (m.fsN || 0) + 1;
    return startFs(v);
  }
  function end(quiet) {
    if (!ev) return;
    if (ev.k === 'lo') loClose(quiet); else fsClose();
    ev = null;
  }

  /* ── Who's there ── */
  const NAME = id => ((K() && K().NAMES[id]) || (id.charAt(0).toUpperCase() + id.slice(1)));
  const talkers = () => S.F.filter(m => m.id !== 'koromaru' && m.a > 0.3);
  const koro = () => S.F.find(m => m.id === 'koromaru') || null;

  /* ═════════ LIGHTS OUT ═════════ */
  const CSS = `.wkd{position:absolute;inset:0;z-index:7;container-type:size;overflow:hidden;background:#030001;opacity:0;transition:opacity .5s;touch-action:none;cursor:none}
.wkd.on{opacity:1}.wkd.over{cursor:pointer}
.wkd .rm{position:absolute;inset:-2%;background-position:center 50%;background-size:cover;filter:brightness(.9) saturate(.9)}
.wkd .way{position:absolute;z-index:2;width:14cqw;height:12cqh;transform:translate(-50%,-50%)}
.wkd .way i{position:absolute;inset:0;clip-path:polygon(12% 0,88% 0,100% 100%,0 100%);background:repeating-linear-gradient(180deg,#050102 0 1.4cqh,#2a0509 1.4cqh 1.7cqh),#000;box-shadow:inset 0 0 2cqh #000}
.wkd .way b{position:absolute;left:50%;top:-3.6cqh;transform:translateX(-50%);padding:.4cqh .8cqw;background:#3a0609;font:italic 900 1.8cqh/1 "Avenir Next Condensed","Arial Narrow",sans-serif;letter-spacing:.2em;color:#f0e2dc;white-space:nowrap}
.wkd .way.found b{background:#d7102c;color:#0a0304}
.wkd .th{position:absolute;z-index:3;width:auto;max-width:none;transform:translate(-50%,-100%);opacity:0;pointer-events:none;filter:drop-shadow(0 0 2cqh rgba(215,16,44,.3))}
.wkd .th.on{opacity:1}
.wkd .lamp{position:absolute;z-index:2;left:50%;top:66%;width:2.6cqw;height:5cqh;transform:translate(-50%,-100%);border:.3cqh solid #3a0a10;border-radius:30% 30% 12% 12%;background:radial-gradient(circle at 50% 60%,rgba(255,190,160,var(--fl,.9)),rgba(215,16,44,calc(var(--fl,.9)*.7)) 45%,rgba(42,5,9,.9) 75%)}
.wkd .lamp::before{content:"";position:absolute;left:30%;right:30%;top:-1.6cqh;height:1.4cqh;border:.3cqh solid #3a0a10;border-bottom:0;border-radius:50% 50% 0 0}
.wkd canvas{position:absolute;inset:0;z-index:8;width:100%;height:100%;pointer-events:none}
.wkd .bat{position:absolute;z-index:20;right:2.4cqw;top:3cqh;display:flex;align-items:center;gap:.6cqw;font:italic 800 2.2cqh/1 "Avenir Next Condensed","Arial Narrow",sans-serif;letter-spacing:.14em;color:#f0e2dc;opacity:0;transition:opacity .3s}
.wkd .bat.on{opacity:1}.wkd .bat i{position:relative;width:5cqw;height:2.4cqh;border:.25cqh solid #f0e2dc}
.wkd .bat i::before{content:"";position:absolute;left:.3cqh;top:.3cqh;bottom:.3cqh;width:calc((100% - .6cqh)*var(--b,1));background:#f0e2dc}
.wkd .bat.low i::before{background:#d7102c}.wkd .bat.low{color:#ff5a5f}
.wkd .pty{position:absolute;z-index:20;left:2.4cqw;bottom:3cqh;display:flex;gap:.6cqw;align-items:flex-end}
.wkd .pf{position:relative;width:8cqh;height:8cqh;overflow:hidden;background:#12030a;border-bottom:.4cqh solid #8f0b1f;clip-path:polygon(10% 0,100% 0,90% 100%,0 100%);opacity:.55;transition:opacity .2s}
.wkd .pf img{position:absolute;left:50%;top:-6%;width:180%;max-width:none;transform:translateX(-50%);filter:brightness(.6) saturate(.6)}
.wkd .pf.talk{opacity:1;border-bottom-color:#d7102c}.wkd .pf.talk img{filter:none}
.wkd .ln{position:absolute;z-index:20;left:2.4cqw;bottom:13cqh;max-width:52cqw;padding:1cqh 1.6cqw;background:rgba(10,3,4,.88);border-left:.4cqw solid #d7102c;font:500 2.7cqh/1.3 "Avenir Next","Helvetica Neue",sans-serif;color:#f0e2dc;opacity:0;transform:translateY(1cqh);transition:opacity .2s,transform .3s}
.wkd .ln.on{opacity:1;transform:none}
.wkd .ln b{display:block;font:italic 900 1.9cqh/1 "Avenir Next Condensed","Arial Narrow",sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#ff5a5f;margin-bottom:.5cqh}
.wkd .ln.cue{border-left-color:#3a0609;font-style:italic;color:#9a7f7c}
.wkd .cd{position:absolute;z-index:22;right:3cqw;bottom:5cqh;width:36cqw;padding:2.2cqh 2.2cqw;background:rgba(10,3,4,.93);border-top:.5cqh solid #d7102c;clip-path:polygon(0 0,100% 2%,98% 100%,1.5% 97%);opacity:0;transform:translateY(3cqh);transition:opacity .3s,transform .45s;pointer-events:none;color:#f0e2dc}
.wkd .cd.on{opacity:1;transform:none;pointer-events:auto}
.wkd .cd .k{font:italic 800 1.9cqh/1 "Avenir Next Condensed","Arial Narrow",sans-serif;letter-spacing:.4em;text-transform:uppercase;color:#ff5a5f}
.wkd .cd h3{margin:.8cqh 0 1cqh;font:italic 900 6.4cqh/.9 "Avenir Next Condensed","Arial Narrow",sans-serif;text-transform:uppercase}
.wkd .cd p{margin:0 0 1.6cqh;font:500 2.4cqh/1.4 "Avenir Next","Helvetica Neue",sans-serif;color:#e4d6d0}
.wkd .cd .ch{display:flex;gap:1cqw;flex-wrap:wrap}
.wkd .cd button{padding:1.1cqh 1.5cqw 1cqh;font:italic 900 2.5cqh/1 "Avenir Next Condensed","Arial Narrow",sans-serif;letter-spacing:.14em;text-transform:uppercase;background:#12030a;color:#f0e2dc;border:.2cqh solid #3a0609;clip-path:polygon(6% 0,100% 0,94% 100%,0 100%);cursor:pointer}
.wkd .cd button:hover,.wkd .cd button:focus-visible,.wkd .cd button.sel{background:#d7102c;color:#0a0304;border-color:#d7102c}
.wkd .cd .res{margin-top:1.2cqh;font:italic 600 2.2cqh/1.35 "Avenir Next","Helvetica Neue",sans-serif;color:#ff5a5f;min-height:3cqh}
.wkd .how{position:absolute;z-index:21;left:50%;top:4cqh;transform:translateX(-50%);font:600 1.7cqh/1 "Avenir Next","Helvetica Neue",sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#9a7f7c;opacity:0;transition:opacity .4s;white-space:nowrap}
.wkd .how.on{opacity:1}
.wkd.shake{animation:wkd-shake .35s steps(2)}
@keyframes wkd-shake{25%{transform:translate(-.5cqw,.3cqh)}50%{transform:translate(.4cqw,-.4cqh)}75%{transform:translate(-.2cqw,.2cqh)}}
.wks{position:absolute;z-index:5;left:22px;top:150px;width:min(260px,30vw);padding:7px 9px;background:rgba(10,3,4,.78);border-left:3px solid #8f0b1f;pointer-events:none;opacity:0;transition:opacity .6s}
.wks.on{opacity:1}
.wks .k{font:italic 800 11px/1 "Avenir Next Condensed","Arial Narrow",sans-serif;letter-spacing:.3em;text-transform:uppercase;color:#9a7f7c}
.wks .r{display:flex;align-items:center;gap:8px;margin-top:6px}
.wks .r b{width:58px;font:italic 900 12px/1 "Avenir Next Condensed","Arial Narrow",sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#f0e2dc}
.wks .r.t b{color:#ff5a5f}
.wks .tk{position:relative;flex:1;height:16px;overflow:hidden;border-bottom:1px solid #3a0609}
.wks .tk i{position:absolute;right:0;bottom:0;width:4px;height:100%;background:#f0e2dc;transform:skewX(-14deg);animation:wks-slide 4.5s linear forwards}
.wks .tk i.x{background:#d7102c;box-shadow:0 0 8px #d7102c;height:130%}
@keyframes wks-slide{to{transform:translateX(-260px) skewX(-14deg)}}
@media (pointer:coarse),(max-width:760px),(max-aspect-ratio:11/10){.wkd .way{width:22cqw;height:9cqh}.wkd .pf{width:6cqh;height:6cqh}.wkd .ln{max-width:92cqw;font-size:2.1cqh;bottom:10cqh}.wkd .cd{left:3cqw;right:3cqw;width:auto;bottom:3cqh}.wkd .cd h3{font-size:5cqh}.wks{left:8px;top:8px;width:46vw}}
@media (prefers-reduced-motion:reduce){.wkd.shake{animation:none}.wks .tk i{animation:none;position:relative;display:inline-block;margin-left:6px}.wks .tk{display:flex;justify-content:flex-end}.wkd,.wkd .ln,.wkd .cd{transition:none}}
html.bt-calm .wkd.shake{animation:none}
.wkd .th.lit{filter:drop-shadow(0 0 1.6cqh rgba(215,16,44,.35));transition:opacity .35s}
.wkd .way.art{width:24cqw;height:auto}.wkd .way.art img{display:block;width:100%;height:auto}.wkd .way.art b{top:-1cqh}
@media (pointer:coarse),(max-width:760px),(max-aspect-ratio:11/10){.wkd .way.art{width:34cqw;height:auto}}
@media (prefers-reduced-motion:reduce){.wkd .th.lit{transition:none}}`;
  const style = () => { if (!document.getElementById('wkd-css')) { const s = document.createElement('style'); s.id = 'wkd-css'; s.textContent = CSS; document.head.appendChild(s); } };

  // [who, text]: who = 0 the first to speak, 1 the second (another member, else Solar), 's' Solar
  const LO_LINES = {
    out: [[0, 'Solar. Phone.'], [0, 'Light. Your phone, quick.'], [0, 'Solar, your light. Now.']],
    A: [[0, 'Was that there before? You lit that corner.'], [1, 'Don’t look at it. Find the stairs.']],
    B: [[0, 'Who lit the lantern?'], [1, 'Nobody touched it. It just came back on.']],
    C: [[0, 'Whose light is that?'], [1, 'Everyone’s phone is in their pocket. I checked.']],
    way: 'There. The way down.' };
  const WAYS = [[0.18, 0.74], [0.84, 0.7], [0.62, 0.56], [0.3, 0.6]];
  const THING = (k, n) => { const kit = K(); return kit && kit.has('dread', k) ? kit.frameSrc('dread', k, n) : null; };
  // art batch 207: the follower's front-on close-up, the block's way down, the prints sheet (null / false while not cut)
  const LIT = () => { const kit = K(), im = kit && kit.fx && kit.fx('dread-lit') && kit.fxImg('dread-lit', 0); return im ? im.src : null; };
  const WAY = bn => { const L = (W.EQX_WELL_LAYERS || {})[bn], d = L && L.waydown; return d ? `assets/femc/equinox/art/well-layers/eq-well-${bn}-waydown.webp?v=${d.v}` : null; };
  const PRINTS = () => { const kit = K(); return !!(kit && kit.fx && kit.fx('prints') && kit.fx('prints').n >= 6); };
  /* phones out (47P): whoever in the party has a phone sheet takes it out and holds it up (cells 0-3, held on 3; `low`: ends
     pointing at the floor, cell 5); put away (2-0) when Solar walks on, or after `max` seconds */
  let phones = null;
  function phonesUp(low, max) {
    const kit = K(); if (!kit || !S) return;
    const ms = S.F.filter(m => m.id !== 'koromaru' && kit.has(m.id, 'phone') && m.a > 0.3); if (!ms.length) return;
    ms.forEach((m, i) => { m.hold = 99; kit.play(m, 'phone', low ? [0, 1, 2, 3, 3, 5] : [0, 1, 2, 3], low ? 1.6 : 0.9, () => kit.play(m, 'phone', [low ? 5 : 3], 99)); });
    phones = { ms, t: 0, max: max || 8, wait: 1.2 };
  }
  function phonesTick(dt) {
    const P = phones; if (!P || !S) return; P.t += dt;
    if (S.phase === 'dark' || P.t < P.wait) return;
    if (!(S.P.moving || P.t > P.max)) return;
    const kit = K(); phones = null;
    P.ms.forEach(m => { if (!m.one || m.one.kind !== 'phone') { m.hold = 0; return; } m.hold = 0.5; kit.play(m, 'phone', [2, 1, 0], 0.5); });
  }
  // a startle (47S) on the member nearest x who has the sheet (never Koromaru); nothing without one
  function startleNear(x) {
    const kit = K(); if (!kit || !S) return;
    const m = S.F.filter(e => e.id !== 'koromaru' && kit.has(e.id, 'startle') && e.a > 0.3).sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))[0];
    if (m) { m.hold = Math.max(m.hold || 0, 1.4); kit.play(m, 'startle', [0, 1, 2, 3, 3, 4, 5], 1.4); }
  }

  function startLo(v) {
    const kit = K(), pk = W.FemcWalk && W.FemcWalk.peek(); if (!kit || !pk) return false;
    style();
    const host = pk.root.querySelector('.wk-stage') || pk.root;
    S.phase = 'dark'; kit.clearKeys();
    const ids = talkers().map(m => m.id), all = S.F.map(m => m.id);
    const el = document.createElement('div'); el.className = 'wkd'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Lights out: move the light with the mouse, a finger or the arrow keys to find the way down.');
    const bg = (S.floor && S.floor.bg) || 'assets/femc/bg/eqx-well-office-floor.webp';
    const waySrc = WAY(S.bn), litSrc = LIT();
    el.innerHTML = `<i class="rm" style="background-image:url('${esc(bg)}')"></i><div class="way${waySrc ? ' art' : ''}">${waySrc ? `<img src="${esc(waySrc)}" alt="">` : '<i></i>'}<b>▼ Way down</b></div><span class="lamp"></span><img class="th${litSrc ? ' lit' : ''}" alt="">
      <canvas aria-hidden="true"></canvas><div class="bat"><i></i><span>34%</span></div>
      <div class="pty">${all.map(id => `<span class="pf" data-id="${esc(id)}"><img src="assets/femc/portraits/${esc(id)}-equinox/${id === 'koromaru' ? 'neutral' : 'serious'}.webp" alt="${esc(NAME(id))}"></span>`).join('')}</div>
      <div class="ln" aria-live="polite"><b></b><span></span></div><span class="how">Move the light · mouse · finger · arrow keys</span>
      <div class="cd"><span class="k"></span><h3>The way down</h3><p></p><div class="ch"><button type="button" data-c="go" class="sel">Keep going</button><button type="button" data-c="look">Look once more</button></div><div class="res" aria-live="polite"></div></div>`;
    host.appendChild(el);
    const q = s => el.querySelector(s), cv = q('canvas'), X = cv.getContext('2d');
    const pw = WAYS[Math.floor(Math.random() * WAYS.length)];
    const way = q('.way'); way.style.left = pw[0] * 100 + '%'; way.style.top = pw[1] * 100 + '%';
    const thing = q('.th'); thing.style.height = '46cqh';
    // the follower's frames, loaded before anything plays (no blank frame when it shows)
    if (litSrc) kit.img(litSrc); else ['appear', 'vanish'].forEach(k => { for (let i = 0; i < 6; i++) { const s = THING(k, i); if (s) kit.img(s); } });
    phonesUp(false, 8);   // 47P: the others get their phones out as the lantern dies (seen as the dark comes down, and when it lifts)
    ev = { k: 'lo', v, el, X, cv, ids, way: pw, thing, lit: litSrc, t: 0, tm: [], st: { lamp: 75, on: false, x: 0.5, y: 0.55, tx: 0.5, ty: 0.55, r: 14, bat: 1, other: false, ox: 0.9, oy: 0.3, or: 9, seen: [], swept: 0, phase: 'lamp', sweepT: 0 }, raf: 0, last: 0 };
    const E = ev;
    const size = () => { const r = el.getBoundingClientRect(), d = Math.min(2, W.devicePixelRatio || 1); cv.width = Math.max(1, r.width * d); cv.height = Math.max(1, r.height * d); };
    size(); E.ro = W.ResizeObserver ? new ResizeObserver(size) : null; if (E.ro) E.ro.observe(el);
    // input: the pointer anywhere, touch drag, arrow keys (key() below); the card's buttons
    const aim = e => { const st = E.st; if (!st.on || st.phase === 'done' || st.phase === 'held') return; const r = el.getBoundingClientRect(); st.tx = (e.clientX - r.left) / r.width; st.ty = (e.clientY - r.top) / r.height; };
    el.addEventListener('pointermove', aim); el.addEventListener('pointerdown', aim);
    el.addEventListener('click', e => { const c = e.target.closest('[data-c]'); if (c) loPick(c.dataset.c); });
    requestAnimationFrame(() => el.classList.add('on'));
    // the lantern gutters (no flicker with Reduce flashes: it just dims out), then the phone
    const lampEl = q('.lamp');
    const flick = CALM() ? [[300, 50], [900, 25], [1500, 8], [2100, 0]] : [[300, 40], [420, 75], [900, 20], [1000, 60], [1500, 8], [1600, 45], [2100, 0]];
    flick.forEach(f => loLater(f[0], () => { E.st.lamp = f[1]; lampEl.style.setProperty('--fl', f[1] / 80); }));
    loLater(2300, () => { loSay('out'); const k = koro(); if (k) loLater(1200, () => loCue('Koromaru presses close against Solar’s leg.')); });
    loLater(3300, () => { const st = E.st; st.on = true; st.phase = 'sweep'; q('.how').classList.add('on'); if (v === 'B') { st.bat = 0.34; q('.bat').classList.add('on'); } });
    loLater(5600, () => { loLine(); q('.how').classList.remove('on'); });
    if (v === 'C') loLater(6500, () => { const st = E.st; st.other = true; st.op = 'wander'; st.oT = 0; });
    kit.api().sfx && kit.api().sfx('back');
    E.raf = requestAnimationFrame(loFrame);
    return true;
  }
  function loLater(ms, fn) { const E = ev; if (!E) return; E.tm.push(setTimeout(() => { if (ev === E) fn(); }, RM() ? Math.min(ms, 400) : ms)); }
  function loSpeaker(who) {
    const ids = ev.ids;
    if (who === 's') return 'solar';
    if (who === 0) return ids[0] || null;
    return ids[1] || (ids.length ? 'solar' : null);
  }
  function loShow(id, txt) {
    const E = ev; if (!E) return; const l = E.el.querySelector('.ln');
    E.el.querySelectorAll('.pf').forEach(p => p.classList.toggle('talk', p.dataset.id === id));
    if (!txt) { l.classList.remove('on'); return; }
    l.classList.toggle('cue', !id); l.querySelector('b').textContent = id ? NAME(id) : ''; l.querySelector('span').textContent = txt; l.classList.add('on');
  }
  function loLine() { loShow(null, ''); }
  function loCue(t) { loShow(null, t); loLater(2600, loLine); }
  function loSay(key, i) {
    const E = ev; if (!E) return;
    let line;
    if (key === 'out') line = LO_LINES.out[Math.floor(Math.random() * LO_LINES.out.length)];
    else if (key === 'way') line = [E.ids.length ? (E.v === 'A' ? 1 : 0) : 's', LO_LINES.way];
    else line = LO_LINES[key][i];
    const id = loSpeaker(line[0]); if (!id) return;
    loShow(id, line[1]);
  }
  function lit(x, y, r) { const st = ev.st, el = ev.el; return st.on && !st.flick && Math.hypot((st.x - x) * el.clientWidth, (st.y - y) * el.clientHeight) < (r || st.r * 0.55) * el.clientWidth / 100; }
  function placeThing(x, y) {
    const E = ev, t = E.thing; t.style.left = x * 100 + '%'; t.style.top = y * 100 + '%'; E.tx = x; E.ty = y; E.st.thing = true;
    if (E.lit) { t.src = E.lit; E.anim = null; t.classList.add('on'); return; }   // 47F: front-on, it is simply there in the light
    // it gathers out of nothing (appear 0-5), unless motion is reduced: then it's simply there
    const n = RM() ? 5 : 0; t.src = THING('appear', n) || ''; t.classList.add('on'); E.anim = RM() ? null : { k: 'appear', t: 0 };
  }
  function hideThing() {
    const E = ev; if (!E) return; E.st.thing = false;
    if (E.lit || RM() || !THING('vanish', 0)) { E.thing.classList.remove('on'); return; }
    E.anim = { k: 'vanish', t: 0 };
  }
  function loFrame(ts) {
    const E = ev; if (!E || E.k !== 'lo') return;
    if (!E.el.isConnected) { const pk = W.FemcWalk && W.FemcWalk.peek(); if (pk) (pk.root.querySelector('.wk-stage') || pk.root).appendChild(E.el); }
    const dt = Math.min(0.05, E.last ? (ts - E.last) / 1000 : 0.016); E.last = ts;
    loTick(dt);
    E.raf = requestAnimationFrame(loFrame);
  }
  function loTick(dt) {
    const E = ev; E.t += dt;
    const st = E.st;
    if (E.anim) {   // the follower's one-shots at its walk fps (appear ~5, vanish ~6 a second)
      const a = E.anim; a.t += dt; const fps = a.k === 'appear' ? 5 : 6, fr = Math.min(5, Math.floor(a.t * fps));
      const s = THING(a.k, fr); if (s) { const im = K().img(s); if (K().ok(im)) E.thing.src = s; }
      if (fr >= 5 && a.t > 6 / fps) { if (a.k === 'vanish') E.thing.classList.remove('on'); E.anim = null; }
    }
    if (st.on) {
      const k = RM() ? 1 : 1 - Math.pow(0.0005, dt);           // the light eases after the hand
      const px = st.x, py = st.y; st.x += (st.tx - st.x) * k; st.y += (st.ty - st.y) * k;
      const moved = Math.hypot(st.x - px, st.y - py);
      if (st.phase === 'sweep') {
        st.swept += moved; st.sweepT += dt;
        if (Math.random() < 0.2) st.seen.push([st.x, st.y, E.t]);
        if (E.v === 'A') stepA(); else if (E.v === 'B') stepB(dt); else stepC(dt);
        const wx = E.way[0], wy = E.way[1];
        if (st.phase === 'sweep' && E.v === 'A' && st.met && E.t > st.calm && lit(wx, wy)) found();
        if (st.phase === 'sweep' && E.v === 'A' && !st.met && st.swept > 0.4 && lit(wx, wy)) { st.met = true; placeThing(wx + (wx > 0.5 ? -0.1 : 0.1), wy + 0.1); caught(); }
        // never stuck: after a minute the light drifts to the way down by itself
        if (st.phase === 'sweep' && st.sweepT > 60) { st.tx = wx; st.ty = wy - 0.05; if (lit(wx, wy)) found(); }
      }
    }
    paint();
  }
  function paint() {
    const E = ev, st = E.st, X = E.X, w = E.cv.width, h = E.cv.height, u = w / 100;
    X.globalCompositeOperation = 'source-over'; X.clearRect(0, 0, w, h); X.fillStyle = 'rgba(4,1,2,.985)'; X.fillRect(0, 0, w, h);
    X.globalCompositeOperation = 'destination-out';
    const hole = (x, y, r, a) => { if (r <= 0) return; const g = X.createRadialGradient(x * w, y * h, 0, x * w, y * h, r * u);
      g.addColorStop(0, `rgba(0,0,0,${a})`); g.addColorStop(0.55, `rgba(0,0,0,${a * 0.8})`); g.addColorStop(1, 'rgba(0,0,0,0)');
      X.fillStyle = g; X.beginPath(); X.arc(x * w, y * h, r * u, 0, 7); X.fill(); };
    hole(0.5, 0.62, st.lamp, 1);
    if (st.on) hole(st.x, st.y, st.r * (st.flick ? 0.25 : 1), 1);
    if (st.other) hole(st.ox, st.oy, st.or, 0.9);
    X.globalCompositeOperation = 'source-over';
    const tint = (x, y, r) => { const g = X.createRadialGradient(x * w, y * h, 0, x * w, y * h, r * u); g.addColorStop(0, 'rgba(255,90,95,.12)'); g.addColorStop(1, 'rgba(255,90,95,0)'); X.fillStyle = g; X.fillRect(0, 0, w, h); };
    if (st.on && !st.flick) tint(st.x, st.y, st.r);
    if (st.other) tint(st.ox, st.oy, st.or);
  }
  function shake() { const E = ev; if (!E || RM() || CALM()) return; E.el.classList.remove('shake'); void E.el.offsetWidth; E.el.classList.add('shake'); }
  // A: once enough is swept, it stands in a place already lit (not where the light is now, not by the way down)
  function stepA() {
    const E = ev, st = E.st;
    if (!st.thing && !st.met && st.swept > 0.9) {
      const c = st.seen.filter(s => E.t - s[2] > 1.2 && Math.hypot(s[0] - st.x, s[1] - st.y) > 0.3 && s[1] > 0.5 && s[1] < 0.85 && Math.hypot(s[0] - E.way[0], s[1] - E.way[1]) > 0.15);
      if (c.length) { const p = c[Math.floor(Math.random() * c.length)]; placeThing(p[0], p[1] + 0.08); }
    }
    if (st.thing && !st.met && lit(E.tx, E.ty - 0.2, 9)) { st.met = true; caught(); }
  }
  function caught() {
    const E = ev, st = E.st;
    st.calm = E.t + (RM() ? 1.2 : 5.4);   // the party's two lines play before the stairs count
    st.phase = 'held'; st.tx = st.x; st.ty = st.y; shake();
    loLater(650, () => { if (!CALM()) st.flick = true; });
    loLater(850, hideThing);
    loLater(1000, () => { st.flick = false; st.phase = 'sweep'; loSay('A', 0); });
    loLater(3000, () => loSay('A', 1));
    loLater(5200, loLine);
  }
  // B: the phone drains while you look; at nothing, black, then the lantern lights itself with something by it
  function stepB(dt) {
    const E = ev, st = E.st, b = E.el.querySelector('.bat');
    st.bat = Math.max(0, st.bat - dt * 0.022); st.r = 5 + 8 * Math.min(1, st.bat / 0.3);
    b.style.setProperty('--b', st.bat); b.querySelector('span').textContent = Math.ceil(st.bat * 100) + '%'; b.classList.toggle('low', st.bat < 0.12);
    st.flick = !CALM() && st.bat < 0.1 && Math.random() < 0.12;
    if (st.bat <= 0) {
      st.phase = 'held'; st.on = false; st.flick = false; b.classList.remove('on');
      const lampEl = E.el.querySelector('.lamp');
      loLater(1500, () => { st.lamp = 32; lampEl.style.setProperty('--fl', 0.9); E.thing.style.height = '58cqh'; placeThing(0.57, 0.7); shake(); });
      loLater(2400, () => { hideThing(); loSay('B', 0); });
      loLater(3300, () => { st.lamp = 75; });
      loLater(4600, () => { loSay('B', 1); E.el.querySelector('.way').classList.add('found'); });
      loLater(6200, () => { loLine(); found(); });
    }
  }
  // C: another light, held by nobody: it wanders, finds hers and holds on it, then goes to the way down and goes out
  function stepC(dt) {
    const E = ev, st = E.st; if (!st.other) return;
    st.oT += dt; const e = st.oT; let tx, ty;
    if (st.op === 'wander') { tx = 0.5 + 0.38 * Math.sin(e * 0.7); ty = 0.5 + 0.2 * Math.sin(e * 1.3); if (e > 5) { st.op = 'find'; st.oT = 0; } }
    else if (st.op === 'find') { tx = st.x; ty = st.y; if (e > 1.2 && !st.said) { st.said = 1; loSay('C', 0); shake(); } if (e > 3.4) { st.op = 'go'; st.oT = 0; } }
    else if (st.op === 'go') { tx = E.way[0]; ty = E.way[1]; if (e > 2.6) { st.op = 'gone'; st.oT = 0; E.el.querySelector('.way').classList.add('found'); loSay('C', 1); } }
    else { st.or = Math.max(0, st.or - dt * 6); if (st.or <= 0) { st.other = false; if (st.phase === 'sweep') loLater(1200, () => { loLine(); found(); }); } return; }
    const k = RM() ? 1 : 1 - Math.pow(0.15, dt); st.ox += (tx - st.ox) * k; st.oy += (ty - st.oy) * k;
  }
  function found() {
    const E = ev, st = E.st; if (!E || st.phase === 'done') return; st.phase = 'done';
    E.el.querySelector('.way').classList.add('found');
    st.tx = E.way[0]; st.ty = E.way[1] - 0.05; st.r = Math.max(st.r, 13); st.on = true;
    loSay('way');
    const q = s => E.el.querySelector(s);
    q('.cd .k').textContent = E.v === 'C' ? 'Shown to you' : 'Found in the dark';
    q('.cd p').textContent = E.v === 'A' ? 'Nobody says anything about the corner.' : E.v === 'B' ? 'The lantern burns steady now, as if nothing happened.' : 'The other light doesn’t come back.';
    loLater(900, () => { q('.cd').classList.add('on'); E.el.classList.add('over'); E.card = 'go'; });
  }
  function loPick(c) {
    const E = ev; if (!E || !E.card) return;
    const st = E.st, r = E.el.querySelector('.res');
    if (c === 'go') { E.card = null; st.lamp = 75; E.el.querySelector('.lamp').style.setProperty('--fl', 0.9); r.textContent = 'The lantern’s back. Everyone walks on, a little closer together.'; loLater(1100, () => end()); return; }
    if (E.looked) return; E.looked = true;
    r.textContent = 'The light goes back over the room. Every corner is just a corner.'; st.r = 18; st.tx = 0.3; st.ty = 0.65;
    loLater(700, () => { st.tx = 0.75; }); loLater(1500, () => { st.tx = E.way[0]; st.ty = E.way[1]; });
    E.card = 'go'; E.el.querySelectorAll('.cd button').forEach(b => b.classList.toggle('sel', b.dataset.c === 'go'));
  }
  function loClose(quiet) {
    const E = ev; E.tm.forEach(clearTimeout); cancelAnimationFrame(E.raf); if (E.ro) E.ro.disconnect();
    const el = E.el; if (quiet || RM()) el.remove(); else { el.classList.remove('on'); setTimeout(() => el.remove(), 550); }
    if (S && S.phase === 'dark') S.phase = 'walk';
  }
  function loKey(k, e) {
    const E = ev, st = E.st;
    if (E.card) {
      if (k === 'left' || k === 'right') { E.card = E.card === 'go' && !E.looked ? 'look' : 'go'; E.el.querySelectorAll('.cd button').forEach(b => b.classList.toggle('sel', b.dataset.c === E.card)); return true; }
      if ((k === 'act' || k === 'jump' || k === 'up') && !e.repeat) { loPick(E.card); return true; }
      return true;
    }
    const d = { left: [-0.05, 0], right: [0.05, 0], up: [0, -0.06], down: [0, 0.06] }[k] || (e.key === 's' || e.key === 'S' ? [0, 0.06] : null);
    if (d && st.on && st.phase === 'sweep') { st.tx = clamp(st.tx + d[0], 0, 1); st.ty = clamp(st.ty + d[1], 0, 1); }
    return true;   // nothing else reaches the walk while the lights are out
  }

  /* ═════════ IT STOPS WHEN YOU STOP ═════════ */
  // [who, text]: 'a' the last in line, 'b' another (else the same one), 's' Solar. A line with nobody to say it is skipped.
  const FS_LINES = {
    A: [['a', 'Did you hear that?'], ['b', 'It stops when we stop.'], ['b', 'Then don’t stop.']],
    B: [['a', 'Did you hear that?'], ['b', 'That one was closer.'], ['a', 'Solar. Keep the light forward.'], ['s', 'Don’t stop again.']],
    C: [['a', 'That wasn’t behind us.'], ['b', 'It’s in front. Walk slower.'], ['a', 'It’s been in front the whole time.']] };
  const FS_STOPS = { A: 3, B: 4, C: 3 };
  function startFs(v) {
    const kit = K(), pk = W.FemcWalk && W.FemcWalk.peek(); if (!kit || !pk) return false;
    style();
    const host = pk.root.querySelector('.wk-stage') || pk.root;
    const el = document.createElement('div'); el.className = 'wks'; el.setAttribute('aria-hidden', 'true');
    el.innerHTML = `<span class="k">Steps</span><div class="r"><b>Party</b><span class="tk"></span></div><div class="r t"><b>${v === 'C' ? 'Ahead' : 'Behind'}</b><span class="tk"></span></div>`;
    host.appendChild(el); requestAnimationFrame(() => el.classList.add('on'));
    ['appear'].forEach(k => { for (let i = 0; i < 6; i++) { const s = THING(k, i); if (s) kit.img(s); } });
    ev = { k: 'fs', v, el, stops: 0, walkT: 0, stillT: 0, was: false, lastHalf: null, prints: [], lock: 0, done: false, thing: null, seenBack: false, endT: null };
    return true;
  }
  function tick(row, x) {
    const E = ev, r = E.el.querySelectorAll('.tk')[row]; if (!r) return;
    const i = document.createElement('i'); if (x) i.className = 'x'; r.appendChild(i); while (r.children.length > 18) r.removeChild(r.firstChild);
  }
  function fsPrint(x, dir, keep, wrong, drag) {
    const E = ev;
    if (PRINTS()) { E.prints.push({ x, dir, keep: !!keep, t: 0, art: true, wrong: !!wrong, drag: !!drag }); const max = PERF() ? 5 : 12; while (E.prints.length > max) E.prints.shift(); return; }
    E.prints.push({ x, dir, keep: !!keep, t: 0 });
    E.prints.push({ x: x - dir * 22, dir, keep: !!keep, t: -0.05, lo: 1 });
    const max = PERF() ? 10 : 24; while (E.prints.length > max) E.prints.shift();
  }
  function upFs(dt) {
    const E = ev, kit = K(); if (!kit || !S) return;
    if (!E.el.isConnected) { const pk = W.FemcWalk && W.FemcWalk.peek(); if (pk) (pk.root.querySelector('.wk-stage') || pk.root).appendChild(E.el); }
    E.prints.forEach(p => { p.t += dt; });
    if (E.thing) { E.thing.t -= dt; if (E.thing.t <= 0) E.thing = null; }
    if (E.endT != null) { E.endT -= dt; if (E.endT <= 0) { end(); } return; }
    if (S.phase !== 'walk' || S.grab || S.arrive) return;
    const P = S.P, moving = P.moving && P.st === 'walk';
    // the step strip keeps time with Solar's own footfalls (every half stride, as walk.js cues them)
    if (moving) {
      const n = (kit.sheet('solar', P.run ? 'run' : 'walk') || { n: 6 }).n, half = Math.floor(P.ph / (n / 2));
      if (E.lastHalf != null && half !== E.lastHalf) { tick(0); tick(1); }
      E.lastHalf = half; E.walkT += dt; E.stillT = 0; E.seenBack = false;
    } else E.stillT += dt;
    if (E.lock > 0) { E.lock -= dt; if (E.lock <= 0) { S.auto = null; E.endT = 2.5; } return; }
    // a stop: she walked a moment, then stood still a beat
    if (E.was && !moving && E.stillT > 0.15 && E.walkT > 0.5 && !E.done) { E.walkT = 0; fsStop(E.stops++); }
    E.was = moving || (E.was && E.stillT <= 0.15);
    // turning to face the prints while stopped: only prints
    if (!moving && E.prints.length && !E.seenBack) { const p = E.prints[E.prints.length - 1]; if (Math.sign(p.x - P.x) === P.f && E.stillT > 0.9) { E.seenBack = true; kit.cue('only prints', p.x, kit.GY - kit.SH * 0.5, 'them'); } }
  }
  function fsStop(n) {
    const E = ev, kit = K(), v = E.v, SH = kit.SH, P = S.P, back = -P.f;
    const tal = talkers(), tail = S.F.length ? S.F[S.F.length - 1] : P, a = tal.length ? tal[tal.length - 1] : null, b = tal.length > 1 ? tal[0] : a;
    const k = koro();
    kit.later(RM() ? 0.2 : 0.65, () => {
      if (ev !== E) return;
      tick(1, true);
      let x, dir;
      if (v === 'C') { x = P.x + P.f * SH * [3.4, 2.7, 2.0][Math.min(n, 2)]; dir = -P.f; }
      else { x = tail.x + back * SH * (v === 'A' ? 2.3 : [2.7, 2.0, 1.4, 0.6][Math.min(n, 3)]); dir = P.f; }
      fsPrint(x, dir, v === 'B' && n >= 3 || v === 'C' && n >= 2, v === 'C' || v === 'B' && n >= 2, v === 'B' && n >= 3);
      if (v === 'C' && n === 2) kit.later(RM() ? 0.1 : 0.3, () => { if (ev === E) startleNear(x); });   // 47S: prints in front of them
      kit.cue('step.', x, kit.GY - 6, 'them');
      if (k) kit.later(RM() ? 0.1 : 0.25, () => { if (ev !== E) return; k.f = Math.sign(x - k.x) || k.f; k.faceT = 2; kit.cue('grrr…', k.x, kit.GY - kit.SH * 0.55, 'close'); });
    });
    // the last in line turns round to look (their whole body: idle 2, the walk's own "looking back"); never mirrored mid-walk
    if (v !== 'C' && a) kit.later(RM() ? 0.3 : 1.0, () => { if (ev === E && !S.P.moving) { a.look = 1; a.lookT = 2.2; } });
    const L = FS_LINES[v][n];
    if (L) kit.later(RM() ? 0.4 : 1.5, () => { if (ev !== E) return; const who = L[0] === 's' ? P : L[0] === 'a' ? a : b; if (who) kit.bubble(who, L[1]); });
    if (v === 'B' && n === 3) {
      kit.later(RM() ? 0.5 : 1.1, () => {
        if (ev !== E) return;
        // right behind the last of them, for half a second; never near Koromaru
        let x = tail.x + back * SH * 0.9; if (k && Math.abs(x - k.x) < SH * 1.4) x = k.x + back * SH * 1.4;
        E.thing = { x, t: 0.5, f: -back }; kit.shake(4, 0.3);
        startleNear(x);   // 47S
      });
      kit.later(RM() ? 0.8 : 2.6, () => { if (ev !== E) return; E.done = true; E.lock = 4.5; kit.clearKeys(); S.auto = { x: P.x + P.f * SH * 6, res: null }; });
    }
    if (v === 'C' && n === 2) kit.later(RM() ? 0.5 : 1.9, () => { if (ev !== E) return; E.done = true; if (kit.has('solar', 'light')) kit.play(P, 'light', [0, 1, 2, 2], 1.4); phonesUp(true, 6); kit.cue('just prints. coming this way.', P.x + P.f * SH * 2, kit.GY - SH * 0.5, 'them'); E.endT = 4; });
    if (v === 'A' && n === 2) kit.later(RM() ? 0.5 : 4.2, () => { if (ev !== E) return; E.done = true; kit.cue('the steps keep pace from here on', P.x, kit.GY - SH * 1.4, 'them'); E.endT = 6; });
  }
  function draw(cx, s) {
    const E = ev; if (!E || E.k !== 'fs') return;
    const kit = K(), P = s.P, SH = kit.SH, GY = kit.GY;
    cx.save();
    // (drawn prints and the decals share the loop below)
    // 47A: Kat's decals, one pair a stop, on the floor just in front of the ground line, the toe the way it walks
    const pc = PRINTS() && kit.fx('prints').c, ps = pc ? SH * 0.34 * pc[0][5] / pc[0][0] : 0;   // cell 0 (a staggered pair) about a third of a person's height long: each print ~0.2
    E.prints.forEach(p => {
      if (p.t < 0) return;
      if (p.art) {
        if (!pc) return;
        const life = p.keep ? 1 : clamp(1 - (p.t - 6) / 2, 0, 1), inA = Math.min(1, p.t / 0.25), near = clamp(1 - Math.abs(p.x - P.x) / (SH * 5), 0.45, 1);
        const al = 0.95 * life * inA * near; if (al < 0.02) return;
        const seq = p.drag ? [5] : p.wrong ? [3, 4] : [0, 1, 2], st = p.keep ? 0 : p.t / 2.2, i = Math.min(seq.length - 1, Math.floor(st)), mix = p.keep || i >= seq.length - 1 ? 0 : clamp((st - i - 0.75) / 0.25, 0, 1);
        kit.fxDraw('prints', seq[i], p.x, GY + SH * 0.035, ps, 'c', al * (1 - mix), p.dir < 0);
        if (mix > 0) kit.fxDraw('prints', seq[i + 1], p.x, GY + SH * 0.035, ps, 'c', al * mix, p.dir < 0);
        return;
      }
      const life = p.keep ? 1 : clamp(1 - (p.t - 4) / 2, 0, 1), inA = Math.min(1, p.t / 0.25);
      const near = clamp(1 - Math.abs(p.x - P.x) / (SH * 5), 0.4, 1), al = 0.85 * life * inA * near; if (al < 0.02) return;
      const y = GY + (p.lo ? 7 : 3), w = SH * 0.07, h = SH * 0.018;
      const g = cx.createRadialGradient(p.x, y, 0, p.x, y, w);
      g.addColorStop(0, `rgba(255,90,95,${(al * 0.55).toFixed(3)})`); g.addColorStop(0.45, `rgba(143,11,31,${(al * 0.7).toFixed(3)})`); g.addColorStop(1, 'rgba(42,5,9,0)');
      cx.fillStyle = g; cx.beginPath(); cx.ellipse(p.x, y, w, h, 0, 0, 7); cx.fill();
      cx.fillStyle = `rgba(143,11,31,${(al * 0.6).toFixed(3)})`; cx.beginPath(); cx.ellipse(p.x + p.dir * w * 0.95, y - h * 0.2, w * 0.32, h * 0.7, 0, 0, 7); cx.fill();   // the toe, the way it walks
    });
    const T = E.thing;
    if (T) {
      const sh = kit.sheet('dread', 'appear') || kit.sheet('dread', 'walk');
      if (sh) {
        const kind = kit.sheet('dread', 'appear') ? 'appear' : 'walk', im = kit.img(kit.frameSrc('dread', kind, sh.n - 1));
        if (kit.ok(im)) {
          const pl = kit.place('dread', kind), k = SH * (kit.idx('dread').s || 1.5) * pl.s / sh.fig;
          cx.globalAlpha = 0.9; if (!PERF()) { cx.shadowColor = 'rgba(200,18,40,.6)'; cx.shadowBlur = 7; }
          cx.translate(T.x, GY); if ((T.f < 0) !== !!pl.m) cx.scale(-1, 1);
          cx.drawImage(im, -sh.ax * k, -sh.gy * k, sh.w * k, sh.h * k);
        }
      }
    }
    cx.restore();
  }
  function fsClose() { const el = ev.el; el.classList.remove('on'); setTimeout(() => el.remove(), 650); if (ev.lock > 0 && S) S.auto = null; }

  /* ── Hooks walk.js calls ── */
  function key(k, e) {
    if (!ev) return false;
    if (ev.k === 'fs') return ev.lock > 0 && ['left', 'right', 'down', 'jump', 'up', 'act', 'run'].includes(k);   // B: they walk on by themselves a few seconds
    return loKey(k, e);
  }
  function mount(el) { if (!ev) return; const host = el.querySelector('.wk-stage') || el; if (ev.el && !host.contains(ev.el)) host.appendChild(ev.el); }
  W.FemcWellDark = { floor, update, draw, key, mount, end: () => end(), state: () => ({ plan, ev: ev && { k: ev.k, v: ev.v, stops: ev.stops, phase: ev.st && ev.st.phase, done: !!ev.done, prints: ev.prints ? ev.prints.length : 0 }, mem: mem() }) };
  // tests: run n Lights Out frames of 1/60 s (a hidden pane barely runs requestAnimationFrame; its timers still run)
  W.__eqxDarkStep = n => { for (let i = 0; i < (n || 1) && ev && ev.k === 'lo'; i++) loTick(1 / 60); return W.FemcWellDark.state(); };
  W.__eqxDarkNow = (k, v) => { if (!S || ev) return false; return start(k === 'fs' ? 'fs' : 'lo', v || 'A'); };
})();
