/* Persona 3: Equinox · The one that got away (Nov 29 2026; Kat's yes to demo 68 `mockups/equinox-ideas/battle-grudge.html`).
   Loaded only inside Equinox's fights (femc-battle.html's Equinox document.write line, after saferoom.js) and a no-op unless
   FEMC_GAME_CONFIG.id is 'equinox', so Solstice and practice never see it. No engine or battle.js edit: it wraps
   FemcBattleEngine.create (caught the moment engine.js sets it) and, in place, the battle object that create returns, and it
   wraps tartarus.js `rooms.rest` once more after saferoom.js (the safe room's exit). Its CSS is injected from here.

   - First meeting: in a plain Well fight (setup.ctx.tartarus: a room or walk fight, never a full moon, guardian, rare Shadow or
     story fight), a Worn (kind wn_*) that is the last one standing at 30% HP or less after a party hit gets ONE roll at FLEE_P
     (25%). If it runs (the engine's own flee event) it is "out there", with a grudge against whoever hit it last: that member, or
     Solar when it was Koromaru. Rarity (Kat's ruling 2: about one per block): at most one grudge started per block of the Well
     (memory.blocks), never while one is out, so a full year sees a handful.
   - Meetings 2-4: on a later night, at least GAP (6) floors deeper than the last meeting, each plain Well fight has a MEET_P (30%)
     chance to be it. Its group is replaced by the grudge (meeting 3 A: the grudge and two Marked copies of its kind). Each time:
     a new name (from the scar: element, or the weapon for a plain Attack), bigger on the field (`h` × GROW), harder (level +3 / +5
     / +8 over the fight it replaced, HP × 1.8 / 2.4 / 5; meeting 4 acts twice a turn), its scar drawn over the existing Shadow art (CSS; a scarred picture
     `<img>-scar-<scar>` in FEMC_SHADOW_ART is used instead once it exists, and `<img>-grown` for meeting 4, with no overlay;
     EQUINOX-ART-TODO 54; without one, Kat's scar decal (54J) replaces the drawn scar: see "scar decals" below), a notice ("It remembers Haechan.") with a party line.
     Insta-kill immune (unit.boss), never skipped as an easy fight. Meetings 2 and 3 it runs at 35% HP (nothing can kill it first:
     endure, quietly); meeting 4 it doesn't run: beat it and it gets its own page in Fuuka's notes (H: "Got away: <name>"), with
     where it was first met, who scarred it, every name and every meeting. Escaping from it: meetings 2-3 it moves on all the same;
     meeting 4 it's gone for good. Losing (retry): the same meeting again on that floor.
   - Third meeting (Kat's ruling 1): random per grudge among A (brings friends), B (hits back: its first move is an enemy skill of
     the element that scarred it, named after the move that did it, aimed at the one it remembers), C (it waits outside the safe
     room: when the party gets up from saferoom.js's safe room on a qualifying floor, a panel and the fight. If no safe room comes
     within 3 × GAP floors, it turns up in an ordinary fight).
   - Targeting (ruling 3): it focuses the one it remembers (80% of its turns, as if they were drawing attacks; a real Provoke still
     wins). Not in the party tonight but on the roster: "It looks past everyone for Haechan" and it goes for Solar. Not on the
     roster at all (a dead.<id> member, or one not here yet): it goes for Solar and nobody is named.
   - Memory: the battle save's `eqxGrudge` { v, n, blocks, cur, pages, gone } (saved with it, like well-dark.js's eqxDark).
   - Debug: window.__eqxGrudge = { state(), start({ kind, who, el, skill, third }), meet(n), third('A'|'B'|'C'), flee(), door(),
     reset(), off(true|false) }. start: a grudge as if it just got away; meet(n): the next plain fight is meeting n (gaps and odds
     skipped); third: force the variant; flee(): the next eligible Worn runs for sure; door(): the C meeting now (panel + fight). */
