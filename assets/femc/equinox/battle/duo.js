/* Persona 3: Equinox · the duo Theurgy (EQUINOX-TECH.md "The duo Theurgy", Nov 23 2026; Kat approved option C of
   mockups/equinox-ideas/duo.html). Haenim (Solar's sun) and Dalnim (Haechan's moon), the only two-Persona Theurgy in the game.
   Loaded only inside Equinox's fights (femc-battle.html writes it in after fighters.js when its parent page is Equinox) and a
   no-op unless FEMC_GAME_CONFIG.id is 'equinox', so Solstice and practice never see it.
   - Data: D.duo, read by engine.js's default-off duo hook (duoPartner / action 'duo' / theurgy(u, ev, over)): pair, when(),
     and the Theurgy entry fired through the engine's own Theurgy path (hits every foe, both gauges are spent, once a battle).
   - When it shows (either fighter's command menu, beside Theurgy): Solar and Haechan both in the party, conscious, both gauges
     full, and when() says yes: both trees at their crowns (Solar on her crowned form, Haechan's orbit crown owned) and the
     year's long road still open (parent game's flags; none means no). Test hook: FEMC_BATTLE_DATA.duo.force = true.
   - The cut-in: window.FemcDuoCut(e, o), called by battle.js theurgyCut's default-off hook for an event with e.duo. Kat's layered
     art (equinox/art/theurgy/: duo-dial, duo-sun, duo-sun-glow, duo-moon, duo-hand-solar, duo-hand-haechan) animated as the
     mockup; the red thread between the two little-finger knots is drawn here (SVG), slack, then taut and glowing at the eclipse.
     Any layer that fails to load → the whole frame (equinox-duo.webp) held with the name; reduced motion and the short cut
     always use the whole frame; Reduce flashes drops the white flash and softens the thread's snap. */
