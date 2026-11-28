/* Persona 3: Equinox · the Well's own puzzles (Nov 27 2026; EQUINOX-BATTLE-AUDIT.md "Cheapest high-impact changes" 5).
   Loaded only by femc-battle.html's Equinox line, after well.js. Does nothing unless FEMC_GAME_CONFIG.id is 'equinox' (this
   page's or the parent's), so Solstice and practice keep Tartarus's lanterns, sliding route and switches exactly.
   Sets D.dungeon.puzzles; tartarus.js reads it (default-off hooks, marked "Nov 27 2026 (Equinox)"): dress() picks a puzzle
   room's kind from these keys instead of Tartarus's three, the room panel / Fuuka's side panel read their title and name, and
   playPuzzle() hands the room to Z.play. Rewards are tartarus.js's own (loot('puzzle'): yen, an item, Lantern Glass, a card
   sometimes) and the same marks (puzzle-open / -ready / -miss / -solved / -failed / -quit).
     knock     THE KNOCKING: knocks come through a door (high, middle, low); knock them back the same. Two wrong and it stops
               answering. 3-5 knocks by block.
     rollcall  THE ROLL CALL: a voice reads a register, tonight's party (Solar and whoever came down) and a name or two rubbed
               out. Then it calls again and you answer in the same order, for whoever was called, and keep quiet for the
               rubbed-out ones (answer for one and something else answers with you). Two wrong and it closes the book.
     chalk     THE CHALK RHYME: five doors, a rhyme chalked on the floor (light under a door, what's behind it, a wet or dry
               handle, who it stands beside). Open the one it means. Two wrong doors and they all lock. The generator keeps
               adding true lines until exactly one door fits.
     shoes     THE SHOE RACK (Nov 28 2026, sweep 2): a rack by a door, every cubby curtained, the shoes mixed up; open two at a time
               and put the pairs back together before whoever lives here comes home (a memory game: 3 pairs on the first
               blocks, 4 from the Second Hill, 5 from the Tree; pairs + 2 wrong pairs allowed). Its CSS is injected here.
   Each: gen(seed, bi, names) → { kind, solution, … }, solve(p) (tests), play(c, floor, n, h) → Promise<bool>. Drawn in CSS / text
   only (equinox/battle-ui.css "The Well's puzzles"), keys / pad through battle.js's 'buttons' ctl (←→ / ↑↓ choose, Enter picks,
   Esc gives up; 1-3 knock), touch / click on every piece. Reduced motion: no shudder, no ripple; Reduce flashes (.bt-calm): no
   glow bursts (CSS). Test hook: FemcTartarus.state ({ kind, solution, phase, done, ok }). */
