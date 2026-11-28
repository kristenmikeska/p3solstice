/* Persona 3: Equinox · battle threads (Nov 28 2026; Kat's pick of mockups/equinox-ideas/battle-thread.html, option A
   "Solar's links only"). NOT the life sim's Thread meter (equinox/thread.js): this one only lives in fights.
   Loaded only inside Equinox's fights (femc-battle.html writes it in after duo.js when its parent page is Equinox) and a
   no-op unless FEMC_GAME_CONFIG.id is 'equinox', so Solstice and practice never see it.
   - Data: D.battleThreads.attach(S, api), read by engine.js's default-off threads hook (create: thr()). It returns the
     fight's hooks { start, follow, cover, taken, hold }, or null when there is nothing to tie (Solar alone, or no one beside
     her she has a link with), and then the fight is exactly as before.
   - Threads: one from Solar to each party member, as strong as her Social Link rank with them (1-15), read live from the
     parent game's save (FemcGame.S.links, as duo.js reads its flags), else the battle save's synced bonds. Ken and Koromaru
     share their link (ken-koromaru). A fighter with no rank yet has no thread (no stand-in "weakest" one).
   - Rules (RULE below):
       Follow-up: rank 5+. Solar's single-target hit lands → the one she's closest to (highest rank, standing, free to act)
         may strike the same Shadow; a member's single-target hit lands → Solar may follow theirs. 2.5% a rank (rank 10: 25%),
         60% of a plain attack, one a hit, never from a follow-up or a counter (the engine's usual follow-up rules).
       Cover: a Shadow's single-target hit meant for Solar → the one she's closest to (above 40% HP) may step in; meant for a
         member under 40% HP → Solar steps in if she's above half. 2% a rank. Whoever covers takes half.
       Hold On: someone would be knocked out and nothing else saves them (Endure, crowns, Bell all come first) → their
         thread holds them at 1 HP (Solar falling: her strongest thread to someone still standing holds her). That frays
         the thread for the rest of the night: no second Hold On tonight, and its follow-ups and covers come half as often.
         No one loses a turn for it (the demo's turn cost is dropped: the engine can't stop mid-hit to ask).
       The night is the handoff's date (one Well night, or one story fight's evening); frays clear on the next date.
   - First time: the opening of the first fight with a thread shows Fuuka's tip (D.tips 'eqx-threads', Help topic
     'eqx-threads') and a navigator line; Hold On has its own line (once a fight). battle.js plays both off the status
     event's tip / nav fields (default-off: no Solstice event carries them).
   - Drawn: red threads arcing from Solar's card to each card above the party row (SVG, pointer-events none, aria-hidden),
     thicker by rank, a glow from rank 8, dashed with loose fibres once frayed, slack while either end is down; the one that
     just did something pulses. bt-perf / reduced motion: no pulse; bt-calm: no glow. Rank labels hidden on phones; there the threads tie on just above the cards (Nov 28). */
