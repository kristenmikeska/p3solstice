/* Persona 3: Equinox · skill tree demos 169-171 (Dec 5 2026). DESIGN MOCKUPS ONLY, not wired to the game.
   Shared by tree-clock.html (169), tree-thread.html (170) and tree-mirror.html (171). Each page loads, before this file, the
   game's own data and rules: equinox/config.js, battle/data.js, equinox/battle/fighters.js (Hanni, Yunjin, Hyein's orbits),
   battle/build.js, shadows.js, icons.js, engine.js, save.js and sun.js (only for its layout: FemcSun.pos / orbit, never drawn).
   window.SKT:
     SKT.sample(boot)       → { b, links }: the sample battle save (boot.late: later in the year), built by SAMPLE() below,
                              the same function the "In the game" iframe runs, so both views hold the same save.
     SKT.ctx(who, smp)      → a tree to draw: { who, solar, nodes [{ id, name, desc, cost, grp, kind, x, y, from [ids], ring, ray }],
                              groups, state(id), why(id), pts(), buy(id) → { ok, why, msg }, rank, max (party: MAX evolution) }.
                              Positions are the game's own (sun.js layout), in stage px from the centre. Party trees leave out
                              the late-game extras (Radiance, the second crown, duets).
     SKT.glyph(n, st)       → a small bone / red SVG for a node (skill, passive, stat, key, memory).
     SKT.face(id, expr)     → the Equinox portrait URL (config.js faces).
     SKT.stateWord(ctx, n)  → a plain-English state for Kat ("Yours", "Ready to unlock", "Opens at link rank 7"…).
     SKT.real(wrap, boot)   → "In the game": today's real Skills page in an iframe (REAL below: a copy of menu.js's skillsTab,
                              haenimView, partyView, kitHtml and the page frame, the same copy as demo 159's Before, with Hanni
                              added to the sample roster), on Equinox's stylesheets in the game page's order, config.js and
                              recolor.js (the blanket red), the engine, sun.js drawing the real sun / orbit, equinox/ui.js and
                              icons.js. Shown at 1440 px wide, scaled to the frame. .send(msg) talks to it ({ eq: 'sk', sk }).
   No audio. Nothing is saved. */
