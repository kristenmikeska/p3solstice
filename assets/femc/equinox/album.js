/* Persona 3: Equinox · the album: photos that develop wrong (Dec 4 2026; Kat said yes to mockups/equinox-ideas/album.html).
   Loaded only by femc-equinox-game.html, after game/menu.js and equinox/ui.js. No engine change: menu.js still draws the
   album (albumHtml), its tiles and the viewer (viewer()); this layer only re-dresses two photos once they have "gone wrong".
   - Which photos: the ones Kat painted wrong versions of, PHOTOS below (cg/<id>-wrong-<n>.webp, the same 1672 x 941 frame as
     the original, so one fades exactly over the other).
   - When: each photo turns once a playthrough, the day after one full moon (the red hour), picked per save by a seeded roll
     from the run id (PHOTOS[id].moons): the first-night lounge after the 5/28, 6/26 or 7/26 moon, the first-week breakfast
     after the 8/25, 9/23 or 10/23 moon. Only while the year is being played (not in the prologue, not inside an epilogue),
     and only once the photo is in the album. It never turns back during the year; New Game+ (a new run id, fresh flags)
     rolls again, so the album may change differently next time.
   - Which wrong: a seeded pick (run id + photo) from the photo's allowed versions. Kat's rule: Koromaru is never menacing.
     eqx-breakfast-wrong-2 (him staring with a human smile) is out until Kat decides: ALLOW_KOROMARU_SMILE (below, false).
     wrong-3 (a red smear near him, not on him) is in.
   - Saved in S.flags (registered in data/flags.js cosmetic): 'album.<id>' = the wrong version's number (1 / 2 / 3) once it
     has turned; 'album.<id>.seen' = true once the change has been watched (after that the album shows it changed at once).
   - The look (staged, slow, never explained): the first time the album shows a turned photo, its tile shows the original,
     then the painted version fades in over seven seconds. In the viewer the same slow fade plays the first time, then the
     caption gets one quiet line ("Was there always someone at the window?") and a small "As it was" button that fades the
     original back while pressed on (the original stays viewable, per EQUINOX-ART-WIRING 37). No mark, no sound, no toast.
     Under reduced motion / the Performance setting (html.eqx-still) it simply shows the changed picture.
   - Switches: ?noalbum turns all of this off. ?album=wrong shows both photos changed right now (for a look; nothing saved,
     the slow fade plays every time); ?album=wrong1 / wrong2 / wrong3 asks for that version (wrong2 still obeys the Koromaru
     flag for the breakfast). Test hook: window.FemcAlbum.state() / .turnDay(id) / .reset() (clears this save's album flags).
   Look: equinox/album.css. */
