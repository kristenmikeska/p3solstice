/* Persona 3: Equinox · the Thread (Nov 23 2026; EQUINOX-PLAN "New systems": all of Solar's bonds added together, one meter).
   Loaded only by femc-equinox-game.html, after equinox/ui.js. Like ui.js it never touches the engine: it watches the DOM the
   menu and the rank-up screen render and draws beside them. Look: equinox/ui.css "The Thread".
   - The number is the story's own: a strand is one of data/story-act5.js's STRAND_IDS (exposed there as
     window.FEMC_EQX_STRANDS) whose link is at rank 7 or more (the same test as its { ifRank: { id: 7 } } lines, which read
     progress(id).rank whatever else happened), or whose eqx-strand-<id> flag is already set. Shown as "n of N strands".
   - Drawn as a red rope (SVG): one twisting strand per strand counted, the rope thickening as they come; a link met but under
     rank 7 is a faint loose fibre, brighter as its rank climbs; a lost link's strand (dead.<id>, core.js deadLink) stays in
     the rope, darkened. Unmet links draw nothing.
   - Where: the Social Link screen (beside the heading's clock; on phones above the cards), the Status page (under Solar's
     facts), and small on the rank-up card, which pulses once (a new strand draws itself in when a rank reaches 7).
   - Spoiler rule: the label and tooltip say what it is and how a strand is made, never what it is for.
   - Motion: html.eqx-still (reduced motion / Performance) draws it still; eqx-calm (Reduce flashes) keeps the pulse to a
     gentle swell, no glow. */
