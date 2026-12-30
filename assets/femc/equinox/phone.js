/* Persona 3: Equinox · the flip phone's own apps: Photos, Voicemail, Calls, and the 0:00 call (Nov 28 2026; demo 18
   "After midnight", mockups/equinox-ideas/bond-phone.html, Kat's picks). Loaded only by femc-equinox-game.html, after
   equinox/ui.js. Like ui.js / wrong.js it never forks the engine: ui.js openPhone draws the phone and its four tabs
   (Messages, Who's free, Jobs, Contacts); since Dec 1 2026 (demo 155 "Fewer apps") those tabs are hidden and this file's
   dock along the bottom presses them: Messages, People (Contacts + Free today + the album), Calls (calls + voicemail), Jobs
   ("The dock" below). Its apps are drawn into the phone's body under the hidden strip. Contacts' line under each name comes
   from data/contact-titles.js (by rank, romance lines while romanced). Solstice never loads it, so its phone is unchanged.
   Look: equinox/phone.css (also the bigger, wider screen).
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
   Art (Dec 1 2026, section 66): contact photos ("Contact photos" below), the sticker packs (listed just below), the wider
     flip phone (phone.css). Sent photos are ordinary text photos (img: 'tp-equinox-<name>' in data/texts.js, rank-texts.js).
   Save: S.eqxPhone = { v: 1, photos: [{ k, d, slot, id, bg, p }], vm: { got: { id: day }, heard: [id], star: [id] },
     calls: [{ d, slot, at, kind: 'out' | 'ghost', id, name, min, ans }], ring: { last, n, a, g }, ghosts: [{ id, d, v }] }.
     Missing or broken parts are rebuilt (old saves). The engine saves the whole state; this calls G.saveQuiet() after it
     changes something. Test hooks: window.__eqxRing() rings now; FemcEqxPhone.state(), .sync().
   Home app (Dec 29 2026, Kat: the three home chats sat in Messages with her real texts, so it looked like she was texting
     her parents' old numbers): the threads listed in FEMC_GAME_TEXTS.home (data/texts.js: home-r / home-s / home-h) leave
     Messages and get the dock's fifth button, Home (last, after Jobs; five fit at 390 wide, only the open one shows its word).
     Messages: the engine still draws their rows (they stay in the DOM, hidden by .eqx-home-row, so the engine's own row click
     opens them), and the bar's "N unread" / Read all and the dock's Messages count leave their unread out (Read all puts the
     home threads' unread back). Home is an app of this file over the engine's Messages list: a NO SERVICE line, a dim worn
     screen, the cracked glass (art/phone/eq-phone-home-crack.webp in .g-panel, a drawn crack if it doesn't load) and one card
     per home, each over a picture borrowed from that world's epilogue (HOME_INFO: New York = Runners' penthouse living room,
     Incheon = strangers' Lee kitchen, Seoul = HOAX's Kim kitchen, all at night; darkened toward oxblood in phone.css), that
     world's mom as the contact picture (game/art/avatars) and three of its polaroids. A card presses the hidden row, so the
     engine's own thread view runs it (replies, receipts, gates, unread, saving); its ‹ (a real click) comes back to Home, not
     Messages, also when a banner opened the thread straight away. Dock: a red dot on Home while a home thread has unread or a
     reply waiting. Icon: art/phone/eq-app-home[-dark].webp over the cut-paper house until it loads. Nothing new is saved;
     no sound of its own; the static over the screen stands still under reduced motion. Solstice never loads this file. */
