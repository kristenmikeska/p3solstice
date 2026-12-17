/* Persona 3: Equinox · Act VI's group attack, Six Strands, and the finale's finishing duo (Dec 16 2026; EQUINOX-TECH.md
   "Act VI fighters"). Loaded only inside Equinox's fights (femc-battle.html writes it in after duo.js when its parent page is
   Equinox) and a no-op unless FEMC_GAME_CONFIG.id is 'equinox'.
   - D.six, read by engine.js's default-off six hook (sixInfo / action 'six' / theurgy(u, ev, over)) and battle.js's command menu:
     Solar and at least two of the five (Yunjin, Chaewon, Sakura, Kazuha, Eunchae) in the party, conscious, each of those
     girls' gauges full; all five joined and none lost; the story's `eqx-s6-sixstrands` flag set (read live from the life sim,
     as duo.js reads its flags); once a battle. It spends the girls' gauges (not Solar's). Severe almighty damage to every
     foe, always Down, strips their buffs, and cuts the Sky's strands (well.js's last fight: a foe's `link`, a boss's `linked`).
     A granted fight (S.sixGrant, set by well.js's last fight on its second phase) skips the flag and gauge rules.
   - The cut-in, window.FemcSixCut(e, o), called by battle.js theurgyCut for an event with e.six: Kat's art batch 248 pieces
     (revamp six/bg, six/team, six/title, strike/six-0..2): all six on screen, the bench included. Rush / cut-ins Off:
     a short version. Reduced motion: fades only. Reduce flashes: no flash.
   - Eclipse: on the finale's third phase, after its scripted beat (well.js sets D.eclipseNow), the Solar + Haechan duo
     (duo.js D.duo) becomes the finisher: its Theurgy is Eclipse (`finish`: every foe still standing falls) and when() says yes.
     TODO(art): Eclipse's own cut-in (EQUINOX art list: not made yet); until then duo.js's cut-in plays under Eclipse's name.
   Debug: window.__eqxSix.state(), .cut() (plays the cut-in over the page). */
