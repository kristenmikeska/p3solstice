/* FEMC revamp: the field menu (P3's dorm / field menu), opened from the HUD's Menu button or M.
   One menu for the whole game. Tabs: Party (who goes into Tartarus, levels, HP/SP, Personas), Personas (the current Persona,
   its skills and affinities; Haenim's forms; Solar's Echo, drawn by echoes-ui.js), Skills (the skill system: see SKILLS below), Equipment (weapon, armor, accessory
   per member, from the gear bought in shops or found in Tartarus), Items (consumables, gear, books, jobs), Status (Solar's
   social stats, condition, exams), Links (the social links), Journal (memory fragments), Album (the Memories album) and
   Theater (replays; both described at ALBUM and THEATER below, not in the Dark Hour), Calendar (this month), the Index
   (people, places and terms met so far: index.js draws it, data/index-*.js), and the Compendium page.
   The battle side's numbers come from the playthrough's battle save (core.js S.battleSave, shape in assets/femc/battle/save.js)
   through the battle engine (engine.js: levels, stats, skills, equipment math) and its data (data.js). Changes made here
   (party, tactics, equipment, Haenim's form) are written straight into S.battleSave, so the next fight uses them.

   The same menu opens over a fight (Tartarus's hub and access points, a fight's results, Get Ready before a boss): the battle
   frame persists its save, calls window.FemcBridge.openMenu(tab, opts) (ui.js), and reloads S.battleSave when the menu
   closes. opts (FemcMenu.open's second argument): inBattle, kind (the handoff's: tartarus / operation / scripted), onClose, required (ids who must fight: no benching), solo
   (Solar alone: no party changes, only her equipment), extra (ids to list though the calendar hasn't made them available
   yet: a searcher awakening in this very fight), items / yen (what Solar is carrying tonight: the battle's own counts),
   hp ({ id: { hp, maxHp, sp, maxSp } } mid-climb), lockParty (on a floor: the team changes only at the entrance or an access point), useItem(id,
   target) (on a floor: use a field item; returns { items, hp } or { leave: true } for an escape item; the frame applies it).

   ── SKILLS: the skill system (built 2026-10-20 from Kat's picks; FEMC-REVAMP-ROADMAP.md sections 6 and 7) ──
     - Haenim's sun (data.js tree / treeCenter, drawn by battle/sun.js): Lady Sun at the core, the Sun trunk as the corona ring,
       six rays (Striker, Trickster, Mage, Healer, Guard, Support) with keystones at the tips, hybrids where rays meet, choice
       nodes, hidden memory nodes, Unveiled as the crown. Owned ids: S.battleSave.nodes; points: S.battleSave.pts.
     - Solar's skill list: every skill she knows; she picks her eight slots freely (engine.js solarKit / equipSkill).
     - Party trees (data.js ptrees, since 2026-10-31 the orbits): each member's tree drawn radially by sun.js (FemcSun.orbit: pan,
       zoom, Fit, arrow keys like the sun); rings open by level and link rank (data.js ptreeRings, labelled on the rings), points
       from levels; MAX (rank 10) evolves a signature skill (rank 10 for every link, the ones that go to 15 too; their label says
       Rank 10). Owned ids: S.battleSave.ptree[mid]; ranks are copied into S.battleSave.ranks (syncLife).
     - Eight skill slots and "forget which?" (engine.js kitFor / forgetSkill), upgrades in place (data.js chains).
     - Respec at the Velvet Room for yen (progression.respecFee), from the field only (not in the Dark Hour).
     Rules are engine.js's (treeState / treeBuy / ptreeState / ptreeBuy / kitFor); this file only draws them and writes
     S.battleSave through G.ensureBattleSave() then G.saveQuiet(). Practice mode keeps the battle page's own tree screen.

   ── CARDS, BONDS and weapon refines (the building systems, build.js) ──
     - Cards: each fighter's six Revelation card slots (I Crown … VI Fate), the card box (filter by slot), a card's detail with
       Equip / Remove, Level up (Tarot Dust + yen), Refine (Velvet Thread + yen; R3 an Arcana Fragment), Lock and Dismantle
       (two presses), and the skill cards Shuffle Time gives (teach one to a member). Faces are Kat's set art in a frame drawn in code (cardFace → icons.js revCard).
     - Bonds: every met link's perks (Battle / Assist / Tartarus / Daily / MAX), earned or not, paused (reversed) or waiting on a
       system that isn't built yet. The Links tab shows a link's perks when you pick it.
     - Equipment: weapon art (Solar's naginatas) and Refine (+1 to +5, materials or a spare copy) / Forge (+6 to +15, spare
       copies) on the weapon slot, and Salvage (spare weapons into Tarot Dust, two presses) under it (build.js WREF).
     Money: in the field the life sim's yen (G.addYen); in the Dark Hour the battle save's (the fight reports the change back).

   ── COLLECTION (gacha.js draws and wires it): the capsule machine's keychains by set, phone cases (pick one for the phone),
     and both machines' counters (turns, tickets, Capsule Stars, Velvet draws and plumes). */
