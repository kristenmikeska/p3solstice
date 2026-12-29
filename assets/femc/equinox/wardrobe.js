/* Persona 3: Equinox · the Wardrobe and the Wish (Dec 22 2026; EQUINOX-WARDROBE-PLAN.md section 11, EQUINOX-TECH.md
   "The Equinox Wardrobe and Wish"). Menu → Wardrobe in Equinox (config.js no longer hides the tab): game/menu.js draws this
   page instead of cosmetics.js's whenever window.FemcEqxWardrobe exists, which is only on femc-equinox-game.html, so
   Solstice's Wardrobe, fitting room and Boutique are exactly as before. The looks themselves (catalog, what she wears, the art
   swap) are equinox/looks.js (FemcEqxLooks). Styles: equinox/wardrobe.css.
   Four views (tags top left, [data-ew-view]):
   - The Wardrobe (take C "the cut", Kat's pick of demo 167): her in the picked look on a slanted bone-and-red plate, its HD
     poses turning every 3 s, ghost words of its name, a ransom-note name, its line, what it comes with (poses, battle body,
     entrance card, finish, Theurgy figure, scene faces, party card, keepsakes; each opens big) and the rail of looks (her own
     clothes first). A change of look is a hard cut: a red bar with the new name, she slides out and slams back in.
     Buttons: Wear / Take it off, Try it on (entrance card → her big fighter in the Well → a cut → the Theurgy figure → the
     finish → a victory pose; works before she owns it), Strike a pose, Red Hour dress On / Off (her fights wear the look's red
     copy), In scenes On / Off (cosmetics "Outfits in scene portraits" for Solar). Keys: ↑↓ / ←→ change look, Enter wears,
     T tries it on, P strikes a pose.
   - The Wish (take A "turn the clock", Kat's pick of demo 168): one wish open at a time, the latest month's look (each look's
     `month`; a month with no new look keeps the last wish open). Wish ×1 / ×10 for 2 Velvet Plumes a wish. Hold (pointer,
     Space or Enter) to wind the clock; let go when the ring is full and the hand spins to its hour: a keepsake glows red; the
     look is 11:59, a pause, then midnight and the face cracks. Then the cards turn, the look gets its own full screen, and a
     summary. Click / Enter moves on, S skips, Esc skips then closes.
     Rates (RULES, demo 168's sample numbers): the look 2.5%, +6% a wish from the 30th without it, sure on the 40th; a keepsake
     17.5%, at least one every 10 wishes; Red Thread (1-3) the rest. A look she already has becomes 15 Red Thread, a keepsake 3.
   - The Thread Box: looks and keepsakes from wishes that have ended, 30 / 5 Red Thread each. The only way back for a missed look.
   - From Solstice: the looks she owned in Solstice (import.js), view only: they are drawn on her Solstice model.
   Save: S.gacha.cos.eqxw = { v, pulls, pity, kp, thread, red } (wish count, wishes since the look, since a keepsake, Red
   Thread, the Red Hour dress setting); owned ids in cos.own (eqx-look-… / eqx-kp-…), the worn look in cos.on['eqx-look:solar'].
   New Game+ keeps cos.own (core.js newGamePlus), so owned looks and keepsakes carry; since Dec 23 2026 (Kat's pick) config.js
   ngCarry keeps cos.eqxw too (the wish's count, pity and Red Thread) and the Velvet Plumes.
   Earned looks (FemcEqxLooks.EARNED) show in the rail with how to earn them; earnCheck() runs as the page opens.
   API window.FemcEqxWardrobe: html(), wire(body, rerender), plate() (the menu screen's Wish plate), RULES, state(), wish(n)
   (rolls without the animation, for tests), openWish(). */
