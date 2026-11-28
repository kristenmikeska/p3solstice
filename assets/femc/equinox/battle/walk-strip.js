/* Persona 3: Equinox · the side-on Well's floor strip and scan summary (Nov 28 2026, sweep 2; QoL: "a way to see the map",
   "what Scan tells you"). Loaded right after walk.js on femc-battle.html's Equinox line. Does nothing unless
   FEMC_GAME_CONFIG.id is 'equinox' (this page's or the parent's) and walk.js is drawing a floor (FemcWalk.peek()).
   - The strip: a thin bar at the top centre of the walk's stage (the stage's bottom edge on phones), the whole floor from the ladder to the far end, read off the
     walk's own layout (S.lay.spots / end): the ladder (▲), every room you know of (? until it's known, then its kind: ! a Shadow,
     ◆ a chest, ✦ a lamp, ✣ a puzzle, ※ a spotted trap, ▼ the way down, • anything else), lit when the map would let you go in
     from here, dim once it's done, red where the Mother is. Solar's mark and the bracket of what's on screen move with her.
     Hidden rooms show only once found. M toggles it (walk.js KEYS), remembered per browser (localStorage, try/catch).
   - The scan summary: when map.scans drops on the same floor (a scan just ran, key S / Y or the button), a line over the strip
     for a few seconds: what the scan turned up nearby, and which way the stairs are if it found them.
   Read-only: nothing here changes the map, a step, a room or a rule. No art: drawn in CSS (Equinox's reds). Reduced motion:
   no pulse. Test hook: window.__eqxStrip() → { on, marks, sum }. */
