/* Persona 3: Equinox · the flip phone's own apps: Photos, Voicemail, Calls, and the 0:00 call (Nov 28 2026; demo 18
   "After midnight", mockups/equinox-ideas/bond-phone.html, Kat's picks). Loaded only by femc-equinox-game.html, after
   equinox/ui.js. Like ui.js / wrong.js it never forks the engine: ui.js openPhone draws the phone and its four tabs
   (Messages, Who's free, Jobs, Contacts); this file adds three more buttons to that tab strip (a second row) and draws its
   apps into the phone's body under the strip. Solstice never loads it, so its phone is unchanged. Look: equinox/phone.css.
   - Leaving an app: an engine tab re-renders the body (and so removes the app); the tab the engine still thinks is open is
     handled here (the engine ignores a click on its own open tab), by uncovering what was under the app.
   - The phone's ‹ steps back out of an open photo / voicemail first (a capture listener ahead of the engine's own).
   Photos (Kat: one per hangout, automatically): every slot the engine marks as spent with a link (S.spent['<day>-<slot>'] =
     link id, or 'holiday:<id>': core.js finishLink, holidays) becomes a photo when the field next paints: the backdrop and
     place of the last scene that played in that slot (read off the scene's DOM as it plays), else the link's home place's
     background (old saves, a reload), who was there (a duo / couple link's members) and the date. Never Elizabeth.
     In the Dark Hour the phone's photos are too dark to see: nothing else is shown unless art exists.
     Dark Hour photo variants (art batch 212, EQUINOX-ART-TODO 45G-45N; the same place, empty, wrong):
     `equinox/art/phone/photos/eq-photo-dark-<bg slug>.webp`, slugs listed in DH_ART. A photo's bg is matched on its Solstice
     slug (an `eqx-` twin and a -snow / -rain / -winter variant of the same view count too: dhSlug); any other photo stays black
     with no date. A drawn one has the static (45F) flickering over it (phone.css .eqx-static).
   Art (art batch 212, tools/equinox-ideas.py): the three tabs' icons `art/phone/eq-app-<photos|voicemail|calls>[-dark].webp`
     (the -dark set in the Dark Hour; the drawn SVG stays underneath until the picture loads, and if it never does); the 0:00
     call's screen `eq-phone-call-0000.webp` and static `eq-phone-static-0..2.webp` are phone.css backgrounds (.eqx-call-shot,
     .eqx-static), so a missing file only leaves the drawn red screen.
   Voicemail (data/voicemails.js; Kat: links AND the parents / people at home, a few each, dated, gated): a message arrives
     on its date (and slot) when its gates pass, up to GRACE days late (a skipped stretch doesn't deliver old news); it shows
     as a missed call in Calls too. Read as a transcript typed over a drawn waveform. Keep (★) up to ten.
   Calls: those missed calls, the calls Solar makes from a contact card (any "<name> · Call" scene), and the 0:00 calls.
   The 0:00 call (Kat: stays just creepy; no scene, no hint, never a named voice): in the Dark Hour the phone's screen goes
     red. On some Dark Hour nights, a moment after the plain late screen comes up, the phone rings: no caller ID, 0:00.
     Answer = static / a breath / silence (in turn, data `answer`), then the line ends by itself. Let it ring (or Esc) = a
     missed call and a nameless voicemail (data `ghost`) that is listed only while the clock isn't counting and can't be
     kept. Never on the first nights, never two within RING_GAP days, once before 4/20 at the latest, then ~RING_CHANCE a
     night (seeded by the run and the day, so a reload gives the same answer).
   Save: S.eqxPhone = { v: 1, photos: [{ k, d, slot, id, bg, p }], vm: { got: { id: day }, heard: [id], star: [id] },
     calls: [{ d, slot, at, kind: 'out' | 'ghost', id, name, min, ans }], ring: { last, n, a, g }, ghosts: [{ id, d, v }] }.
     Missing or broken parts are rebuilt (old saves). The engine saves the whole state; this calls G.saveQuiet() after it
     changes something. Test hooks: window.__eqxRing() rings now; FemcEqxPhone.state(), .sync(). */