window.FemcMenu = (() => {
  const G = window.FemcGame, UI = () => window.FemcGameUI, SC = window.FemcScene;
  const D = () => window.FEMC_BATTLE_DATA, E = () => window.FemcBattleEngine, BS = () => window.FemcBattleSave;
  const S = () => G.S;
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const yen = n => `¥${Math.round(n || 0).toLocaleString('en-US')}`;
  const AFF = { normal: '–', weak: 'Wk', resist: 'Rs', null: 'Nu', drain: 'Dr', repel: 'Rp' };
  const TABS = [['party', 'Party'], ['personas', 'Personas'], ['skills', 'Skills'], ['equip', 'Equipment'], ['cards', 'Cards'], ['items', 'Items'], ['collection', 'Collection'], ['wardrobe', 'Wardrobe'], ['links', 'Links'], ['bonds', 'Bonds'], ['status', 'Status'], ['calendar', 'Calendar'], ['journal', 'Journal'], ['album', 'Album'], ['theater', 'Theater'], ['index', 'Index'], ['tips', 'Tips'], ['compendium', 'Compendium']];
  // The menu's groups (Kat, Nov 3 2026: "better, less messy menu"): the menu screen lists one entry per group (data-home = its
  // first tab), a page's top strip has one button per group and a second strip the group's own tabs. TABS is in group order,
  // so [ ] still steps through every tab one by one.
  const GROUPS = [['party', 'Party', ['party']], ['personas', 'Personas', ['personas']], ['skills', 'Skills', ['skills']], ['equip', 'Equipment', ['equip', 'cards']],
    ['items', 'Items', ['items', 'collection']], ['wardrobe', 'Wardrobe', ['wardrobe']], ['links', 'Links', ['links', 'bonds']], ['status', 'Status', ['status', 'calendar']],
    ['journal', 'Records', ['journal', 'album', 'theater', 'index', 'tips', 'compendium']]]; // index: the Index (index.js, Nov 11 2026)
  // Tabs another game leaves out (FEMC_GAME_CONFIG.hideTabs; Equinox, Kat, Dec 5 2026: no Solstice Wardrobe or Boutique there
  // until Equinox has its own). A hidden tab can't be opened, and a group left empty goes too. Unset (Solstice): nothing changes.
  const HIDE_TABS = new Set((window.FEMC_GAME_CONFIG || {}).hideTabs || []);
  if (HIDE_TABS.size) {
    for (let i = TABS.length; i--;) if (HIDE_TABS.has(TABS[i][0])) TABS.splice(i, 1);
    for (let i = GROUPS.length; i--;) { GROUPS[i][2] = GROUPS[i][2].filter(k => !HIDE_TABS.has(k)); if (!GROUPS[i][2].length) GROUPS.splice(i, 1); else GROUPS[i][0] = GROUPS[i][2][0]; }
  }
  const groupOf = k => GROUPS.find(g => g[2].includes(k)) || GROUPS[0];
  const BLD = () => window.FemcBuild || null;
  // Kat's tab icons (batch 43, art/icons/<tab>.webp) sit before each label; a tab without one (or a file that fails) is text only.
  const TAB_ICONS = new Set(['party', 'personas', 'skills', 'cards', 'equip', 'items', 'collection', 'status', 'links', 'bonds', 'journal', 'album', 'theater', 'calendar', 'compendium']);
  const tabIco = k => (TAB_ICONS.has(k) ? `<img class="g-tab-ico" src="${G.base}assets/femc/game/art/icons/${k}.webp?v=1" alt="" onerror="this.remove()">` : '');
  let o = null, tab = 'party', sel = {}, opts = {};

  /* ── Battle-side helpers (no fight running: the engine is asked for numbers only) ── */
  // The battle save, normalized once and then reused while it's still the playthrough's (ensureBattleSave makes a fresh copy
  // each call, so two calls in one action would otherwise edit different objects).
  let bsCache = null;
  const bsave = () => (bsCache && bsCache === S().battleSave ? bsCache : (bsCache = G.ensureBattleSave()));
  const member = id => D().party.find(m => m.id === id);
  // Members the calendar allows today (plus opts.extra), in the battle game's order, Solar first. Unknown ids are skipped.
  const roster = () => { const ids = new Set(G.available().concat(opts.extra || [])); return D().party.filter(m => ids.has(m.id)); };
  const required = id => (opts.required || []).includes(id);
  const inParty = id => id === 'solar' || (bsave().party || []).includes(id);
  const lvOf = id => E().lvlOf(bsave(), id);
  const unit = id => { try { return E().buildUnit(id, bsave(), {}); } catch (e) { return null; } };
  const personaOf = id => D().personas[E().personaId(id, bsave())];
  const elIcon = el => (window.FemcBattleArt ? window.FemcBattleArt.icon(el) : '');
  const skillChips = ids => `<ul class="g-chips">${ids.map(id => { const s = D().skills[id]; return s ? `<li title="${esc(s.desc || '')}">${s.icon && window.FemcIcons ? window.FemcIcons.svg(s.icon, null, 'bt-ico sk') : elIcon(s.el)}<span>${esc(s.name)}</span></li>` : ''; }).join('')}</ul>`;
  // The story hides Solar's face until she has her armband; the menu shows the battle game's portraits (data.js portraits).
  const face = (id, f = 'neutral') => {
    const src = G.portrait(id, f) || (member(id) && D().portraits ? `${D().portraits}${id}/${f}.webp` : null);
    return src ? `<img src="${src}" alt="">` : `<span>${esc(G.name(id)[0] || '?')}</span>`;
  };
  // A member's HP/SP: tonight's numbers mid-climb (opts.hp), otherwise full.
  const bars = (id, u) => { const h = (opts.hp || {})[id] || {}, mh = h.maxHp || u.maxHp, ms = h.maxSp || u.maxSp, hp = h.hp ?? mh, sp = h.sp ?? ms;
    return `<span class="g-pm-bars"><span class="g-bar hp"><small>HP</small><i style="--w:${Math.round(hp / mh * 100)}%"></i><b>${hp}</b></span><span class="g-bar sp"><small>SP</small><i style="--w:${Math.round(sp / ms * 100)}%"></i><b>${sp}</b></span></span>`; };
  const tacticOf = id => (id === 'solar' ? 'direct' : ((bsave().tactics || {})[id] || 'direct'));
  const affChips = aff => `<div class="g-affs">${D().affinityOrder.map(x => { const a = aff[x] || 'normal'; return `<span class="g-aff ${a}" title="${esc(D().elements[x].name)}: ${a}">${elIcon(x)}<em>${AFF[a]}</em></span>`; }).join('')}</div>`;

  /* ── Tabs ── */
  function partyTab() {
    const b = bsave(), list = roster();
    const list2 = opts.solo ? list.filter(m => m.id === 'solar') : list;
    const card = m => {
      const u = unit(m.id), p = personaOf(m.id), on = inParty(m.id), slot = m.id === 'solar' ? 1 : (b.party.indexOf(m.id) + 2), tac = D().tactics[tacticOf(m.id)];
      const tag = m.id === 'solar' ? 'Leader' : required(m.id) ? 'Required' : on ? `In · ${slot}` : 'Bench';
      return `<div class="g-pm-wrap"><button type="button" class="g-pm${on ? ' in' : ''}${m.id === 'solar' ? ' lead' : ''}${required(m.id) ? ' req' : ''}" data-pm="${m.id}" aria-pressed="${on}" style="--c:${m.color || '#ff4f9e'}">
        <i class="g-pm-pic">${face(m.id, m.faces?.idle || 'serious')}</i>
        <span class="g-pm-info"><b>${esc(m.name)}<small>Lv ${lvOf(m.id)}</small></b><span class="g-pm-per">${esc(p?.name || '')}${p?.arcana ? ` · ${esc(p.arcana)}` : ''}</span>
          ${u ? bars(m.id, u) : ''}
          <span class="g-pm-role">${esc(m.role || '')}</span></span>
        <em class="g-pm-slot">${tag}</em></button>
        ${m.id === 'solar' ? '<span class="g-pm-tac lead">Always Direct</span>' : `<button type="button" class="g-pm-tac" data-tac="${m.id}" title="${esc(tac?.desc || '')}">Tactic · <b>${esc(tac?.name || 'Direct Command')}</b></button>`}</div>`;
    };
    const head = opts.solo ? 'Solar fights this one alone.' : opts.lockParty ? 'The team is set for this climb. Change it at the entrance or an access point.'
      : `Pick up to three to fight beside Solar. The bench still earns ${Math.round(D().progression.benchShare * 100)}% of the EXP.${(opts.required || []).length ? ` ${opts.required.map(id => esc(member(id)?.name || id)).join(' and ')} must take part.` : ''}${G.navigator() ? ` ${esc(G.name(G.navigator()))} navigates.` : ''}`;
    return `<p class="g-note">${head} Tactics: Direct lets you choose; the others act on their own.</p>
      <div class="g-pm-grid">${list2.map(card).join('')}</div>`;
  }
  function wireParty(el) {
    el.querySelectorAll('[data-pm]').forEach(bt => bt.addEventListener('click', () => {
      const id = bt.dataset.pm; if (id === 'solar' || opts.solo) return;
      if (opts.lockParty) { G.toast('note', 'Change the party at the entrance or an access point.'); G.sfx('femc-hover'); return; }
      const b = bsave(), at = b.party.indexOf(id);
      if (at >= 0 && required(id)) { G.toast('note', `${member(id).name} must take part in this fight.`); G.sfx('femc-hover'); return; }
      if (at >= 0) b.party.splice(at, 1);
      else if (b.party.length >= 3) { G.toast('note', 'The party is full. Bench someone first.'); return; }
      else b.party.push(id);
      // Tonight's team is remembered for the next Tartarus night (not a story fight's lineup).
      if (!opts.inBattle || opts.kind === 'tartarus') S().tartarus.lastParty = ['solar', ...b.party];
      G.saveQuiet(); G.sfx('femc-click'); render(id);
    }));
    el.querySelectorAll('[data-tac]').forEach(bt => bt.addEventListener('click', () => {
      const id = bt.dataset.tac, b = bsave(), order = Object.keys(D().tactics);
      b.tactics = b.tactics || {};
      b.tactics[id] = order[(order.indexOf(tacticOf(id)) + 1) % order.length];
      if (b.tactics[id] === 'direct') delete b.tactics[id];
      G.saveQuiet(); G.sfx('femc-hover'); render(`[data-tac="${id}"]`);
    }));
  }
  // Dec 31 2026 (Equinox party.js drag and drop, Kat): put `id` at party position `to` (0-2, the slots after Solar), swapping
  // with whoever is there (a bench member takes their place and they go to the bench), or bench them with to = -1. Same
  // rules as a click: Solar and solo fights never move, a locked party says so, a required member can't be benched, and a
  // full party needs a swap. Returns true when something changed.
  function partyPlace(id, to) {
    if (!o || tab !== 'party' || !id || id === 'solar' || opts.solo) return false;
    if (opts.lockParty) { G.toast('note', 'Change the party at the entrance or an access point.'); G.sfx('femc-hover'); return false; }
    const b = bsave(), p = b.party.slice(), at = p.indexOf(id), no = n => { G.toast('note', `${member(n).name} must take part in this fight.`); G.sfx('femc-hover'); return false; };
    if (to < 0) { if (at < 0) return false; if (required(id)) return no(id); p.splice(at, 1); }
    else {
      to = Math.max(0, Math.min(2, to | 0));
      const other = p[to];
      if (at === to) return false;
      if (at >= 0) { if (to >= p.length) { p.splice(at, 1); p.push(id); } else { p[at] = other; p[to] = id; } }
      else if (to < p.length) { if (required(other)) return no(other); p[to] = id; }
      else if (p.length >= 3) { G.toast('note', 'The party is full. Drop onto someone to swap.'); return false; }
      else p.push(id);
    }
    b.party.splice(0, b.party.length, ...p);
    if (!opts.inBattle || opts.kind === 'tartarus') S().tartarus.lastParty = ['solar', ...b.party];
    G.saveQuiet(); G.sfx('femc-click'); render(`[data-pm="${id}"]`);
    return true;
  }
  // Dec 31 2026 (Equinox drag and drop on Solar's skill list, Kat): src = { lib: skillId } or { slot: i }; to = a slot index
  // (the engine swaps if the skill is already in another slot, or replaces what's there) or -1 to take it out of her slots.
  function skillDrop(src, to) {
    if (!o || tab !== 'skills' || sel.sk !== 'solar' || !src) return false;
    const k = kitOf('solar'), id = src.lib || (src.slot != null ? k.slots[src.slot] : null);
    if (!id) return false;
    E().seenSkill(bsave(), id);
    if (to < 0) {
      if (!k.slots.includes(id)) return false;
      E().unequipSkill(bsave(), id); sel.libSlot = null; sel.pick = null; sel.lib = id; G.sfx('femc-hover'); G.saveQuiet();
      G.toast('note', `${D().skills[id].name} is back in her list.`); render(`[data-lib="${id}"]`); return true;
    }
    if (k.slots[to] === id) return false;
    const ok = libEquip(id, to); render(`[data-slot="${Math.min(to, kitOf('solar').slots.length - 1)}"]`); return ok;
  }
  function personasTab() {
    const b = bsave(), list = roster();
    const id = sel.persona && list.some(m => m.id === sel.persona) ? sel.persona : 'solar';
    const m = member(id), p = personaOf(id), u = unit(id), kit = E().kitFor(id, b), skills = kit.slots.concat(kit.sig ? [kit.sig] : []);
    const forms = ['haenim'].concat(E().formsList());
    const formsHtml = id === 'solar' ? `<h3>Forms</h3><div class="g-forms">${forms.map(f => { const fp = D().personas[f], ok = E().formUnlocked(b, f), on = (b.form || 'haenim') === f; return `<button type="button" class="g-form${ok ? '' : ' lock'}${on ? ' on' : ''}" data-form="${f}"${ok ? '' : ' disabled'} style="--c:${fp.color || '#ff4f9e'}"><img src="${fp.art}" alt=""><b>${esc(fp.name)}</b><small>${ok ? esc(fp.theme || 'Base form') : 'Not yet'}</small>${on ? '<i>In use</i>' : ''}</button>`; }).join('')}</div>` : '';
    return `<div class="g-pv">
      <div class="g-pv-who">${list.map(x => `<button type="button" class="g-who-mini${x.id === id ? ' on' : ''}" data-pv="${x.id}" title="${esc(x.name)}"><i>${face(x.id, x.faces?.idle || 'serious')}</i><b>${esc(x.name)}</b></button>`).join('')}</div>
      <div class="g-pv-main"><div class="g-pv-art"><img src="${p.art}" alt="${esc(p.name)}"></div>
        <div class="g-pv-card"><p class="g-kicker">${esc(p.arcana || '')} · ${esc(m.name)}${inParty(id) ? ' · in the party' : ''}</p><h2>${esc(p.name)}${p.ko ? ` <span class="ko">${esc(p.ko)}</span>` : ''}</h2>
          ${u ? `<p class="g-pv-stats">${[['HP', u.maxHp], ['SP', u.maxSp], ['St', u.st], ['Ma', u.ma], ['En', u.en], ['Ag', u.ag], ['Lu', u.lu]].map(([k, v]) => `<span><small>${k}</small><b>${v}</b></span>`).join('')}</p>` : ''}
          ${affChips(u ? u.aff : p.aff || {})}
          <h3>Skills <small>${kit.slots.length} / ${D().skillSlots}</small></h3>${skillChips(skills)}${kit.pending.length ? `<p class="g-note">A new skill is waiting: choose one to forget on the Skills tab.</p>` : ''}
          ${p.blurb ? `<p class="g-note">${esc(p.blurb)}</p>` : ''}${formsHtml}${id === 'solar' && window.FemcEchoUI ? window.FemcEchoUI.personaHtml(b) : ''}</div></div></div>`;
  }
  function wirePersonas(el) {
    el.querySelectorAll('[data-pv]').forEach(bt => bt.addEventListener('click', () => { sel.persona = bt.dataset.pv; G.sfx('femc-hover'); render(); }));
    el.querySelectorAll('[data-form]').forEach(bt => bt.addEventListener('click', () => { const b = bsave(); if (!E().formUnlocked(b, bt.dataset.form)) return; b.form = bt.dataset.form; G.saveQuiet(); G.sfx('femc-rankup'); render(); }));
    // Solar's Echo (echoes-ui.js): equip / take off / the Compendium.
    window.FemcEchoUI?.wirePersona(el, render);
  }
  /* ── SKILLS: the skill system (Kat's picks; rules in engine.js, nodes in data.js tree / treeCenter / ptrees) ──
     The who-bar picks Solar or a party member. Solar has two views: the Sun (Haenim's radial tree, drawn by sun.js: drag to pan,
     wheel / pinch / + − to zoom, ◎ for the whole sun, the ray chips jump to a ray) and her Skill list (every skill she knows;
     pick which eight sit in her slots, any time outside a fight). A node is selected with a click, a tap or the arrow keys
     (pad: the D-pad); clicking / Enter on the selected node buys it (so does the Unlock button). A party member's tree is their
     orbit (the same interaction; the build chips jump to a build); their ninth skill opens "forget which?" right here (Solar never forgets: her extras wait in her list). Respec is
     the Velvet Room's (a yen fee, outside the Dark Hour). Forms awaken from the keystones and are switched on the Personas tab. */
  const skMembers = () => roster().filter(m => m.id === 'solar' || D().ptrees[m.id]);
  const frags = () => E().fragSet(bsave(), S().fragments || []);
  const rankOf = id => +(((S().links || {})[id] || {}).rank) || 0;
  const skIcon = id => { const sk = D().skills[id] || {}; return sk.icon && window.FemcIcons ? window.FemcIcons.svg(sk.icon, null, 'bt-ico sk') : (elIcon(sk.el) || (window.FemcSun ? window.FemcSun.glyph({ fx: { learn: id } }, 'own') : '')); };
  const kitOf = id => E().kitFor(id, bsave());
  const fee = (who, spent) => { const f = D().progression.respecFee; return Math.max(f.min, Math.round(spent * (who === 'solar' ? f.solar : f.party))); };
  /* An orbit's rings for sun.js: what opens each (level, link rank), and whether it's open for this member now. */
  function orbitRings(mid) {
    const L = lvOf(mid), rank = rankOf(mid);
    return D().ptreeRings.map((g, i) => ({ ring: i + 1, open: L >= g.lvl && rank >= (g.rank || 0),
      label: i === 0 ? '' : [g.lvl > 1 && !(i > 3) ? `Lv ${g.lvl}` : '', g.rank ? `Rank ${g.rank}` : ''].filter(Boolean).join(' · ') }));
  }
  const hState = id => E().treeState(bsave(), id, frags());
  function nodeBtn(g, st, on) {
    const n = g.n, hid = st === 'hidden';
    return `<button type="button" class="g-hn ${st}${n.keystone ? ' key' : ''}${g.mem ? ' mem' : ''}${n.choice ? ' choice' : ''}${g.center ? ' center' : ''}${on ? ' sel' : ''}" data-hn="${n.id}" style="--c:${g.b ? g.b.color : 'var(--pink)'}" aria-pressed="${st === 'own'}" aria-label="${esc(hid ? 'Hidden memory node' : n.name)}: ${st}">
      <i class="gem" aria-hidden="true"></i><b>${esc(hid ? '? ? ?' : n.name)}</b><small>${st === 'own' ? '✓' : `${n.cost}`}</small></button>`;
  }
  function kitHtml(id) {
    const k = kitOf(id), N = D().skillSlots;
    const rows = Array.from({ length: N }, (_, i) => { const s = k.slots[i], sk = s && D().skills[s]; return `<li${sk ? ` title="${esc(sk.desc || '')}"` : ' class="empty"'}><em>${i + 1}</em>${sk ? `${skIcon(s)}<span>${esc(sk.name)}</span>` : '<span>—</span>'}</li>`; }).join('');
    const more = id === 'solar' ? `<button type="button" class="g-btn small" data-skmode="list">Skill list · ${k.library.length} known${k.fresh.length ? ` · ${k.fresh.length} new` : ''}</button>` : '';
    return `<h3>Skills <small>${k.slots.length} / ${N}</small></h3><ol class="g-sk-kit">${rows}${k.sig ? `<li class="sig" title="${esc(D().skills[k.sig].desc || '')}"><em>★</em>${skIcon(k.sig)}<span>${esc(D().skills[k.sig].name)}</span></li>` : ''}</ol>${more}`;
  }
  function pendingBanner() {
    const waiting = skMembers().filter(m => kitOf(m.id).pending.length);
    return waiting.length && !sel.forget ? `<div class="g-sk-banner">${waiting.map(m => `<button type="button" class="g-btn small pink" data-sk-forget="${m.id}">${esc(m.name)}: a new skill is waiting · forget which?</button>`).join('')}</div>` : '';
  }
  function forgetHtml(mid) {
    const k = kitOf(mid), fresh = k.pending[0];
    if (!fresh) return '';
    const m = member(mid), list = k.slots.concat([fresh]);
    return `<div class="g-sk-forget" role="group" aria-label="Forget a skill"><p class="g-kicker">${esc(m.name)} · ${D().skillSlots} skill slots</p><h2>Forget a skill?</h2>
      <p>${esc(m.name)} wants to learn <b>${esc(D().skills[fresh].name)}</b>, but ${esc(personaOf(mid).name)} already holds ${D().skillSlots}. Choose one to forget; it won’t come back by itself. Choose the new one to skip it.</p>
      <ul class="g-sk-flist">${list.map(id => `<li><button type="button" class="g-sk-fb${id === fresh ? ' new' : ''}${sel.armed === id ? ' armed' : ''}" data-forget="${id}">${skIcon(id)}<b>${esc(D().skills[id].name)}${id === fresh ? ' <em>NEW</em>' : ''}</b><small>${sel.armed === id ? (id === fresh ? 'Press again: don’t learn it' : 'Press again to forget it') : esc(D().skills[id].desc || '')}</small></button></li>`).join('')}</ul></div>`;
  }
  function velvetHtml(who) {
    const b = bsave(), solar = who === 'solar', spent = solar ? E().treeSpent(b) : E().ptreeSpent(b, who), cost = fee(who, spent), name = solar ? 'Haenim' : member(who).name;
    return `<div class="g-sk-velvet" role="group" aria-label="The Velvet Room"><p class="g-kicker">The Velvet Room</p><h2>Rewrite the ${solar ? 'sun' : 'tree'}?</h2>
      <p>“The threads can be unpicked and woven again,” Elizabeth says, turning a page. ${esc(name)}’s ${spent} spent point${spent === 1 ? '' : 's'} come back to be spent anew${solar ? '; forms that have awakened stay awake, and every skill she knows stays in her list until she learns it again' : ''}. The fee is <b>${yen(cost)}</b>.</p>
      <div class="g-row"><button type="button" class="g-btn pink" data-velvet-ok${S().yen < cost || !spent ? ' disabled' : ''}>${!spent ? 'Nothing to rewrite' : S().yen < cost ? `Not enough yen (${yen(S().yen)})` : `Pay ${yen(cost)} · respec`}</button><button type="button" class="g-btn" data-velvet-no>Not now</button></div></div>`;
  }
  const rayOf = n => (n.center ? { id: 'center', name: 'Unveiled', world: 'The crown', color: '#fff2b0' } : (window.FemcSun && window.FemcSun.groupOf(n.id)) || D().tree.find(g => g.nodes.some(x => x.id === n.id)) || {});
  const sunGlyph = (n, s) => { const id = n.fx && n.fx.learn, sk = id && D().skills[id]; return s !== 'hidden' && sk && sk.icon && window.FemcIcons ? window.FemcIcons.svg(sk.icon, null, '') : window.FemcSun.glyph(n, s); };
  function solarTop(b) {
    const k = kitOf('solar'), list = sel.skmode === 'list';
    return `<div class="g-sk-top"><p><b>Haenim</b> · Lv ${b.lvl} · <span class="g-sk-pts">${b.pts} skill point${b.pts === 1 ? '' : 's'}</span><small>from levels, full moons and memory fragments</small></p>
        <button type="button" class="g-btn small" data-velvet="solar"${opts.inBattle ? ' disabled title="The Velvet Room’s door is in town, not in the Dark Hour."' : ''}>Velvet Room · Respec</button></div>
      <div class="g-sk-mode" role="tablist"><button type="button" role="tab" class="g-chip${list ? '' : ' on'}" data-skmode="sun" aria-selected="${!list}">The Sun</button><button type="button" role="tab" class="g-chip${list ? ' on' : ''}" data-skmode="list" aria-selected="${list}">Skill list <em>${k.library.length}</em>${k.fresh.length ? `<i class="g-new">NEW</i>` : ''}</button></div>`;
  }
  function haenimView() {
    const b = bsave(), fr = frags(), all = E().treeNodes();
    if (sel.skmode === 'list') return solarTop(b) + libraryView();
    if (!all.some(n => n.id === sel.hn)) sel.hn = (all.find(n => hState(n.id) === 'avail') || all[0]).id;
    const n = E().treeNode(sel.hn), st = hState(n.id), why = E().treeWhy(b, n.id, fr), afford = b.pts >= n.cost, ray = rayOf(n);
    const between = n.between ? n.between.map(r => (D().tree.find(g => g.id === r) || {}).name).join(' × ') : '';
    const rk = n.rad ? E().radOf(b, n.rad) : 0, rayName = id => (D().tree.find(g => g.id === id) || {}).name || '';
    const btn = n.rad ? (st === 'own' ? `Radiance ${rk}/${D().radiance.max}` : st === 'sealed' ? 'Sealed' : afford ? `Buy · ${n.cost} SP · ${rk}/${D().radiance.max}` : `Need ${n.cost} SP`)
      : st === 'own' ? 'Unlocked' : st !== 'avail' ? (st === 'taken' ? 'Not chosen' : st === 'hidden' ? 'A memory first' : st === 'sealed' ? 'Sealed' : 'Locked') : afford ? `Unlock · ${n.cost} SP` : `Need ${n.cost} SP`;
    // Rays, then the late-game chips: the Eclipse ring and the epilogue branches.
    const epiOn = ray.epi ? ' on' : '';
    const rays = D().tree.filter(g => g.ray).map(g => `<button type="button" class="g-chip${ray.id === g.id ? ' on' : ''}" data-ray="${g.id}" style="--c:${g.color}">${esc(g.name)}<small>${esc(g.world)}</small></button>`).join('')
      + `<button type="button" class="g-chip${ray.eclipse || ray.radiance ? ' on' : ''}" data-ray="eclipse" style="--c:#ff4f9e">Eclipse<small>New Game+</small></button>`
      + `<button type="button" class="g-chip${epiOn}" data-ray="epilogues" style="--c:#ffc0d8">Epilogues<small>after each world</small></button>`;
    const kicker = [ray.hybrid ? `Hybrid · ${between}` : ray.eclipse ? (n.seg ? `Eclipse · ${rayName(n.seg)}${n.solstice ? ' · Solstice' : ''}` : 'Eclipse · the crown') : ray.radiance ? `Radiance · ${rayName(n.rad)} · repeatable`
      : ray.epi ? `${ray.name} · epilogue branch · ${between}` : `${ray.name}${ray.world ? ' · ' + ray.world : ''}`, n.choice ? 'choose one' : '', n.memory ? 'memory' : '', n.keystone && !n.solstice ? 'keystone' : ''].filter(Boolean).join(' · ');
    return `${solarTop(b)}<div class="g-sun-rays" role="toolbar" aria-label="Rays">${rays}</div>
      <div class="g-sk-main g-sun-main"><div class="g-sunvp sun-vp" aria-label="Haenim’s sun">${window.FemcSun.html({ state: hState, sel: sel.hn, glyph: sunGlyph, base: 'g-sn', badge: n0 => (n0.rad ? `${E().radOf(b, n0.rad)}/${D().radiance.max}` : null) })}</div>
        <aside class="g-sk-detail" style="--c:${ray.color || 'var(--pink)'}"><p class="g-kicker">${esc(kicker)}</p>
          <h3 class="g-sk-name">${esc(st === 'hidden' ? '? ? ?' : n.name)}</h3><p>${st === 'hidden' ? 'Something from another life is still hiding here.' : esc(n.desc)}</p>
          ${why ? `<p class="g-sk-why">${esc(why)}</p>` : ''}
          <button type="button" class="g-btn pink" data-sk-buy${st !== 'avail' || !afford ? ' disabled' : ''}>${btn}</button>
          ${kitHtml('solar')}</aside></div>`;
  }
  /* Solar's skill list: her eight slots, every skill she knows (filter by kind), and a detail with Equip / Swap / Remove.
     Pick a slot then a skill (it goes in that slot), or a skill then Equip (a free slot, or pick the slot to swap). */
  const LIB_F = [['all', 'All'], ['attack', 'Physical'], ['magic', 'Magic'], ['heal', 'Healing'], ['support', 'Support']];
  const libKind = id => { const s = D().skills[id] || {}; if (['dmg', 'insta'].includes(s.type)) return E().PHYS.has(s.el) ? 'attack' : 'magic'; if (['heal', 'revive', 'cure', 'ward'].includes(s.type)) return 'heal'; return 'support'; };
  const costTxt = s => (s.cost ? (s.cost.sp ? `${s.cost.sp} SP` : `${s.cost.hp}% HP`) : '');
  function libraryView() {
    const k = kitOf('solar'), N = D().skillSlots, f = sel.libf || 'all';
    const eqd = id => k.slots.indexOf(id);
    if (sel.lib && !k.library.includes(sel.lib)) sel.lib = null;
    if (!sel.lib) sel.lib = k.slots[0] || k.library[0] || null;
    const slots = Array.from({ length: N }, (_, i) => { const s = k.slots[i], sk = s && D().skills[s]; return `<li><button type="button" class="g-lib-slot${sel.libSlot === i ? ' on' : ''}${sel.pick ? ' pick' : ''}${s && s === sel.lib ? ' cur' : ''}" data-slot="${i}" aria-label="Slot ${i + 1}: ${esc(sk ? sk.name : 'empty')}"><em>${i + 1}</em>${sk ? `${skIcon(s)}<span>${esc(sk.name)}</span>` : '<span class="empty">Empty</span>'}</button></li>`; }).join('');
    const sig = k.sig ? `<li><span class="g-lib-slot sig"><em>★</em>${skIcon(k.sig)}<span>${esc(D().skills[k.sig].name)}</span><small>form signature</small></span></li>` : '';
    const list = k.library.filter(id => f === 'all' || libKind(id) === f);
    const rows = list.map(id => { const s = D().skills[id], i = eqd(id); return `<li><button type="button" class="g-lib-sk${id === sel.lib ? ' on' : ''}${i >= 0 ? ' eq' : ''}" data-lib="${id}">${skIcon(id)}<b>${esc(s.name)}${k.fresh.includes(id) ? ' <i class="g-new">NEW</i>' : ''}</b><small>${esc(costTxt(s))}</small>${i >= 0 ? `<em>Slot ${i + 1}</em>` : ''}</button></li>`; }).join('') || '<li class="g-note">Nothing of this kind yet.</li>';
    const s = sel.lib && D().skills[sel.lib], at = sel.lib ? eqd(sel.lib) : -1;
    const action = !s ? '' : at >= 0 ? `<button type="button" class="g-btn" data-lib-remove>Take out of slot ${at + 1}</button>`
      : sel.libSlot != null ? `<button type="button" class="g-btn pink" data-lib-equip>Put in slot ${sel.libSlot + 1}</button>`
      : k.slots.length < N ? `<button type="button" class="g-btn pink" data-lib-equip>Equip</button>`
      : `<button type="button" class="g-btn pink" data-lib-equip>Swap in…</button>`;
    const hint = sel.pick ? `<p class="g-sk-why">Pick a slot for ${esc(D().skills[sel.pick].name)}.</p>` : sel.libSlot != null ? `<p class="g-sk-why">Slot ${sel.libSlot + 1} picked: choose a skill for it.</p>` : '';
    return `<div class="g-lib">
      <section class="g-lib-slots"><h3>In her slots <small>${k.slots.length} / ${N}</small></h3>${libPresetBar(k)}<ol>${slots}${sig}</ol><p class="g-note">Swap freely outside a fight. In battle she uses these eight.</p></section>
      <section class="g-lib-all"><h3>Every skill she knows <small>${k.library.length}</small></h3><div class="g-lib-f" role="tablist">${LIB_F.map(([id, nm]) => `<button type="button" class="g-chip${f === id ? ' on' : ''}" data-libf="${id}">${nm}</button>`).join('')}</div><ul>${rows}</ul></section>
      <aside class="g-sk-detail g-lib-detail">${s ? `<p class="g-kicker">${esc(LIB_F.find(x => x[0] === libKind(sel.lib))[1])}${costTxt(s) ? ' · ' + esc(costTxt(s)) : ''}</p><h3 class="g-sk-name">${skIcon(sel.lib)} ${esc(s.name)}</h3><p>${esc(s.desc || '')}</p>${hint}${action}` : '<p class="g-note">She doesn’t know any skills yet.</p>'}</aside></div>`;
  }
  // Dec 31 2026 (Equinox, Kat: "a reset button / clear button for the skill slots, perhaps a preset option ... multiple solar
  // builds"): Clear empties her eight slots; four presets (S.skillPresets, in the playthrough save) each remember a slot
  // list: Save stores the slots as they are now, the preset's name loads it (skills she no longer knows are skipped).
  // Equinox only (FEMC_GAME_CONFIG.id); Solstice's list is unchanged.
  const PRESETS = 4, presetsOn = () => (window.FEMC_GAME_CONFIG || {}).id === 'equinox';
  const presets = () => { const a = Array.isArray(S().skillPresets) ? S().skillPresets : (S().skillPresets = []); while (a.length < PRESETS) a.push(null); return a; };
  function libPresetBar(k) {
    if (!presetsOn()) return '';
    const P = presets(), same = p => p && p.slots.length === k.slots.length && p.slots.every((x, i) => x === k.slots[i]);
    return `<div class="g-lib-presets" role="group" aria-label="Builds">${P.slice(0, PRESETS).map((p, i) => `<span class="g-lib-pre${p ? '' : ' none'}${same(p) ? ' on' : ''}">`
      + `<button type="button" class="g-lib-pre-load" data-preset-load="${i}"${p ? '' : ' disabled'} title="${p ? esc(p.slots.map(x => (D().skills[x] || {}).name || x).join(', ')) : 'Empty: press Save to keep the slots you have now'}">Build ${i + 1}${p ? ` <small>${p.slots.length}</small>` : ''}</button>`
      + `<button type="button" class="g-lib-pre-save" data-preset-save="${i}" title="Save the slots you have now as Build ${i + 1}">Save</button></span>`).join('')}`
      + `<button type="button" class="g-btn small g-lib-clear" data-lib-clear${k.slots.length ? '' : ' disabled'}>Clear slots</button></div>`;
  }
  function libClear() {
    const b = bsave(), k = kitOf('solar');
    k.slots.slice().forEach(id => E().unequipSkill(b, id));
    sel.libSlot = null; sel.pick = null; G.sfx('femc-hover'); G.saveQuiet(); G.toast('note', 'Her slots are empty.');
  }
  function libPresetSave(i) {
    const k = kitOf('solar'), P = presets();
    if (!k.slots.length) { G.toast('note', 'Her slots are empty: nothing to save.'); G.sfx('femc-hover'); return; }
    P[i] = { slots: k.slots.slice() }; G.sfx('femc-click'); G.saveQuiet(); G.toast('note', `Saved as Build ${i + 1}.`);
  }
  function libPresetLoad(i) {
    const p = presets()[i]; if (!p) return;
    const b = bsave(), k = kitOf('solar');
    k.slots.slice().forEach(id => E().unequipSkill(b, id));
    let put = 0, miss = 0;
    p.slots.forEach(id => { if (E().equipSkill(b, id, null).ok) put++; else miss++; });
    sel.libSlot = null; sel.pick = null; G.sfx('femc-click'); G.saveQuiet();
    G.toast('note', `Build ${i + 1} loaded${miss ? ` (${miss} skill${miss === 1 ? '' : 's'} she doesn’t know any more left out)` : ''}.`);
  }
  function libEquip(id, i) {
    const b = bsave(), r = E().equipSkill(b, id, i);
    if (!r.ok) { G.toast('note', r.why); G.sfx('femc-hover'); return false; }
    sel.pick = null; sel.libSlot = null; sel.lib = id;
    G.sfx('femc-click'); G.saveQuiet();
    const at = kitOf('solar').slots.indexOf(id);
    G.toast('note', `${D().skills[id].name} → slot ${at + 1}.`);
    return true;
  }
  function partyView(mid) {
    const b = bsave(), m = member(mid), t = D().ptrees[mid], rank = rankOf(mid), list = E().ptreeNodes(mid), pts = E().ptreePts(b, mid), spec = window.FemcSun.orbit(mid);
    const stOf = id => E().ptreeState(b, mid, id, rank);
    if (!list.some(n => n.id === sel.pn)) sel.pn = (list.find(n => stOf(n.id) === 'avail') || list[0]).id;
    const n = list.find(x => x.id === sel.pn), st = stOf(n.id), why = E().ptreeWhy(b, mid, n.id, rank), link = G.LINKS[mid];
    const grp = n.crown ? { name: 'Crown', note: 'the capstone' } : n.crown2 ? { name: 'Second crown', note: 'New Game+' } : n.duet ? { name: 'Duet', note: `with ${member(n.partner).name}` }
      : n.rad ? { name: 'Radiance', note: `${(t.builds.find(x => x.id === n.rad) || {}).name} · repeatable` } : n.ray === 'core' ? { name: 'Core', note: '' } : n.ray === 'solar' ? { name: 'Solar ray', note: 'makes her shine' } : t.builds.find(x => x.id === n.ray);
    const gate = D().ptreeRings[n.ring - 1] || {}, need = n.rank || (n.crown ? 10 : gate.rank || 0);
    const maxed = rank >= 10, from = D().skills[t.max.from], to = D().skills[t.max.to];
    const rk = n.rad ? E().pradOf(b, mid, n.rad) : 0, RM = D().radiance.max;
    const btn = n.rad ? (st === 'own' ? `Radiance ${rk}/${RM}` : st === 'sealed' ? 'Sealed' : pts >= n.cost ? `Buy · ${n.cost} pts · ${rk}/${RM}` : `Need ${n.cost}`)
      : st === 'own' ? 'Unlocked' : st !== 'avail' ? (st === 'rank' ? (n.duet ? 'Both at MAX' : `Link rank ${need}`) : st === 'lvl' ? `Lv ${gate.lvl}` : st === 'sealed' ? 'Sealed' : 'Locked') : pts >= n.cost ? `Unlock · ${n.cost} pt${n.cost === 1 ? '' : 's'}` : `Need ${n.cost}`;
    const chips = t.builds.map(x => `<button type="button" class="g-chip${n.ray === x.id ? ' on' : ''}" data-pray="${x.id}" style="--c:${m.color}">${esc(x.name)}<small>${esc(x.note || '')}</small></button>`).join('')
      + `<button type="button" class="g-chip${n.ray === 'solar' ? ' on' : ''}" data-pray="solar" style="--c:#ffd36b">Solar ray<small>for her</small></button>`;
    const kicker = [grp.name + (grp.note ? ' · ' + grp.note : ''), n.crown ? 'link rank 10' : n.crown2 || n.duet || n.rad ? '' : `ring ${n.ring}` + (gate.lvl > 1 ? ` · Lv ${gate.lvl}` : '') + (need ? ` · rank ${need}` : '')].filter(Boolean).join(' · ');
    return `<div class="g-sk-top"><p><b>${esc(m.name)}</b> · Lv ${lvOf(mid)} · ${link ? `${esc(link.arcana || '')} · rank ${rank}` : 'no link yet'} · <span class="g-sk-pts">${pts} point${pts === 1 ? '' : 's'}</span><small>from levels</small></p>
        <button type="button" class="g-btn small" data-velvet="${mid}"${opts.inBattle ? ' disabled title="The Velvet Room’s door is in town, not in the Dark Hour."' : ''}>Velvet Room · Respec</button></div>
      <div class="g-sun-rays" role="toolbar" aria-label="Builds">${chips}</div>
      <div class="g-sk-main g-sun-main"><div class="g-sunvp g-orbit sun-vp" aria-label="${esc(m.name)}’s orbit" style="--c:${m.color}">${window.FemcSun.html({ spec, state: stOf, sel: sel.pn, glyph: sunGlyph, base: 'g-sn', rings: orbitRings(mid), badge: n0 => (n0.rad ? `${E().pradOf(b, mid, n0.rad)}/${D().radiance.max}` : null) })}</div>
        <aside class="g-sk-detail" style="--c:${n.ray === 'solar' ? '#ffd36b' : m.color}"><p class="g-kicker">${esc(kicker)}</p>
          <h3 class="g-sk-name">${esc(n.name)}</h3><p>${esc(n.desc)}</p>${why ? `<p class="g-sk-why">${esc(why)}</p>` : ''}
          <button type="button" class="g-btn pink" data-pt-buy${st !== 'avail' || pts < n.cost ? ' disabled' : ''}>${btn}</button>
          <p class="g-pt-maxline g-pt-max${maxed ? ' done' : ''}"><small>${link && G.maxOf(link) > 10 ? 'Rank 10' : 'MAX'}</small> ${maxed ? '✓ ' : ''}<b>${esc(from ? from.name : t.max.from)}</b> evolves into <b>${esc(to.name)}</b>.</p>
          ${kitHtml(mid)}</aside></div>`;
  }
  function skillsTab() {
    const list = skMembers();
    if (!list.some(m => m.id === sel.sk)) sel.sk = 'solar';
    const who = `<div class="g-pv-who g-sk-who">${list.map(x => { const p = x.id === 'solar' ? bsave().pts : E().ptreePts(bsave(), x.id), wait = kitOf(x.id).pending.length; return `<button type="button" class="g-who-mini${x.id === sel.sk ? ' on' : ''}" data-sk="${x.id}" title="${esc(x.name)}"><i>${face(x.id, x.faces?.idle || 'serious')}</i><b>${esc(x.name)}<small>${wait ? 'New skill!' : `${p} pt${p === 1 ? '' : 's'}`}</small></b></button>`; }).join('')}</div>`;
    const over = sel.forget ? forgetHtml(sel.forget) : sel.velvet ? velvetHtml(sel.velvet) : '';
    return `<div class="g-sk${over ? ' has-over' : ''}${sel.sk === 'solar' && !over ? ' solar' : ''}">${who}${pendingBanner()}${over || (sel.sk === 'solar' ? haenimView() : partyView(sel.sk))}</div>`;
  }
  function wireSkills(el) {
    const again = f => render(f);
    el.querySelectorAll('[data-sk]').forEach(bt => bt.addEventListener('click', () => { sel.sk = bt.dataset.sk; sel.velvet = null; G.sfx('femc-hover'); again(`[data-sk="${sel.sk}"]`); }));
    el.querySelectorAll('[data-skmode]').forEach(bt => bt.addEventListener('click', () => { sel.skmode = bt.dataset.skmode; sel.pick = null; sel.libSlot = null; G.sfx('femc-hover'); again(`[data-skmode="${sel.skmode}"]`); }));
    el.querySelectorAll('[data-pray]').forEach(bt => bt.addEventListener('click', () => {
      const mid = sel.sk, b = bsave(), ns = E().ptreeNodes(mid).filter(x => x.ray === bt.dataset.pray);
      sel.pn = (ns.find(x => E().ptreeState(b, mid, x.id, rankOf(mid)) === 'avail') || ns[0]).id; G.sfx('femc-hover'); again(`[data-hn="${sel.pn}"]`);
    }));
    el.querySelectorAll('[data-ray]').forEach(bt => bt.addEventListener('click', () => {
      const id = bt.dataset.ray, ns = id === 'epilogues' ? D().tree.filter(x => x.epi).flatMap(x => x.nodes) : (D().tree.find(x => x.id === id) || { nodes: [] }).nodes;
      sel.hn = (ns.find(x => hState(x.id) === 'avail') || ns[0]).id; G.sfx('femc-hover'); again(`[data-hn="${sel.hn}"]`);
    }));
    el.querySelectorAll('[data-hn]').forEach(bt => bt.addEventListener('click', () => {
      const id = bt.dataset.hn;
      if (sel.sk === 'solar') { if (sel.hn === id) buyHaenim(); else { sel.hn = id; G.sfx('femc-hover'); again(`[data-hn="${id}"]`); } }
      else if (sel.pn === id) buyParty(); else { sel.pn = id; G.sfx('femc-hover'); again(`[data-hn="${id}"]`); }
    }));
    el.querySelector('[data-sk-buy]')?.addEventListener('click', buyHaenim);
    el.querySelector('[data-pt-buy]')?.addEventListener('click', buyParty);
    // Solar's skill list.
    el.querySelectorAll('[data-libf]').forEach(bt => bt.addEventListener('click', () => { sel.libf = bt.dataset.libf; G.sfx('femc-hover'); again(`[data-libf="${sel.libf}"]`); }));
    el.querySelectorAll('[data-slot]').forEach(bt => bt.addEventListener('click', () => {
      const i = +bt.dataset.slot, k = kitOf('solar');
      if (sel.pick) { libEquip(sel.pick, i); again(`[data-slot="${i}"]`); return; }
      sel.libSlot = sel.libSlot === i ? null : i;
      if (k.slots[i]) sel.lib = k.slots[i];
      G.sfx('femc-hover'); again(`[data-slot="${i}"]`);
    }));
    el.querySelectorAll('[data-lib]').forEach(bt => bt.addEventListener('click', () => {
      const id = bt.dataset.lib, k = kitOf('solar');
      E().seenSkill(bsave(), id);
      if (sel.libSlot != null) { libEquip(id, sel.libSlot); again(`[data-lib="${id}"]`); return; }
      if (sel.lib === id && !k.slots.includes(id)) { equipPressed(); return; }
      sel.lib = id; sel.pick = null; G.sfx('femc-hover'); G.saveQuiet(); again(`[data-lib="${id}"]`);
    }));
    function equipPressed() {
      const id = sel.lib, k = kitOf('solar');
      if (!id) return;
      if (sel.libSlot != null) libEquip(id, sel.libSlot);
      else if (k.slots.length < D().skillSlots) libEquip(id, null);
      else { sel.pick = id; G.sfx('femc-hover'); again('[data-slot="0"]'); return; }
      again(`[data-lib="${id}"]`);
    }
    el.querySelector('[data-lib-clear]')?.addEventListener('click', () => { libClear(); again('[data-lib-clear]'); });
    el.querySelectorAll('[data-preset-save]').forEach(bt => bt.addEventListener('click', () => { libPresetSave(+bt.dataset.presetSave); again(`[data-preset-save="${bt.dataset.presetSave}"]`); }));
    el.querySelectorAll('[data-preset-load]').forEach(bt => bt.addEventListener('click', () => { libPresetLoad(+bt.dataset.presetLoad); again(`[data-preset-load="${bt.dataset.presetLoad}"]`); }));
    el.querySelector('[data-lib-equip]')?.addEventListener('click', equipPressed);
    el.querySelector('[data-lib-remove]')?.addEventListener('click', () => {
      const id = sel.lib; E().unequipSkill(bsave(), id); sel.libSlot = null; G.sfx('femc-hover'); G.saveQuiet();
      G.toast('note', `${D().skills[id].name} is back in her list.`); again(`[data-lib="${id}"]`);
    });
    el.querySelector('.g-lib')?.addEventListener('keydown', e => {
      if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) return;
      const bs = [...el.querySelectorAll('.g-lib button:not(:disabled)')], i = bs.indexOf(document.activeElement);
      if (i < 0) return;
      const to = i + (e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 1);
      if (to < 0 || to >= bs.length) return; // past either end: ui.js navKeys moves on out of the list (a pad has no Tab)
      e.preventDefault(); e.stopPropagation();
      bs[to].focus();
    });
    el.querySelectorAll('[data-sk-forget]').forEach(bt => bt.addEventListener('click', () => { sel.forget = bt.dataset.skForget; sel.armed = null; G.sfx('femc-click'); again('[data-forget]'); }));
    el.querySelectorAll('[data-forget]').forEach(bt => bt.addEventListener('click', () => {
      const id = bt.dataset.forget, mid = sel.forget;
      if (sel.armed !== id) { sel.armed = id; G.sfx('femc-hover'); again(`[data-forget="${id}"]`); return; }
      E().forgetSkill(bsave(), mid, id); sel.armed = null;
      G.toast('note', `${member(mid).name} forgot ${D().skills[id].name}.`); G.sfx('femc-click');
      if (!kitOf(mid).pending.length) sel.forget = null;
      G.saveQuiet(); again(sel.forget ? '[data-forget]' : `[data-sk="${sel.sk}"]`);
    }));
    el.querySelectorAll('[data-velvet]').forEach(bt => bt.addEventListener('click', () => { if (opts.inBattle) return; sel.velvet = bt.dataset.velvet; G.sfx('femc-click'); again('[data-velvet-no]'); }));
    el.querySelector('[data-velvet-no]')?.addEventListener('click', () => { sel.velvet = null; G.sfx('femc-hover'); again(`[data-sk="${sel.sk}"]`); });
    el.querySelector('[data-velvet-ok]')?.addEventListener('click', () => {
      const who = sel.velvet, b = bsave(), spent = who === 'solar' ? E().treeSpent(b) : E().ptreeSpent(b, who), cost = fee(who, spent);
      if (!spent || S().yen < cost) return;
      G.addYen(-cost);
      if (who === 'solar') E().treeRespec(b); else E().ptreeRespec(b, who);
      sel.velvet = null; G.saveQuiet(); G.sfx('femc-rankup');
      G.toast('note', `The Velvet Room rewrote ${who === 'solar' ? 'Haenim’s sun' : member(who).name + '’s tree'}: ${spent} point${spent === 1 ? '' : 's'} back.`);
      again(`[data-sk="${sel.sk}"]`);
    });
    // The sun: pan / zoom / keep the selection in view. Arrows walk the sun or a party tree (the menu's [ ] still switch tabs).
    const vp = el.querySelector('.g-sunvp'), orbit = sel.sk !== 'solar' && window.FemcSun ? window.FemcSun.orbit(sel.sk) : null;
    if (vp && window.FemcSun) window.FemcSun.mount(vp, orbit ? sel.pn : sel.hn, orbit || undefined);
    el.querySelector('.g-sunvp')?.addEventListener('keydown', e => {
      if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) return;
      const was = sel.sk === 'solar' ? sel.hn : sel.pn, to = window.FemcSun.move(was, e.key, sel.sk === 'solar' ? undefined : orbit);
      if (to === was) return; // no node that way: ui.js navKeys steps out of the sun to the buttons beside it (a pad has no Tab)
      e.preventDefault(); e.stopPropagation();
      if (sel.sk === 'solar') { sel.hn = to; again(`[data-hn="${sel.hn}"]`); }
      else { sel.pn = to; again(`[data-hn="${sel.pn}"]`); }
      G.sfx('femc-hover');
    });
  }
  function afterLearn(mid) { if (kitOf(mid).pending.length) { sel.forget = mid; sel.armed = null; } }
  function buyHaenim() {
    if (hState(sel.hn) === 'own') { G.sfx('femc-hover'); return; }
    const b = bsave(), r = E().treeBuy(b, sel.hn, frags());
    if (!r.ok) { G.toast('note', r.why); G.sfx('femc-hover'); return; }
    G.sfx('femc-rankup');
    const n = E().treeNode(sel.hn);
    if (r.rad) { G.toast('note', `Radiance: ${r.rad} of ${D().radiance.max} on the ${(D().tree.find(g => g.id === n.rad) || {}).name} ray.`); G.saveQuiet(); render(`[data-hn="${sel.hn}"]`); return; }
    const into = r.learned.length ? kitOf('solar').slots.some(id => E().rootOf(id) === E().rootOf(r.learned[0])) : true;
    G.toast('note', r.form ? `${n.name}: ${D().personas[r.form].name} has awakened. Switch forms on the Personas tab.` : r.learned.length ? `Haenim learned ${D().skills[r.learned[0]].name}${into ? '' : ' (in her Skill list: her slots are full)'}.` : `${n.name} unlocked.`);
    afterLearn('solar');
    G.saveQuiet();
    render(sel.forget ? '[data-forget]' : `[data-hn="${sel.hn}"]`);
  }
  function buyParty() {
    const b = bsave(), mid = sel.sk;
    if (E().ptreeState(b, mid, sel.pn, rankOf(mid)) === 'own') { G.sfx('femc-hover'); return; }
    const r = E().ptreeBuy(b, mid, sel.pn, rankOf(mid));
    if (!r.ok) { G.toast('note', r.why); G.sfx('femc-hover'); return; }
    G.sfx('femc-rankup');
    const n = E().ptreeNodes(mid).find(x => x.id === sel.pn);
    if (r.rad) { G.toast('note', `${member(mid).name}: Radiance ${r.rad} of ${D().radiance.max}.`); G.saveQuiet(); render(`[data-hn="${sel.pn}"]`); return; }
    G.toast('note', r.learned.length ? `${member(mid).name} learned ${D().skills[r.learned[0]].name}.` : `${member(mid).name}: ${n.name} unlocked.`);
    afterLearn(mid);
    G.saveQuiet();
    render(sel.forget ? '[data-forget]' : `[data-hn="${sel.pn}"]`);
  }
  /* What the life sim knows that the battle save needs: fragments found (a skill point each, once; the memory nodes) and the
     link ranks (the party trees' tiers, MAX evolutions). The battle's handoff does the same (battle.js hoBegin). */
  function syncLife() {
    const b = bsave(), D0 = D();
    let changed = false;
    (S().fragments || []).forEach(f => { if (D0.memories.some(m => m.id === f) && !b.memories.includes(f)) { b.memories.push(f); b.pts += D0.progression.memoryPoints; changed = true; } });
    // Finished epilogue worlds open Haenim's epilogue branches (engine.js epiDone; the battle save keeps them through New Game+).
    const epis = new Set(b.epis || []);
    [S().epilogues, S().year1 && S().year1.epilogues, S().album && S().album.epi].forEach(r => Object.entries(r || {}).forEach(([w, x]) => { if (x && x.done) epis.add(w); }));
    if (epis.size !== (b.epis || []).length) { b.epis = [...epis]; changed = true; }
    b.ranks = b.ranks || {};
    D0.party.forEach(m => { if (m.id === 'solar' || !G.LINKS[m.id]) return; const r = Math.min(10, rankOf(m.id)); if ((b.ranks[m.id] || 0) !== r) { b.ranks[m.id] = r; changed = true; } });
    // Every link's rank for the bond perks (and the gifts some ranks give: a naginata, a skill point).
    if (BLD()) {
      const ranks = {}, rev = [], love = [];
      Object.entries(S().links || {}).forEach(([k, p]) => { if (p.rank > 0) ranks[k] = p.rank; if (p.reversed) rev.push(k); if (p.route === 'romance') love.push(k); });
      const before = JSON.stringify([b.bonds, b.bondsRev, b.bondsLove, b.bondDate]);
      const gifts = BLD().syncBonds(b, ranks, rev, love, G.dayInfo ? G.dayInfo().md : null);
      gifts.forEach(g => G.toast('perk', g.gear ? `A gift: ${D0.gear[g.gear].name}${BLD().namedTag(g.gear).replace('!', '')}` : 'A gift: +1 skill point for Haenim’s tree'));
      if (gifts.length || before !== JSON.stringify([b.bonds, b.bondsRev, b.bondsLove, b.bondDate])) changed = true;
    }
    if (changed) G.saveQuiet();
  }
  function equipTab() {
    const b = bsave(), list = opts.solo ? roster().filter(m => m.id === 'solar') : roster();
    BS().syncGear(b, S().gear);
    const id = sel.equip && list.some(m => m.id === sel.equip) ? sel.equip : 'solar';
    // Loading an earlier slot can remove the previously selected member from the roster.
    // Equipment clicks must target the same member the panel now displays.
    sel.equip = id;
    const m = member(id), eq = BS().eqOf(b, id), u = unit(id), SL = [['weapon', 'Weapon'], ['armor', 'Armor'], ['acc', 'Accessory']];
    const open = sel.slot;
    const icon = x => (window.FemcIcons ? window.FemcIcons.of(x) : '');
    const cands = open ? BS().candidates(b, id, open) : [];
    return `<div class="g-eq">
      <div class="g-pv-who">${list.map(x => `<button type="button" class="g-who-mini${x.id === id ? ' on' : ''}" data-eq="${x.id}" title="${esc(x.name)}"><i>${face(x.id, x.faces?.idle || 'serious')}</i><b>${esc(x.name)}<small>Lv ${lvOf(x.id)}</small></b></button>`).join('')}</div>
      <div class="g-eq-main">
        <div class="g-eq-head"><h2>${esc(m.name)}<small>${esc(personaOf(id)?.name || '')}</small></h2>${u ? `<p class="g-pv-stats">${[['HP', u.maxHp], ['SP', u.maxSp], ['ATK', u.atk], ['DEF', u.def], ['St', u.st], ['Ma', u.ma], ['En', u.en], ['Ag', u.ag], ['Lu', u.lu]].map(([k, v]) => `<span><small>${k}</small><b>${Math.round(v)}</b></span>`).join('')}</p>` : ''}</div>
        <div class="g-eq-slots">${SL.map(([k, label]) => { const g0 = D().gear[eq[k]], wa = k === 'weapon' && g0 && window.FemcCosmetics?.weaponArt(id), g = wa ? Object.assign({}, g0, { art: wa, artWide: false }) : g0, rf = g && BLD() ? BLD().wrefOf(b, eq[k]) : 0; return `<button type="button" class="g-eq-slot${open === k ? ' open' : ''}${g && g.art ? ' art' : ''}" data-slot="${k}"><small>${label}</small>${g && g.art ? `<img class="g-eq-art${g.artWide ? ' wide' : ''}" src="${G.base}${g.art}" alt="">` : `<i>${g ? icon(eq[k]) : ''}</i>`}<b>${g ? esc(g.name) + (rf ? ` +${rf}` : '') + (rf && BLD().forged && BLD().forged(rf) ? ' <em class="g-forged">Forged</em>' : '') : '—'}<span>${g ? esc(BS().gearLine(eq[k], b)) : 'Nothing equipped'}</span>${g && g.look ? `<span class="look">${esc(g.look)}</span>` : ''}</b></button>`; }).join('')}</div>
        ${refineHtml(b, eq.weapon)}
        ${open ? `<ul class="g-eq-list">${cands.map(x => { const g = x && D().gear[x]; return `<li><button type="button" class="g-eq-item${x === eq[open] ? ' cur' : ''}${g && g.art ? ' art' : ''}" data-pick="${x || ''}">${g && g.art ? `<img class="g-eq-art sm${g.artWide ? ' wide' : ''}" src="${G.base}${g.art}" alt="">` : `<i>${g ? icon(x) : ''}</i>`}<b>${g ? esc(g.name) : 'Remove'}<span>${g ? esc(BS().gearLine(x, b)) : 'Take it off'}</span></b><em>${x === eq[open] ? 'E' : g && g.tier ? `×${BS().spare(b, x)}` : ''}</em></button></li>`; }).join('') || '<li class="g-note">Nothing that fits. Shops are on the Strip and at the Mall.</li>'}</ul>` : '<p class="g-note small">Pick a slot to change it. Gear bought in town goes here.</p>'}
      </div></div>`;
  }
  /* Money for building: the life sim's yen in the field, the battle save's in the Dark Hour (the fight reports it back). */
  const yenNow = () => (opts.inBattle ? bsave().yen : S().yen);
  const payYen = n => { if (opts.inBattle) { bsave().yen = Math.max(0, bsave().yen - n); opts.yen = bsave().yen; } else G.addYen(-n); };
  const costHtml = c => Object.entries(c).map(([k, n]) => k === 'yen' ? `<span class="${yenNow() >= n ? '' : 'short'}">¥${n.toLocaleString('en-US')}</span>` : `<span class="${(bsave().mats[k] || 0) >= n ? '' : 'short'}">${esc(D().materials[k].name)} ×${n} <small>(${bsave().mats[k] || 0})</small></span>`).join('');
  /* Refine (+1..+5: materials, or a spare copy for the thread and most of the dust) and forge (+6..+15: spare copies and
     more of everything): one row per way to pay (build.js refineWays). Salvage lists every weapon with a spare copy. */
  function refineHtml(b, wid) {
    const g = D().gear[wid], B = BLD();
    if (!B || !B.refineWays || !g || !(g.tier > 0)) return salvageHtml(b);
    const r = B.wrefOf(b, wid), nx = r + 1, sp = B.dupes(b, wid), fg = B.forged(nx);
    const ways = B.refineWays(b, wid).filter(w => w.way !== 'dupe' || sp > 0);
    const step = Math.round((fg ? B.WREF.forgeBonus : B.WREF.bonus) * 100);
    const head = `<p><b>${r >= B.WREF.refined ? 'Forge' : 'Refine'} · ${esc(g.name)} ${r ? `+${r}` : ''}${B.forged(r) ? ' <em class="g-forged">Forged</em>' : ''}</b><small>${ways.length ? `+${nx}${fg ? ' (forged)' : ''}: ATK ${B.weaponAtk(b, wid)} → ${B.weaponAtkAt(wid, nx)}${g.bonus ? `, its bonus +${step}%` : ''}${sp || fg ? ` · spare copies: ${sp}` : ''}` : `Fully forged (+${B.WREF.max}).`}</small></p>`;
    const label = w => (w.way === 'forge' ? `Forge to +${nx}` : w.way === 'dupe' ? `+${nx} with a spare copy` : `Refine to +${nx}`);
    const row = w => `<div class="g-refine-way"><div class="g-cost">${w.copies ? `<span class="${sp >= w.copies ? '' : 'short'}">Spare ${esc(g.name)} ×${w.copies} <small>(${sp})</small></span>` : ''}${costHtml(w.cost)}</div><button type="button" class="g-btn small pink" data-refine="${esc(wid)}" data-way="${w.way}"${B.canWay(b, wid, w, yenNow()) ? '' : ' disabled'}>${label(w)}</button></div>`;
    return `<div class="g-refine${B.forged(r) ? ' forged' : ''}">${head}${ways.map(row).join('')}</div>${salvageHtml(b)}`;
  }
  function salvageHtml(b) {
    const B = BLD(), list = B && B.salvageList ? B.salvageList(b) : [];
    if (!list.length) return '';
    return `<details class="g-salvage"${sel.salvageOpen ? ' open' : ''}><summary>Salvage spare weapons <small>(${list.length})</small></summary>
      <p class="g-note small">A spare copy breaks down into Tarot Dust (more for a higher tier, a rare one or a refined one). The last copy of a weapon always stays. Spare copies also pay for refining and forging.</p>
      <ul>${list.map(id => `<li><button type="button" class="g-btn small${sel.salvage === id ? ' pink' : ''}" data-salvage="${esc(id)}">${esc(D().gear[id].name)} <small>×${B.dupes(b, id)} spare · ${sel.salvage === id ? 'press again to salvage' : `Tarot Dust ×${B.salvageDust(b, id)}`}</small></button></li>`).join('')}</ul></details>`;
  }
  function wireEquip(el) {
    el.querySelectorAll('[data-eq]').forEach(bt => bt.addEventListener('click', () => { sel.equip = bt.dataset.eq; sel.slot = null; G.sfx('femc-hover'); render(); }));
    el.querySelectorAll('[data-slot]').forEach(bt => bt.addEventListener('click', () => { sel.slot = sel.slot === bt.dataset.slot ? null : bt.dataset.slot; G.sfx('femc-click'); render(`[data-slot="${bt.dataset.slot}"]`); }));
    el.querySelectorAll('[data-pick]').forEach(bt => bt.addEventListener('click', () => {
      const b = bsave(), id = sel.equip || 'solar';
      BS().equip(b, id, sel.slot, bt.dataset.pick || null);
      sel.slot = null; G.saveQuiet(); G.sfx('femc-rankup'); render();
    }));
    el.querySelectorAll('[data-refine]').forEach(bt => bt.addEventListener('click', e => {
      const wid = e.currentTarget.dataset.refine, r = BLD().refineWeapon(bsave(), wid, { yenNow: yenNow(), payYen, way: e.currentTarget.dataset.way || null });
      if (!r.ok) { G.toast('note', r.why); G.sfx('femc-hover'); return; }
      G.toast('note', `${D().gear[wid].name} is now +${r.lvl}${r.forged ? ' (forged)' : ''}${r.copies ? `: ${r.copies > 1 ? `${r.copies} spare copies` : 'a spare copy'} went into it` : ''}.`); G.sfx('femc-rankup'); G.saveQuiet(); render('[data-refine], [data-slot="weapon"]');
    }));
    el.querySelector('.g-salvage')?.addEventListener('toggle', e => { sel.salvageOpen = e.currentTarget.open; });
    el.querySelectorAll('[data-salvage]').forEach(bt => bt.addEventListener('click', () => {
      const id = bt.dataset.salvage;
      if (sel.salvage !== id) { sel.salvage = id; G.sfx('femc-hover'); render(`[data-salvage="${id}"]`); return; }
      sel.salvage = null;
      const r = BLD().salvageWeapon(bsave(), id);
      if (!r.ok) { G.toast('note', r.why); G.sfx('femc-hover'); render(); return; }
      G.toast('note', `${D().gear[id].name} salvaged: Tarot Dust +${r.dust}.`); G.sfx('femc-click'); G.saveQuiet(); render('.g-salvage summary');
    }));
  }

  /* ── CARDS (Revelation-style, P5X) ── */
  /* A Revelation card face: icons.js revCard (Kat's set art in the window, the frame and slot plate drawn around it). */
  const cardFace = (c, cls = '') => window.FemcIcons.revCard(c, { cls, base: G.base });
  const subsHtml = c => { const B = BLD(); return `<ul class="g-card-stats"><li class="main"><b>${esc(B.statLine(c.main, B.mainValue(c)))}</b><small>main</small></li>${c.subs.map(([k, v]) => `<li>${esc(B.statLine(k, v))}</li>`).join('')}${Array.from({ length: Math.max(0, 4 - c.subs.length) }, () => '<li class="empty">—</li>').join('')}</ul>`; };
  // A member's card bonus in words: totals of every stat line and the set bonuses that are on.
  // Nov 15 2026 (Kat: the one long line was hard to read): grouped tiles, flat and % of a stat on one tile.
  function bonusSummary(mid) {
    const B = BLD(), b = bsave(), x = B.unitBonus(b, mid, BS().eqOf(b, mid).weapon), stats = [], combat = [], els = [];
    const NM = { hp: 'HP', sp: 'SP', st: 'St', ma: 'Ma', en: 'En', ag: 'Ag', lu: 'Lu' };
    ['hp', 'sp', 'st', 'ma', 'en', 'ag', 'lu'].forEach(k => { const v = [x.flat[k] ? `+${x.flat[k]}` : '', x.pct[k] ? `+${x.pct[k]}%` : ''].filter(Boolean); if (v.length) stats.push([NM[k], v.join(' · ')]); });
    const CN = { crit: 'Crit', critX: 'Crit dmg', heal: 'Healing', th: 'Theurgy fill', evade: 'Evasion', phys: 'Physical' };
    ['crit', 'critX', 'heal', 'th', 'evade', 'phys'].forEach(k => { if (x[k]) combat.push([CN[k], B.statLine(k, Math.round(x[k])).replace(/^.*?\+/, '+')]); });
    Object.entries(x.el).forEach(([e, v]) => els.push([D().elements[e] ? D().elements[e].name : e, `+${Math.round(v)}%`]));
    return [['Stats', stats], ['Battle', combat], ['Elements', els]].filter(([, l]) => l.length);
  }
  function cardsTab() {
    const B = BLD();
    if (!B) return '<p class="g-note">Cards aren’t available.</p>';
    const b = bsave(), C = B.ensureCards(b), list = opts.solo ? roster().filter(m => m.id === 'solar') : roster();
    const mid = sel.cmember && list.some(m => m.id === sel.cmember) ? sel.cmember : 'solar';
    sel.cmember = mid;
    const eq = C.eq[mid] || {}, slot = sel.cslot || null;
    const box = C.list.filter(c => !slot || c.slot === slot).slice().sort((a, c2) => ((B.wearerOf(b, c2.u) === mid) - (B.wearerOf(b, a.u) === mid)) || (c2.r - a.r) || (c2.lvl - a.lvl) || (c2.u - a.u));
    const cur = sel.card != null ? B.cardById(b, sel.card) : null;
    const sets = Object.entries(B.setCounts(b, mid)).filter(([, n]) => n >= 2);
    const mats = ['tarot_dust', 'velvet_thread', 'arcana_fragment'].map(k => `<span>${esc(D().materials[k].name)} <b>${b.mats[k] || 0}</b></span>`).join('') + `<span>Yen <b>¥${yenNow().toLocaleString('en-US')}</b></span>`;
    const slotBtn = sd => { const c = B.cardById(b, eq[sd.id]); return `<button type="button" class="g-cslot${slot === sd.id ? ' on' : ''}${c ? ' full' : ''}" data-cslot="${sd.id}" title="${esc(sd.name)}${c ? ': ' + esc(B.cardName(c)) : ''}">${c ? cardFace(c, 'mini') : `<span class="g-cslot-empty"><b>${sd.n}</b>${esc(sd.name)}</span>`}<small>${sd.n} · ${esc(sd.name)}</small></button>`; };
    let detail = '<p class="g-note">Pick a card to see it. Cards come from Shuffle Time, chests, bosses and Mayoido Antiques.</p>';
    if (cur) {
      const who = B.wearerOf(b, cur.u), mine = who === mid, other = eq[cur.slot] && eq[cur.slot] !== cur.u ? B.cardById(b, eq[cur.slot]) : null;
      const lc = B.levelCost(cur), rc = B.refineCost(cur), st = B.SETS[cur.set];
      const cmp = other ? `<p class="g-card-cmp">Instead of <b>${esc(B.cardName(other))}</b> ★${other.r} Lv ${other.lvl}: ${esc(B.statLine(other.main, B.mainValue(other)))}${other.subs.length ? ' · ' + other.subs.map(([k, v]) => esc(B.statLine(k, v))).join(' · ') : ''}</p>` : '';
      detail = `<div class="g-card-detail" style="--g:${st.color}">${cardFace(cur, 'big')}<div>
          <p class="g-kicker">${esc(st.world)} · ★${cur.r} · Lv ${cur.lvl}/${B.CARD.maxLvl[cur.r]} · R${cur.ref}/${B.CARD.maxRef}${who ? ` · on ${esc(member(who)?.name || who)}` : ''}</p>
          <h3 class="g-card-name">${esc(B.cardName(cur))}</h3>
          ${subsHtml(cur)}
          <p class="g-card-set"><b>${esc(st.name)}</b> 2: ${esc(st.t2)} · 4: ${esc(st.t4)}</p>${cmp}
          <div class="g-row g-card-acts">
            ${mine ? `<button type="button" class="g-btn small" data-cunequip="${cur.slot}">Remove</button>` : `<button type="button" class="g-btn small pink" data-cequip="${cur.u}">Equip on ${esc(member(mid).name)}</button>`}
            ${lc ? `<button type="button" class="g-btn small" data-clevel="${cur.u}"${B.canPay(b, lc, yenNow()) ? '' : ' disabled'}>Level up</button>` : '<span class="g-chip">Max level</span>'}
            ${rc ? `<button type="button" class="g-btn small" data-crefine="${cur.u}"${B.canPay(b, rc, yenNow()) ? '' : ' disabled'}>Refine</button>` : '<span class="g-chip">Fully refined</span>'}
            <button type="button" class="g-btn small" data-clock="${cur.u}">${cur.lock ? 'Unlock' : 'Lock'}</button>
            <button type="button" class="g-btn small${sel.armedCard === cur.u ? ' pink' : ''}" data-cdis="${cur.u}"${cur.lock ? ' disabled title="Locked"' : ''}>${sel.armedCard === cur.u ? 'Dismantle? Press again' : 'Dismantle'}</button>
          </div>
          <div class="g-card-costs">${lc ? `<p><small>Level up</small>${costHtml(lc)}</p>` : ''}${rc ? `<p><small>Refine</small>${costHtml(rc)}</p>` : ''}<p><small>Dismantle</small><span>Tarot Dust ×${B.CARD.dismantle[cur.r] + Math.floor((cur.spent || 0) / 2)}${cur.ref ? ` · Velvet Thread ×${cur.ref}` : ''}</span></p></div>
        </div></div>`;
    }
    // Multi-select (Nov 15 2026, Kat): pick several cards, then dismantle them in one go. Locked and worn cards can't be picked.
    const pickable = c => !c.lock && !B.wearerOf(b, c.u);
    if (sel.cmulti) {
      const picks = (sel.cpick || []).map(u => B.cardById(b, u)).filter(c => c && pickable(c)); sel.cpick = picks.map(c => c.u);
      const dust = picks.reduce((n, c) => n + B.CARD.dismantle[c.r] + Math.floor((c.spent || 0) / 2), 0), thread = picks.reduce((n, c) => n + (c.ref || 0), 0);
      const n3 = box.filter(c => pickable(c) && c.r === 3).length;
      detail = `<div class="g-card-multi"><p class="g-kicker">Select cards</p><h3 class="g-card-name">${picks.length} selected</h3>
          <p class="g-note small">Tap cards in the box to pick them. Locked and worn cards are left out.</p>
          <div class="g-row g-card-acts">
            <button type="button" class="g-btn small" data-cpick-all>Select all shown</button>
            <button type="button" class="g-btn small" data-cpick-r3${n3 ? '' : ' disabled'}>Select every ★3</button>
            <button type="button" class="g-btn small" data-cpick-none${picks.length ? '' : ' disabled'}>Clear</button>
          </div>
          <div class="g-row g-card-acts"><button type="button" class="g-btn small${sel.armedMulti ? ' pink' : ''}" data-cdis-many${picks.length ? '' : ' disabled'}>${sel.armedMulti ? `Dismantle ${picks.length}? Press again` : `Dismantle ${picks.length || ''}`.trim()}</button></div>
          <div class="g-card-costs"><p><small>You get</small><span>Tarot Dust ×${dust}${thread ? ` · Velvet Thread ×${thread}` : ''}</span></p></div></div>`;
    }
    const sc = Object.entries(b.skillCards || {}).filter(([, n]) => n > 0);
    const skillCards = sc.length ? `<h3>Skill cards</h3><ul class="g-skillcards">${sc.map(([k, n]) => `<li><b>${esc(D().skills[k].name)} ×${n}</b><small>${esc(D().skills[k].desc || '')}</small>${sel.teach === k ? `<span class="g-teach">${list.map(m => { const t = B.teachable(b, m.id, k); return `<button type="button" class="g-btn small" data-teach="${k}" data-to="${m.id}"${t.ok ? '' : ` disabled title="${esc(t.why)}"`}>${esc(m.name)}</button>`; }).join('')}<button type="button" class="g-btn small" data-teach-cancel>Cancel</button></span>` : `<button type="button" class="g-btn small pink" data-teach="${k}">Teach</button>`}</li>`).join('')}</ul>` : '';
    const boosts = Object.entries((b.pboost || {})).filter(([m, o]) => member(m) && Object.keys(o).length);
    const boostHtml = boosts.length ? `<p class="g-note small">Persona boosts from Shuffle Time: ${boosts.map(([m, o]) => `${esc(member(m).name)} ${Object.entries(o).map(([k, v]) => `${k.toUpperCase()} +${v}`).join(' ')}`).join(' · ')}</p>` : '';
    const sum = bonusSummary(mid);
    // Recommended builds + Auto-equip (Nov 15 2026, Kat; build.js BUILDS / autoEquip)
    const blds = B.buildsOf ? B.buildsOf(mid) : [], bi = Math.min((sel.cbuild || {})[mid] || 0, Math.max(0, blds.length - 1)), bd = blds[bi];
    const MN = { stP: 'St %', maP: 'Ma %', enP: 'En %', agP: 'Ag %', luP: 'Lu %', hpP: 'HP %', spP: 'SP %', phys: 'Physical', fire: 'Fire', ice: 'Ice', elec: 'Elec', wind: 'Wind', light: 'Light', dark: 'Dark', almighty: 'Almighty', heal: 'Healing', crit: 'Crit', critX: 'Crit dmg', th: 'Theurgy' };
    const SUBN = { hp: 'HP', sp: 'SP', st: 'St', ma: 'Ma', en: 'En', ag: 'Ag', lu: 'Lu', crit: 'Crit', critX: 'Crit dmg', heal: 'Healing', th: 'Theurgy', evade: 'Evasion' };
    const recHtml = bd ? `<div class="g-crec"><div class="g-crec-head"><small>Recommended</small>${blds.map((x, i) => `<button type="button" class="g-chip${i === bi ? ' on' : ''}" data-cbuild="${i}">${esc(x.name)}</button>`).join('')}
        <button type="button" class="g-btn small pink" data-cauto>Auto-equip</button></div>
        <p class="g-crec-sets">${bd.sets.map((id, i) => `<span class="g-chip on" style="--c:${B.SETS[id].color}">${esc(B.SETS[id].name)} ×${i ? 2 : 4}</span>`).join('')}<small>${esc(bd.why)}</small></p>
        <p class="g-crec-mains"><small>Main stats</small> ${['hand', 'path', 'mirror', 'fate'].map(k => `<span>${esc(B.SLOTS.find(x => x.id === k).name)}: <b>${esc(MN[bd.mains[k]] || bd.mains[k])}</b></span>`).join('')}<small>Substats</small> <span>${bd.subs.map(k => esc(SUBN[k] || k)).join(' › ')}</span></p></div>` : '';
    return `<div class="g-cards">
      <div class="g-pv-who">${list.map(x => `<button type="button" class="g-who-mini${x.id === mid ? ' on' : ''}" data-cmember="${x.id}" title="${esc(x.name)}"><i>${face(x.id, x.faces?.idle || 'serious')}</i><b>${esc(x.name)}<small>${Object.keys(C.eq[x.id] || {}).length}/6 cards</small></b></button>`).join('')}</div>
      <div class="g-cslots">${B.SLOTS.map(slotBtn).join('')}</div>
      <button type="button" class="g-btn small g-cunall" data-cunall${Object.keys(B.ensureCards(b).eq[mid] || {}).length ? '' : ' disabled'}><span>Remove all</span></button>
      ${recHtml}
      <p class="g-card-sum">${sets.length ? sets.map(([set, n]) => `<span class="g-chip on g-set-chip" style="--c:${B.SETS[set].color}">${esc(B.SETS[set].name)} ×${n >= 4 ? '4' : '2'}</span>`).join('') : '<span class="g-note small">No set bonus yet: two or four cards of one set.</span>'}</p>${sum.length ? `<div class="g-card-bonus">${sum.map(([h, l]) => `<div class="g-cb-group"><small>${esc(h)}</small><ul>${l.map(([n, v]) => `<li><span>${esc(n)}</span><b>${esc(v)}</b></li>`).join('')}</ul></div>`).join('')}</div>` : ''}
      <div class="g-cards-main">
        <div class="g-cbox-wrap"><div class="g-cbox-head"><b>Card box</b><small>${C.list.length}/${B.CARD.cap}${slot ? ` · ${esc(B.SLOTS.find(x => x.id === slot).name)} only` : ''}</small>${slot ? '<button type="button" class="g-btn small" data-cslot-all>All slots</button>' : ''}<button type="button" class="g-btn small${sel.cmulti ? ' pink' : ''}" data-cmulti aria-pressed="${sel.cmulti ? 'true' : 'false'}">${sel.cmulti ? 'Done selecting' : 'Select several'}</button></div>
          <div class="g-cbox${sel.cmulti ? ' multi' : ''}">${box.map(c => `<button type="button" class="g-cbox-card${!sel.cmulti && sel.card === c.u ? ' on' : ''}${B.wearerOf(b, c.u) ? ' worn' : ''}${sel.cmulti && (sel.cpick || []).includes(c.u) ? ' picked' : ''}${sel.cmulti && !pickable(c) ? ' na' : ''}" data-card="${c.u}" title="${esc(B.cardName(c))}">${cardFace(c, 'mini')}${B.wearerOf(b, c.u) ? `<em>${esc((member(B.wearerOf(b, c.u)) || {}).name || '')}</em>` : ''}</button>`).join('') || '<p class="g-note small">No cards yet.</p>'}</div></div>
        <aside class="g-card-side">${detail}</aside></div>
      <p class="g-mats">${mats}</p>${boostHtml}${skillCards}</div>`;
  }
  function wireCards(el) {
    const B = BLD(), b = bsave(), again = f => render(f);
    el.querySelectorAll('[data-cmember]').forEach(bt => bt.addEventListener('click', () => { sel.cmember = bt.dataset.cmember; sel.armedCard = null; G.sfx('femc-hover'); again(`[data-cmember="${sel.cmember}"]`); }));
    el.querySelectorAll('[data-cslot]').forEach(bt => bt.addEventListener('click', () => {
      const s2 = bt.dataset.cslot, eqd = (B.ensureCards(b).eq[sel.cmember] || {})[s2];
      sel.cslot = sel.cslot === s2 ? null : s2; if (eqd) sel.card = eqd; sel.armedCard = null; G.sfx('femc-hover'); again(`[data-cslot="${s2}"]`);
    }));
    el.querySelector('[data-cslot-all]')?.addEventListener('click', () => { sel.cslot = null; again('[data-cslot]'); });
    el.querySelectorAll('[data-cbuild]').forEach(bt => bt.addEventListener('click', () => { (sel.cbuild || (sel.cbuild = {}))[sel.cmember] = +bt.dataset.cbuild; G.sfx('femc-hover'); again(`[data-cbuild="${bt.dataset.cbuild}"]`); }));
    el.querySelector('[data-cauto]')?.addEventListener('click', () => {
      const r = B.autoEquip(b, sel.cmember, (sel.cbuild || {})[sel.cmember] || 0);
      if (!r.ok) { G.toast('note', 'No free cards to equip yet.'); G.sfx('femc-hover'); return; }
      G.toast('note', `${member(sel.cmember).name}: ${r.build.name} build, ${r.n} card${r.n === 1 ? '' : 's'} on${r.four ? ` · ${B.SETS[r.build.sets[0]].name} ×4` : ''}${r.two ? ` · ${B.SETS[r.build.sets[1]].name} ×2` : ''}.`);
      sel.armedCard = null; G.sfx('femc-rankup'); G.saveQuiet(); again('[data-cauto]');
    });
    el.querySelector('[data-cmulti]')?.addEventListener('click', () => { sel.cmulti = !sel.cmulti; sel.cpick = []; sel.armedMulti = false; sel.armedCard = null; G.sfx('femc-click'); again('[data-cmulti]'); });
    const shown = () => [...el.querySelectorAll('[data-card]')].map(x => B.cardById(b, +x.dataset.card)).filter(c => c && !c.lock && !B.wearerOf(b, c.u));
    el.querySelector('[data-cpick-all]')?.addEventListener('click', () => { sel.cpick = shown().map(c => c.u); sel.armedMulti = false; G.sfx('femc-hover'); again('[data-cpick-all]'); });
    el.querySelector('[data-cpick-r3]')?.addEventListener('click', () => { sel.cpick = [...new Set((sel.cpick || []).concat(shown().filter(c => c.r === 3).map(c => c.u)))]; sel.armedMulti = false; G.sfx('femc-hover'); again('[data-cpick-r3]'); });
    el.querySelector('[data-cpick-none]')?.addEventListener('click', () => { sel.cpick = []; sel.armedMulti = false; G.sfx('femc-hover'); again('[data-cpick-all]'); });
    el.querySelector('[data-cdis-many]')?.addEventListener('click', () => {
      if (!sel.armedMulti) { sel.armedMulti = true; G.sfx('femc-hover'); again('[data-cdis-many]'); return; }
      let dust = 0, thread = 0, n = 0;
      (sel.cpick || []).forEach(u => { const r = B.dismantleCard(b, u); if (r.ok) { dust += r.dust; thread += r.thread || 0; n++; } });
      sel.cpick = []; sel.armedMulti = false; sel.card = null;
      G.toast('note', `Dismantled ${n} card${n === 1 ? '' : 's'}: Tarot Dust ×${dust}${thread ? `, Velvet Thread ×${thread}` : ''}.`); G.sfx('femc-click'); G.saveQuiet(); again('[data-cmulti]');
    });
    el.querySelectorAll('[data-card]').forEach(bt => bt.addEventListener('click', () => { const u = +bt.dataset.card, c = B.cardById(b, u); if (c && c.isNew) { c.isNew = false; G.saveQuiet(); }
      if (sel.cmulti) { if (!c || c.lock || B.wearerOf(b, u)) { G.toast('note', c && c.lock ? 'That card is locked.' : 'That card is being worn.'); G.sfx('femc-hover'); return; } const p = sel.cpick || (sel.cpick = []), i = p.indexOf(u); if (i < 0) p.push(u); else p.splice(i, 1); sel.armedMulti = false; G.sfx('femc-hover'); again(`[data-card="${u}"]`); return; }
      sel.card = u; sel.armedCard = null; G.sfx('femc-hover'); again(`[data-card="${u}"]`); }));
    el.querySelector('[data-cequip]')?.addEventListener('click', e => { B.equipCard(b, sel.cmember, +e.currentTarget.dataset.cequip); G.saveQuiet(); G.sfx('femc-rankup'); again('[data-cunequip]'); });
    el.querySelector('[data-cunall]')?.addEventListener('click', () => { B.SLOTS.forEach(s2 => B.unequipCard(b, sel.cmember, s2.id)); sel.armedCard = null; G.saveQuiet(); G.sfx('femc-click'); again(`[data-cmember="${sel.cmember}"]`); }); // every card off this member
    el.querySelector('[data-cunequip]')?.addEventListener('click', e => { B.unequipCard(b, sel.cmember, e.currentTarget.dataset.cunequip); G.saveQuiet(); G.sfx('femc-click'); again('[data-cequip]'); });
    el.querySelector('[data-clevel]')?.addEventListener('click', e => { const r = B.levelCard(b, +e.currentTarget.dataset.clevel, { yenNow: yenNow(), payYen }); if (!r.ok) { G.toast('note', r.why); return; } G.sfx('femc-rankup'); G.saveQuiet(); again('[data-clevel]'); });
    el.querySelector('[data-crefine]')?.addEventListener('click', e => { const r = B.refineCard(b, +e.currentTarget.dataset.crefine, Math.random, { yenNow: yenNow(), payYen }); if (!r.ok) { G.toast('note', r.why); return; } G.toast('note', `Refined to R${r.ref}: ${B.statLine(r.gained[0], r.gained[1])}${r.gained[2] ? ' (new)' : ''}.`); G.sfx('femc-rankup'); G.saveQuiet(); again('[data-crefine]'); });
    el.querySelector('[data-clock]')?.addEventListener('click', e => { const c = B.cardById(b, +e.currentTarget.dataset.clock); c.lock = !c.lock; sel.armedCard = null; G.saveQuiet(); G.sfx('femc-click'); again('[data-clock]'); });
    el.querySelector('[data-cdis]')?.addEventListener('click', e => {
      const u = +e.currentTarget.dataset.cdis;
      if (sel.armedCard !== u) { sel.armedCard = u; G.sfx('femc-hover'); again('[data-cdis]'); return; }
      const r = B.dismantleCard(b, u); sel.armedCard = null;
      if (!r.ok) { G.toast('note', r.why); return; }
      sel.card = null; G.toast('note', `Dismantled: Tarot Dust ×${r.dust}${r.thread ? `, Velvet Thread ×${r.thread}` : ''}.`); G.sfx('femc-click'); G.saveQuiet(); again('[data-card], [data-cslot]');
    });
    el.querySelectorAll('[data-teach]').forEach(bt => bt.addEventListener('click', () => {
      const k = bt.dataset.teach, to = bt.dataset.to;
      if (!to) { sel.teach = k; G.sfx('femc-click'); again(`[data-teach="${k}"][data-to]`); return; }
      const r = B.teach(b, to, k); sel.teach = null;
      if (!r.ok) { G.toast('note', r.why); return; }
      G.toast('note', `${member(to).name} learned ${D().skills[k].name}.`); G.sfx('femc-rankup'); G.saveQuiet();
      if (kitOf(to).pending.length) { tab = 'skills'; sel.sk = to; sel.forget = to; sel.armed = null; }
      again();
    }));
    el.querySelector('[data-teach-cancel]')?.addEventListener('click', () => { sel.teach = null; again(); });
  }

  /* ── BONDS: every met link's perks ── */
  const PSTATE = { own: ['Earned', 'own'], party: ['Earned · in the party', 'own'], assist: ['Earned · an Assist until they join', 'own'], paused: ['Paused · the bond is reversed', 'paused'], rank: ['Not yet', 'rank'], stub: ['Coming later', 'stub'] };
  function perkCtx() { const b = bsave(); return { bonds: Object.fromEntries(Object.entries(S().links || {}).map(([k, p]) => [k, p.rank || 0])), rev: Object.entries(S().links || {}).filter(([, p]) => p.reversed).map(([k]) => k), joined: G.available() }; }
  // A perk's rank tag: MAX at the link's top rank (maxRank; 15 for the rank-15 links), R<n> below it.
  const perkRankLabel = p => (G.LINKS[p.link] && p.rank >= G.maxOf(G.LINKS[p.link]) ? 'MAX' : `R${p.rank}`);
  function perkList(linkId, ctx = perkCtx()) {
    const B = BLD();
    return `<ul class="g-perks">${B.perksOf(linkId).map(p => { const st = B.perkState(p, ctx), [word, cls] = PSTATE[st]; return `<li class="g-perk ${cls}${p.kat ? ' kat' : ''}"><span class="g-perk-r">${perkRankLabel(p)}</span><div><b>${esc(p.name)}<em class="t-${p.type}">${esc(B.TYPE_NAME[p.type])}</em>${p.kat ? '<em class="t-kat">★ Kat</em>' : ''}</b><small>${esc(p.desc)}</small>${st === 'stub' ? `<small class="why">${esc(p.stub)}</small>` : ''}</div><span class="g-perk-st">${esc(word)}</span></li>`; }).join('')}</ul>`;
  }
  /* Bond skills (bonds.js): Solar and a partner, one combo each, with the rank each version unlocks at. Met partners only. */
  const BSTATE = { own: ['Ready', 'own'], rank: ['Not yet', 'rank'], paused: ['Paused · the bond is reversed', 'paused'], gone: ['Unavailable', 'paused'] };
  function bondSkillsHtml() {
    const BD = window.FemcBonds;
    if (!BD) return '';
    const links = S().links || {};
    const ctx = { bonds: Object.fromEntries(Object.entries(links).map(([k, p]) => [k, p.rank || 0])), rev: Object.entries(links).filter(([, p]) => p.reversed).map(([k]) => k),
      love: Object.entries(links).filter(([, p]) => p.route === 'romance').map(([k]) => k), date: G.dayInfo ? G.dayInfo().md : null };
    const rows = BD.BONDS.filter(b => G.isMet(b.partner)).map(b => {
      const st = BD.status(b, ctx), [word, cls] = BSTATE[st.state], name = member(b.partner)?.name || b.partner;
      const vers = st.vers.map(v => `<li class="g-perk ${st.rank >= v.rank && st.state !== 'paused' && st.state !== 'gone' ? 'own' : 'rank'}"><span class="g-perk-r">R${v.rank}</span><div><b>${esc(v.name)}${v.love ? '<em class="t-kat">♥ Romance</em>' : ''}</b><small>${esc(v.desc)} Both pay ${v.sp} SP.</small></div><span class="g-perk-st">${st.cur && st.cur.name === v.name && st.state === 'own' ? 'In use' : st.rank >= v.rank ? 'Earned' : 'Not yet'}</span></li>`).join('');
      const spare = b.love && !st.love ? `<li class="g-perk rank"><span class="g-perk-r">R${b.love.rank}</span><div><b>♥ ? ? ?</b><small>A special version of this bond, if the two of you become more than friends.</small></div><span class="g-perk-st">Not yet</span></li>` : '';
      const spare15 = b.love15 && !st.love ? `<li class="g-perk rank"><span class="g-perk-r">R${b.love15.rank}</span><div><b>♥ ? ? ?</b><small>And one more, further on.</small></div><span class="g-perk-st">Not yet</span></li>` : '';
      return `<section class="g-bond g-bondsk" data-bondsk="${b.id}"><header><b>Solar & ${esc(name)}</b><small>${esc(word)}${b.until ? ' · only while he fights alongside you' : ''}</small></header><ul class="g-perks">${vers}${spare}${spare15}</ul></section>`;
    }).join('');
    return rows ? `<h3 class="g-bondsk-h">Bond skills</h3><p class="g-note">A combo for Solar and one partner, from the battle menu’s <b>Bond</b>. Both must be in the party and able to act; both pay the SP and both use their turn. Once per battle each.</p><div class="g-bondsks">${rows}</div><h3 class="g-bondsk-h">Bond perks</h3>` : '';
  }
  function bondsTab() {
    const B = BLD();
    if (!B) return '<p class="g-note">No bonds yet.</p>';
    const ctx = perkCtx(), met = Object.values(G.LINKS).filter(l => G.isMet(l.id) && B.perksOf(l.id).length);
    const f = sel.bondType || 'all';
    const all = met.flatMap(l => B.perksOf(l.id).map(p => [l, p, B.perkState(p, ctx)]));
    const earned = all.filter(([, , st]) => ['own', 'party', 'assist'].includes(st));
    const rows = met.map(l => {
      const ps = B.perksOf(l.id).filter(p => f === 'all' || (f === 'earned' ? ['own', 'party', 'assist'].includes(B.perkState(p, ctx)) : p.type === f));
      if (!ps.length) return '';
      const pr = G.progress(l.id);
      return `<section class="g-bond"><header><b>${esc(l.short)}</b><small>${esc(l.arcana)}${pr.reversed ? ' · Reversed' : ''} · ${G.isMaxed(l) ? 'MAX' : `rank ${pr.rank}`}</small></header>
        <ul class="g-perks">${ps.map(p => { const st = B.perkState(p, ctx), [word, cls] = PSTATE[st]; return `<li class="g-perk ${cls}${p.kat ? ' kat' : ''}"><span class="g-perk-r">${perkRankLabel(p)}</span><div><b>${esc(p.name)}<em class="t-${p.type}">${esc(B.TYPE_NAME[p.type])}</em>${p.kat ? '<em class="t-kat">★ Kat</em>' : ''}</b><small>${esc(p.desc)}</small>${st === 'stub' ? `<small class="why">${esc(p.stub)}</small>` : ''}</div><span class="g-perk-st">${esc(word)}</span></li>`; }).join('')}</ul></section>`;
    }).join('');
    return `${bondSkillsHtml()}<p class="g-note">Every bond pays off: Battle perks (a fighter in the party), Assists (friends cutting in from outside the party), Tartarus, Daily and a MAX skill or passive. <b>${earned.length}</b> earned of ${all.length} from the bonds you’ve made.</p>
      <div class="g-row g-bond-filter">${[['all', 'All'], ['earned', 'Earned'], ['battle', 'Battle'], ['assist', 'Assist'], ['tartarus', 'Tartarus'], ['daily', 'Daily'], ['max', 'MAX']].map(([k, n]) => `<button type="button" class="g-chip${f === k ? ' on' : ''}" data-btype="${k}">${n}</button>`).join('')}</div>
      <div class="g-bonds">${rows || '<p class="g-note">No bonds yet. Go out after school and meet people.</p>'}</div>`;
  }
  function wireBonds(el) { el.querySelectorAll('[data-btype]').forEach(bt => bt.addEventListener('click', () => { sel.bondType = bt.dataset.btype; G.sfx('femc-hover'); render(`[data-btype="${sel.bondType}"]`); })); }
  // On a floor, items that work outside a fight can be used from here (the frame applies them: opts.useItem).
  const usable = k => { const it = D().items?.[k]; return !!(opts.useItem && it && it.use !== 'battle' && it.type !== 'key'); };
  const needsTarget = k => ['ally', 'dead'].includes(D().items?.[k]?.target);
  function useRow(k, n) {
    const it = D().items?.[k] || {}, hp = opts.hp || {};
    const who = sel.use === k && needsTarget(k) ? `<div class="g-use-who">${Object.keys(hp).map(id => `<button type="button" class="g-btn small" data-use="${k}" data-tgt="${id}">${esc(member(id)?.name || id)} <small>${hp[id].hp}/${hp[id].maxHp}</small></button>`).join('')}<button type="button" class="g-btn small" data-use-cancel>Cancel</button></div>` : '';
    return `<li class="g-use">${window.FemcIcons ? window.FemcIcons.of(k, 'g-li-ico') : ''}<b>${esc(it.name || k)}<small>${esc(it.desc || '')}</small></b><span>×${n}</span>${usable(k) && sel.use !== k ? `<button type="button" class="g-btn small pink" data-use="${k}"${needsTarget(k) ? ' data-pick-target' : ''}>Use</button>` : ''}${who}</li>`;
  }
  function wireItems(el) {
    el.querySelectorAll('[data-use]').forEach(bt => bt.addEventListener('click', () => {
      const k = bt.dataset.use;
      if (bt.hasAttribute('data-pick-target')) { sel.use = k; G.sfx('femc-click'); render(`[data-tgt]`); return; }
      const r = opts.useItem(k, bt.dataset.tgt || null);
      sel.use = null;
      if (!r) return;
      if (r.leave) { o.close(); return; }
      opts.items = r.items; opts.hp = r.hp;
      G.toast('note', `Used ${D().items[k].name}${bt.dataset.tgt ? ` on ${member(bt.dataset.tgt)?.name || ''}` : ''}.`);
      render();
    }));
    el.querySelector('[data-use-cancel]')?.addEventListener('click', () => { sel.use = null; render(); });
  }
  // Gifts in the bag (data/gifts.js; given at the start of a hangout) and keepsakes given back. Main game only.
  function giftsBlock() {
    if (!G.giftBag || S().epi) return '';
    const bag = G.giftBag(), keeps = G.keepsakes();
    return `<h3>Gifts</h3>${bag.length ? `<ul class="g-list g-gf-bag">${bag.map(g => `<li data-gift="${esc(g.id)}"><b>${esc(g.name)}<small>${esc(g.desc || '')}</small></b><span>×${g.n}</span></li>`).join('')}</ul>` : '<p class="g-note">No gifts yet. Shops around the city sell them; give one at the start of a hangout.</p>'}
      ${keeps.length ? `<h3>Keepsakes</h3><ul class="g-list g-gf-keeps">${keeps.map(k => `<li><b>${esc(k.name)}<small>${esc(k.note || '')}</small></b><span>${esc(G.LINKS[k.link]?.short || '')}</span></li>`).join('')}</ul>` : ''}`;
  }
  function itemsTab() {
    // In the Dark Hour Solar carries the battle's own counts (items used tonight come off as she goes).
    const s = S(), inv = Object.entries(opts.items || s.inventory).filter(([, n]) => n > 0), b = bsave();
    if (opts.useItem) return `<div class="g-cols"><div class="g-col"><h3>Items</h3>${inv.length ? `<ul class="g-list">${inv.map(([k, n]) => useRow(k, n)).join('')}</ul>` : '<p class="g-note">Nothing in the bag tonight.</p>'}</div>
      <div class="g-col"><h3>The team</h3><ul class="g-list">${Object.entries(opts.hp || {}).map(([id, h]) => `<li><b>${esc(member(id)?.name || id)}</b><span>${h.hp}/${h.maxHp} HP · ${h.sp}/${h.maxSp} SP</span></li>`).join('')}</ul></div></div>`;
    const gear = [...new Set([...s.gear, ...Object.keys(b.gear.owned).filter(k => b.gear.owned[k] > 0)])].filter(k => D().gear[k]);
    const mats = Object.entries(b.mats || {}).filter(([, n]) => n > 0);
    return `<div class="g-cols">
      <div class="g-col"><h3>Items</h3>${inv.length ? `<ul class="g-list">${inv.map(([k, n]) => `<li>${window.FemcIcons ? window.FemcIcons.of(k, 'g-li-ico') : ''}<b>${esc(D().items?.[k]?.name || k)}<small>${esc(D().items?.[k]?.desc || '')}</small></b><span>×${n}</span></li>`).join('')}</ul>` : '<p class="g-note">Nothing yet. Aohige Pharmacy is on the Strip.</p>'}
        ${giftsBlock()}
        ${mats.length ? `<h3>Materials</h3><ul class="g-list">${mats.map(([k, n]) => `<li>${window.FemcIcons ? window.FemcIcons.of(k, 'g-li-ico') : ''}<b>${esc(D().materials?.[k]?.name || k)}</b><span>×${n}</span></li>`).join('')}</ul>` : ''}</div>
      <div class="g-col"><h3>Gear</h3>${gear.length ? `<ul class="g-list">${gear.map(k => `<li>${window.FemcIcons ? window.FemcIcons.of(k, 'g-li-ico') : ''}<b>${esc(D().gear[k].name)}<small>${esc(BS().gearLine(k))}</small></b><span>${BS().equippedCount(b, k) ? 'E' : ''}</span></li>`).join('')}</ul>` : '<p class="g-note">No gear yet. The Police Box and Be Blue V sell it.</p>'}
        <h3>Books</h3>${s.books.owned.length ? `<ul class="g-list">${s.books.owned.map(k => { const bk = G.bookById(k); return `<li><b>${esc(bk?.name || k)}</b><span>${s.books.done.includes(k) ? 'Read' : `${s.books.progress[k] || 0}/${bk?.nights}`}</span></li>`; }).join('')}</ul>` : '<p class="g-note">Bookworms on the Strip sells used books.</p>'}
        ${Object.values(s.jobs).some(j => j.hired) ? `<h3>Jobs</h3><ul class="g-list">${G.D.jobs.filter(j => G.jobState(j.id).hired).map(j => `<li><b>${esc(j.name)}</b><span>${G.jobState(j.id).shifts} shifts</span></li>`).join('')}</ul>` : ''}</div></div>`;
  }
  /* ── Social stats, P5R-style: a radar of every stat (the five make a pentagon) and a
     card per stat with its rank name, rank number in suns, and the meter to the next rank. Everything is read from
     G.D.stats.stats (name, color, ranks, at), so a stat added there appears here without changes.
     Fifteen ranks since 2026-11-14: the radar's scale is ranks 1-5 until any stat passes 5, then 1-10, then 1-15 (bands of
     five), so a first playthrough's chart isn't a dot in the middle. Each card shows its band of five suns, "Rank n / 15", the
     meter, and the reward ladder (stats.js rewards via G.statRewards), greyed until reached. ── */
  function statsScreen() {
    const list = Object.entries(G.D.stats.stats), n = list.length;
    const sun = cls => (UI().SUN ? UI().SUN(cls) : '☀');
    const pt = (k, r) => { const a = -Math.PI / 2 + (k * 2 * Math.PI) / n; return [100 + Math.cos(a) * r, 100 + Math.sin(a) * r]; };
    const poly = r => list.map((_, k) => pt(k, r).map(v => v.toFixed(1)).join(',')).join(' ');
    const maxR = Math.max(...list.map(([, d]) => d.ranks.length)), high = Math.max(1, ...list.map(([k]) => G.statRank(k)));
    const cap = Math.max(2, Math.min(maxR, Math.max(G.D.stats.rewards?.firstMax || 5, Math.ceil(high / 5) * 5)));
    const level = ([k, d]) => { const max = d.ranks.length, r = G.statRank(k); return Math.min(1, (r - 1 + (r >= max ? 0 : G.statProgress(k))) / (cap - 1)); };
    const rings = Math.min(cap - 1, 4);
    const radar = n >= 3 ? `<svg class="g-ss-radar" viewBox="-52 -2 304 206" role="img" aria-label="${esc(list.map(([k, d]) => `${d.name}: ${G.statRankName(k)}`).join(', '))}">
        ${Array.from({ length: rings }, (_, j) => `<polygon class="grid" points="${poly(70 * (j + 1) / rings)}"/>`).join('')}
        ${list.map((_, k) => { const [x, y] = pt(k, 70); return `<line x1="100" y1="100" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}"/>`; }).join('')}
        <polygon class="val" points="${list.map((st, k) => pt(k, 8 + 62 * level(st)).map(v => v.toFixed(1)).join(',')).join(' ')}"/>
        ${list.map((st, k) => { const [x, y] = pt(k, 8 + 62 * level(st)); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5" style="fill:${st[1].color}"/>`; }).join('')}
        ${list.map(([, d], k) => { const [x, y] = pt(k, 82); return `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="${Math.abs(x - 100) < 8 ? 'middle' : x < 100 ? 'end' : 'start'}" style="fill:${d.color}">${esc(d.name)}</text>`; }).join('')}
        <g transform="translate(100 100) scale(.34)" class="g-ss-core">${(UI().SUN ? UI().SUN('') : '').replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g></svg>` : '';
    const card = ([k, d]) => {
      const r = G.statRank(k), max = d.ranks.length, top = r >= max, pr = top ? 1 : G.statProgress(k);
      const b0 = Math.floor((Math.min(r, max) - 1) / 5) * 5, band = Math.min(5, max - b0); // this band of five ranks
      const rw = G.statRewards ? G.statRewards(k) : [];
      return `<div class="g-ss-stat" style="--c:${d.color}" data-stat="${k}"><p class="g-ss-name">${esc(d.name)}</p><p class="g-ss-rank">${esc(G.statRankName(k))}</p>
        <p class="g-ss-suns" aria-label="Rank ${r} of ${max}">${Array.from({ length: band }, (_, j) => sun(b0 + j < r ? 'on' : '')).join('')}<small>${top ? 'MAX' : `Rank ${r} / ${max}`}</small></p>
        <div class="g-ss-meter" role="progressbar" aria-label="${esc(d.name)} to the next rank" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(pr * 100)}"><i style="width:${Math.round(pr * 100)}%"></i></div>
        <p class="g-ss-next">${top ? 'Mastered.' : `Next: ${esc(d.ranks[r])}`}</p>
        ${rw.length ? `<ul class="g-ss-rw" aria-label="${esc(d.name)} rewards">${rw.map(x => `<li class="${x.got ? 'got' : ''}"><b>${x.rank}</b><span>${esc(x.text)}</span></li>`).join('')}</ul>` : ''}</div>`;
    };
    return `<div class="g-ss"><div class="g-ss-chart">${radar}<p class="g-ss-title">Social stats</p>${cap > (G.D.stats.rewards?.firstMax || 5) ? `<p class="g-ss-scale">Chart: ranks 1–${cap}</p>` : ''}</div><div class="g-st-stats g-ss-list">${list.map(card).join('')}</div></div>`;
  }
  function statusTab() {
    const s = S(), c = G.D.stats.conditions[s.condition], i = G.dayInfo(), b = bsave();
    return `<div class="g-st-solar"><img src="${G.base}assets/femc/portraits/${(window.FEMC_GAME_CONFIG || {}).faces?.solar || 'solar'}/neutral.webp" alt=""><div>
        <p class="g-st-name">Solar<small>3rd year · Gekkoukan High${b.lvl ? ` · Lv ${b.lvl}` : ''}</small></p>
        <ul class="g-st-facts"><li><span>Date</span>${esc(i.md)} ${esc(i.day)} · ${esc(G.slotName(s.slot, i))}</li><li><span>Condition</span><b style="color:${c.color}">${esc(c.name)}</b></li><li><span>Yen</span>${yen(s.yen)}</li><li><span>Tartarus</span>${s.tartarus.maxFloor ? `${s.tartarus.maxFloor}F · ${s.tartarus.nights} night${s.tartarus.nights === 1 ? '' : 's'}` : 'Not yet'}</li></ul></div></div>
      ${statsScreen()}
      ${Object.keys(s.exams).filter(k => s.exams[k].posted).length ? `<div class="g-st-party"><h3>Exams</h3><p>${Object.entries(s.exams).filter(([, x]) => x.posted).map(([k, x]) => `<span class="g-chip">${esc(G.D.q.exams[k]?.name || k)} · #${x.place}</span>`).join('')}</p></div>` : ''}`;
  }
  /* ── LINKS: the Social Link screen (Kat's approved mockup, mockups/solstice-ui screen 4, in the game's pink and black) ──
     Full screen like the menu screen: the slanted list of link cards on the left (arcana number, arcana, name, rank, pips),
     the chosen one in paper with a pink slash; their tarot card tilted beside the list; the character standing large on the
     right, fading out to the left; the arcana and full name top right with where to find them; a ghost word. Hover / focus
     choose a card; a click / Enter opens that link's bond perks beside it (again closes them); Back / Esc go to the menu list.
     Styles: solstice-links.css. Cards keep the old hooks ([data-link], .g-pips, .g-hint) the tests and other screens use. */
  // Full-body art, measured once: [file, width/height, head top, head-to-chin, head centre x] (fractions of the image),
  // as the mockup's FIG. Everyone is zoomed so their head comes out the same size.
  const LINK_FIG = {
    akihiko: ['profile/sees/akihiko.webp', .405, 0, .107, .62], yukari: ['profile/sees/yukari.webp', .286, .001, .135, .451],
    junpei: ['profile/sees/junpei.webp', .351, .001, .135, .524], mitsuru: ['profile/sees/mitsuru.webp', .628, .05, .155, .43],
    fuuka: ['profile/sees/fuuka.webp', .258, 0, .135, .411], aigis: ['profile/sees/aigis.webp', .694, .015, .11, .355],
    koromaru: ['profile/sees/koromaru.webp', .529, .02, .19, .25], shinjiro: ['battle/art/poses/shinjiro.webp', 1.657, .01, .19, .61],
    wren: ['profile/wren.webp', .259, 0, .135, .51], rio: ['profile/rio.webp', .522, .03, .25, .44], ann: ['profile/ann.webp', .954, .13, .22, .62],
    saori: ['profile/saori.webp', .432, .01, .24, .44], kasumi: ['profile/kasumi.webp', .433, .19, .16, .45], haru: ['profile/haru.webp', .431, 0, .135, .441],
    elizabeth: ['profile/elizabeth.webp', .26, 0, .135, .548], kuromi: ['profile/kuromi.webp', .652, .07, .24, .5],
    mymelody: ['profile/mymelody.webp', .401, .04, .16, .43], haechan: ['profile/haechan.webp', .505, .01, .21, .576],
    jungwon: ['profile/searchers/jungwon.webp', .349, 0, .13, .37], jihoon: ['profile/searchers/jihoon.webp', .339, .001, .135, .361],
    minji: ['profile/searchers/minji.webp', .329, .001, .135, .604], hanni: ['profile/searchers/hanni.webp', .348, .001, .135, .433],
    hyein: ['profile/searchers/hyein.webp', .278, .001, .135, .431], yunjin: ['profile/searchers/yunjin.webp', .41, .001, .135, .414],
    mark: ['profile/searchers/mark.webp', .309, 0, .135, .322], jaehyun: ['profile/searchers/jaehyun.webp', .331, .001, .135, .328],
    cherry: ['profile/searchers/cherry.webp', .306, .001, .135, .529], sunoo: ['profile/searchers/sunoo.webp', .36, .001, .135, .515],
    junkyu: ['profile/searchers/junkyu.webp', .336, .002, .135, .408], danielle: ['profile/searchers/danielle.webp', .345, .001, .135, .489],
    jaemin: ['profile/searchers/jaemin.webp', .296, .002, .135, .402], chenle: ['profile/searchers/chenle.webp', .289, 0, .135, .469],
    ken: ['profile/links/ken/stand.webp', .302, 0, .165, .532], kat: ['profile/links/kat/stand.webp', .486, .04, .12, .48],
    jay: ['profile/links/jay/stand.webp', .292, 0, .135, .465], niki: ['profile/links/niki/stand.webp', .34, 0, .135, .595],
    sunghoon: ['profile/links/sunghoon/stand.webp', .318, 0, .135, .471] };
  // Anyone without full-body art: their neutral portrait, bust-up, the head the same size.
  // [width/height, head top, head-to-chin, head centre x] of portraits/<id>/neutral.webp; anyone else gets the middle values.
  const LINK_BUST = {};
  let linkAt = null; // the chosen card (hover / focus), kept across repaints
  /* Another game's full-body art (FEMC_GAME_CONFIG.linkFig = { linkId: entry }; Equinox art batch 1), checked first. An entry
     is LINK_FIG's [file, width/height, head top, head-to-chin, head centre x] (file under assets/femc/), or a list of two
     such entries for a couple link: both stand side by side, heads the same size (img.pair.p0 / .p1, the game's own CSS). */
  const cfgFigure = l => {
    const c = ((window.FEMC_GAME_CONFIG || {}).linkFig || {})[l.id]; if (!c) return '';
    const list = Array.isArray(c[0]) ? c : [c], two = list.length > 1;
    return list.map((f, k) => `<img${two ? ` class="pair p${k}"` : ''} src="${G.base}assets/femc/${f[0]}" alt="${k ? '' : esc(l.name)}" style="--ar:${f[1]};--ht:${f[2]};--hf:${f[3]};--hx:${f[4]}">`).join('');
  };
  function linkFigure(l) {
    const cf = cfgFigure(l); if (cf) return cf;
    const f = LINK_FIG[l.id];
    if (f) return `<img src="${G.base}assets/femc/${f[0]}" alt="${esc(l.name)}" style="--ar:${f[1]};--ht:${f[2]};--hf:${f[3]};--hx:${f[4]}">`;
    const src = G.portrait(l.id, 'neutral'), b = LINK_BUST[l.id] || [1, .05, .62, .5];
    return src ? `<img class="bust" src="${src}" alt="${esc(l.name)}" style="--ar:${b[0]};--ht:${b[1]};--hf:${b[2]};--hx:${b[3]}">` : '';
  }
  const linkGone = l => !!(l.closes && S().day > G.dayOf(l.closes) && !G.stretchOn(l));
  function linkInfo(l, B, ctx) {
    const p = G.progress(l.id), max = G.maxOf(l), n = B ? B.perksOf(l.id).filter(x => ['own', 'party', 'assist'].includes(B.perkState(x, ctx))).length : 0;
    const where = G.deadLink?.(l.id) ? 'Lost' : G.isMaxed(l) ? 'MAX' : linkGone(l) ? 'Gone' : G.homeOf(l).hint || '';
    return { p, max, n, has: !!(B && B.perksOf(l.id).length), where };
  }
  function linkDetail(l, B, ctx) {
    const x = linkInfo(l, B, ctx);
    // Rank signposts (core.js rankHint, 2026-11-01): Rank up ready / Next rank opens M/D / Waits on the story.
    const h = G.rankHint ? G.rankHint(l) : null, hl = h && h.label && !['max', 'gone', 'reversed'].includes(h.key) ? h.label : '';
    const tags = [G.isMaxed(l) ? 'MAX' : `Rank ${x.p.rank} of ${x.max}`, x.p.reversed ? 'Reversed' : '', x.where === 'Gone' ? 'Gone' : '', x.p.route === 'romance' ? 'Romance' : '', hl, x.has ? `${x.n} perk${x.n === 1 ? '' : 's'} earned` : ''].filter(Boolean);
    return `<p class="an">${esc(l.arcana)}</p><p class="fn">${esc(l.name)}</p><p class="g-sl-tags">${tags.map(t => `<span${t === 'Reversed' || t === 'Gone' ? ' class="warn"' : t === hl && h.key === 'ready' ? ' class="ready"' : ''}>${esc(t)}</span>`).join('')}</p>`;
  }
  function linkGuide(l) {
    if (!l) return 'Go out after school and meet people.';
    const x = linkInfo(l);
    return x.where === 'MAX' ? 'Your bond is at its fullest.' : x.where === 'Gone' ? 'They’ve gone for now.' : x.where || 'Whose bond will you look in on?';
  }
  function linksTab(enter) {
    const met = Object.values(G.LINKS).filter(l => G.isMet(l.id)), all = Object.keys(G.LINKS).length;
    const B = BLD(), ctx = B ? perkCtx() : null, cur = sel.link && met.find(l => l.id === sel.link);
    if (cur) linkAt = cur.id;
    const at = met.find(l => l.id === linkAt) || met[0];
    linkAt = at?.id || null;
    const dark = opts.inBattle || S().slot === 'late';
    const zig = i => Math.round(Math.abs(Math.sin(i * .42)) * 50);
    const cards = met.map((l, i) => {
      const x = linkInfo(l, B, ctx), num = l.numeral || '✦', on = l === at;
      return `<li style="--i:${Math.min(i, 12)};--x:${zig(i)}px"${on ? ' class="sel"' : ''}><button type="button" class="g-st-link g-sl-card${x.p.reversed ? ' rev' : ''}${linkGone(l) ? ' gone' : ''}${G.deadLink?.(l.id) ? ' lost' : ''}${cur === l ? ' on' : ''}" data-link="${l.id}" tabindex="${on ? 0 : -1}" aria-pressed="${cur === l}">
        <i class="g-sl-cslash" aria-hidden="true"></i><span class="g-sl-num" style="--nfs:${num.length > 3 ? 15 : num.length > 2 ? 18 : 22}px">${esc(num)}</span>
        <span class="g-sl-mid"><b class="g-sl-ar">${esc(l.arcana)}</b><span class="g-sl-who">${esc(l.short)}${G.deadLink?.(l.id) ? '<small class="rv">Lost</small>' : x.p.reversed ? '<small class="rv">Reversed</small>' : linkGone(l) ? '<small class="rv">Gone</small>' : ''}${x.has ? `<small class="g-perkn">${x.n} perk${x.n === 1 ? '' : 's'}</small>` : ''}</span></span>
        <span class="g-sl-rk">${G.isMaxed(l) ? '<b class="max">MAX</b>' : `RANK<b>${x.p.rank}</b>`}</span>
        <span class="g-pips${x.max > 10 ? ' long' : ''}" role="img" aria-label="Rank ${x.p.rank} of ${x.max}">${Array.from({ length: x.max }, (_, k) => `<i class="${k < x.p.rank ? 'on' : ''}${k >= 10 ? ' ext' : ''}"></i>`).join('')}</span>
        <small class="g-hint">${esc(x.where)}</small></button></li>`;
    }).join('');
    const art = at && G.tarot(at);
    const perks = cur && B ? `<div class="g-link-perks g-sl-perks" role="region" aria-label="${esc(cur.short)}’s bond perks"><div class="g-sl-perks-top"><p class="g-kicker">${esc(cur.short)} · ${esc(cur.arcana)} · bond perks</p><button type="button" class="g-btn small" data-link-close>Close</button></div>${perkList(cur.id, ctx)}</div>` : '';
    return `<div class="g-sl${dark ? ' dark' : ''}${enter ? ' enter' : ''}${met.length ? '' : ' none'}">
      <div class="g-sl-bg" aria-hidden="true"></div>
      <div class="g-sl-ghost" aria-hidden="true">Commu</div>
      <div class="g-sl-art${at && G.deadLink?.(at.id) ? ' lost' : ''}" aria-hidden="true"><div class="g-sl-fig">${at ? linkFigure(at) : ''}</div></div>
      ${at ? `<div class="g-sl-tarot${G.deadLink?.(at.id) ? ' down' : ''}" aria-hidden="true">${art ? `<img src="${art}" alt="">` : `<span>${esc(at.numeral || '✦')}</span>`}</div>` : ''}
      <div class="g-sl-head"><h2>Links</h2><p>Bonds · ${met.length} of ${all} met</p>${met.length && BLD() ? '<button type="button" class="g-sl-bonds" data-sl-bonds>Bond perks ›</button>' : ''}</div>
      ${met.length ? `<ul class="g-st-links g-sl-cards" aria-label="Social links">${cards}</ul>` : '<p class="g-note g-sl-empty">No bonds yet. Go out after school and meet people.</p>'}
      ${at ? `<div class="g-sl-detail" aria-live="polite">${linkDetail(at, B, ctx)}</div>` : ''}
      ${perks}
      <div class="g-sl-guide"><p class="g1">${esc(linkGuide(at))}</p><span class="g2">Social Link</span>
        <div class="g-fmh-keys"><span><kbd>↑↓</kbd>Choose</span>${at && B ? `<button type="button" data-sl-go><kbd>↵</kbd>${cur ? 'Close perks' : 'Perks'}</button>` : ''}<button type="button" data-sl-back><kbd>Esc</kbd>${homeOk || opts.inBattle ? 'Back' : 'Close'}</button></div></div>
    </div>`;
  }
  // Move the slash to a card without repainting: the figure, the tarot, the name and the guide swap.
  function linkSelect(el, id, focus, still) {
    const l = G.LINKS[id], root = el.querySelector('.g-sl'); if (!l || !root) return;
    const B = BLD(), ctx = B ? perkCtx() : null, same = linkAt === id;
    linkAt = id;
    root.querySelectorAll('[data-link]').forEach(b => { const on = b.dataset.link === id; b.parentElement.classList.toggle('sel', on); b.tabIndex = on ? 0 : -1; });
    const card = root.querySelector(`[data-link="${id}"]`);
    if (focus && card) card.focus({ preventScroll: true });
    if (!still) card?.scrollIntoView?.({ block: 'nearest' });
    if (same) return;
    const fig = root.querySelector('.g-sl-fig'), tc = root.querySelector('.g-sl-tarot'), art = G.tarot(l);
    fig.innerHTML = linkFigure(l);
    if (tc) { tc.innerHTML = art ? `<img src="${art}" alt="">` : `<span>${esc(l.numeral || '✦')}</span>`; tc.classList.toggle('down', !!G.deadLink?.(l.id)); }
    root.querySelector('.g-sl-art')?.classList.toggle('lost', !!G.deadLink?.(l.id));
    root.querySelector('.g-sl-detail').innerHTML = linkDetail(l, B, ctx);
    root.querySelector('.g-sl-guide .g1').textContent = linkGuide(l);
    [root.querySelector('.g-sl-art'), tc].forEach(e => { if (!e) return; e.classList.remove('swap'); void e.offsetWidth; e.classList.add('swap'); });
    // With the perks open they follow the chosen card.
    if (sel.link && sel.link !== id) { sel.link = id; const pk = root.querySelector('.g-sl-perks'); if (pk && B) { pk.querySelector('.g-kicker').textContent = `${l.short} · ${l.arcana} · bond perks`; pk.querySelector('.g-perks').outerHTML = perkList(id, ctx); pk.setAttribute('aria-label', `${l.short}’s bond perks`); } root.querySelectorAll('[data-link]').forEach(b => { b.classList.toggle('on', b.dataset.link === id); b.setAttribute('aria-pressed', b.dataset.link === id); }); }
  }
  let linksTop = 0; // the list's scroll, kept across repaints
  function wireLinks(el) {
    const cards = [...el.querySelectorAll('[data-link]')], list = el.querySelector('.g-sl-cards');
    if (list) { if (!el.querySelector('.g-sl.enter')) list.scrollTop = linksTop; else linksTop = 0; list.addEventListener('scroll', () => { linksTop = list.scrollTop; }, { passive: true }); list.querySelector('li.sel')?.scrollIntoView?.({ block: 'nearest' }); }
    let pre; // which perks were open when the pointer went down (focus moves them before the click lands)
    cards.forEach((bt, i) => {
      const id = bt.dataset.link;
      // The row takes the pointer (hoverRow); a hover never scrolls the list, so the card under the pointer stays put.
      hoverRow(bt.parentElement, bt, () => { if (linkAt !== id && !sel.link) { linkSelect(el, id, false, true); G.sfx('femc-hover'); } });
      bt.addEventListener('focus', () => { if (linkAt !== id) linkSelect(el, id); });
      bt.parentElement.addEventListener('pointerdown', () => { pre = sel.link || null; });
      bt.addEventListener('click', () => { const was = pre !== undefined ? pre : sel.link; pre = undefined; linkAt = id; sel.link = was === id ? null : id; G.sfx('femc-hover'); render(sel.link ? '[data-link-close]' : `[data-link="${id}"]`); });
      bt.addEventListener('keydown', e => {
        const k = e.key, n = cards.length;
        const to = k === 'ArrowDown' ? i + 1 : k === 'ArrowUp' ? i - 1 : k === 'Home' ? 0 : k === 'End' ? n - 1 : null;
        if (to == null) return;
        e.preventDefault(); e.stopPropagation();
        const j = (to + n) % n; linkSelect(el, cards[j].dataset.link, true); G.sfx('femc-hover');
      });
    });
    el.querySelector('[data-link-close]')?.addEventListener('click', () => { const id = sel.link; sel.link = null; render(`[data-link="${id}"]`); });
    el.querySelector('[data-sl-go]')?.addEventListener('click', () => { if (sel.link) { const id = sel.link; sel.link = null; render(`[data-link="${id}"]`); } else el.querySelector(`[data-link="${linkAt}"]`)?.click(); });
    el.querySelector('[data-sl-back]')?.addEventListener('click', () => { if (homeOk) goHome(); else o?.close(); });
    el.querySelector('[data-sl-bonds]')?.addEventListener('click', () => { pickTab('bonds'); focusTab(); });
  }
  function journalTab() {
    const fr = S().fragments.map(G.fragmentInfo);
    return `<p class="g-note">Things that feel too familiar. ${fr.length ? `${fr.length} so far.` : 'Nothing yet.'}</p><div class="g-frags">${fr.map(f => `<figure class="g-frag"><img src="${G.base}assets/femc/memories/${f.id}.webp" alt=""><figcaption><b>${esc(f.title)}</b>${esc(f.text || '')}</figcaption></figure>`).join('')}</div>`;
  }
  function calendarTab() {
    const s = S(), today = G.dayInfo(), y = today.date.getFullYear(), mo = today.date.getMonth();
    const first = new Date(y, mo, 1), days = new Date(y, mo + 1, 0).getDate();
    const cells = [];
    for (let k = 0; k < first.getDay(); k++) cells.push('<i></i>');
    for (let d = 1; d <= days; d++) {
      const dd = Math.round((new Date(y, mo, d) - G.dateOf(0)) / 86400000);
      if (dd < 0 || dd > G.END()) { cells.push(`<i class="off"><b>${d}</b></i>`); continue; }
      const info = G.dayInfo(dd), marks = [];
      if (info.moon.full) marks.push('<em class="moon" title="Full moon">●</em>');
      if (info.exam) marks.push('<em class="exam">Exam</em>');
      if (info.holiday) marks.push(`<em class="hol">${esc(info.holiday)}</em>`);
      else if (info.label && !info.exam) marks.push(`<em>${esc(info.label)}</em>`);
      cells.push(`<i class="${dd === s.day ? 'today' : dd < s.day ? 'past' : ''}${info.type === 'off' ? ' off' : ''}"><b>${d}</b>${marks.join('')}</i>`);
    }
    return `<div class="g-cal"><p class="g-kicker">${esc(first.toLocaleString('en', { month: 'long' }))} ${y}</p>
      <div class="g-cal-grid"><span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>${cells.join('')}</div>
      <p class="g-note small">● full moon · days off are dimmed. ${today.moon.full ? 'Tonight is a full moon.' : today.moon.days != null ? `Full moon in ${today.moon.days} day${today.moon.days === 1 ? '' : 's'}.` : ''}</p></div>`;
  }

  /* ── ALBUM and THEATER (2026-10-22): the Memories album and the Theater; tabs here, and the title screen's Extras ──
     Album: every event CG (assets/femc/cg/<id>.webp) a scene can show, found by walking the scene data (the prologue, story
     events, memory doors, links' ranks / hangouts / after-MAX / Christmas / late nights / holidays, everyday life, crush moments), grouped by
     id prefix (prologue- story- → Story; romance- link- crush- → Romance & bonds; searchers-; ending-), and every memory fragment card
     (data.js memories) by world. Unlocked: S.album.cg (each CG a live scene shows; scene.js → ui.js bridge seeCg) plus a
     backfill for saves from before the album: the CGs on the path each scene the save has seen would take, as far as the save
     can tell (conditions read the save through peek; a CG behind a choice counts when that choice's flags are set), and the
     ending CGs of the endings in 'kg-femc-revamp-clears'. Fragments: S.fragments. Locked tiles are blank (no art loads).
     The viewer: full screen, a soft zoom in, a caption only from what was seen (the scene's own title / rank, the ending's
     name, a card's own text), ← → / swipe / the arrows, Esc / B / Close. Tap the picture to hide the caption.
     Theater: the prologue, story events, memory doors and link ranks already watched (by month, and by link), and the endings
     seen (the clears list: another playthrough's ending replays with that ending's route flags and Christmas pick). A replay
     runs in scene.js's read-only mode (opts.replay, conditions through peek), so it never writes the save; the menu (or the
     Extras panel) steps out of the page meanwhile and comes back after. Not in the Dark Hour.
     A Credits row (2026-11-01) holds the end-credits stills already shown (ui.js creditsRoll → S.album.cg; no locked tiles).
     New Game+ keeps all of it (albumCarry → the new S.album: cg, frags, events, doors, ranks, prologue, booth).
     A Photo Booth row (2026-11-01, booth.js albumSection / wireAlbum) draws S.album.booth's strips live from their layers. */
  const ALB_V = 1, END_ID = 'end-ending', CLEARS_KEY = (window.FEMC_GAME_CONFIG || {}).clearsKey || 'kg-femc-revamp-clears';
  const EPI = () => window.FemcEpilogue || null;
  /* The epilogue (batch 9): inside one (S.epi), core.js reads that world's data, so the album shows the year as an "Iwatodai"
     page (the CGs the year saw, kept in year1.album when she went in, plus the memory cards) and the Theater only the world
     she's in; back in the year everything is as before. Either way the album gains a page per epilogue entered (its CGs,
     locked until seen: epilogue.js albumEntries) and the Theater an Epilogue tab (epilogue.js theaterRows / replay). A save
     that never went into an epilogue sees none of it. The Runners page also has a Posts row (Nov 3 2026): every post picture
     that exists (art/posts/index.js), unlocked once its line played in a live scene (S.album.posts, ui.js seePost; leave()
     and albumCarry keep them), 4:5 tiles (.g-al-grid.po), "?" while locked; a post with no picture yet has no tile. */
  const inEpi = () => !!S().epi;
  const EXTRA_TABS = ['album', 'theater']; // the Wardrobe opens in the Dark Hour menu too (Kat, 2026-10-27); looks apply from the next fight
  const albumOf = () => S().album || {};
  const uniq = a => [...new Set(a)];
  const flagKeys = v => (typeof v === 'string' ? [v] : Array.isArray(v) ? v.filter(k => typeof k === 'string') : v && typeof v === 'object' ? Object.keys(v).filter(k => v[k]) : []);
  // G.branch's rules, read-only (G.branch makes a link record for any link it's asked about; a replay must change nothing).
  function peek(line, link, flagOn = G.flag) {
    const s = S(), lk = id => (s.links || {})[id] || {};
    let ok = null;
    if (line.ifRank) ok = Object.entries(line.ifRank).every(([id, r]) => (lk(id).rank || 0) >= r);
    else if (line.ifStat) ok = Object.entries(line.ifStat).every(([id, r]) => G.statRank(id) >= r);
    else if (line.ifFlag) ok = [].concat(line.ifFlag).every(flagOn);
    else if (line.ifEvent) ok = [].concat(line.ifEvent).every(id => s.events.includes(id) || !!EPI()?.replaySaw(id));
    else if (line.ifMet) ok = [].concat(line.ifMet).every(id => s.met.includes(id));
    else if (line.ifRoute) ok = !!link && lk(link).route === line.ifRoute;
    else if (line.ifRomance) ok = lk(line.ifRomance).route === 'romance';
    else if (line.ifReversed) ok = [].concat(line.ifReversed).every(id => !!lk(id).reversed);
    else if (line.ifHeading) ok = G.headingIs(line.ifHeading);
    else if (line.ifJob) ok = Object.entries(line.ifJob).every(([id, n]) => (s.jobs?.[id]?.shifts || 0) >= n);
    // Crushes: the phases as saved (no crushTick, which can write).
    else if (line.ifCrush) ok = Object.entries(line.ifCrush).every(([id, ph]) => [].concat(ph).includes(s.crush?.t?.[id]?.phase || 'none'));
    else if (line.ifCrushed) ok = Object.entries(line.ifCrushed).every(([id, ph]) => (s.crush?.t?.[id]?.peak || 0) >= ['noticed', 'crush', 'puppy', 'almost', 'dating'].indexOf(ph) + 1);
    else if (line.ifTaken) ok = Object.entries(s.links || {}).some(([k, q]) => ![].concat(line.ifTaken).includes(k) && q?.route === 'romance');
    else if (line.ifGlow) ok = G.glowIs(line.ifGlow);
    else if (line.ifCount) ok = G.countOk(line.ifCount, flagOn);
    else if (line.ifAfter) ok = s.day >= G.dayOf(line.ifAfter);
    else if (line.ifBefore) ok = s.day < G.dayOf(line.ifBefore);
    // The epilogue's conditions (batch 9): read-only, from the epilogue being played or the record a replay plays from
    // (epilogue.js peekCond); false in the year, like G.branch.
    else if (EPI()?.isEpiCond(line)) ok = !!EPI().peekCond(line);
    if (ok === null) return null;
    return (ok ? line.then : line.else) || [];
  }
  const kidsOf = l => [l.then, l.else, ...[].concat(Array.isArray(l.choose) ? l.choose : [], Array.isArray(l.route) ? l.route : []).map(o => o && o.then)].filter(Array.isArray);
  function cgsIn(lines, out = []) { (lines || []).forEach(l => { if (!l || typeof l !== 'object') return; if (typeof l.cg === 'string' && !out.includes(l.cg)) out.push(l.cg); kidsOf(l).forEach(k => cgsIn(k, out)); }); return out; }
  // Every scene the game can play that the album or the Theater cares about, in story order.
  let srcCache = null;
  function sceneSources() {
    if (srcCache) return srcCache;
    const out = [], add = o => { if (Array.isArray(o.scene) && o.scene.length) out.push(o); }, P = window.FEMC_GAME_PROLOGUE;
    if (P) add({ kind: 'prologue', key: 'prologue', scene: P.scene, title: 'Prologue', md: G.mdOf(0) });
    G.D.events.forEach(e => add({ kind: 'event', key: e.id, scene: e.scene, link: e.link, title: e.title, md: e.date, place: e.place, time: e.time }));
    Object.entries(G.D.flags.doorScenes || {}).forEach(([k, d]) => add({ kind: 'door', key: k, scene: d.scene, title: d.title || 'A memory', place: d.place, time: d.time }));
    Object.values(G.LINKS).forEach(l => {
      (l.ranks || []).forEach((rk, r) => rk && add({ kind: 'rank', key: `${l.id}:${r}`, link: l.id, r, scene: rk.scene, title: rk.title, place: rk.place, time: rk.time, music: rk.music }));
      (l.hangouts || []).forEach((h, i) => add({ kind: 'hangout', key: `${l.id}:h${i}`, link: l.id, i, scene: Array.isArray(h) ? h : h && h.scene }));
      (l.afterMax || []).forEach((e, i) => add({ kind: 'after', key: `${l.id}:a${i}`, link: l.id, i, scene: Array.isArray(e) ? e : e && e.scene, title: e && e.title }));
      if (l.christmas) add({ kind: 'xmas', key: `${l.id}:xmas`, link: l.id, scene: l.christmas.scene });
      (l.lateNights || []).forEach(e => e && add({ kind: 'late', key: e.id, link: l.id, scene: e.scene }));
      Object.entries(l.holidays || {}).forEach(([md, e]) => e && add({ kind: 'holiday', key: `${l.id}:${md}`, link: l.id, md, scene: e.scene }));
    });
    (G.D.dailyLife || []).forEach(e => add({ kind: 'daily', key: e.id, scene: e.scene }));
    (G.D.crush.moments || []).forEach(e => add({ kind: 'crush', key: e.id, link: e.who, scene: e.scene })); // crush moments (data/crush*.js)
    return (srcCache = out);
  }
  // Has this scene been seen? `a` (the album) adds what earlier playthroughs saw (New Game+); null asks this save only.
  function seenSrc(src, a) {
    const s = S(), p = src.link ? (s.links || {})[src.link] || {} : {};
    switch (src.kind) {
      case 'prologue': return !!(a && a.prologue) || !!(s.started && s.day > 0);
      case 'event': return s.events.includes(src.key) || !!(a && (a.events || []).includes(src.key));
      case 'door': return (s.route.doorsSeen || []).includes(src.key) || !!(a && (a.doors || []).includes(src.key));
      case 'rank': return (p.seen || []).includes(src.r) || !!(a && ((a.ranks || {})[src.link] || []).includes(src.r));
      case 'hangout': return (p.hung || 0) > src.i;
      case 'after': return (p.after || 0) > src.i;
      case 'xmas': return s.route.choices.xmas === src.link;
      case 'late': return (s.lateNights?.seen || []).includes(src.key);
      case 'holiday': return (s.holidays || {})[src.md] === src.link;
      case 'daily': return (s.dailyLife?.seen || []).includes(src.key);
      case 'crush': return (s.crush?.seen || []).includes(src.key);
      default: return false;
    }
  }
  // The CGs a scene shows on the path the save says it took (see the header). set(v): a { flag } line's flags (endings).
  function reach(lines, link, flagOn, set, out) {
    (lines || []).forEach(l => {
      if (!l || typeof l !== 'object') return;
      if (typeof l.cg === 'string') out.add(l.cg);
      if ('asLink' in l) link = l.asLink || link;
      if (l.flag && set) set(l.flag);
      const opts = Array.isArray(l.choose) ? l.choose : Array.isArray(l.route) ? l.route : null;
      if (opts) { opts.forEach(o => { const k = flagKeys(o && o.flag); if (k.length && k.every(flagOn)) reach(o.then, o.link || link, flagOn, set, out); }); return; }
      const b = peek(l, link, flagOn);
      if (b) reach(b, link, flagOn, set, out);
    });
  }
  // Endings seen: this playthrough's own (its flags are the save's), then the clears list's, one per ending name.
  const ENDING_FLAGS = { 'the last stop': ['route-bad'], 'I am thou': ['route-true', 'true-final'], 'where it begins': ['route-R'], 'low tide': ['route-S'], 'the unfated life': ['route-H'], here: ['route-stay'] };
  function endingRuns() {
    let list = []; try { list = JSON.parse(localStorage.getItem(CLEARS_KEY) || '[]') || []; } catch (e) { list = []; }
    const s = S(), out = [], names = new Set();
    if (s.events.includes(END_ID)) { const n = G.endingName(); names.add(n); out.push({ name: n, mine: true, xmas: s.route.choices.xmas || null }); }
    (Array.isArray(list) ? list : []).forEach(c => {
      const n = c && (c.ending === 'the count' ? 'the unfated life' : c.ending); // the Hoax ending's old name
      if (!n || names.has(n) || !ENDING_FLAGS[n]) return;
      names.add(n);
      const f = {}; ENDING_FLAGS[n].forEach(k => { f[k] = true; }); if (c.xmas && c.xmas !== 'alone') f[`xmas-${c.xmas}`] = true;
      out.push({ name: n, mine: false, flags: f, xmas: c.xmas || null });
    });
    return out;
  }
  const endEvent = () => G.D.events.find(e => e.id === END_ID);
  const runFlags = run => { const f = { ...(run.flags || {}) }; return { on: k => !!f[k], set: v => flagKeys(v).forEach(k => { f[k] = true; }) }; };
  function endingCgs(run) { const out = new Set(), ev = endEvent(); if (!ev) return out; if (run.mine) reach(ev.scene, null, G.flag, null, out); else { const f = runFlags(run); reach(ev.scene, null, f.on, f.set, out); } return out; }
  const CG_GROUPS = [['story', 'Story'], ['romance', 'Romance & bonds'], ['searchers', 'Searchers'], ['endings', 'Endings'], ['credits', 'Credits']];
  const WORLDS = [['Runners', 'Runners'], ['strangers', 'strangers'], ['Hoax', 'Hoax']];
  const cgGroup = id => (/^(romance|link|crush)-/.test(id) ? 'romance' : /^searchers-/.test(id) ? 'searchers' : /^ending-/.test(id) ? 'endings' : /^credits-/.test(id) ? 'credits' : 'story');
  let catCache = null;
  function cgCatalog() {
    if (catCache) return catCache;
    const by = new Map();
    sceneSources().forEach(src => cgsIn(src.scene).forEach(id => { if (!by.has(id)) by.set(id, { id, group: cgGroup(id), srcs: [] }); by.get(id).srcs.push(src); }));
    return (catCache = [...by.values()]);
  }
  // id → what to call it: the first scene this save (or the album) has seen that shows it; an ending CG, the ending's name.
  function srcCaption(src) {
    const l = src.link && G.LINKS[src.link], rk = l && src.kind === 'rank' ? l.ranks[src.r] : null;
    switch (src.kind) {
      case 'prologue': return { kicker: src.md, title: 'Prologue' };
      case 'event': return { kicker: `${src.md} · Story`, title: src.title || 'Story' };
      case 'door': return { kicker: 'A memory', title: src.title };
      case 'rank': return { kicker: `${l.short} · ${src.r + 1 >= G.maxOf(l) ? 'Rank MAX' : `Rank ${src.r + 1}`}`, title: (rk && rk.title) || l.arcana || l.short };
      case 'hangout': return { kicker: l.short, title: 'Time together' };
      case 'after': return { kicker: `${l.short} · MAX`, title: src.title || 'After' };
      case 'xmas': return { kicker: l.short, title: 'Christmas Eve' };
      case 'late': return { kicker: l.short, title: 'Late night' };
      case 'holiday': return { kicker: `${src.md} · ${l.short}`, title: 'A day off together' };
      case 'crush': return { kicker: l ? l.short : 'Everyday life', title: 'A moment' };
      default: return { kicker: 'Everyday life', title: '' };
    }
  }
  function albumData() {
    const a = albumOf(), s = S();
    const have = new Set([...(a.frags || []), ...s.fragments]);
    const frags = (G.D.battle.memories || []).map(m => ({ kind: 'mem', id: m.id, group: m.world, on: have.has(m.id), img: G.base + m.img, big: G.base + (m.wide || m.img), kicker: `${m.world} · memory fragment`, title: m.title, text: m.text }));
    const yAl = (s.year1 && s.year1.album) || {}, seen = new Set([...(a.cg || []), ...(yAl.cg || [])]);
    const posts = new Set([...(a.posts || []), ...(yAl.posts || [])]); // the epilogue's post lines (Nov 3 2026)
    const epi = EPI() ? EPI().albumEntries(seen, posts) : [];
    if (inEpi()) {
      const cgs = uniq((yAl.cg || []).filter(id => !/^epi-/.test(id))).map(id => ({ kind: 'cg', id, group: cgGroup(id), on: true, img: `${G.base}assets/femc/cg/${id}.webp`, kicker: 'Iwatodai', title: '' }));
      return { cgs, frags, epi };
    }
    return { ...albumMain(a, s), frags, epi };
  }
  function albumMain(a, s) {
    const got = new Set(a.cg || []), runs = endingRuns(), cap = {};
    const done = new Set();
    cgCatalog().forEach(c => c.srcs.forEach(src => { if (done.has(src)) return; done.add(src); if (src.key !== END_ID && seenSrc(src, null)) reach(src.scene, src.link, G.flag, null, got); }));
    runs.forEach(run => endingCgs(run).forEach(id => { got.add(id); if (!cap[id]) cap[id] = { kicker: 'Ending', title: `ENDING · ${run.name}` }; }));
    const cgs = cgCatalog().map(c => {
      const on = got.has(c.id), src = on && c.srcs.find(x => x.key !== END_ID && seenSrc(x, a));
      const caption = cap[c.id] || (src ? srcCaption(src) : { kicker: CG_GROUPS.find(g => g[0] === c.group)[1], title: '' });
      return { kind: 'cg', id: c.id, group: c.group, on, img: `${G.base}assets/femc/cg/${c.id}.webp`, ...caption };
    });
    // The credits stills (ui.js creditsRoll puts each one shown in S.album.cg): only the ones seen, in the roll's order.
    const order = (window.FemcGameUI?.CREDITS_STILLS || []).map(c => c.id), rank = id => (order.indexOf(id) + 1) || 99;
    [...got].filter(id => /^credits-/.test(id)).sort((x, y) => rank(x) - rank(y))
      .forEach(id => cgs.push({ kind: 'cg', id, group: 'credits', on: true, img: `${G.base}assets/femc/cg/${id}.webp`, kicker: 'Credits', title: '' }));
    return { cgs };
  }
  // Everything seen so far, for New Game+ (ui.js endScreen): the album and the Theater carry over.
  function albumCarry() {
    const a = albumOf(), s = S(), ranks = {};
    Object.entries(a.ranks || {}).forEach(([k, v]) => { ranks[k] = [...v]; });
    Object.entries(s.links || {}).forEach(([k, p]) => { if ((p.seen || []).length) ranks[k] = uniq([...(ranks[k] || []), ...p.seen]); });
    const { cgs, epi } = albumData();
    const recs = { ...(a.epi || {}), ...(s.epilogues || {}) }; // the epilogues' Theater records (batch 9)
    return { v: ALB_V, cg: uniq([...cgs.filter(c => c.on).map(c => c.id), ...epi.filter(c => c.on && c.kind === 'cg').map(c => c.id), ...(a.cg || []).filter(id => /^epi-/.test(id))]),
      ...((a.posts || []).length ? { posts: uniq(a.posts) } : {}),
      frags: uniq([...(a.frags || []), ...s.fragments]), events: uniq([...(a.events || []), ...s.events.filter(id => id !== END_ID)]),
      doors: uniq([...(a.doors || []), ...(s.route.doorsSeen || [])]), ranks, ...((a.booth || []).length ? { booth: a.booth.map(r => JSON.parse(JSON.stringify(r))) } : {}), prologue: !!a.prologue || !!(s.started && s.day > 0), ...(Object.keys(recs).length ? { epi: recs } : {}) };
  }

  /* The album's page. Tiles open the viewer; locked tiles are blank and can't be focused. */
  const monthOf = md => G.dateOf(G.dayOf(md)).toLocaleString('en', { month: 'long' });
  function albumHtml() {
    const { cgs, frags, epi } = albumData(), n = x => x.filter(c => c.on).length, yr = inEpi() ? 'Iwatodai · ' : '';
    let k = 0;
    const tile = (c, sq) => (c.on
      ? `<button type="button" class="g-al-tile" data-al="${k++}" aria-label="${esc([c.kicker, c.title].filter(Boolean).join(' · '))}"${sq ? ` style="--w:var(--w-${esc(c.group.toLowerCase())})"` : ''}><img src="${esc(c.img)}" alt="" loading="lazy" decoding="async"><span class="g-al-cap">${esc(c.title || c.kicker)}</span></button>`
      : `<div class="g-al-tile lock" aria-hidden="true"${sq ? ` style="--w:var(--w-${esc(c.group.toLowerCase())})"` : ''}><i>?</i></div>`);
    const sec = (name, list, sq, po) => (list.length ? `<section class="g-al-sec${po ? ' g-al-posts' : ''}"><h3>${esc(name)} <small>${n(list)} / ${list.length}</small></h3><div class="g-al-grid${sq ? ' sq' : ''}${po ? ' po' : ''}">${list.map(c => tile(c, sq)).join('')}</div></section>` : '');
    return `<div class="g-al"><p class="g-al-sum"><span class="g-chip">Event CGs · ${n(cgs)}${inEpi() ? '' : ` / ${cgs.length}`}</span>${epi.length ? `<span class="g-chip">Epilogue · ${n(epi)} / ${epi.length}</span>` : ''}<span class="g-chip">Memory cards · ${n(frags)} / ${frags.length}</span></p>
      ${n(cgs) + n(frags) + n(epi) ? '' : '<p class="g-note">Nothing here yet. Scenes and memories she lives through will be kept here.</p>'}
      ${CG_GROUPS.map(([g, name]) => sec(yr + name, cgs.filter(c => c.group === g))).join('')}
      ${epiGroups(epi).map(([g, name]) => (/-polaroids$/.test(g) ? sec(name, epi.filter(c => c.group === g), true).replace('g-al-grid sq', 'g-al-grid sq pl') : sec(name, epi.filter(c => c.group === g), false, /-posts$/.test(g)))).join('')}
      ${WORLDS.map(([w, name]) => sec(`Memory cards · ${name}`, frags.filter(c => c.group === w), true)).join('')}
      ${window.FemcBooth ? window.FemcBooth.albumSection(esc) : ''}</div>`;
  }
  // The unlocked entries in page order (data-al indexes this).
  // The epilogue's sections, in order: [group, heading] (one per world entered).
  const epiGroups = epi => uniq(epi.map(c => c.group)).map(g => [g, epi.find(c => c.group === g).kicker]);
  function albumList() { const { cgs, frags, epi } = albumData(); return [...CG_GROUPS.flatMap(([g]) => cgs.filter(c => c.group === g)), ...epiGroups(epi).flatMap(([g]) => epi.filter(c => c.group === g)), ...WORLDS.flatMap(([w]) => frags.filter(c => c.group === w))].filter(c => c.on); }
  function wireAlbum(el) {
    if (window.FemcBooth) window.FemcBooth.wireAlbum(el); // the Photo Booth row (booth.js): strips drawn live, its own viewer
    el.querySelectorAll('[data-al]').forEach(bt => bt.addEventListener('click', () => {
      G.sfx('femc-click');
      viewer(albumList(), +bt.dataset.al, i => el.querySelector(`[data-al="${i}"]`)?.focus({ preventScroll: true }));
    }));
  }
  /* The viewer: one picture at a time, full screen. back(i): where to put focus after (the tile of the last one shown). */
  function viewer(list, start, back) {
    if (!list.length) return null;
    let i = Math.max(0, Math.min(list.length - 1, start));
    const v = UI().overlay(`<div class="g-av" aria-roledescription="viewer"><div class="g-av-stage"><img class="g-av-img" alt=""></div>
      <div class="g-av-cap"><p class="g-kicker"></p><b></b><span></span></div>
      <p class="g-av-count" aria-live="polite"></p><button type="button" class="g-btn small g-av-close" data-close>Close</button>
      <button type="button" class="g-av-nav prev" data-av="-1" aria-label="Previous"><span>‹</span></button><button type="button" class="g-av-nav next" data-av="1" aria-label="Next"><span>›</span></button>
      <p class="g-hint g-av-hint">← → browse · Esc close</p></div>`, 'g-av-ov', () => { document.removeEventListener('keydown', onKey, true); back?.(i); });
    const box = v.el.querySelector('.g-av'), img = box.querySelector('.g-av-img');
    function show(n, dir = 0) {
      i = (n + list.length) % list.length;
      const c = list[i];
      img.classList.remove('in', 'from-l', 'from-r');
      img.alt = [c.title, c.kicker].filter(Boolean).join(' · ');
      img.src = c.big || c.img;
      img.classList.toggle('sq', (c.kind === 'mem' && !c.big.endsWith('-wide.webp')) || c.kind === 'post' || c.kind === 'polaroid'); // posts are 4:5, polaroids square
      void img.offsetWidth; // restart the zoom
      img.classList.add('in'); if (dir) img.classList.add(dir > 0 ? 'from-r' : 'from-l');
      box.querySelector('.g-av-cap .g-kicker').textContent = c.kicker || '';
      box.querySelector('.g-av-cap b').textContent = c.title || '';
      box.querySelector('.g-av-cap span').textContent = c.text || '';
      box.querySelector('.g-av-count').textContent = `${i + 1} / ${list.length}`;
      box.classList.toggle('one', list.length < 2);
    }
    const step = d => { if (list.length < 2) return; G.sfx('femc-hover'); show(i + d, d); };
    box.querySelectorAll('[data-av]').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); step(+b.dataset.av); }));
    // Keys wherever focus is (a tap on the picture leaves it on the page), while the viewer is the top panel.
    function onKey(e) {
      if (!v.el.isConnected || v.el.classList.contains('out') || v.el !== [...document.querySelectorAll('.g-overlay')].pop()) return;
      if (e.key === 'ArrowRight' || e.key === ']') { e.preventDefault(); e.stopPropagation(); step(1); }
      else if (e.key === 'ArrowLeft' || e.key === '[') { e.preventDefault(); e.stopPropagation(); step(-1); }
      else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); e.stopPropagation(); box.classList.toggle('bare', e.key === 'ArrowDown' ? !box.classList.contains('bare') : false); }
    }
    document.addEventListener('keydown', onKey, true);
    // Touch: swipe left / right; a tap on the picture hides or shows the caption.
    const stage = box.querySelector('.g-av-stage');
    let sx = null, sy = 0;
    stage.addEventListener('pointerdown', e => { sx = e.clientX; sy = e.clientY; });
    stage.addEventListener('pointerup', e => {
      if (sx === null) return;
      const dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
      else if (Math.abs(dx) < 8 && Math.abs(dy) < 8) box.classList.toggle('bare');
    });
    stage.addEventListener('pointercancel', () => { sx = null; });
    show(i);
    setTimeout(() => box.querySelector(list.length > 1 ? '.g-av-nav.next' : '.g-av-close')?.focus({ preventScroll: true }), 40);
    return { el: v.el, show: n => show(n), close: v.close, index: () => i };
  }

  /* The Theater's list: { sec: story | bonds | endings, group, label, title, play } rows. */
  function theaterItems() {
    const a = albumOf(), out = [];
    if (inEpi()) return EPI() ? EPI().theaterRows() : out; // inside an epilogue: its own scenes (the year's wait in the year)
    const srcs = sceneSources().filter(x => seenSrc(x, a));
    srcs.filter(x => x.kind === 'prologue' || (x.kind === 'event' && x.key !== END_ID)).map((x, k) => ({ x, k, d: G.dayOf(x.md) })).sort((p, q) => p.d - q.d || p.k - q.k)
      .forEach(({ x }) => out.push({ sec: 'story', group: monthOf(x.md), date: x.md, title: x.title || 'Story', sub: x.kind === 'prologue' ? '' : x.place || '', src: x }));
    srcs.filter(x => x.kind === 'door').forEach(x => out.push({ sec: 'story', group: 'Memories', date: '', title: x.title, sub: 'A memory', src: x }));
    srcs.filter(x => x.kind === 'rank').forEach(x => {
      const l = G.LINKS[x.link], p = (S().links || {})[x.link] || {}, day = (p.rankDay || {})[x.r + 1];
      out.push({ sec: 'bonds', group: `${l.short} · ${l.arcana}`, link: l.id, date: day != null ? G.mdOf(day) : '', title: x.title || l.short, sub: x.r + 1 >= G.maxOf(l) ? 'Rank MAX' : `Rank ${x.r + 1}`, src: x });
    });
    endingRuns().forEach(run => { const ev = endEvent(); if (ev) out.push({ sec: 'endings', group: 'Endings', date: ev.date, title: `ENDING · ${run.name}`, sub: run.mine ? 'This playthrough' : 'An earlier playthrough', src: { kind: 'ending', key: `ending:${run.name}`, scene: ev.scene, title: ev.title, place: ev.place, time: ev.time, md: ev.date, run } });
    });
    if (EPI()) out.push(...EPI().theaterRows());
    return out;
  }
  const TH_SECS = [['story', 'Story'], ['bonds', 'Bonds'], ['endings', 'Endings'], ['epilogue', 'Epilogue']];
  function theaterHtml() {
    const items = theaterItems();
    if (!items.length) return `<p class="g-note">Nothing to replay yet. Scenes she has lived through wait here, to watch again.${inEpi() ? ' The year’s own scenes are waiting in the Theater after the epilogue.' : ''}</p>`;
    const cur = sel.th && items.some(x => x.sec === sel.th) ? sel.th : items[0].sec;
    sel.th = cur;
    const groups = [];
    items.forEach((x, k) => { if (x.sec !== cur) return; let g = groups.find(y => y.name === x.group); if (!g) groups.push(g = { name: x.group, rows: [] }); g.rows.push([x, k]); });
    return `<div class="g-th"><p class="g-note">Watch a scene again. Nothing in a replay changes the game: choices are only for show, and fights are skipped.</p>
      <div class="g-th-filter" role="tablist">${TH_SECS.map(([k, n]) => { const c = items.filter(x => x.sec === k).length; return c ? `<button type="button" role="tab" class="g-chip${k === cur ? ' on' : ''}" data-ths="${k}" aria-selected="${k === cur}">${n} <small>${c}</small></button>` : ''; }).join('')}</div>
      ${groups.map(g => `<section class="g-th-sec"><h3>${esc(g.name)}</h3><div class="g-th-list">${g.rows.map(([x, k]) => `<button type="button" class="g-th-row" data-th="${k}"><span class="g-th-d">${esc(x.date)}</span><span class="g-th-t"><b>${esc(x.title)}</b><small>${esc(x.sub)}</small></span><i aria-hidden="true">▶</i></button>`).join('')}</div></section>`).join('')}</div>`;
  }
  function wireTheater(el, host, repaint) {
    el.querySelectorAll('[data-ths]').forEach(b => b.addEventListener('click', () => { sel.th = b.dataset.ths; G.sfx('femc-hover'); repaint(`[data-ths="${sel.th}"]`); }));
    el.querySelectorAll('[data-th]').forEach(b => b.addEventListener('click', () => {
      const item = theaterItems()[+b.dataset.th]; if (!item) return;
      G.sfx('femc-click');
      replay(item, host, () => el.querySelector(`[data-th="${b.dataset.th}"]`)?.focus({ preventScroll: true }));
    }));
    // A finished epilogue's world loads the first time its rows are asked for; then the page repaints with them.
    EPI()?.theaterLoad().then(n => { if (n && el.isConnected) repaint(); }).catch(() => {});
  }
  // Play a Theater row through the real scene player, read-only. host: the panel to step aside (it's put back after).
  function replay(item, host, back) {
    const x = item.src, l = x.link && G.LINKS[x.link], mood = SC.Music.mood();
    const parent = host && host.parentNode, after = host && host.nextSibling;
    host?.remove();
    // An epilogue scene: epilogue.js plays it in its own world, read-only (batch 9).
    if (x.kind === 'epi') {
      const done = () => { if (parent && host) parent.insertBefore(host, after && after.parentNode === parent ? after : null); if (mood) SC.Music.set(mood); back?.(); };
      return EPI().replay(x, `Theater · ${item.group.replace(/^Epilogue · /, 'Epilogue · ')}`, done).catch(done);
    }
    const label = x.kind === 'rank' ? `${l.short} · ${item.sub}` : x.kind === 'ending' ? 'Ending' : x.kind === 'door' ? 'Memory' : x.kind === 'prologue' ? 'Prologue' : item.date;
    const md = x.kind === 'rank' ? item.date : x.md;
    const day = md ? G.dayInfo(G.dayOf(md)) : null;
    return SC.play({
      scene: x.scene, place: x.place || (l ? G.linkPlace(l) : ''), time: x.time || '', title: x.kind === 'prologue' ? null : x.title || null,
      label: `Theater · ${label}`, link: x.link || null, event: x.kind === 'event', music: x.music || (l && /^Persona 5/.test(l.from || '') ? 'p5' : null),
      replay: true, replayFlags: x.kind === 'ending' && !x.run.mine ? { ...x.run.flags } : null, date: day ? { md: day.md, day: day.day } : null,
      branch: (line, link, flagOn) => peek(line, link, flagOn),
      onDone: () => {
        if (parent && host) parent.insertBefore(host, after && after.parentNode === parent ? after : null);
        if (mood) SC.Music.set(mood);
        back?.();
      }
    });
  }
  /* The title screen's Extras: the album and the Theater for the autosave's playthrough, in their own panel. */
  function extras(onClose) {
    let t = 'album';
    const x = UI().overlay(`<div class="g-fm g-xt"><div class="g-fm-head"><div><p class="g-kicker">${esc((window.FEMC_GAME_CONFIG || {}).title?.name || 'Persona 3: Solstice')}</p><h2>Extras</h2></div><button type="button" class="g-btn small" data-close>Close</button></div>
      <nav class="g-tabs g-fm-tabs" role="tablist"><button type="button" role="tab" data-xt="album">${tabIco('album')}Memories</button><button type="button" role="tab" data-xt="theater">${tabIco('theater')}Theater</button></nav>
      <div class="g-fm-body" tabindex="-1"></div><p class="g-hint g-fm-hint">←→ on the tabs · Esc close</p></div>`, 'g-fm-ov g-xt-ov', () => onClose?.());
    const body = x.el.querySelector('.g-fm-body');
    const paint = focus => {
      body.innerHTML = t === 'album' ? albumHtml() : theaterHtml();
      if (t === 'album') wireAlbum(body); else wireTheater(body, x.el, paint);
      x.el.querySelectorAll('[data-xt]').forEach(b => { b.classList.toggle('on', b.dataset.xt === t); b.setAttribute('aria-selected', b.dataset.xt === t); });
      if (focus) body.querySelector(focus)?.focus({ preventScroll: true });
    };
    x.el.querySelectorAll('[data-xt]').forEach(b => b.addEventListener('click', () => { t = b.dataset.xt; G.sfx('femc-click'); paint(); }));
    x.el.addEventListener('keydown', e => {
      const onTab = e.target.closest?.('[data-xt]');
      if (e.key === '[' || e.key === ']' || (onTab && (e.key === 'ArrowLeft' || e.key === 'ArrowRight'))) {
        e.preventDefault(); e.stopPropagation(); t = t === 'album' ? 'theater' : 'album'; G.sfx('femc-hover'); paint(); x.el.querySelector(`[data-xt="${t}"]`)?.focus();
      }
    });
    paint();
    setTimeout(() => x.el.querySelector('[data-xt="album"]')?.focus({ preventScroll: true }), 40);
    G.sfx('femc-click');
    return x;
  }

  /* ── HOME: the menu screen (Kat's approved mockup, mockups/solstice-ui screens 1 and 2, in the game's pink and black) ──
     Opening the menu in the field with no tab lands here: Solar standing on the left, the big slanted list of the tabs with a
     pink slash on the chosen one, the date box (top right), the wallet (top left), the party stack (right) and a line about the
     chosen entry (bottom right). Choosing an entry opens its panel as before; Back / Esc there comes back here; Esc here closes.
     Over a fight (opts.inBattle) or with a tab asked for (open(tab)) the menu opens straight on that panel, as it always did.
     The late slot wears the Dark Hour look (darker, same colours). Styles: solstice-menu.css. */
  const HOME_TIP = { party: 'Check on everyone’s condition', personas: 'The Personas you carry', skills: 'Grow Haenim’s sun', cards: 'Your Revelation cards',
    equip: 'Weapons, armor and accessories', items: 'Use or look over your items', collection: 'Everything you’ve gathered', wardrobe: 'Change your look',
    status: 'Social stats at a glance', links: 'Look in on your bonds', bonds: 'What your bonds have taught you', journal: 'Requests and memory fragments',
    album: 'The memories you’ve kept', theater: 'Watch a scene again', calendar: 'The days ahead', tips: 'Every tip you’ve seen', index: 'People, places and words you’ve come across', compendium: 'Every Persona registered · opens in a new tab' };
  // The menu screen's line for a group, and its other tabs under its name (the first one is the entry's own page).
  const GROUP_TIP = { equip: 'Weapons, armor, accessories and cards', items: 'Your bag and everything you’ve gathered', wardrobe: 'Change your look · the Boutique has new ones',
    links: 'Your bonds and what they’ve taught you', status: 'Social stats and the days ahead', journal: 'Requests, memories, replays, the Index and tips' };
  const homeTip = k => GROUP_TIP[k] || HOME_TIP[k] || '';
  const DAY_WORD = { school: 'Weekday', prologue: 'Weekday', off: 'Day Off', exam: 'Exams', trip: 'Trip' };
  // Solar's full-body pose, measured once: width/height, head top, head-to-chin, head centre x (fractions of the image).
  // HD poses (2026-11-03, tools/femc-hd-poses.py): ready.js own.hdfig / skins[<look>].hdfig = [ar, ht, hf, hx] of the arms-crossed
  // pose. The Solar outfit she wears in the Wardrobe shows its own arms-crossed HD pose when its set has one
  // (while "Outfits in scene portraits" is on, as on the evening screen), else her own look.
  const HOME_FIG = { src: 'assets/femc/profile/solar-poses/arms-crossed.webp', ar: .306, ht: .01, hf: .14, hx: .47 };
  function homeFig() {
    const A = window.FEMC_ART_READY || {}, C = window.FemcCosmetics, fig = m => (m && m.length === 4 ? { ar: m[0], ht: m[1], hf: m[2], hx: m[3] } : {});
    const x = C && C.onIn && (C.portraitsOn ? C.portraitsOn('solar') : C.cs().portraits !== false) ? C.onIn('skin:solar') : null, R = x ? (A.skins || {})[x.id] || {} : {};
    if (x && (R.hd || []).includes('arms-crossed')) return { ...HOME_FIG, ...fig(R.hdfig), src: `assets/femc/game/art/skins/${x.id}/hd/arms-crossed.webp?v=${R.hdv || 1}` };
    // Another game's own everyday look (FEMC_GAME_CONFIG.homeFig = { src, ar, ht, hf, hx }; Equinox art batch 1), after a worn outfit.
    const alt = (window.FEMC_GAME_CONFIG || {}).homeFig;
    if (alt && alt.src) return { ...HOME_FIG, ...alt };
    const own = A.own || {};
    return { ...HOME_FIG, ...fig(own.hdfig), src: `${HOME_FIG.src}?v=${own.hdv || 1}` };
  }
  let view = 'panel', homeOk = false, homeSel = 0;
  const stagger = i => Math.round(Math.sin(i * 1.15) * 22 + i * 4);
  function sunMoon(phase) {
    const k = Math.cos(phase * 2 * Math.PI), waxing = phase < .5, r = 13, cx = 44, cy = 40, rx = Math.abs(k) * r, so = waxing ? 1 : 0;
    const lit = `M${cx},${cy - r} A${r},${r} 0 0 ${so} ${cx},${cy + r} A${rx},${r} 0 0 ${(k > 0) === waxing ? 1 - so : so} ${cx},${cy - r}Z`;
    let rays = ''; for (let n = 0; n < 12; n++) rays += `<polygon points="-1.6,-14 1.6,-14 0,-${n % 2 ? 18 : 21}" transform="rotate(${n * 30})"/>`;
    return `<svg class="g-fmh-sm" viewBox="0 0 68 68" aria-hidden="true"><g transform="translate(24 26)"><g class="g-fmh-rays-sun">${rays}</g><circle r="11"/></g>
      <circle cx="${cx}" cy="${cy}" r="${r + 2.5}" fill="var(--deep)"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="var(--violet)"/><path d="${lit}" fill="#fff4f9"/>
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--pink-2)" stroke-width="1.2"/></svg>`;
  }
  function homeParty() {
    const ids = ['solar', ...(bsave().party || [])].filter(id => roster().some(m => m.id === id));
    return `<h3>Party <span>·</span> ${ids.length}</h3>` + ids.map(id => {
      const m = member(id), u = unit(id); if (!m) return '';
      const h = (opts.hp || {})[id] || {}, mh = h.maxHp || u?.maxHp || 1, ms = h.maxSp || u?.maxSp || 1, hp = h.hp ?? mh, sp = h.sp ?? ms;
      const g = (k, v, max) => `<span class="g-fmh-gauge ${k}"><small>${k.toUpperCase()}</small><i style="--v:${Math.round(v / max * 100)}%"></i><em>${v}</em></span>`;
      return `<div class="g-fmh-pm${id === 'solar' ? ' lead' : ''}"><i class="g-fmh-face">${face(id, m.faces?.idle || 'serious')}</i><span class="g-fmh-pmi">
        <b>${esc(m.name)}<small>Lv ${lvOf(id)}</small></b>${u ? g('hp', hp, mh) + g('sp', sp, ms) : ''}</span></div>`;
    }).join('');
  }
  function homeHtml(enter) {
    const s = S(), i0 = G.dayInfo(), i = i0.shown ? { ...i0, ...i0.shown } : i0, dark = s.slot === 'late', when = G.slotName(s.slot, i0);
    const list = homeList(), silhouette = false; // Kat, Nov 1: Solar shows from day one
    const items = list.map(([k, n, subs], x) => {
      const also = subs.filter(t => t !== k).map(t => (TABS.find(([y]) => y === t) || [])[1]).filter(Boolean);
      const inner = `<i class="g-fmh-slash" aria-hidden="true"></i><i class="g-fmh-bar" aria-hidden="true"></i><span>${esc(n)}</span>${also.length ? `<em class="g-fmh-also">${esc(also.join(' · '))}</em>` : ''}`;
      const a = `class="g-fmh-it" role="menuitem" data-home="${k}" tabindex="${x === homeSel ? 0 : -1}" aria-describedby="g-fmh-g1"`;
      return `<li role="none" style="--i:${x};--x:${stagger(x)}px"${x === homeSel ? ' class="sel"' : ''}>${k === 'compendium' ? `<a ${a} href="${G.base}compendium.html" target="_blank" rel="noopener">${inner}</a>` : `<button type="button" ${a}>${inner}</button>`}</li>`;
    }).join('');
    const f = homeFig();
    return `<div class="g-fmh${dark ? ' dark' : ''}${enter ? ' enter' : ''}">
      <div class="g-fmh-bg" aria-hidden="true"></div><div class="g-fmh-rays" aria-hidden="true"></div>
      <div class="g-fmh-ghost side" aria-hidden="true">${esc(dark ? 'Dark Hour' : when)}</div><div class="g-fmh-ghost back" aria-hidden="true">${dark ? '00:00' : esc((window.FEMC_GAME_CONFIG || {}).title?.ghost || 'Solstice')}</div>
      <div class="g-fmh-art" aria-hidden="true"><div class="g-fmh-fig"><img class="${silhouette ? 'sil' : ''}" src="${G.base}${f.src}" alt="" style="--ar:${f.ar};--ht:${f.ht};--hf:${f.hf};--hx:${f.hx}"></div></div>
      <div class="g-fmh-wallet"><b>${yen(opts.yen ?? s.yen)}</b><small>current wallet</small></div>${boutiqueHtml()}
      <h2 class="g-fmh-h" id="g-fmh-h">Menu</h2>
      <ul class="g-fmh-list" role="menu" aria-labelledby="g-fmh-h">${items}</ul>
      <div class="g-fmh-date"><div class="dg" aria-hidden="true">${esc(dark ? 'Dark Hour' : DAY_WORD[i.type] || 'Today')}</div>
        <div class="row"><div class="d">${esc(i.md)}<span class="wd">${esc(i.day)}</span></div>${sunMoon(i.moon?.phase ?? .5)}</div><div class="tod">${esc(when)}${i.label ? ` · ${esc(i.label)}` : ''}</div></div>
      <div class="g-fmh-party" role="group" aria-label="Party">${homeParty()}</div>
      <div class="g-fmh-guide"><p class="g1" id="g-fmh-g1">${esc(homeTip(list[homeSel]?.[0]))}</p><span class="g2">Command</span>
        <div class="g-fmh-keys"><span><kbd>↑↓</kbd>Choose</span><button type="button" data-home-go><kbd>↵</kbd>Open</button><button type="button" data-close><kbd>Esc</kbd>Close</button></div></div>
    </div>`;
  }
  const homeItems = () => [...o.el.querySelectorAll('[data-home]')];
  const homeList = () => GROUPS.map(([k, n, subs]) => [k, n, subs.filter(t => tabList().some(([y]) => y === t))]).filter(g => g[2].length);
  /* Hover that follows the pointer and nothing else (Kat, Nov 3 2026: "your mouse bounces between two options"). The chosen
     entry is pushed right and scaled, so its own box used to slide out from under the pointer, the row behind took the hover,
     then that one moved, and so on. Now the row (li) is the target: the entry inside has pointer-events: none
     (solstice-menu.css / solstice-links.css), rows never move, and a click on a row presses its entry. Only a real move
     selects: a mouse that sits still while the list scrolls or repaints under it changes nothing, and touch never hovers. */
  let lastPt = '';
  function hoverRow(row, btn, pick) {
    row.addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') return;
      const at = `${e.clientX},${e.clientY}`; if (at === lastPt) return; lastPt = at; pick();
    });
    row.addEventListener('click', e => { if (e.target === row) btn.click(); });
  }
  // The Boutique's plate on the menu screen (Kat: "move the skin banner somewhere less hidden"): the banners running now.
  function boutiqueHtml() {
    // Equinox (Dec 22 2026): its own Wardrobe and Wish (equinox/wardrobe.js) draw the plate; Solstice never loads that file.
    if (window.FemcEqxWardrobe) return window.FemcEqxWardrobe.plate();
    const C = window.FemcCosmetics; let bs = [];
    try { bs = C && !S().epi && !HIDE_TABS.has('wardrobe') ? C.banners() : []; } catch (e) { bs = []; }
    if (!bs.length) return '';
    const name = bs.length > 1 ? `${bs.length} banners` : bs[0].name;
    return `<button type="button" class="g-fmh-bq" data-home-boutique><small>Boutique</small><b>${esc(name)}</b><span>New looks · Velvet Plumes</span></button>`;
  }
  // The Wardrobe page on its Boutique view (cosmetics.js draws and wires the view; the menu only opens it).
  function openBoutique() {
    if (window.FemcEqxWardrobe) window.FemcEqxWardrobe.show('wish');
    choose('wardrobe');
    const b = o && o.el.querySelector('[data-wd-view="banner"]');
    if (b && !b.classList.contains('on')) b.click();
  }
  function homeSelect(n, focus) {
    const its = homeItems(); if (!its.length) return;
    homeSel = (n + its.length) % its.length;
    its.forEach((b, x) => { b.parentElement.classList.toggle('sel', x === homeSel); b.tabIndex = x === homeSel ? 0 : -1; });
    const g1 = o.el.querySelector('#g-fmh-g1'); if (g1) g1.textContent = homeTip(its[homeSel].dataset.home);
    if (focus) its[homeSel].focus({ preventScroll: true });
  }
  function paintHome(enter) {
    const old = o.el.querySelector('.g-fmh'), wrap = document.createElement('div');
    wrap.innerHTML = homeHtml(enter);
    const h = wrap.firstElementChild;
    old ? old.replaceWith(h) : o.el.querySelector('.g-fm').prepend(h);
    // The room behind, in the wash: whatever the field is showing now.
    const bg = document.querySelector('.g-stage .g-bg'), img = bg && getComputedStyle(bg).backgroundImage;
    if (img && img !== 'none') h.querySelector('.g-fmh-bg').style.backgroundImage = img;
    h.querySelectorAll('[data-home]').forEach((b, x) => {
      // The row (an untransformed strip) takes the pointer, not the slanted, scaled entry (see hoverRow).
      hoverRow(b.parentElement, b, () => { if (x !== homeSel) { homeSelect(x, true); G.sfx('femc-hover'); } });
      b.addEventListener('focus', () => { if (x !== homeSel) homeSelect(x); });
      if (b.tagName === 'BUTTON') b.addEventListener('click', () => choose(b.dataset.home));
    });
    h.querySelector('[data-home-go]').addEventListener('click', () => homeItems()[homeSel]?.click());
    h.querySelector('[data-home-boutique]')?.addEventListener('click', openBoutique);
  }
  // The open tab's button, or on the Links screen (no tab strip) its chosen card.
  function focusTab() {
    if (!o) return;
    const f = tab === 'links' ? o.el.querySelector('.g-sl-cards li.sel [data-link], [data-sl-back]') : o.el.querySelector(`[data-tab="${tab}"]`);
    f?.focus({ preventScroll: true });
  }
  function choose(k) {
    tab = k; sel.slot = null; sel.use = null; sel.velvet = null;
    view = 'panel'; o.el.classList.remove('is-home'); G.sfx('femc-click'); render();
    focusTab(); setTimeout(focusTab, 30); // at once, so a key pressed straight after lands in the panel
  }
  function goHome() {
    if (!o || !homeOk) return;
    const at = homeList().findIndex(([k]) => k === groupOf(tab)[0]); if (at >= 0) homeSel = at;
    view = 'home'; o.el.classList.remove('is-links', 'is-page'); o.el.classList.add('is-home'); paintHome(false); G.sfx('femc-hover');
    homeSelect(homeSel, true);
  }
  // Esc on a panel opened from the list goes back to it. Window capture runs before the overlay's own Esc (document capture);
  // a menu or prompt opened over the panel is on top, so it closes first as before.
  function escKey(e) {
    if (e.key !== 'Escape' || !o || view !== 'panel' || !homeOk || e.defaultPrevented || o.el.classList.contains('out')) return;
    if ([...document.querySelectorAll('.g-overlay:not(.out)')].pop() !== o.el) return;
    e.preventDefault(); e.stopPropagation(); goHome();
  }

  /* ── The page frame (solstice-pages.css): every page opened from the list is a full screen like the Links page. Kat's
     backdrop (the Dark Hour's over a fight or in the late slot, darker over a fight), the page name big and slanted with a
     line under it, a ghost word, the compact tab strip ([ ] still switch), the content in angular panels, the key footer. ── */
  const PAGE_GHOST = { party: 'Team', personas: 'Persona', skills: 'Skill', cards: 'Arcana', equip: 'Gear', items: 'Items', collection: 'Collect', wardrobe: 'Style',
    status: 'Status', bonds: 'Bonds', journal: 'Memory', album: 'Album', theater: 'Theater', calendar: 'Days', tips: 'Tips', index: 'Index' };
  function pageSub() {
    try {
      const n = roster().length, inP = ['solar', ...(bsave().party || [])].filter(id => roster().some(m => m.id === id)).length;
      if (tab === 'party') return opts.solo ? 'Team · Solar alone' : `Team · ${inP} fighting · ${n} on hand`;
      if (tab === 'personas' || tab === 'equip' || tab === 'skills') return `${{ personas: 'Personas', equip: 'Equipment', skills: 'Skills' }[tab]} · ${n} member${n === 1 ? '' : 's'}`;
      if (tab === 'items') { const k = Object.values(opts.items || S().inventory).filter(v => v > 0).length; return `${opts.useItem ? 'Tonight’s bag' : 'Inventory'} · ${k} kind${k === 1 ? '' : 's'}`; }
      if (tab === 'status') return `Solar · ${G.D.stats.conditions[S().condition]?.name || ''}`;
      if (tab === 'bonds') { const m = Object.values(G.LINKS).filter(l => G.isMet(l.id)).length; return `Perks · ${m} bond${m === 1 ? '' : 's'}`; }
      if (tab === 'journal') { const f = (S().fragments || []).length; return `Fragments · ${f} so far`; }
      if (tab === 'index' && window.FemcIndex) return window.FemcIndex.summary();
    } catch (e) {}
    return HOME_TIP[tab] || '';
  }
  function pageFrame() {
    const on = view !== 'home' && tab !== 'links', label = (TABS.find(([k]) => k === tab) || [])[1] || 'Menu';
    o.el.classList.toggle('is-page', on);
    o.el.classList.toggle('is-dark', !!opts.inBattle || S().slot === 'late');
    if (!on) return;
    const h = o.el.querySelector('.g-pg-h'); h.textContent = label; h.style.setProperty('--len', label.length); // phones scale a long name down (solstice-pages2.css)
    o.el.querySelector('.g-pg-sub').textContent = pageSub();
    o.el.querySelector('.g-pg-ghost span').textContent = PAGE_GHOST[tab] || label;
    o.el.querySelector('.g-pg-foot .g1').textContent = HOME_TIP[tab] || '';
  }

  /* ── The panel ── */
  // The Album and the Theater stay out of the Dark Hour (a replay can't play over a fight).
  const tabList = () => TABS.filter(([k]) => !(opts.inBattle && EXTRA_TABS.includes(k)));
  // The second strip: the open group's own tabs (none for a group of one). Rebuilt only when the group changes.
  function paintSub() {
    const nav = o.el.querySelector('.g-fm-sub'), g = groupOf(tab), subs = g[2].filter(t => tabList().some(([y]) => y === t));
    if (!nav || nav.dataset.grp === g[0]) return;
    nav.dataset.grp = g[0]; nav.hidden = subs.length < 2;
    nav.innerHTML = subs.length < 2 ? '' : subs.map(k => { const n = (TABS.find(([y]) => y === k) || [])[1];
      return k === 'compendium' ? `<a role="tab" href="${G.base}compendium.html" target="_blank" rel="noopener">${tabIco(k)}${n} ↗</a>` : `<button type="button" role="tab" data-tab="${k}">${tabIco(k)}${n}</button>`; }).join('');
    nav.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => pickTab(b.dataset.tab)));
  }
  function pickTab(k) { tab = k; sel.slot = null; sel.use = null; sel.velvet = null; G.sfx('femc-click'); render(); }
  function render(focus) {
    if (!o) return;
    const body = o.el.querySelector('.g-fm-body');
    let html = '';
    if (tab === 'party') html = partyTab();
    else if (tab === 'personas') html = personasTab();
    else if (tab === 'skills') html = skillsTab();
    else if (tab === 'equip') html = equipTab();
    else if (tab === 'cards') html = cardsTab();
    else if (tab === 'bonds') html = bondsTab();
    else if (tab === 'items') html = itemsTab();
    else if (tab === 'collection') html = window.FemcGacha ? window.FemcGacha.collectionHtml() : '<p class="g-note">Nothing collected yet.</p>';
    else if (tab === 'wardrobe') html = window.FemcEqxWardrobe ? window.FemcEqxWardrobe.html() : window.FemcCosmetics ? window.FemcCosmetics.html() : '<p class="g-note">Nothing to wear yet.</p>'; // Equinox: its own (equinox/wardrobe.js)
    else if (tab === 'status') html = statusTab();
    else if (tab === 'links') html = linksTab(!o.el.classList.contains('is-links'));
    else if (tab === 'journal') html = journalTab();
    else if (tab === 'album') html = albumHtml();
    else if (tab === 'theater') html = theaterHtml();
    else if (tab === 'calendar') html = calendarTab();
    else if (tab === 'tips') html = window.FemcTips ? window.FemcTips.pageHtml() : '<p class="g-note">No tips here.</p>';
    else if (tab === 'index') html = window.FemcIndex ? window.FemcIndex.pageHtml() : '<p class="g-note">Nothing written down yet.</p>';
    const top = body.scrollTop;
    // The Links page is a screen of its own (solstice-links.css): the panel goes full screen while it shows.
    o.el.classList.toggle('is-links', tab === 'links' && view !== 'home');
    pageFrame();
    body.innerHTML = html;
    body.scrollTop = top;
    if (tab === 'party') wireParty(body); else if (tab === 'personas') wirePersonas(body); else if (tab === 'equip') wireEquip(body); else if (tab === 'items') wireItems(body); else if (tab === 'skills') wireSkills(body);
    else if (tab === 'cards') wireCards(body); else if (tab === 'bonds') wireBonds(body); else if (tab === 'links') wireLinks(body);
    else if (tab === 'collection') window.FemcGacha?.wireCollection(body, render);
    else if (tab === 'wardrobe') (window.FemcEqxWardrobe || window.FemcCosmetics)?.wire(body, render);
    else if (tab === 'album') wireAlbum(body); else if (tab === 'theater') wireTheater(body, o.el, render);
    else if (tab === 'tips') window.FemcTips?.wirePage(body, render);
    else if (tab === 'index') window.FemcIndex?.wirePage(body, render);
    paintSub();
    o.el.querySelectorAll('[data-tab]').forEach(b => { b.classList.toggle('on', b.dataset.tab === tab); b.setAttribute('aria-selected', b.dataset.tab === tab); });
    o.el.querySelectorAll('[data-grp]').forEach(b => b.classList.toggle('in', b.dataset.grp === groupOf(tab)[0]));
    // The tab strip scrolls sideways on narrow panels: keep the open tab in sight.
    const on = o.el.querySelector('[data-tab].on'), strip = on?.parentElement;
    if (on && strip && strip.scrollWidth > strip.clientWidth) { const l = on.offsetLeft - strip.offsetLeft, r = l + on.offsetWidth; if (l < strip.scrollLeft || r > strip.scrollLeft + strip.clientWidth) strip.scrollLeft = Math.max(0, l - 16); }
    // …and the open group's button in the group strip (a page from a group's second strip, e.g. Cards).
    const gi = o.el.querySelector('.g-fm-grp.in'), gs = gi?.parentElement;
    if (gi && gs && gs.scrollWidth > gs.clientWidth) { const l = gi.offsetLeft - gs.offsetLeft, r = l + gi.offsetWidth; if (l < gs.scrollLeft || r > gs.scrollLeft + gs.clientWidth) gs.scrollLeft = Math.max(0, l - 16); }
    if (focus) { const f = typeof focus === 'string' && focus.startsWith('[') ? body.querySelector(focus) : body.querySelector(`[data-pm="${focus}"]`); f?.focus({ preventScroll: true }); f?.scrollIntoView?.({ block: 'nearest', inline: 'nearest' }); }
  }
  function open(startTab, options = {}) {
    if (o) return false;
    opts = options || {};
    if (startTab && TABS.some(([k]) => k === startTab)) tab = startTab;
    if (tab === 'compendium' || (opts.inBattle && EXTRA_TABS.includes(tab))) tab = 'party';
    const s = S(), i = G.dayInfo(), when = opts.inBattle ? 'The Dark Hour' : G.slotName(s.slot, i);
    // The menu screen (HOME above) when the field opens the menu with no tab; a tab asked for, or a fight's menu, opens on its panel.
    homeOk = !opts.inBattle && !startTab; view = homeOk ? 'home' : 'panel';
    if (homeOk) { const at = homeList().findIndex(([k]) => k === groupOf(tab)[0]); homeSel = at >= 0 ? at : 0; }
    const shut = homeOk ? '<button type="button" class="g-btn small" data-fm-back>Back</button>' : `<button type="button" class="g-btn small" data-close>${opts.inBattle ? 'Back' : 'Close'}</button>`;
    o = UI().overlay(`<div class="g-fm${opts.inBattle ? ' dark' : ''}"><div class="g-pg-bg" aria-hidden="true"></div><div class="g-pg-ghost" aria-hidden="true"><span></span></div>
      <div class="g-fm-head"><div class="g-pg-title"><p class="g-kicker">${esc(i.md)} ${esc(i.day)} · ${esc(when)}</p><h2 class="g-pg-h">Menu</h2><p class="g-pg-sub"></p></div><span class="g-yen">${yen(opts.yen ?? s.yen)}</span>${shut}</div>
      <div class="g-fm-navs"><nav class="g-tabs g-fm-tabs g-fm-groups" role="tablist" aria-label="Menu">${homeList().map(([k, n]) => `<button type="button" role="tab" class="g-fm-grp" data-tab="${k}" data-grp="${k}">${tabIco(k)}${n}</button>`).join('')}</nav>
      <nav class="g-tabs g-fm-tabs g-fm-sub" role="tablist" aria-label="In this section" hidden></nav></div>
      <div class="g-fm-body" tabindex="-1"></div>
      <p class="g-hint g-fm-hint">[ ] or ←→ on the tabs · Esc ${opts.inBattle || homeOk ? 'back' : 'close'}</p>
      <div class="g-pg-foot"><p class="g1"></p><div class="g-fmh-keys"><span><kbd>[ ]</kbd>Switch</span><span><kbd>↑↓</kbd>Choose</span><span><kbd>↵</kbd>Open</span><button type="button" data-pg-esc><kbd>Esc</kbd>${opts.inBattle || homeOk ? 'Back' : 'Close'}</button></div></div></div>`, `g-fm-ov${opts.inBattle ? ' g-over-battle' : ''}${homeOk ? ' is-home' : ''}`, () => { o = null; view = 'panel'; homeOk = false; removeEventListener('keydown', escKey, true); sel.slot = null; G.save(); const done = opts.onClose; opts = {}; done?.(); });
    o.el.setAttribute('aria-label', 'Menu');
    if (homeOk) { addEventListener('keydown', escKey, true); o.el.querySelector('[data-fm-back]').addEventListener('click', goHome); }
    o.el.querySelector('[data-pg-esc]').addEventListener('click', () => { if (homeOk) goHome(); else o?.close(); });
    sel.use = null; sel.velvet = null; sel.armed = null; sel.armedCard = null; sel.teach = null;
    try { syncLife(); } catch (e) {}
    // Someone waiting on a "forget which?" choice: the Skills tab opens on it.
    sel.forget = skMembers().find(m => kitOf(m.id).pending.length)?.id || null;
    o.el.querySelectorAll('.g-fm-groups [data-tab]').forEach(b => b.addEventListener('click', () => pickTab(b.dataset.tab)));
    o.el.addEventListener('keydown', e => {
      if (view === 'home') {
        // The list: up / down (keyboard or a pad's D-pad) move the slash; Enter / A press the item itself (a button).
        const k = e.key, n = homeItems().length;
        if (k === 'ArrowDown' || k === 'ArrowUp') { e.preventDefault(); e.stopPropagation(); homeSelect(homeSel + (k === 'ArrowDown' ? 1 : -1), true); G.sfx('femc-hover'); }
        else if (k === 'Home' || k === 'End') { e.preventDefault(); homeSelect(k === 'Home' ? 0 : n - 1, true); G.sfx('femc-hover'); }
        else if (k === 'ArrowLeft' || k === 'ArrowRight' || k === '[' || k === ']') e.preventDefault();
        return;
      }
      const keys = tabList().filter(([k]) => k !== 'compendium').map(([k]) => k);
      const onTab = e.target.closest?.('[data-tab]');
      // Down from the tabs (keyboard or a pad's D-pad) steps into the Skills tab's tree, or its open prompt.
      if (onTab && e.key === 'ArrowDown' && tab === 'skills') {
        const f = o.el.querySelector('.g-sk-forget [data-forget], .g-sk-velvet [data-velvet-no], .g-hn.sel, .g-sn.sel, .g-lib-slot.on, .g-lib-sk.on, [data-slot]');
        if (f) { e.preventDefault(); e.stopPropagation(); f.focus(); return; }
      }
      // …and into the Index: the entry being read, or its search box.
      if (onTab && e.key === 'ArrowDown' && tab === 'index') {
        const f = o.el.querySelector('.g-ix-row.on, [data-ix-q]');
        if (f) { e.preventDefault(); e.stopPropagation(); f.focus(); return; }
      }
      if (e.key === '[' || e.key === ']' || (onTab && (e.key === 'ArrowLeft' || e.key === 'ArrowRight'))) {
        e.preventDefault(); e.stopPropagation();
        tab = keys[(keys.indexOf(tab) + (e.key === '[' || e.key === 'ArrowLeft' ? -1 : 1) + keys.length) % keys.length];
        sel.slot = null; G.sfx('femc-hover'); render();
        focusTab();
      }
    });
    if (homeOk) { paintHome(true); setTimeout(() => { if (o && view === 'home') homeSelect(homeSel, true); }, 40); }
    else { render(); setTimeout(focusTab, 40); }
    G.sfx('femc-click');
    return true;
  }
  return { open, close: () => o?.close(), isOpen: () => !!o, partyPlace, skillDrop, TABS, extras, albumCarry, peek, LINK_FIG, // LINK_FIG: the Wardrobe's fitting room (fitting.js)
    // For tests: what the album and the Theater would show now.
    albumData, albumList, theaterItems, replayRow: (k, back) => replay(theaterItems()[k], null, back), viewer };
})();