(function () {
  'use strict';
  const W = window;
  let cfg = W.FEMC_GAME_CONFIG;
  try { if (!cfg && W.parent !== W) cfg = W.parent.FEMC_GAME_CONFIG; } catch (e) {}
  const D = W.FEMC_BATTLE_DATA;
  if (!D || !cfg || cfg.id !== 'equinox' || D.battleThreads) return;

  const LINK = { ken: 'ken-koromaru', koromaru: 'ken-koromaru' };
  const RULE = { followMin: 5, follow: 0.025, cover: 0.02, coverHp: 0.4, solarCoverHp: 0.5, frayed: 0.5, followPow: 0.6 };
  const TIP = 'eqx-threads';

  function game() { try { return W.parent !== W ? W.parent.FemcGame : W.FemcGame; } catch (e) { return null; } }
  function rankOf(mid) {
    const id = LINK[mid] || mid;
    let r = 0;
    try { const G = game(), l = G && G.S && G.S.links && G.S.links[id]; if (l) r = +l.rank || 0; } catch (e) {}
    if (!r) { const s = W.FemcBattle && W.FemcBattle.save; if (s) r = Math.max(+((s.bonds || {})[id]) || 0, +((s.ranks || {})[mid]) || 0); }
    return Math.max(0, Math.min(15, Math.floor(r)));
  }
  // Frayed threads (fighter ids) for tonight, keyed by the handoff's date.
  let nightK = null, frayed = new Set();
  function night() {
    let k = 'here';
    try { const ho = W.FemcBattle && W.FemcBattle.handoff; if (ho && ho.date) k = String(ho.date.iso || ho.date.day || 'here'); } catch (e) {}
    if (k !== nightK) { nightK = k; frayed = new Set(); }
    return frayed;
  }

  let introDone = false;
  let cur = null; // this fight: { S, T: { unitId: { uid, mid, r } }, pulse }

  D.battleThreads = {
    rule: RULE,
    rankOf,
    get current() { return cur; },
    isFrayed: mid => night().has(mid),
    attach(S, A) {
      const L = A.leader();
      cur = null;
      if (!L || L.mid !== 'solar') return null;
      const T = {};
      A.party().forEach(u => { if (u === L || u.assistOf) return; const r = rankOf(u.mid); if (r > 0) T[u.id] = { uid: u.id, mid: u.mid, r }; });
      if (!Object.keys(T).length) return null;
      const fr = night();
      const me = cur = { S, T, pulse: null };
      const unit = t => S.units.find(u => u.id === t.uid) || null;
      const up = u => !!u && !u.dead && !A.helpless(u);
      const chance = (t, k) => t.r * RULE[k] * (fr.has(t.mid) ? RULE.frayed : 1);
      const strongest = ok => Object.values(T).map(t => [t, unit(t)]).filter(([t, u]) => u && ok(t, u)).sort((a, b) => b[0].r - a[0].r)[0] || null;
      const pulse = (t, kind) => { me.pulse = { mid: t.mid, kind, at: Date.now() }; queue(); };
      let cv = null; // the cover in play: { by, src, round }
      return {
        start(ev) {
          const s = W.FemcBattle && W.FemcBattle.save;
          if (introDone || (s && Array.isArray(s.tipsSeen) && s.tipsSeen.includes(TIP))) return;
          introDone = true; // with Fuuka's tips off the tip never counts as seen: once a page load then
          ev.push({ t: 'status', tgt: L.id, label: 'THREADS', cls: 'buff', thread: 'start', tip: TIP, nav: 'eqxThreads' });
        },
        follow(src, tgt) {
          const L0 = A.leader();
          if (!L0 || L0.dead) return;
          let t, u;
          if (src === L0) { const s = strongest((x, v) => x.r >= RULE.followMin && up(v)); if (!s) return; [t, u] = s; }
          else { t = T[src.id]; u = L0; if (!t || t.r < RULE.followMin || !up(u)) return; }
          if (S.follow.some(f => f.unit === u.id)) return;
          if (A.R() >= chance(t, 'follow')) return;
          S.follow.push({ unit: u.id, tgt: tgt.id, o: { thread: true, label: 'THREAD', name: 'Thread', id: 'thread_follow', skill: A.assistHit(u, RULE.followPow) } });
          pulse(t, 'follow');
        },
        cover(t0, src) {
          cv = null;
          const L0 = A.leader();
          if (!L0 || L0.dead || !t0) return null;
          let t, u;
          if (t0 === L0) { const s = strongest((x, v) => up(v) && v.hp >= v.maxHp * RULE.coverHp); if (!s) return null; [t, u] = s; }
          else { t = T[t0.id]; u = L0; if (!t || !up(u) || u.hp < u.maxHp * RULE.solarCoverHp || t0.hp >= t0.maxHp * RULE.coverHp) return null; }
          if (A.R() >= chance(t, 'cover')) return null;
          cv = { by: u.id, src: src && src.id, round: S.round };
          pulse(t, 'cover');
          return u;
        },
        taken(src, tgt) { return cv && cv.by === tgt.id && cv.src === src.id && cv.round === S.round ? 0.5 : 1; },
        hold(tgt) {
          const L0 = A.leader();
          if (!L0) return null;
          let t, by;
          if (tgt === L0) { const s = strongest((x, v) => !v.dead && v !== tgt && v.hp > 0 && !fr.has(x.mid)); if (!s) return null; [t, by] = s; }
          else { t = T[tgt.id]; by = L0; if (!t || L0.dead || fr.has(t.mid)) return null; }
          fr.add(t.mid);
          pulse(t, 'hold');
          return { t: 'status', tgt: tgt.id, label: 'HOLD ON', cls: 'buff', thread: t.mid, tip: TIP, nav: 'eqxHold', navVars: { name: tgt.name, holder: by.name } };
        }
      };
    }
  };

  /* ── Words ── */
  if (D.tips) D.tips[TIP] = [TIP, 'Solar is tied to everyone beside her by a red thread, as strong as her link with them. A thread can bring a follow-up, put someone in front of a hit, or hold a friend up at 1 HP when they’d fall. That last one frays it for the night.'];
  if (Array.isArray(D.glossary) && !D.glossary.some(g => g.id === TIP)) D.glossary.push({ id: TIP, name: 'Red threads', text: 'A red thread runs from Solar to each fighter she has a Social Link with, drawn above the party. The higher the rank, the thicker it is. Follow-ups (rank 5 and up): when Solar lands a hit on one Shadow, the one she’s closest to may strike it too; when they land one, she may follow theirs. Cover: the one she’s closest to may step in front of a hit meant for her, and she may step in front of a hit meant for a badly hurt friend while she’s above half HP. Whoever covers takes half. Hold On: when someone would be knocked out and nothing else saves them, their thread holds them up at 1 HP (if it’s Solar falling, her strongest thread holds her). That frays the thread for the rest of the night: it can’t hold again, and its follow-ups and covers come half as often. Someone she has no link with yet has no thread.' });
  if (D.nav) Object.assign(D.nav, {
    eqxThreads: ['There’s a red line on my readings from Solar to each of you. The closer you are to her, the thicker it gets. Don’t let go of it.', 'neutral'],
    eqxHold: [['{holder} didn’t let go. {name}’s still up… but that thread looks thinner now. It won’t hold like that twice tonight.', '{name} should be down. The thread caught them. It’s frayed now, so please don’t make it do that again.'], 'surprised']
  });

  /* ── Drawn: threads over the party row ── */
  const CSS = `
.eqx-bthreads { position: absolute; left: 0; top: 0; overflow: visible; pointer-events: none; z-index: 0; }
.eqx-bthreads .th { fill: none; stroke: var(--eq-red, #d7102c); stroke-linecap: round; opacity: .85; }
.eqx-bthreads .th.strong { filter: drop-shadow(0 0 3px rgba(255, 90, 95, .7)); }
.eqx-bthreads .th.frayed { stroke: var(--eq-crim, #8f0b1f); stroke-dasharray: 7 4 2 5; opacity: .75; }
.eqx-bthreads .th.slack { opacity: .35; }
.eqx-bthreads .fib { stroke: var(--eq-crim, #8f0b1f); stroke-width: 1; stroke-linecap: round; opacity: .8; }
.eqx-bthreads .knot { fill: var(--eq-red, #d7102c); stroke: var(--eq-bone, #f6efe9); stroke-width: 1; }
.eqx-bthreads text { fill: var(--eq-bone, #f6efe9); font: italic 800 10px/1 var(--cond, sans-serif); letter-spacing: .08em; text-anchor: middle; paint-order: stroke; stroke: #0a0304; stroke-width: 3px; }
.eqx-bthreads text.fr { fill: var(--eq-red2, #ff5a5f); }
.eqx-bthreads .th.pulse { animation: eqx-bth-pulse .7s ease-out 2; }
@keyframes eqx-bth-pulse { 50% { stroke: var(--eq-bone, #f6efe9); stroke-width: 6px; } }
.bt-calm .eqx-bthreads .th.strong { filter: none; }
.bt-calm .eqx-bthreads .th.pulse { animation: eqx-bth-swell 1.2s ease-in-out 1; }
@keyframes eqx-bth-swell { 50% { stroke-width: 5px; } }
.bt-perf .eqx-bthreads .th.pulse { animation: none; }
@media (prefers-reduced-motion: reduce) { .eqx-bthreads .th.pulse { animation: none; } }
@media (max-width: 560px) { .eqx-bthreads text { display: none; } }`;
  const esc = s => String(s).replace(/[<&"]/g, c => ({ '<': '&lt;', '&': '&amp;', '"': '&quot;' }[c]));
  let q = false, again = null;
  function queue() { if (!q) { q = true; setTimeout(() => paint(false), 60); } }
  function paint(settle) {
    q = false;
    const FB = W.FemcBattle, B = FB && FB.B, row = document.querySelector('#bt-app .bt-party');
    let svg = row && row.querySelector(':scope > .eqx-bthreads');
    if (!row || !cur || !B || B.S !== cur.S) { if (svg) svg.remove(); return; }
    const L = B.leader(), lc = L && row.querySelector(`.bt-card[data-id="${L.id}"]`);
    if (!lc) { if (svg) svg.remove(); return; }
    if (!svg) { row.insertAdjacentHTML('afterbegin', '<svg class="eqx-bthreads" aria-hidden="true" focusable="false"></svg>'); svg = row.firstElementChild; }
    // Phones (battle.css's phone layout puts the name tag at the very top of each card): the threads tie on just above the
    // cards instead, so they never cross a name.
    const phone = W.matchMedia && W.matchMedia('(max-width: 760px), (max-width: 1100px) and (max-aspect-ratio: 4/5)').matches;
    const pr = row.getBoundingClientRect(), at = c => { const r = c.getBoundingClientRect(); return [r.left - pr.left + r.width / 2, r.top - pr.top + (phone ? -5 : 2)]; };
    const [x1, y1] = at(lc), now = Date.now(), fr = night();
    let h = '', live = false;
    Object.values(cur.T).forEach(t => {
      const c = row.querySelector(`.bt-card[data-id="${t.uid}"]`); if (!c) return;
      const u = B.U(t.uid), [x2, y2] = at(c), frd = fr.has(t.mid), slack = (u && u.dead) || L.dead;
      const lift = Math.min(30, 12 + Math.abs(x2 - x1) * 0.05) * (slack ? 0.3 : 1), mx = (x1 + x2) / 2, my = Math.min(y1, y2) - lift;
      const p = cur.pulse && cur.pulse.mid === t.mid && now - cur.pulse.at < 1500;
      if (p) live = true;
      const cls = ['th', frd ? 'frayed' : (t.r >= 8 ? 'strong' : ''), slack ? 'slack' : '', p ? 'pulse' : ''].filter(Boolean).join(' ');
      h += `<path class="${cls}" d="M${x1.toFixed(1)},${y1.toFixed(1)} Q${mx.toFixed(1)},${my.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}" style="stroke-width:${(1 + t.r * 0.22).toFixed(1)}px"/>`;
      if (frd) [0.35, 0.6].forEach((f, i) => { // loose fibres where it frayed
        const fx = (1 - f) * (1 - f) * x1 + 2 * (1 - f) * f * mx + f * f * x2, fy = (1 - f) * (1 - f) * y1 + 2 * (1 - f) * f * my + f * f * y2, s = i ? 5 : -5;
        h += `<line class="fib" x1="${fx.toFixed(1)}" y1="${fy.toFixed(1)}" x2="${(fx + s).toFixed(1)}" y2="${(fy - 6).toFixed(1)}"/>`;
      });
      h += `<text${frd ? ' class="fr"' : ''} x="${mx.toFixed(1)}" y="${((my + Math.min(y1, y2)) / 2 - 2).toFixed(1)}">${frd ? 'FRAYED' : 'R' + esc(t.r)}</text>`;
    });
    h += `<circle class="knot" cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="3.5"/>`;
    svg.setAttribute('width', Math.round(pr.width)); svg.setAttribute('height', Math.round(pr.height));
    svg.setAttribute('viewBox', `0 0 ${Math.round(pr.width)} ${Math.round(pr.height)}`);
    svg.innerHTML = h;
    // Repaint once the card pop settles (battle.css: .25s), and again when a pulse has run out.
    clearTimeout(again); again = null;
    if (live) again = setTimeout(() => paint(true), 1550);
    else if (!settle) again = setTimeout(() => paint(true), 320);
  }
  function boot() {
    const app = document.getElementById('bt-app'); if (!app) return;
    if (!document.getElementById('eqx-bthreads-css')) { const st = document.createElement('style'); st.id = 'eqx-bthreads-css'; st.textContent = CSS; document.head.appendChild(st); }
    new MutationObserver(recs => {
      if (recs.every(r => r.target.closest && r.target.closest('.eqx-bthreads'))) return;
      queue();
    }).observe(app, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
    addEventListener('resize', queue);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
