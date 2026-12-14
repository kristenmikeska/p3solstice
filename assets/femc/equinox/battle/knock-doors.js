/* Persona 3: Equinox · Which door (Nov 29 2026; Kat's pick of demo 62, mockups/equinox-ideas/battle-knock.html: "I think 62
   becomes the beginning of the knocks boss fight"). Only the Knock (op 'eqx-knock', the April full moon: the story fight in
   battle.js SCRIPTS and the practice Operations list / the Mouth's top floor) opens this way. Solstice never loads this file.

   Before the first turn the Knock hides behind one of three doors and knocks. Three rounds, getting harder (Kat's ruling 1):
     1 · Count the knocks. Every door knocks; the real one knocks one time more.
     2 · The echo. One knock, then the Well copies it from the other doors (fainter on Story; the same on the rest). The first
       knock is the real one.
     3 · The voice. Two doors talk in party members' voices (Fuuka's when the party is short of people), asking to be let in,
         while those people stand right there. The real door knocks and says nothing.
   Right door: it's dragged into the open ("Down!") and the next round starts. After round 3 the fight proper begins, as before.
   Wrong door (ruling 3): it opens on darkness, something reaches out and hits one party member (the one standing nearest that
   door; never Koromaru; never below 1 HP), the real door shows itself for a moment, and the round repeats with a new real door.
   A hint follows every wrong door (ruling 2): Haechan listening to the room if he's in the party, otherwise the navigator (Fuuka,
   April's navigator). After the hint the round's visual aid turns on: tallies under the doors (1), the knocks numbered in order
   (2), the voiced doors tagged with whose voice it isn't (3).
   Difficulty: Story has the aid from the first try and softer hands; Normal / Hard after one wrong door; Expert / Merciless
   after two. Damage is a share of max HP (Story 8 %, Normal 15 %, Hard 19 %, Expert 22 %, Merciless 25 %); knocks come faster on
   the higher settings.
   Every cue reads without sound: each knock shakes the door, rings out from it and writes KNOCK on it (echoes write a smaller,
   fainter "knock"); a voice is a speech box on the door. Reduced motion (prefers-reduced-motion, Performance .bt-perf): no shake
   or ring motion, the door glows and the word holds instead. Reduce flashes (.bt-calm): no red flash.
   Controls: click / tap a door, or ← → (1 2 3) and Enter; "Listen again" (its button, or A) replays the round for free. A pad works through pad.js (its keys).
   Retry: once the doors have been played in this page (a lost fight's Retry, a practice replay), the phase opens on a choice:
   listen again, or skip the doors.

   Hook (battle.js, default-off): after the entrance card and before the first turn, battle() asks window.FemcPreFight.on(spec);
   true → await FemcPreFight.run(api). api: { B, BT, spec, diff, sfx, say, sleep, fimg, member, navi, navFace, syncAll, setCtl, mark }.
   Debug: window.__eqxKnockDoors = false turns it off; __eqxKnockNow() (practice hub) starts the Knock's operation from the
   Operations list and clicks through the clock and preparation; __eqxKnockAny = true opens EVERY practice fight with the doors;
   FemcKnockDoors.state(). */