(function () {
  'use strict';
  const W = window;
  let cfg = W.FEMC_GAME_CONFIG;
  try { if (!cfg && W.parent !== W) cfg = W.parent.FEMC_GAME_CONFIG; } catch (e) {}
  const D = W.FEMC_BATTLE_DATA;
  if (!D || !cfg || cfg.id !== 'equinox' || W.FemcGrudge) return;
  const E = D.enemies, P = D.progression;

  /* ── Odds and growth ── */
  const FLEE_P = 0.25, FLEE_AT = 0.3, RUN_AT = 0.35, GAP = 6, MEET_P = 0.3, FOCUS_P = 0.8;
  const LV = [0, 3, 5, 8], HPK = [1, 1.8, 2.4, 5], ATK = [1, 1.08, 1.14, 1.22], GROW = [1, 1.12, 1.24, 1.4];

  /* ── Scars: what hit it (element), how it looks, what it's called ── */
  // cls: the overlay; tr: meeting 2 ("Worn Glove, Burnt"); adj: meeting 3 ("The Burnt Glove"); end: meeting 4 ("The Glove That …");
  // run: how it crawls off; mv: the enemy skill it hits back with (B, and meeting 4).
  const SCAR = {
    fire: { cls: 'burn', tr: 'Burnt', adj: 'Burnt', end: 'Kept the Fire', run: 'still smoking', mv: ['e_agilao', 'e_agi'] },
    ice: { cls: 'frost', tr: 'Frostbitten', adj: 'Frozen', end: 'Stayed Cold', run: 'leaving frost on the floor', mv: ['e_bufula', 'e_bufu'] },
    elec: { cls: 'bolt', tr: 'Struck', adj: 'Struck', end: 'Still Hums', run: 'twitching', mv: ['e_zionga', 'e_zio'] },
    wind: { cls: 'cut', tr: 'Torn', adj: 'Torn', end: 'Heard the Wind', run: 'in tatters', mv: ['e_garula', 'e_garu'] },
    slash: { cls: 'cut', tr: 'Cut', adj: 'Split', end: 'Was Cut Once', run: 'with the cut still open', mv: ['e_power_slash', 'e_fangs'] },
    strike: { cls: 'crack', tr: 'Cracked', adj: 'Cracked', end: 'Was Broken Once', run: 'cracked down the middle', mv: ['e_herculean', 'e_heat_wave'] },
    pierce: { cls: 'holes', tr: 'Holed', adj: 'Pierced', end: 'Was Run Through', run: 'with holes you can see the dark through', mv: ['e_holy_arrow', 'e_arrow'] },
    light: { cls: 'bleach', tr: 'Bleached', adj: 'Bleached', end: 'Saw the Light', run: 'bleached white down one side', mv: ['e_lance', 'e_megido'] },
    dark: { cls: 'stain', tr: 'Stained', adj: 'Stained', end: 'Drank the Dark', run: 'leaking something black', mv: ['e_megido'] },
    almighty: { cls: 'crack', tr: 'Scarred', adj: 'Scarred', end: 'Remembers', run: 'barely holding its shape', mv: ['e_megido'] }
  };
  // A plain Attack names the weapon instead (meetings 2 and 3).
  const WEAP = { naginata: 'Speared', spear: 'Speared', bow: 'Arrow-Shot', rapier: 'Run-Through', gun: 'Shot', knife: 'Knife-Marked', greatsword: 'Cleft',
    gloves: 'Knuckle-Cracked', axe: 'Hewn', chain: 'Chain-Bitten', shuttle: 'Feathered' };
  const scarOf = el => SCAR[el] || SCAR.almighty;

  /* ── Lines (spoiler-free; no lore; nobody named who isn't on the roster) ── */
  // The one it remembers, seeing it again: [meeting 2, 3, 4].
  const RECOG = {
    solar: ['That’s mine. I know that mark.', 'It keeps looking at me like I still owe it something.', 'Fine. Last time. I’m not doing this forever.'],
    haechan: ['Oh, it’s that guy. It got a haircut.', 'It’s staring at me. Is it staring at me? It’s staring at me.', 'Okay, you made your point. Come here.'],
    jungwon: ['That’s the one I hit. It kept the mark.', 'It’s waiting for me to move first. Rude.', 'Stay behind me. This one’s personal, apparently.'],
    jihoon: ['Huh. It remembers me. Flattering, honestly.', 'It learned something. I don’t love that.', 'One more round, then it’s done.'],
    minji: ['Wait, that’s my one. Why is it bigger?', 'It’s looking at me. Make it stop looking at me.', 'Okay. I’m not scared of you. Much.'],
    yukari: ['That one again. It still has my mark on it.', 'It’s following me. Great.', 'Let’s finish it before it gets any bigger.'],
    junpei: ['Dude. It came back for me? I’m kinda touched.', 'Okay, it’s holding a grudge. Real mature.', 'Rematch of the century. Final round.'],
    akihiko: ['It came back. Good. I wasn’t done.', 'It’s been training. So have I.', 'This time it stays down.'],
    mitsuru: ['It still carries my mark. It should have stayed gone.', 'It has been waiting for me in particular. How tiresome.', 'We end this here.'],
    aigis: ['Target recognised. It still bears the mark I left.', 'It is prioritising me. I will allow it.', 'Final engagement. It will not leave again.'],
    ken: ['That’s the one from before. It’s… bigger.', 'It’s coming straight at me. Okay. Okay.', 'I’m not letting it run this time.'],
    shinjiro: ['Tch. Should’ve finished it.', 'It’s been thinking about me. Join the club.', 'Last time. Stay put.'],
    hanni: ['Wait, I know you. Your face was smaller.', 'It keeps watching me. That’s not cute.', 'No more running. For either of us.'],
    yunjin: ['That’s my mark on it. I’d know it anywhere.', 'It came back for me. Bold.', 'Finish it. I’m tired of that face.'],
    hyein: ['Is that… mine? Did I do that?', 'It’s only looking at me. Why only me?', 'I can do this. I did it before.']
  };
  // Anyone else in the party ({who}: the one it remembers).
  const OTHER = [
    ['That’s the one from before. It kept what {who} did to it.', 'It came back wearing {who}’s mark like a name tag.', 'Is it bigger, or is that just me?'],
    ['It went straight for {who}. That’s not a coincidence.', 'It’s been learning. I don’t like that it’s been learning.', '{who}, it’s looking at you again.'],
    ['It’s not looking for a way out this time.', 'Whatever it wants from {who}, it came a long way down for it.', 'Last time. Make it count.']
  ];
  const THIRD = { A: 'It brought friends. They’ve painted its scar on themselves.', B: 'It learned {move}. It wants to give it back to {who}.', C: 'It was waiting outside the door.' };
  const KICK = ['', 'Second meeting · it remembers', 'Third meeting · it remembers', 'Fourth meeting · it won’t run'];

  /* ── Small helpers ── */
  const R = Math.random;
  const pick = a => a[Math.floor(R() * a.length)];
  const esc = s => String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', '\'': '&#39;' }[ch]));
  const FB = () => W.FemcBattle || null;
  const member = id => (D.party || []).find(m => m.id === id) || null;
  const nameOf = id => (member(id) || {}).name || (id === 'solar' ? 'Solar' : id);
  const skillName = id => (id && D.skills[id] && D.skills[id].name) || null;
  const fill = (s, v) => String(s).replace(/\{(\w+)\}/g, (m, k) => (v[k] != null ? v[k] : m));
  function game() { try { return W.parent !== W ? W.parent.FemcGame : W.FemcGame; } catch (e) { return null; } }
  function flags() { try { const G = game(); return (G && G.S && G.S.flags) || {}; } catch (e) { return {}; } }
  // On the roster at all (tonight's available list, the game's dead.<id> flags). Practice: everyone.
  function onRoster(mid) {
    if (mid === 'solar') return true;
    if (flags()['dead.' + mid]) return false;
    const ho = FB() && FB().handoff, a = ho && ho.request && ho.request.available;
    return !Array.isArray(a) || a.includes(mid);
  }
  function night() {
    try { const ho = FB() && FB().handoff, d = ho && ho.date; if (d && (d.day != null || d.iso || d.md)) return { key: String(d.iso || d.day || d.md), md: d.md || '' }; } catch (e) {}
    const s = FB() && FB().save; return { key: 'run' + ((s && s.runs) || 0), md: '' };
  }
  function floorNow() { const f = FB(), run = f && f.run; return run && D.floors[run.fi] || null; }

  /* ── Memory: the battle save's eqxGrudge ── */
  let loose = null;
  function mem() {
    const s = FB() && FB().save;
    const m = s ? (s.eqxGrudge || (s.eqxGrudge = {})) : (loose || (loose = {}));
    if (!m.v) Object.assign(m, { v: 1, n: 0, blocks: {}, cur: null, pages: [], gone: [] });
    return m;
  }
  const persist = () => { try { const f = FB(), fl = floorNow() || D.floors[0]; f && f.tt && f.tt(fl).persist(); } catch (e) {} };

  /* ── A grudge's kinds (one per grudge, rebuilt for each meeting) ── */
  const noun = g => (E[g.base] ? E[g.base].name : 'Worn').replace(/^Worn\s+/, '');
  function nameAt(g, m) {
    const s = scarOf(g.el), nn = noun(g), b = E[g.base] ? E[g.base].name : 'Worn ' + nn;
    const w = g.skill === 'attack' && WEAP[g.wtype];
    if (m <= 1) return b;
    if (m === 2) return `${b}, ${w || s.tr}`;
    if (m === 3) return `The ${w || s.adj} ${nn}`;
    return `The ${nn} That ${s.end}`;
  }
  // The move that scarred it, in words: "Zionga", or "Jungwon’s rapier" for a plain Attack.
  const moveTxt = g => (g.skill === 'attack' || !skillName(g.skill) ? `${g.by === 'koromaru' ? 'Koromaru' : nameOf(g.by)}’s ${g.wtype || 'hit'}` : skillName(g.skill));
  const kindId = g => 'eqx_grudge_' + g.id, copyId = g => 'eqx_grudge_' + g.id + '_c';
  const moveOf = g => (scarOf(g.el).mv || []).find(id => D.skills[id] && D.skills[id].type === 'dmg') || null;
  function define(g, m) {
    const b = E[g.base]; if (!b) return null;
    const s = scarOf(g.el), k = m - 1, art = W.FEMC_SHADOW_ART || {};
    const scarred = !b.img ? null : m === 4 && art[`${b.img}-grown`] ? `${b.img}-grown` : art[`${b.img}-scar-${s.cls}`] ? `${b.img}-scar-${s.cls}` : null;
    const d = Object.assign({}, b, {
      name: nameAt(g, m), story: false, boss: false, cls: 'eqx-grudge', aff: Object.assign({}, b.aff), skills: b.skills.slice(),
      hp: Math.round(b.hp * HPK[k]), st: +(b.st * ATK[k]).toFixed(1), ma: +(b.ma * ATK[k]).toFixed(1), en: +(b.en * (1 + 0.05 * k)).toFixed(1),
      h: Math.round((b.h || 220) * GROW[k]),
      note: `It got away from ${nameOf(g.by)} on ${g.first.label}, and it has come back for ${g.who === 'solar' ? 'Solar' : nameOf(g.who)}.`
    });
    if (scarred) Object.assign(d, { img: scarred, idle: b.idle || 'breathe' });
    if (m >= 3 && g.el !== 'almighty' && !['null', 'repel', 'drain'].includes(d.aff[g.el])) d.aff[g.el] = 'resist';
    const mv = moveOf(g); if (mv && m >= 3 && !d.skills.includes(mv)) d.skills.push(mv);
    if (m === 4) { d.exp = Math.round(P.expFor(b.lvl) * 3); d.yen = Math.round(P.yenFor(b.lvl) * 3); d.ailImmune = ['charm', 'fear']; d.acts = 2; }
    E[kindId(g)] = d;
    E[copyId(g)] = Object.assign({}, b, { name: `Marked ${noun(g)}`, cls: 'eqx-grudge-copy', story: false, boss: false, note: 'A lesser Worn with the same scar painted on.' });
    return d;
  }
  function syncKinds() { const g = mem().cur; if (g && g.m < 4 && !E[kindId(g)]) define(g, g.m + 1); }

  /* ── The grudge's page (Fuuka's notes, H) ── */
  const TOPIC = { id: 'eqx-grudge', name: 'The ones that got away', text: 'Now and then a Worn that’s nearly beaten runs. It comes back on deeper floors, scarred by what hit it, a little bigger each time, with a new name and a grudge against whoever did it: it goes for them first. Four meetings in all. It runs again the second and third time; the fourth time it won’t run. Beat it then and it gets its own page here. Let it go then and it isn’t seen again.' };
  function pageText(p) {
    const how = { fled: 'got away', escaped: 'the party left it', beaten: 'beaten', gone: 'let go' };
    const v = { A: ' (brought friends)', B: ' (hit back)', C: ' (waited at the door)' };
    const meets = p.log.map(l => `${l.label}${l.md ? ' ' + l.md : ''}${l.m === 3 ? v[p.third] || '' : ''}: ${how[l.how] || l.how}`).join(' · ');
    const by = p.by === 'koromaru' ? 'Koromaru' : nameOf(p.by);
    return `First met on ${p.first.label}, ${p.first.block}${p.first.md ? ', ' + p.first.md : ''}. It got away after ${p.skill === 'attack' || !skillName(p.skill) ? moveTxt(p) : by + '’s ' + skillName(p.skill)}, and came back for ${p.who === 'solar' ? 'Solar' : nameOf(p.who)}. Its names: ${p.names.join(' → ')}. Every meeting: ${meets}.`;
  }
  function syncPages() {
    if (!Array.isArray(D.glossary)) return;
    for (let i = D.glossary.length - 1; i >= 0; i--) if (/^eqx-grudge/.test(D.glossary[i].id)) D.glossary.splice(i, 1);
    const m = mem(); if (!m.n) return;
    D.glossary.push(TOPIC);
    (m.pages || []).forEach(p => D.glossary.push({ id: 'eqx-grudge-' + p.id, name: 'Got away: ' + p.names[p.names.length - 1], text: pageText(p) }));
  }

  /* ── CSS (scars drawn over the existing art, the notice, the page card) ── */
  const CSS = `
.bt-enemy.eqx-grudge .sh, .bt-enemy.eqx-grudge-copy .sh { position: relative; }
.bt-enemy.eqx-grudge.gm2 .sh img { filter: drop-shadow(0 0 6px rgba(200, 16, 46, .55)); }
.bt-enemy.eqx-grudge.gm3 .sh img { filter: drop-shadow(0 0 9px rgba(200, 16, 46, .7)); }
.bt-enemy.eqx-grudge.gm4 .sh img { filter: drop-shadow(0 0 14px rgba(220, 20, 50, .9)) contrast(1.08); }
.eqg-scar { position: absolute; inset: 0; pointer-events: none; -webkit-mask: var(--m) center / 100% 100% no-repeat; mask: var(--m) center / 100% 100% no-repeat; }
.eqg-scar svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.eqg-scar.s-burn { background: radial-gradient(34% 26% at 40% 60%, rgba(8, 2, 1, .95), rgba(40, 10, 2, .75) 50%, transparent 78%), radial-gradient(22% 18% at 64% 38%, rgba(12, 3, 1, .85), transparent 75%), radial-gradient(12% 10% at 28% 44%, rgba(12, 3, 1, .8), transparent 75%); }
.eqg-scar.s-burn::after { content: ''; position: absolute; inset: 0; background: radial-gradient(10% 8% at 42% 60%, rgba(255, 120, 30, .85), transparent 70%), radial-gradient(6% 5% at 62% 40%, rgba(255, 150, 50, .7), transparent 70%); mix-blend-mode: screen; animation: eqg-ember 2.4s ease-in-out infinite; }
.eqg-scar.s-frost { background: linear-gradient(200deg, rgba(240, 236, 228, .85), rgba(220, 216, 210, .45) 40%, transparent 65%), repeating-linear-gradient(60deg, rgba(255, 255, 255, .4) 0 2px, transparent 2px 10px), repeating-linear-gradient(-60deg, rgba(255, 255, 255, .3) 0 1px, transparent 1px 13px); }
.eqg-scar.s-bolt svg path { fill: none; stroke: rgba(255, 236, 160, .95); stroke-width: 2.4; filter: drop-shadow(0 0 2px rgba(255, 220, 80, .9)); }
.eqg-scar.s-cut svg path { fill: none; stroke: rgba(30, 0, 4, .92); stroke-width: 3.2; stroke-linecap: round; }
.eqg-scar.s-cut svg path + path { stroke: rgba(220, 20, 50, .8); stroke-width: 1.2; }
.eqg-scar.s-crack svg path { fill: none; stroke: rgba(10, 2, 4, .92); stroke-width: 2.2; stroke-linejoin: bevel; }
.eqg-scar.s-holes { background: radial-gradient(circle at 34% 44%, rgba(0, 0, 0, .95) 0 3%, rgba(60, 0, 8, .6) 3.6%, transparent 4.4%), radial-gradient(circle at 58% 56%, rgba(0, 0, 0, .95) 0 2.6%, rgba(60, 0, 8, .6) 3.2%, transparent 4%), radial-gradient(circle at 47% 30%, rgba(0, 0, 0, .95) 0 2.2%, rgba(60, 0, 8, .6) 2.8%, transparent 3.4%), radial-gradient(circle at 62% 72%, rgba(0, 0, 0, .9) 0 2.8%, rgba(60, 0, 8, .6) 3.4%, transparent 4.2%); }
.eqg-scar.s-bleach { background: linear-gradient(90deg, rgba(255, 252, 240, .9), rgba(255, 250, 235, .45) 40%, transparent 58%); }
.eqg-scar.s-stain { background: radial-gradient(28% 22% at 44% 52%, rgba(6, 0, 4, .95), rgba(30, 0, 8, .6) 50%, transparent 72%), radial-gradient(12% 30% at 52% 72%, rgba(10, 0, 4, .85), transparent 72%), radial-gradient(10% 8% at 36% 34%, rgba(6, 0, 4, .8), transparent 72%); }
.eqg-scar.art { background: var(--d) 50% 46% / 58% auto no-repeat; }
.eqg-scar.art svg, .eqg-scar.art::after { display: none; }
.bt-enemy.eqx-grudge-copy .eqg-scar { opacity: .7; filter: saturate(.6); }
@keyframes eqg-ember { 50% { opacity: .35; } }
.eqg-note { position: absolute; left: 50%; top: 14%; transform: translateX(-50%); z-index: 60; width: min(560px, calc(100% - 32px)); pointer-events: none;
  background: linear-gradient(180deg, rgba(18, 2, 6, .92), rgba(36, 4, 10, .9)); border: 1px solid rgba(200, 16, 46, .7); border-left: 4px solid #c8102e;
  box-shadow: 0 10px 40px rgba(0, 0, 0, .6); color: #f3e6e0; padding: 12px 16px; font: 500 14px/1.4 system-ui, sans-serif; animation: eqg-in .35s ease-out both; }
.eqg-note.out { animation: eqg-out .4s ease-in both; }
.eqg-note small { display: block; color: #ff6b7d; letter-spacing: .12em; text-transform: uppercase; font-size: 11px; font-weight: 700; }
.eqg-note b { display: block; font-size: 20px; letter-spacing: .02em; color: #fff; margin: 2px 0 4px; }
.eqg-note p { margin: 0; color: #e9cfc9; }
.eqg-note .who { display: flex; gap: 10px; align-items: center; margin-top: 8px; padding-top: 8px; border-top: 1px solid rgba(200, 16, 46, .35); }
.eqg-note .who img { width: 40px; height: 40px; object-fit: cover; object-position: 50% 18%; border-radius: 50%; border: 1px solid rgba(255, 255, 255, .25); flex: none; }
.eqg-note .who span { color: #fff; } .eqg-note .who em { display: block; font-style: normal; font-size: 11px; color: #ff9aa6; letter-spacing: .08em; text-transform: uppercase; }
.eqg-note.page { top: auto; bottom: 18%; border-left-color: #e8d9b0; }
@keyframes eqg-in { from { opacity: 0; transform: translate(-50%, -8px); } }
@keyframes eqg-out { to { opacity: 0; transform: translate(-50%, -8px); } }
@media (prefers-reduced-motion: reduce) { .eqg-note, .eqg-note.out, .eqg-scar.s-burn::after { animation: none; } }
.bt-perf .eqg-scar.s-burn::after { animation: none; }
@media (max-width: 600px) { .eqg-note { top: 9%; font-size: 13px; } .eqg-note b { font-size: 17px; } }`;
  function css() { if (document.getElementById('eqx-grudge-css')) return; const st = document.createElement('style'); st.id = 'eqx-grudge-css'; st.textContent = CSS; (document.head || document.documentElement).appendChild(st); }
  const SVG = {
    bolt: '<svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M58 18 L47 36 L57 40 L44 60 L53 64 L41 86"/><path d="M57 40 L67 48"/></svg>',
    cut: '<svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M30 30 L66 66 M38 26 L72 60 M26 40 L58 72"/><path d="M31 31 L65 65 M39 27 L71 59 M27 41 L57 71"/></svg>',
    crack: '<svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M50 14 L46 30 L54 40 L47 52 L55 64 L49 80 M54 40 L64 44 L70 54 M47 52 L36 56 L32 66"/></svg>'
  };

  /* ── Kat's scar decals (EQUINOX-ART-TODO 54J, art batch 225b, Dec 4 2026; tools/equinox-ideas.py grudge): one picture per scar
     class, laid over the Shadow's own picture (masked to it like the CSS scars) in place of the drawn scar once it has loaded.
     bleach and stain have no decal and stay drawn; a decal that fails to load leaves the drawn scar. A grudge drawn with its own
     scarred or grown sheet (54A-I, `<img>-scar-<scar>` / `<img>-grown`) gets no overlay at all: the scar is in the picture. ── */
  const DECAL_DIR = 'assets/femc/equinox/art/grudge/scar-', DECAL_V = '?v=1', DECALS = ['burn', 'frost', 'bolt', 'cut', 'crack', 'holes'], decal = {};
  function decalFor(cls) {
    if (!DECALS.includes(cls)) return null;
    if (!decal[cls]) { const im = new Image(); im.decoding = 'async'; im.src = DECAL_DIR + cls + '.webp' + DECAL_V; decal[cls] = im; }
    return decal[cls];
  }
  const ownArt = d => !!(d && d.img && /-(scar-[a-z]+|grown)$/.test(d.img) && (W.FEMC_SHADOW_ART || {})[d.img]);

  /* ── Marking the grudge on the field (battle.js draws the enemy; this adds the scar the moment it's there) ── */
  let live = null; // this fight: { B, plan, g, mt, u, copies, ... }
  const speed = () => { try { return (FB() && FB().speed()) || 1; } catch (e) { return 1; } };
  function dress(el) {
    if (!live || !live.g || el.dataset.eqg) return;
    const id = el.dataset.id, u = live.B && live.B.U(id); if (!u) return;
    const copy = u.kind === copyId(live.g); if (u.kind !== kindId(live.g) && !copy) return;
    el.dataset.eqg = '1';
    if (!copy) el.classList.add('gm' + live.mt);
    const sh = el.querySelector('.sh'), img = sh && sh.querySelector('img'); if (!sh) return;
    if (!copy && ownArt(E[u.kind])) return;   // its scarred / grown sheet already shows it
    const s = scarOf(live.g.el), i = document.createElement('i');
    i.className = 'eqg-scar s-' + s.cls; i.setAttribute('aria-hidden', 'true'); i.innerHTML = SVG[s.cls] || '';
    const dc = img && decalFor(s.cls);
    if (dc) {
      i.style.setProperty('--d', `url("${dc.src}")`);
      const on = () => i.classList.add('art');
      if (dc.complete && dc.naturalWidth) on(); else dc.addEventListener('load', on, { once: true });
    }
    const mask = () => { if (img) i.style.setProperty('--m', `url("${img.currentSrc || img.src}")`); };
    mask(); sh.appendChild(i);
    if (img) new MutationObserver(mask).observe(img, { attributes: true, attributeFilter: ['src'] }); // pose frames
  }
  const fieldMO = new MutationObserver(() => { if (live) document.querySelectorAll('.bt-enemy.eqx-grudge:not([data-eqg]), .bt-enemy.eqx-grudge-copy:not([data-eqg])').forEach(dress); });
  const watchField = () => { if (document.body) fieldMO.observe(document.body, { childList: true, subtree: true }); else document.addEventListener('DOMContentLoaded', watchField); };
  watchField();

  /* ── The notice ── */
  let noteT = 0;
  function notice({ kick, title, text, who, line, page = false, ms = 4200 }) {
    css();
    const host = document.querySelector('.bt-battle') || document.querySelector('#bt-app > *') || document.body;
    document.querySelectorAll('.eqg-note').forEach(n => n.remove());
    const m = who && member(who), face = m && m.faces ? (m.faces.serious || m.faces.idle || 'neutral') : 'serious';
    const n = document.createElement('div');
    n.className = 'eqg-note' + (page ? ' page' : ''); n.setAttribute('role', 'status');
    n.innerHTML = `${kick ? `<small>${esc(kick)}</small>` : ''}${title ? `<b>${esc(title)}</b>` : ''}${text ? `<p>${esc(text)}</p>` : ''}` +
      (line ? `<div class="who">${who ? `<img src="assets/femc/portraits/${esc(who)}/${esc(face)}.webp" alt="">` : ''}<span><em>${esc(who ? nameOf(who) : '')}</em>${esc(line)}</span></div>` : '');
    host.appendChild(n);
    clearTimeout(noteT);
    noteT = setTimeout(() => { n.classList.add('out'); setTimeout(() => n.remove(), 450); }, ms / speed());
  }

  /* ── Planning a fight (inside create, before the engine builds the units) ── */
  const force = { meet: 0, flee: false, third: null };
  let retry = null, door = null;
  const lvlOf = enemies => { let L = 0; enemies.forEach(k => { const a = String(k).split('@'); L = Math.max(L, a[1] ? +a[1] : (E[a[0]] ? E[a[0]].lvl : 0)); }); return L; };
  function plan(setup) {
    if (W.__eqxGrudgeOff || !setup || !setup.ctx || !setup.ctx.tartarus || !Array.isArray(setup.enemies)) return null;
    const fb = FB(), run = fb && fb.run, fl = run && D.floors[run.fi];
    if (!fl || typeof fl.bi !== 'number') return null;
    const m = mem(), g = m.cur;
    if (!g) return { kind: 'watch', fl };
    const mt = g.m + 1; if (mt > 4) return null;
    let go = false;
    if (door) go = true;
    else if (retry && retry.fi === run.fi && retry.mt === mt) go = true;
    else if (force.meet === mt) go = true;
    else if (mt === 3 && g.third === 'C' && fl.gameFloor < g.fl + GAP * 3) go = false; // it waits at the safe room's door
    else go = fl.gameFloor >= g.fl + GAP && night().key !== g.night && R() < MEET_P;
    if (!go) return null;
    const viaDoor = !!door;
    door = null; retry = null; if (force.meet === mt) force.meet = 0;
    if (!define(g, mt)) return null;
    const L = Math.max(E[g.base].lvl, lvlOf(setup.enemies)), gl = L + LV[mt - 1];
    setup.enemies = mt === 3 && g.third === 'A' ? [`${kindId(g)}@${gl}`, `${copyId(g)}@${L}`, `${copyId(g)}@${L}`] : [`${kindId(g)}@${gl}`];
    return { kind: 'meet', fl, g, mt, viaDoor };
  }

  /* ── Watching a fight (the battle object create returned, wrapped in place) ── */
  function attach(B, setup, pl) {
    if (!pl) { live = null; return; }
    const L = live = { B, plan: pl, g: pl.g || null, mt: pl.mt || 1, fl: pl.fl, hits: {}, rolled: new Set(), done: false, moved: false, focus: null, said: false };
    if (pl.kind === 'meet') {
      const g = pl.g, u = B.foes().find(f => f.kind === kindId(g));
      L.u = u;
      if (u) { u.boss = true; u.eqxGrudge = true; if (L.mt < 4) u.endure = true; }
      const mids = B.party().filter(p => !p.dead).map(p => p.mid);
      let asks = false;
      if (g.who !== 'solar' && !onRoster(g.who)) { g.who = 'solar'; }
      if (mids.includes(g.who)) L.focus = g.who; else { L.focus = 'solar'; asks = g.who !== 'solar'; }
      const whoN = g.who === 'solar' ? 'Solar' : nameOf(g.who);
      let text = `It remembers ${whoN}.`;
      if (asks) text = `It looks past everyone for ${whoN}. It settles for Solar.`;
      if (L.mt === 3) text += ' ' + fill(THIRD[g.third], { move: moveTxt(g), who: asks ? 'Solar' : whoN });
      if (L.mt === 4) text += ' It doesn’t look for the way out.';
      // A party line: the one it remembers, else someone else in the party (Koromaru doesn't talk).
      const talkers = mids.filter(id => id !== 'koromaru');
      const spk = mids.includes(g.who) && RECOG[g.who] ? g.who : talkers.filter(id => id !== g.who).length ? pick(talkers.filter(id => id !== g.who)) : null;
      const line = spk ? (spk === g.who ? RECOG[spk][L.mt - 2] : fill(pick(OTHER[L.mt - 2]), { who: asks ? whoN : spk === 'solar' && g.who === 'solar' ? 'me' : whoN })) : null;
      setTimeout(() => { if (live === L) notice({ kick: KICK[L.mt - 1], title: E[kindId(g)].name, text, who: spk, line, ms: 5200 }); }, 1700 / speed());
      // Fuuka's map / Well chatter is unchanged; marks for tests.
      try { FB().marks && (FB().marks['eqx-grudge-meet-' + L.mt] = (FB().marks['eqx-grudge-meet-' + L.mt] || 0) + 1); } catch (e) {}
    }
    ['act', 'enemyAct', 'forcedAct', 'allOut', 'declineAllOut', 'nextTurn', 'start', 'openBuff'].forEach(k => {
      const f = B[k]; if (typeof f !== 'function') return;
      B[k] = function () { let st = null; try { st = pre(L, k); } catch (e) {} const r = f.apply(this, arguments); try { post(L, k, r, st); } catch (e) {} return r; };
    });
    const o0 = B.outcome;
    B.outcome = function () { const o = o0.apply(this, arguments); if (o && !L.done) { L.done = true; try { settle(L, o); } catch (e) {} } return o; };
  }
  const evsOf = r => (Array.isArray(r) ? r : r && Array.isArray(r.events) ? r.events : null);
  function pre(L, k) {
    const u = L.u; if (!u) return null;
    if (L.mt < 4 && !u.dead) u.endured = false; // endure, every hit, until it runs
    if ((k !== 'enemyAct') || L.B.S.cur !== u || u.dead) return null;
    const st = {};
    // B (and the fourth meeting): its first move is the one that scarred it.
    const mv = moveOf(L.g);
    if (!L.moved && mv && ((L.mt === 3 && L.g.third === 'B') || L.mt === 4)) { L.moved = true; st.skills = u.skills; st.ai = u.ai; u.skills = [mv]; u.ai = 'random'; st.mv = true; }
    // Focus: the one it remembers draws its single-target attacks (unless someone is really drawing them).
    const t = L.B.party().find(p => p.mid === L.focus && !p.dead);
    if (t && !L.B.party().some(p => !p.dead && p.taunt > 0) && R() < FOCUS_P) { t.taunt = 1; st.t = t; }
    return st;
  }
  function post(L, k, r, st) {
    const evs = evsOf(r), B = L.B;
    if (st) {
      if (st.t) { if (st.t.taunt === 1) st.t.taunt = 0; if (evs) for (let i = evs.length - 1; i >= 0; i--) if (evs[i].t === 'drawn' && evs[i].tgt === st.t.id) evs.splice(i, 1); }
      if (st.mv) { L.u.skills = st.skills; L.u.ai = st.ai; if (evs) evs.unshift({ t: 'msg', text: `${L.u.name} hits back with ${moveTxt(L.g)}.`, src: L.u.id }); }
    }
    if (!evs) return;
    // Who hit what, last.
    evs.forEach(e => {
      if (e.t !== 'hit' || e.reflected || !(e.amount > 0)) return;
      const s = B.U(e.src), t = B.U(e.tgt); if (!s || !t || t.side !== 'enemy') return;
      const own = s.side === 'party' ? s : s.assistOf ? B.U(s.assistOf) : null; if (!own || !own.mid) return;
      L.hits[t.id] = { mid: own.mid, el: e.el, skill: e.skill || 'attack' };
    });
    if (L.u) {
      const u = L.u;
      if (L.mt < 4) {
        if (evs) for (let i = evs.length - 1; i >= 0; i--) if (evs[i].t === 'endure' && evs[i].tgt === u.id) evs.splice(i, 1);
        if (!u.fled && (u.dead || u.hp / u.maxHp <= RUN_AT)) runOff(L, u, evs, k, r);
      }
      return;
    }
    // A first meeting: one roll for the last Worn standing, low, after a party hit.
    const m = mem();
    if (L.plan.kind !== 'watch' || m.cur || m.blocks[L.fl.bi] || B.S.boss) return;
    const up = B.foes().filter(f => !f.dead);
    if (up.length !== 1) return;
    const u = up[0];
    if (!/^wn_/.test(u.kind) || u.hp / u.maxHp > FLEE_AT || !L.hits[u.id] || L.rolled.has(u.id)) return;
    L.rolled.add(u.id);
    if (!(force.flee || R() < FLEE_P)) return;
    force.flee = false;
    begin(L, u);
    runOff(L, u, evs, k, r);
  }
  function begin(L, u) {
    const m = mem(), h = L.hits[u.id], fl = L.fl, nt = night();
    const by = h.mid, who = by === 'koromaru' ? 'solar' : by;
    const base = u.kind.split('@')[0];
    const mm = member(by);
    const g = { id: ++m.n, base, el: h.el in SCAR ? h.el : 'almighty', skill: h.skill, skillName: skillName(h.skill === 'attack' ? null : h.skill) || (mm && mm.wtype ? `${mm.wtype}` : 'hit'),
      wtype: mm && mm.wtype, by, who, m: 1, fl: fl.gameFloor, night: nt.key, third: force.third || pick(['A', 'B', 'C']),
      first: { label: fl.label, block: fl.block, md: nt.md }, names: [E[base].name], log: [{ m: 1, label: fl.label, md: nt.md, how: 'fled' }] };
    if (h.skill === 'attack' && mm && mm.wtype) g.skillName = `${mm.wtype === 'gun' ? 'gun' : mm.wtype}`;
    force.third = null;
    m.cur = g; m.blocks[fl.bi] = 1;
    L.g = g; L.started = true;
  }
  function runOff(L, u, evs, k, r) {
    u.fled = true; u.dead = true; u.hp = 0; u.down = false; u.ail = null; u.guard = false;
    if (evs) evs.push({ t: 'flee', tgt: u.id });
    if (k === 'nextTurn' && r && r.actor === u.id) r.canAct = false;
    const g = L.g, s = scarOf(g.el), whoN = g.who === 'solar' ? 'Solar' : nameOf(g.who);
    L.ran = true;
    setTimeout(() => notice(L.mt === 1
      ? { kick: 'It got away', title: E[g.base].name, text: `It drags itself into a crack in the wall, ${s.run}. It’ll remember ${whoN}.` }
      : { kick: 'It got away again', title: u.name, text: `Deeper, next time. It’s still looking at ${whoN} on its way out.` }), 900 / speed());
  }
  function settle(L, o) {
    const m = mem(), g = L.g; if (!g) return;
    const fl = L.fl, nt = night();
    if (L.plan.kind === 'watch') { syncPages(); return; } // a grudge that just started: saved with the fight
    if (o === 'lose') { retry = { fi: FB() && FB().run ? FB().run.fi : -1, mt: L.mt }; return; }
    const name = E[kindId(g)].name;
    if (!g.names.includes(name)) g.names.push(name);
    if (o === 'win' && L.mt === 4 && L.u && !L.u.fled) {
      g.log.push({ m: 4, label: fl.label, md: nt.md, how: 'beaten' }); g.m = 4; g.done = true;
      (m.pages || (m.pages = [])).push(g); m.cur = null; syncPages();
      setTimeout(() => notice({ kick: 'Fuuka’s notes · a new page', title: name, text: 'This time nothing crawls away. Its page is in Fuuka’s notes (H).', page: true, ms: 6500 }), 1500 / speed());
      return;
    }
    if (o === 'escaped' && L.mt === 4) {
      g.log.push({ m: 4, label: fl.label, md: nt.md, how: 'gone' }); (m.gone || (m.gone = [])).push({ id: g.id, names: g.names, first: g.first }); m.cur = null;
      setTimeout(() => notice({ kick: 'Let it be', title: name, text: 'You leave it there. Nobody sees it again.' }), 600 / speed());
      return;
    }
    if (o === 'win' || o === 'escaped') {
      g.log.push({ m: L.mt, label: fl.label, md: nt.md, how: o === 'escaped' ? 'escaped' : 'fled' });
      g.m = L.mt; g.fl = fl.gameFloor; g.night = nt.key;
      define(g, g.m + 1);
    }
  }

  /* ── The engine: caught the moment engine.js sets it (this file loads before it) ── */
  function hook(EN) {
    if (!EN || EN.__eqxGrudge || typeof EN.create !== 'function') return;
    const c0 = EN.create;
    EN.create = function (setup) {
      let pl = null;
      try { syncKinds(); pl = plan(setup); } catch (e) { pl = null; }
      const B = c0.apply(this, arguments);
      try { attach(B, setup, pl); } catch (e) { live = null; }
      return B;
    };
    EN.__eqxGrudge = true;
  }
  if (W.FemcBattleEngine) hook(W.FemcBattleEngine);
  else {
    try {
      let v;
      Object.defineProperty(W, 'FemcBattleEngine', { configurable: true, enumerable: true, get() { return v; },
        set(x) { v = x; try { Object.defineProperty(W, 'FemcBattleEngine', { value: x, writable: true, configurable: true, enumerable: true }); } catch (e) {} hook(x); } });
    } catch (e) {}
    document.addEventListener('DOMContentLoaded', () => hook(W.FemcBattleEngine));
  }

  /* ── The safe room's exit (C): wraps tartarus.js rooms.rest after saferoom.js; the rest spot itself is untouched ── */
  async function atDoor(c, floor) {
    const g = mem().cur; if (!g) return null;
    const whoN = g.who === 'solar' || !onRoster(g.who) ? 'Solar' : nameOf(g.who);
    define(g, 3);
    await c.roomPanel({ bg: floor.bg, cls: 'event tt-guardian', kicker: `${floor.label} · ${floor.block}`, title: 'IT WAITED', name: 'eqx-grudge-door',
      body: `<p>Outside the safe room the corridor is the same as before, except for the thing standing in the middle of it, close enough to the door that it must have been listening the whole time.</p><p class="tt-note">${esc(E[kindId(g)].name)}. Bigger than you remember. It remembers ${esc(whoN)}.</p>`,
      buttons: [{ v: 'fight', label: 'Fight', pink: true, small: 'It isn’t going anywhere' }] });
    door = true;
    const r = await c.fight({ group: (floor.pool && floor.pool[0] ? floor.pool[0] : [g.base]).slice(), strong: true, music: 'danger' });
    door = null;
    return r === 'over' || r === 'savepoint' ? r : null;
  }
  function hookRest() {
    const TT = W.FemcTartarus;
    if (!TT || !TT.rooms || !TT.rooms.rest || TT.rooms.rest.__eqxGrudge) return;
    const rest1 = TT.rooms.rest;
    const wrapped = async function (c, floor, n) {
      const bi = floor && typeof floor.bi === 'number' ? floor.bi : -1;
      const before = !!(c.run && c.run.eqSafe && c.run.eqSafe[bi]);
      const out = await rest1.apply(this, arguments);
      try {
        const sat = !before && !!(c.run && c.run.eqSafe && c.run.eqSafe[bi]); // the safe room, not the quiet corner
        const g = mem().cur;
        if (out == null && sat && g && !W.__eqxGrudgeOff && g.m === 2 && g.third === 'C' &&
          (force.meet === 3 || (floor.gameFloor >= g.fl + GAP && night().key !== g.night))) { if (force.meet === 3) force.meet = 0; return await atDoor(c, floor); }
      } catch (e) {}
      return out;
    };
    wrapped.__eqxGrudge = true;
    TT.rooms.rest = wrapped;
  }
  hookRest();
  document.addEventListener('DOMContentLoaded', () => { hookRest(); try { syncKinds(); syncPages(); } catch (e) {} });

  /* ── Tests ── */
  W.FemcGrudge = { SCAR, RECOG, OTHER, nameAt, mem, define, plan: () => live && { kind: live.plan.kind, mt: live.mt, focus: live.focus } };
  W.__eqxGrudge = {
    state: () => JSON.parse(JSON.stringify(mem())),
    start(o = {}) {
      const m = mem(), fl = floorNow() || D.floors[0], by = o.who || 'haechan', el = o.el || 'elec', mm = member(by);
      const g = { id: ++m.n, base: o.kind || 'wn_glove', el, skill: o.skill || (el === 'elec' ? 'zionga' : 'attack'), wtype: mm && mm.wtype, by, who: by === 'koromaru' ? 'solar' : by,
        m: 1, fl: (fl.gameFloor || 1) - GAP, night: 'debug', third: o.third || pick(['A', 'B', 'C']), first: { label: fl.label, block: fl.block, md: night().md },
        names: [E[o.kind || 'wn_glove'].name], log: [{ m: 1, label: fl.label, md: night().md, how: 'fled' }] };
      g.skillName = skillName(g.skill) || (mm && mm.wtype) || 'hit';
      m.cur = g; define(g, 2); syncPages(); persist(); return g;
    },
    meet(n) { const g = mem().cur; if (!g || n < 2 || n > 4) return false; g.m = n - 1; force.meet = n; define(g, n); return true; },
    third(v) { const g = mem().cur; if (g && 'ABC'.includes(v)) g.third = v; else force.third = v; return v; },
    flee() { force.flee = true; return true; },
    door() { const f = FB(), fl = floorNow(); const g = mem().cur; if (!f || !fl || !g) return false; g.m = 2; g.third = 'C'; return atDoor(f.tt(fl), fl); },
    reset() { const s = FB() && FB().save; if (s) delete s.eqxGrudge; loose = null; retry = door = null; force.meet = 0; force.flee = false; force.third = null; syncPages(); persist(); return true; },
    off(b = true) { W.__eqxGrudgeOff = !!b; return W.__eqxGrudgeOff; }
  };
})();
