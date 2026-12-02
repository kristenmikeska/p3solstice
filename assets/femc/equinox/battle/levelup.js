/* Persona 3: Equinox · the level-up poster (Dec 2 2026; Kat approved demo 165 `mockups/equinox-ideas/level-up.html`, "New look":
   "looks great and is ready to go into the game"). Loaded only on femc-battle.html's Equinox line (with levelup.css and Kat's art
   manifest equinox/art/menu/index.js, EQX_MENU_ART) and a no-op unless FEMC_GAME_CONFIG.id is 'equinox', so Solstice and practice
   never see it.
   - Hook (battle.js results(), default-off): after gainExp, when any row levelled up, `FemcLevelUp.on(g)` → true →
     `await FemcLevelUp.run(api)`; then today's results screen follows as before (its LEVEL UP! tags stay).
     api: g (gainExp's { rows, ups, any, pts }), save, D, E, need(lvl), pimg(id, face), show(html, cls) (battle.js's screen swap),
     bg (the fight's backdrop), reduced, calm (Reduce flashes), sfx, mark, unit(mid) (the fight's unit: HP / SP left), setCtl(c).
   - One poster per row with ups, the party's (Solar first) then the bench's, in gainExp's order. Each shows: the name, LV and EXP
     to the next level, HP / SP (what the fight left over the new maximum, in red), the Persona's arcana and name, the stats that
     went up (counting up from before to after) and any skill learned (resultsScreen's own rule), the LEVEL UP!! badge and the
     total EXP counting up by what this fight gave. The poster's face: Kat's red level-up portrait (art/levelup/<id>.webp) when the
     manifest lists it (Solar, Haechan today), else the member's battle portrait in the demo's red duotone (the demo's stand-in).
   - Next / Enter / Space / Z / a click goes to the next person; the last one goes on to the results. Esc / Backspace / X skips
     the rest. Pad buttons arrive as those keys (pad.js).
   - Settings: reduced motion = no entrance, the numbers at their end values; Reduce flashes = no red flash, no shake. No sound
     (the demo has none; the results screen's own level-up sound still plays after).
   - Fonts: the demo's Google fonts (Abril Fatface, UnifrakturMaguntia, Anton, Special Elite) are fetched once, the first time this
     file loads inside Equinox; offline, the CSS falls back to Didot / Georgia / Impact.
   - Debug: window.__eqxLevelUp() (also on the parent page) shows the posters for the current party with sample numbers (Solar
     and the party a level up), then puts the screen it replaced back. Nothing is saved. */