(function () {
  'use strict';
  const W = window, D = W.FEMC_BATTLE_DATA;
  if (!D || W.FemcPreFight) return;
  let cfg = null;
  try { cfg = W.parent !== W ? W.parent.FEMC_GAME_CONFIG : W.FEMC_GAME_CONFIG; } catch (e) {}
  if (!cfg || cfg.id !== 'equinox') return;

  const OP = 'eqx-knock';
  const ART = 'assets/femc/battle/art/shadows/';
  // Dec 13 2026 (wiring): Kat's doors, hand and the Knock in the doorway (EQUINOX-ART-TODO 53A-C, art batch 247;
  // tools/equinox-art-247.py → assets/femc/equinox/art/knock/). Preloaded here; a piece is used only once it has loaded (classes
  // kd-art-doors / kd-art-hand on the overlay, the figure swapped into .behind), so a missing file keeps the drawn CSS version.
  const KART = 'assets/femc/equinox/art/knock/', KV = '?v=247';
  const kart = { doors: false, hand: false, fig: false };
  (function preload() {
    const pre = (srcs, key) => { let n = 0; srcs.forEach(s => { const im = new Image(); im.onload = () => { if (++n === srcs.length) { kart[key] = true; if (kart.on) kart.on(); } }; im.src = KART + s + KV; }); };
    pre(['door-shut.webp', 'door-open.webp'], 'doors'); pre(['hand.webp'], 'hand'); pre(['in-door.webp'], 'fig');
  })();
  const DIFF = { story: { dmg: 0.08, aid: 0, pace: 1.15 }, normal: { dmg: 0.15, aid: 1, pace: 1 }, hard: { dmg: 0.19, aid: 1, pace: 0.9 },
    expert: { dmg: 0.22, aid: 2, pace: 0.82 }, merciless: { dmg: 0.25, aid: 2, pace: 0.75 } };
  const played = new Set(); // ops whose doors ran in this page (a retry offers the skip)
  let live = null;

  /* ── Lines (short; Dark Hour red; no lore) ── */
  const NAV = [
    ['It went quiet. It’s behind one of the doors. They’re all knocking… count them.', 'surprised'],
    ['It slipped back in. One knock, then the same knock somewhere else. Which came first?', 'neutral'],
    ['It’s using your voices now. Don’t answer them. Whatever they sound like.', 'sad']
  ];
  const AGAIN = ['Again. Listen.', 'It moved. Listen again.', 'Once more. You’ve got this.'];
  const RIGHT = [['Got it! It’s slipping back… listen.', 'happy'], ['That’s it! It’s trying a different door. Careful.', 'happy'], ['It’s out! It can’t hide any more. Everyone, now!', 'surprised']];
  const WRONG = 'Nothing! It was never there. It was behind that one.';
  // Hints after a wrong door: Haechan (in the party, listening to the room), else the navigator.
  const HINT_HC = [
    'Don’t count the doors. Count the knocks on each. One of them always goes one more.',
    'First one’s real. Everything after that is the Well doing an impression.',
    'It can do our voices fine. What it can’t do is shut up. Pick the quiet one.'
  ];
  const HINT_NAV = [
    ['I’ll mark every knock under its door. Look for the one with one more.', 'neutral'],
    ['I’ll number them as they come. The first knock is the real one. The rest are echoes.', 'neutral'],
    ['I’ll tag every voice I can see is wrong. The real one won’t say anything.', 'sad']
  ];
  // What a door says in a party member's voice (round 3), and what that person says back from beside Solar.
  const VOICE = {
    haechan: ['Sol. It’s me. Open the door, it’s freezing out here.', 'That’s not me. I’m right here, Princess. Don’t.'],
    akihiko: ['Sol, open up. I’m hurt. Just open it.', 'I’m standing next to you. Ignore it.'],
    yukari: ['Solar? Please, it’s me. Let me in, please.', 'I would never say please like that.'],
    junpei: ['Yo, Solar, c’mon, open up! It’s me!', 'Dude, it doesn’t even sound like me. …Does it?'],
    mitsuru: ['Solar. Open this door. That’s an order.', 'I’m here. It has my voice, not my judgment.'],
    aigis: ['Solar-san. Please open the door. I am outside.', 'I am not outside. I am here.'],
    ken: ['Solar-san? I got lost. Can you open it?', 'I didn’t get lost. I’m right here.'],
    jungwon: ['Solar. I got separated. Let me in, please.', 'I’m right behind you. Don’t touch it.'],
    jihoon: ['Solar, open up, it’s me. I’m not joking.', 'I’m literally right here. That’s so rude.'],
    minji: ['Solar? It’s Minji. Open the door?', 'That’s not my voice. That’s barely my voice.'],
    shinjiro: ['Hey. Open the door.', 'Tch. I’m right here.'],
    fuuka: ['Solar? I came down. I’m outside, open the door…', 'I’m still up here, Solar! That isn’t me!'],
    _: ['Solar? It’s me. Let me in.', 'That’s not me. I’m right here.']
  };

  /* ── Small helpers ── */
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const still = () => { try { return W.matchMedia('(prefers-reduced-motion: reduce)').matches || document.querySelector('.bt-perf') !== null; } catch (e) { return false; } };

  function on(spec) {
    if (W.__eqxKnockDoors === false || !spec) return false;
    if (spec.op && spec.op.id === OP) return true;
    let practice = false; try { practice = !(W.FemcBattle && W.FemcBattle.handoff); } catch (e) {}
    return !!(W.__eqxKnockAny && practice && !spec.reaper);
  }

  async function run(api) {
    const { B, BT } = api, field = BT.field, root = BT.root;
    const key = (api.spec.op && api.spec.op.id) || 'any';
    const dk = Object.keys(DIFF).find(k => D.difficulty[k] === api.diff) || 'normal', DF = DIFF[dk] || DIFF.normal;
    const party = B.party();
    const hc = party.find(p => p.mid === 'haechan' && !p.dead);
    const S = live = { round: 0, real: 0, wrong: [0, 0, 0], busy: true, seq: null, sel: 1, done: false, skipped: false, hits: [] };
    let gen = 0;

    root.classList.add('eqx-kd-on');
    const ov = document.createElement('div');
    ov.className = 'eqx-kd' + (still() ? ' still' : '');
    ov.innerHTML = `<div class="kd-doors" role="group" aria-label="Three doors">${[0, 1, 2].map(i => `<button type="button" class="kd-door" data-d="${i}" aria-label="Door ${i + 1}" disabled>
        <i class="jamb"></i><span class="behind"><img src="${ART}eqx-boss-knock.webp" alt="" draggable="false"></span><i class="hand"></i>
        <span class="leaf"><i class="knob"></i></span><i class="kd-pic shut"></i><i class="kd-pic open"></i><i class="ring"></i><i class="under"></i><span class="tally" aria-hidden="true"></span></button>`).join('')}</div>`;
    const top = document.createElement('div');
    top.className = 'eqx-kd-top';
    top.innerHTML = `<div class="kd-boss"><b>The Knock</b><small>Behind the doors</small><span class="kd-pips"><i></i><i></i><i></i></span></div>
      <div class="kd-msg" role="status" aria-live="polite"><span class="pic fcb"></span><p><b></b><span></span></p></div>
      <div class="kd-btns"><button type="button" class="kd-again" disabled>Listen again<small>A</small></button></div>`;
    const big = document.createElement('div'); big.className = 'eqx-kd-big'; big.setAttribute('aria-hidden', 'true');
    const red = document.createElement('i'); red.className = 'eqx-kd-red';
    root.appendChild(ov); root.appendChild(top); root.appendChild(big); root.appendChild(red);
    const doors = [...ov.querySelectorAll('.kd-door')], again = top.querySelector('.kd-again');
    // Dec 13 2026 (wiring): switch Kat's art on as each piece is ready (now, or when its preload finishes mid-phase).
    const artOn = () => {
      ov.classList.toggle('kd-art-doors', kart.doors); ov.classList.toggle('kd-art-hand', kart.hand);
      if (kart.fig) ov.querySelectorAll('.behind img').forEach(im => { if (!im.classList.contains('fig')) { im.src = KART + 'in-door.webp' + KV; im.classList.add('fig'); } });
    };
    kart.on = artOn; artOn();
    // The doors fill the space between the top strip and the party cards (the field itself can be very short on small windows).
    const layout = () => {
      const R = root.getBoundingClientRect(), f = field.getBoundingClientRect(), t = top.getBoundingClientRect(), p = BT.party.getBoundingClientRect();
      const y0 = Math.max(t.bottom - R.top + 12, Math.min(f.top - R.top, t.bottom - R.top + 40)), y1 = Math.min(p.top - R.top - 34, R.height - 40);
      ov.style.top = Math.round(y0) + 'px'; ov.style.height = Math.max(90, Math.round(y1 - y0)) + 'px';
      ov.style.left = Math.round(f.left - R.left) + 'px'; ov.style.width = Math.round(Math.max(f.width, R.width * 0.6)) + 'px';
    };
    layout(); W.addEventListener('resize', layout);

    const later = ms => api.sleep(ms);
    const msg = (text, who, face) => {
      const n = who || api.navi, m = top.querySelector('.kd-msg');
      let pic = '';
      try { pic = n.mid ? api.fimg(n.mid, (api.member(n.mid).faces || {})[face] || api.member(n.mid).faces.idle) : api.fimg(n.id, api.navFace(face || 'neutral')); } catch (e) {}
      m.querySelector('.pic').innerHTML = pic;
      m.querySelector('b').textContent = n.name; m.querySelector('p span').textContent = text;
      m.classList.remove('in'); void m.offsetWidth; m.classList.add('in');
    };
    const word = (i, txt, cls) => {
      const w = document.createElement('span'); w.className = 'kd-word ' + (cls || '');
      w.style.setProperty('--r', (Math.random() * 14 - 7).toFixed(1) + 'deg'); w.textContent = txt;
      doors[i].appendChild(w); setTimeout(() => w.remove(), cls === 'voice' ? 3600 : 1500);
      return w;
    };
    const knock = (i, soft, n) => {
      const d = doors[i];
      d.classList.toggle('soft', !!soft); d.classList.remove('knocking'); void d.offsetWidth; d.classList.add('knocking');
      setTimeout(() => d.classList.remove('knocking'), 420);
      word(i, soft ? 'knock' : 'KNOCK', soft ? 'soft' : '');
      if (n) { const t = document.createElement('i'); t.className = 'kd-n'; t.textContent = n; d.appendChild(t); }
      try { api.sfx(soft ? 'miss' : 'hit'); } catch (e) {}
    };
    const tally = (i, add) => { const t = doors[i].querySelector('.tally'); if (add) t.insertAdjacentHTML('beforeend', '<i></i>'); else t.innerHTML = ''; };
    const pips = () => top.querySelectorAll('.kd-pips i').forEach((p, i) => p.classList.toggle('on', i < S.round));
    const bigWord = t => { big.textContent = t; big.classList.remove('go'); void big.offsetWidth; big.classList.add('go'); };
    const flash = () => {
      if (!root.classList.contains('bt-calm') && !root.closest('.bt-calm')) { red.classList.remove('go'); void red.offsetWidth; red.classList.add('go'); }
      if (!still()) { ov.classList.remove('shake'); void ov.offsetWidth; ov.classList.add('shake'); }
    };
    const aidOn = () => S.wrong[S.round] >= DF.aid;
    const enable = yes => {
      S.busy = !yes; doors.forEach(d => { d.disabled = !yes; }); again.disabled = !yes;
      if (yes) { S.sel = Math.min(2, Math.max(0, S.sel)); try { doors[S.sel].focus({ preventScroll: true }); } catch (e) {} }
    };
    const clear = () => doors.forEach(d => {
      d.className = 'kd-door'; d.querySelectorAll('.kd-word, .kd-n').forEach(w => w.remove()); tally(+d.dataset.d, false);
      const l = d.querySelector('.leaf'); l.style.transform = '';
    });

    /* One round's tells, as data (so "Listen again" replays the same thing). */
    function plan() {
      const r = S.round, real = S.real, others = [0, 1, 2].filter(x => x !== real);
      if (r === 0) {
        const base = DF.aid === 0 ? 1 : 2, counts = [0, 1, 2].map(i => (i === real ? base + 1 : base)), seq = [];
        counts.forEach((c, i) => { for (let k = 0; k < c; k++) seq.push(i); });
        return { r, steps: shuffle(seq).map(i => ({ i })) };
      }
      if (r === 1) {
        const ech = shuffle(others.slice());
        // Story: the echoes are fainter. Otherwise they sound (and look) just like it: only the order tells.
        const soft = dk === 'story', steps = [{ i: real }].concat(ech.map(i => ({ i, soft })));
        if (!soft) steps.push({ i: ech[0] });
        return { r, steps };
      }
      // Round 3: two voices (party members other than Solar and Koromaru; Fuuka fills a gap).
      const mates = shuffle(party.filter(p => p !== B.leader() && p.mid !== 'koromaru' && !p.dead));
      const who = mates.slice(0, 2).map(p => ({ id: p.mid, name: p.name, uid: p.id }));
      while (who.length < 2) who.push({ id: api.navi.id, name: api.navi.name, uid: null });
      const order = shuffle([real].concat(others));
      return { r, steps: order.map(i => (i === real ? { i, soft: true } : { i, soft: true, voice: who[others.indexOf(i)] })) };
    }
    async function play(fresh) {
      const my = ++gen;
      enable(false); clear();
      if (fresh) S.seq = plan();
      const pace = DF.pace * (1 - S.round * 0.08), aid = aidOn();
      let n = 0;
      for (const st of S.seq.steps) {
        await later(S.round === 2 ? 300 : 120);
        if (my !== gen || S.done) return;
        n++;
        knock(st.i, st.soft, S.round === 1 && aid ? n : 0);
        if (S.round === 0 && aid) tally(st.i, true);
        if (st.voice) {
          const v = VOICE[st.voice.id] || VOICE._, box = word(st.i, v[0], 'voice');
          if (aid) box.insertAdjacentHTML('beforeend', `<small>not ${esc(st.voice.name)}</small>`);
          await later(1100 * pace);
          if (my !== gen) return;
          const vu = st.voice.uid && party.find(p => p.id === st.voice.uid);
          if (vu) api.say(vu, v[1]); else msg(v[1], api.navi, 'surprised');
          await later(1500 * pace);
        } else await later((S.round === 1 ? 640 : 540) * pace);
      }
      if (my !== gen) return;
      await later(250);
      enable(true);
    }
    function hitOne(i) {
      // The one standing nearest that door: the cards left to right map onto the doors.
      const can = party.filter(p => !p.dead && p.mid !== 'koromaru' && p.hp > 1);
      if (!can.length) return null;
      const u = can[Math.min(can.length - 1, Math.round(i * (can.length - 1) / 2))];
      const dmg = Math.max(1, Math.round(u.maxHp * DF.dmg));
      const was = u.hp; u.hp = Math.max(1, u.hp - dmg);
      S.hits.push({ mid: u.mid, dmg: was - u.hp });
      try { api.syncAll(); } catch (e) {}
      const c = BT.cards.get(u.id);
      if (c) {
        c.classList.remove('eqx-kd-hit'); void c.offsetWidth; c.classList.add('eqx-kd-hit'); setTimeout(() => c.classList.remove('eqx-kd-hit'), 700);
        const num = document.createElement('b'); num.className = 'eqx-kd-dmg'; num.textContent = was - u.hp;
        const R = root.getBoundingClientRect(), r = c.getBoundingClientRect();
        num.style.left = (r.left - R.left + r.width / 2) + 'px'; num.style.top = (r.top - R.top) + 'px';
        root.appendChild(num); setTimeout(() => num.remove(), 1300);
      }
      try { api.sfx('crit'); } catch (e) {}
      return u;
    }
    async function choose(i) {
      if (S.busy || S.done) return;
      enable(false); gen++;
      const d = doors[i];
      try { api.sfx('ok'); } catch (e) {}
      if (i === S.real) {
        d.classList.add('real', 'open'); try { api.sfx('weak'); } catch (e) {}
        S.round++; pips(); bigWord('Down!');
        api.mark('kd-right-' + S.round);
        const L = RIGHT[S.round - 1]; msg(L[0], api.navi, L[1]);
        await later(1700);
        if (S.round >= 3) { S.done = true; return; }
        S.real = Math.floor(Math.random() * 3);
        msg(NAV[S.round][0], api.navi, NAV[S.round][1]);
        await play(true);
        return;
      }
      // Wrong: darkness, a hand, one hit; the real door shows itself; a hint; the round again with a new real door.
      d.classList.add('wrong', 'open'); flash();
      api.mark('kd-wrong');
      await later(320);
      const u = hitOne(i);
      msg(WRONG + (u ? ` ${u.name}!` : ''), api.navi, 'surprised');
      await later(800);
      doors[S.real].classList.add('real', 'peek');
      await later(1300);
      S.wrong[S.round]++;
      if (hc) msg(HINT_HC[S.round], hc, 'serious'); else msg(HINT_NAV[S.round][0], api.navi, HINT_NAV[S.round][1]);
      await later(2200);
      S.real = Math.floor(Math.random() * 3);
      msg(pick(AGAIN), api.navi, 'neutral');
      await play(true);
    }

    // Keys and pad (through battle.js's controller), clicks and taps.
    let resolveDone = null;
    const finished = new Promise(r => { resolveDone = r; });
    const tick = setInterval(() => { if (S.done) { clearInterval(tick); resolveDone(); } }, 120);
    const move = dlt => { if (S.busy) return; S.sel = (S.sel + dlt + 3) % 3; try { api.sfx('move'); } catch (e) {} doors[S.sel].focus({ preventScroll: true }); };
    api.setCtl({ kind: 'doors', grid: 1, move, pick: () => choose(S.sel), back: () => {},
      key(e) { const k = e.key; if (k === '1' || k === '2' || k === '3') { S.sel = +k - 1; choose(S.sel); return true; } if ((k === 'a' || k === 'A') && !S.busy) { play(false); return true; } return false; } });
    ov.addEventListener('click', e => { const d = e.target.closest('.kd-door'); if (d && !d.disabled) { S.sel = +d.dataset.d; choose(S.sel); } });
    doors.forEach(d => d.addEventListener('focus', () => { S.sel = +d.dataset.d; }));
    again.addEventListener('click', () => { if (!S.busy) play(false); });

    try {
      // A retry (or a replay in this page): offer to skip the doors.
      if (played.has(key)) {
        const skip = await new Promise(res => {
          const box = document.createElement('div'); box.className = 'eqx-kd-ask';
          box.innerHTML = `<p>It’s behind the doors again.</p><div><button type="button" class="bt-btn pink" data-v="listen"><span>Listen at the doors</span></button><button type="button" class="bt-btn" data-v="skip"><span>Skip the doors</span></button></div>`;
          root.appendChild(box);
          const bs = [...box.querySelectorAll('button')]; let k = 0; bs[0].focus({ preventScroll: true });
          const end = v => { box.remove(); try { api.sfx('ok'); } catch (e) {} res(v === 'skip'); };
          bs.forEach(b => b.addEventListener('click', () => end(b.dataset.v)));
          api.setCtl({ kind: 'doors-ask', grid: 1, move(d) { k = (k + (d > 0 ? 1 : -1) + 2) % 2; bs[k].focus({ preventScroll: true }); }, pick: () => end(bs[k].dataset.v), back: () => end('skip') });
        });
        if (skip) { S.done = S.skipped = true; api.mark('kd-skip'); }
        else api.setCtl({ kind: 'doors', grid: 1, move, pick: () => choose(S.sel), back: () => {},
          key(e) { const k = e.key; if (k === '1' || k === '2' || k === '3') { S.sel = +k - 1; choose(S.sel); return true; } if ((k === 'a' || k === 'A') && !S.busy) { play(false); return true; } return false; } });
      }
      if (!S.done) {
        played.add(key);
        api.mark('kd-start');
        S.real = Math.floor(Math.random() * 3);
        msg(NAV[0][0], api.navi, NAV[0][1]);
        await later(900);
        await play(true);
        await finished;
        bigWord('It’s out');
        await later(1200);
      }
    } finally {
      clearInterval(tick); gen++; W.removeEventListener('resize', layout); kart.on = null; // Dec 13 2026 (wiring)
      api.setCtl(null);
      root.classList.add('eqx-kd-out');
      await new Promise(r => setTimeout(r, still() ? 0 : 450));
      [ov, top, big, red].forEach(el => el.remove());
      root.classList.remove('eqx-kd-on', 'eqx-kd-out');
      S.done = true; api.mark('kd-end');
    }
  }

  W.FemcPreFight = { on, run };
  W.FemcKnockDoors = { state: () => (live ? JSON.parse(JSON.stringify(live)) : null), played: () => [...played] };
  // Debug: from the practice hub, start the Knock's operation and click through the clock and preparation.
  W.__eqxKnockNow = async function () {
    const FB = W.FemcBattle; if (!FB) return false;
    const wait = async (sel, ms = 6000) => { const t0 = Date.now(); for (;;) { const el = document.querySelector(sel); if (el) return el; if (Date.now() - t0 > ms) return null; await new Promise(r => setTimeout(r, 120)); } };
    if (FB.handoff) return false;
    FB.hub();
    const ops = await wait('[data-go="ops"]'); if (!ops) return false; ops.click();
    const i = D.ops.findIndex(o => o.id === OP); const row = await wait(`.bt-op[data-i="${i}"]`); if (!row) return false;
    if (!row.classList.contains('sel')) row.click();
    const go = await wait('.bt-opsscr [data-act="go"]'); if (!go) return false; go.click();
    const clk = await wait('.bt-clock button'); if (clk) clk.click();
    const begin = await wait('[data-prep="begin"]'); if (begin) begin.click();
    return true;
  };
})();