(function () {
  const W = window;
  let cfg = W.FEMC_GAME_CONFIG;
  try { if (!cfg && W.parent !== W) cfg = W.parent.FEMC_GAME_CONFIG; } catch (e) {}
  if (!cfg || cfg.id !== 'equinox') return;
  const KEY = 'kg-eqx-walk-strip';
  let on = true;
  try { on = W.localStorage.getItem(KEY) !== '0'; } catch (e) {}

  const CSS = `.wkm{position:absolute;left:50%;top:20px;width:min(30vw,440px);height:30px;transform:translateX(-50%);z-index:6;pointer-events:none;font:800 12px/1 "Avenir Next Condensed","Arial Narrow",sans-serif}
.wkm[hidden]{display:none}
.wkm-bar{position:absolute;left:0;right:0;top:15px;height:2px;background:rgba(246,239,233,.22);box-shadow:0 0 0 1px rgba(10,3,4,.55)}
.wkm-view{position:absolute;top:6px;height:20px;border:1px solid rgba(246,239,233,.35);border-top:0;border-bottom:0;background:rgba(246,239,233,.05)}
.wkm-m{position:absolute;top:7px;width:16px;margin-left:-8px;text-align:center;color:rgba(154,127,124,.75);text-shadow:0 0 3px #000,0 0 6px #000}
.wkm-m.k{color:rgba(246,239,233,.8)}.wkm-m.lv{color:#ffd6c8;text-shadow:0 0 3px #000,0 0 8px rgba(215,16,44,.9)}
.wkm-m.sh{color:#ff6b6b}.wkm-m.dn{opacity:.4}.wkm-m.st{color:#fff;font-size:14px;top:6px}
.wkm-m.mo{color:#ff2b3b;animation:wkm-p 1.1s ease-in-out infinite}
.wkm-me{position:absolute;top:0;width:0;height:30px;border-left:2px solid #d7102c;box-shadow:0 0 6px rgba(215,16,44,.9)}
.wkm-me::after{content:'';position:absolute;left:-6px;top:-2px;border:5px solid transparent;border-top:6px solid #d7102c}
.wkm-sum{position:absolute;left:50%;top:36px;transform:translateX(-50%);max-width:94vw;white-space:nowrap;padding:5px 12px 4px;background:rgba(10,3,4,.86);border-left:3px solid #d7102c;color:#f6efe9;font:italic 700 13px/1.2 "Avenir Next Condensed","Arial Narrow",sans-serif;letter-spacing:.04em;opacity:0;transition:opacity .3s}
.wkm-sum.on{opacity:1}
@keyframes wkm-p{50%{opacity:.35}}
@media (pointer:coarse),(max-width:760px),(max-aspect-ratio:11/10){.wkm{top:auto;bottom:6px;width:86%}.wkm-sum{top:auto;bottom:34px;white-space:normal;width:86vw;font-size:12px}}
@media (prefers-reduced-motion:reduce){.wkm-m.mo{animation:none}.wkm-sum{transition:none}}`;
  const style = () => { if (!document.getElementById('wkm-css')) { const s = document.createElement('style'); s.id = 'wkm-css'; s.textContent = CSS; document.head.appendChild(s); } };

  const SHADOW = ['shadow', 'strong', 'rare', 'super', 'guardian'], CHEST = ['chest', 'locked', 'vault'], LAMP = ['rest', 'shrine'];
  const kindOf = (P, n) => (n.type === 'start' ? 'start' : !n.known ? '?' : P.api.look(n));
  const glyph = k => (k === 'start' ? '▲' : k === '?' ? '?' : k === 'stairs' ? '▼' : SHADOW.includes(k) ? '!' : CHEST.includes(k) ? '◆' : LAMP.includes(k) ? '✦' : k === 'puzzle' ? '✣' : k === 'trap' ? '※' : '•');
  const done = n => !!(n.cleared || n.used || n.opened) && n.type !== 'start';

  let box = null, sig = '', lastMap = null, lastScans = null, sumT = 0, sumText = '', marks = 0;
  function summary(P) {
    const { S } = P, map = S.map, px = S.P.x, c = { sh: 0, ch: 0, lamp: 0, pz: 0, trap: 0, ev: 0 };
    let down = null;
    map.nodes.forEach(n => {
      if (!P.visible(n) || n.type === 'start' || !n.known || done(n)) return;
      const k = P.api.look(n), x = S.lay.spots[n.id];
      if (k === 'stairs') { if (x != null) down = x; return; }
      if (SHADOW.includes(k)) c.sh++; else if (CHEST.includes(k)) c.ch++; else if (LAMP.includes(k)) c.lamp++; else if (k === 'puzzle') c.pz++; else if (k === 'trap') c.trap++; else if (k === 'event') c.ev++;
    });
    const pl = (n, one, many) => `${n} ${n === 1 ? one : many}`;
    const bits = [c.sh && pl(c.sh, 'Shadow room', 'Shadow rooms'), c.ch && pl(c.ch, 'chest', 'chests'), c.lamp && pl(c.lamp, 'lamp', 'lamps'),
      c.ev && pl(c.ev, 'room with something in it', 'rooms with something in them'), c.pz && pl(c.pz, 'puzzle', 'puzzles'), c.trap && pl(c.trap, 'trap marked', 'traps marked')].filter(Boolean);
    const way = down == null ? 'The way down isn’t in range yet.' : `The way down is ${Math.abs(down - px) < 60 ? 'right here' : down > px ? 'ahead' : 'behind you'}.`;
    return `Scan: ${bits.length ? bits.join(' · ') : 'nothing waiting nearby'}. ${way}`;
  }
  function tick() {
    const P = W.FemcWalk && W.FemcWalk.peek ? W.FemcWalk.peek() : null;
    if (!P) { box = null; return; }
    const { S, root } = P, map = S.map, stage = root.querySelector('.wk-stage');
    if (!stage) return;
    if (!box || !box.isConnected) {
      style();
      box = document.createElement('div'); box.className = 'wkm'; box.setAttribute('aria-hidden', 'true');
      box.innerHTML = '<div class="wkm-bar"></div><div class="wkm-view"></div><div class="wkm-ms"></div><div class="wkm-me"></div><div class="wkm-sum"></div>';
      stage.appendChild(box); sig = '';
    }
    box.hidden = !on;
    // a scan just ran on this floor
    if (map !== lastMap) { lastMap = map; lastScans = map.scans; }
    else if (map.scans != null && lastScans != null && map.scans < lastScans) { lastScans = map.scans; sumText = summary(P); sumT = Date.now() + 5200; }
    else lastScans = map.scans;
    const sm = box.querySelector('.wkm-sum'), showing = on && Date.now() < sumT;
    if (showing && sm.textContent !== sumText) sm.textContent = sumText;   // walk.js redraws its HUD after a scan
    sm.classList.toggle('on', showing);
    if (!on) return;
    const end = Math.max(1, S.lay.end), pct = x => (Math.max(0, Math.min(end, x)) / end * 100).toFixed(2);
    const R = map.reaper && map.reaper.node;
    const list = map.nodes.filter(n => S.lay.spots[n.id] != null && P.visible(n));
    const s = list.map(n => n.id + kindOf(P, n) + (P.live(n) ? 'L' : '') + (done(n) ? 'D' : '') + (R === n.id ? 'R' : '')).join(',');
    if (s !== sig) {
      sig = s; marks = list.length;
      box.querySelector('.wkm-ms').innerHTML = list.map(n => {
        const k = kindOf(P, n), cls = ['wkm-m', k !== '?' ? 'k' : '', P.live(n) ? 'lv' : '', SHADOW.includes(k) ? 'sh' : '', done(n) ? 'dn' : '', k === 'stairs' ? 'st' : '', R === n.id ? 'mo' : ''].filter(Boolean).join(' ');
        return `<i class="${cls}" style="left:${pct(S.lay.spots[n.id])}%">${glyph(k)}</i>`;
      }).join('');
    }
    box.querySelector('.wkm-me').style.left = pct(S.P.x) + '%';
    const v = box.querySelector('.wkm-view');
    v.style.left = pct(S.cam.x) + '%'; v.style.width = Math.max(1, Math.min(100, P.viewW / end * 100)).toFixed(2) + '%';
  }
  setInterval(tick, 160);
  W.FemcWalkStrip = {
    toggle() { on = !on; try { W.localStorage.setItem(KEY, on ? '1' : '0'); } catch (e) {} tick(); return on; },
    on: () => on
  };
  W.__eqxStrip = () => ({ on, marks, sum: Date.now() < sumT ? sumText : '' });
})();