(function () {
  'use strict';
  if (window.FemcEqxPhone) return;
  const CFG = window.FEMC_GAME_CONFIG || {};
  if (CFG.id !== 'equinox') return;
  const VM = window.FEMC_EQX_VOICEMAIL || { list: [], answer: [], ghost: [] };
  const G = () => window.FemcGame;
  const UI = () => window.FemcGameUI;
  const root = document.documentElement;
  const still = () => root.classList.contains('eqx-still') || matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const S = () => { try { return G().S; } catch (e) { return null; } };
  const dayOf = md => { try { return G().dayOf(md); } catch (e) { return null; } };
  const ORDER = ['early', 'morning', 'lunch', 'afternoon', 'after', 'evening', 'late'];
  const slotIx = s => Math.max(0, ORDER.indexOf(s));
  const GRACE = 10, STAR_MAX = 10, RING_GAP = 4, RING_CHANCE = 0.22, RING_FROM = '4/9', RING_BY = '4/20';
  const DH_ART = ['gamepanic-inside', 'port-island-seaside-park', 'port-island-pier', 'iwatodaidorm-laundryroom-night',
    'iwatodaidorm-kitchen-night', 'gekkoukan-student-council', 'iwatodaidorm-roof-night', 'paulownia-mall-night']; // art batch 212
  const ART = 'assets/femc/equinox/art/phone/';
  const NO_PHOTO = ['elizabeth', 'unknown'];
  const VBYID = Object.fromEntries((VM.list || []).map(v => [v.id, v]));
  const save = () => { try { if (G().sandboxed && G().sandboxed()) return; G().saveQuiet(); } catch (e) {} };

  function roll(...parts) {
    let h = 2166136261; const s = parts.join(':');
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    h ^= h >>> 13; h = Math.imul(h, 0x5bd1e995); h ^= h >>> 15;
    return (h >>> 0) / 4294967296;
  }

  /* ── The save ── */
  function state() {
    const s = S(); if (!s) return null;
    let p = s.eqxPhone;
    if (!p || typeof p !== 'object') p = s.eqxPhone = {};
    p.v = 1;
    if (!Array.isArray(p.photos)) p.photos = [];
    if (!p.vm || typeof p.vm !== 'object') p.vm = {};
    if (!p.vm.got || typeof p.vm.got !== 'object') p.vm.got = {};
    if (!Array.isArray(p.vm.heard)) p.vm.heard = [];
    if (!Array.isArray(p.vm.star)) p.vm.star = [];
    if (!Array.isArray(p.calls)) p.calls = [];
    if (!p.ring || typeof p.ring !== 'object') p.ring = { last: null, n: 0, a: 0, g: 0 };
    if (!Array.isArray(p.ghosts)) p.ghosts = [];
    return p;
  }
  const dark = () => S()?.slot === 'late';
  const info = d => { try { return G().dayInfo(d); } catch (e) { return null; } };
  const dateLabel = d => { const i = info(d); return i ? `${i.day} ${i.md}` : ''; };
  const base = () => { try { return G().base || ''; } catch (e) { return ''; } };
  const urlOf = u => (!u ? '' : /^(https?:|\/|data:)/.test(u) ? u : base() + u);
  const rel = u => { const b = base(); return b && u.startsWith(b) ? u.slice(b.length) : u; };
  const face = (id, f) => { try { return G().portrait(id, f || 'neutral') || G().portrait(id, 'neutral') || ''; } catch (e) { return ''; } };

  /* ── Scenes: what each slot's last scene looked like (for its photo), and calls Solar makes ── */
  const cap = new Map(); // '<day>-<slot>' → { bg, p }
  function onScene(gs) {
    if (gs.classList.contains('gs-replay')) return;
    const s = S(); if (!s) return;
    const key = `${s.day}-${s.slot}`, rec = { bg: '', p: '' };
    cap.set(key, rec);
    const read = () => {
      const b = gs.querySelector('.gs-bg'), m = b && /url\(["']?([^"')]+)/.exec(b.style.backgroundImage || '');
      if (m && !rec.bg) rec.bg = rel(m[1]);
      const pl = gs.querySelector('.gs-place b')?.textContent.trim();
      if (pl && !rec.p) rec.p = pl;
      return !!(rec.bg && rec.p);
    };
    if (!read()) {
      const mo = new MutationObserver(() => { if (read()) mo.disconnect(); });
      mo.observe(gs, { subtree: true, childList: true, attributes: true, attributeFilter: ['style'], characterData: true });
      setTimeout(() => mo.disconnect(), 8000);
    }
    const call = /^(.+) · Call$/.exec(gs.getAttribute('aria-label') || '');
    if (call) {
      const name = call[1], t0 = Date.now(), d = s.day, slot = s.slot;
      const l = Object.values(G().LINKS || {}).find(x => x.short === name);
      const done = new MutationObserver(() => {
        if (gs.isConnected && !gs.classList.contains('out')) return;
        done.disconnect();
        const p = state(); if (!p) return;
        p.calls.push({ d, slot, at: clockOf(slot), kind: 'out', id: l ? (l.members || [l.id])[0] : null, name, min: Math.max(1, Math.min(59, Math.round((Date.now() - t0) / 8000))) });
        if (p.calls.length > 80) p.calls.splice(0, p.calls.length - 80);
        save();
      });
      done.observe(document.body, { childList: true });
      done.observe(gs, { attributes: true, attributeFilter: ['class'] });
    }
  }
  const clockOf = slot => ({ early: '07:30', morning: '09:30', lunch: '12:30', afternoon: '14:30', after: '16:30', evening: '19:30', late: '0:00' })[slot] || '';

  /* ── Sync: new photos and voicemails, from the state as it is ── */
  function fallbackShot(l, d, slot) {
    try {
      const h = G().homeOf(l, d) || {}, a = G().areaById(h.area);
      const place = `${a ? a.name : (h.area || '')}${h.spot ? ` · ${h.spot}` : ''}`;
      const b = G().background(place, G().slotName(slot));
      return { bg: b && b.url ? rel(b.url) : '', p: place };
    } catch (e) { return { bg: '', p: '' }; }
  }
  function gates(v, s) {
    const d = s.day, from = dayOf(v.d);
    if (from == null || d < from || d > from + GRACE) return false;
    if (d === from && slotIx(s.slot) < slotIx(v.slot || 'early')) return false;
    if (v.until && d > dayOf(v.until)) return false;
    if (v.met !== false && v.link && !G().isMet(v.link)) return false;
    const pr = v.link ? (G().progress(v.link) || {}) : {};
    if (v.rank && (pr.rank || 0) < v.rank) return false;
    if (v.romance === true && pr.route !== 'romance') return false;
    const f = s.flags || {}, ev = s.events || [];
    if ([].concat(v.flag || []).some(x => !f[x])) return false;
    if ([].concat(v.noFlag || []).some(x => f[x])) return false;
    if ([].concat(v.events || []).some(x => !ev.includes(x))) return false;
    if ([].concat(v.noEvents || []).some(x => ev.includes(x))) return false;
    return true;
  }
  function sync() {
    const s = S(), p = state();
    if (!s || !p || s.phase !== 'play' || s.epi) return false;
    let changed = false;
    // photos
    const have = new Set(p.photos.map(x => x.k)), L = G().LINKS || {};
    Object.entries(s.spent || {}).forEach(([k, v]) => {
      if (have.has(k)) return;
      const id = typeof v === 'string' ? v.replace(/^holiday:/, '') : '';
      const l = L[id];
      if (!l || NO_PHOTO.includes(id) || l.status === 'stub') return;
      const m = /^(\d+)-(\w+)$/.exec(k); if (!m) return;
      const d = +m[1], slot = m[2];
      const c = cap.get(k), shot = c && c.bg ? c : fallbackShot(l, d, slot);
      p.photos.push({ k, d, slot, id, bg: shot.bg || '', p: shot.p || '' });
      have.add(k); changed = true;
    });
    if (changed) p.photos.sort((a, b) => a.d - b.d || slotIx(a.slot) - slotIx(b.slot));
    // voicemails
    (VM.list || []).forEach(v => {
      if (p.vm.got[v.id] != null) return;
      if (gates(v, s)) { p.vm.got[v.id] = s.day; changed = true; }
    });
    if (changed) save();
    return changed;
  }
  const unheard = () => { const p = state(); return p ? Object.keys(p.vm.got).filter(id => VBYID[id] && !p.vm.heard.includes(id)).length + (dark() ? p.ghosts.filter(g => !p.vm.heard.includes(g.id)).length : 0) : 0; };

  /* ── Lists the apps draw ── */
  function vmList() {
    const p = state(); if (!p) return [];
    const out = Object.entries(p.vm.got).filter(([id]) => VBYID[id]).map(([id, d]) => ({ ...VBYID[id], day: d }));
    if (dark()) p.ghosts.forEach(g => out.push({ id: g.id, ghost: true, name: '— — —', from: null, day: g.d, at: '0:00', t: (VM.ghost || [])[g.v % Math.max(1, (VM.ghost || []).length)] || '' }));
    return out.sort((a, b) => b.day - a.day || slotIx(b.slot || 'late') - slotIx(a.slot || 'late') || String(b.at).localeCompare(String(a.at)));
  }
  function callList() {
    const p = state(); if (!p) return [];
    const out = Object.entries(p.vm.got).filter(([id]) => VBYID[id]).map(([id, d]) => { const v = VBYID[id]; return { kind: 'missed', d, slot: v.slot, at: v.at, id: v.from, name: v.name }; });
    p.calls.forEach(c => out.push(c));
    return out.sort((a, b) => b.d - a.d || slotIx(b.slot || 'late') - slotIx(a.slot || 'late') || String(b.at).localeCompare(String(a.at)));
  }
  const vmLen = v => { const n = Math.max(4, Math.min(59, Math.round(String(v.t || '').length / 12))); return `0:${String(n).padStart(2, '0')}`; };
  const avatar = id => { const f = id && face(id); return f ? `<img src="${esc(f)}" alt="">` : '?'; };

  /* ── The apps ── */
  const ICON = {
    photos: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14"/><circle cx="9" cy="10" r="2"/><path d="M3 17l6-5 4 3 3-2 5 4"/></svg>',
    voice: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="6.5" cy="13" r="3.5"/><circle cx="17.5" cy="13" r="3.5"/><path d="M6.5 16.5h11"/></svg>',
    calls: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z"/></svg>'
  };
  const APPS = [['photos', 'Photos'], ['voice', 'Voicemail'], ['calls', 'Calls']];
  const ICON_ART = { photos: 'photos', voice: 'voicemail', calls: 'calls' };
  // Kat's icon over the drawn one: the SVG shows until the picture has loaded (and stays if it never does)
  const iconHtml = k => `<span class="eqx-ic">${ICON[k]}<img src="${esc(`${base()}${ART}eq-app-${ICON_ART[k]}${dark() ? '-dark' : ''}.webp`)}" alt="" onload="this.parentNode.classList.add('art')" onerror="this.remove()"></span>`;
  const NAME = { photos: 'Photos', voice: 'Voicemail', calls: 'Calls' };

  function addTabs(ov, nav) {
    if (nav.querySelector('.eqx-tab')) return;
    const st = ov.__eqx || (ov.__eqx = {});
    const n = unheard();
    nav.classList.add('eqx-tabs');
    nav.insertAdjacentHTML('beforeend', APPS.map(([k, t]) => `<button type="button" class="eqx-tab${st.app === k ? ' on' : ''}" data-eqx-app="${k}"${st.app === k ? ' aria-current="page"' : ''}>${iconHtml(k)}<span>${t}</span>${k === 'voice' && n ? `<em aria-label="${n} new">${n}</em>` : ''}</button>`).join(''));
  }
  function parts(ov) {
    return { body: ov.querySelector('.g-ph-body'), title: ov.querySelector('.g-ph-top b'), back: ov.querySelector('.g-ph-back') };
  }
  function openApp(ov, app, focusSel) {
    const st = ov.__eqx || (ov.__eqx = {}), { body, title, back } = parts(ov);
    const nav = body && body.querySelector(':scope > .g-ph-tabs'); if (!nav) return;
    if (!st.app) {
      const on = nav.querySelector('[data-tab].on');
      st.eng = on ? on.dataset.tab : null; st.engTitle = title.textContent; st.engBack = back.hidden;
      if (on) { on.classList.remove('on'); on.removeAttribute('aria-current'); st.engOn = on; }
    }
    st.app = app; st.open = null;
    nav.querySelectorAll('.eqx-tab').forEach(b => { const me = b.dataset.eqxApp === app; b.classList.toggle('on', me); if (me) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
    ov.classList.add('eqx-app-on');
    let box = body.querySelector(':scope > .eqx-pa');
    if (!box) { box = document.createElement('div'); box.className = 'eqx-pa'; nav.after(box); }
    title.textContent = NAME[app]; back.hidden = true;
    render(ov);
    body.scrollTop = 0;
    if (focusSel) setTimeout(() => body.querySelector(focusSel)?.focus({ preventScroll: true }), 30);
  }
  // Back to the engine tab that was open (its content is still in the body, under the app).
  function closeApp(ov, restore) {
    const st = ov.__eqx; if (!st || !st.app) return;
    clearInterval(st.typing);
    const { body, title, back } = parts(ov);
    body?.querySelector(':scope > .eqx-pa')?.remove();
    body?.querySelectorAll('.eqx-tab.on').forEach(b => { b.classList.remove('on'); b.removeAttribute('aria-current'); });
    ov.classList.remove('eqx-app-on');
    if (restore) {
      if (st.engOn && st.engOn.isConnected) { st.engOn.classList.add('on'); st.engOn.setAttribute('aria-current', 'page'); }
      if (st.engTitle != null) title.textContent = st.engTitle;
      back.hidden = st.engBack !== false;
    }
    st.app = null; st.open = null; st.engOn = null;
  }
  function render(ov) {
    const st = ov.__eqx, box = ov.querySelector('.g-ph-body > .eqx-pa'); if (!st || !box) return;
    clearInterval(st.typing);
    const { back, title } = parts(ov);
    sync();
    const dh = dark(), clock = dh ? '<p class="eqx-pa-clock" aria-label="The clock isn’t counting">—:—</p>' : '';
    if (st.app === 'photos') {
      const list = state().photos;
      if (st.open != null && list[st.open]) { back.hidden = false; title.textContent = 'Photo'; box.innerHTML = photoHtml(list[st.open], dh); return; }
      back.hidden = true; title.textContent = 'Photos';
      if (!list.length) { box.innerHTML = clock + '<p class="g-ph-empty eqx-pa-empty">No pictures yet. Time with someone leaves one here.</p>'; return; }
      const months = [];
      list.forEach((ph, i) => { const m = info(ph.d)?.date.toLocaleString('en', { month: 'long' }) || ''; let g = months[months.length - 1]; if (!g || g.m !== m) months.push(g = { m, items: [] }); g.items.push([ph, i]); });
      box.innerHTML = clock + `<p class="g-ph-lede">${dh ? 'Too dark to see any of them.' : `${list.length} picture${list.length === 1 ? '' : 's'} this year.`}</p>` +
        months.reverse().map(g => `<section class="eqx-pa-month"><h3>${esc(g.m)} <small>${g.items.length}</small></h3><div class="eqx-grid">${g.items.reverse().map(([ph, i]) => thumbHtml(ph, i, dh)).join('')}</div></section>`).join('');
      box.querySelectorAll('[data-ph]').forEach(b => b.addEventListener('click', () => { G().sfx('femc-click'); st.open = +b.dataset.ph; render(ov); ov.querySelector('.g-ph-body').scrollTop = 0; focusBack(ov); }));
      return;
    }
    if (st.app === 'voice') {
      const list = vmList(), p = state();
      const m = st.open != null && list.find(v => v.id === st.open);
      if (m) { back.hidden = false; title.textContent = m.ghost ? '— — —' : m.name; box.innerHTML = vmHtml(m, p); wireVm(ov, m); return; }
      back.hidden = true; title.textContent = 'Voicemail';
      box.innerHTML = clock + `<p class="g-ph-lede">Saved messages. ${p.vm.star.length} of ${STAR_MAX} kept.</p>` + (list.length ? list.map(v => {
        const isNew = !p.vm.heard.includes(v.id), kept = p.vm.star.includes(v.id);
        return `<button type="button" class="g-ph-row eqx-vm-row${v.ghost ? ' ghost' : ''}${isNew ? ' unread' : ''}" data-vm="${esc(v.id)}"><i>${v.ghost ? '?' : avatar(v.from)}</i><span><b>${esc(v.ghost ? '— — —' : v.name)}</b><small>${esc(v.ghost ? '—:— · 0:00' : `${dateLabel(v.day)} · ${v.at}`)} · ${vmLen(v)}</small></span>${kept ? '<em class="eqx-star" aria-label="kept">★</em>' : isNew ? '<em>New</em>' : ''}</button>`;
      }).join('') : '<p class="g-ph-empty eqx-pa-empty">No messages. Everyone picked up, or nobody called.</p>');
      box.querySelectorAll('[data-vm]').forEach(b => b.addEventListener('click', () => { G().sfx('femc-click'); st.open = b.dataset.vm; render(ov); ov.querySelector('.g-ph-body').scrollTop = 0; focusBack(ov); }));
      return;
    }
    // calls
    back.hidden = true; title.textContent = 'Calls';
    const list = callList();
    box.innerHTML = clock + `<p class="g-ph-lede">Who called, and when.</p>` + (list.length ? list.slice(0, 60).map(c => {
      const ghost = c.kind === 'ghost', what = ghost ? (c.ans ? 'Answered · —:—' : 'Missed') : c.kind === 'out' ? `Called · ${c.min} min` : 'Missed · left a message';
      const when = ghost ? `${dh ? '—:—' : dateLabel(c.d)} · 0:00` : `${dateLabel(c.d)} · ${c.at || ''}`;
      return `<div class="g-ph-row eqx-call-row${ghost ? ' ghost' : ''}${c.kind === 'missed' || (ghost && !c.ans) ? ' missed' : ''}"><i>${ghost ? '?' : avatar(c.id)}</i><span><b>${esc(ghost ? 'No caller ID' : c.name)}</b><small>${esc(what)}</small></span><em class="eqx-call-when">${c.kind === 'out' ? '↗' : '↙'} ${esc(when)}</em></div>`;
    }).join('') : '<p class="g-ph-empty eqx-pa-empty">No calls yet.</p>');
  }
  const focusBack = ov => setTimeout(() => ov.querySelector('.g-ph-back')?.focus({ preventScroll: true }), 30);
  function who(ph) {
    const l = (G().LINKS || {})[ph.id]; if (!l) return { ids: [], names: '' };
    const ids = (l.members && l.members.length ? l.members : [l.id]);
    const names = l.members && l.cast ? l.members.map(m => l.cast[m] || m) : [l.short];
    return { ids, names: names.length > 2 ? `${names.slice(0, -1).join(', ')} and ${names.at(-1)}` : names.join(' and ') };
  }
  const slugOf = bg => (/([^/]+)\.webp/.exec(bg || '') || [])[1] || '';
  // the Dark Hour twin's slug for a photo's bg: its own, its Solstice name under an eqx- twin, or the same view's weather variant
  function dhSlug(bg) {
    const s = slugOf(bg).replace(/^eqx-/, '');
    return DH_ART.includes(s) ? s : DH_ART.includes(s.replace(/-(snow|rain|winter)$/, '')) ? s.replace(/-(snow|rain|winter)$/, '') : '';
  }
  const dhUrl = bg => { const s = dhSlug(bg); return s ? `${base()}${ART}photos/eq-photo-dark-${s}.webp` : ''; };
  function thumbHtml(ph, i, dh) {
    const w = who(ph), i0 = info(ph.d), f = w.ids[0] && face(w.ids[0], 'happy');
    const dhArt = dh ? dhUrl(ph.bg) : '';
    return `<button type="button" class="eqx-th${dh ? ' dh' : ''}" data-ph="${i}" aria-label="${esc(dh ? 'A photo, too dark to see' : `${i0?.md || ''}, with ${w.names}`)}">${ph.bg || dhArt ? `<img class="bg${dhArt ? ' dhart' : ''}" src="${esc(dhArt || urlOf(ph.bg))}" alt="" loading="lazy">` : ''}${!dh && f ? `<img class="who" src="${esc(f)}" alt="">` : ''}<span>${esc(dh ? '—:—' : i0?.md || '')}</span></button>`;
  }
  function photoHtml(ph, dh) {
    const w = who(ph), i0 = info(ph.d);
    const art = dh ? dhUrl(ph.bg) : '';
    const faces = !dh ? w.ids.map(id => face(id, 'happy')).filter(Boolean) : [];
    const cap = dh ? '— — —' : `${i0 ? `${i0.day} ${i0.md}` : ''}${ph.p ? ` · ${ph.p.split(' · ')[0]}` : ''}`;
    return `<figure class="eqx-photo${dh ? ' dh' : ''}"><div class="eqx-ph-frame">${ph.bg || art ? `<img class="bg${art ? ' dhart' : ''}" src="${esc(art || urlOf(ph.bg))}" alt="">` : ''}${art ? '<i class="eqx-static" aria-hidden="true"></i>' : ''}
      ${faces.length ? `<div class="eqx-ph-faces n${Math.min(faces.length, 4)}">${faces.map(src => `<img src="${esc(src)}" alt="">`).join('')}</div>` : ''}
      <figcaption>${esc(cap)}</figcaption></div></figure>
      <p class="eqx-pa-meta">${dh ? 'Too dark to see. The date on it has gone too.' : `With ${esc(w.names)}${ph.p ? `<br><small>${esc(ph.p)}</small>` : ''}`}</p>`;
  }
  function vmHtml(m, p) {
    let bars = '';
    for (let i = 0; i < 36; i++) bars += `<i style="height:${Math.round(18 + 82 * Math.abs(Math.sin(i * 1.7 + m.id.length * 2.3 + (m.d || '').length)) * (m.ghost ? .3 : 1))}%"></i>`;
    const kept = p.vm.star.includes(m.id);
    return `<article class="eqx-vm${m.ghost ? ' ghost' : ''}"><header><i class="eqx-vm-av">${m.ghost ? '?' : avatar(m.from)}</i><div><b>${esc(m.ghost ? '— — —' : m.name)}</b><small>${esc(m.ghost ? '—:— · no number' : `${dateLabel(m.day)} · ${m.at}`)} · ${vmLen(m)}</small></div></header>
      <div class="eqx-wave" aria-hidden="true">${bars}</div><p class="eqx-vm-tx" aria-live="polite"></p>
      ${m.ghost ? '<p class="eqx-vm-note">This one can’t be kept or deleted.</p>' : `<button type="button" class="g-ph-msgbtn eqx-keep${kept ? ' on' : ''}" data-keep>${kept ? '★ Kept' : '☆ Keep it'}</button><p class="eqx-vm-note" aria-live="polite"></p>`}</article>`;
  }
  function wireVm(ov, m) {
    const st = ov.__eqx, p = state(), tx = ov.querySelector('.eqx-vm-tx'), bars = [...ov.querySelectorAll('.eqx-wave i')];
    if (!p.vm.heard.includes(m.id)) { p.vm.heard.push(m.id); save(); paintBadges(ov); }
    let instant = still(); try { instant = instant || G().settings().text === 'instant'; } catch (e) {}
    const full = m.t || '';
    if (instant) { tx.textContent = full; bars.forEach(b => b.classList.add('on')); }
    else {
      let k = 0;
      st.typing = setInterval(() => {
        if (!tx.isConnected) return clearInterval(st.typing);
        k += 2; tx.innerHTML = `${esc(full.slice(0, k))}<span class="eqx-cur"></span>`;
        const on = Math.floor(k / Math.max(1, full.length) * bars.length); bars.forEach((b, j) => b.classList.toggle('on', j < on));
        if (k >= full.length) { clearInterval(st.typing); tx.textContent = full; }
      }, 28);
      tx.addEventListener('click', () => { clearInterval(st.typing); tx.textContent = full; bars.forEach(b => b.classList.add('on')); }, { once: true });
    }
    ov.querySelector('[data-keep]')?.addEventListener('click', e => {
      const b = e.currentTarget, note = ov.querySelector('.eqx-vm-note'), i = p.vm.star.indexOf(m.id);
      if (i >= 0) p.vm.star.splice(i, 1);
      else if (p.vm.star.length >= STAR_MAX) { G().sfx('femc-back'); note.textContent = `The box keeps ${STAR_MAX}. Let one go first.`; return; }
      else p.vm.star.push(m.id);
      G().sfx('femc-click'); save();
      const kept = p.vm.star.includes(m.id);
      b.classList.toggle('on', kept); b.textContent = kept ? '★ Kept' : '☆ Keep it'; note.textContent = kept ? `Kept. ${p.vm.star.length} of ${STAR_MAX}.` : '';
    });
  }
  function paintBadges(ov) {
    const n = unheard();
    ov.querySelectorAll('.eqx-tab[data-eqx-app="voice"]').forEach(b => { b.querySelector('em')?.remove(); if (n) b.insertAdjacentHTML('beforeend', `<em aria-label="${n} new">${n}</em>`); });
    hudDot();
  }

  /* ── The phone overlay ── */
  function hookPhone(ov) {
    if (ov.__eqxHooked || ov.classList.contains('eqx-ring-ov')) return;
    ov.__eqxHooked = true;
    sync();
    if (dark()) {
      ov.classList.add('eqx-ph-dh');
      ov.querySelector('.g-panel')?.insertAdjacentHTML('beforeend', '<i class="eqx-ph-red" aria-hidden="true"></i>');
    }
    const body = ov.querySelector('.g-ph-body'); if (!body) return;
    const look = () => {
      const nav = body.querySelector(':scope > .g-ph-tabs');
      if (nav) addTabs(ov, nav);
      const st = ov.__eqx;
      if (st && st.app && !body.querySelector(':scope > .eqx-pa')) { st.app = null; st.open = null; ov.classList.remove('eqx-app-on'); clearInterval(st.typing); }
    };
    look();
    new MutationObserver(look).observe(body, { childList: true });
    // Ahead of the engine: our tabs, the engine's own open tab while an app covers it, the ‹ out of a photo / voicemail.
    ov.addEventListener('click', e => {
      const st = ov.__eqx || (ov.__eqx = {});
      const mine = e.target.closest('[data-eqx-app]');
      if (mine) { e.stopPropagation(); if (st.app === mine.dataset.eqxApp && st.open == null) return; G().sfx('femc-click'); openApp(ov, mine.dataset.eqxApp, `[data-eqx-app="${mine.dataset.eqxApp}"]`); return; }
      if (!st.app) return;
      const tab = e.target.closest('.g-ph-tabs [data-tab]');
      if (tab) {
        if (tab.dataset.tab === st.eng) { e.stopPropagation(); G().sfx('femc-click'); closeApp(ov, true); setTimeout(() => tab.focus({ preventScroll: true }), 30); }
        else closeApp(ov, false); // the engine re-renders that tab
        return;
      }
      if (e.target.closest('.g-ph-back') && st.open != null) {
        e.stopPropagation(); e.preventDefault();
        const was = st.open; st.open = null; render(ov);
        setTimeout(() => { const b = ov.querySelector(st.app === 'photos' ? `[data-ph="${was}"]` : `[data-vm="${CSS.escape(String(was))}"]`); (b || ov.querySelector(`[data-eqx-app="${st.app}"]`))?.focus({ preventScroll: true }); }, 30);
      }
    }, true);
  }

  /* ── The field HUD: sync, the new-voicemail dot, the 0:00 call ── */
  function hudDot() {
    const b = document.querySelector('.g-hud [data-ui="phone"]'); if (!b) return;
    const n = unheard(), dot = b.querySelector('.eqx-vm-dot');
    if (n && !dot) b.insertAdjacentHTML('beforeend', '<i class="eqx-vm-dot" aria-label="New voicemail"></i>');
    else if (!n && dot) dot.remove();
  }
  let ringTimer = null;
  function onHud() {
    sync(); hudDot();
    const s = S(); if (!s) return;
    clearTimeout(ringTimer);
    if (s.slot === 'late' && ringDue(s.day)) ringTimer = setTimeout(() => { const t = S(); if (t && t.slot === 'late' && ringDue(t.day) && calm()) ring(); }, still() ? 900 : 2400);
  }
  const calm = () => !!document.querySelector('.g-seg') && !document.querySelector('.g-overlay:not(.out), .gs:not(.out), .g-datecard, .g-dh, .eqx-time');
  function ringDue(d) {
    const s = S(), p = state(); if (!s || !p || s.phase !== 'play' || s.epi) return false;
    const from = dayOf(RING_FROM), by = dayOf(RING_BY);
    if (from == null || d < from) return false;
    if (p.ring.last === d) return false;
    if (p.ring.last != null && d - p.ring.last < RING_GAP) return false;
    if (info(d)?.moon?.full) return false;
    if (p.ring.last == null && d >= by) return true;
    return roll(s.runId || 'run', d, 'eqx-ring') < RING_CHANCE;
  }

  /* ── The 0:00 call ── */
  function ringTone(on) {
    try {
      const st = G().settings();
      if (!st.sfx || localStorage.getItem('kg-femc-sound') === 'off') return;
      if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
      const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
      const c = ringTone.ctx || (ringTone.ctx = new C()); if (c.state === 'suspended') c.resume().catch(() => {});
      const out = c.createGain(); out.gain.value = Math.max(0, Math.min(1, (st.sfxVol ?? 100) / 100)) * 0.05; out.connect(c.destination);
      const t = c.currentTime + 0.01;
      // an old phone's double trill, a little flat
      for (let k = 0; k < 2; k++) for (let i = 0; i < 8; i++) {
        const o = c.createOscillator(), g = c.createGain(), at = t + k * 0.55 + i * 0.05;
        o.type = 'square'; o.frequency.value = i % 2 ? 1180 : 940;
        g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(1, at + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, at + 0.045);
        o.connect(g).connect(out); o.start(at); o.stop(at + 0.05);
      }
      void on;
    } catch (e) {}
  }
  function ring() {
    const ui = UI(), s = S(), p = state(); if (!ui || !ui.overlay || !s || !p) return false;
    // The call goes into Calls the moment it rings (Nov 28, Kat: an answered 0:00 call wasn't listed): the record used to be
    // written only by the overlay's close, which never runs when something else clears the overlays (a fight's loading
    // screen, a reload mid-call). Answering marks it answered at once; letting it ring leaves the nameless voicemail on close.
    const d0 = s.day;
    p.ring.last = d0; p.ring.n = (p.ring.n || 0) + 1;
    if (!p.calls.some(c => c.kind === 'ghost' && c.d === d0)) p.calls.push({ d: d0, slot: 'late', at: '0:00', kind: 'ghost', ans: false });
    if (p.calls.length > 80) p.calls.splice(0, p.calls.length - 80);
    save();
    const rec = () => (state()?.calls || []).find(c => c.kind === 'ghost' && c.d === d0);
    let answered = false, over = false, tone = null, auto = null;
    const o = ui.overlay(`<i class="eqx-call-shot" aria-hidden="true"></i><i class="eqx-static" aria-hidden="true"></i><div class="eqx-call" role="group" aria-label="Incoming call"><p class="eqx-call-top">Incoming · 0:00</p>
      <div class="eqx-call-av" aria-hidden="true"><i>?</i></div><b class="eqx-call-who">— — —</b><small class="eqx-call-sub">No caller ID</small>
      <p class="eqx-call-tr" hidden></p>
      <div class="eqx-call-btns"><button type="button" class="eqx-ans" data-ans>Answer</button><button type="button" data-close>Let it ring</button></div></div>`, 'g-phone-ov eqx-ring-ov', () => {
      clearInterval(tone); clearTimeout(auto); over = true;
      const q = state(); if (!q) return;
      const d = d0, r = rec();
      if (r) r.ans = !!answered;
      else q.calls.push({ d, slot: 'late', at: '0:00', kind: 'ghost', ans: !!answered });
      if (!answered) {
        const n = (VM.ghost || []).length;
        if (n && !q.ghosts.some(g => g.id === `gh-${d}`)) { q.ghosts.push({ id: `gh-${d}`, d, v: (q.ring.g || 0) % n }); q.ring.g = (q.ring.g || 0) + 1; }
      }
      if (q.calls.length > 80) q.calls.splice(0, q.calls.length - 80);
      save(); hudDot();
    });
    const el = o.el;
    el.classList.add('ringing');
    if (!still()) el.classList.add('buzz');
    ringTone(); tone = setInterval(ringTone, 2400);
    auto = setTimeout(() => { if (!answered && !over) o.close(); }, 15000);
    el.querySelector('[data-ans]').addEventListener('click', () => {
      if (answered) return;
      answered = true; clearInterval(tone); clearTimeout(auto);
      el.classList.remove('ringing', 'buzz'); el.dataset.locked = '1';
      el.querySelector('.eqx-call-btns').hidden = true;
      el.querySelector('.eqx-call-top').textContent = 'Connected · —:—';
      const list = VM.answer || [], q = state(), text = list.length ? list[(q.ring.a || 0) % list.length] : '';
      q.ring.a = (q.ring.a || 0) + 1;
      const r = rec(); if (r) r.ans = true;
      save();
      const tr = el.querySelector('.eqx-call-tr'); tr.hidden = false;
      const end = () => {
        if (over) return;
        el.querySelector('.eqx-call-top').textContent = 'Call ended';
        el.querySelector('.eqx-call-sub').textContent = '—:—';
        setTimeout(() => { delete el.dataset.locked; if (!over) o.close(); }, 1600);
      };
      let instant = still(); try { instant = instant || G().settings().text === 'instant'; } catch (e) {}
      if (instant) { tr.textContent = text; setTimeout(end, 3200); return; }
      let k = 0;
      const typing = setInterval(() => {
        if (over || !tr.isConnected) return clearInterval(typing);
        k += 1; tr.textContent = text.slice(0, k);
        if (k >= text.length) { clearInterval(typing); setTimeout(end, 2400); }
      }, 45);
    });
    return true;
  }

  /* ── Watchers ── */
  function start() {
    const app = document.getElementById('g-app'); if (!app) return;
    const hudMo = new MutationObserver(onHud);
    const watch = () => { const hud = app.querySelector('.g-hud'); if (!hud) return false; hudMo.observe(hud, { childList: true }); onHud(); return true; };
    if (!watch()) { const w = new MutationObserver(() => { if (watch()) w.disconnect(); }); w.observe(app, { childList: true }); }
    const each = n => {
      if (n.nodeType !== 1) return;
      if (n.classList.contains('gs')) onScene(n);
      else if (n.classList.contains('g-phone-ov')) hookPhone(n);
    };
    document.querySelectorAll('body > .gs, body > .g-phone-ov').forEach(each);
    new MutationObserver(recs => recs.forEach(r => r.addedNodes.forEach(each))).observe(document.body, { childList: true });
  }
  window.FemcEqxPhone = { state, sync, vmList, callList, unheard };
  window.__eqxRing = () => ring();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