(function () {
  'use strict';
  const CFG = window.FEMC_GAME_CONFIG || {};
  if (CFG.id !== 'equinox' || window.FemcAlbum) return;
  if (/[?&]noalbum\b/.test(location.search)) return;

  // Kat's rule (Dec 4 2026): Koromaru is never menacing. Breakfast wrong-2 turns him into the eerie thing, so it stays out of
  // the rotation until Kat decides. Set to true to let it be picked.
  const ALLOW_KOROMARU_SMILE = false;

  const PHOTOS = {
    'eqx-breakfast': { moons: ['8/25', '9/23', '10/23'], wrong: ALLOW_KOROMARU_SMILE ? [1, 2, 3] : [1, 3],
      notes: { 1: 'Was there always someone at the window?', 2: 'He’s looking right at you now.', 3: 'There’s a hand on the table. Nobody put it there.' } },
    'eqx-lounge-full': { moons: ['5/28', '6/26', '7/26'], wrong: [1, 2, 3],
      notes: { 1: 'Her face didn’t used to blur like that.', 2: 'Were they all looking at the camera?', 3: 'Something’s different. Look closely.' } }
  };
  const IDS = Object.keys(PHOTOS);
  const RX = new RegExp(`/cg/(${IDS.join('|')})\\.webp(?:[?#].*)?$`);

  const G = () => window.FemcGame;
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const still = () => reduced.matches || root.classList.contains('eqx-still');
  const S = () => { try { return G().S; } catch (e) { return null; } };

  // ?album=wrong (any version) / wrong1..3 (that version): a look only, nothing saved.
  const DBG = (location.search.match(/[?&]album=wrong([123])?\b/) || null);
  const dbgN = DBG ? (+DBG[1] || 0) : null;
  const dbgSeen = new Set(); // ?album=wrong: watched once this page load (so the viewer doesn't replay the fade on every step)

  /* ── Seeded rolls (the same hash as wrong.js): the run id and the photo, so a reload gives the same answer ── */
  function roll(...parts) {
    let h = 2166136261;
    const s = parts.join(':');
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    h ^= h >>> 13; h = Math.imul(h, 0x5bd1e995); h ^= h >>> 15;
    return (h >>> 0) / 4294967296;
  }
  const pick = (list, ...k) => list[Math.floor(roll(...k) * list.length) % list.length];
  const run = () => (S() && S().runId) || 'run';
  const dayOf = md => { try { return G().dayOf(md); } catch (e) { return null; } };
  const flags = () => { const s = S(); return s && s.flags && typeof s.flags === 'object' ? s.flags : null; };
  function saveQuiet() { try { const g = G(); (g.saveQuiet || g.save)(); } catch (e) {} }

  // The day this save's photo turns: the day after its seeded full moon.
  function turnDay(id) { const d = dayOf(pick(PHOTOS[id].moons, run(), id, 'moon')); return d == null ? null : d + 1; }

  /* ── Has this photo gone wrong? Returns the version number or 0. Records the turn the first time it's due. ── */
  function wrongOf(id) {
    const P = PHOTOS[id]; if (!P) return 0;
    if (DBG) return dbgN && P.wrong.includes(dbgN) ? dbgN : pick(P.wrong, run(), id, 'which');
    const f = flags(); if (!f) return 0;
    const had = +f[`album.${id}`] || 0;
    if (had) return P.wrong.includes(had) ? had : pick(P.wrong, run(), id, 'which'); // a version taken out later falls back
    const s = S(), t = turnDay(id);
    if (!s || s.phase !== 'play' || s.epi || t == null || s.day < t) return 0;
    f[`album.${id}`] = pick(P.wrong, run(), id, 'which');
    saveQuiet();
    return f[`album.${id}`];
  }
  const seen = id => (DBG ? dbgSeen.has(id) : !!(flags() || {})[`album.${id}.seen`]);
  function markSeen(id) {
    if (DBG) { dbgSeen.add(id); return; }
    const f = flags(); if (!f || f[`album.${id}.seen`]) return;
    f[`album.${id}.seen`] = true; saveQuiet();
  }
  const srcOf = (img, id, n) => img.getAttribute('src').replace(`/cg/${id}.webp`, `/cg/${id}-wrong-${n}.webp`);
  const idOf = img => { const m = RX.exec(img.getAttribute('src') || ''); return m ? m[1] : null; };

  /* ── The album's tiles ── */
  function dressTile(img) {
    const id = idOf(img), tile = img.closest('.g-al-tile');
    if (!id || !tile || tile.dataset.eqxAlw) return;
    const n = wrongOf(id); if (!n) return;
    tile.dataset.eqxAlw = n;
    const src = srcOf(img, id, n);
    if (seen(id) || still()) { img.src = src; if (!seen(id)) markSeen(id); return; }
    // First time: the original, then the painted one fades in once the tile is on screen.
    const w = document.createElement('img');
    w.className = 'eqx-alw'; w.alt = ''; w.decoding = 'async'; w.src = src;
    img.after(w);
    const go = () => {
      w.classList.add('on');
      setTimeout(() => { if (w.isConnected) markSeen(id); }, 8400);
    };
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); w.decode ? w.decode().then(go, go) : go(); } }, { threshold: 0.6 });
      io.observe(tile);
    } else go();
  }

  /* ── The viewer (menu.js viewer): an overlay picture laid exactly over the engine's, with the same zoom-in ── */
  function dressViewer(img) {
    const box = img.closest('.g-av'), stage = img.closest('.g-av-stage'); if (!box || !stage) return;
    const old = stage.querySelector('.eqx-alw-v'); if (old) old.remove();
    box.classList.remove('eqx-alw-on', 'eqx-was');
    const was = box.querySelector('.eqx-alw-was'); if (was) was.remove();
    const note = box.querySelector('.eqx-alw-note'); if (note) note.remove();
    const id = idOf(img); if (!id) return;
    const n = wrongOf(id); if (!n) return;
    const w = document.createElement('img');
    w.className = `eqx-alw-v ${[...img.classList].filter(c => /^(in|from-l|from-r)$/.test(c)).join(' ')}`;
    w.alt = ''; w.setAttribute('aria-hidden', 'true'); w.src = srcOf(img, id, n);
    stage.appendChild(w);
    const fit = () => { if (!w.isConnected) return; Object.assign(w.style, { left: `${img.offsetLeft}px`, top: `${img.offsetTop}px`, width: `${img.offsetWidth}px`, height: `${img.offsetHeight}px` }); };
    if (img.complete && img.naturalWidth) fit(); else img.addEventListener('load', fit, { once: true });
    if ('ResizeObserver' in window) { const ro = new ResizeObserver(() => { if (!w.isConnected) ro.disconnect(); else fit(); }); ro.observe(img); }
    const cap = box.querySelector('.g-av-cap');
    const after = () => {
      if (!w.isConnected) return;
      markSeen(id);
      if (!cap) return;
      const p = document.createElement('span'); p.className = 'eqx-alw-note'; p.textContent = PHOTOS[id].notes[n] || '';
      const b = document.createElement('button'); b.type = 'button'; b.className = 'eqx-alw-was'; b.textContent = 'As it was';
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', e => {
        e.stopPropagation();
        const on = box.classList.toggle('eqx-was');
        b.textContent = on ? 'As it is' : 'As it was'; b.setAttribute('aria-pressed', String(on));
        try { G().sfx('femc-hover'); } catch (x) {}
      });
      cap.append(p, b);
    };
    if (seen(id) || still()) { box.classList.add('eqx-alw-on'); w.classList.add('now'); after(); return; }
    // First time: it opens as it was; after the zoom settles, the painted one comes through slowly.
    setTimeout(() => { if (!w.isConnected) return; box.classList.add('eqx-alw-on'); setTimeout(after, 7600); }, 1700);
  }

  /* ── Watching: overlays are added to <body> (ui.js overlay); inside one, the album re-renders its body and the viewer swaps
     its picture's src, so each overlay gets its own observer (child lists and src changes). ── */
  function scan(el) {
    if (!el || el.nodeType !== 1) return;
    if (el.matches('.g-al-tile img:not(.eqx-alw)')) dressTile(el);
    el.querySelectorAll('.g-al-tile img:not(.eqx-alw)').forEach(dressTile);
    const v = el.matches('.g-av-img:not(.eqx-alw-v)') ? el : el.querySelector('.g-av-img:not(.eqx-alw-v)');
    if (v && v.getAttribute('src')) dressViewer(v);
  }
  function watch(ov) {
    if (ov.dataset.eqxAlbum) return;
    ov.dataset.eqxAlbum = '1';
    scan(ov);
    new MutationObserver(recs => recs.forEach(r => {
      if (r.type === 'attributes') { if (r.target.matches('.g-av-img:not(.eqx-alw-v)')) dressViewer(r.target); }
      else r.addedNodes.forEach(scan);
    })).observe(ov, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] });
  }
  const each = n => { if (n.nodeType === 1 && n.classList.contains('g-overlay')) watch(n); };
  document.querySelectorAll('.g-overlay').forEach(watch);
  new MutationObserver(recs => recs.forEach(r => r.addedNodes.forEach(each))).observe(document.body, { childList: true });

  window.FemcAlbum = {
    PHOTOS, ALLOW_KOROMARU_SMILE, turnDay,
    state: () => Object.fromEntries(IDS.map(id => { const f = flags() || {}; return [id, { turnDay: turnDay(id), wrong: +f[`album.${id}`] || 0, seen: !!f[`album.${id}.seen`] }]; })),
    reset: () => { const f = flags(); if (!f) return; IDS.forEach(id => { delete f[`album.${id}`]; delete f[`album.${id}.seen`]; }); saveQuiet(); }
  };
})();