(function () {
  'use strict';
  const W = window;
  let cfg = W.FEMC_GAME_CONFIG;
  try { if (!cfg && W.parent !== W) cfg = W.parent.FEMC_GAME_CONFIG; } catch (e) {}
  const D = W.FEMC_BATTLE_DATA;
  if (!D || !cfg || cfg.id !== 'equinox' || D.six) return;
  const FIVE = ['yunjin', 'chaewon', 'sakura', 'kazuha', 'eunchae'];
  const R = () => W.EQX_REVAMP || {};
  const BASE = 'assets/femc/equinox/battle/art/revamp/';
  const src = p => BASE + p + '?v=' + (R().v || 1);

  function gameFlags() {
    try { const G = W.parent !== W ? W.parent.FemcGame : W.FemcGame; return (G && G.S && G.S.flags) || null; } catch (e) { return null; }
  }
  // The five joined, none lost, and the story has handed Six Strands over.
  function open() {
    const f = gameFlags();
    if (!f || !f['eqx-s6-sixstrands']) return false;
    return FIVE.every(id => f['joined-' + id] && !f['dead.' + id]);
  }

  D.six = {
    members: FIVE.slice(), min: 2, label: 'Six Strands',
    force: false, // test hook: skips the story flags (the party and gauge rules still apply)
    when() { return this.force || open(); },
    granted(S) { return !!(S && S.sixGrant); },
    theurgy: {
      name: 'Six Strands', type: 'dmg', el: 'almighty', look: 'sun', target: 'all', power: 240, down: 1, crit: 10, strip: true,
      before({ foes, alive, ev }) {
        alive(foes()).forEach(f => {
          if (f.link) { f.link = false; ev.push({ t: 'status', tgt: f.id, label: 'STRAND CUT', cls: 'debuff' }); }
          if (f.linked) { f.linked = false; ev.push({ t: 'status', tgt: f.id, label: 'UNTIED', cls: 'debuff' }); }
        });
      },
      desc: 'All six, on purpose. Severe almighty damage to every foe, always knocks Down, strips their buffs, and cuts what ties them. Uses the gauges of every girl in the party; once a battle.'
    }
  };

  /* ── Eclipse: the finale's finishing duo (duo.js's D.duo, while D.eclipseNow) ── */
  const DUO = D.duo;
  if (DUO) {
    const base = DUO.theurgy, baseLabel = DUO.label, baseWhen = DUO.when;
    const ECLIPSE = { name: 'Eclipse', duo: 'haechan', type: 'dmg', el: 'almighty', look: 'sun', target: 'all', power: 300, down: 1, crit: 10, finish: true,
      desc: 'The moon covers the sun so it can be looked at. Ends it. Uses both Solar’s and Haechan’s Theurgy gauges.' };
    try {
      Object.defineProperty(DUO, 'theurgy', { configurable: true, enumerable: true, get: () => (D.eclipseNow ? ECLIPSE : base) });
      Object.defineProperty(DUO, 'label', { configurable: true, enumerable: true, get: () => (D.eclipseNow ? 'Eclipse' : baseLabel) });
    } catch (e) {}
    DUO.when = function (u, P) { return !!D.eclipseNow || baseWhen.call(this, u, P); };
  }

  /* ── The cut-in ── */
  const CSS = `
.eqx-six { position: absolute; inset: 0; z-index: 40; overflow: hidden; container-type: size; background: #0a0304; pointer-events: none; animation: eqs-in calc(240ms / var(--spd)) both; }
.eqx-six.out { animation: eqs-out calc(300ms / var(--spd)) forwards; }
@keyframes eqs-in { from { opacity: 0; } } @keyframes eqs-out { to { opacity: 0; } }
.eqx-six > * { position: absolute; }
.eqx-six .bg, .eqx-six .team { inset: 0; width: 100%; height: 100%; object-fit: cover; }
.eqx-six .team { opacity: 0; transform: scale(1.08); transition: opacity calc(420ms / var(--spd)), transform calc(900ms / var(--spd)) cubic-bezier(.2,.8,.2,1); }
.eqx-six.go .team { opacity: 1; transform: none; }
.eqx-six .title { left: 50%; bottom: 7cqh; width: min(78cqw, 150cqh); height: auto; transform: translate(-50%, 30%) skewX(-8deg); opacity: 0;
  transition: opacity calc(300ms / var(--spd)), transform calc(500ms / var(--spd)) cubic-bezier(.2,.9,.2,1.2); filter: drop-shadow(0 .6cqh 0 #0a0304); }
.eqx-six.ttl .title { opacity: 1; transform: translate(-50%, 0) skewX(-8deg); }
.eqx-six .strike { inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; mix-blend-mode: screen; }
.eqx-six .flash { inset: 0; background: #fffbe8; opacity: 0; }
.eqx-six.hit .flash { animation: eqs-flash calc(380ms / var(--spd)) ease-out; }
@keyframes eqs-flash { 0% { opacity: .9; } 100% { opacity: 0; } }
.eqx-six.calm .flash { display: none; }
.eqx-six.rm .team, .eqx-six.rm .title { transform: none !important; transition: opacity calc(300ms / var(--spd)); }
`;
  function css() { if (document.getElementById('eqx-six-css')) return; const st = document.createElement('style'); st.id = 'eqx-six-css'; st.textContent = CSS; document.head.appendChild(st); }
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  async function cut(e, o) {
    o = o || {};
    const host = o.cut || o.root || document.body, spd = Math.max(0.5, +o.speed || 1), short = o.style === 'short', rm = !!o.reduced;
    const six = R().six || {}, strikes = (R().strike || {}).six ? [0, 1, 2].map(i => src('strike/six-' + i + '.webp')) : [];
    css();
    const el = document.createElement('div');
    el.className = 'eqx-six' + (o.calm ? ' calm' : '') + (rm ? ' rm' : '');
    el.style.setProperty('--spd', spd);
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = (six.bg ? `<img class="bg" alt="" src="${src('six/bg.webp')}">` : '') + (six.team ? `<img class="team" alt="" src="${src('six/team.webp')}">` : '')
      + (strikes.length ? `<img class="strike" alt="" src="${strikes[0]}">` : '') + (six.title ? `<img class="title" alt="Six Strands" src="${src('six/title.webp')}">` : '') + '<i class="flash"></i>';
    host.appendChild(el);
    if (o.mark) o.mark('six-cut');
    const t = ms => sleep(ms / spd);
    await t(60); el.classList.add('go');
    if (o.sfx) try { o.sfx('theurgy'); } catch (x) {}
    await t(short ? 260 : 700); el.classList.add('ttl');
    await t(short ? 380 : 900);
    const sk = el.querySelector('.strike');
    if (sk && !rm) { sk.style.opacity = 1; for (let i = 1; i < strikes.length; i++) { await t(short ? 70 : 110); sk.src = strikes[i]; } }
    el.classList.add('hit'); if (o.shake && !rm) try { o.shake(); } catch (x) {}
    await t(short ? 220 : 520);
    el.classList.add('out'); await t(320); el.remove();
  }
  W.FemcSixCut = cut;
  W.__eqxSix = { state: () => ({ open: open(), eclipse: !!D.eclipseNow, art: Object.keys(R().six || {}) }), cut: o => cut({ name: 'Six Strands', six: FIVE }, Object.assign({ root: document.querySelector('.bt-cut') || document.body }, o || {})) };
})();