(function () {
  'use strict';
  if (window.FemcEqxPhone) return;
  const CFG = window.FEMC_GAME_CONFIG || {};
  if (CFG.id !== 'equinox') return;
  // Equinox's sticker packs and emoji (Dec 1 2026, EQUINOX-ART-TODO 66S1-S6; tools/equinox-phone66.py → game/art/stickers/
  // eq<who>-<n>.webp, the folder ui.js stickerSrc reads). Listed here, so only Equinox draws them: a text's
  // `sticker: 'eqhaechan-4'` (or a reply option's) shows the picture, `t` its fallback. No Equinox text uses one yet.
  Object.assign((window.FEMC_STICKERS = window.FEMC_STICKERS || {}), { eqsolar: 9, eqhaechan: 9, eqjungwon: 9, eqminji: 9, eqjihoon: 9, eqemoji: 12,
    // 72D (art batch 237, Dec 11): the rest of the cast
    eqhanni: 9, eqyunjin: 9, eqhyein: 9, eqakihiko: 9, eqshinjiro: 9, eqyukari: 9, eqjunpei: 9, eqmitsuru: 9, eqaigis: 9, eqkoromaru: 9 });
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
    const out = Object.entries(p.vm.got).filter(([id]) => VBYID[id]).map(([id, d]) => { const v = VBYID[id]; return { kind: 'missed', d, slot: v.slot, at: v.at, id: v.from, name: v.name, vm: id }; });
    p.calls.forEach(c => out.push(c));
    return out.sort((a, b) => b.d - a.d || slotIx(b.slot || 'late') - slotIx(a.slot || 'late') || String(b.at).localeCompare(String(a.at)));
  }
  const vmLen = v => { const n = Math.max(4, Math.min(59, Math.round(String(v.t || '').length / 12))); return `0:${String(n).padStart(2, '0')}`; };
  /* ── Contact photos (Dec 1 2026, EQUINOX-ART-TODO 66C1-C13; tools/equinox-phone66.py) ──
     Kat's candid photo of each main contact: art/phone/contacts/<id>.webp (512 square, the contact card) and <id>-face.webp
     (256, cropped round the face: every little circle). Used for the ids in PHOTOS only; a file that fails to load puts back
     what was there (the portrait crop or the initial). Where: this file's own rows (Free today, Calls, Voicemail), and after
     every engine draw (dress → cpDress) the engine's Messages, People and This week rows and the contact card's picture;
     new-message banners (cpBanner, the portrait's folder names the person). Never in an epilogue world's phone. */
  const PHOTOS = ['haechan', 'jungwon', 'minji', 'jihoon', 'yunjin', 'hanni', 'hyein', 'akihiko', 'shinjiro', 'yukari', 'junpei', 'aigis', 'mitsuru',
    // 72E (art batch 237, Dec 11): the friends who text the most
    'jaehyun', 'chenle', 'chaewon', 'fuuka', 'mark', 'cherry', 'kazuha', 'sakura', 'eunchae', 'danielle', 'jaemin', 'sunoo', 'rio', 'saori', 'mrsoka'];
  const PHOTO_V = 1;
  const cpUrl = (id, big) => (PHOTOS.includes(id) ? `${base()}${ART}contacts/${id}${big ? '' : '-face'}.webp?v=${PHOTO_V}` : '');
  // swap what's inside a little circle (<i>) for the face photo; on a load error the old contents come back
  function cpInto(i, id) {
    const u = cpUrl(id); if (!i || !u || i.dataset.cp === id) return;
    const old = i.innerHTML, im = new Image();
    im.alt = ''; im.className = 'eqx-cp';
    im.addEventListener('error', () => { if (im.isConnected) { i.innerHTML = old; } }, { once: true });
    im.src = u; i.dataset.cp = id; i.replaceChildren(im);
  }
  function cpDress(ov) {
    const { body } = parts(ov); if (!body || ov.dataset.world) return;
    body.querySelectorAll('.g-ph-row[data-th], .g-ph-row[data-ct], .g-ph-row[data-fr]').forEach(r => cpInto(r.querySelector(':scope > i'), r.dataset.th || r.dataset.ct || r.dataset.fr));
    const card = body.querySelector(':scope > .g-ph-card:not(.g-epi-card-ct)'), id = card && card.querySelector('[data-msg]')?.dataset.msg;
    const pic = card && card.querySelector('header > img'), u = id && cpUrl(id, true);
    if (pic && u && !pic.classList.contains('eqx-cp')) {
      const old = pic.getAttribute('src');
      pic.addEventListener('error', () => { pic.classList.remove('eqx-cp'); if (old) pic.src = old; }, { once: true });
      pic.classList.add('eqx-cp'); pic.src = u;
    }
  }
  // a new-message banner: its picture is the sender's portrait crop (ui.js avatarHtml); the folder says who
  function cpBanner(el) {
    const i = el.querySelector?.('.g-bn-pic'), im = i && i.querySelector(':scope > img:not(.g-grp-pic)'); if (!im) return;
    const m = /portraits\/([a-z]+)(?:-equinox)?\//.exec(im.getAttribute('src') || ''); if (m) cpInto(i, m[1]);
  }
  const avatar = id => {
    const c = id && cpUrl(id), f = id && face(id);
    if (c) return `<img class="eqx-cp" src="${esc(c)}" alt="" data-fb="${esc(f || '')}" onerror="this.onerror=null;this.classList.remove('eqx-cp');if(this.dataset.fb)this.src=this.dataset.fb;else this.remove()">`;
    return f ? `<img src="${esc(f)}" alt="">` : '?';
  };

  /* ── The apps ── */
  const ICON = {
    photos: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14"/><circle cx="9" cy="10" r="2"/><path d="M3 17l6-5 4 3 3-2 5 4"/></svg>',
    voice: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="6.5" cy="13" r="3.5"/><circle cx="17.5" cy="13" r="3.5"/><path d="M6.5 16.5h11"/></svg>',
    calls: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z"/></svg>'
  };
  const NAME = { photos: 'Photos', voice: 'Voicemail', calls: 'Calls', home: 'Home' };
  const TAPE = `<svg class="eqx-tape-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">${'<circle cx="6.5" cy="13" r="3.5"/><circle cx="17.5" cy="13" r="3.5"/><path d="M6.5 16.5h11"/>'}</svg>`;

  /* ── Home (Dec 29 2026; the header's "Home app") ── */
  const HOME = (Array.isArray((window.FEMC_GAME_TEXTS || {}).home) ? window.FEMC_GAME_TEXTS.home : []).slice();
  // per home: the world (avatars / polaroids folder), its mom's contact picture, the borrowed epilogue picture, three polaroids
  const HOME_INFO = {
    'home-r': { w: 'runners', city: 'New York', mom: 'mom', wall: 'assets/femc/bg/epi-r-nyc-living.webp',
      pol: ['runners-four-seconds', 'runners-napkin-math', 'runners-snow-day-at-the-valley'] },
    'home-s': { w: 'strangers', city: 'Incheon', mom: 'eomma', wall: 'assets/femc/bg/epi-s-lee-kitchen.webp',
      pol: ['strangers-good-morning', 'strangers-hot-floor', 'strangers-pleats'] },
    'home-h': { w: 'hoax', city: 'Seoul', mom: 'mom', wall: 'assets/femc/bg/epi-h-kim-kitchen.webp',
      pol: ['hoax-four-croissants', 'hoax-sleepover', 'hoax-swings'] }
  };
  const HOME_ICON_V = 1, CRACK_V = 1;
  const threadName = id => { try { return G().D.texts.threads[id] || id; } catch (e) { return id; } };
  const homeUnread = () => { const s = S(); return s ? HOME.reduce((a, id) => a + (s.phone.unread[id] || 0), 0) : 0; };
  const homePending = id => { const s = S(); try { return !!(s && s.phone.pending[id] && G().textById(s.phone.pending[id])); } catch (e) { return false; } };
  const homeDue = () => HOME.some(homePending);
  // a home thread open in the engine's own thread view (also when a banner opened it straight away)
  function homeOpen(ov) {
    if (!HOME.length || ov.dataset.world) return false;
    const { title, back } = parts(ov);
    return !!title && !engNav(ov) && !title.dataset.card && !back.hidden && HOME.some(id => threadName(id) === title.textContent);
  }
  // the dock's picture: Kat's painted tile over the cut-paper house (or a drawn one) until it loads
  function homeIcon() {
    let h = ''; try { h = window.FemcEqxIcons ? window.FemcEqxIcons.html('house', 'eqx-dock-ic') : ''; } catch (e) {}
    if (!h) h = `<i class="eqx-dock-ic eqx-dock-svg" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${DOCK_SVG.home}</svg></i>`;
    const src = `${base()}${ART}eq-app-home${dark() ? '-dark' : ''}.webp?v=${HOME_ICON_V}`;
    return `<span class="eqx-dock-pic" aria-hidden="true">${h}<img alt="" src="${esc(src)}" onload="this.classList.add('ok')" onerror="this.remove()"></span>`;
  }
  // Messages: the home rows stay (hidden) for the engine's own click; the bar's count and Read all leave them out
  function hideHome(ov) {
    if (!HOME.length || ov.dataset.world) return;
    const { body } = parts(ov), bar = ov.querySelector('.g-ph-bar');
    const rows = [...body.querySelectorAll(':scope > .g-ph-row[data-th]')]; if (!rows.length) return;
    let hid = 0;
    rows.forEach(r => { if (HOME.includes(r.dataset.th)) { r.classList.add('eqx-home-row'); hid++; } });
    if (!hid || !bar || bar.querySelector('[data-skip]')) return;
    let tot = 0; try { tot = G().unread() || 0; } catch (e) {}
    const n = Math.max(0, tot - homeUnread()), sp = bar.querySelector(':scope > span'), ra = bar.querySelector('[data-readall]');
    if (sp) sp.textContent = n ? `${n} unread` : rows.length > hid ? 'All caught up' : '';
    if (ra) ra.disabled = !n;
    if (rows.length === hid) {
      bar.hidden = true;
      if (!body.querySelector(':scope > .eqx-home-none')) rows[rows.length - 1].insertAdjacentHTML('afterend', '<p class="g-note eqx-home-none">No messages.</p>');
    }
  }
  const avUrl = (w, id) => { const A = window.FEMC_AVATARS || {}; return (A[w] || []).includes(id) ? `${base()}assets/femc/game/art/avatars/${w}/${id}.webp?v=${window.FEMC_AVATARS_V || 1}` : ''; };
  const polUrl = id => ((window.FEMC_POLAROIDS || []).includes(id) ? `${base()}assets/femc/game/art/polaroids/${id}.webp?v=${window.FEMC_POLAROIDS_V || 1}` : '');
  const SIG = '<svg class="eqx-home-bars" viewBox="0 0 20 14" aria-hidden="true"><path d="M1 13h2.5v-3H1zM6 13h2.5V7.5H6zM11 13h2.5V5H11zM16 13h2.5V1.5H16z" fill="currentColor" opacity=".28"/><path d="M1.5 2l6 6M7.5 2l-6 6" stroke="currentColor" stroke-width="1.6"/></svg>';
  function homeHtml(ov, dh) {
    const s = S(), { body } = parts(ov);
    const cards = HOME.map(id => {
      const I = HOME_INFO[id] || {}, th = (s.phone.threads[id] || []), row = body.querySelector(`:scope > .g-ph-row[data-th="${CSS.escape(id)}"]`);
      const u = s.phone.unread[id] || 0, due = homePending(id), name = threadName(id);
      const last = row ? (row.querySelector(':scope > span > small')?.textContent || '') : '';
      const av = avUrl(I.w, I.mom), wall = I.wall ? urlOf(I.wall) : '';
      const pols = (I.pol || []).map(polUrl).filter(Boolean);
      const tag = u ? `<em>${u}</em>` : due ? '<em class="due">Reply</em>' : '';
      return `<button type="button" class="eqx-home-card${u || due ? ' unread' : ''}${th.length ? '' : ' empty'}" data-home="${esc(id)}" data-w="${esc(I.w || '')}"${th.length ? '' : ' aria-disabled="true"'} aria-label="${esc(`${name}${u ? `, ${u} new` : due ? ', reply waiting' : ''}`)}">` +
        (wall ? `<img class="wall" src="${esc(wall)}" alt="" loading="lazy">` : '') + '<span class="shade" aria-hidden="true"></span>' +
        `<span class="row"><i class="av">${av ? `<img src="${esc(av)}" alt="" onerror="this.remove()">` : ''}<b>${esc((name.split(' · ')[0] || '?')[0])}</b></i>` +
        `<span class="tx"><b>${esc(name)}</b><small>${esc(th.length ? last : 'Nothing sent yet.')}</small></span>${tag}</span>` +
        (pols.length ? `<span class="pols" aria-hidden="true">${pols.map(u2 => `<img src="${esc(u2)}" alt="" loading="lazy">`).join('')}</span>` : '') +
        `<span class="city" aria-hidden="true">${esc(I.city || '')}</span></button>`;
    }).join('');
    return `<div class="eqx-home"><p class="eqx-home-sig">${SIG}<span>No service</span><span class="t">${dh ? '—:—' : ''}</span></p>` +
      `<p class="eqx-home-lede">The numbers from home.</p>${cards}</div>`;
  }
  // the cracked glass over the whole screen (in .g-panel, so the Dark Hour's invert never touches it); a drawn crack if the art fails
  const CRACK_SVG = '<svg class="eqx-home-crack drawn" viewBox="0 0 100 160" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="rgba(246,239,233,.42)" stroke-width=".35" stroke-linecap="round">' +
    '<path d="M78 22l-9 9-7 4-12 12-5 11-14 9-9 15-14 6"/><path d="M78 22l4 13 1 15 6 12 3 19"/><path d="M78 22l-15-6-14-9-12-7"/><path d="M78 22l13-5 9-9"/>' +
    '<path d="M69 31l-6 14 2 13-7 12 1 16"/><path d="M62 35l-13-1-10 5"/><path d="M83 50l-10 9-4 12"/><path d="M50 47l-14-3-10 4-12-2"/>' +
    '<path d="M45 58l3 15-4 14 3 17-5 22 2 34" stroke-width=".25"/><path d="M73 21l3 3m3-5l-2 4m4 1l-3-1" stroke-width=".5"/></g>' +
    '<circle cx="78" cy="22" r="2.2" fill="none" stroke="rgba(246,239,233,.5)" stroke-width=".4"/></svg>';
  function crackOn(ov, on) {
    const pan = ov.querySelector('.g-panel'); if (!pan) return;
    const old = pan.querySelector(':scope > .eqx-home-glass');
    if (!on) { old?.remove(); return; }
    if (old) return;
    const g = document.createElement('div');
    g.className = 'eqx-home-glass'; g.setAttribute('aria-hidden', 'true');
    g.innerHTML = `<i class="eqx-home-static"></i><img class="eqx-home-crack" alt="" src="${esc(`${base()}${ART}eq-phone-home-crack.webp?v=${CRACK_V}`)}">`;
    g.querySelector('img').addEventListener('error', e => { e.target.outerHTML = CRACK_SVG; }, { once: true });
    pan.appendChild(g);
  }
  function wireHome(ov) {
    ov.querySelectorAll('.eqx-home-card[data-home]').forEach(b => b.addEventListener('click', () => {
      const id = b.dataset.home, row = parts(ov).body.querySelector(`:scope > .g-ph-row[data-th="${CSS.escape(id)}"]`);
      if (!row) { G().sfx('femc-back'); return; }
      G().sfx('femc-click');
      closeApp(ov, false);
      row.click(); // the engine's own thread view
      paintDock(ov);
    }));
  }
  // back to Home from a home thread (after the engine has drawn Messages under it)
  function backHome(ov) {
    const st = ov.__eqx || {}, id = st.wantHome;
    if (!id || !engNav(ov)) return;
    st.wantHome = null;
    if (st.app || engNav(ov).querySelector('[data-tab].on')?.dataset.tab !== 'msgs') return;
    openApp(ov, 'home'); paintDock(ov);
    setTimeout(() => ov.querySelector(`.eqx-home-card[data-home="${CSS.escape(id || '')}"]`)?.focus({ preventScroll: true }), 60);
  }

  /* ── The dock (Dec 1 2026; demo 155 "Fewer apps", Kat's pick "open tab only") ──
     Four tabs along the bottom of the screen, icons only; the open one grows into a pill with its word. Messages, People and
     Jobs press the engine's own (hidden) tab buttons, so every engine screen and hand-off works as before; Calls is this
     file's app. People = the engine's Contacts with a "Free today" strip and the album on top ("This week ›" is the engine's
     Who's free, its Go now unchanged; the album is the Photos app, ‹ back to People). Calls = calls and voicemail in one log.
     Red counts: unread texts on Messages, voicemail not heard on Calls. Not in an epilogue world's phone ([data-world]). */
  const DOCK = [['msgs', 'Messages', 'messages'], ['people', 'People', 'contacts'], ['calls', 'Calls', 'calls'], ['jobs', 'Jobs', 'jobs'], ['home', 'Home', 'home']];
  const DOCK_SVG = {
    messages: '<path d="M3 4.5h18v11.5H10l-5 4.5V16H3z"/>',
    contacts: '<path d="M4 3h16v18H4z"/><circle cx="12" cy="9.5" r="2.8"/><path d="M7.5 17.5c.6-2.8 2.4-4.3 4.5-4.3s3.9 1.5 4.5 4.3"/>',
    calls: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z"/>',
    jobs: '<path d="M3 8.5h18v12H3zM9 8.5V5.5h6v3M3 13h18"/>',
    home: '<path d="M2.5 11L12 3.5l9.5 7.5"/><path d="M5 9.5V20.5h14V9.5"/><path d="M10 20.5v-5.5h4v5.5"/>'
  };
  const dockIcon = k => {
    if (k === 'home') return homeIcon();
    let h = ''; try { h = window.FemcEqxIcons ? window.FemcEqxIcons.html(k, 'eqx-dock-ic') : ''; } catch (e) {}
    return h || `<i class="eqx-dock-ic eqx-dock-svg" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${DOCK_SVG[k]}</svg></i>`;
  };
  const docked = ov => !!ov && ov.classList.contains('eqx-dock-on');
  const engNav = ov => ov.querySelector('.g-ph-body > .g-ph-tabs');
  function buildDock(ov) {
    const ph = ov.querySelector('.g-phone'); if (!ph || ph.querySelector(':scope > .eqx-dock')) return;
    ov.classList.add('eqx-dock-on');
    const nav = document.createElement('nav');
    nav.className = 'eqx-dock'; nav.setAttribute('aria-label', 'Phone apps');
    nav.innerHTML = DOCK.map(([k, t, ic]) => `<button type="button" class="eqx-dock-b" data-dock="${k}" aria-label="${t}">${dockIcon(ic)}<span class="eqx-dock-w">${t}</span></button>`).join('');
    ph.appendChild(nav);
    nav.addEventListener('click', e => { const b = e.target.closest('[data-dock]'); if (b) dockGo(ov, b.dataset.dock); });
  }
  // Which dock tab is lit: an app of ours, else the engine's open tab (Who's free counts as People), a card (People) or a thread.
  function dockKey(ov) {
    const st = ov.__eqx || {}, { title } = parts(ov);
    if (st.app === 'home' || (!st.app && homeOpen(ov))) return 'home';
    if (st.app === 'calls' || st.app === 'voice') return 'calls';
    if (st.app === 'photos') return 'people';
    const on = engNav(ov)?.querySelector('[data-tab].on');
    const k = on ? on.dataset.tab : title?.dataset.card ? 'people' : !engNav(ov) ? 'msgs' : st.lastEng || 'msgs';
    return k === 'free' ? 'people' : k;
  }
  function paintDock(ov) {
    const nav = ov.querySelector('.g-phone > .eqx-dock'); if (!nav) return;
    const k = dockKey(ov);
    let msgs = 0; try { msgs = G().unread() || 0; } catch (e) {}
    const hu = homeUnread();
    const n = { msgs: Math.max(0, msgs - hu), calls: unheard(), home: hu || homeDue() ? '' : 0 };
    nav.querySelectorAll('[data-dock]').forEach(b => {
      const me = b.dataset.dock === k, em = b.querySelector('em');
      b.classList.toggle('on', me);
      if (me) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
      const name = DOCK.find(x => x[0] === b.dataset.dock)[1];
      if (b.dataset.dock === 'home') { // a dot, not a count
        const on = n.home === '';
        b.setAttribute('aria-label', on ? `${name}, something new` : name);
        if (on && !em) b.insertAdjacentHTML('beforeend', '<em class="eqx-dot" aria-hidden="true"></em>'); else if (!on && em) em.remove();
        return;
      }
      const c = n[b.dataset.dock] || 0;
      b.setAttribute('aria-label', c ? `${name}, ${c} new` : name);
      if (c) { if (em) em.textContent = c; else b.insertAdjacentHTML('beforeend', `<em aria-hidden="true">${c}</em>`); } else if (em) em.remove();
    });
  }
  // Out of a thread or a card to a list with the engine's tabs (its own ‹, which knows where each goes back to).
  function toList(ov) {
    const { back } = parts(ov);
    for (let i = 0; i < 3 && !engNav(ov) && back && !back.hidden; i++) back.click();
    return engNav(ov);
  }
  function dockGo(ov, k) {
    const st = ov.__eqx || (ov.__eqx = {}), { body } = parts(ov);
    const refocus = () => setTimeout(() => ov.querySelector(`.eqx-dock [data-dock="${k}"]`)?.focus({ preventScroll: true }), 40);
    if (k === 'home') {
      if (st.app === 'home') { body.scrollTop = 0; return; }
      G().sfx('femc-click');
      if (st.app) closeApp(ov, false);
      const nav = toList(ov); if (!nav) return;
      const on = nav.querySelector('[data-tab].on');
      if (!on || on.dataset.tab !== 'msgs') nav.querySelector('[data-tab="msgs"]')?.click(); // the engine draws Messages under Home
      if (!engNav(ov)) return;
      openApp(ov, 'home'); paintDock(ov); return refocus();
    }
    if (k === 'calls') {
      if (st.app === 'calls' && st.open == null) { body.scrollTop = 0; return; }
      G().sfx('femc-click');
      if (st.app === 'calls') { st.open = null; render(ov); paintDock(ov); return refocus(); }
      if (st.app) closeApp(ov, true);
      if (!toList(ov)) return;
      openApp(ov, 'calls'); paintDock(ov); return refocus();
    }
    if (st.app) {
      G().sfx('femc-click');
      if (st.eng === k) { closeApp(ov, true); paintDock(ov); return refocus(); }
      closeApp(ov, false);
    }
    const nav = toList(ov); if (!nav) return;
    const on = nav.querySelector('[data-tab].on');
    if (on && on.dataset.tab === k) { body.scrollTop = 0; paintDock(ov); return; }
    nav.querySelector(`[data-tab="${k}"]`)?.click(); // the engine draws it (and plays its click)
    paintDock(ov); refocus();
  }

  // The little line under a contact's name: how Solar has them saved, by rank (data/contact-titles.js). Null = keep the arcana.
  function relOf(id) {
    const T = window.FEMC_EQX_CONTACT_TITLES, l = (G().LINKS || {})[id]; if (!T || !l) return null;
    let p = {}, mx = false;
    try { p = G().progress(id) || {}; mx = !!G().isMaxed(l); } catch (e) {}
    if (p.reversed) return null;
    return T.lineFor(id, p.rank || 0, { romance: p.route === 'romance', max: mx });
  }
  const slotShort = slot => (slot === 'evening' ? 'Evening' : slot === 'after' ? 'After school' : 'Daytime');
  // People's top: who's free today (a strip of faces), This week ›, the album, then the engine's list under "Everyone".
  function peopleTop(ov, nav) {
    const { body } = parts(ov), dh = dark();
    let today = null; try { today = (G().whoFree(1) || [])[0] || null; } catch (e) {}
    const rows = today && !today.away ? today.rows.filter(r => !r.past) : [];
    const chips = rows.map(r => {
      const now = r.now && !r.spent && !dh, where = r.areaName || r.spot || '';
      return `<button type="button" class="eqx-chip${now ? ' now' : ''}${r.spent ? ' done' : ''}" data-chip="${esc(r.link.id)}"><i>${avatar(r.link.id)}</i><b>${esc(r.link.short)}</b><small>${esc(r.spent ? 'Seen today' : `${now ? 'Now' : slotShort(r.slot)} · ${where}`)}</small></button>`;
    }).join('');
    const ph = (state()?.photos || []).slice(-3).reverse();
    const n = state()?.photos.length || 0, last = ph[0] && info(ph[0].d);
    const alb = `<button type="button" class="eqx-alb${dh ? ' dh' : ''}" data-alb><span class="st">${ph.map(x => x.bg ? `<img alt="" src="${esc(urlOf(x.bg))}" loading="lazy">` : '<img alt="" src="data:image/gif;base64,R0lGODlhAQABAAAAACw=">').join('')}</span><span><b>Album</b><small>${n ? `${n} photo${n === 1 ? '' : 's'}${last && !dh ? ` · newest ${esc(last.md)}` : ''}` : 'No pictures yet'}</small></span><span class="car" aria-hidden="true">›</span></button>`;
    const count = body.querySelectorAll(':scope > .g-ph-ct').length;
    const box = document.createElement('div');
    box.className = 'eqx-ppl';
    box.innerHTML = `<div class="eqx-ppl-h"><span>Free today</span><button type="button" data-week>This week ›</button></div>` +
      (chips ? `<div class="eqx-strip">${chips}</div>` : `<p class="g-ph-empty">${today && today.away ? 'Away on a trip.' : 'Nobody you know is free today.'}</p>`) + alb +
      `<div class="eqx-ppl-h"><span>Everyone <small>${count}</small></span></div>`;
    nav.after(box);
    if (!dh) rows.forEach(r => { if (r.spent) return; const b = body.querySelector(`:scope > .g-ph-ct[data-ct="${CSS.escape(r.link.id)}"] b`); if (b && !b.querySelector('.eqx-fdot')) b.insertAdjacentHTML('beforeend', '<i class="eqx-fdot">free</i>'); });
    box.querySelector('[data-week]').addEventListener('click', () => engNav(ov)?.querySelector('[data-tab="free"]')?.click());
    box.querySelectorAll('[data-chip]').forEach(b => b.addEventListener('click', () => {
      const row = body.querySelector(`:scope > .g-ph-ct[data-ct="${CSS.escape(b.dataset.chip)}"]`);
      if (row) row.click(); else engNav(ov)?.querySelector('[data-tab="free"]')?.click();
    }));
    box.querySelector('[data-alb]').addEventListener('click', () => { G().sfx('femc-click'); openApp(ov, 'photos', '.g-ph-back'); paintDock(ov); });
  }
  // After every engine draw: names, the new lines, People's top, This week's ‹, the weather folded to one line.
  function dress(ov) {
    const st = ov.__eqx || (ov.__eqx = {}), { body, title, back } = parts(ov); if (!body) return;
    const nav = engNav(ov), on = nav && nav.querySelector('[data-tab].on'), eng = on ? on.dataset.tab : null;
    if (eng && !st.app) st.lastEng = eng;
    if (!st.app && !title.dataset.card) {
      if (eng === 'people') { title.textContent = 'People'; if (!body.querySelector(':scope > .eqx-ppl')) peopleTop(ov, nav); }
      else if (eng === 'free') { title.textContent = 'This week'; back.hidden = false; }
    }
    body.querySelectorAll(':scope > .g-ph-ct[data-ct]').forEach(b => {
      const sm = b.querySelector(':scope > span > small:not(.g-ph-hint)'); if (!sm || sm.classList.contains('eqx-rel')) return;
      const t = relOf(b.dataset.ct); if (!t) return;
      sm.dataset.arcana = sm.textContent; sm.textContent = t; sm.classList.add('eqx-rel');
    });
    const card = body.querySelector(':scope > .g-ph-card:not(.g-epi-card-ct)');
    const cid = card && card.querySelector('[data-msg]')?.dataset.msg;
    if (card && cid && !card.querySelector('.eqx-ct-rel')) { const t = relOf(cid); if (t) card.querySelector('header h3')?.insertAdjacentHTML('afterend', `<p class="eqx-ct-rel">${esc(t)}</p>`); }
    if (eng === 'msgs') hideHome(ov);
    cpDress(ov);
    const wx = body.querySelector(':scope > .g-ph-wx:not(.eqx-wx-min)');
    if (wx) {
      wx.classList.add('eqx-wx-min'); wx.tabIndex = 0; wx.setAttribute('role', 'button'); wx.setAttribute('aria-expanded', 'false');
      const flip = () => { const o = wx.classList.toggle('open'); wx.setAttribute('aria-expanded', String(o)); };
      wx.addEventListener('click', flip);
      wx.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); flip(); } });
    }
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
    ov.classList.remove('eqx-app-on', 'eqx-home-on'); crackOn(ov, false);
    if (restore) {
      if (st.engOn && st.engOn.isConnected) { st.engOn.classList.add('on'); st.engOn.setAttribute('aria-current', 'page'); }
      if (st.engTitle != null) title.textContent = st.engTitle;
      back.hidden = st.engBack !== false;
    }
    st.app = null; st.open = null; st.engOn = null;
  }
  function render(ov) {
    const st = ov.__eqx, box = ov.querySelector('.g-ph-body > .eqx-pa'); if (!st || !box) return;
    box.dataset.app = st.app;
    clearInterval(st.typing);
    const { back, title } = parts(ov);
    sync();
    const dh = dark(), clock = dh ? '<p class="eqx-pa-clock" aria-label="The clock isn’t counting">—:—</p>' : '';
    ov.classList.toggle('eqx-home-on', st.app === 'home'); crackOn(ov, st.app === 'home');
    if (st.app === 'home') {
      back.hidden = true; title.textContent = 'Home';
      box.innerHTML = homeHtml(ov, dh); wireHome(ov);
      return;
    }
    if (st.app === 'photos') {
      const list = state().photos;
      if (st.open != null && list[st.open]) { back.hidden = false; title.textContent = 'Photo'; box.innerHTML = photoHtml(list[st.open], dh); return; }
      back.hidden = !docked(ov); title.textContent = docked(ov) ? 'Album' : 'Photos';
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
    // calls (docked, Dec 1: voicemail lives here too; a call that left a message is one row with a tape)
    const D = docked(ov), vms = D ? vmList() : [], VMS = Object.fromEntries(vms.map(v => [v.id, v]));
    if (D && st.open != null) {
      const m = VMS[st.open];
      if (m) { back.hidden = false; title.textContent = m.ghost ? '— — —' : m.name; box.dataset.vm = m.id; box.innerHTML = vmHtml(m, state()); wireVm(ov, m); return; }
      st.open = null;
    }
    delete box.dataset.vm;
    back.hidden = true; title.textContent = 'Calls';
    const list = callList(), p = state();
    box.innerHTML = clock + `<p class="g-ph-lede">${D ? `Who called, and when. A tape means they left a message${p.vm.star.length ? ` (${p.vm.star.length} of ${STAR_MAX} kept)` : ''}.` : 'Who called, and when.'}</p>` + (list.length ? list.slice(0, 60).map(c => {
      const ghost = c.kind === 'ghost', what = ghost ? (c.ans ? 'Answered · —:—' : 'Missed') : c.kind === 'out' ? `Called · ${c.min} min` : 'Missed · left a message';
      const when = ghost ? `${dh ? '—:—' : dateLabel(c.d)} · 0:00` : `${dateLabel(c.d)} · ${c.at || ''}`;
      const v = D ? (c.vm && VMS[c.vm]) || (ghost && !c.ans && VMS[`gh-${c.d}`]) || null : null;
      if (v) {
        const isNew = !p.vm.heard.includes(v.id), kept = p.vm.star.includes(v.id);
        return `<button type="button" class="g-ph-row eqx-call-row has-vm missed${ghost ? ' ghost' : ''}${isNew ? ' unread' : ''}" data-vm="${esc(v.id)}"><i>${ghost ? '?' : avatar(c.id)}</i><span><b>${esc(ghost ? 'No caller ID' : c.name)}</b><small class="eqx-tape">${TAPE}Voicemail · ${vmLen(v)}${kept ? ' · ★' : ''}</small></span><em class="eqx-call-when">↙ ${esc(when)}</em></button>`;
      }
      return `<div class="g-ph-row eqx-call-row${ghost ? ' ghost' : ''}${c.kind === 'missed' || (ghost && !c.ans) ? ' missed' : ''}"><i>${ghost ? '?' : avatar(c.id)}</i><span><b>${esc(ghost ? 'No caller ID' : c.name)}</b><small>${esc(what)}</small></span><em class="eqx-call-when">${c.kind === 'out' ? '↗' : '↙'} ${esc(when)}</em></div>`;
    }).join('') : '<p class="g-ph-empty eqx-pa-empty">No calls yet.</p>');
    box.querySelectorAll('[data-vm]').forEach(b => b.addEventListener('click', () => { G().sfx('femc-click'); st.open = b.dataset.vm; render(ov); ov.querySelector('.g-ph-body').scrollTop = 0; focusBack(ov); }));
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
    void n; paintDock(ov);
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
    if (!ov.dataset.world) buildDock(ov); // an epilogue world's phone keeps its own two tabs
    const look = () => {
      const st = ov.__eqx;
      if (st && st.app && !body.querySelector(':scope > .eqx-pa')) { st.app = null; st.open = null; ov.classList.remove('eqx-app-on', 'eqx-home-on'); crackOn(ov, false); clearInterval(st.typing); }
      if (docked(ov)) { if (st && st.wantHome) backHome(ov); dress(ov); paintDock(ov); }
    };
    look();
    new MutationObserver(look).observe(body, { childList: true });
    // Ahead of the engine: the ‹ out of the album / This week, the engine's own open tab while an app covers it, the ‹ out of
    // a photo / voicemail.
    ov.addEventListener('click', e => {
      const st = ov.__eqx || (ov.__eqx = {});
      // Home: a real ‹ out of a home thread comes back to Home (the engine draws Messages first); Read all keeps home unread
      if (docked(ov) && e.isTrusted && !st.app && e.target.closest('.g-ph-back') && homeOpen(ov)) {
        const t = parts(ov).title.textContent, id = HOME.find(x => threadName(x) === t);
        // right after the engine's own ‹ handler, in the same click (no frame of Messages); look() backs it up
        st.wantHome = id || HOME[0];
        e.target.closest('.g-ph-back').addEventListener('click', () => backHome(ov), { once: true });
        return;
      }
      if (docked(ov) && HOME.length && e.target.closest('[data-readall]')) {
        const s = S(), keep = s ? Object.fromEntries(HOME.filter(id => s.phone.unread[id]).map(id => [id, s.phone.unread[id]])) : {};
        if (Object.keys(keep).length) setTimeout(() => { const t = S(); if (!t) return; Object.assign(t.phone.unread, keep); save(); hideHome(ov); paintDock(ov); }, 0);
      }
      if (docked(ov) && e.target.closest('.g-ph-back')) {
        // the album's ‹ goes back to People; This week's ‹ (the engine hides it there) too
        if (st.app === 'photos' && st.open == null) {
          e.stopPropagation(); e.preventDefault(); G().sfx('femc-click'); closeApp(ov, true); paintDock(ov);
          setTimeout(() => ov.querySelector('[data-alb]')?.focus({ preventScroll: true }), 30); return;
        }
        if (!st.app && !parts(ov).title.dataset.card && engNav(ov)?.querySelector('[data-tab].on')?.dataset.tab === 'free') {
          e.stopPropagation(); e.preventDefault(); engNav(ov).querySelector('[data-tab="people"]')?.click(); return;
        }
      }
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
        setTimeout(() => { const b = ov.querySelector(st.app === 'photos' ? `[data-ph="${was}"]` : `[data-vm="${CSS.escape(String(was))}"]`); (b || ov.querySelector(`.eqx-dock [data-dock="${st.app === 'photos' ? 'people' : 'calls'}"]`))?.focus({ preventScroll: true }); }, 30);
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
    const bn = document.querySelector('body > .g-banners'); // contact photos on new-message banners
    if (bn) new MutationObserver(recs => recs.forEach(r => r.addedNodes.forEach(n => { if (n.nodeType === 1 && n.classList.contains('g-banner') && !n.classList.contains('g-news')) cpBanner(n); }))).observe(bn, { childList: true });
  }
  window.FemcEqxPhone = { state, sync, vmList, callList, unheard };
  window.__eqxRing = () => ring();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