(function () {
  const W = window;
  let cfg = W.FEMC_GAME_CONFIG;
  try { if (!cfg && W.parent !== W) cfg = W.parent.FEMC_GAME_CONFIG; } catch (e) {}
  const D = W.FEMC_BATTLE_DATA;
  if (!D || !cfg || cfg.id !== 'equinox' || D.duo) return;
  const TA = 'assets/femc/equinox/art/theurgy/', PA = 'assets/femc/equinox/art/personas/', V = '?v=1';
  const ART0 = {
    whole: TA + 'equinox-duo.webp' + V, dial: TA + 'duo-dial.webp' + V, sun: TA + 'duo-sun.webp' + V, glow: TA + 'duo-sun-glow.webp' + V,
    moon: TA + 'duo-moon.webp' + V, handS: TA + 'duo-hand-solar.webp' + V, handH: TA + 'duo-hand-haechan.webp' + V,
    haenim: PA + 'haenim.webp?v=1', dalnim: PA + 'dalnim.webp?v=1'
  };
  // The red knots on the little fingers, measured on the cut hands (fractions of each image's width / height).
  const KNOT = { s: [0.868, 0.093], h: [0.134, 0.234] };
  /* Eclipse (Act VI's finale, six.js, while D.eclipseNow; Act VI art S6E1-4 + HM15, Dec 18 2026): the same cut-in with its own
     pieces: the moon crossing the sun (eclipse moon), the corona as the glow, both awakened hands (knots measured on the cuts),
     Haenim, Ascendant and Dalnim, Umbra behind, the whole frame for the short cut. Missing pieces fall back like the duo's. */
  const ECL = {
    whole: TA + 'duo-eclipse.webp' + V, dial: ART0.dial, sun: ART0.sun, glow: TA + 'duo-corona.webp' + V, moon: TA + 'duo-eclipse-moon.webp' + V,
    handS: TA + 'duo-hand-solar-awakened.webp' + V, handH: TA + 'duo-hand-haechan-awakened.webp' + V,
    haenim: PA + 'haenim-ascendant.webp?v=1', dalnim: PA + 'dalnim-umbra.webp?v=1'
  };
  const KNOT_E = { s: [0.8635, 0.0937], h: [0.1826, 0.2213] }, HAND_E = { s: 593 / 657, h: 711 / 743 };

  function gameFlags() {
    try { const G = W.parent !== W ? W.parent.FemcGame : W.FemcGame; return (G && G.S && G.S.flags) || null; } catch (e) { return null; }
  }
  // The long road (private plan §18): still open while nothing has closed it. No game behind the fight → closed.
  function roadOpen() {
    const f = gameFlags();
    if (!f || f['eqx-true-closed']) return false;
    return !Object.keys(f).some(k => f[k] && (k.indexOf('dead.') === 0 || k.indexOf('eqx-asked-') === 0));
  }

  D.duo = {
    pair: ['solar', 'haechan'],
    force: false, // test hook (EQUINOX-TECH): skips when()'s tree and road checks; the party and gauge rules still apply
    when(u, P) {
      if (this.force) return true;
      const s = u.mid === 'solar' ? u : P, h = s === u ? P : u;
      return !!((D.personas[s.personaId] || {}).theurgy && h.crown) && roadOpen();
    },
    label: 'Duo',
    theurgy: {
      name: 'Equinox', duo: 'haechan', type: 'dmg', el: 'almighty', look: 'sun', target: 'all', power: 260, down: 1, crit: 10, heal: 0.25,
      desc: 'Haenim and Dalnim together: day and night the same length. Severe almighty damage to every foe, always knocks Down, and heals the party a little. Uses both Solar’s and Haechan’s Theurgy gauges; once a battle.'
    }
  };

  /* ── The cut-in ── */
  const CSS = `
.eqx-duo { position: absolute; inset: 0; z-index: 40; overflow: hidden; container-type: size; background: var(--eq-ink, #0a0304); pointer-events: none;
  --red: var(--eq-red, #d7102c); --red2: var(--eq-red2, #ff5a5f); --bone: var(--eq-bone, #f6efe9); --ink: var(--eq-ink, #0a0304); --crim: var(--eq-crim, #8f0b1f);
  --hw: 30cqw; --hh: 32cqw; --ty: 50cqh; --disc: 34cqh; animation: eqd-fade calc(260ms / var(--spd)) both; }
.eqx-duo.out { animation: eqd-fadeout calc(300ms / var(--spd)) forwards; }
@keyframes eqd-fade { from { opacity: 0; } } @keyframes eqd-fadeout { to { opacity: 0; } }
.eqx-duo > * { position: absolute; }
.eqx-duo .bg { inset: 0; background: radial-gradient(ellipse at 30% 45%, rgba(143, 11, 31, .55), transparent 60%), radial-gradient(ellipse at 72% 45%, rgba(42, 5, 9, .9), transparent 65%), var(--ink); }
.eqx-duo .whole { inset: 0; width: 100%; height: 100%; object-fit: cover; }
.eqx-duo .dial { left: 50%; top: 50%; width: 86cqh; height: auto; aspect-ratio: 1; margin: -43cqh 0 0 -43cqh; opacity: 0; }
.eqx-duo .per { height: 92cqh; bottom: -4cqh; width: auto; opacity: 0; filter: brightness(.6) sepia(1) hue-rotate(-30deg) saturate(2.2); mix-blend-mode: screen; }
.eqx-duo .per.hn { left: 2cqw; } .eqx-duo .per.dn { right: 2cqw; }
.eqx-duo .disc { width: var(--disc); height: var(--disc); top: calc(var(--ty) - var(--disc) / 2); opacity: 0; }
.eqx-duo .disc img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; }
.eqx-duo .sun { left: calc(32cqw - var(--disc) / 2); } .eqx-duo .moon { left: calc(68cqw - var(--disc) / 2); }
.eqx-duo .sun .gl { opacity: 0; transform: scale(1.06); }
.eqx-duo .hand { opacity: 0; height: auto; }
.eqx-duo .hand.s { left: 0; width: var(--hw); top: calc(var(--ty) - var(--hw) * ${(KNOT.s[1] * 592 / 654).toFixed(4)}); }
.eqx-duo .hand.h { right: 0; width: var(--hh); top: calc(var(--ty) - var(--hh) * ${(KNOT.h[1] * 381 / 700).toFixed(4)}); }
.eqx-duo.ecl .hand.s { top: calc(var(--ty) - var(--hw) * ${(KNOT_E.s[1] * HAND_E.s).toFixed(4)}); }
.eqx-duo.ecl .hand.h { top: calc(var(--ty) - var(--hh) * ${(KNOT_E.h[1] * HAND_E.h).toFixed(4)}); }
.eqx-duo svg.th { inset: 0; width: 100%; height: 100%; overflow: visible; }
.eqx-duo svg.th path { fill: none; stroke: var(--red2); stroke-width: 2.4; stroke-linecap: round; }
.eqx-duo svg.th path.glow { stroke: var(--red); stroke-width: 9; opacity: 0; filter: blur(4px); }
.eqx-duo .flash { inset: 0; background: var(--bone); opacity: 0; }
.eqx-duo .name { left: 0; right: 0; top: 70cqh; text-align: center; opacity: 0; z-index: 3; }
.eqx-duo .name small { display: block; font: italic 800 2.4cqh/1 var(--cond, 'Arial Narrow', sans-serif); letter-spacing: .5em; text-transform: uppercase; color: var(--red2); }
.eqx-duo .name b { display: inline-block; margin-top: 1cqh; font: italic 900 12cqh/.9 var(--cond, 'Arial Narrow', sans-serif); text-transform: uppercase; color: var(--bone);
  text-shadow: .05em .05em 0 var(--red), 0 0 .4em rgba(215, 16, 44, .7); }
.eqx-duo .wipe { inset: 0; background: linear-gradient(100deg, var(--red), var(--crim)); transform: translateX(-130%) skewX(-14deg); z-index: 4; }
@container (orientation: portrait) {
  .eqx-duo { --hw: 46cqw; --hh: 50cqw; --ty: 46cqh; --disc: 34cqw; }
  .eqx-duo .dial { width: 92cqw; margin: -46cqw 0 0 -46cqw; }
  .eqx-duo .per { height: 60cqh; bottom: 6cqh; } .eqx-duo .per.hn { left: -10cqw; } .eqx-duo .per.dn { right: -10cqw; }
  .eqx-duo .sun { left: calc(28cqw - var(--disc) / 2); } .eqx-duo .moon { left: calc(72cqw - var(--disc) / 2); }
  .eqx-duo .name { top: 66cqh; } .eqx-duo .name b { font-size: 8cqh; }
}
/* the full cut (the mockup's C timeline, 6.3 s at 1x) */
.eqx-duo.go .dial { animation: eqd-dial calc(4600ms / var(--spd)) calc(100ms / var(--spd)) cubic-bezier(.2, 1.2, .4, 1) both; }
@keyframes eqd-dial { 0% { opacity: 0; transform: rotate(-200deg) scale(.4); } 25% { opacity: 1; transform: rotate(0) scale(1); } 85% { opacity: 1; } 100% { opacity: 0; transform: rotate(90deg) scale(1.3); } }
.eqx-duo.go .per.hn { animation: eqd-rise calc(3200ms / var(--spd)) calc(500ms / var(--spd)) cubic-bezier(.2, .9, .3, 1) both; }
.eqx-duo.go .per.dn { animation: eqd-rise calc(3200ms / var(--spd)) calc(600ms / var(--spd)) cubic-bezier(.2, .9, .3, 1) both; }
@keyframes eqd-rise { 0% { opacity: 0; transform: translateY(18cqh) scale(.92); } 18% { opacity: .32; transform: none; } 75% { opacity: .3; transform: translateY(-1cqh); } 100% { opacity: 0; transform: translateY(-3cqh) scale(1.04); } }
.eqx-duo.go .sun { animation: eqd-sun calc(3600ms / var(--spd)) calc(400ms / var(--spd)) cubic-bezier(.2, 1.2, .4, 1) both; }
.eqx-duo.go .moon { animation: eqd-moon calc(3600ms / var(--spd)) calc(400ms / var(--spd)) cubic-bezier(.2, 1.2, .4, 1) both; }
@keyframes eqd-sun { 0% { opacity: 0; transform: scale(.3); } 15% { opacity: 1; transform: scale(1); } 62% { opacity: 1; transform: none; } 80%, 100% { opacity: 1; transform: translateX(18cqw) scale(.95); } }
@keyframes eqd-moon { 0% { opacity: 0; transform: scale(.3) rotate(-40deg); } 15% { opacity: 1; transform: scale(1); } 62% { opacity: 1; transform: none; filter: none; }
  80%, 100% { opacity: 1; transform: translateX(-18cqw) scale(.9) rotate(20deg); filter: brightness(.18) saturate(0); } }
@container (orientation: portrait) {
  @keyframes eqd-sun { 0% { opacity: 0; transform: scale(.3); } 15% { opacity: 1; transform: none; } 62% { opacity: 1; transform: none; } 80%, 100% { opacity: 1; transform: translateX(22cqw) scale(.95); } }
  @keyframes eqd-moon { 0% { opacity: 0; transform: scale(.3); } 15% { opacity: 1; transform: none; } 62% { opacity: 1; transform: none; filter: none; }
    80%, 100% { opacity: 1; transform: translateX(-22cqw) scale(.9) rotate(20deg); filter: brightness(.18) saturate(0); } }
}
.eqx-duo.go .sun .gl { animation: eqd-glow calc(2400ms / var(--spd)) calc(3850ms / var(--spd)) ease-out both; }
@keyframes eqd-glow { 0% { opacity: 0; transform: scale(1); } 20% { opacity: 1; transform: scale(1.12); } 100% { opacity: 1; transform: scale(1.08); } }
.eqx-duo.go .hand.s { animation: eqd-hs calc(6300ms / var(--spd)) cubic-bezier(.3, .8, .3, 1) both; }
.eqx-duo.go .hand.h { animation: eqd-hh calc(6300ms / var(--spd)) calc(80ms / var(--spd)) cubic-bezier(.3, .8, .3, 1) both; }
@keyframes eqd-hs { 0%, 4% { opacity: 1; transform: translateX(-110%); } 18%, 54% { transform: none; } 61%, 95% { opacity: 1; transform: translateX(-1.2cqw); } 100% { opacity: 0; transform: translateX(-1.2cqw); } }
@keyframes eqd-hh { 0%, 4% { opacity: 1; transform: translateX(110%); } 18%, 54% { transform: none; } 61%, 95% { opacity: 1; transform: translateX(1.2cqw); } 100% { opacity: 0; transform: translateX(1.2cqw); } }
.eqx-duo.go .flash { animation: eqd-flash calc(500ms / var(--spd)) calc(3850ms / var(--spd)) ease-out both; }
@keyframes eqd-flash { 0% { opacity: 0; } 4% { opacity: .9; } 100% { opacity: 0; } }
.eqx-duo.calm .flash { display: none; }
.eqx-duo.go .name, .eqx-duo.held .name { animation: eqd-on 1ms calc(4050ms / var(--spd)) both; }
.eqx-duo.go .name b { animation: eqd-stamp calc(350ms / var(--spd)) calc(4050ms / var(--spd)) steps(6) both; }
@keyframes eqd-on { to { opacity: 1; } }
@keyframes eqd-stamp { 0% { transform: scale(1.6) skewX(-14deg); filter: blur(4px); opacity: 0; } 50% { opacity: .4; } 100% { transform: none; filter: none; opacity: 1; } }
.eqx-duo.go .wipe { animation: eqd-wipe calc(900ms / var(--spd)) calc(5500ms / var(--spd)) cubic-bezier(.7, 0, .3, 1) both; }
@keyframes eqd-wipe { 0% { transform: translateX(-130%) skewX(-14deg); } 50% { transform: translateX(0) skewX(-14deg); } 100% { transform: translateX(130%) skewX(-14deg); } }
.eqx-duo.held .name { animation-delay: calc(150ms / var(--spd)); }
.eqx-duo.held .whole { animation: eqd-fade calc(400ms / var(--spd)) both; }
@media (prefers-reduced-motion: reduce) { .eqx-duo, .eqx-duo * { animation-duration: 1ms !important; animation-delay: 0ms !important; } }
`;
  function css() {
    if (document.getElementById('eqx-duo-css')) return;
    const s = document.createElement('style'); s.id = 'eqx-duo-css'; s.textContent = CSS; document.head.appendChild(s);
  }
  const load = src => new Promise(res => { const i = new Image(); let done = false; const end = ok => { if (!done) { done = true; res(ok); } };
    i.onload = () => end(true); i.onerror = () => end(false); i.src = src; setTimeout(() => end(i.complete && i.naturalWidth > 0), 2500); });
  const wait = (ms, spd) => new Promise(r => setTimeout(r, ms / (spd || 1)));

  // The thread: a quadratic curve from knot to knot; sag (px) eases slack → taut, then the glow comes up at the eclipse.
  function threadLoop(el, o, calm) {
    const svg = el.querySelector('svg.th'), line = svg.querySelector('path.ln'), glow = svg.querySelector('path.glow');
    const hs = el.querySelector('.hand.s'), hh = el.querySelector('.hand.h');
    const spd = o.speed || 1, t0 = performance.now(), T = 6300 / spd;
    let raf = 0, stop = false;
    const K = el.classList.contains('ecl') ? KNOT_E : KNOT;
    const knot = (img, k) => { const r = img.getBoundingClientRect(); return [r.left + r.width * k[0], r.top + r.height * k[1]]; };
    const lerp = (a, b, x) => a + (b - a) * Math.max(0, Math.min(1, x));
    function frame(now) {
      if (stop) return;
      const R = el.getBoundingClientRect(), p = (now - t0) / T;
      svg.setAttribute('viewBox', `0 0 ${R.width} ${R.height}`);
      const [ax, ay] = knot(hs, K.s), [bx, by] = knot(hh, K.h);
      const x1 = ax - R.left, y1 = ay - R.top, x2 = bx - R.left, y2 = by - R.top;
      // the mockup's slack curve: 1.2 → 1 → .75 → 1 → .6 → taut at 61%
      const k = p < .14 ? 1.2 : p < .19 ? lerp(1.2, 1, (p - .14) / .05) : p < .30 ? lerp(1, .75, (p - .19) / .11) : p < .42 ? lerp(.75, 1, (p - .30) / .12)
        : p < .54 ? lerp(1, .6, (p - .42) / .12) : p < .61 ? lerp(.6, 0, (p - .54) / .07) : 0;
      const sag = k * R.height * 0.09, mx = (x1 + x2) / 2, my = (y1 + y2) / 2 + sag * 2;
      const d = `M${x1.toFixed(1)} ${y1.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
      line.setAttribute('d', d); glow.setAttribute('d', d);
      const on = p < .14 ? 0 : p < .19 ? (p - .14) / .05 : p > .95 ? Math.max(0, (1 - p) / .05) : 1;
      line.style.opacity = on;
      const g = p < .59 ? 0 : calm ? Math.min(.7, (p - .59) / .1) : (p < .61 ? (p - .59) / .02 : p < .64 ? 1.3 - (p - .61) * 10 : 1);
      glow.style.opacity = Math.max(0, Math.min(1, g)) * on;
      line.style.strokeWidth = p >= .61 ? (calm ? 3 : 3.6) : 2.4;
      if (p < 1) raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    return () => { stop = true; cancelAnimationFrame(raf); };
  }

  W.FemcDuoCut = async function (e, o) {
    o = o || {};
    css();
    const spd = o.speed || 1, held = o.reduced || o.style === 'short';
    const ecl = !!(D.eclipseNow || e.name === 'Eclipse'), ART = ecl ? ECL : ART0;
    const names = ['dial', 'sun', 'glow', 'moon', 'handS', 'handH'];
    const ok = held ? [] : await Promise.all(names.map(n => load(ART[n])));
    const layers = !held && ok.every(Boolean);
    const wholeOk = layers ? true : await load(ART.whole);
    if (!layers) (o.mark || (() => {}))('duo-whole');
    const el = document.createElement('div');
    el.className = `eqx-duo ${layers ? 'go' : 'held'}${ecl ? ' ecl' : ''}${o.calm ? ' calm' : ''}`;
    el.style.setProperty('--spd', spd);
    const title = `<div class="name"><small>Duo Theurgy · ${ecl ? 'Haenim, Ascendant &amp; Dalnim, Umbra' : 'Haenim &amp; Dalnim'}</small><b>${String(e.name || 'Equinox').replace(/[&<>"]/g, '')}</b></div>`;
    el.innerHTML = layers
      ? `<div class="bg"></div><img class="dial" src="${ART.dial}" alt=""><img class="per hn" src="${ART.haenim}" alt="" onerror="this.remove()"><img class="per dn" src="${ART.dalnim}" alt="" onerror="this.remove()">
         <div class="disc sun"><img src="${ART.sun}" alt=""><img class="gl" src="${ART.glow}" alt=""></div><div class="disc moon"><img src="${ART.moon}" alt=""></div>
         <img class="hand s" src="${ART.handS}" alt=""><img class="hand h" src="${ART.handH}" alt="">
         <svg class="th" aria-hidden="true"><path class="glow"/><path class="ln"/></svg><div class="flash"></div>${title}<div class="wipe"></div>`
      : `<div class="bg"></div>${wholeOk ? `<img class="whole" src="${ART.whole}" alt="">` : ''}${title}`;
    (o.cut || document.body).appendChild(el);
    if (o.root) o.root.classList.add('evoking', 'th-fx');
    document.documentElement.classList.add('bt-cutin');
    if (o.sfx) o.sfx('summon');
    let stopThread = null;
    if (layers) {
      stopThread = threadLoop(el, o, !!o.calm);
      await wait(3850, spd);
      if (o.sfx) o.sfx('light');
      if (o.shake && !o.calm) o.shake(true);
      await wait(1950, spd);
    } else {
      await wait(o.reduced ? 1500 : 1300, spd);
      if (o.sfx) o.sfx('light');
      await wait(300, spd);
    }
    el.classList.add('out');
    if (o.root) o.root.classList.remove('evoking');
    await wait(300, spd);
    if (stopThread) stopThread();
    if (o.root) o.root.classList.remove('th-fx');
    document.documentElement.classList.remove('bt-cutin');
    el.remove();
  };
})();