(function () {
  'use strict';
  /* The sample save, through the engine's own rules (save.js fresh / normalize, engine.js treeBuy / ptreeBuy): early = demo 159's
     (Solar Lv 11, links at ranks 3-4); late = Lv 50 and every link at rank 10, so the outer rings and crowns can be reached. */
  function SAMPLE(B, W) {
    const D = W.FEMC_BATTLE_DATA, E = W.FemcBattleEngine, BS = W.FemcBattleSave, late = !!(B && B.late);
    const r = (a, z) => (late ? z : a), LV = r(11, 50);
    const links = { haechan: { arcana: 'Universe', rank: r(4, 10), max: 15 }, minji: { arcana: 'Moon', rank: r(3, 10), max: 15 },
      jungwon: { arcana: 'Hierophant', rank: r(3, 10), max: 15 }, hanni: { arcana: 'Councillor', rank: r(3, 10), max: 10 } };
    let b = BS.fresh();
    b.lvl = LV; b.pts = (LV - D.progression.startLevel) * D.progression.pointsPerLevel; b.yen = 12480;
    b.party = ['haechan', 'minji', 'jungwon']; b.tactics = { haechan: 'free', minji: 'heal' };
    b.mem = { haechan: { lvl: LV }, minji: { lvl: r(10, 49) }, jungwon: { lvl: LV }, hanni: { lvl: r(10, 48) }, akihiko: { lvl: r(12, 50) }, yukari: { lvl: r(10, 48) } };
    b = BS.normalize(b);
    b.ranks = Object.assign(b.ranks || {}, { haechan: links.haechan.rank, minji: links.minji.rank, jungwon: links.jungwon.rank, hanni: links.hanni.rank });
    const frags = () => E.fragSet(b, []);
    for (let k = 0; k < 60 && b.pts > (late ? 24 : 3); k++) {
      const n = E.treeNodes().find(x => E.treeState(b, x.id, frags()) === 'avail' && x.cost <= b.pts - 3);
      if (!n || !E.treeBuy(b, n.id, frags()).ok) break;
    }
    ['haechan', 'minji', 'jungwon', 'hanni'].forEach(mid => {
      for (let k = 0; k < 20; k++) {
        const rk = links[mid].rank, n = E.ptreeNodes(mid).find(x => !x.rad && E.ptreeState(b, mid, x.id, rk) === 'avail' && x.cost <= E.ptreePts(b, mid) - (late ? 8 : 1));
        if (!n || !E.ptreeBuy(b, mid, n.id, rk).ok) break;
        if (E.kitFor(mid, b).pending.length) { E.forgetSkill(b, mid, E.kitFor(mid, b).pending[0]); break; }
      }
    });
    return { b, links };
  }

  /* ── "In the game": REAL runs inside the iframe (copied from menu-party.html, demo 159; see the header) ── */
  function REAL(B) {
    const W = window, D = W.FEMC_BATTLE_DATA, E = W.FemcBattleEngine, BS = W.FemcBattleSave, BLD = W.FemcBuild, CFG = W.FEMC_GAME_CONFIG || {};
    const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const yen = n => `¥${Math.round(n || 0).toLocaleString('en-US')}`;
    const AFF = { normal: '–', weak: 'Wk', resist: 'Rs', null: 'Nu', drain: 'Dr', repel: 'Rp' };
    const TABS = [['party', 'Party'], ['personas', 'Personas'], ['skills', 'Skills'], ['equip', 'Equipment'], ['cards', 'Cards'], ['items', 'Items'], ['collection', 'Collection'], ['wardrobe', 'Wardrobe'], ['links', 'Links'], ['bonds', 'Bonds'], ['status', 'Status'], ['calendar', 'Calendar'], ['journal', 'Journal'], ['album', 'Album'], ['theater', 'Theater'], ['index', 'Index'], ['tips', 'Tips'], ['compendium', 'Compendium']];
    const GROUPS = [['party', 'Party', ['party']], ['personas', 'Personas', ['personas']], ['skills', 'Skills', ['skills']], ['equip', 'Equipment', ['equip', 'cards']],
      ['items', 'Items', ['items', 'collection']], ['wardrobe', 'Wardrobe', ['wardrobe']], ['links', 'Links', ['links', 'bonds']], ['status', 'Status', ['status', 'calendar']],
      ['journal', 'Records', ['journal', 'album', 'theater', 'index', 'tips', 'compendium']]];
    const groupOf = k => GROUPS.find(g => g[2].includes(k)) || GROUPS[0];
    const TAB_ICONS = new Set(['party', 'personas', 'skills', 'cards', 'equip', 'items', 'collection', 'status', 'links', 'bonds', 'journal', 'album', 'theater', 'calendar', 'compendium']);
    const tabIco = k => (TAB_ICONS.has(k) ? `<img class="g-tab-ico" src="assets/femc/game/art/icons/${k}.webp?v=1" alt="" onerror="this.remove()">` : '');
    const HOME_TIP = { party: 'Check on everyone’s condition', personas: 'The Personas you carry', skills: 'Grow Haenim’s sun', cards: 'Your Revelation cards',
      equip: 'Weapons, armor and accessories', items: 'Use or look over your items', collection: 'Everything you’ve gathered', wardrobe: 'Change your look',
      status: 'Social stats at a glance', links: 'Look in on your bonds', bonds: 'What your bonds have taught you', journal: 'Requests and memory fragments',
      album: 'The memories you’ve kept', theater: 'Watch a scene again', calendar: 'The days ahead', tips: 'Every tip you’ve seen', index: 'People, places and words you’ve come across', compendium: 'Every Persona registered · opens in a new tab' };
    const GROUP_TIP = { equip: 'Weapons, armor, accessories and cards', items: 'Your bag and everything you’ve gathered', wardrobe: 'Change your look · the Boutique has new ones',
      links: 'Your bonds and what they’ve taught you', status: 'Social stats and the days ahead', journal: 'Requests, memories, replays, the Index and tips' };
    const homeTip = k => GROUP_TIP[k] || HOME_TIP[k] || '';
    const PAGE_GHOST = { party: 'Team', personas: 'Persona', skills: 'Skill', cards: 'Arcana', equip: 'Gear', items: 'Items', collection: 'Collect', wardrobe: 'Style',
      status: 'Status', bonds: 'Bonds', journal: 'Memory', album: 'Album', theater: 'Theater', calendar: 'Days', tips: 'Tips', index: 'Index' };
    // Sample day and wallet: Sunday 5/30/2010 (a day off), evening; the Dark Hour switch is the late slot.
    const DAY = { md: '5/30', day: 'Sun', type: 'off' }, WALLET = 12480, BANNERS = '2 banners';
    // The sample save and links: SAMPLE() below (shared with the demo's own new looks, so both views hold the same save).
    const ON_HAND = ['solar', 'haechan', 'minji', 'jungwon', 'hanni', 'akihiko', 'yukari'];
    const SMP = SAMPLE(B, W), LINKS = SMP.links;
    let b = SMP.b;
    const frags = () => E.fragSet(b, []);

    const S = { slot: B.dark ? 'late' : 'evening', yen: WALLET };
    const member = id => D.party.find(m => m.id === id);
    const roster = () => D.party.filter(m => ON_HAND.includes(m.id));
    const inParty = id => id === 'solar' || (b.party || []).includes(id);
    const lvOf = id => E.lvlOf(b, id);
    const unit = id => { try { return E.buildUnit(id, b, {}); } catch (e) { return null; } };
    const personaOf = id => D.personas[E.personaId(id, b)];
    const kitOf = id => E.kitFor(id, b);
    const rankOf = id => (LINKS[id] || {}).rank || 0;
    const elIcon = el => (W.FemcBattleArt ? W.FemcBattleArt.icon(el) : '');
    const skIcon = id => { const sk = D.skills[id] || {}; return sk.icon && W.FemcIcons ? W.FemcIcons.svg(sk.icon, null, 'bt-ico sk') : (elIcon(sk.el) || (W.FemcSun ? W.FemcSun.glyph({ fx: { learn: id } }, 'own') : '')); };
    const skillChips = ids => `<ul class="g-chips">${ids.map(id => { const s = D.skills[id]; return s ? `<li title="${esc(s.desc || '')}">${s.icon && W.FemcIcons ? W.FemcIcons.svg(s.icon, null, 'bt-ico sk') : elIcon(s.el)}<span>${esc(s.name)}</span></li>` : ''; }).join('')}</ul>`;
    const face = (id, f = 'neutral') => `<img src="assets/femc/portraits/${(CFG.faces || {})[id] || id}/${f}.webp" alt="" onerror="this.onerror=null;this.src=this.src.replace(/[^/]+\\.webp$/,'neutral.webp')">`;
    const bars = (id, u) => `<span class="g-pm-bars"><span class="g-bar hp"><small>HP</small><i style="--w:100%"></i><b>${u.maxHp}</b></span><span class="g-bar sp"><small>SP</small><i style="--w:100%"></i><b>${u.maxSp}</b></span></span>`;
    const tacticOf = id => (id === 'solar' ? 'direct' : ((b.tactics || {})[id] || 'direct'));
    const affChips = aff => `<div class="g-affs">${D.affinityOrder.map(x => { const a = aff[x] || 'normal'; return `<span class="g-aff ${a}" title="${esc(D.elements[x].name)}: ${a}">${elIcon(x)}<em>${AFF[a]}</em></span>`; }).join('')}</div>`;
    const toast = t => { try { parent.postMessage({ eqb: 'toast', t }, '*'); } catch (e) {} };
    let tab = B.tab || 'party', view = B.tab ? 'page' : 'home', homeSel = B.sel || 0;
    const sel = { persona: null, equip: null, slot: null, sk: B.sk || 'solar', skmode: 'sun', hn: null, pn: null, velvet: null, forget: null, armed: null, lib: null, libSlot: null, pick: null, libf: 'all' };

    /* ── The menu screen (menu.js homeHtml / homeParty, with config.js homeFig and title.ghost) ── */
    const stagger = i => Math.round(Math.sin(i * 1.15) * 22 + i * 4);
    const homeList = () => GROUPS.map(([k, n, subs]) => [k, n, subs]);
    function homeParty() {
      const ids = ['solar', ...(b.party || [])];
      return `<h3>Party <span>·</span> ${ids.length}</h3>` + ids.map(id => {
        const m = member(id), u = unit(id); if (!m) return '';
        const g = (k, v, max) => `<span class="g-fmh-gauge ${k}"><small>${k.toUpperCase()}</small><i style="--v:${Math.round(v / max * 100)}%"></i><em>${v}</em></span>`;
        return `<div class="g-fmh-pm${id === 'solar' ? ' lead' : ''}"><i class="g-fmh-face">${face(id, m.faces?.idle || 'serious')}</i><span class="g-fmh-pmi">
          <b>${esc(m.name)}<small>Lv ${lvOf(id)}</small></b>${u ? g('hp', u.maxHp, u.maxHp) + g('sp', u.maxSp, u.maxSp) : ''}</span></div>`;
      }).join('');
    }
    function homeHtml(enter) {
      const dark = S.slot === 'late', when = dark ? 'Late Night' : 'Evening', list = homeList();
      const items = list.map(([k, n, subs], x) => {
        const also = subs.filter(t => t !== k).map(t => (TABS.find(([y]) => y === t) || [])[1]).filter(Boolean);
        const inner = `<i class="g-fmh-slash" aria-hidden="true"></i><i class="g-fmh-bar" aria-hidden="true"></i><span>${esc(n)}</span>${also.length ? `<em class="g-fmh-also">${esc(also.join(' · '))}</em>` : ''}`;
        return `<li role="none" style="--i:${x};--x:${stagger(x)}px"${x === homeSel ? ' class="sel"' : ''}><button type="button" class="g-fmh-it" role="menuitem" data-home="${k}" tabindex="${x === homeSel ? 0 : -1}" aria-describedby="g-fmh-g1">${inner}</button></li>`;
      }).join('');
      const f = Object.assign({ ar: .306, ht: .01, hf: .14, hx: .47 }, CFG.homeFig || {});
      return `<div class="g-fmh${dark ? ' dark' : ''}${enter ? ' enter' : ''}">
        <div class="g-fmh-bg" aria-hidden="true"></div><div class="g-fmh-rays" aria-hidden="true"></div>
        <div class="g-fmh-ghost side" aria-hidden="true">${esc(dark ? 'Dark Hour' : when)}</div><div class="g-fmh-ghost back" aria-hidden="true">${dark ? '00:00' : esc((CFG.title || {}).ghost || 'Solstice')}</div>
        <div class="g-fmh-art" aria-hidden="true"><div class="g-fmh-fig"><img src="${f.src}" alt="" style="--ar:${f.ar};--ht:${f.ht};--hf:${f.hf};--hx:${f.hx}"></div></div>
        <div class="g-fmh-wallet"><b>${yen(S.yen)}</b><small>current wallet</small></div><button type="button" class="g-fmh-bq" data-home-boutique><small>Boutique</small><b>${esc(BANNERS)}</b><span>New looks · Velvet Plumes</span></button>
        <h2 class="g-fmh-h" id="g-fmh-h">Menu</h2>
        <ul class="g-fmh-list" role="menu" aria-labelledby="g-fmh-h">${items}</ul>
        <div class="g-fmh-date"><div class="dg" aria-hidden="true">${esc(dark ? 'Dark Hour' : 'Day Off')}</div>
          <div class="row"><div class="d">${esc(DAY.md)}<span class="wd">${esc(DAY.day)}</span></div></div><div class="tod">${esc(when)}</div></div>
        <div class="g-fmh-party" role="group" aria-label="Party">${homeParty()}</div>
        <div class="g-fmh-guide"><p class="g1" id="g-fmh-g1">${esc(homeTip(list[homeSel][0]))}</p><span class="g2">Command</span>
          <div class="g-fmh-keys"><span><kbd>↑↓</kbd>Choose</span><button type="button" data-home-go><kbd>↵</kbd>Open</button><button type="button" data-close><kbd>Esc</kbd>Close</button></div></div>
      </div>`;
    }

    /* ── The pages (menu.js partyTab, equipTab + refineHtml, personasTab, skillsTab) ── */
    function partyTab() {
      const card = m => {
        const u = unit(m.id), p = personaOf(m.id), on = inParty(m.id), slot = m.id === 'solar' ? 1 : (b.party.indexOf(m.id) + 2), tac = D.tactics[tacticOf(m.id)];
        const tag = m.id === 'solar' ? 'Leader' : on ? `In · ${slot}` : 'Bench';
        return `<div class="g-pm-wrap"><button type="button" class="g-pm${on ? ' in' : ''}${m.id === 'solar' ? ' lead' : ''}" data-pm="${m.id}" aria-pressed="${on}" style="--c:${m.color || '#ff4f9e'}">
          <i class="g-pm-pic">${face(m.id, m.faces?.idle || 'serious')}</i>
          <span class="g-pm-info"><b>${esc(m.name)}<small>Lv ${lvOf(m.id)}</small></b><span class="g-pm-per">${esc(p?.name || '')}${p?.arcana ? ` · ${esc(p.arcana)}` : ''}</span>
            ${u ? bars(m.id, u) : ''}
            <span class="g-pm-role">${esc(m.role || '')}</span></span>
          <em class="g-pm-slot">${tag}</em></button>
          ${m.id === 'solar' ? '<span class="g-pm-tac lead">Always Direct</span>' : `<button type="button" class="g-pm-tac" data-tac="${m.id}" title="${esc(tac?.desc || '')}">Tactic · <b>${esc(tac?.name || 'Direct Command')}</b></button>`}</div>`;
      };
      const head = `Pick up to three to fight beside Solar. The bench still earns ${Math.round(D.progression.benchShare * 100)}% of the EXP. Fuuka navigates.`;
      return `<p class="g-note">${head} Tactics: Direct lets you choose; the others act on their own.</p>
        <div class="g-pm-grid">${roster().map(card).join('')}</div>`;
    }
    const yenNow = () => S.yen;
    const costHtml = c => Object.entries(c).map(([k, n]) => k === 'yen' ? `<span class="${yenNow() >= n ? '' : 'short'}">¥${n.toLocaleString('en-US')}</span>` : `<span class="${(b.mats[k] || 0) >= n ? '' : 'short'}">${esc(D.materials[k].name)} ×${n} <small>(${b.mats[k] || 0})</small></span>`).join('');
    function refineHtml(wid) {
      const g = D.gear[wid], X = BLD;
      if (!X || !X.refineWays || !g || !(g.tier > 0)) return salvageHtml();
      const r = X.wrefOf(b, wid), nx = r + 1, sp = X.dupes(b, wid), fg = X.forged(nx);
      const ways = X.refineWays(b, wid).filter(w => w.way !== 'dupe' || sp > 0);
      const step = Math.round((fg ? X.WREF.forgeBonus : X.WREF.bonus) * 100);
      const head = `<p><b>${r >= X.WREF.refined ? 'Forge' : 'Refine'} · ${esc(g.name)} ${r ? `+${r}` : ''}${X.forged(r) ? ' <em class="g-forged">Forged</em>' : ''}</b><small>${ways.length ? `+${nx}${fg ? ' (forged)' : ''}: ATK ${X.weaponAtk(b, wid)} → ${X.weaponAtkAt(wid, nx)}${g.bonus ? `, its bonus +${step}%` : ''}${sp || fg ? ` · spare copies: ${sp}` : ''}` : `Fully forged (+${X.WREF.max}).`}</small></p>`;
      const label = w => (w.way === 'forge' ? `Forge to +${nx}` : w.way === 'dupe' ? `+${nx} with a spare copy` : `Refine to +${nx}`);
      const row = w => `<div class="g-refine-way"><div class="g-cost">${w.copies ? `<span class="${sp >= w.copies ? '' : 'short'}">Spare ${esc(g.name)} ×${w.copies} <small>(${sp})</small></span>` : ''}${costHtml(w.cost)}</div><button type="button" class="g-btn small pink" data-refine="${esc(wid)}" data-way="${w.way}"${X.canWay(b, wid, w, yenNow()) ? '' : ' disabled'}>${label(w)}</button></div>`;
      return `<div class="g-refine${X.forged(r) ? ' forged' : ''}">${head}${ways.map(row).join('')}</div>${salvageHtml()}`;
    }
    function salvageHtml() {
      const list = BLD && BLD.salvageList ? BLD.salvageList(b) : [];
      if (!list.length) return '';
      return `<details class="g-salvage"><summary>Salvage spare weapons <small>(${list.length})</small></summary>
        <p class="g-note small">A spare copy breaks down into Tarot Dust (more for a higher tier, a rare one or a refined one). The last copy of a weapon always stays. Spare copies also pay for refining and forging.</p>
        <ul>${list.map(id => `<li><button type="button" class="g-btn small" data-salvage="${esc(id)}">${esc(D.gear[id].name)} <small>×${BLD.dupes(b, id)} spare · Tarot Dust ×${BLD.salvageDust(b, id)}</small></button></li>`).join('')}</ul></details>`;
    }
    function equipTab() {
      const list = roster(), id = sel.equip && list.some(m => m.id === sel.equip) ? sel.equip : 'solar';
      sel.equip = id;
      const m = member(id), eq = BS.eqOf(b, id), u = unit(id), SL = [['weapon', 'Weapon'], ['armor', 'Armor'], ['acc', 'Accessory']], open = sel.slot;
      const icon = x => (W.FemcIcons ? W.FemcIcons.of(x) : '');
      const cands = open ? BS.candidates(b, id, open) : [];
      return `<div class="g-eq">
        <div class="g-pv-who">${list.map(x => `<button type="button" class="g-who-mini${x.id === id ? ' on' : ''}" data-eq="${x.id}" title="${esc(x.name)}"><i>${face(x.id, x.faces?.idle || 'serious')}</i><b>${esc(x.name)}<small>Lv ${lvOf(x.id)}</small></b></button>`).join('')}</div>
        <div class="g-eq-main">
          <div class="g-eq-head"><h2>${esc(m.name)}<small>${esc(personaOf(id)?.name || '')}</small></h2>${u ? `<p class="g-pv-stats">${[['HP', u.maxHp], ['SP', u.maxSp], ['ATK', u.atk], ['DEF', u.def], ['St', u.st], ['Ma', u.ma], ['En', u.en], ['Ag', u.ag], ['Lu', u.lu]].map(([k, v]) => `<span><small>${k}</small><b>${Math.round(v)}</b></span>`).join('')}</p>` : ''}</div>
          <div class="g-eq-slots">${SL.map(([k, label]) => { const g = D.gear[eq[k]], rf = g && BLD ? BLD.wrefOf(b, eq[k]) : 0; return `<button type="button" class="g-eq-slot${open === k ? ' open' : ''}${g && g.art ? ' art' : ''}" data-slot="${k}"><small>${label}</small>${g && g.art ? `<img class="g-eq-art${g.artWide ? ' wide' : ''}" src="${g.art}" alt="">` : `<i>${g ? icon(eq[k]) : ''}</i>`}<b>${g ? esc(g.name) + (rf ? ` +${rf}` : '') : '—'}<span>${g ? esc(BS.gearLine(eq[k], b)) : 'Nothing equipped'}</span>${g && g.look ? `<span class="look">${esc(g.look)}</span>` : ''}</b></button>`; }).join('')}</div>
          ${refineHtml(eq.weapon)}
          ${open ? `<ul class="g-eq-list">${cands.map(x => { const g = x && D.gear[x]; return `<li><button type="button" class="g-eq-item${x === eq[open] ? ' cur' : ''}${g && g.art ? ' art' : ''}" data-pick="${x || ''}">${g && g.art ? `<img class="g-eq-art sm${g.artWide ? ' wide' : ''}" src="${g.art}" alt="">` : `<i>${g ? icon(x) : ''}</i>`}<b>${g ? esc(g.name) : 'Remove'}<span>${g ? esc(BS.gearLine(x, b)) : 'Take it off'}</span></b><em>${x === eq[open] ? 'E' : g && g.tier ? `×${BS.spare(b, x)}` : ''}</em></button></li>`; }).join('') || '<li class="g-note">Nothing that fits. Shops are on the Strip and at the Mall.</li>'}</ul>` : '<p class="g-note small">Pick a slot to change it. Gear bought in town goes here.</p>'}
        </div></div>`;
    }
    function personasTab() {
      const list = roster(), id = sel.persona && list.some(m => m.id === sel.persona) ? sel.persona : 'solar';
      const m = member(id), p = personaOf(id), u = unit(id), kit = kitOf(id), skills = kit.slots.concat(kit.sig ? [kit.sig] : []);
      const forms = ['haenim'].concat(E.formsList());
      const formsHtml = id === 'solar' ? `<h3>Forms</h3><div class="g-forms">${forms.map(f => { const fp = D.personas[f], ok = E.formUnlocked(b, f), on = (b.form || 'haenim') === f; return `<button type="button" class="g-form${ok ? '' : ' lock'}${on ? ' on' : ''}" data-form="${f}"${ok ? '' : ' disabled'} style="--c:${fp.color || '#ff4f9e'}"><img src="${fp.art}" alt=""><b>${esc(fp.name)}</b><small>${ok ? esc(fp.theme || 'Base form') : 'Not yet'}</small>${on ? '<i>In use</i>' : ''}</button>`; }).join('')}</div>` : '';
      return `<div class="g-pv">
        <div class="g-pv-who">${list.map(x => `<button type="button" class="g-who-mini${x.id === id ? ' on' : ''}" data-pv="${x.id}" title="${esc(x.name)}"><i>${face(x.id, x.faces?.idle || 'serious')}</i><b>${esc(x.name)}</b></button>`).join('')}</div>
        <div class="g-pv-main"><div class="g-pv-art"><img src="${p.art}" alt="${esc(p.name)}"></div>
          <div class="g-pv-card"><p class="g-kicker">${esc(p.arcana || '')} · ${esc(m.name)}${inParty(id) ? ' · in the party' : ''}</p><h2>${esc(p.name)}${p.ko ? ` <span class="ko">${esc(p.ko)}</span>` : ''}</h2>
            ${u ? `<p class="g-pv-stats">${[['HP', u.maxHp], ['SP', u.maxSp], ['St', u.st], ['Ma', u.ma], ['En', u.en], ['Ag', u.ag], ['Lu', u.lu]].map(([k, v]) => `<span><small>${k}</small><b>${v}</b></span>`).join('')}</p>` : ''}
            ${affChips(u ? u.aff : p.aff || {})}
            <h3>Skills <small>${kit.slots.length} / ${D.skillSlots}</small></h3>${skillChips(skills)}${kit.pending.length ? '<p class="g-note">A new skill is waiting: choose one to forget on the Skills tab.</p>' : ''}
            ${p.blurb ? `<p class="g-note">${esc(p.blurb)}</p>` : ''}${formsHtml}</div></div></div>`;
    }
    const skMembers = () => roster().filter(m => m.id === 'solar' || D.ptrees[m.id]);
    const hState = id => E.treeState(b, id, frags());
    const fee = (who, spent) => { const f = D.progression.respecFee; return Math.max(f.min, Math.round(spent * (who === 'solar' ? f.solar : f.party))); };
    function orbitRings(mid) {
      const L = lvOf(mid), rank = rankOf(mid);
      return D.ptreeRings.map((g, i) => ({ ring: i + 1, open: L >= g.lvl && rank >= (g.rank || 0),
        label: i === 0 ? '' : [g.lvl > 1 && !(i > 3) ? `Lv ${g.lvl}` : '', g.rank ? `Rank ${g.rank}` : ''].filter(Boolean).join(' · ') }));
    }
    function kitHtml(id) {
      const k = kitOf(id), N = D.skillSlots;
      const rows = Array.from({ length: N }, (_, i) => { const s = k.slots[i], sk = s && D.skills[s]; return `<li${sk ? ` title="${esc(sk.desc || '')}"` : ' class="empty"'}><em>${i + 1}</em>${sk ? `${skIcon(s)}<span>${esc(sk.name)}</span>` : '<span>—</span>'}</li>`; }).join('');
      const more = id === 'solar' ? `<button type="button" class="g-btn small" data-skmode="list">Skill list · ${k.library.length} known${k.fresh.length ? ` · ${k.fresh.length} new` : ''}</button>` : '';
      return `<h3>Skills <small>${k.slots.length} / ${N}</small></h3><ol class="g-sk-kit">${rows}${k.sig ? `<li class="sig" title="${esc(D.skills[k.sig].desc || '')}"><em>★</em>${skIcon(k.sig)}<span>${esc(D.skills[k.sig].name)}</span></li>` : ''}</ol>${more}`;
    }
    function velvetHtml(who) {
      const solar = who === 'solar', spent = solar ? E.treeSpent(b) : E.ptreeSpent(b, who), cost = fee(who, spent), name = solar ? 'Haenim' : member(who).name;
      return `<div class="g-sk-velvet" role="group" aria-label="The Velvet Room"><p class="g-kicker">The Velvet Room</p><h2>Rewrite the ${solar ? 'sun' : 'tree'}?</h2>
        <p>“The threads can be unpicked and woven again,” Elizabeth says, turning a page. ${esc(name)}’s ${spent} spent point${spent === 1 ? '' : 's'} come back to be spent anew${solar ? '; forms that have awakened stay awake, and every skill she knows stays in her list until she learns it again' : ''}. The fee is <b>${yen(cost)}</b>.</p>
        <div class="g-row"><button type="button" class="g-btn pink" data-velvet-ok${S.yen < cost || !spent ? ' disabled' : ''}>${!spent ? 'Nothing to rewrite' : S.yen < cost ? `Not enough yen (${yen(S.yen)})` : `Pay ${yen(cost)} · respec`}</button><button type="button" class="g-btn" data-velvet-no>Not now</button></div></div>`;
    }
    const rayOf = n => (n.center ? { id: 'center', name: 'Unveiled', world: 'The crown', color: '#fff2b0' } : (W.FemcSun && W.FemcSun.groupOf(n.id)) || D.tree.find(g => g.nodes.some(x => x.id === n.id)) || {});
    const sunGlyph = (n, s) => { const id = n.fx && n.fx.learn, sk = id && D.skills[id]; return s !== 'hidden' && sk && sk.icon && W.FemcIcons ? W.FemcIcons.svg(sk.icon, null, '') : W.FemcSun.glyph(n, s); };
    function solarTop() {
      const k = kitOf('solar'), list = sel.skmode === 'list';
      return `<div class="g-sk-top"><p><b>Haenim</b> · Lv ${b.lvl} · <span class="g-sk-pts">${b.pts} skill point${b.pts === 1 ? '' : 's'}</span><small>from levels, full moons and memory fragments</small></p>
          <button type="button" class="g-btn small" data-velvet="solar">Velvet Room · Respec</button></div>
        <div class="g-sk-mode" role="tablist"><button type="button" role="tab" class="g-chip${list ? '' : ' on'}" data-skmode="sun" aria-selected="${!list}">The Sun</button><button type="button" role="tab" class="g-chip${list ? ' on' : ''}" data-skmode="list" aria-selected="${list}">Skill list <em>${k.library.length}</em>${k.fresh.length ? '<i class="g-new">NEW</i>' : ''}</button></div>`;
    }
    function haenimView() {
      const fr = frags(), all = E.treeNodes();
      if (sel.skmode === 'list') return solarTop() + libraryView();
      if (!all.some(n => n.id === sel.hn)) sel.hn = (all.find(n => hState(n.id) === 'avail') || all[0]).id;
      const n = E.treeNode(sel.hn), st = hState(n.id), why = E.treeWhy(b, n.id, fr), afford = b.pts >= n.cost, ray = rayOf(n);
      const between = n.between ? n.between.map(r => (D.tree.find(g => g.id === r) || {}).name).join(' × ') : '';
      const rk = n.rad ? E.radOf(b, n.rad) : 0, rayName = id => (D.tree.find(g => g.id === id) || {}).name || '';
      const btn = n.rad ? (st === 'own' ? `Radiance ${rk}/${D.radiance.max}` : st === 'sealed' ? 'Sealed' : afford ? `Buy · ${n.cost} SP · ${rk}/${D.radiance.max}` : `Need ${n.cost} SP`)
        : st === 'own' ? 'Unlocked' : st !== 'avail' ? (st === 'taken' ? 'Not chosen' : st === 'hidden' ? 'A memory first' : st === 'sealed' ? 'Sealed' : 'Locked') : afford ? `Unlock · ${n.cost} SP` : `Need ${n.cost} SP`;
      const rays = D.tree.filter(g => g.ray).map(g => `<button type="button" class="g-chip${ray.id === g.id ? ' on' : ''}" data-ray="${g.id}" style="--c:${g.color}">${esc(g.name)}<small>${esc(g.world)}</small></button>`).join('')
        + `<button type="button" class="g-chip${ray.eclipse || ray.radiance ? ' on' : ''}" data-ray="eclipse" style="--c:#ff4f9e">Eclipse<small>New Game+</small></button>`
        + `<button type="button" class="g-chip${ray.epi ? ' on' : ''}" data-ray="epilogues" style="--c:#ffc0d8">Epilogues<small>after each world</small></button>`;
      const kicker = [ray.hybrid ? `Hybrid · ${between}` : ray.eclipse ? (n.seg ? `Eclipse · ${rayName(n.seg)}${n.solstice ? ' · Solstice' : ''}` : 'Eclipse · the crown') : ray.radiance ? `Radiance · ${rayName(n.rad)} · repeatable`
        : ray.epi ? `${ray.name} · epilogue branch · ${between}` : `${ray.name}${ray.world ? ' · ' + ray.world : ''}`, n.choice ? 'choose one' : '', n.memory ? 'memory' : '', n.keystone && !n.solstice ? 'keystone' : ''].filter(Boolean).join(' · ');
      return `${solarTop()}<div class="g-sun-rays" role="toolbar" aria-label="Rays">${rays}</div>
        <div class="g-sk-main g-sun-main"><div class="g-sunvp sun-vp" aria-label="Haenim’s sun">${W.FemcSun.html({ state: hState, sel: sel.hn, glyph: sunGlyph, base: 'g-sn', badge: n0 => (n0.rad ? `${E.radOf(b, n0.rad)}/${D.radiance.max}` : null) })}</div>
          <aside class="g-sk-detail" style="--c:${ray.color || 'var(--pink)'}"><p class="g-kicker">${esc(kicker)}</p>
            <h3 class="g-sk-name">${esc(st === 'hidden' ? '? ? ?' : n.name)}</h3><p>${st === 'hidden' ? 'Something from another life is still hiding here.' : esc(n.desc)}</p>
            ${why ? `<p class="g-sk-why">${esc(why)}</p>` : ''}
            <button type="button" class="g-btn pink" data-sk-buy${st !== 'avail' || !afford ? ' disabled' : ''}>${btn}</button>
            ${kitHtml('solar')}</aside></div>`;
    }
    const LIB_F = [['all', 'All'], ['attack', 'Physical'], ['magic', 'Magic'], ['heal', 'Healing'], ['support', 'Support']];
    const libKind = id => { const s = D.skills[id] || {}; if (['dmg', 'insta'].includes(s.type)) return E.PHYS.has(s.el) ? 'attack' : 'magic'; if (['heal', 'revive', 'cure', 'ward'].includes(s.type)) return 'heal'; return 'support'; };
    const costTxt = s => (s.cost ? (s.cost.sp ? `${s.cost.sp} SP` : `${s.cost.hp}% HP`) : '');
    function libraryView() {
      const k = kitOf('solar'), N = D.skillSlots, f = sel.libf || 'all', eqd = id => k.slots.indexOf(id);
      if (sel.lib && !k.library.includes(sel.lib)) sel.lib = null;
      if (!sel.lib) sel.lib = k.slots[0] || k.library[0] || null;
      const slots = Array.from({ length: N }, (_, i) => { const s = k.slots[i], sk = s && D.skills[s]; return `<li><button type="button" class="g-lib-slot${sel.libSlot === i ? ' on' : ''}${s && s === sel.lib ? ' cur' : ''}" data-slot="${i}" aria-label="Slot ${i + 1}: ${esc(sk ? sk.name : 'empty')}"><em>${i + 1}</em>${sk ? `${skIcon(s)}<span>${esc(sk.name)}</span>` : '<span class="empty">Empty</span>'}</button></li>`; }).join('');
      const sig = k.sig ? `<li><span class="g-lib-slot sig"><em>★</em>${skIcon(k.sig)}<span>${esc(D.skills[k.sig].name)}</span><small>form signature</small></span></li>` : '';
      const rows = k.library.filter(id => f === 'all' || libKind(id) === f).map(id => { const s = D.skills[id], i = eqd(id); return `<li><button type="button" class="g-lib-sk${id === sel.lib ? ' on' : ''}${i >= 0 ? ' eq' : ''}" data-lib="${id}">${skIcon(id)}<b>${esc(s.name)}${k.fresh.includes(id) ? ' <i class="g-new">NEW</i>' : ''}</b><small>${esc(costTxt(s))}</small>${i >= 0 ? `<em>Slot ${i + 1}</em>` : ''}</button></li>`; }).join('') || '<li class="g-note">Nothing of this kind yet.</li>';
      const s = sel.lib && D.skills[sel.lib], at = sel.lib ? eqd(sel.lib) : -1;
      const action = !s ? '' : at >= 0 ? `<button type="button" class="g-btn" data-lib-remove>Take out of slot ${at + 1}</button>`
        : sel.libSlot != null ? `<button type="button" class="g-btn pink" data-lib-equip>Put in slot ${sel.libSlot + 1}</button>`
        : k.slots.length < N ? '<button type="button" class="g-btn pink" data-lib-equip>Equip</button>' : '<button type="button" class="g-btn pink" data-lib-equip>Swap in…</button>';
      const hint = sel.libSlot != null ? `<p class="g-sk-why">Slot ${sel.libSlot + 1} picked: choose a skill for it.</p>` : '';
      return `<div class="g-lib">
        <section class="g-lib-slots"><h3>In her slots <small>${k.slots.length} / ${N}</small></h3><ol>${slots}${sig}</ol><p class="g-note">Swap freely outside a fight. In battle she uses these eight.</p></section>
        <section class="g-lib-all"><h3>Every skill she knows <small>${k.library.length}</small></h3><div class="g-lib-f" role="tablist">${LIB_F.map(([fid, nm]) => `<button type="button" class="g-chip${f === fid ? ' on' : ''}" data-libf="${fid}">${nm}</button>`).join('')}</div><ul>${rows}</ul></section>
        <aside class="g-sk-detail g-lib-detail">${s ? `<p class="g-kicker">${esc(LIB_F.find(x => x[0] === libKind(sel.lib))[1])}${costTxt(s) ? ' · ' + esc(costTxt(s)) : ''}</p><h3 class="g-sk-name">${skIcon(sel.lib)} ${esc(s.name)}</h3><p>${esc(s.desc || '')}</p>${hint}${action}` : '<p class="g-note">She doesn’t know any skills yet.</p>'}</aside></div>`;
    }
    function partyView(mid) {
      const m = member(mid), t = D.ptrees[mid], rank = rankOf(mid), list = E.ptreeNodes(mid), pts = E.ptreePts(b, mid), spec = W.FemcSun.orbit(mid);
      const stOf = id => E.ptreeState(b, mid, id, rank);
      if (!list.some(n => n.id === sel.pn)) sel.pn = (list.find(n => stOf(n.id) === 'avail') || list[0]).id;
      const n = list.find(x => x.id === sel.pn), st = stOf(n.id), why = E.ptreeWhy(b, mid, n.id, rank), link = LINKS[mid];
      const grp = n.crown ? { name: 'Crown', note: 'the capstone' } : n.crown2 ? { name: 'Second crown', note: 'New Game+' } : n.duet ? { name: 'Duet', note: `with ${member(n.partner).name}` }
        : n.rad ? { name: 'Radiance', note: `${(t.builds.find(x => x.id === n.rad) || {}).name} · repeatable` } : n.ray === 'core' ? { name: 'Core', note: '' } : n.ray === 'solar' ? { name: 'Solar ray', note: 'makes her shine' } : t.builds.find(x => x.id === n.ray);
      const gate = D.ptreeRings[n.ring - 1] || {}, need = n.rank || (n.crown ? 10 : gate.rank || 0);
      const maxed = rank >= 10, from = D.skills[t.max.from], to = D.skills[t.max.to];
      const rk = n.rad ? E.pradOf(b, mid, n.rad) : 0, RM = D.radiance.max;
      const btn = n.rad ? (st === 'own' ? `Radiance ${rk}/${RM}` : st === 'sealed' ? 'Sealed' : pts >= n.cost ? `Buy · ${n.cost} pts · ${rk}/${RM}` : `Need ${n.cost}`)
        : st === 'own' ? 'Unlocked' : st !== 'avail' ? (st === 'rank' ? (n.duet ? 'Both at MAX' : `Link rank ${need}`) : st === 'lvl' ? `Lv ${gate.lvl}` : st === 'sealed' ? 'Sealed' : 'Locked') : pts >= n.cost ? `Unlock · ${n.cost} pt${n.cost === 1 ? '' : 's'}` : `Need ${n.cost}`;
      const chips = t.builds.map(x => `<button type="button" class="g-chip${n.ray === x.id ? ' on' : ''}" data-pray="${x.id}" style="--c:${m.color}">${esc(x.name)}<small>${esc(x.note || '')}</small></button>`).join('')
        + `<button type="button" class="g-chip${n.ray === 'solar' ? ' on' : ''}" data-pray="solar" style="--c:#ffd36b">Solar ray<small>for her</small></button>`;
      const kicker = [grp.name + (grp.note ? ' · ' + grp.note : ''), n.crown ? 'link rank 10' : n.crown2 || n.duet || n.rad ? '' : `ring ${n.ring}` + (gate.lvl > 1 ? ` · Lv ${gate.lvl}` : '') + (need ? ` · rank ${need}` : '')].filter(Boolean).join(' · ');
      return `<div class="g-sk-top"><p><b>${esc(m.name)}</b> · Lv ${lvOf(mid)} · ${link ? `${esc(link.arcana || '')} · rank ${rank}` : 'no link yet'} · <span class="g-sk-pts">${pts} point${pts === 1 ? '' : 's'}</span><small>from levels</small></p>
          <button type="button" class="g-btn small" data-velvet="${mid}">Velvet Room · Respec</button></div>
        <div class="g-sun-rays" role="toolbar" aria-label="Builds">${chips}</div>
        <div class="g-sk-main g-sun-main"><div class="g-sunvp g-orbit sun-vp" aria-label="${esc(m.name)}’s orbit" style="--c:${m.color}">${W.FemcSun.html({ spec, state: stOf, sel: sel.pn, glyph: sunGlyph, base: 'g-sn', rings: orbitRings(mid), badge: n0 => (n0.rad ? `${E.pradOf(b, mid, n0.rad)}/${D.radiance.max}` : null) })}</div>
          <aside class="g-sk-detail" style="--c:${n.ray === 'solar' ? '#ffd36b' : m.color}"><p class="g-kicker">${esc(kicker)}</p>
            <h3 class="g-sk-name">${esc(n.name)}</h3><p>${esc(n.desc)}</p>${why ? `<p class="g-sk-why">${esc(why)}</p>` : ''}
            <button type="button" class="g-btn pink" data-pt-buy${st !== 'avail' || pts < n.cost ? ' disabled' : ''}>${btn}</button>
            <p class="g-pt-maxline g-pt-max${maxed ? ' done' : ''}"><small>${link && link.max > 10 ? 'Rank 10' : 'MAX'}</small> ${maxed ? '✓ ' : ''}<b>${esc(from ? from.name : t.max.from)}</b> evolves into <b>${esc(to.name)}</b>.</p>
            ${kitHtml(mid)}</aside></div>`;
    }
    function skillsTab() {
      const list = skMembers();
      if (!list.some(m => m.id === sel.sk)) sel.sk = 'solar';
      const who = `<div class="g-pv-who g-sk-who">${list.map(x => { const p = x.id === 'solar' ? b.pts : E.ptreePts(b, x.id), wait = kitOf(x.id).pending.length; return `<button type="button" class="g-who-mini${x.id === sel.sk ? ' on' : ''}" data-sk="${x.id}" title="${esc(x.name)}"><i>${face(x.id, x.faces?.idle || 'serious')}</i><b>${esc(x.name)}<small>${wait ? 'New skill!' : `${p} pt${p === 1 ? '' : 's'}`}</small></b></button>`; }).join('')}</div>`;
      const over = sel.velvet ? velvetHtml(sel.velvet) : '';
      return `<div class="g-sk${over ? ' has-over' : ''}${sel.sk === 'solar' && !over ? ' solar' : ''}">${who}${over || (sel.sk === 'solar' ? haenimView() : partyView(sel.sk))}</div>`;
    }

    /* ── The overlay (menu.js open) and the page frame (pageFrame, paintSub, render) ── */
    function pageSub() {
      const n = roster().length, inP = ['solar', ...(b.party || [])].length;
      if (tab === 'party') return `Team · ${inP} fighting · ${n} on hand`;
      if (tab === 'personas' || tab === 'equip' || tab === 'skills') return `${{ personas: 'Personas', equip: 'Equipment', skills: 'Skills' }[tab]} · ${n} member${n === 1 ? '' : 's'}`;
      return HOME_TIP[tab] || '';
    }
    let ov = null;
    function shell() {
      const dark = S.slot === 'late', when = dark ? 'Late Night' : 'Evening';
      document.querySelectorAll('body > .g-fm-ov').forEach(x => x.remove());
      ov = document.createElement('div');
      ov.className = `g-overlay g-fm-ov${view === 'home' ? ' is-home' : ' is-page'}${dark && view !== 'home' ? ' is-dark' : ''}`;
      ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'Menu');
      ov.innerHTML = `<div class="g-panel"><div class="g-fm"><div class="g-pg-bg" aria-hidden="true"></div><div class="g-pg-ghost" aria-hidden="true"><span></span></div>
        <div class="g-fm-head"><div class="g-pg-title"><p class="g-kicker">${esc(DAY.md)} ${esc(DAY.day)} · ${esc(when)}</p><h2 class="g-pg-h">Menu</h2><p class="g-pg-sub"></p></div><span class="g-yen">${yen(S.yen)}</span><button type="button" class="g-btn small" data-fm-back>Back</button></div>
        <div class="g-fm-navs"><nav class="g-tabs g-fm-tabs g-fm-groups" role="tablist" aria-label="Menu">${homeList().map(([k, n]) => `<button type="button" role="tab" class="g-fm-grp" data-tab="${k}" data-grp="${k}">${tabIco(k)}${n}</button>`).join('')}</nav>
        <nav class="g-tabs g-fm-tabs g-fm-sub" role="tablist" aria-label="In this section" hidden></nav></div>
        <div class="g-fm-body" tabindex="-1"></div>
        <p class="g-hint g-fm-hint">[ ] or ←→ on the tabs · Esc back</p>
        <div class="g-pg-foot"><p class="g1"></p><div class="g-fmh-keys"><span><kbd>[ ]</kbd>Switch</span><span><kbd>↑↓</kbd>Choose</span><span><kbd>↵</kbd>Open</span><button type="button" data-pg-esc><kbd>Esc</kbd>Back</button></div></div></div></div>`;
      document.body.appendChild(ov);
      ov.addEventListener('click', onClick);
      if (view === 'home') paintHome(true); else render();
    }
    function paintHome(enter) {
      const wrap = document.createElement('div'); wrap.innerHTML = homeHtml(enter);
      const h = wrap.firstElementChild, old = ov.querySelector('.g-fmh');
      old ? old.replaceWith(h) : ov.querySelector('.g-fm').prepend(h);
      h.querySelectorAll('[data-home]').forEach((bt, x) => {
        let last = '';
        bt.parentElement.addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; const at = `${e.clientX},${e.clientY}`; if (at === last) return; last = at; if (x !== homeSel) { homeSelect(x, true); tell(); } });
        bt.parentElement.addEventListener('click', e => { if (e.target === bt.parentElement) bt.click(); });
      });
    }
    function homeSelect(n, focus) {
      const its = [...ov.querySelectorAll('[data-home]')]; if (!its.length) return;
      homeSel = (n + its.length) % its.length;
      its.forEach((bt, x) => { bt.parentElement.classList.toggle('sel', x === homeSel); bt.tabIndex = x === homeSel ? 0 : -1; });
      const g1 = ov.querySelector('#g-fmh-g1'); if (g1) g1.textContent = homeTip(its[homeSel].dataset.home);
      if (focus) its[homeSel].focus({ preventScroll: true });
    }
    const tell = () => { try { parent.postMessage({ eqb: 'sel', i: homeSel }, '*'); } catch (e) {} };
    function paintSub() {
      const nav = ov.querySelector('.g-fm-sub'), g = groupOf(tab), subs = g[2];
      if (nav.dataset.grp === g[0]) return;
      nav.dataset.grp = g[0]; nav.hidden = subs.length < 2;
      nav.innerHTML = subs.length < 2 ? '' : subs.map(k => `<button type="button" role="tab" data-tab="${k}">${tabIco(k)}${(TABS.find(([y]) => y === k) || [])[1]}</button>`).join('');
    }
    const BUILD = { party: partyTab, equip: equipTab, personas: personasTab, skills: skillsTab };
    function render(focus) {
      const body = ov.querySelector('.g-fm-body'), label = (TABS.find(([k]) => k === tab) || [])[1] || 'Menu';
      const h = ov.querySelector('.g-pg-h'); h.textContent = label; h.style.setProperty('--len', label.length); h.dataset.t = label;
      ov.querySelector('.g-pg-sub').textContent = pageSub();
      ov.querySelector('.g-pg-ghost span').textContent = PAGE_GHOST[tab] || label;
      ov.querySelector('.g-pg-foot .g1').textContent = HOME_TIP[tab] || '';
      const top = body.scrollTop;
      body.innerHTML = BUILD[tab] ? BUILD[tab]() : '';
      body.scrollTop = top;
      paintSub();
      ov.querySelectorAll('[data-tab]').forEach(bt => { bt.classList.toggle('on', bt.dataset.tab === tab); bt.setAttribute('aria-selected', bt.dataset.tab === tab); });
      ov.querySelectorAll('[data-grp]').forEach(bt => bt.classList.toggle('in', bt.dataset.grp === groupOf(tab)[0]));
      const vp = body.querySelector('.g-sunvp');
      if (vp && W.FemcSun) { const orbit = sel.sk !== 'solar' ? W.FemcSun.orbit(sel.sk) : null; W.FemcSun.mount(vp, orbit ? sel.pn : sel.hn, orbit || undefined); }
      if (focus) body.querySelector(focus)?.focus({ preventScroll: true });
    }
    function pickTab(k) {
      if (!BUILD[k]) { toast(`${(TABS.find(([y]) => y === k) || [])[1] || k}: not part of this demo`); return; }
      tab = k; sel.slot = null; sel.velvet = null; render();
      try { parent.postMessage({ eqb: 'tab', tab: k }, '*'); } catch (e) {}
    }
    function onClick(e) {
      const t = e.target.closest('button, summary'); if (!t) return;
      const d = t.dataset;
      if (d.home) { try { parent.postMessage({ eqb: 'open', i: homeSel }, '*'); } catch (x) {} return; }
      if ('homeGo' in d) { ov.querySelectorAll('[data-home]')[homeSel]?.click(); return; }
      if ('homeBoutique' in d) { toast('The Wardrobe opens on the Boutique'); return; }
      if ('close' in d || 'pgEsc' in d || 'fmBack' in d) { toast(view === 'home' ? 'The menu closes' : 'Back to the menu screen'); return; }
      if (d.tab) { pickTab(d.tab); return; }
      // Party (wireParty)
      if (d.pm) {
        const id = d.pm; if (id === 'solar') return;
        const at = b.party.indexOf(id);
        if (at >= 0) b.party.splice(at, 1); else if (b.party.length >= 3) { toast('The party is full. Bench someone first.'); return; } else b.party.push(id);
        render(`[data-pm="${id}"]`); return;
      }
      if (d.tac) { const id = d.tac, order = Object.keys(D.tactics); b.tactics = b.tactics || {}; b.tactics[id] = order[(order.indexOf(tacticOf(id)) + 1) % order.length]; if (b.tactics[id] === 'direct') delete b.tactics[id]; render(`[data-tac="${id}"]`); return; }
      // Equipment (wireEquip)
      if (d.eq) { sel.equip = d.eq; sel.slot = null; render(); return; }
      if (tab === 'equip' && d.slot) { sel.slot = sel.slot === d.slot ? null : d.slot; render(`[data-slot="${d.slot}"]`); return; }
      if ('pick' in d) { BS.equip(b, sel.equip || 'solar', sel.slot, d.pick || null); sel.slot = null; render(); return; }
      if (d.refine) { const r = BLD.refineWeapon(b, d.refine, { yenNow: yenNow(), payYen: n => { S.yen = Math.max(0, S.yen - n); }, way: d.way || null }); toast(r.ok ? `${D.gear[d.refine].name} is now +${r.lvl}` : r.why); render(); return; }
      if (d.salvage) { toast('Salvage: press again to break it down'); return; }
      // Personas (wirePersonas)
      if (d.pv) { sel.persona = d.pv; render(); return; }
      if (d.form) { if (!E.formUnlocked(b, d.form)) return; b.form = d.form; render(); return; }
      // Skills (wireSkills)
      if (d.sk) { sel.sk = d.sk; sel.velvet = null; render(`[data-sk="${sel.sk}"]`); return; }
      if (d.skmode) { sel.skmode = d.skmode; sel.libSlot = null; render(`[data-skmode="${sel.skmode}"]`); return; }
      if (d.pray) { const mid = sel.sk, ns = E.ptreeNodes(mid).filter(x => x.ray === d.pray); sel.pn = (ns.find(x => E.ptreeState(b, mid, x.id, rankOf(mid)) === 'avail') || ns[0]).id; render(`[data-hn="${sel.pn}"]`); return; }
      if (d.ray) { const id = d.ray, ns = id === 'epilogues' ? D.tree.filter(x => x.epi).flatMap(x => x.nodes) : (D.tree.find(x => x.id === id) || { nodes: [] }).nodes; if (ns.length) sel.hn = (ns.find(x => hState(x.id) === 'avail') || ns[0]).id; render(`[data-hn="${sel.hn}"]`); return; }
      if (d.hn) {
        if (sel.sk === 'solar') { if (sel.hn === d.hn) buy(); else { sel.hn = d.hn; render(`[data-hn="${d.hn}"]`); } }
        else if (sel.pn === d.hn) buy(); else { sel.pn = d.hn; render(`[data-hn="${d.hn}"]`); }
        return;
      }
      if ('skBuy' in d || 'ptBuy' in d) { buy(); return; }
      if (d.libf) { sel.libf = d.libf; render(`[data-libf="${sel.libf}"]`); return; }
      if (tab === 'skills' && d.slot) { const i = +d.slot, k = kitOf('solar'); sel.libSlot = sel.libSlot === i ? null : i; if (k.slots[i]) sel.lib = k.slots[i]; render(`[data-slot="${i}"]`); return; }
      if (d.lib) { if (sel.libSlot != null) { const r = E.equipSkill(b, d.lib, sel.libSlot); if (!r.ok) toast(r.why); sel.libSlot = null; } sel.lib = d.lib; render(`[data-lib="${d.lib}"]`); return; }
      if ('libEquip' in d) { const r = E.equipSkill(b, sel.lib, sel.libSlot); if (!r.ok) toast(r.why); sel.libSlot = null; render(); return; }
      if ('libRemove' in d) { E.unequipSkill(b, sel.lib); sel.libSlot = null; render(); return; }
      if (d.velvet) { sel.velvet = d.velvet; render('[data-velvet-no]'); return; }
      if ('velvetNo' in d) { sel.velvet = null; render(); return; }
      if ('velvetOk' in d) { const who = sel.velvet, spent = who === 'solar' ? E.treeSpent(b) : E.ptreeSpent(b, who), cost = fee(who, spent); if (!spent || S.yen < cost) return; S.yen -= cost; if (who === 'solar') E.treeRespec(b); else E.ptreeRespec(b, who); sel.velvet = null; toast(`The Velvet Room rewrote ${who === 'solar' ? 'Haenim’s sun' : member(who).name + '’s tree'}: ${spent} points back`); shell(); }
    }
    function buy() {
      if (sel.sk === 'solar') {
        if (hState(sel.hn) === 'own') return;
        const r = E.treeBuy(b, sel.hn, frags()); if (!r.ok) { toast(r.why); return; }
        const n = E.treeNode(sel.hn); toast(r.form ? `${n.name}: ${D.personas[r.form].name} has awakened` : r.learned && r.learned.length ? `Haenim learned ${D.skills[r.learned[0]].name}` : `${n.name} unlocked`);
      } else {
        const mid = sel.sk; if (E.ptreeState(b, mid, sel.pn, rankOf(mid)) === 'own') return;
        const r = E.ptreeBuy(b, mid, sel.pn, rankOf(mid)); if (!r.ok) { toast(r.why); return; }
        if (kitOf(mid).pending.length) E.forgetSkill(b, mid, kitOf(mid).pending[0]);
        toast(r.learned && r.learned.length ? `${member(mid).name} learned ${D.skills[r.learned[0]].name}` : `${member(mid).name}: unlocked`);
      }
      render(`[data-hn="${sel.sk === 'solar' ? sel.hn : sel.pn}"]`);
    }
    // Keys: the menu screen's (↑↓ Home End, Enter presses the entry) and a page's ([ ] / ←→ on the tabs).
    function key(k) {
      if (view === 'home') {
        if (k === 'ArrowDown' || k === 'ArrowRight') { homeSelect(homeSel + 1, true); tell(); return true; }
        if (k === 'ArrowUp' || k === 'ArrowLeft') { homeSelect(homeSel - 1, true); tell(); return true; }
        if (k === 'Home' || k === 'End') { homeSelect(k === 'Home' ? 0 : GROUPS.length - 1, true); tell(); return true; }
        if (k === 'Enter') { ov.querySelectorAll('[data-home]')[homeSel]?.click(); return true; }
        if (k === 'Escape') { toast('The menu closes'); return true; }
        return false;
      }
      if (k === '[' || k === ']') { const ks = (B.tabs || [tab]), i = ks.indexOf(tab); pickTab(ks[(i + (k === '[' ? -1 : 1) + ks.length) % ks.length]); return true; }
      if (k === 'Escape') { if (sel.velvet) { sel.velvet = null; render(); } else toast('Back to the menu screen'); return true; }
      return false;
    }
    document.addEventListener('keydown', e => {
      if (e.target.closest && e.target.closest('.g-sunvp') && e.key.indexOf('Arrow') === 0) {
        const orbit = sel.sk !== 'solar' ? W.FemcSun.orbit(sel.sk) : null, was = orbit ? sel.pn : sel.hn, to = W.FemcSun.move(was, e.key, orbit || undefined);
        if (to !== was) { e.preventDefault(); if (orbit) sel.pn = to; else sel.hn = to; render(`[data-hn="${to}"]`); }
        return;
      }
      if (key(e.key)) e.preventDefault();
    });
    W.addEventListener('message', e => {
      const m = e.data || {}; if (e.source !== parent || !m.eq) return;
      if (m.eq === 'dark') { S.slot = m.dark ? 'late' : 'evening'; W.FemcGame.S.slot = S.slot; shell(); }
      else if (m.eq === 'sel' && view === 'home') homeSelect(m.i, false);
      else if (m.eq === 'tab' && m.tab !== tab && BUILD[m.tab]) { tab = m.tab; sel.slot = null; render(); }
      else if (m.eq === 'key') key(m.key);
      else if (m.eq === 'sk') { sel.sk = m.sk; sel.velvet = null; if (tab !== 'skills') tab = 'skills'; render(); }
      else if (m.eq === 'resample') { const s2 = SAMPLE(m.boot, W); b = s2.b; Object.assign(LINKS, s2.links); sel.hn = null; sel.pn = null; render(); }
    });
    shell();
  }
  /* ── The game page's stylesheets, in its order (p3equinox/femc-equinox-game.html, Dec 5), and the scripts the page reads ── */
  var REAL_CSS = ['equinox/css/game.css?v=7', 'equinox/css/gacha.css?v=5', 'equinox/css/booth.css?v=4', 'equinox/css/echoes.css?v=5', 'equinox/css/solstice-ui.css?v=4',
    'equinox/css/solstice-menu.css?v=5', 'equinox/css/solstice-hud.css?v=4', 'equinox/css/solstice-links.css?v=4', 'equinox/css/solstice-pages.css?v=4',
    'equinox/css/solstice-pages2.css?v=4', 'equinox/css/solstice-index.css?v=4', 'equinox/css/solstice-goout.css?v=8', 'equinox/css/solstice-scene.css?v=5',
    'equinox/css/solstice-life.css?v=4', 'equinox/css/gifts.css?v=4', 'equinox/css/fitting.css?v=4', 'equinox/css/boutique.css?v=5', 'equinox/game.css?v=18',
    'equinox/ui.css?v=9', 'equinox/log.css?v=2', 'equinox/rankup.css?v=4', 'equinox/phone.css?v=4', 'equinox/ledger.css?v=1', 'equinox/album.css?v=1',
    'equinox/battle/fusion-rite.css?v=2', 'equinox/icons.css?v=1', 'equinox/hud.css?v=3', 'equinox/newday.css?v=1', 'equinox/textfx.css?v=1',
    'equinox/statweb.css?v=1', 'equinox/party.css?v=10', 'equinox/personas.css?v=2', 'equinox/velvet.css?v=1', 'equinox/trips.css?v=4', 'equinox/menuhome.css?v=3'];
  var REAL_HEAD = ['equinox/config.js?v=33', 'equinox/recolor.js?v=1'];
  var REAL_DATA = ['battle/data.js?v=45', 'battle/build.js?v=27', 'equinox/battle/fighters.js?v=9', 'battle/shadows.js?v=3', 'battle/icons.js?v=12',
    'battle/engine.js?v=25', 'battle/save.js?v=24', 'battle/sun.js?v=5'];
  var REAL_TAIL = ['equinox/ui.js?v=7', 'equinox/icons.js?v=1'];
  var REAL_W = 1440;
  function realSrc(boot) {
    // Absolute URLs (the repo root, as the game page's <base href="../p3solstice/">), so nothing is fetched before <base> applies.
    var ROOT = new URL('../../', location.href).href, A = ROOT + 'assets/femc/';
    var js = function (l) { return l.map(function (s) { return '<script src="' + A + s + '"><\/script>'; }).join(''); };
    return '<!doctype html><html lang="en"><head><meta charset="utf-8"><base href="' + ROOT + '">' + js(REAL_HEAD) +
      REAL_CSS.map(function (s) { return '<link rel="stylesheet" href="' + A + s + '">'; }).join('') +
      '<script>window.FemcGame = { S: { slot: "evening" }, settings: function () { return {}; } };<\/script>' + js(REAL_DATA) +
      '</head><body class="g-page"><div id="g-app"></div><script>' + SAMPLE.toString() + '\n(' + REAL.toString() + ')(' + JSON.stringify(boot) + ');<\/script>' + js(REAL_TAIL) + '</body></html>';
  }
  function real(wrap, boot) {
    var fr = null, frame = wrap.closest('.frame') || wrap;
    function fit() { if (!fr) return; var k = frame.clientWidth / REAL_W; fr.style.height = Math.round(frame.clientHeight / k) + 'px'; fr.style.transform = 'scale(' + k + ')'; }
    return {
      open: function (b2) {
        if (fr) return;
        fr = document.createElement('iframe'); fr.className = 'real'; fr.title = 'Today’s Equinox Skills page (the game’s own markup and stylesheets)';
        fr.srcdoc = realSrc(b2 || boot); wrap.appendChild(fr); fit();
        if (window.ResizeObserver) new ResizeObserver(fit).observe(frame); else window.addEventListener('resize', fit);
        window.addEventListener('message', function (e) { if (fr && e.source === fr.contentWindow && e.data && e.data.eqb === 'toast' && SKT.onToast) SKT.onToast(e.data.t); });
      },
      send: function (m) { if (fr && fr.contentWindow) fr.contentWindow.postMessage(m, '*'); },
      ready: function () { return !!fr; }
    };
  }

  /* ── The trees, from the game's own data and rules ── */
  var W = window, D = function () { return W.FEMC_BATTLE_DATA; }, E = function () { return W.FemcBattleEngine; }, CFG = W.FEMC_GAME_CONFIG || {};
  function kindOf(n) {
    var e = n.fx || {}, k = Object.keys(e);
    if (n.center || n.crown || n.keystone) return 'key';
    if (n.memory) return 'mem';
    if (e.learn) return 'skill';
    if (k.length && k.every(function (x) { return ['st', 'ma', 'en', 'ag', 'lu', 'hp', 'sp'].indexOf(x) >= 0; })) return 'stat';
    return 'passive';
  }
  var GRP_OF = {};
  function ctx(who, smp) {
    var b = smp.b, solar = who === 'solar', list, nodes, spec = solar ? undefined : W.FemcSun.orbit(who), rank = solar ? 0 : (smp.links[who] || {}).rank || 0;
    if (solar) {
      list = E().treeNodes();
      nodes = list.map(function (n) {
        var g = W.FemcSun.groupOf(n.id) || {}, p = W.FemcSun.pos(n.id);
        var from = (n.needs || []).concat(n.any || []);
        return { id: n.id, name: n.name, desc: n.desc, cost: n.cost, kind: kindOf(n), x: p.x, y: p.y, from: from, ray: g.id || n.branch, n: n,
          grp: n.center ? 'Unveiled · the crown' : (g.name || '') + (g.world && g.world !== g.name ? ' · ' + g.world : ''), late: !!(g.eclipse || g.radiance || g.epi), choice: !!n.choice };
      });
    } else {
      var t = D().ptrees[who];
      list = E().ptreeNodes(who).filter(function (n) { return !n.rad && !n.crown2 && !n.duet; });
      nodes = list.map(function (n) {
        var p = W.FemcSun.pos(n.id, spec), bl = t.builds.find(function (x) { return x.id === n.ray; });
        var grp = n.crown ? 'The crown' : n.ray === 'core' ? 'Core' : n.ray === 'solar' ? 'Solar ray · for her' : (bl ? bl.name + ' · ' + bl.note : n.ray);
        return { id: n.id, name: n.name, desc: n.desc, cost: n.cost, kind: kindOf(n), x: p.x, y: p.y, from: n.link || [], ray: n.crown ? 'crown' : n.ray, ring: n.ring, n: n, grp: grp, build: n.build };
      });
    }
    var c = {
      who: who, solar: solar, nodes: nodes, rank: rank, smp: smp,
      byId: {}, member: D().party.find(function (m) { return m.id === who; }) || {},
      builds: solar ? D().tree.filter(function (g) { return g.ray; }).map(function (g) { return { id: g.id, name: g.name, note: g.world, angle: g.angle }; })
        : D().ptrees[who].builds.map(function (x, k) { return { id: x.id, name: x.name, note: x.note, angle: D().ptreeShape.angles[k] }; }).concat([{ id: 'solar', name: 'Solar ray', note: 'for her', angle: D().ptreeShape.solarAngle }]),
      max: solar ? null : (function () { var t = D().ptrees[who], f = D().skills[t.max.from], to = D().skills[t.max.to]; return { from: f ? f.name : t.max.from, to: to ? to.name : t.max.name }; })(),
      state: function (id) { return solar ? E().treeState(b, id, E().fragSet(b, [])) : E().ptreeState(b, who, id, rank); },
      why: function (id) { return solar ? E().treeWhy(b, id, E().fragSet(b, [])) : E().ptreeWhy(b, who, id, rank); },
      pts: function () { return solar ? b.pts : E().ptreePts(b, who); },
      lvl: function () { return E().lvlOf(b, who); },
      buy: function (id) {
        var st = c.state(id);
        if (st === 'own') return { ok: false, why: 'Already yours.' };
        var r = solar ? E().treeBuy(b, id, E().fragSet(b, [])) : E().ptreeBuy(b, who, id, rank);
        if (!r.ok) return { ok: false, why: r.why };
        if (!solar && E().kitFor(who, b).pending.length) E().forgetSkill(b, who, E().kitFor(who, b).pending[0]);
        var n = c.byId[id], sk = r.learned && r.learned.length ? D().skills[r.learned[0]] : null;
        return { ok: true, msg: r.form ? n.name + ': ' + D().personas[r.form].name + ' has awakened' : sk ? (solar ? 'Haenim' : c.member.name) + ' learned ' + sk.name : n.name + ' unlocked' };
      }
    };
    nodes.forEach(function (n) { c.byId[n.id] = n; });
    return c;
  }
  function stateWord(c, n) {
    var st = c.state(n.id), g = (D().ptreeRings || [])[(n.ring || 1) - 1] || {};
    if (st === 'own') return 'Yours';
    if (st === 'avail') return c.pts() >= n.cost ? 'Ready to unlock' : 'Needs ' + n.cost + ' point' + (n.cost === 1 ? '' : 's');
    if (st === 'lvl') return 'Opens at Lv ' + g.lvl;
    if (st === 'rank') return 'Opens at link rank ' + (n.n.rank || (n.n.crown ? 10 : g.rank || 0));
    if (st === 'taken') return 'Not chosen: she took the other one';
    if (st === 'hidden') return 'A memory first';
    if (st === 'sealed') return 'Sealed until New Game+';
    return 'Locked';
  }
  // Small glyphs in bone and red (no element colours): skill = a blade, passive = a gem, stat = a plus, key = a star, memory = ?
  var G = {
    skill: '<path d="M12 2.5l2.2 9.5L12 21.5 9.8 12z"/><path d="M7 15.5h10" stroke-width="1.6"/>',
    passive: '<path d="M12 3l7.5 4.4v9.2L12 21l-7.5-4.4V7.4z"/>',
    stat: '<path d="M10 4h4v6h6v4h-6v6h-4v-6H4v-4h6z"/>',
    key: '<path d="M12 2l2.6 6.3 6.8.5-5.2 4.4 1.6 6.6L12 16.3l-5.8 3.5 1.6-6.6-5.2-4.4 6.8-.5z"/>',
    mem: '<text x="12" y="17.5" text-anchor="middle" font-size="15" font-weight="800" stroke="none">?</text>'
  };
  function glyph(n, st) { var k = st === 'hidden' ? 'mem' : n.kind; return '<svg class="skt-g ' + k + '" viewBox="0 0 24 24" aria-hidden="true">' + G[k] + '</svg>'; }
  function face(id, expr) { var f = (CFG.faces || {})[id] || (id + '-equinox'); return '../../assets/femc/portraits/' + f + '/' + (expr || 'neutral') + '.webp'; }
  /* The shared side panel: who it is, their builds (owned / total, a pip per node), the chosen node and Unlock, the MAX line. */
  function builds(c) {
    return c.builds.map(function (g) {
      var ns = c.nodes.filter(function (n) { return n.ray === g.id; });
      return { id: g.id, name: g.name, note: g.note, total: ns.length, own: ns.filter(function (n) { return c.state(n.id) === 'own'; }).length };
    });
  }
  function panel(c, id, path) {
    var e = SKT.esc, n = c.byId[id], st = n ? c.state(n.id) : '', hid = st === 'hidden', m = c.member, link = c.smp.links[c.who];
    var head = c.solar ? '<b>Solar</b><small>Haenim · Lv ' + c.lvl() + ' · <em>' + c.pts() + ' skill point' + (c.pts() === 1 ? '' : 's') + '</em></small>'
      : '<b>' + e(m.name) + '</b><small>Lv ' + c.lvl() + (link ? ' · ' + e(link.arcana) + ' · rank ' + link.rank : '') + ' · <em>' + c.pts() + ' point' + (c.pts() === 1 ? '' : 's') + '</em></small>';
    var bl = builds(c).map(function (g) {
      var pips = ''; for (var i = 0; i < g.total; i++) pips += '<i' + (i < g.own ? ' class="on"' : '') + '></i>';
      return '<button type="button" class="skp-b' + (path === g.id ? ' on' : '') + '" data-path="' + g.id + '" aria-pressed="' + (path === g.id) + '"><b>' + e(g.name) + '</b><small>' + e(g.note || '') + '</small><span class="pips">' + pips + '</span><em>' + g.own + '/' + g.total + '</em></button>';
    }).join('');
    var btn = !n ? '' : st === 'own' ? 'Yours' : st !== 'avail' ? SKT.stateWord(c, n) : c.pts() >= n.cost ? 'Unlock · ' + n.cost + ' point' + (n.cost === 1 ? '' : 's') : 'Need ' + n.cost + ' points';
    var why = n && st !== 'own' ? c.why(n.id) : '';
    var node = !n ? '<p class="skp-hint">Pick a skill on the left.</p>'
      : '<p class="skp-k">' + e(n.grp) + (n.choice ? ' · choose one' : '') + '</p><h3>' + e(hid ? '? ? ?' : n.name) + '</h3><p class="skp-d">' + e(hid ? 'Something from another life is still hiding here.' : n.desc) + '</p>' +
        '<p class="skp-m"><span>Cost <b>' + n.cost + '</b></span><span class="st ' + st + '">' + e(SKT.stateWord(c, n)) + '</span></p>' + (why ? '<p class="skp-why">' + e(why) + '</p>' : '') +
        '<button type="button" class="skp-buy" data-buy' + (st !== 'avail' || c.pts() < n.cost ? ' disabled' : '') + '>' + e(btn) + '</button>';
    var max = c.max ? '<p class="skp-max"><small>' + (link && link.max > 10 ? 'Rank 10' : 'MAX') + '</small> <b>' + e(c.max.from) + '</b> evolves into <b>' + e(c.max.to) + '</b>.</p>' : '';
    return '<div class="skp-top"><img src="' + face(c.who, 'neutral') + '" alt="">' + '<p>' + head + '</p></div><div class="skp-bs" role="group" aria-label="Build paths">' + bl + '</div><div class="skp-n">' + node + '</div>' + max;
  }
  var SKT = window.SKT = { SAMPLE: SAMPLE, sample: function (boot) { return SAMPLE(boot || {}, W); }, ctx: ctx, glyph: glyph, gpath: function (n, st) { return G[st === 'hidden' ? 'mem' : n.kind]; }, builds: builds, panel: panel, face: face, stateWord: stateWord, real: real, onToast: null,
    esc: function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); } };
})();