(function () {
  'use strict';
  const W = window;
  let cfg = W.FEMC_GAME_CONFIG;
  try { if (!cfg && W.parent !== W) cfg = W.parent.FEMC_GAME_CONFIG; } catch (e) {}
  if (!cfg || cfg.id !== 'equinox' || W.FemcLevelUp) return;

  try {
    if (!document.querySelector('link[data-eqx-lv-fonts]')) {
      const l = document.createElement('link');
      l.rel = 'stylesheet'; l.dataset.eqxLvFonts = '1';
      l.href = 'https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Anton&family=Special+Elite&family=UnifrakturMaguntia&display=swap';
      document.head.appendChild(l);
    }
  } catch (e) {}

  const ART_DIR = 'assets/femc/equinox/art/levelup/';
  const ROMAN = { Fool: '0', Magician: 'I', Priestess: 'II', 'High Priestess': 'II', Empress: 'III', Emperor: 'IV', Hierophant: 'V', Lovers: 'VI', Chariot: 'VII',
    Justice: 'VIII', Hermit: 'IX', Fortune: 'X', 'Wheel of Fortune': 'X', Strength: 'XI', Hanged: 'XII', 'Hanged Man': 'XII', Death: 'XIII', Temperance: 'XIV',
    Devil: 'XV', Tower: 'XVI', Star: 'XVII', Moon: 'XVIII', Sun: 'XIX', Judgement: 'XX', World: 'XXI' };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const STATS = ['hp', 'sp', 'st', 'ma', 'en', 'ag', 'lu'];

  function rng(s) { return function () { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function letters(text, seed, kinds) {
    const r = rng(seed); let out = '';
    for (let i = 0; i < text.length; i++) {
      const ch = text[i]; if (ch === ' ') { out += '<span style="display:inline-block;width:.3em"></span>'; continue; }
      const rt = ((r() - .5) * 14).toFixed(1), dy = ((r() - .5) * .14).toFixed(2);
      out += kinds ? `<span class="l f${Math.floor(r() * 4)} k${Math.floor(r() * 3)}" style="--rt:${rt}deg;--dy:${dy}em">${ch}</span>` : `<span style="--rt:${rt}deg;--dy:${dy}em">${ch}</span>`;
    }
    return out;
  }
  const fmt = n => String(Math.max(0, Math.round(n))).padStart(7, '0').replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  function totHtml(n) { const s = fmt(n), lead = s.match(/^[0,]*/)[0]; return `<u>${lead}</u>${s.slice(lead.length)}`; }

  /* ── One person's numbers, from gainExp's row ── */
  function person(api, r) {
    const { D, E, save, need } = api, m = r.m, b = r.before.stats, a = r.after;
    let pid = null; try { pid = E.personaId(m.id, save); } catch (e) {}
    const per = (pid && D.personas[pid]) || {};
    const arc = String(per.arcana || '').split(' · ')[0].trim();
    let learned = [];
    try { learned = E.skillsFor(m.id, save, r.lvl).filter(x => !E.skillsFor(m.id, save, r.before.lvl).includes(x) && !((save.forgot || {})[m.id] || []).includes(E.rootOf(x))); } catch (e) {}
    let tot = r.exp; for (let l = 1; l < r.lvl; l++) tot += need(l);
    const u = api.unit(m.id);
    return {
      id: m.id, name: m.name, lvl: r.lvl, next: Math.max(0, need(r.lvl) - r.exp),
      hp: u ? Math.max(0, Math.min(a.hp, u.hp)) : a.hp, hpm: a.hp, sp: u ? Math.max(0, Math.min(a.sp, u.sp)) : a.sp, spm: a.sp,
      num: ROMAN[arc] != null ? ROMAN[arc] : '', arc: arc ? 'The ' + arc : '', arc2: arc, per: per.name || '',
      face: api.pimg(m.id, (m.faces && (m.faces.win || m.faces.idle)) || 'neutral'),
      gains: STATS.filter(k => a[k] > b[k]).map(k => [k === 'hp' || k === 'sp' ? k.toUpperCase() : k[0].toUpperCase() + k[1], b[k], a[k]]),
      learned: learned.map(x => (D.skills[x] || {}).name).filter(Boolean),
      exp: [tot - (r.got || 0), tot]
    };
  }

  const MARKUP = `<div class="eqx-lv" role="dialog" aria-live="polite"><div class="look" data-stage><div class="rig">
      <img class="bg" alt="" data-bg><i class="tint"></i><i class="slab"></i>
      <div class="poster">
        <div class="head"><b>Missing</b></div>
        <div class="seen"><span>Last seen 00:00</span><span data-seen>The Well</span></div>
        <div class="pic"><img data-face src="data:," alt=""><i class="tone"></i><i class="dots"></i></div>
        <div class="card"><i data-num></i><b data-arc></b></div>
      </div>
      <svg class="thread" viewBox="0 0 72 20" preserveAspectRatio="none" aria-hidden="true"><path d="M-6 16 Q 10 2, 14 6 T 40 4 T 66 10 T 84 2" fill="none" stroke="#d7102c" stroke-width=".5"/><circle cx="14" cy="6" r="1.1" fill="#0a0304" stroke="#d7102c" stroke-width=".4"/><circle cx="62" cy="9" r="1.1" fill="#0a0304" stroke="#d7102c" stroke-width=".4"/></svg>
      <div class="info">
        <span class="ln nm" style="--i:0" data-name></span>
        <span class="ln lv" style="--i:1"><small>LV</small><b data-lv></b><em>Next<b data-next></b></em></span>
        <span class="ln hs" style="--i:2"><span><small>HP</small><b data-hp></b><i data-hpm></i></span><span><small>SP</small><b data-sp></b><i data-spm></i></span></span>
        <span class="ln per" style="--i:3"><span class="ar" data-num2></span><span class="an" data-arc2></span><span class="pn" data-per></span></span>
        <div class="gains" data-gains></div>
      </div>
      <div class="lvup" aria-label="Level up!"><span class="l1" data-l1></span><span class="l2" data-l2></span></div>
      <div class="tot"><span class="k" data-totk></span><span class="n" data-tot>0</span></div>
      <button type="button" class="next" data-next-btn><i>↵</i><span data-next-word>Next</span></button>
      <i class="flash"></i>
    </div></div></div>`;

  // A tilted box from the manifest [cx, cy, w, h, deg] (fractions of the poster); inset: a fraction of the poster's width, both ways.
  function box(el, r, inset, AL) {
    const k = AL.poster[0] / AL.poster[1], w = r[2] - inset * 2, h = r[3] - inset * 2 * k;
    el.style.left = ((r[0] - w / 2) * 100).toFixed(2) + '%'; el.style.top = ((r[1] - h / 2) * 100).toFixed(2) + '%';
    el.style.width = (w * 100).toFixed(2) + '%'; el.style.height = (h * 100).toFixed(2) + '%'; el.style.transform = `rotate(${r[4]}deg)`;
  }

  /* ── The screen: posters for `people`, one after another; resolves when the last one is done or skipped ── */
  function posters(api, people) {
    return new Promise(done => {
      const ART = W.EQX_MENU_ART || { levelup: {}, geo: {} }, AL = ART.levelup || {}, PG = (ART.geo || {}).poster, AV = '?v=' + (ART.v || 1);
      const host = api.show(MARKUP, 'eqx-lvscreen');
      const F = host.querySelector('.eqx-lv'), S = F.querySelector('[data-stage]'), q = s => F.querySelector(s);
      F.classList.toggle('calm', !!api.calm);
      const bgImg = q('[data-bg]'); bgImg.onerror = () => { bgImg.onerror = null; bgImg.src = 'assets/femc/bg/eq-well-3.webp'; };
      bgImg.src = api.bg || 'assets/femc/bg/eq-well-3.webp';
      const po = q('.poster');
      if (AL.poster && PG && PG.win) {
        po.classList.add('art'); po.style.aspectRatio = AL.poster[0] + ' / ' + AL.poster[1];
        po.insertAdjacentHTML('afterbegin', `<img class="pbg" src="${ART_DIR}poster.webp${AV}" alt="">`);
        box(q('.pic'), PG.win, .012, AL);
        if (PG.foot) box(q('.card'), PG.foot, .01, AL);
      }
      if (AL.badge) { const lb = q('.lvup'); lb.classList.add('art'); lb.innerHTML = `<img src="${ART_DIR}badge.webp${AV}" alt="">`; }
      let who = 0, raf = 0, over = false;
      function play() {
        const w = people[who], gs = [...F.querySelectorAll('.gains b[data-to]')];
        S.classList.remove('go'); void S.offsetWidth; S.classList.add('go');
        cancelAnimationFrame(raf);
        if (api.reduced) { q('[data-tot]').innerHTML = totHtml(w.exp[1]); gs.forEach(b => { b.textContent = b.dataset.to; }); return; }
        q('[data-tot]').innerHTML = totHtml(w.exp[0]);
        const t0 = performance.now() + 600, dur = 1400;
        (function tick(now) {
          if (over) return;
          const k = Math.max(0, Math.min(1, (now - t0) / dur)), e = 1 - Math.pow(1 - k, 3);
          q('[data-tot]').innerHTML = totHtml(w.exp[0] + (w.exp[1] - w.exp[0]) * e);
          const kg = Math.max(0, Math.min(1, (now - t0 - 300) / 700));
          gs.forEach(b => { b.textContent = Math.round(+b.dataset.from + (b.dataset.to - b.dataset.from) * kg); });
          if (k < 1 || kg < 1) raf = requestAnimationFrame(tick);
        })(performance.now());
      }
      function paint() {
        const w = people[who], pa = !!AL[w.id];
        q('[data-face]').src = pa ? `${ART_DIR}${w.id}.webp${AV}` : w.face; q('.pic').classList.toggle('pa', pa);
        q('[data-num]').textContent = w.num || '·';
        q('[data-arc]').textContent = w.arc;
        q('[data-name]').textContent = w.name;
        q('[data-lv]').textContent = w.lvl;
        q('[data-next]').textContent = w.next;
        q('[data-hp]').textContent = w.hp; q('[data-hpm]').textContent = '/' + w.hpm;
        q('[data-sp]').textContent = w.sp; q('[data-spm]').textContent = '/' + w.spm;
        q('[data-num2]').textContent = w.num || '✶';
        q('[data-arc2]').textContent = w.arc2; q('[data-per]').textContent = w.per;
        q('[data-gains]').innerHTML = w.gains.map((g, i) => `<div class="row" style="--i:${i}"><span>${g[0]}</span><b data-from="${g[1]}" data-to="${g[2]}">${g[1]}</b><i>+${g[2] - g[1]}</i></div>`).join('')
          + (w.learned.length ? `<div class="learn">Learned ${w.learned.map(n => `<b>${esc(n)}</b>`).join(', ')}</div>` : '');
        q('[data-gains]').hidden = !w.gains.length && !w.learned.length;
        if (!AL.badge) { q('[data-l1]').innerHTML = letters('LEVEL', 11 + who); q('[data-l2]').innerHTML = letters('UP!!', 23 + who); }
        q('[data-totk]').innerHTML = AL.total ? `<img src="${ART_DIR}total.webp${AV}" alt="Total EXP">` : letters('TOTAL EXP', 5, true);
        q('[data-next-word]').textContent = 'Next';
        F.setAttribute('aria-label', `${w.name} levels up to ${w.lvl}. Enter goes on, Escape skips.`);
        api.mark && api.mark('eqx-levelup');
        play();
      }
      function finish() { if (over) return; over = true; cancelAnimationFrame(raf); api.setCtl(null); done(); }
      function next() { if (over) return; if (who + 1 >= people.length) { finish(); return; } who++; paint(); }
      q('[data-next-btn]').addEventListener('click', e => { e.stopPropagation(); next(); });
      F.addEventListener('click', next);
      api.setCtl({ kind: 'buttons', move() {}, pick: next, back: finish });
      q('[data-next-btn]').classList.add('on');
      paint();
    });
  }

  W.FemcLevelUp = {
    on(g) { return !!(g && g.rows && g.rows.some(r => r.ups > 0)); },
    async run(api) {
      const rows = api.g.rows.filter(r => r.ups > 0), order = rows.filter(r => r.inP).concat(rows.filter(r => !r.inP));
      const people = order.map(r => { try { return person(api, r); } catch (e) { return null; } }).filter(Boolean);
      if (people.length) await posters(api, people);
    }
  };

  /* ── Debug: the posters for the current party with sample numbers (nothing saved), then the old screen back ── */
  const dbg = async function () {
    const FB = W.FemcBattle, BD = W.FEMC_BATTLE_DATA, EN = W.FemcBattleEngine;
    const app = document.getElementById('bt-app'); if (!app || !BD || !EN) return 'no battle page';
    let save = null; try { save = (FB && (FB.save && (typeof FB.save === 'function' ? FB.save() : FB.save))) || null; } catch (e) {}
    if (!save || !save.mem) { try { save = W.FemcBattleSave.normalize(W.FemcBattleSave.fresh()); } catch (e) { return 'no save'; } }
    const need = l => BD.progression.expToNext(l), ids = ['solar'].concat((save.party || []).slice(0, 3));
    const g = { rows: ids.map(id => BD.party.find(m => m.id === id)).filter(Boolean).map((m, i) => {
      const lv = m.id === 'solar' ? save.lvl : ((save.mem[m.id] || {}).lvl || save.lvl), ex = m.id === 'solar' ? save.exp : ((save.mem[m.id] || {}).exp || 0);
      return { m, inP: true, got: 140 + i * 10, ups: 1, before: { lvl: lv, stats: EN.statsFor(m.id, save, lv) }, after: EN.statsFor(m.id, save, lv + 1), lvl: lv + 1, exp: ex };
    }) };
    // Drawn over whatever is on screen (an extra layer, removed after), with its own keys, so the page underneath is untouched.
    const layer = document.createElement('div');
    layer.className = 'bt-screen eqx-lvscreen'; layer.style.zIndex = '90';
    const show = html => { layer.innerHTML = html; app.appendChild(layer); return layer; };
    let c = null;
    const key = e => { if (!c) return; if (['Enter', ' ', 'z', 'Z', 'ArrowRight'].includes(e.key)) { e.preventDefault(); e.stopPropagation(); c.pick(); } else if (['Escape', 'Backspace', 'x', 'X'].includes(e.key)) { e.preventDefault(); e.stopPropagation(); c.back(); } };
    document.addEventListener('keydown', key, true);
    const pimg = (id, f) => `${BD.portraits}${id}/${f}.webp`;
    try {
      await W.FemcLevelUp.run({ g, save, D: BD, E: EN, need, pimg, show, bg: '', reduced: matchMedia('(prefers-reduced-motion: reduce)').matches, calm: !!(save.settings && save.settings.calm),
        sfx() {}, mark() {}, unit: () => null, setCtl(x) { c = x; } });
    } finally { document.removeEventListener('keydown', key, true); layer.remove(); }
    return 'done';
  };
  W.__eqxLevelUp = dbg;
  try { if (W.parent !== W) W.parent.__eqxLevelUp = dbg; } catch (e) {}
})();