(function () {
  const W = window;
  let cfg = W.FEMC_GAME_CONFIG;
  try { if (!cfg && W.parent !== W) cfg = W.parent.FEMC_GAME_CONFIG; } catch (e) {}
  const D = W.FEMC_BATTLE_DATA, TT = W.FemcTartarus;
  if (!D || !TT || !cfg || cfg.id !== 'equinox' || !D.dungeon) return;
  const rng = TT.rng, esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);
  const shuffle = (R, a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ── THE KNOCKING ── */
  const SPOTS = ['high', 'middle', 'low'];
  const knock = { title: 'THE KNOCKING', name: 'knocking pattern', small: 'Listen, then knock back',
    intro: 'A door with no handle on this side. As you come near, somebody on the other side knocks: high, then low, then in the middle, patient, as if it knows somebody is listening.',
    how: 'Listen to where the knocks land, then knock them back the same. Get it wrong twice and it stops answering.',
    gen(seed, bi = 0) { const R = rng(seed), len = 3 + Math.min(2, Math.floor(bi / 2)), seq = []; while (seq.length < len) seq.push(Math.floor(R() * 3)); if (seq.every(v => v === seq[0])) seq[1] = (seq[0] + 1) % 3; return { kind: 'knock', seq, solution: seq.slice(), tries: 2 }; },
    solve: p => p.seq.slice() };

  /* ── THE ROLL CALL ── */
  const rollcall = { title: 'THE ROLL CALL', name: 'roll call', small: 'Listen, then answer',
    intro: 'A teacher’s desk in the dark, and a register open on it. A voice nobody can place starts reading names. Yours are in it. So are some that have been rubbed out.',
    how: 'Remember the order. When it calls again, answer for whoever it calls, and keep quiet for the rubbed-out names. Answer wrong twice and it closes the book.',
    // names: tonight's party ([Solar, …]); calls: indexes into names, or -1 for a rubbed-out name.
    gen(seed, bi = 0, names = ['Solar']) {
      const R = rng(seed), n = Math.max(1, names.length), len = Math.max(4, Math.min(6, 4 + Math.floor(bi / 3))), blanks = bi >= 4 ? 2 : 1;
      const calls = [];
      for (let i = 0; i < n && calls.length < len - blanks; i++) calls.push(i);
      while (calls.length < len - blanks) calls.push(Math.floor(R() * n));
      for (let i = 0; i < blanks; i++) calls.push(-1);
      shuffle(R, calls);
      if (calls[0] === -1) { const k = calls.findIndex(v => v !== -1); [calls[0], calls[k]] = [calls[k], calls[0]]; } // it always starts with a name
      return { kind: 'rollcall', names: names.slice(), calls, solution: calls.slice(), tries: 2 };
    },
    solve: p => p.calls.slice() };

  /* ── THE CHALK RHYME ── */
  const LIGHT = ['dark', 'lit'], SOUND = ['quiet', 'knocking', 'breathing'], HANDLE = ['dry', 'wet'];
  const CLUE = {
    lit: ['There’s light under it.', d => d.light === 1], dark: ['No light comes from under it.', d => d.light === 0],
    wet: ['Its handle is wet.', d => d.handle === 1], dry: ['Its handle is dry.', d => d.handle === 0],
    quiet: ['Nothing behind it makes a sound.', d => d.sound === 0], knocking: ['Something behind it knocks.', d => d.sound === 1], breathing: ['Something behind it breathes.', d => d.sound === 2],
    nquiet: ['It isn’t a quiet one.', d => d.sound !== 0], nknocking: ['It doesn’t knock.', d => d.sound !== 1], nbreathing: ['It doesn’t breathe.', d => d.sound !== 2],
    end: ['It’s at one end of the row.', (d, i, a) => i === 0 || i === a.length - 1], mid: ['It isn’t at either end.', (d, i, a) => i > 0 && i < a.length - 1],
    bylit: ['It stands beside a lit one.', (d, i, a) => [a[i - 1], a[i + 1]].some(x => x && x.light === 1)],
    bybreath: ['It stands beside one that breathes.', (d, i, a) => [a[i - 1], a[i + 1]].some(x => x && x.sound === 2)],
    byknock: ['It stands beside one that knocks.', (d, i, a) => [a[i - 1], a[i + 1]].some(x => x && x.sound === 1)],
    bywet: ['It stands beside a wet handle.', (d, i, a) => [a[i - 1], a[i + 1]].some(x => x && x.handle === 1)],
    nobylit: ['Neither door beside it is lit.', (d, i, a) => ![a[i - 1], a[i + 1]].some(x => x && x.light === 1)]
  };
  const fits = (p, ks) => p.doors.map((d, i) => i).filter(i => ks.every(k => CLUE[k][1](p.doors[i], i, p.doors)));
  const chalk = { title: 'THE CHALK RHYME', name: 'chalk rhyme', small: 'Read the rhyme',
    intro: 'Five doors in a row, all the same, all shut. On the floor in front of them, chalked in a child’s careful hand, a rhyme about which one goes home.',
    how: 'Read the rhyme and open the one it means. Open a wrong one twice and they all lock.',
    gen(seed) {
      const R = rng(seed), N = 5;
      for (let k = 0; k < 300; k++) {
        const doors = []; for (let i = 0; i < N; i++) doors.push({ light: Math.floor(R() * 2), sound: Math.floor(R() * 3), handle: Math.floor(R() * 2) });
        const p = { kind: 'chalk', doors }, target = Math.floor(R() * N);
        const pool = shuffle(R, Object.keys(CLUE).filter(c => CLUE[c][1](doors[target], target, doors)));
        const clues = [];
        let left = doors.map((d, i) => i);
        while (left.length > 1 && clues.length < 4) {
          let best = null, bestN = left.length;
          pool.forEach(c => { if (clues.includes(c)) return; const m = fits(p, clues.concat(c)).length; if (m < bestN) { best = c; bestN = m; } });
          if (!best) break;
          clues.push(best); left = fits(p, clues);
        }
        if (left.length === 1 && left[0] === target && clues.length >= 2) return Object.assign(p, { clues: shuffle(R, clues), lines: clues.map(c => CLUE[c][0]), solution: [target], tries: 2 });
      }
      const doors = [{ light: 0, sound: 0, handle: 0 }, { light: 1, sound: 1, handle: 0 }, { light: 0, sound: 2, handle: 1 }, { light: 1, sound: 0, handle: 1 }, { light: 0, sound: 1, handle: 0 }];
      const p = { kind: 'chalk', doors, clues: ['wet', 'dark'] };
      return Object.assign(p, { lines: p.clues.map(c => CLUE[c][0]), solution: fits(p, p.clues), tries: 2 });
    },
    solve: p => fits(p, p.clues) };

  /* ── THE SHOE RACK (Nov 28 2026) ── */
  const SHOES = [['a red school shoe', '#b3122a'], ['a small white sneaker', '#e9e2dc'], ['a black loafer, polished', '#2a2224'], ['a grey rain boot', '#7d7779'],
    ['a pink house slipper', '#e89aa8'], ['a brown work boot', '#7a4a2a'], ['a cloth baby shoe', '#d9c9a8'], ['a straw sandal', '#c9a85a'], ['a canvas shoe, still wet', '#5a6a72'], ['a dance shoe with a strap', '#8f0b1f']];
  const shoes = { title: 'THE SHOE RACK', name: 'shoe rack', small: 'Put the pairs back',
    intro: 'A shoe rack by a door, the kind every house keeps at the step, each cubby with a little curtain over it. Behind the curtains the shoes are all mixed up. Somebody is coming home soon, and they will want them in pairs.',
    how: 'Open two cubbies at a time. A matching pair stays together; a wrong pair goes back behind its curtains. Get too many wrong and the door opens before you’re done.',
    gen(seed, bi = 0) {
      const R = rng(seed), pairs = 3 + Math.min(2, Math.floor(bi / 3)), kinds = shuffle(R, SHOES.map((x, i) => i)).slice(0, pairs);
      const cells = shuffle(R, kinds.concat(kinds));
      const solution = []; kinds.forEach(k => { cells.forEach((v, i) => { if (v === k) solution.push(i); }); });
      return { kind: 'shoes', cells, pairs, solution, tries: pairs + 2 };
    },
    solve: p => p.solution.slice() };
  const SHOE_CSS = `.eqp-rack{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:8px;max-width:640px;margin:0 auto}
.eqp-cub{position:relative;min-height:74px;padding:8px 6px;overflow:hidden;background:#140406;border:2px solid #4a0a10;color:#f6efe9;font:700 13px/1.2 "Avenir Next Condensed","Arial Narrow",sans-serif;cursor:pointer;text-align:center}
.eqp-cub .cur{position:absolute;inset:0;background:repeating-linear-gradient(90deg,#3a0a10 0 7px,#26060a 7px 14px);transform-origin:50% 0;transition:transform .28s ease}
.eqp-cub.open .cur,.eqp-cub.pair .cur{transform:scaleY(.1)}
.eqp-cub i{position:relative;display:block;width:34px;height:14px;margin:6px auto 6px;border-radius:12px 16px 4px 4px;background:var(--sc,#888);box-shadow:0 2px 0 #000;opacity:0}
.eqp-cub b{position:relative;display:block;opacity:0}
.eqp-cub.open i,.eqp-cub.open b,.eqp-cub.pair i,.eqp-cub.pair b{opacity:1}
.eqp-cub.pair{border-color:#8f0b1f;opacity:.62;cursor:default}
.eqp-cub.sel{outline:2px solid #ff5a5f;outline-offset:2px}
.eqp-still .eqp-cub .cur{transition:none}
@media (max-width:520px){.eqp-cub{min-height:62px;font-size:11px}.eqp-rack{gap:5px}}`;
  const shoeStyle = () => { if (!document.getElementById('eqp-shoe-css')) { const st = document.createElement('style'); st.id = 'eqp-shoe-css'; st.textContent = SHOE_CSS; document.head.appendChild(st); } };

  /* ── One player for all three (tartarus.js's playPuzzle shape: a panel over the room, a budget, a Give up button) ── */
  const RM = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
  function play(c, floor, n, h) {
    const Z = PUZ[n.puzzle], names = (c.roster ? c.roster() : [D.party[0]]).map(m => (m && m.name) || 'Solar');
    const p = Z.gen(n.seed || 1, floor.bi || 0, names);
    const state = { kind: p.kind, solution: p.solution.slice(), puzzle: p, done: false, ok: null, phase: 'watch' };
    h.setState(state);
    return new Promise(resolve => {
      let sel = 0, busy = false, fin = false, mistakes = 0, pos = 0;
      const board = () => {
        if (p.kind === 'knock') return `<div class="eqp-door"><span class="eqp-wood" aria-hidden="true"></span>${SPOTS.map((s, i) => `<button type="button" class="eqp-spot" data-i="${i}" aria-label="Knock ${s} on the door (${i + 1})"><i></i><b>KNOCK</b></button>`).join('')}</div>`;
        if (p.kind === 'shoes') { shoeStyle(); return `<div class="eqp-rack" style="--cols:${p.pairs}">${p.cells.map((k, i) => `<button type="button" class="eqp-cub" data-i="${i}" aria-label="Cubby ${i + 1}"><span class="cur"></span><i></i><b></b></button>`).join('')}</div>`; }
        if (p.kind === 'rollcall') return `<div class="eqp-reg"><p class="eqp-reg-h">REGISTER · ${esc(h.kick(floor).split(' · ')[0])}</p><p class="eqp-call" aria-live="polite">&nbsp;</p></div>
          <div class="eqp-answers">${names.map((nm, i) => `<button type="button" class="eqp-ans" data-i="${i}"><span>${esc(nm)}</span><small>${i === 0 ? 'Here.' : 'Answer for them'}</small></button>`).join('')}<button type="button" class="eqp-ans quiet" data-i="-1"><span>(Keep quiet)</span><small>A rubbed-out name</small></button></div>`;
        return `<div class="eqp-rhyme">${p.lines.map(l => `<p>${esc(l)}</p>`).join('')}</div><div class="eqp-doors">${p.doors.map((d, i) => `<button type="button" class="eqp-dr${d.light ? ' lit' : ''}${d.handle ? ' wet' : ''} s${d.sound}" data-i="${i}" aria-label="Door ${i + 1}: ${d.light ? 'light under it' : 'dark under it'}, ${SOUND[d.sound]}, ${HANDLE[d.handle]} handle"><i class="knob"></i><em>${d.sound === 1 ? 'knock knock' : d.sound === 2 ? 'hhh… hhh…' : '&nbsp;'}</em><span class="sill"></span></button>`).join('')}</div>`;
      };
      const el = c.show(`<div class="bt-room-bg" style="background-image:url('${floor.bg}')"></div><div class="bt-room-shade"></div>
        <div class="bt-room-in tt-pz-in"><p class="bt-kicker">${esc(h.kick(floor))} · Puzzle</p><h1>${esc(Z.title)}</h1>
          <div class="tt-pz-board tt-pz-${p.kind} eqp">${board()}</div>
          <p class="tt-pz-status" aria-live="polite"></p>
          <div class="row"><button type="button" class="bt-btn" data-pz="quit"><span>Give up</span></button></div></div>`, `bt-room tt-pz tt-pz-${p.kind}${RM() ? ' eqp-still' : ''}`);
      const status = el.querySelector('.tt-pz-status'), setS = t => { status.textContent = t; };
      const sel$ = p.kind === 'knock' ? '.eqp-spot' : p.kind === 'rollcall' ? '.eqp-ans' : p.kind === 'shoes' ? '.eqp-cub' : '.eqp-dr';
      let first = null, paired = 0;
      const items = () => [...el.querySelectorAll(sel$)];
      const paint = () => items().forEach((b, i) => b.classList.toggle('sel', i === sel));
      const left = () => `Wrong tries left: ${p.tries - mistakes}`;
      const end = ok => {
        if (fin) return; fin = true; state.done = true; state.ok = ok; state.phase = 'done'; c.mark(ok ? 'puzzle-solved' : 'puzzle-failed'); c.sfx(ok ? 'unlock' : 'back');
        setS(ok ? ({ knock: 'Quiet. Then, very close to the wood, someone laughs, pleased.', rollcall: 'The book shuts. All present.', chalk: 'Behind it, a little light, and a chest nobody locked.', shoes: 'Every pair back in its cubby, toes to the wall. The door stays shut. Behind the rack, something has been left out for whoever tidied up.' })[p.kind]
          : ({ knock: 'The knocking stops. Something on the other side leans its weight on the door.', rollcall: 'The book shuts. Somebody else answered for you.', chalk: 'Every door locks at once, from the inside.', shoes: 'The door opens. Nobody comes in. When you look down, every shoe is out on the step in a row, facing in.' })[p.kind]);
        c.setCtl(null); setTimeout(() => resolve(ok), Math.round(1100 / Math.max(1, c.speed())));
      };
      const watch = on => { busy = on; el.classList.toggle('watch', on); state.phase = on ? 'watch' : 'input'; if (!on) { pos = 0; c.mark('puzzle-ready'); } };
      // The knocking: each knock lands on its spot (a ripple and the word; under reduced motion only the word).
      async function knocks() {
        watch(true); setS('Listen…'); await c.sleep(500);
        for (const i of p.seq) { const b = el.querySelector(`.eqp-spot[data-i="${i}"]`); b.classList.add('hit'); c.sfx('hit'); setS(`Knock. (${SPOTS[i]})`); await c.sleep(560); b.classList.remove('hit'); await c.sleep(220); }
        watch(false); setS(`Your turn. Knock it back. ${left()}`);
      }
      // The roll call: the register reads each call aloud (a name, or a rubbed-out line), then it calls again for answers.
      async function reads() {
        const line = el.querySelector('.eqp-call');
        watch(true); setS('It reads the register…'); await c.sleep(500);
        for (const v of p.calls) { line.classList.toggle('gone', v < 0); line.textContent = v < 0 ? '▇▇▇▇▇▇ (rubbed out)' : names[v]; line.classList.add('on'); c.sfx('move'); await c.sleep(820); line.classList.remove('on'); await c.sleep(220); }
        line.textContent = '…'; line.classList.remove('gone');
        watch(false); setS(`It starts again from the top. Answer. ${left()}`);
      }
      async function miss(msg) {
        mistakes++; c.sfx('back'); c.mark('puzzle-miss');
        el.classList.remove('shake'); void el.offsetWidth; if (!RM()) el.classList.add('shake');
        if (mistakes >= p.tries) return end(false);
        setS(`${msg} ${left()}`);
        if (p.kind === 'knock') { await c.sleep(900); if (!fin) knocks(); }
        else if (p.kind === 'rollcall') { await c.sleep(1100); if (!fin) reads(); }
        return null;
      }
      function press(i) {
        if (busy || fin) return null;
        if (p.kind === 'knock') {
          const b = el.querySelector(`.eqp-spot[data-i="${i}"]`); b.classList.add('hit'); setTimeout(() => b.classList.remove('hit'), 260); c.sfx('hit');
          if (p.seq[pos] === i) { pos++; state.pos = pos; if (pos >= p.seq.length) return end(true); setS(`${pos} of ${p.seq.length}. ${left()}`); return null; }
          return miss('Wrong. It knocks again, slower, like you’re a child.');
        }
        if (p.kind === 'rollcall') {
          const want = p.calls[pos];
          if (want === i) {
            pos++; state.pos = pos; c.sfx('ok');
            const line = el.querySelector('.eqp-call'); line.textContent = i < 0 ? '(silence)' : `${names[i]}: “Here.”`;
            if (pos >= p.calls.length) return end(true); setS(`${pos} of ${p.calls.length}. ${left()}`); return null;
          }
          return miss(i < 0 ? 'Nobody answers. It reads the name again, and waits, and starts over.' : want < 0 ? 'Somebody at the back of the room answers with you, in nearly your voice.' : 'That isn’t who it called. It starts over.');
        }
        if (p.kind === 'shoes') {
          const b = el.querySelector(`.eqp-cub[data-i="${i}"]`);
          if (!b || b.classList.contains('open') || b.classList.contains('pair')) return null;
          const [nm, col] = SHOES[p.cells[i]];
          b.style.setProperty('--sc', col); b.querySelector('b').textContent = nm; b.classList.add('open'); b.setAttribute('aria-label', `Cubby ${i + 1}: ${nm}`); c.sfx('move');
          if (first === null) { first = i; setS(`${nm[0].toUpperCase()}${nm.slice(1)}. Now its other half. ${left()}`); return null; }
          const a = el.querySelector(`.eqp-cub[data-i="${first}"]`), j = first; first = null;
          if (p.cells[j] === p.cells[i]) {
            a.classList.replace('open', 'pair'); b.classList.replace('open', 'pair'); paired++; state.pos = paired; c.sfx('ok');
            if (paired >= p.pairs) return end(true);
            setS(`A pair, back together. ${paired} of ${p.pairs}. ${left()}`); return null;
          }
          busy = true; setS('Not a pair.');
          setTimeout(() => { if (fin) return; a.classList.remove('open'); b.classList.remove('open'); busy = false; miss('Not a pair. Behind the door, someone wipes their feet on the mat.'); }, Math.round(900 / Math.max(1, c.speed())));
          return null;
        }
        if (p.kind === 'chalk') {
          const b = el.querySelector(`.eqp-dr[data-i="${i}"]`);
          if (b.classList.contains('x')) return null;
          if (p.solution[0] === i) { b.classList.add('open'); return end(true); }
          b.classList.add('x'); b.setAttribute('aria-disabled', 'true');
          return miss('Behind it, this same room: the same five doors, the same rhyme on the floor, in fresher chalk. It shuts.');
        }
        return null;
      }
      items().forEach((b, k) => b.addEventListener('click', () => { sel = k; paint(); press(+b.dataset.i); }));
      el.querySelector('[data-pz=quit]').addEventListener('click', () => { c.mark('puzzle-quit'); end(false); });
      c.setCtl({ kind: 'buttons', puzzle: p.kind, grid: p.kind === 'shoes' ? p.pairs : 1,
        move(d) { const n2 = items().length, k = p.kind === 'shoes' ? d : (d > 0 ? 1 : -1); sel = ((sel + k) % n2 + n2) % n2; c.sfx('move'); paint(); },
        pick() { const b = items()[sel]; if (b) press(+b.dataset.i); },
        back() { c.mark('puzzle-quit'); end(false); },
        key(e) { if (p.kind !== 'knock' || !['1', '2', '3'].includes(e.key)) return false; sel = +e.key - 1; paint(); press(sel); return true; } });
      paint();
      c.mark('puzzle-open');
      if (p.kind === 'knock') knocks(); else if (p.kind === 'rollcall') reads(); else { watch(false); setS(left()); }
    });
  }
  const PUZ = { knock, rollcall, chalk, shoes };
  Object.keys(PUZ).forEach(k => { PUZ[k].play = play; });
  D.dungeon.puzzles = PUZ;
})();