(function () {
  'use strict';
  if (window.FemcThread) return;
  const CFG = window.FEMC_GAME_CONFIG || {};
  if (CFG.id !== 'equinox') return;
  const G = () => window.FemcGame;
  const ROPE_AT = 7;
  const TIP = 'The Thread: every bond Solar holds, braided into one. A bond becomes a strand at rank 7. Lost bonds stay in it.';

  function strands() {
    let S; try { S = G().S; } catch (e) { return null; }
    if (!S || !S.links) return null;
    const ids = window.FEMC_EQX_STRANDS || [];
    const flags = S.flags || {};
    // New Game+ (Dec 23 2026, "the Thread remembers"): last year's strands (config.js S.eqxPrev.strands) show as grey fibres
    // from the first day; each turns red again when it's earned again. The count is this year's only.
    const prev = (S.eqxPrev && Array.isArray(S.eqxPrev.strands)) ? S.eqxPrev.strands : [];
    return ids.map(id => {
      const rank = (S.links[id] && S.links[id].rank) || 0;
      const met = (S.met || []).includes(id) || rank > 0;
      const full = rank >= ROPE_AT || !!flags[`eqx-strand-${id}`];
      return { id, rank, met, full, dead: !!flags[`dead.${id}`], ghost: !full && prev.includes(id) };
    });
  }
  const countOf = list => list.filter(x => x.full).length;
  // Act VI tell (Dec 16 2026): when all five of these are at rank 10, none lost and none kept (eqx-kept-<id>), their five
  // strands are drawn as one thicker braided strand. The count and the tooltip don't change.
  const FIVE = ['chaewon', 'sakura', 'kazuha', 'eunchae', 'yunjin'];
  function braided(list) {
    let f = {}; try { f = (G().S && G().S.flags) || {}; } catch (e) { return false; }
    return FIVE.every(id => { const x = list.find(y => y.id === id); return x && x.rank >= 10 && !x.dead; }) && !FIVE.some(id => f[`eqx-kept-${id}`]);
  }

  // One strand: a sine round the rope's centre line; the rope's radius grows with the strands it holds.
  function path(W, cy, amp, k, ph) {
    let d = '';
    for (let x = 0; x <= W; x += 4) d += `${x ? 'L' : 'M'}${x} ${(cy + amp * Math.sin(x * k + ph)).toFixed(2)}`;
    return d;
  }
  function svg(list, opts = {}) {
    const W = opts.w || 240, H = 40, cy = H / 2, k = 0.13;
    const full = list.filter(x => x.full), loose = list.filter(x => x.met && !x.full && !x.ghost), ghost = list.filter(x => x.ghost);
    const n = full.length, amp = 3 + Math.min(n, 32) * 0.45;
    let s = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true" focusable="false">`;
    s += `<path class="core" d="M0 ${cy}H${W}"/>`;
    loose.forEach((x, i) => {
      const a = amp * 0.5 + 3 + (i % 5) * 1.1, ph = i * 2.39;
      s += `<path class="fib" style="--o:${(0.12 + 0.5 * x.rank / ROPE_AT).toFixed(2)}" d="${path(W, cy, a, k * 0.7, ph)}"/>`;
    });
    ghost.forEach((x, i) => { s += `<path class="fib ghost" d="${path(W, cy, amp * 0.7 + 2 + (i % 4), k * 0.8, i * 1.7 + 0.6)}"/>`; });
    const br = braided(list), drawn = br ? full.filter(x => !FIVE.includes(x.id)) : full;
    // lost strands first, so the living ones lie over them
    [...drawn.filter(x => x.dead), ...drawn.filter(x => !x.dead)].forEach((x, i) => {
      const ph = (i / Math.max(n, 1)) * Math.PI * 2;
      s += `<path class="st${x.dead ? ' lost' : ''}${opts.fresh && opts.fresh.includes(x.id) ? ' new' : ''}" d="${path(W, cy, amp, k, ph)}"/>`;
    });
    if (br) [0, 1.2].forEach(o => { s += `<path class="st braid${opts.fresh && FIVE.some(id => opts.fresh.includes(id)) ? ' new' : ''}" style="stroke-width:${o ? 1.4 : 3.4}px" d="${path(W, cy, amp * 0.8, k, 0.9 + o)}"/>`; });
    return s + '</svg>';
  }
  function meter(cls, opts = {}) {
    const list = strands(); if (!list) return null;
    const n = countOf(list), N = list.length;
    const el = document.createElement('div');
    el.className = `eqx-thread ${cls || ''}`;
    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', `The Thread: ${n} of ${N} strands`);
    el.title = TIP;
    el.innerHTML = `<p class="lb"><b>The Thread</b><span>${n}<small> / ${N} strands</small></span></p><div class="rope">${svg(list, opts)}</div>`;
    return el;
  }

  // The rank-up card: what the rope held before, to find the strand a rank just made.
  let known = null;
  const remember = () => { const l = strands(); if (l) known = new Set(l.filter(x => x.full).map(x => x.id)); };

  function onLinks(ov) {
    const head = ov.querySelector('.g-sl-head');
    if (!head || head.querySelector('.eqx-thread')) return;
    const m = meter('sl'); if (m) head.appendChild(m);
  }
  function onStatus(ov) {
    const box = ov.querySelector('.g-st-solar > div');
    if (!box || box.querySelector('.eqx-thread')) return;
    const m = meter('st'); if (m) box.appendChild(m);
  }
  function onRank(box) {
    if (box.classList.contains('gs-meter') || box.classList.contains('reversed')) return;
    const inner = box.querySelector('.gs-rank-inner'); if (!inner) return;
    const list = strands(); if (!list) return;
    const fresh = known ? list.filter(x => x.full && !known.has(x.id)).map(x => x.id) : [];
    const m = meter(`rk${fresh.length ? ' grew' : ''}`, { w: 200, fresh });
    if (!m) return;
    inner.appendChild(m);
    setTimeout(() => m.classList.add('pulse'), 900);
    remember();
  }

  function start() {
    remember();
    const menuWatch = ov => {
      let q = false;
      const go = () => { q = false; if (!ov.isConnected) return; onLinks(ov); onStatus(ov); };
      go();
      new MutationObserver(() => { if (!q) { q = true; setTimeout(go, 40); } }).observe(ov, { childList: true, subtree: true });
    };
    const each = n => {
      if (n.nodeType !== 1) return;
      if (n.classList.contains('g-fm-ov')) menuWatch(n);
      else if (n.classList.contains('gs-rank')) onRank(n);
      else if (n.classList.contains('gs')) remember(); // a scene starts: the rope as it stands before any rank in it
    };
    document.querySelectorAll('body > .g-fm-ov').forEach(each);
    new MutationObserver(recs => recs.forEach(r => r.addedNodes.forEach(each))).observe(document.body, { childList: true });
  }
  window.FemcThread = { strands, count: () => { const l = strands(); return l ? countOf(l) : 0; }, meter };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