(function () {
  'use strict';
  const W = window, CFG = W.FEMC_GAME_CONFIG;
  if (!CFG || CFG.id !== 'equinox' || W.FemcEqxWardrobe) return;
  const LK = () => W.FemcEqxLooks, G = () => W.FemcGame, C = () => W.FemcCosmetics;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const RULES = { cost: 2, S: .025, K: .175, soft: 30, hard: 40, step: .06, kEvery: 10, dupS: 15, dupK: 3, boxS: 30, boxK: 5 };
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const ROMAN = ['0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV'];
  const RV = 'assets/femc/equinox/battle/art/revamp/';
  const still = () => (W.matchMedia && W.matchMedia('(prefers-reduced-motion: reduce)').matches) || document.documentElement.classList.contains('eqx-still');
  const sfx = n => { try { G().sfx(n); } catch (e) {} };
  const save = () => { try { G().save(); } catch (e) {} };

  /* ── State ── */
  function ws() {
    const c = C().cs(), f = { v: 1, pulls: 0, pity: 0, kp: 0, thread: 0, red: true };
    if (!c.eqxw || typeof c.eqxw !== 'object') c.eqxw = {};
    const w = c.eqxw; Object.keys(f).forEach(k => { if (typeof w[k] !== typeof f[k]) w[k] = f[k]; });
    return w;
  }
  const owns = id => LK().owns(id);
  const plumes = () => { try { return W.FemcGacha.gs().plumes || 0; } catch (e) { return 0; } };
  const month = () => { try { return G().dayInfo().date.getMonth() + 1; } catch (e) { return 4; } };
  const yi = m => (m + 8) % 12;   // the school year: April = 0 … March = 11
  const wishes = () => LK().all().filter(L => L.month).sort((a, b) => yi(a.month) - yi(b.month));
  function openWish() {
    const ws_ = wishes(), m = yi(month());
    let o = null; ws_.forEach(L => { if (yi(L.month) <= m) o = L; });
    return o || null;
  }
  function endsText(L) {
    const n = wishes().find(x => yi(x.month) > yi(L.month)), cur = month();
    if (n) return `Until ${MONTHS[n.month - 1]} 1`;
    return L.month === cur ? `Until ${MONTHS[cur % 12]} 1, or the next wish` : 'Held over until the next wish';
  }
  const pastWishes = () => { const o = openWish(); return wishes().filter(L => o && yi(L.month) < yi(o.month)); };
  const pick = a => a[Math.floor(Math.random() * a.length)];
  function roll(L) {
    const w = ws(), lk = LK(); w.pulls++; w.pity++; w.kp++;
    const x = Math.random(), p = w.pity >= RULES.hard ? 1 : RULES.S + Math.max(0, w.pity - RULES.soft + 1) * RULES.step;
    if (x < p) { w.pity = 0; w.kp = 0; const dup = owns(L.id); if (dup) w.thread += RULES.dupS; else lk.grant(L.id); return { t: 'S', look: L, dup, name: L.name }; }
    if (w.kp >= RULES.kEvery || x < p + RULES.K) {
      w.kp = 0; const k = pick(L.keep), dup = owns(k.id);
      if (dup) w.thread += RULES.dupK; else lk.grant(k.id);
      return { t: 'K', keep: k, look: L, dup, name: k.name };
    }
    const n = 1 + Math.floor(Math.random() * 3); w.thread += n; return { t: 'T', n, name: `Red Thread ×${n}` };
  }
  function wish(n) {
    const L = openWish(); if (!L || plumes() < RULES.cost * n) return null;
    W.FemcGacha.gs().plumes -= RULES.cost * n;
    const list = []; for (let i = 0; i < n; i++) list.push(roll(L));
    save(); return list;
  }

  /* ── Pictures ── */
  const OWN = 'own';
  // Dec 28: looks with only their showcase drawn (FemcEqxLooks.soon(), e.g. The Examined) close the rail as "art coming": the
  // showcase stands in for every pose, no Wear / Try it on, one "Art coming" piece plus keepsakes.
  const looks = () => [OWN].concat(LK().all(), LK().soon ? LK().soon() : []);
  const isOwn = L => L === OWN;
  const isSoon = L => !isOwn(L) && !!L && !LK().art(L.slug);
  const ownHd = p => { const o = LK().own; return `${o.dir}${p}.webp?v=${o.v}`; };
  const poses = L => isOwn(L) ? LK().own.poses.slice() : Object.keys((LK().art(L.slug) || {}).hd || {});
  const hdSrc = (L, p) => isOwn(L) ? ownHd(p) : isSoon(L) ? LK().showcase(L) : LK().hd(L, p);
  const figOf = (L, p) => isOwn(L) ? LK().own.fig : isSoon(L) ? L.preview : LK().fig(L, p);
  const nameOf = L => (isOwn(L) ? 'Her Own Clothes' : L.name);
  function faceImg(L) {
    const f = figOf(L, 'arms-crossed'), X = 64 / f[2], w = X * f[0];
    return `<img src="${esc(hdSrc(L, poses(L).includes('arms-crossed') ? 'arms-crossed' : poses(L)[0]))}" alt="" style="height:${X.toFixed(1)}%;width:${w.toFixed(1)}%;left:${(50 - f[3] * w).toFixed(1)}%;top:${(16 - f[1] * X).toFixed(1)}%">`;
  }
  function ransom(s) {
    let n = 0; const K = ['a', 'b', 'c', 'a', 'e', 'b', 'a', 'c'];
    return s.split(' ').map(wd => '<span class="wd" aria-hidden="true">' + wd.split('').map(ch => { const k = n++; return `<span class="rn ${K[(k * 5 + s.length) % 8]}" style="--d:${k};--r:${((k * 37) % 11) - 5}deg;--y:${((((k * 13) % 5) - 2) * .1).toFixed(1)}em">${esc(ch)}</span>`; }).join('') + '</span>').join('');
  }
  function pieces(L) {
    const lk = LK(), v = lk.v;
    if (isOwn(L)) {
      return [['poses', 'Poses', `<img class="top" src="${esc(ownHd('peace'))}" alt="">`], ['battle', 'Battle', `<img class="top" src="${RV}fighters/solar/idle-0.webp" alt="">`],
        ['entrance', 'Entrance', `<img src="${RV}entrance/solar.webp" alt="">`], ['finish', 'Finish', `<img class="top" src="${RV}finish/solar.webp" alt="">`],
        ['theurgy', 'Theurgy', `<img src="${RV}theurgy/solar-char.webp" alt="">`], ['faces', 'Faces', `<img class="top" src="assets/femc/portraits/solar-equinox/neutral.webp?v=${W.FEMC_PORTRAIT_V || 1}" alt="">`],
        ['card', 'Party card', `<img class="top" src="assets/femc/equinox/art/partycard/solar.webp" alt="">`]];
    }
    if (isSoon(L)) return [['soon', 'Art coming', `<img class="top" src="${esc(lk.showcase(L))}" alt="">`]]
      .concat(L.keep.length ? [['keep', `Keepsakes · ${L.keep.filter(k => owns(k.id)).length}/${L.keep.length}`, `<span class="glyph">${L.keep.some(k => owns(k.id)) ? '✦' : '✧'}</span>`]] : []);
    const a = lk.art(L.slug) || {}, out = [['poses', `Poses · ${poses(L).length}`, `<img class="top" src="${esc(lk.hd(L, 'peace'))}" alt="">`],
      ['battle', 'Battle', `<img class="top" src="${esc(lk.frame(L, 'idle', 0))}" alt="">`]];
    if (a.entrance) out.push(['entrance', 'Entrance', `<img src="${RV}entrance/${a.key}.webp?v=${v}" alt="">`]);
    if (a.finish) out.push(['finish', 'Finish', `<img class="top" src="${RV}finish/${a.key}.webp?v=${v}" alt="">`]);
    if (a.theurgy) out.push(['theurgy', 'Theurgy', `<img src="${RV}theurgy/${a.key}-char.webp?v=${v}" alt="">`]);
    if ((a.faces || []).length) out.push(['faces', 'Faces', `<img class="top" src="${esc(lk.faceSrc(L, 'neutral'))}" alt="">`]);
    if (((LA().partycard || {}).cards || {})[a.key]) out.push(['card', 'Party card', `<img class="top" src="assets/femc/equinox/art/partycard/${a.key}.webp?v=${v}" alt="">`]);
    if (L.keep.length) out.push(['keep', `Keepsakes · ${L.keep.filter(k => owns(k.id)).length}/${L.keep.length}`, `<span class="glyph">${L.keep.some(k => owns(k.id)) ? '✦' : '✧'}</span>`]);
    return out;
  }
  const LA = () => W.EQX_LOOKS_ART || {};
  function howText(L) {
    if (isOwn(L)) return 'What she came back in.';
    if (L.month) {
      const o = openWish();
      if (o && o.id === L.id) return `The ${MONTHS[L.month - 1]} wish · open now`;
      if (o && yi(L.month) < yi(o.month)) return `The ${MONTHS[L.month - 1]} wish · now in the Thread Box (${RULES.boxS} Red Thread)`;
      return `The ${MONTHS[L.month - 1]} wish · opens in ${MONTHS[L.month - 1]}`;
    }
    return (L.how || 'Earned, not wished for.') + (isSoon(L) ? ' · Art coming' : '');
  }
  const kickOf = L => isOwn(L) ? 'Everyday' : L.month ? `${MONTHS[L.month - 1]} wish` : 'Earned';

  /* ── The page ── */
  let view = 'look', sel = null, root = null, poseT = 0, poseI = 0, cutTok = 0, toastT = 0, ov = null;
  const selLook = () => { const all = looks(); if (sel === OWN) return OWN; return all.find(L => L !== OWN && L.id === sel) || (LK().worn() || OWN); };
  function html() {
    try { LK().earnCheck(); } catch (e) {}
    if (sel == null) { const w = LK().worn(); sel = w ? w.id : OWN; }
    const box = pastWishes().length, shelf = solsticeLooks().length;
    const tabs = [['look', 'Wardrobe'], ['wish', 'The Wish'], ['box', 'Thread Box', box ? '' : null], ['shelf', 'From Solstice', shelf ? String(shelf) : null]]
      .filter(t => t[2] !== null || t[0] === 'look' || t[0] === 'wish' || t[0] === 'box')
      .map(t => `<button type="button" data-ew-view="${t[0]}" class="${view === t[0] ? 'on' : ''}" aria-pressed="${view === t[0]}">${t[1]}${t[2] ? `<i>${esc(t[2])}</i>` : ''}</button>`).join('');
    return `<div class="eqx-wd" data-ew="${view}" tabindex="-1"><nav class="eqx-wd-views" aria-label="Wardrobe views">${tabs}</nav>${body()}<div class="eqx-wd-toast" role="status" aria-live="polite"></div></div>`;
  }
  function body() {
    if (view === 'wish') return wishHtml();
    if (view === 'box') return boxHtml();
    if (view === 'shelf') return shelfHtml();
    return lookHtml();
  }
  function lookHtml() {
    const L = selLook(), lk = LK(), worn = lk.worn(), wornIt = isOwn(L) ? !worn : worn && worn.id === L.id, have = isOwn(L) || owns(L.id);
    const ghostA = (nameOf(L) + ' · ').repeat(4), ghostB = ((have ? 'Yours' : 'Not yet') + ' · ' + kickOf(L) + ' · ').repeat(3);
    const ps = poses(L), p0 = ps.includes('arms-crossed') ? 'arms-crossed' : ps[0];
    const rail = looks().map((x, k) => {
      const own = isOwn(x) || owns(x.id), wn = isOwn(x) ? !worn : worn && worn.id === x.id, s = isOwn(x) ? sel === OWN : sel === x.id;
      return `<button type="button" class="eqx-wd-ri${s ? ' sel' : ''}${own ? '' : ' not'}${wn ? ' worn' : ''}" style="--k:${k}" data-ew-look="${isOwn(x) ? OWN : esc(x.id)}" aria-pressed="${s}">
        <span class="no">${ROMAN[k] || k}</span><span class="cam">${faceImg(x)}</span><span class="nm">${esc(nameOf(x))}<small>${esc(own ? kickOf(x) : (isSoon(x) ? 'Art coming · ' : 'Not yet · ') + kickOf(x))}</small></span><span class="wear">Wearing</span></button>`;
    }).join('');
    const ex = pieces(L).map((p, i) => `<button type="button" class="eqx-wd-ex" style="--d:${i}" data-ew-piece="${p[0]}"><span class="th">${p[2]}</span><b>${esc(p[1])}</b></button>`).join('');
    const w = ws(), scn = lk.facesOn();
    return `<div class="eqx-wd-bg"><i class="rays"></i><div class="ghost" aria-hidden="true"><span>${esc(ghostA + ghostA)}</span><span>${esc(ghostB + ghostB)}</span></div><i class="plate"></i><i class="plate r"></i></div>
      <div class="eqx-wd-stand${have ? '' : ' not'}"><img class="pz on" alt="${esc(nameOf(L))}" src="${esc(hdSrc(L, p0))}" data-pose="${esc(p0)}"><img class="pz" alt=""><i class="veil"></i>
        <span class="lock">Not yet<small>${esc(howText(L))}</small></span></div>
      <div class="eqx-wd-info"><span class="kick">${esc(kickOf(L))}</span><h2 aria-label="${esc(nameOf(L))}">${ransom(nameOf(L))}</h2>
        <span class="from">${esc(howText(L))}</span>${isOwn(L) ? '<p>Her own Equinox clothes: the uniform, the ribbon and the glove. Every screen shows these when no look is on.</p>' : `<p>${esc(L.line)}</p>`}<br>
        <span class="state${wornIt ? '' : ' off'}">${wornIt ? 'Wearing' : have ? 'Hers' : 'Not yet'}</span></div>
      <div class="eqx-wd-extras">${ex}</div>
      <div class="eqx-wd-acts">
        <button type="button" data-ew-act="wear"${wornIt || !have ? ' disabled' : ''}><kbd>↵</kbd>${isOwn(L) ? (wornIt ? 'Wearing' : 'Take it off') : wornIt ? 'Wearing' : 'Wear'}</button>
        ${isOwn(L) || isSoon(L) ? '' : '<button type="button" data-ew-act="try"><kbd>T</kbd>Try it on</button>'}
        <button type="button" data-ew-act="pose"><kbd>P</kbd>Strike a pose</button>
        <button type="button" class="small" data-ew-act="red" aria-pressed="${w.red !== false}">Red Hour dress: ${w.red !== false ? 'On' : 'Off'}</button>
        <button type="button" class="small" data-ew-act="scenes" aria-pressed="${scn}">In scenes: ${scn ? 'On' : 'Off'}</button>
      </div>
      <div class="eqx-wd-rail" role="group" aria-label="Looks">${rail}<p class="note">One wish a month, one look in each. A look you missed comes back only through the Thread Box. In the Red Hour her look turns red.</p></div>
      <div class="eqx-wd-cut" aria-hidden="true"><b></b></div>`;
  }
  function wishHtml() {
    const L = openWish(), w = ws();
    if (!L) return '<div class="eqx-wsh"><p class="none">No wish is open yet.</p></div>';
    const hard = RULES.hard, seg = 2 * Math.PI * 46 / hard; let ring = '';
    for (let i = 0; i < hard; i++) ring += `<circle class="sg${i < w.pity ? (i >= RULES.soft - 1 ? ' soft on' : ' on') : ''}" r="46" cx="50" cy="50" stroke-dasharray="${(seg * .78).toFixed(2)} ${(2 * Math.PI * 46).toFixed(2)}" stroke-dashoffset="${(-seg * i).toFixed(2)}"/>`;
    const left = hard - w.pity, kl = RULES.kEvery - w.kp, have = owns(L.id), n1 = plumes() >= RULES.cost, n10 = plumes() >= RULES.cost * 10;
    let li = 0; const letters = L.name.split('').map(c => (c === ' ' ? ' ' : `<span style="--i:${li++}">${esc(c)}</span>`)).join('');
    const ps = poses(L);
    return `<div class="eqx-wsh"><i class="sbg" style="background-image:url('assets/femc/bg/eqx-velvetroom.webp')"></i><span class="ghost" aria-hidden="true">${esc(L.ghost || L.name)}</span>
      <img class="art a on" src="${esc(LK().showcase(L))}" alt=""><img class="art b" alt="" data-poses="${esc(ps.join(','))}">
      <div class="plate"><span class="kick">The ${esc(MONTHS[L.month - 1])} wish · one look</span><h2 aria-label="${esc(L.name)}">${letters}</h2><span class="ends">${esc(endsText(L))}${have ? ' · Hers already' : ''}</span>
        <p>${esc(L.line)}</p><div class="keepl"><em>Keepsakes</em>${L.keep.map(k => `<span class="${owns(k.id) ? 'got' : ''}">${esc(k.name)}</span>`).join('')}</div></div>
      <div class="side"><div class="ring" aria-label="${w.pity} of ${hard} wishes toward the look"><svg viewBox="0 0 100 100" aria-hidden="true">${ring}</svg><b>${left}<small>to midnight</small></b></div>
        <p class="pityl">${w.pity >= RULES.soft - 1 ? 'The clock is <b>close to midnight</b>: the look gets likelier every wish now.' : `A keepsake or better within <b>${kl}</b>. The look is sure within <b>${left}</b>.`}</p>
        <div class="wallet"><span>Velvet Plumes<b>${plumes()}</b></span><span>Red Thread<b>${w.thread}</b></span></div>
        <div class="btns"><button type="button" class="eqx-btn" data-ew-wish="1"${n1 ? '' : ' disabled'}>Wish ×1<small>${RULES.cost} Velvet Plumes</small></button>
          <button type="button" class="eqx-btn ten" data-ew-wish="10"${n10 ? '' : ' disabled'}>Wish ×10<small>${RULES.cost * 10} Plumes · a keepsake or better</small></button></div>
        <button type="button" class="rulesb" data-ew-rules>Rates &amp; rules</button></div></div>`;
  }
  function rulesHtml() {
    const L = openWish();
    return `<div class="rules" role="dialog" aria-label="Rates and rules"><button type="button" class="x" data-ew-rules-x aria-label="Close">×</button><h3>Rates &amp; rules</h3>
      <table><tr><td><b>The look</b></td><td>${(RULES.S * 100).toFixed(1)}%</td><td>${esc(L ? L.name : '')}. Always this wish's own look.</td></tr>
      <tr><td><b>Keepsake</b></td><td>${(RULES.K * 100).toFixed(1)}%</td><td>${esc(L ? L.keep.map(k => k.name).join(', ') : '')}.</td></tr>
      <tr><td><b>Red Thread</b></td><td>the rest</td><td>1 to 3 Red Thread.</td></tr></table>
      <ul><li><b>Midnight:</b> from the ${RULES.soft}th wish without the look, the chance climbs ${RULES.step * 100}% a wish; the ${RULES.hard}th is always the look. A keepsake or better at least every ${RULES.kEvery} wishes, so a ×10 always has one. The count carries from wish to wish.</li>
      <li><b>Repeats:</b> a look she already has becomes ${RULES.dupS} Red Thread; a keepsake, ${RULES.dupK}.</li>
      <li><b>The Thread Box:</b> ${RULES.boxS} Red Thread buys a look from a wish that has ended; ${RULES.boxK} buys a keepsake. Nothing is gone for good.</li>
      <li><b>Cost:</b> ${RULES.cost} Velvet Plumes a wish. Plumes come from the Well, full moons, Elizabeth's requests and the Compendium, as always.</li>
      <li>Looks change only how she looks. Never stats.</li></ul></div>`;
  }
  function boxHtml() {
    const w = ws(), past = pastWishes();
    const items = [];
    past.forEach(L => {
      items.push({ id: L.id, name: L.name, cost: RULES.boxS, own: owns(L.id), pic: `<img src="${esc(LK().showcase(L))}" alt="">`, from: `The ${MONTHS[L.month - 1]} wish · a look` });
      L.keep.forEach(k => items.push({ id: k.id, name: k.name, cost: RULES.boxK, own: owns(k.id), pic: '<span class="glyph">✦</span>', from: `${L.name} · a keepsake` }));
    });
    const grid = items.length ? items.map(x => `<div class="eqx-wd-parcel${x.own ? ' owned' : ''}"><span class="pic">${x.pic}</span><span class="tag">${x.own ? 'Hers' : x.cost + ' ✂'}</span><b>${esc(x.name)}</b><small>${esc(x.from)}</small>
      ${x.own ? '' : `<button type="button" class="eqx-btn" data-ew-buy="${esc(x.id)}"${w.thread >= x.cost ? '' : ' disabled'}>Take it · ${x.cost} Red Thread</button>`}</div>`).join('') : '<p>Nothing here yet. When a wish ends, what she didn\'t get waits here.</p>';
    return `<div class="eqx-wd-bg"><i class="rays"></i></div><div class="eqx-wd-shelf"><h3>The Thread Box</h3><p>Lost property, tagged and tied with red thread. Red Thread comes from wishes and repeats. You have <b>${w.thread}</b>.</p><div class="grid">${grid}</div></div>`;
  }
  function solsticeLooks() {
    const c = C(); if (!c) return [];
    return c.cs().own.map(id => c.byId(id)).filter(x => x && x.kind === 'skin' && !/^eqx-/.test(x.id) && !x.retired);
  }
  function shelfHtml() {
    const c = C(), list = solsticeLooks(), got = c.cs().got || {};
    const whoName = w => (w === 'solar' ? 'Solar' : ((G().LINKS || {})[w] || {}).short || w);
    const grid = list.length ? list.map(x => {
      const hd = c.hdOf && c.hdOf(x), src = hd ? hd.src(hd.pick) : c.ready(x) ? `assets/femc/game/art/skins/${x.id}/${x.who}-pose-0.webp` : '';
      return `<div class="eqx-wd-parcel"><span class="pic">${src ? `<img src="${esc(src)}" alt="" loading="lazy">` : '<span class="glyph">✧</span>'}</span><span class="tag">Solstice</span><b>${esc(x.name)}</b><small>${esc(whoName(x.who || 'solar'))}${got[x.id] != null ? ' · kept since Solstice' : ''}</small></div>`;
    }).join('') : '<p>No Solstice looks came over with this save.</p>';
    return `<div class="eqx-wd-bg"><i class="rays"></i></div><div class="eqx-wd-shelf"><h3>From Solstice</h3><p>Every look she owned in Solstice, kept safe. They're drawn on her Solstice self, so they can't be worn here: <b>view only</b>.</p><div class="grid">${grid}</div></div>`;
  }

  /* ── Wiring ── */
  function fit() {
    if (!root || !root.isConnected) return;
    const r = root.getBoundingClientRect(), h = Math.max(420, Math.min(1000, W.innerHeight - r.top - 64));
    root.style.setProperty('--eqx-wd-h', h + 'px');
  }
  function toast(t) { const el = root && root.querySelector('.eqx-wd-toast'); if (!el) return; el.textContent = t; el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), 2600); }
  function paint(cut) {
    if (!root) return;
    const keep = root.querySelector('.eqx-wd-toast'), msg = keep && keep.classList.contains('on') ? keep.textContent : '';
    const wrap = document.createElement('div'); wrap.innerHTML = html(); const nu = wrap.firstElementChild;
    nu.style.setProperty('--eqx-wd-h', root.style.getPropertyValue('--eqx-wd-h'));
    root.replaceWith(nu); root = nu; bind();
    if (msg) toast(msg);
    if (cut && !still()) { root.classList.add('c-in'); setTimeout(() => root && root.classList.remove('c-in'), 600); }
  }
  function startPoses() {
    clearInterval(poseT); poseI = 0;
    if (view !== 'look' && view !== 'wish') return;
    const tok = root;
    poseT = setInterval(() => {
      if (!tok.isConnected || tok !== root) { clearInterval(poseT); return; }
      if (ov || document.hidden) return;
      if (view === 'look') turnPose(); else turnWish();
    }, view === 'wish' ? 3600 : 3000);
  }
  function turnPose(force) {
    const L = selLook(), ps = poses(L); if (!ps.length || !root) return;
    const st = root.querySelector('.eqx-wd-stand'); if (!st) return;
    const a = st.querySelector('.pz.on'), b = st.querySelector('.pz:not(.on)');
    poseI = (poseI + 1) % ps.length; let p = ps[poseI]; if (a && a.dataset.pose === p) { poseI = (poseI + 1) % ps.length; p = ps[poseI]; }
    b.onload = () => { b.classList.add('from'); void b.offsetWidth; b.classList.add('on'); b.classList.remove('from'); a.classList.remove('on'); };
    b.src = hdSrc(L, p); b.dataset.pose = p; b.alt = a.alt; a.alt = '';
    if (force && !still()) { const bg = root.querySelector('.eqx-wd-bg'); bg.classList.remove('kick'); void bg.offsetWidth; bg.classList.add('kick'); }
  }
  function turnWish() {
    const L = openWish(); if (!L || !root) return;
    const a = root.querySelector('.eqx-wsh .art.on'), b = root.querySelector('.eqx-wsh .art:not(.on)'); if (!a || !b) return;
    const ps = poses(L).filter(p => p !== 'jump'); poseI = (poseI + 1) % (ps.length + 1);
    b.onload = () => { b.classList.add('on'); a.classList.remove('on'); };
    b.src = poseI === ps.length ? LK().showcase(L) : LK().hd(L, ps[poseI]);
  }
  function go(id) {
    if (id === sel) return;
    sel = id; poseI = 0; sfx('femc-hover');
    if (still()) { paint(); return; }
    const tok = ++cutTok, cut = root.querySelector('.eqx-wd-cut'), L = selLook();
    if (cut) { cut.querySelector('b').textContent = nameOf(L); cut.classList.remove('on'); void cut.offsetWidth; cut.classList.add('on'); }
    root.classList.add('c-out');
    setTimeout(() => { if (tok === cutTok) { paint(true); const b = root.querySelector('.eqx-wd-ri.sel'); if (b) b.focus({ preventScroll: true }); } }, 200);
  }
  function step(d) { const all = looks(), i = all.findIndex(L => (isOwn(L) ? sel === OWN : L.id === sel)); const n = all[(i + d + all.length) % all.length]; go(isOwn(n) ? OWN : n.id); }
  function act(a) {
    const L = selLook(), lk = LK(), w = ws();
    if (a === 'wear') {
      if (isOwn(L)) { if (!lk.worn()) return; lk.wear(null); toast('Back in her own clothes.'); }
      else { if (!owns(L.id)) return; lk.wear(L.id); toast(`Solar wears ${L.name}: in fights, scenes, the menu and the evening.`); }
      sfx('femc-on'); paint();
    } else if (a === 'try') { if (!isOwn(L) && !isSoon(L)) tryOn(L); }
    else if (a === 'pose') turnPose(true);
    else if (a === 'red') { w.red = w.red === false; save(); paint(); toast(w.red ? 'The Red Hour dress is on: in fights her look turns red.' : 'The Red Hour dress is off: fights show the look as drawn.'); }
    else if (a === 'scenes') { const on = !lk.facesOn(); try { C().setPortraits(on, 'solar'); } catch (e) {} save(); paint(); toast(on ? 'Scenes, the menu and the evening show her look.' : 'Scenes, the menu and the evening show her own clothes; fights still show the look.'); }
  }
  function bind() {
    root.addEventListener('click', e => {
      const t = e.target.closest('button'); if (!t || !root.contains(t)) return;
      if (t.dataset.ewView) { if (view !== t.dataset.ewView) { view = t.dataset.ewView; sfx('femc-hover'); paint(); } return; }
      if (t.dataset.ewLook) return go(t.dataset.ewLook);
      if (t.dataset.ewAct) return act(t.dataset.ewAct);
      if (t.dataset.ewPiece) return big(selLook(), t.dataset.ewPiece);
      if (t.dataset.ewWish) return startWish(+t.dataset.ewWish);
      if (t.hasAttribute('data-ew-rules')) { const s = root.querySelector('.eqx-wsh'); if (s && !s.querySelector('.rules')) s.insertAdjacentHTML('beforeend', rulesHtml()); return; }
      if (t.hasAttribute('data-ew-rules-x')) { const r = root.querySelector('.rules'); if (r) r.remove(); return; }
      if (t.dataset.ewBuy) return buy(t.dataset.ewBuy);
    });
    root.addEventListener('keydown', e => {
      if (ov || e.altKey || e.ctrlKey || e.metaKey) return;
      if (view === 'wish' && e.key === 'Escape') { const r = root.querySelector('.rules'); if (r) { r.remove(); e.preventDefault(); e.stopPropagation(); } return; }
      if (view !== 'look') return;
      const k = e.key; let used = true;
      if (k === 'ArrowDown' || k === 'ArrowRight') step(1); else if (k === 'ArrowUp' || k === 'ArrowLeft') step(-1);
      else if ((k === 't' || k === 'T')) act('try'); else if (k === 'p' || k === 'P') act('pose');
      else if (k === 'Enter' && !(e.target.closest && e.target.closest('button'))) act('wear');
      else used = false;
      if (used) { e.preventDefault(); e.stopPropagation(); }
    });
    fit(); startPoses();
  }
  function wire(bodyEl) {
    root = bodyEl.querySelector('.eqx-wd'); if (!root) return;
    bind();
    if (!wire.r) { wire.r = 1; W.addEventListener('resize', fit); }
  }
  function buy(id) {
    const w = ws(), past = pastWishes();
    const L = past.find(x => x.id === id), k = !L && past.flatMap(x => x.keep).find(x => x.id === id), cost = L ? RULES.boxS : RULES.boxK;
    if ((!L && !k) || owns(id) || w.thread < cost) return;
    w.thread -= cost; LK().grant(id); save(); sfx('femc-on');
    paint(); toast(`${(L || k).name} is hers.`);
  }

  /* ── Overlays (inside the page, over the menu): one at a time; Esc closes, captured before the menu sees it ── */
  function overlay(cls, inner, onKey) {
    closeOv();
    const el = document.createElement('div'); el.className = 'eqx-wo ' + cls; el.setAttribute('role', 'dialog'); el.innerHTML = inner; root.appendChild(el);
    const back = document.activeElement;
    const key = e => {
      if (!el.isConnected) { W.removeEventListener('keydown', key, true); return; }
      if (onKey && onKey(e) === true) { e.preventDefault(); e.stopPropagation(); return; }
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closeOv(); }
    };
    W.addEventListener('keydown', key, true);
    ov = { el, key, timers: [], back };
    el.addEventListener('click', e => { if (e.target.closest('[data-x]')) closeOv(); });
    const x = el.querySelector('[data-x]'); if (x) x.focus({ preventScroll: true });
    return ov;
  }
  function closeOv() {
    if (!ov) return;
    ov.timers.forEach(clearTimeout); W.removeEventListener('keydown', ov.key, true);
    ov.el.remove(); const b = ov.back, after = ov.onClose; ov = null;
    if (after) after();
    if (b && b.isConnected) b.focus({ preventScroll: true });
    else if (root) { const f = root.querySelector('[data-ew-wish], .eqx-wd-ri.sel'); if (f) f.focus({ preventScroll: true }); }
  }
  const T = (fn, ms) => { if (ov) ov.timers.push(setTimeout(fn, ms)); };

  function big(L, kind) {
    const lk = LK(), a = isOwn(L) ? { key: 'solar' } : lk.art(L.slug) || {}, v = isOwn(L) ? 1 : lk.v, key = a.key;
    let inner = '', cap = nameOf(L);
    const fr = (s, n) => isOwn(L) ? `${RV}fighters/solar/${s}-${n}.webp` : lk.frame(L, s, n);
    if (kind === 'soon') inner = `<img src="${esc(lk.showcase(L))}" alt="">`;
    else if (kind === 'poses') inner = `<div class="sheet" style="grid-template-columns:repeat(${Math.min(9, poses(L).length)},1fr)">${poses(L).map(p => `<figure><img src="${esc(hdSrc(L, p))}" alt="" loading="lazy"><figcaption>${esc(p.replace(/-/g, ' '))}</figcaption></figure>`).join('')}</div>`;
    else if (kind === 'battle') inner = `<div class="sheet" style="grid-template-columns:repeat(6,1fr)">${[['idle', 0, 'Ready'], ['attack', 3, 'Attack'], ['persona', 3, 'Persona'], ['moves', 2, 'Moves'], ['commands', 1, 'Guard'], ['hurt', 1, 'Hurt']].map(f => `<figure><img src="${esc(fr(f[0], f[1]))}" alt=""><figcaption>${f[2]}</figcaption></figure>`).join('')}</div>`;
    else if (kind === 'entrance') inner = `<img class="card" src="${RV}entrance/${key}.webp?v=${v}" alt="">`;
    else if (kind === 'finish') inner = `<img src="${RV}finish/${key}.webp?v=${v}" alt="">`;
    else if (kind === 'theurgy') inner = `<img src="${RV}theurgy/${key}-char.webp?v=${v}" alt="">`;
    else if (kind === 'card') inner = `<img src="assets/femc/equinox/art/partycard/${key}.webp?v=${v}" alt="">`;
    else if (kind === 'faces') {
      const fs = isOwn(L) ? ['neutral', 'happy', 'sad', 'serious', 'surprised', 'flustered'] : a.faces || [];
      inner = `<div class="sheet" style="grid-template-columns:repeat(${fs.length},1fr)">${fs.map(f => `<figure><img src="${esc(isOwn(L) ? `assets/femc/portraits/solar-equinox/${f}.webp?v=${W.FEMC_PORTRAIT_V || 1}` : lk.faceSrc(L, f))}" alt=""><figcaption>${f}</figcaption></figure>`).join('')}</div>`;
    } else if (kind === 'keep') { cap = `${nameOf(L)} · keepsakes`; inner = `<div class="keep">${L.keep.map(k => owns(k.id) ? `<div><i>✦</i><b>${esc(k.name)}</b><p>${esc(k.line)}</p></div>` : `<div class="no"><i>✧</i><b>Not yet</b><p>${L.month ? `A keepsake from the ${esc(MONTHS[L.month - 1])} wish.` : 'Comes with the look.'}</p></div>`).join('')}</div>`; }
    overlay('big', `<button type="button" class="x" data-x aria-label="Close">×</button><div class="in">${inner}</div><span class="cap">${esc(cap)}<small>${esc(kind === 'keep' ? 'Kept with her things' : kind.replace('card', 'party card'))}</small></span>`);
    sfx('femc-hover');
  }

  /* Try it on: the look through a fight, about 8 s (click or Enter skips to the end) */
  function tryOn(L) {
    const lk = LK(), a = lk.art(L.slug) || {}, v = lk.v, key = a.key, rm = still();
    const fr = (s, n) => lk.frame(L, s, n);
    const anim = a.anim ? [1, 2, 3, 4, 5].map(n => `${RV}finish/anim/${key}-${n}.webp?v=${v}`) : [`${RV}finish/${key}.webp?v=${v}`];
    const win = ['peace', 'cheer', 'arms-crossed'].find(p => poses(L).includes(p)) || poses(L)[0];
    const o = overlay('try', `<i class="arena"></i>${a.entrance ? `<img class="card16" alt="" src="${RV}entrance/${key}.webp?v=${v}">` : ''}<img class="fr" alt="">
      <div class="th">${a.theurgy ? `<img alt="" src="${RV}theurgy/${key}-char.webp?v=${v}">` : ''}</div><div class="fin"><b>${esc(L.name)}</b>${anim.map(s => `<img alt="" src="${esc(s)}">`).join('')}</div>
      <img class="hd" alt="" src="${esc(lk.hd(L, win))}"><i class="slash"></i><button type="button" class="x" data-x aria-label="Close">×</button>
      <span class="cap">Try it on<small>${esc(L.name)}${owns(L.id) ? '' : ' · not hers yet'}</small></span><span class="hint">Click to skip</span>
      <div class="end"><button type="button" class="eqx-btn" data-try-again>Replay</button><button type="button" class="eqx-btn" data-x>Done</button></div>`, e => {
        if (e.key === 'Enter' || e.key === ' ') { if (!o.el.classList.contains('done')) { finish(); return true; } }
      });
    const el = o.el, img = el.querySelector('.fr'), q = s => el.querySelector(s);
    [['idle', 8], ['attack', 8], ['persona', 9]].forEach(([s, n]) => { for (let i = 0; i < n; i++) { const p = new Image(); p.src = fr(s, i); } });
    const play = (s, list, ms, at) => list.forEach((n, i) => T(() => { img.src = fr(s, n); img.classList.add('on'); }, at + i * ms));
    const slash = () => { const s = q('.slash'); s.classList.remove('on'); void s.offsetWidth; s.classList.add('on'); sfx('femc-rez'); };
    function finish() {
      o.timers.forEach(clearTimeout); o.timers = [];
      ['.card16', '.th', '.fin'].forEach(s => { const x = q(s); if (x) x.classList.remove('on'); });
      img.classList.remove('on'); q('.hd').classList.add('on'); el.classList.add('done'); const r = q('[data-try-again]'); if (r) r.focus({ preventScroll: true });
    }
    function run() {
      el.classList.remove('done'); q('.hd').classList.remove('on'); img.classList.remove('on');
      if (rm) { finish(); return; }
      let t = 0;
      if (a.entrance) { T(() => { q('.card16').classList.add('on'); sfx('femc-rez'); }, 0); T(() => q('.card16').classList.remove('on'), 1300); t = 1400; }
      for (let k = 0; k < 2; k++) play('idle', [0, 1, 2, 3, 4, 5, 6, 7], 255, t + k * 2040); t += 2000;
      play('attack', [0, 6, 1, 2, 7, 3, 4, 5], 100, t); T(slash, t + 300); t += 1000;
      play('persona', [0, 1, 2, 7, 3, 4, 8], 120, t); t += 900;
      if (a.theurgy) { T(() => { q('.th').classList.add('on'); sfx('femc-rez'); }, t); T(() => q('.th').classList.remove('on'), t + 1300); t += 1400; }
      T(() => { img.classList.remove('on'); q('.fin').classList.add('on'); slash(); }, t);
      const fi = el.querySelectorAll('.fin img'), seq = anim.length > 1 ? [[0, 0], [1, 130], [2, 290], [3, 1050], [4, 1500], [3, 1950]] : [[0, 0]];
      seq.forEach(([i, ms]) => T(() => { fi.forEach((x, j) => x.classList.toggle('on', j === i)); }, t + ms));
      t += 2600;
      T(finish, t);
    }
    el.addEventListener('click', e => {
      if (e.target.closest('[data-try-again]')) { run(); return; }
      if (e.target.closest('[data-x]')) return;
      if (!el.classList.contains('done')) finish();
    });
    run();
  }

  /* ── The pull: turn the clock ── */
  function startWish(n) {
    const L = openWish(); if (!L) return;
    if (plumes() < RULES.cost * n) { toast(`Needs ${RULES.cost * n} Velvet Plumes (you have ${plumes()}).`); return; }
    const list = wish(n); if (!list) return;
    pull(list, L, n);
  }
  function pull(list, L, n) {
    const best = list.some(p => p.t === 'S') ? 'S' : list.some(p => p.t === 'K') ? 'K' : 'T';
    let crk = ''; for (let i = 0; i < 9; i++) { let an = i / 9 * 6.283 + Math.random() * .4, x = 50, y = 50, d = 'M50 50'; for (let k = 0; k < 4; k++) { an += (Math.random() - .5) * .6; const l = 6 + Math.random() * 9; x += Math.cos(an) * l; y += Math.sin(an) * l; d += `L${x.toFixed(1)} ${y.toFixed(1)}`; } crk += `<path d="${d}"/>`; }
    const o = overlay('pull', `<div class="sw"><div class="clk"><img src="assets/femc/equinox/art/clockface.webp" alt=""><i class="glow"></i><svg class="wind" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="49"/></svg>
        <i class="hand hh"></i><i class="hand hm"></i><i class="pin"></i><div class="marks"></div><svg class="crack" viewBox="0 0 100 100" aria-hidden="true">${crk}</svg></div><div class="rings"><i></i><i></i><i></i></div></div>
      <div class="cards${n === 1 ? ' one' : ''}"></div><div class="show"></div><i class="flash"></i>
      <p class="hintb">Hold to turn the clock<small>Press and hold (or hold Space), let go when the ring is full</small></p>
      <button type="button" class="skip" data-skip>Skip ›</button><button type="button" class="x" data-x aria-label="Close">×</button>
      <div class="sum"><p></p><div><button type="button" class="eqx-btn" data-again="1">Wish ×1</button><button type="button" class="eqx-btn" data-again="10">Wish ×10</button><button type="button" class="eqx-btn" data-x>Done</button></div></div>`, e => {
        if (e.key === 's' || e.key === 'S') { skip(); return true; }
        if (e.key === 'Escape') { if (P.stage !== 'done') { skip(); return true; } return false; }
        if ((e.key === ' ' || e.key === 'Enter') && P.stage === 'wind') { if (!e.repeat) hold(true); return true; }
        if ((e.key === 'Enter' || e.key === ' ') && P.stage === 'show') { P.next && P.next(); return true; }
        return false;
      });
    const el = o.el, q = s => el.querySelector(s), clk = q('.clk'), hm = q('.hm'), hh = q('.hh'), wind = q('.wind circle');
    const P = { stage: 'wind', prog: 0, holding: false, raf: 0, last: 0, next: null };
    const keyUp = e => { if ((e.key === ' ' || e.key === 'Enter') && P.stage === 'wind') hold(false); };
    W.addEventListener('keyup', keyUp, true);
    const flash = () => { if (still()) return; const f = q('.flash'); f.classList.remove('on'); void f.offsetWidth; f.classList.add('on'); };
    const shake = () => { if (still()) return; const s = q('.sw'); s.classList.remove('shake'); void s.offsetWidth; s.classList.add('shake'); };
    const setHands = (m, h) => { hm.style.transform = `rotate(${m}deg)`; hh.style.transform = `rotate(${h}deg)`; };
    setHands(0, 0);
    function tick(now) {
      if (!el.isConnected || P.stage !== 'wind') return;
      const dt = Math.min(64, now - (P.last || now)); P.last = now;
      P.prog = Math.max(0, Math.min(1, P.prog + (P.holding ? dt / 1100 : -dt / 1600)));
      wind.style.strokeDashoffset = (307.9 * (1 - P.prog)).toFixed(1); setHands(P.prog * 300, P.prog * 25);
      if (P.prog >= 1) { release(); return; }
      if (P.holding || P.prog > 0) P.raf = requestAnimationFrame(tick); else P.raf = 0;
    }
    function hold(on) { if (P.stage !== 'wind') return; P.holding = on; if (on) { sfx('femc-hover'); if (!P.raf) { P.last = 0; P.raf = requestAnimationFrame(tick); } } }
    q('.sw').addEventListener('pointerdown', e => { if (P.stage === 'wind') { e.preventDefault(); hold(true); } });
    const up = () => hold(false); W.addEventListener('pointerup', up);
    const cleanup = () => { W.removeEventListener('pointerup', up); W.removeEventListener('keyup', keyUp, true); cancelAnimationFrame(P.raf); };
    o.el.addEventListener('click', e => {
      if (e.target.closest('[data-skip]')) { skip(); return; }
      const ag = e.target.closest('[data-again]'); if (ag) { const k = +ag.dataset.again; closeOv(); startWish(k); return; }
      if (e.target.closest('[data-x]')) return;
      if (P.stage === 'show' && P.next) P.next();
    });
    o.onClose = () => { cleanup(); paint(); };   // the wallet, pity ring and keepsakes redraw
    if (still()) { T(() => release(), 50); }
    function release() {
      P.stage = 'spin'; P.holding = false; cancelAnimationFrame(P.raf); q('.hintb').innerHTML = ''; wind.style.strokeDashoffset = 0;
      hm.style.transition = hh.style.transition = 'transform 1.6s cubic-bezier(.2,.8,.3,1)';
      if (list.length === 1) {
        const p = list[0];
        if (p.t === 'S') {
          setHands(360 * 2 + 354, 359); sfx('femc-text');
          T(() => { q('.hintb').innerHTML = '11:59'; }, 1500);
          T(() => { hm.style.transition = hh.style.transition = 'transform .12s cubic-bezier(.3,1.9,.45,1)'; setHands(360 * 3, 360); q('.hintb').innerHTML = ''; clk.classList.add('t-S', 'struck'); q('.rings').classList.add('on'); flash(); shake(); sfx('femc-rez'); }, 2500);
          T(reveal, 3700);
        } else {
          const h = 1 + Math.floor(Math.random() * 11); setHands(360 * 2 + h * 30, h * 30); sfx('femc-text');
          T(() => { if (p.t === 'K') { clk.classList.add('t-K'); sfx('femc-rez'); } }, 1500);
          T(reveal, p.t === 'K' ? 2400 : 1900);
        }
      } else {
        hm.style.transition = hh.style.transition = 'transform .26s cubic-bezier(.3,1.9,.45,1)';
        list.forEach((p, i) => T(() => {
          const h = p.t === 'S' ? 12 : 1 + Math.floor(Math.random() * 11); setHands(360 * (i + 1) + h * 30, h * 30 + i * 30);
          q('.marks').insertAdjacentHTML('beforeend', `<i class="${p.t}" style="--a:${h * 30}deg"></i>`); sfx(p.t === 'T' ? 'femc-hover' : 'femc-text');
          if (p.t !== 'T') clk.classList.add('t-' + (p.t === 'S' || clk.classList.contains('t-S') ? 'S' : 'K'));
          if (p.t === 'S') { clk.classList.add('struck'); q('.rings').classList.add('on'); flash(); shake(); }
        }, 200 + i * 300));
        T(reveal, 200 + list.length * 300 + (best === 'S' ? 1200 : 500));
      }
    }
    function face(p) {
      if (p.t === 'S') return `<img src="${esc(LK().showcase(p.look))}" alt=""><b>${esc(p.name)}</b><small>${p.dup ? `Hers already · +${RULES.dupS} Red Thread` : 'The look'}</small>`;
      if (p.t === 'K') return `<span class="g">✦</span><b>${esc(p.name)}</b><small>${p.dup ? `Kept already · +${RULES.dupK} Red Thread` : 'A keepsake'}</small>`;
      return `<span class="g">✂</span><b>Red Thread</b><small>×${p.n}</small>`;
    }
    function reveal() {
      P.stage = 'reveal'; hm.style.transition = hh.style.transition = '';
      q('.sw').style.opacity = '.18';
      const cards = q('.cards');
      cards.innerHTML = list.map((p, i) => `<div class="cd ${p.t}" style="--i:${i}"><div class="bk"><img src="assets/femc/equinox/art/clockface.webp" alt=""></div><div class="fc">${face(p)}</div>${(p.t !== 'T' && !p.dup) ? '<span class="new">NEW</span>' : ''}</div>`).join('');
      const cs = cards.querySelectorAll('.cd');
      let i = 0;
      (function next() {
        if (i >= cs.length) { T(done, 500); return; }
        const p = list[i], c = cs[i]; i++;
        T(() => {
          c.classList.add('flip'); sfx(p.t === 'T' ? 'femc-hover' : 'femc-rez');
          if (p.t === 'S') { flash(); T(() => showcase(p, next), 650); } else T(next, list.length > 1 ? 160 : 600);
        }, list.length > 1 ? 60 : 350);
      })();
    }
    function showcase(p, then) {
      P.stage = 'show'; const sh = q('.show'), L2 = p.look;
      sh.innerHTML = `<i class="rays"></i><img src="${esc(LK().showcase(L2))}" alt=""><div class="nm"><span class="kick">${p.dup ? 'Hers already' : 'Midnight'}</span><h2 aria-label="${esc(L2.name)}">${ransom(L2.name)}</h2><p>${esc(L2.line)}</p>
        <em>${p.dup ? `+${RULES.dupS} Red Thread` : 'Wear it from the Wardrobe'}</em></div>`;
      sh.classList.add('on'); sfx('femc-on');
      let gone = false; P.next = () => { if (gone) return; gone = true; P.next = null; sh.classList.remove('on'); P.stage = 'reveal'; then(); };
    }
    function done() {
      P.stage = 'done'; el.classList.add('done');
      const th = list.reduce((s, p) => s + (p.t === 'T' ? p.n : p.dup ? (p.t === 'S' ? RULES.dupS : RULES.dupK) : 0), 0);
      const got = list.filter(p => p.t !== 'T' && !p.dup).map(p => p.name);
      q('.sum p').innerHTML = (got.length ? `New: <b>${esc(got.join(', '))}</b>. ` : '') + `+${th} Red Thread (${ws().thread} in all) · Velvet Plumes ${plumes()}`;
      el.querySelectorAll('[data-again]').forEach(b => { b.disabled = plumes() < RULES.cost * +b.dataset.again; });
      const d = el.querySelector('.sum [data-x]'); if (d) d.focus({ preventScroll: true });
      sfx('femc-on');
    }
    function skip() {
      if (P.stage === 'done') return;
      o.timers.forEach(clearTimeout); o.timers = []; cancelAnimationFrame(P.raf);
      q('.show').classList.remove('on'); q('.hintb').innerHTML = ''; q('.sw').style.opacity = '.18';
      const cards = q('.cards');
      if (!cards.children.length) cards.innerHTML = list.map((p, i) => `<div class="cd ${p.t}" style="--i:${i}"><div class="bk"></div><div class="fc">${face(p)}</div>${(p.t !== 'T' && !p.dup) ? '<span class="new">NEW</span>' : ''}</div>`).join('');
      cards.querySelectorAll('.cd').forEach(c => c.classList.add('flip'));
      done();
    }
  }

  /* ── The menu screen's plate (menu.js boutiqueHtml) ── */
  function plate() {
    try {
      const L = openWish(); if (!L || G().S.epi) return '';
      return `<button type="button" class="g-fmh-bq" data-home-boutique><small>The Wish</small><b>${esc(L.name)}</b><span>Turn the clock · Velvet Plumes</span></button>`;
    } catch (e) { return ''; }
  }
  function show(v) { view = v === 'banner' ? 'wish' : v; }

  W.FemcEqxWardrobe = { html, wire, plate, show, RULES, openWish, wish, state: () => ({ view, sel, wish: Object.assign({}, ws()), open: (openWish() || {}).id || null, worn: LK().wornId(), overlay: ov ? ov.el.className : null }), close: closeOv };
})();
