/* FEMC revamp: screens and the day loop (title, date card, school day, Go Out map, the dorm at night, the Dark Hour (battles
   run in this page), phone, exams, shops, saves, settings). Rules live in core.js, content in data/ and links/, the field
   menu (party, Personas, skills, equipment, items, status, links) in menu.js.
   Battles: a { battle } line or a Tartarus night writes the handoff (core.js makeHandoff, S.handoff) and opens the Dark Hour
   layer: a green wash, the glass shatters, the fight's title, then the battle game (femc-battle.html?embed=1) in a
   full-screen same-origin iframe. It talks back through window.FemcBridge (below; battle.js header). When it finishes, the
   layer fades back to the scene, the result is applied (applyResult), the results card shows and the scene goes on from the
   very next line (the live scene player waits underneath). After a reload mid-fight, Continue reopens the fight and the
   scene is rebuilt from its snapshot (S.pending). The scene's music ducks under the battle's and comes back after.
   Controls: keyboard, mouse, touch, and a controller through pad.js (it turns the pad into keys; navKeys below moves focus
   on the life-sim screens, the battle frame runs its own copy). */
(() => {
  const G = window.FemcGame, SC = window.FemcScene;
  const S = () => G.S;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const $ = (s, r = document) => r.querySelector(s);
  const app = document.getElementById('g-app');
  // The battle game, run inside this page. Test params (?seed, ?speed) pass through. `fresh` is new on every open: browsers
  // keep a frame's page in their cache and don't check it again on a reload (python's http.server sends no Cache-Control,
  // GitHub Pages caches for ten minutes), so without it an old femc-battle.html, with its old ?v= scripts and styles,
  // could run inside the game after an update. The page is small; its scripts and styles still cache by their own ?v=.
  // The dungeon's words (FEMC_GAME_CONFIG.dungeon: Equinox's Well); unset = Tartarus's, exactly as before.
  const DG = Object.assign({ name: 'Tartarus', from: 'Tartarus', go: 'Climb tonight.', ask: 'Climb tonight?', enter: 'Enter Tartarus',
    explore: 'Climb, fight, find what\'s in the chests, come home before the hour ends.', floor: n => `${n}F` }, (window.FEMC_GAME_CONFIG || {}).dungeon || {});
  const battleSrc = () => { const p = new URLSearchParams(location.search), q = ['seed', 'speed'].filter(k => p.has(k)).map(k => `&${k}=${encodeURIComponent(p.get(k))}`).join(''); return `${G.base}femc-battle.html?embed=1${q}&fresh=${Date.now().toString(36)}`; };
  // ?debug=1 keeps the Simulate buttons on fight cards (remembered for this tab's session, so it survives the round trip).
  const DEBUG = (() => { try { if (/[?&]debug=1\b/.test(location.search)) sessionStorage.setItem('kg-femc-debug', '1'); if (/[?&]debug=0\b/.test(location.search)) sessionStorage.removeItem('kg-femc-debug'); return sessionStorage.getItem('kg-femc-debug') === '1'; } catch (e) { return /[?&]debug=1\b/.test(location.search); } })();

  /* ── Small drawings (weather, moon, icons) ── */
  const ICON = {
    clear: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="5" fill="#ffd36b"/><g stroke="#ffd36b" stroke-width="2" stroke-linecap="round"><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/></g></svg>',
    cloudy: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 18h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.3 1.5A3.3 3.3 0 0 0 7 18z" fill="#e8dce4"/></svg>',
    rain: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 14h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.3 1.5A3.3 3.3 0 0 0 7 14z" fill="#c9d6ec"/><g stroke="#7fb6ff" stroke-width="2" stroke-linecap="round"><path d="M8 17l-1 3M12 17l-1 3M16 17l-1 3"/></g></svg>',
    snow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 14h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.3 1.5A3.3 3.3 0 0 0 7 14z" fill="#e8eef8"/><g fill="#fff"><circle cx="8" cy="18.5" r="1.3"/><circle cx="12" cy="20" r="1.3"/><circle cx="16" cy="18.5" r="1.3"/></g></svg>',
    storm: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 14h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.3 1.5A3.3 3.3 0 0 0 7 14z" fill="#9aa3b8"/><path d="M12 14l-3 5h3l-1 4 4-6h-3l1-3z" fill="#ffe14d"/></svg>',
    // By level (core.js wx): a drizzle's two short drops, heavy snow's six flakes, fog's bands.
    drizzle: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 14h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.3 1.5A3.3 3.3 0 0 0 7 14z" fill="#d6dfee"/><g stroke="#9cc6ff" stroke-width="1.8" stroke-linecap="round"><path d="M9.5 17.5l-.5 1.6M14.5 17.5l-.5 1.6"/></g></svg>',
    heavy: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 13h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.3 1.5A3.3 3.3 0 0 0 7 13z" fill="#eef3fb"/><g fill="#fff"><circle cx="7" cy="16.5" r="1.3"/><circle cx="12" cy="16.5" r="1.3"/><circle cx="17" cy="16.5" r="1.3"/><circle cx="9.5" cy="20.5" r="1.3"/><circle cx="14.5" cy="20.5" r="1.3"/><circle cx="4.8" cy="20.3" r="1"/></g></svg>',
    fog: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 12h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.3 1.5A3.3 3.3 0 0 0 7 12z" fill="#dfe4ec"/><g stroke="#c4ccd8" stroke-width="2" stroke-linecap="round"><path d="M4 15.5h16M6 19h12M8 22.2h8"/></g></svg>'
  };
  // The icon for a day's weather (G.wx): its level first (drizzle, heavy snow, fog), else its kind.
  const wxIcon = w => ICON[w.level] || ICON[w.kind] || ICON.clear;
  function moonSvg(phase) {
    const k = Math.cos(phase * 2 * Math.PI), rx = (9 * Math.abs(k)).toFixed(2);
    const lit = phase < 0.5 ? `M10 1A9 9 0 0 1 10 19A${rx} 9 0 0 ${k > 0 ? 0 : 1} 10 1` : `M10 1A9 9 0 0 0 10 19A${rx} 9 0 0 ${k > 0 ? 1 : 0} 10 1`;
    return `<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="9" fill="#3a1028"/><path d="${lit}" fill="#fff4f9"/></svg>`;
  }
  const bgUrl = slug => `${G.base}assets/femc/bg/${G.seasonal(slug)}.webp`; // the shrine's day art follows the season (places.js seasons)
  // Memory cards without art yet (new fragment ids): the battle data's placeholder card stands in until the .webp exists.
  document.addEventListener('error', e => {
    const t = e.target, m = t && t.tagName === 'IMG' && !t.dataset.ph && /memories\/([a-z0-9-]+?)\.webp/.exec(t.getAttribute('src') || '');
    if (m && G.D.battle.memoryPlaceholder) { t.dataset.ph = '1'; t.src = G.D.battle.memoryPlaceholder(m[1]); }
  }, true);

  /* ── Music by screen ── */
  // A day screen's mood for today (places.js `screens`, then the day): a trip or the culture festival, an exam, a rainy
  // evening, a new term's first week, and school days from December on.
  const TERMS = ['4/8', '9/1', '1/8'];
  function screenMood(key) {
    const base = G.D.places.screens[key];
    if (!base || !['school', 'class', 'after', 'evening'].includes(key)) return base;
    if (S().epi) return base;   // an epilogue's screens play its own songs (its world.js `screens`), never Iwatodai's seasons
    const i = G.dayInfo(), d = i.d;
    if (i.type === 'trip' || i.label === 'Culture Festival') return 'trip';
    if (key === 'evening') return G.wxIn(['rain'], i.weather) ? 'rain' : base;
    if (i.type === 'exam') return 'exam';
    if (TERMS.some(md => d >= G.dayOf(md) && d < G.dayOf(md) + 7)) return 'fresh';
    if (d >= G.dayOf('12/1')) return 'late';
    return base;
  }
  const screenMusic = key => { const mood = screenMood(key); if (mood) SC.Music.set(mood); };

  /* ── Phone sounds (Web Audio, made here; nothing is downloaded): a soft two-note chime when a text arrives, a small pop for
     each incoming bubble, and a whoosh when Solar sends. Quiet when sound effects are off; the SFX volume applies.
     sfxLog keeps the last few names for the tests. ── */
  const sfxLog = [];
  function phoneSfx(kind) {
    sfxLog.push(kind); if (sfxLog.length > 60) sfxLog.shift();
    const st = G.settings();
    if (!st.sfx || localStorage.getItem('kg-femc-sound') === 'off') return;
    if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return; // browsers keep audio locked until a click
    try {
      const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
      const c = phoneSfx.ctx || (phoneSfx.ctx = new C()); if (c.state === 'suspended') c.resume().catch(() => {});
      const out = c.createGain(); out.gain.value = Math.max(0, Math.min(1, (st.sfxVol ?? 100) / 100)); out.connect(c.destination);
      const t = c.currentTime + 0.01;
      const tone = (f, at, d, v, to, type = 'sine') => { const o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f, t + at); if (to) o.frequency.exponentialRampToValueAtTime(to, t + at + d * 0.6); g.gain.setValueAtTime(0.0001, t + at); g.gain.exponentialRampToValueAtTime(v, t + at + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + at + d); o.connect(g).connect(out); o.start(t + at); o.stop(t + at + d + 0.03); };
      if (kind === 'notify') { tone(1318.5, 0, 0.32, 0.06); tone(1975.5, 0.11, 0.5, 0.055); tone(3951, 0.11, 0.25, 0.008); }
      else if (kind === 'pop') tone(740, 0, 0.09, 0.035, 1180);
      else if (kind === 'whoosh') {
        const n = Math.floor(c.sampleRate * 0.34), b = c.createBuffer(1, n, c.sampleRate), ch = b.getChannelData(0);
        for (let i = 0; i < n; i++) ch[i] = Math.random() * 2 - 1;
        const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
        s.buffer = b; f.type = 'bandpass'; f.Q.value = 1.4; f.frequency.setValueAtTime(500, t); f.frequency.exponentialRampToValueAtTime(3600, t + 0.24);
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.16, t + 0.1); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.32);
        s.connect(f).connect(g).connect(out); s.start(t); s.stop(t + 0.35);
        tone(1568, 0.2, 0.16, 0.02);
      }
    } catch (e) {}
  }

  /* ── Toasts. Texts come in as phone banners (slide down from the top, tap to read); a social stat ranking up plays the
     level-up card (statUp below) instead of a toast. ── */
  const toastBox = document.createElement('div');
  toastBox.className = 'g-toasts';
  toastBox.setAttribute('aria-live', 'polite');
  document.body.appendChild(toastBox);
  const bannerBox = document.createElement('div');
  bannerBox.className = 'g-banners';
  bannerBox.setAttribute('aria-live', 'polite');
  document.body.appendChild(bannerBox);
  const statColor = id => G.D.stats.stats[id]?.color || '';
  function flushToasts() {
    let chimed = false;
    G.takeToasts().forEach((t, i) => {
      if (t.kind === 'statrank') return statUp(t);
      if (t.kind === 'text') { textBanner(t, i, !chimed); chimed = true; return; }
      const el = document.createElement('div');
      el.className = `g-toast k-${t.kind}${t.stat ? ` s-${t.stat}` : ''}`;
      if (t.stat && statColor(t.stat)) el.style.setProperty('--c', statColor(t.stat));
      el.textContent = t.text;
      // A gift with a picture (the birthday keepsakes, batch 52: core.js gift passes the gift's img).
      if (t.img) { el.classList.add('has-img'); el.insertAdjacentHTML('afterbegin', `<img src="${G.base}${t.img}" alt="">`); }
      // A hub stamp earned in the game (stamps.js): the stamp's art, a kicker and its name.
      if (t.kind === 'stamp') { el.innerHTML = `<svg viewBox="0 0 64 64" aria-hidden="true">${t.svg || ''}</svg><span><b>Stamp earned</b></span>`; el.querySelector('span').append(t.text); el.setAttribute('role', 'status'); }
      if (t.thread) { el.setAttribute('role', 'button'); el.tabIndex = 0; el.addEventListener('click', () => openPhone(t.thread)); }
      setTimeout(() => { toastBox.appendChild(el); }, i * 160);
      setTimeout(() => el.classList.add('out'), 2600 + i * 160);
      setTimeout(() => el.remove(), 3200 + i * 160);
    });
    paintHud();
  }
  G.onChange(() => { flushToasts(); });

  // How a text reads on the phone: group chats name the sender (their handle, when the line starts with one, moves out of
  // the bubble), and "hanni added jihoon and you to a group" lines are the chat's own notices.
  const HANDLE = /^([a-z0-9_.]{2,24}):\s+/i, NOTICE = /^[a-z0-9_.]+ (added|named|removed|left|renamed|changed|created) /i;
  /* Chat stickers (FEMC-ART-TODO 14, 2026-11-01). A text's message (texts.js, living-texts.js, a link's afterRank, a group
     thread) or a reply option may carry `sticker: '<pack>-<n>'` (n = the cell, 1-9, in Kat's sheet), with or without `t`.
     art/stickers/index.js (window.FEMC_STICKERS = { pack: count }, tools/femc-greens.py cuts them) lists what exists: a listed
     sticker draws as the picture alone, no bubble behind it (`t` is only its alt text); one not listed falls back to `t`, so lines
     can be written before the art. The thread list and banners read "[sticker]". Solar's own reply options use her pack
     (`solar-*`); the S.E.E.S. pack (`sees-*`) only in the sees group. Sparingly: about one thread in five, mostly the last word. */
  const stickerSrc = id => {
    const m = /^([a-z]+)-(\d+)$/.exec(id || ''), n = m && (window.FEMC_STICKERS || {})[m[1]];
    return n && +m[2] >= 1 && +m[2] <= n ? `${G.base}assets/femc/game/art/stickers/${id}.webp` : null;
  };
  function msgParts(id, m) {
    const group = G.isGroupThread(id), me = m.from === 'solar', name = me ? 'Solar' : G.name(m.from), sticker = stickerSrc(m.sticker);
    if (sticker) return { group, me, name, handle: null, sticker, alt: G.sub(m.t) || 'Sticker', text: '[sticker]' };
    let text = G.sub(m.t), handle = null;
    if (group && !me) {
      const h = HANDLE.exec(text);
      if (h) { handle = h[1]; text = text.slice(h[0].length); }
      else if (NOTICE.test(text)) return { group, me, name, notice: true, text };
      else handle = (G.D.texts.handles || {})[m.from] || null; // a world's in-world handles (epilogue phone.js, Nov 3 2026)
    }
    // A text photo (Nov 11 2026, textphotos.js): ready = `photo` holds the raw text for the bubble's caption and `text` (the
    // list / banner line) is the caption, else "Photo" / "Video" / "11 photos". Not ready: nothing changes.
    const TP = window.FemcTextPhotos, photo = TP && TP.ready(m) ? text : null;
    if (photo !== null) text = TP.label(m, text);
    return { group, me, name, handle: handle && handle.toLowerCase() !== name.toLowerCase() ? handle : null, text, photo };
  }
  const threadName = id => G.D.texts.threads[id] || G.name(id);
  // Kat's group-chat pictures (batch 48, tools/femc-greens.py -> game/art/phone/<group>.webp); everyone else is a portrait.
  const GROUP_PICS = ['sees', 'sisters', 'searchparty', 'hateclub'];
  const threadPic = id => GROUP_PICS.includes(id) ? `${G.base}assets/femc/game/art/phone/${id}.webp` : avatarUrl(id) || G.portrait(id, 'neutral');
  const picImg = (id, pic) => GROUP_PICS.includes(id) ? `<img class="g-grp-pic" src="${pic}" alt="" onerror="this.remove()">` : faceImg(id) || `<img src="${pic}" alt="">`;
  /* Contact pictures (Nov 3 2026, Kat's notes after the Runners epilogue). A picture of their own first: art/avatars/<world>/<id>.webp
     when art/avatars/index.js lists it (tools/femc-avatars.py: Runners' SUgram photos; drop any square WebP there and run --index;
     a group chat uses its thread id); else the portrait, cropped round the face (place.js face centre); a group chat without one
     is a composite of two or three of its people (avatarHtml); else the initial. */
  const avWorld = () => G.world() || 'main';
  const avatarUrl = id => ((window.FEMC_AVATARS || {})[avWorld()] || []).includes(id) ? `${G.base}assets/femc/game/art/avatars/${avWorld()}/${id}.webp?v=${window.FEMC_AVATARS_V || 1}` : null;
  function faceImg(id) {
    const own = avatarUrl(id); if (own) return `<img class="g-av-own" src="${own}" alt="">`;
    const pic = G.portrait(id, 'neutral'); if (!pic) return '';
    const f = /portraits\/([^/]+)\//.exec(pic), cx = f && (window.FEMC_PORTRAIT_PLACE || {})[f[1]]?.[0];
    const x = cx == null ? null : `${(cx * 100).toFixed(1)}%`;
    return `<img src="${pic}" alt=""${x ? ` style="object-position:${x} 8%;transform-origin:${x} 12%"` : ''}>`;
  }
  const initial = id => esc((threadName(id) || G.name(id) || '?').replace(/^[^a-z0-9]+/i, '')[0] || '?');
  // A group chat's people: the latest senders first (not Solar), up to three.
  function groupFaces(id) {
    const seen = [];
    (S().phone.threads[id] || []).slice().reverse().forEach(m => { if (m.from && m.from !== 'solar' && !seen.includes(m.from) && seen.length < 3) seen.push(m.from); });
    return seen;
  }
  function avatarHtml(id) {
    if (GROUP_PICS.includes(id) || avatarUrl(id)) return picImg(id, threadPic(id));
    if (G.isGroupThread(id)) {
      const who = groupFaces(id);
      if (who.length > 1) return `<span class="g-av-grp n${who.length}">${who.map(w => `<span>${faceImg(w) || initial(w)}</span>`).join('')}</span>`;
    }
    return faceImg(id) || initial(id);
  }
  // A text arriving: the notification chime and a banner from the top. Tap / Enter opens the conversation.
  function textBanner(t, i, chime) {
    const th = S().phone.threads[t.thread] || [], last = th[th.length - (t.count || 1)] || { from: t.from, t: t.msg || t.text };
    const src0 = t.from ? t : last;
    const m = msgParts(t.thread, { from: t.from || last.from, t: t.msg || last.t, sticker: src0.sticker, img: src0.img, imgs: src0.imgs });
    const tpThumb = m.photo !== null && m.photo !== undefined ? window.FemcTextPhotos.thumb(G.base, src0) : null; // a text photo's thumbnail
    const picId = threadPic(t.thread) || G.isGroupThread(t.thread) ? t.thread : t.from || last.from;
    const el = document.createElement('div');
    el.className = `g-banner${reduced.matches ? ' calm' : ''}${t.invite ? ' invite' : ''}${tpThumb ? ' has-tp' : ''}`;
    el.setAttribute('role', 'button'); el.tabIndex = 0;
    el.dataset.thread = t.thread;
    const more = (t.count || 1) > 1 ? ` · ${t.count} new` : '';
    el.innerHTML = `<i class="g-bn-pic">${avatarHtml(picId)}</i><span class="g-bn-body"><span class="g-bn-top"><b>${esc(threadName(t.thread))}</b><small>now${esc(more)}</small></span><span class="g-bn-msg">${m.group && !m.notice ? `<em>${esc(m.name)}:</em> ` : ''}${esc(m.text)}</span></span>${tpThumb ? `<img class="g-bn-tp" src="${tpThumb}" alt="">` : ''}`;
    el.setAttribute('aria-label', `New message. ${threadName(t.thread)}: ${m.text}. Open the phone.`);
    const go = () => {
      if (el.classList.contains('out')) return;
      el.classList.add('out'); setTimeout(() => el.remove(), 260);
      if (document.querySelector('.gs:not(.out), .g-dh')) return; // mid-scene the banner just goes; the phone waits for after
      document.querySelectorAll('.g-phone-ov:not(.out) [data-close]').forEach(b => b.click());
      openPhone(t.thread);
    };
    el.addEventListener('click', go);
    el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); go(); } });
    setTimeout(() => { bannerBox.prepend(el); if (chime) phoneSfx('notify'); }, i * 220);
    setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 300); }, 4600 + i * 220);
  }

  /* SUnews / SUanon alerts in an epilogue (Nov 3 2026; epilogue.js newsTick decides when, data/epi/<world>/alerts.js what;
     Nov 6: any world's source, named by a.name, then NEWS, then the world's texts.threads (HOAX: 'forum' → Hanlim Forum)):
     a lock-screen banner like a text's, the account's picture, its name, the line and the post's thumbnail when its picture
     exists (art/posts/index.js). Tap / Enter opens the phone. Reduced motion: no slide (.calm). Returns false if it can't show. */
  const NEWS = { sunews: 'SUnews', suanon: 'SUanon' };
  function newsAlert(a) {
    if (!a || !a.t) return false;
    const name = a.name || NEWS[a.from] || G.D.texts?.threads?.[a.from] || a.from || 'SUnews', thumb = a.img && (window.FEMC_POSTS || []).includes(a.img);
    const el = document.createElement('div');
    el.className = `g-banner g-news${thumb ? ' has-thumb' : ''}${reduced.matches ? ' calm' : ''}`;
    el.setAttribute('role', 'button'); el.tabIndex = 0; el.dataset.news = a.id;
    const pic = avatarUrl(a.from) ? `<img class="g-av-own" src="${avatarUrl(a.from)}" alt="">` : `<span class="g-news-anon" aria-hidden="true">?</span>`;
    el.innerHTML = `<i class="g-bn-pic">${pic}</i><span class="g-bn-body"><span class="g-bn-top"><b>${esc(name)}</b><small>now</small></span><span class="g-bn-msg">${esc(a.t)}</span></span>`
      + (thumb ? `<img class="g-news-thumb" src="${G.base}assets/femc/game/art/posts/${a.img}.webp?v=${window.FEMC_POSTS_V || 1}" alt="">` : '');
    el.setAttribute('aria-label', `${name}: ${a.t}. Open the phone.`);
    const go = () => {
      if (el.classList.contains('out')) return;
      el.classList.add('out'); setTimeout(() => el.remove(), 260);
      if (document.querySelector('.gs:not(.out), .g-dh')) return;
      document.querySelectorAll('.g-phone-ov:not(.out) [data-close]').forEach(b => b.click());
      openPhone(window.FemcSugram?.has() ? { gram: a.id } : undefined); // SUgram: straight to the post (Nov 7)
    };
    el.addEventListener('click', go);
    el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); go(); } });
    bannerBox.prepend(el); phoneSfx('notify');
    setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 300); }, 6200);
    return true;
  }

  /* ── Social stat level-up (P5R's rank-up, with Solar's sun instead of a star). Waits until no scene, date card or rank card
     is up, so it lands between beats, never under them. Click / Enter / Space / Esc (or a pad's A / B) to go on; it also
     moves on by itself. ── */
  const SUN = (cls = '') => `<svg class="g-sun ${cls}" viewBox="-50 -50 100 100" aria-hidden="true"><g class="g-sun-rays">${Array.from({ length: 12 }, (_, k) => `<path d="${k % 2 ? 'M-4.5 -27 L0 -44 L4.5 -27Z' : 'M-6 -27 L0 -49 L6 -27Z'}" transform="rotate(${k * 30})"/>`).join('')}</g><circle class="g-sun-core" r="22"/><circle class="g-sun-ring" r="15"/></svg>`;
  const statQueue = [];
  let statBusy = false, statTimer = null;
  // A beat later, so a scene opened in the same step as the gain (an activity's narration) is up before the card checks.
  function statUp(t) { statQueue.push(t); if (!statBusy) { clearTimeout(statTimer); statTimer = setTimeout(pumpStat, 80); } }
  function pumpStat() {
    clearTimeout(statTimer);
    if (statBusy || !statQueue.length) return;
    if (document.querySelector('.gs:not(.out), .gs-rank, .g-datecard, .g-actcard, .g-dh')) { statTimer = setTimeout(pumpStat, 300); return; }
    statBusy = true;
    statCard(statQueue.shift(), () => { statBusy = false; pumpStat(); });
  }
  function statCard(t, done) {
    const d = G.D.stats.stats[t.stat];
    if (!d) return done();
    const to = t.rank || G.statRank(t.stat), from = t.from || Math.max(1, to - 1), max = d.ranks.length;
    // Fifteen ranks since 2026-11-14: the suns show the current band of five (1-5, 6-10, 11-15), and any reward this rank opens.
    const b0 = Math.floor((to - 1) / 5) * 5, band = Math.min(5, max - b0);
    const opened = (G.statRewards ? G.statRewards(t.stat) : []).filter(x => x.rank > from && x.rank <= to);
    const el = document.createElement('div');
    el.className = `g-statup${reduced.matches ? ' calm' : ''}`;
    el.setAttribute('role', 'alertdialog'); el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', `${d.name} rank up: ${d.ranks[to - 1]}`);
    el.style.setProperty('--c', d.color || 'var(--pink)');
    el.innerHTML = `<div class="g-su-band" aria-hidden="true"></div><div class="g-su-band b2" aria-hidden="true"></div>
      <div class="g-su-inner"><div class="g-su-sunbox" aria-hidden="true"><i class="g-su-burst"></i>${SUN('big')}</div>
        <div class="g-su-text"><p class="g-su-kicker">Social stat</p><p class="g-su-name">${esc(d.name)}</p><p class="g-su-up">Rank up!</p>
          <p class="g-su-rank"><s>${esc(d.ranks[from - 1] || '')}</s><span aria-hidden="true">▸</span><b>${esc(d.ranks[to - 1] || '')}</b></p>
          <p class="g-su-pips" aria-label="Rank ${to} of ${max}">${Array.from({ length: band }, (_, j) => { const k = b0 + j; return SUN(k < to ? (k >= from ? 'on new' : 'on') : ''); }).join('')}<small class="g-su-of">Rank ${to} / ${max}</small></p>${opened.map(x => `<p class="g-su-perk">✦ ${esc(x.text)}</p>`).join('')}</div></div>
      <p class="g-su-hint">${matchMedia('(hover: none)').matches ? 'Tap' : 'Click'} to continue</p>`;
    document.body.appendChild(el);
    G.sfx('femc-rankup');
    let gone = false;
    const close = () => {
      if (gone) return; gone = true;
      clearTimeout(auto); window.removeEventListener('keydown', key, true);
      el.classList.add('out'); setTimeout(() => { el.remove(); done(); }, reduced.matches ? 60 : 320);
    };
    const key = e => { if (['Enter', ' ', 'Escape'].includes(e.key)) { e.preventDefault(); e.stopPropagation(); close(); } };
    window.addEventListener('keydown', key, true);
    el.addEventListener('click', close);
    const auto = setTimeout(close, reduced.matches ? 2600 : 4800);
  }

  /* ── The scene bridge (FemcScene needs these) ── */
  const bridge = Object.assign(Object.create(G), {
    base: G.base, settings: G.settings, setSetting: G.setSetting, textDelay: G.textDelay, sfx: G.sfx,
    background: G.background, portrait: G.portrait, scale: G.scale, name: G.name, silhouette: G.silhouette, sub: G.sub,
    dateLabel: G.dateLabel, setDate: G.setDate, moodFor: G.moodFor, applyChoice: G.applyChoice, lacking: G.lacking, flag: G.flag,
    branch: G.branch, effect: G.effect, tarot: G.tarot, actCard, phoneSfx,
    // The Memories album (menu.js): every CG a live scene shows is kept in S.album.cg (a replay never calls this).
    seeCg: id => { const a = S().album ||= { v: 1 }; const list = a.cg ||= []; if (id && !list.includes(id)) { list.push(id); G.saveQuiet(); } },
    // …and every post line ({ img: 'post-…' }) in S.album.posts, picture or not yet (Nov 3 2026: the album's Runners posts).
    seePost: id => { const a = S().album ||= { v: 1 }; const list = a.posts ||= []; window.FemcSugram?.log(id); if (id && !list.includes(id)) { list.push(id); G.saveQuiet(); } }
  });
  SC.init(bridge);

  /* ── Layout ── */
  app.innerHTML = `<div class="g-stage"><div class="g-bg"></div><div class="g-stripes"></div></div>
    <header class="g-hud" hidden></header>
    <main class="g-main" id="g-main" tabindex="-1"></main>`;
  const main = $('#g-main'), hud = $('.g-hud');
  function setBg(slug, mood = '') { if (G.heldLight && G.heldLight()) mood = 'held'; const b = $('.g-bg'); // held light: Equinox Act VI (core.js)
     b.style.backgroundImage = slug ? `url("${bgUrl(slug)}")` : ''; b.className = `g-bg${mood ? ` ${mood}` : ''}`; window.FemcWeather?.field(slug ? G.seasonal(slug) : '', $('.g-stage')); }
  function show(html, cls = '') { main.className = `g-main ${cls}`; main.innerHTML = html; main.scrollTop = 0; return main; }

  function paintHud() {
    if (S().phase !== 'play') { hud.hidden = true; return; }
    hud.hidden = false;
    const i0 = G.dayInfo(), i = i0.shown ? { ...i0, ...i0.shown } : i0, c = G.D.stats.conditions[S().condition];
    const m = i.moon, moonTip = m.full ? 'Full moon tonight' : m.days != null ? `${m.name} · full moon in ${m.days} day${m.days === 1 ? '' : 's'}` : m.name;
    // P3 Reload layout (solstice-hud.css): the buttons and wallet on the left, the date box on the right with its ghost word;
    // the late slot (the Dark Hour) darkens it. Class names and text stay as they were (tests and glitch.js read them).
    const late = S().slot === 'late', when = G.slotName(S().slot, i);
    const ghost = late ? 'Dark Hour' : ({ school: 'Weekday', prologue: 'Weekday', off: 'Day Off', exam: 'Exams', trip: 'Trip' })[i.type] || 'Today';
    hud.classList.toggle('dark', late);
    hud.innerHTML = `<div class="g-hud-l"><nav class="g-menu" aria-label="Menu"><button type="button" data-ui="menu" class="g-menu-main" title="Menu (M)">Menu</button><button type="button" data-ui="phone">Phone${G.unread() ? `<em>${G.unread()}</em>` : ''}</button><button type="button" data-ui="save">Save</button><button type="button" data-ui="settings" aria-label="Settings" title="Settings"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" style="display:block;transform:skewX(14deg)"><path fill="currentColor" d="M19.4 13a7.6 7.6 0 0 0 0-2l2.1-1.6-2-3.5-2.5 1a7.4 7.4 0 0 0-1.7-1L15 3.3h-4l-.4 2.6a7.4 7.4 0 0 0-1.7 1l-2.5-1-2 3.5L6.6 11a7.6 7.6 0 0 0 0 2l-2.1 1.6 2 3.5 2.5-1a7.4 7.4 0 0 0 1.7 1l.4 2.6h4l.4-2.6a7.4 7.4 0 0 0 1.7-1l2.5 1 2-3.5zM13 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z" transform="translate(-1 0)"/></svg></button></nav>
      <div class="g-me"><span class="g-cond c-${esc(S().condition)}" style="--c:${c.color}" title="${esc(c.desc)}">${esc(c.name)}</span><span class="g-yen">${esc(G.money(S().yen))}</span></div></div>
      <div class="g-hud-day"><span class="g-hud-ghost" aria-hidden="true">${esc(ghost)}</span>
        <div class="g-hud-row"><div class="g-date"><b>${esc(i.md)}</b><small>${esc(i.day)}</small></div>
        <div class="g-sky"><button type="button" class="g-wx" data-ui="forecast" title="${esc(i.wx.name)} · forecast" aria-label="${esc(i.wx.name)}. Open the forecast">${wxIcon(i.wx)}</button><span class="g-moon" title="${esc(moonTip)}" aria-label="${esc(moonTip)}">${moonSvg(m.phase)}</span></div></div>
        <div class="g-when"><span class="g-slot">${esc(when)}</span>${i.label ? `<span class="g-label">${esc(i.label)}</span>` : ''}</div></div>`;
  }
  hud.addEventListener('click', e => {
    const b = e.target.closest('[data-ui]'); if (!b) return;
    ({ phone: () => openPhone(), forecast: () => openPhone(), menu: () => openStatus(), status: () => openStatus(), save: () => openSaves(), settings: () => openSettings() })[b.dataset.ui]?.();
  });

  /* ── Overlays ── */
  function overlay(html, cls = '', onClose) {
    const el = document.createElement('div');
    el.className = `g-overlay ${cls}`;
    el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
    el.innerHTML = `<div class="g-panel">${html}</div>`;
    // A screen's backdrop (--pic on its first element) is drawn by the panel around it: lift it up (Kat, Nov 4: the Velvet Room and shops showed none)
    const pic = el.querySelector('.g-panel > [style*="--pic"]')?.style.getPropertyValue('--pic');
    if (pic) el.style.setProperty('--pic', pic);
    document.body.appendChild(el);
    const close = () => { if (el.classList.contains('out')) return; el.classList.add('out'); document.removeEventListener('keydown', key, true); setTimeout(() => el.remove(), 220); onClose?.(); };
    const key = e => { if (e.key === 'Escape' && el === [...document.querySelectorAll('.g-overlay')].pop() && !el.dataset.locked) { e.preventDefault(); e.stopPropagation(); close(); } };
    document.addEventListener('keydown', key, true);
    el.addEventListener('click', e => { if (e.target === el && !el.dataset.locked) close(); if (e.target.closest('[data-close]')) close(); });
    setTimeout(() => el.querySelector('button, [tabindex]')?.focus({ preventScroll: true }), 30);
    return { el, close };
  }

  /* ── Date card (P3R): yesterday rolls up, today slams in ── */
  function dateCard(done) {
    if (!G.settings().dateCard) return done();
    const i0 = G.dayInfo(), i = i0.shown ? { ...i0, ...i0.shown } : i0, prev = i0.shown ? i0.shown.prev : G.dayInfo(Math.max(0, i0.d - 1)); // the true coda's days wear their world's date
    const el = document.createElement('div');
    el.className = 'g-datecard';
    el.setAttribute('role', 'status');
    const m = i.moon;
    el.innerHTML = `<div class="g-dc-band"></div><div class="g-dc-band b2"></div>
      <div class="g-dc-inner">
        <p class="g-dc-month">${i.date.toLocaleString('en', { month: 'long' }).toUpperCase()} ${i.date.getFullYear()}</p>
        <div class="g-dc-roll"><div class="g-dc-days"><span>${esc(prev.md)}<small>${esc(prev.day)}</small></span><span>${esc(i.md)}<small>${esc(i.day)}</small></span></div></div>
        <div class="g-dc-info"><span class="g-dc-wx">${wxIcon(i.wx)}<b>${esc(i.wx.name)}</b></span><span class="g-dc-moon">${moonSvg(m.phase)}<b>${esc(m.full ? 'Full Moon' : m.name)}</b></span></div>
        ${i.label ? `<p class="g-dc-label">${esc(i.label)}</p>` : ''}
      </div>`;
    document.body.appendChild(el);
    G.sfx('femc-hover');
    let gone = false;
    const go = () => { if (gone) return; gone = true; el.classList.add('out'); setTimeout(() => { el.remove(); done(); }, reduced.matches ? 0 : 380); };
    el.addEventListener('click', go);
    const key = e => { if (['Enter', ' ', 'Escape'].includes(e.key)) { e.preventDefault(); document.removeEventListener('keydown', key, true); go(); } };
    document.addEventListener('keydown', key, true);
    setTimeout(() => { document.removeEventListener('keydown', key, true); go(); }, reduced.matches ? 600 : 2300);
  }
  function actCard(act, done) {
    const el = document.createElement('div');
    el.className = 'g-actcard';
    el.innerHTML = `<div class="g-ac-inner"><p class="g-ac-num">ACT ${esc(act.numeral || '')}</p><p class="g-ac-title">${esc(act.title || '')}</p><p class="g-ac-date">${esc(G.dayInfo().md)} · ${esc(G.dayInfo().dayName)}</p><p class="g-ac-hint">click to continue</p></div>`;
    document.body.appendChild(el);
    G.sfx('femc-rankup');
    let ready = false, gone = false;
    setTimeout(() => { ready = true; }, reduced.matches ? 0 : 1600);
    const go = () => { if (!ready || gone) return; gone = true; document.removeEventListener('keydown', key, true); el.classList.add('out'); setTimeout(() => { el.remove(); done(); }, 450); };
    const key = e => { if (['Enter', ' '].includes(e.key)) { e.preventDefault(); go(); } };
    el.addEventListener('click', go);
    document.addEventListener('keydown', key, true);
  }

  /* ── Scenes with context (so a scene can be resumed after a battle handoff) ── */
  // ctx: { type: 'prologue' } | { type: 'event', id } | { type: 'op', md } | { type: 'link', id, kind, r } | { type: 'job', id } | { type: 'tartarus' }
  function sceneFor(ctx) {
    if (ctx.type === 'prologue') return { scene: window.FEMC_GAME_PROLOGUE.scene, label: 'Prologue', title: null };
    if (ctx.type === 'event') { const e = G.D.events.find(x => x.id === ctx.id); return { scene: e.scene, place: e.place, time: e.time, title: e.title, label: G.dayInfo().md, cast: e.cast, link: e.link, event: true }; }
    if (ctx.type === 'door') { const d = (G.D.flags.doorScenes || {})[ctx.key] || {}; return { scene: d.scene || [], place: d.place, time: d.time, title: d.title, label: 'Memory', event: true }; }
    if (ctx.type === 'op') return { scene: opScene(ctx.md), place: 'Iwatodai Dorm · Command Room', time: 'The Dark Hour', title: 'full moon', label: 'Operation' };
    return null;
  }
  function opScene(md) {
    const ops = G.D.cal.ops.filter(o => o.date === md);
    const lines = [{ music: 'fullmoon' }, { dark: true }, { n: 'The moon was full. Everyone knew it before anyone said so. At midnight the green came down over the city, and Mitsuru had every monitor in the command room lit before the clocks had finished stopping.' },
      { s: 'mitsuru', f: 'neutral', t: 'There it is. A large reading, and it isn’t moving. Solar, the field is yours.' }];
    ops.forEach((o, k) => lines.push({ battle: { id: o.op, op: o.op, title: o.name, desc: `${o.name}. A full-moon Shadow.`, forced: true, kind: 'operation' } }, k < ops.length - 1 ? { n: 'It wasn’t over. Fuuka’s voice came through, tight and quick: a second reading, close.' } : { n: 'Then it was quiet, and the green drained out of the sky the way it always did, all at once and like it had never been there, and they walked home through a city that would never know.' }));
    lines.push({ dark: false });
    return lines;
  }
  function playCtx(ctx, opts = {}, resume) {
    const sc = sceneFor(ctx);
    return SC.play({
      scene: sc.scene, place: sc.place, time: sc.time, title: resume ? null : sc.title, label: sc.label, music: opts.music, resume, link: sc.link, event: sc.event,
      onBattle: (battle, snap, cont) => battleCard(battle, { ctx, snap }, cont),
      onDone: r => { S().pending = null; G.save(); opts.onDone?.(r); }
    });
  }

  /* ── Battle handoff: fights run in this page (the Dark Hour layer below). With ?debug=1 a card offers Simulate as well. ── */
  // cont: the live scene's "carry on" (the scene player waits underneath the battle); null after a reload.
  let liveCont = null;
  function goBattle(kind, req, resumeInfo, cont) {
    S().pending = resumeInfo ? { ctx: resumeInfo.ctx, snap: resumeInfo.snap, music: SC.Music.mood() } : { ctx: { type: kind }, snap: null, music: SC.Music.mood() };
    G.makeHandoff(kind, req);
    G.save();
    liveCont = cont || null;
    openBattle();
  }
  function battleCard(battle, resumeInfo, cont, kind) {
    // A story fight written as kind 'story' (Equinox Act VI packets) is a scripted fight under its id (battle.js hoScripted → D.scripts).
    if (battle && battle.kind === 'story') battle = Object.assign({}, battle, { kind: 'scripted', script: battle.script || battle.id });
    kind = kind || battle.kind || (battle.script ? 'scripted' : battle.op ? 'operation' : 'tartarus');
    const title = battle.title || (kind === 'tartarus' ? DG.name : battle.op ? 'Full Moon Operation' : 'Battle');
    const req = { op: battle.op, ops: battle.ops, script: battle.script, segment: battle.segment, title, desc: battle.desc, notes: battle.notes || null, forced: battle.forced !== false && kind !== 'tartarus', party: battle.party, epi: battle.epi || null, trial: battle.trial || null };
    const seg1 = battle.script && battle.segment === 1;
    // The Dark Hour transition carries the fight's title.
    if (!DEBUG) return goBattle(kind, req, resumeInfo, cont);
    const o = overlay(`<div class="g-battle">
        <p class="g-kicker">${kind === 'tartarus' ? 'The Dark Hour' : 'Battle'} · debug</p>
        <h2>Battle<small>${esc(title)}</small></h2>
        <p class="g-battle-desc">${esc(battle.desc || '')}</p>
        <p class="g-battle-note">Debug: simulate the result here, or fight it.</p>
        <div class="g-row"><button type="button" class="g-btn pink" data-b="go">Fight ▸</button><button type="button" class="g-btn" data-b="sim">${seg1 ? 'Simulate (until the Evoker)' : 'Simulate win'}</button>
        ${kind === 'tartarus' || !req.forced ? '<button type="button" class="g-btn" data-b="lose">Simulate retreat</button>' : ''}</div></div>`, 'g-battle-ov');
    o.el.dataset.locked = '1';
    let used = false;
    o.el.addEventListener('click', e => {
      const b = e.target.closest('[data-b]'); if (!b || used) return;
      used = true;
      o.close();
      if (b.dataset.b === 'go') return goBattle(kind, req, resumeInfo, cont);
      const h = G.makeHandoff(kind, req);
      const r = G.simulate(h, b.dataset.b === 'lose' ? 'retreat' : (seg1 ? 'interrupt' : 'win'));
      if (seg1) r.outcome = 'interrupt';
      const sum = G.applyResult(h, r);
      G.clearHandoff();
      resultsCard(h, sum, () => cont(sum));
    });
  }

  /* ── The Dark Hour layer: the transition in, the battle frame, the bridge, the fade back ── */
  let dh = null; // { el, frame, h, cont, ready, timeOk, revealed, leaving }
  // A glass-break sting (Web Audio; quiet when sound effects are off).
  function shatterSfx() {
    const st = G.settings();
    if (!st.sfx || localStorage.getItem('kg-femc-sound') === 'off') return;
    try {
      const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
      const c = shatterSfx.ctx || (shatterSfx.ctx = new C()); if (c.state === 'suspended') c.resume().catch(() => {});
      const out = c.createGain(); out.gain.value = Math.max(0, Math.min(1, (st.sfxVol ?? 100) / 100)) * 0.8; out.connect(c.destination);
      const t = c.currentTime;
      const noise = (d, f, v, at) => { const n = Math.floor(c.sampleRate * d), b = c.createBuffer(1, n, c.sampleRate), ch = b.getChannelData(0); for (let i = 0; i < n; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / n); const s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain(); s.buffer = b; fl.type = 'bandpass'; fl.frequency.value = f; g.gain.value = v; s.connect(fl).connect(g).connect(out); s.start(t + at); };
      const tone = (f, d, v, at, to) => { const o = c.createOscillator(), g = c.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(f, t + at); if (to) o.frequency.exponentialRampToValueAtTime(to, t + at + d); g.gain.setValueAtTime(v, t + at); g.gain.exponentialRampToValueAtTime(0.0001, t + at + d); o.connect(g).connect(out); o.start(t + at); o.stop(t + at + d + 0.03); };
      tone(90, 0.5, 0.35, 0, 38); noise(0.35, 5200, 0.32, 0.38); [0.4, 0.45, 0.52, 0.6, 0.7].forEach((at, i) => tone(3600 + i * 420, 0.08, 0.04, at, 2600));
    } catch (e) {}
  }
  function shardsHtml() {
    // Glass pieces from the centre outward: each a full-screen layer clipped to one wedge, flying off on its own vector.
    const n = 14, out = [];
    for (let k = 0; k < n; k++) {
      const a0 = (k / n) * Math.PI * 2, a1 = ((k + 1) / n) * Math.PI * 2, r = 150, cx = 50 + Math.cos(a0 * 3) * 3, cy = 48 + Math.sin(a0 * 2) * 3;
      const p = [[cx, cy], [50 + Math.cos(a0) * r, 50 + Math.sin(a0) * r], [50 + Math.cos(a1) * r, 50 + Math.sin(a1) * r]].map(([x, y]) => `${x.toFixed(1)}% ${y.toFixed(1)}%`).join(',');
      const m = (a0 + a1) / 2;
      out.push(`<i style="clip-path:polygon(${p});--x:${(Math.cos(m) * 60).toFixed(1)}vw;--y:${(Math.sin(m) * 60).toFixed(1)}vh;--r:${((k * 53) % 70) - 35}deg;--d:${((k * 7) % 5) * 0.025}s"></i>`);
    }
    return out.join('');
  }
  function openBattle() {
    const h = S().handoff;
    if (!h || dh) return;
    const R = h.request || {}, kind = h.kind;
    const kicker = kind === 'trial' ? 'The Velvet Room · Velvet Trial' : kind === 'operation' || (R.op && kind !== 'tartarus') ? 'Full Moon · The Dark Hour' : 'The Dark Hour';
    const title = R.title || (kind === 'tartarus' ? DG.name : 'Battle');
    // Loading stills by fight type (batch 66): a Tartarus night shows Tartarus over the gate (loading-1); every other fight
    // (full-moon operations and story fights) shows the dorm lounge at midnight (loading-2). An epilogue world's fights show
    // that world at midnight (Kat's loading-<world> stills, Oct 31 2026).
    const ew = G.world?.(), still = kind === 'tartarus' ? 'loading-1' : ['runners', 'strangers', 'hoax', 'stay'].includes(ew) ? `loading-${ew}` : 'loading-2';
    // Another game's own stills (FEMC_GAME_CONFIG.loading(kind, request) → a path under the site root, or nothing for the above;
    // Equinox art batch 1). Unset (Solstice): unchanged.
    const stillSrc = (window.FEMC_GAME_CONFIG || {}).loading?.(kind, R) || `assets/femc/title/${still}.webp`;
    document.querySelectorAll('.g-overlay').forEach(x => x.remove());
    SC.Music.duck(true);
    window.FemcWeather?.pause(true);
    const el = document.createElement('div');
    el.className = `g-dh${reduced.matches ? ' calm' : ''}`;
    el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', title);
    el.innerHTML = `<div class="g-dh-frame"></div>
      <div class="g-dh-fx" aria-hidden="true"><div class="g-dh-wash"></div><div class="g-dh-black"></div><div class="g-dh-still" style="background-image:url('${G.base}${stillSrc}')"></div><div class="g-dh-glass">${shardsHtml()}</div>
        <svg class="g-dh-cracks" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M50 48 L8 6 M50 48 L92 10 M50 48 L97 60 M50 48 L70 98 M50 48 L22 96 M50 48 L2 58 M50 48 L60 2 M30 27 L41 22 M74 30 L68 22 M74 55 L80 46 M38 72 L30 66 M18 52 L22 44" /></svg>
        <div class="g-dh-title"><small>${esc(kicker)}</small><b>${esc(title)}</b>${h.date ? `<span>${esc(h.date.md)} · ${esc(h.date.weekday || '')}</span>` : ''}</div></div>
      <p class="g-dh-wait" aria-live="polite"></p>`;
    document.body.appendChild(el);
    document.documentElement.classList.add('g-in-battle');
    const st = dh = { el, h, cont: liveCont, ready: false, timeOk: false, revealed: false, leaving: false, frame: null };
    liveCont = null;
    requestAnimationFrame(() => el.classList.add('go'));
    setTimeout(() => { if (dh === st && !reduced.matches) shatterSfx(); }, 330);
    setTimeout(() => {
      if (dh !== st) return;
      const f = document.createElement('iframe');
      f.className = 'g-dh-iframe'; f.title = title; f.setAttribute('allow', 'autoplay; gamepad; fullscreen');
      f.src = battleSrc();
      el.querySelector('.g-dh-frame').appendChild(f);
      st.frame = f;
    }, reduced.matches ? 0 : 420);
    setTimeout(() => { st.timeOk = true; reveal(st); }, reduced.matches ? 250 : 2500);
    // If the frame is slow to report in, say so; it still opens on its own once it's up.
    setTimeout(() => { if (dh === st && !st.revealed) el.querySelector('.g-dh-wait').textContent = 'Loading the Dark Hour…'; }, 6000);
  }
  function reveal(st) {
    if (dh !== st || st.revealed || !st.ready || !st.timeOk) return;
    st.revealed = true;
    st.el.classList.add('live');
    setTimeout(() => { try { st.frame?.contentWindow?.focus(); } catch (e) {} }, 60);
  }
  // The battle is over (result: the contract's `result`, or null when the frame had nothing to fight): fade back.
  function leaveBattle(result) {
    const st = dh;
    if (!st || st.leaving) return;
    st.leaving = true;
    if (result) G.finishHandoff(JSON.parse(JSON.stringify(result)));
    else if (S().handoff && S().handoff.status === 'pending') { G.clearHandoff(); }
    st.el.classList.add('out');
    setTimeout(() => {
      st.frame?.remove();
      st.el.classList.add('gone');
      document.documentElement.classList.remove('g-in-battle');
      dh = null;
      window.FemcWeather?.pause(false);
      setTimeout(() => st.el.remove(), 650);
      afterBattle(st.cont);
    }, reduced.matches ? 60 : 560);
  }
  // Apply a finished fight, show the results card, then go on: the live scene's next line, or the saved snapshot.
  function afterBattle(cont) {
    const h = S().handoff;
    SC.Music.duck(false);
    if (!h || h.status !== 'done' || !h.result) { if (h && h.status !== 'pending') G.clearHandoff(); return cont ? cont({}) : (S().pending ? resumePending() : run()); }
    const sum = G.applyResult(h, h.result);
    G.clearHandoff();
    resultsCard(h, sum, () => {
      if (cont) { if (!S().pending?.snap) { S().pending = null; G.save(); } return cont(sum); }
      resumePending(sum);
    });
  }
  // On load / Continue: a fight in progress opens again; a finished one that wasn't applied yet is applied now.
  function resumeHandoff() {
    const h = S().handoff;
    hud.hidden = true;
    if (h.status === 'done') { show('', 'is-scene'); return afterBattle(null); }
    show('', 'is-scene');
    openBattle();
  }
  window.FemcBridge = {
    handoff: () => (S().handoff ? JSON.parse(JSON.stringify(S().handoff)) : null),
    battleSave: () => (S().battleSave ? JSON.parse(JSON.stringify(S().battleSave)) : null),
    carry: () => (S().battleCarry ? JSON.parse(JSON.stringify(S().battleCarry)) : null),
    saveBattle: b => { if (b && typeof b === 'object') G.setBattleSave(JSON.parse(JSON.stringify(b))); },
    settings: () => ({ ...G.settings() }),
    setSettings: p => { if (p && typeof p === 'object') { G.setSettings(JSON.parse(JSON.stringify(p))); SC.Music.volume(); } },
    openSettings: (onClose, startKey) => openSettings({ inBattle: true, onClose, startKey }),
    closeSettings: () => settingsPanel?.close(),
    // The field menu over the fight (menu.js header: opts). Returns false when it couldn't open (the frame carries on).
    openMenu: (tab, opts = {}) => {
      if (!window.FemcMenu) return false;
      const ok = window.FemcMenu.open(tab, { ...opts, inBattle: true, onClose: () => { setTimeout(() => { try { dh?.frame?.contentWindow?.focus(); } catch (e) {} }, 30); opts.onClose?.(); } });
      return ok !== false;
    },
    closeMenu: () => window.FemcMenu?.close(),
    key: () => {},
    ready: () => { if (dh) { dh.ready = true; reveal(dh); } },
    finish: result => leaveBattle(result || null)
  };
  // The night's report after the battle's own results: the same look as the battle's results screen.
  function resultsCard(h, sum, done) {
    if (h.kind === 'trial' && window.FemcTrials) return window.FemcTrials.results(h, sum, done);
    if (h.kind === 'scripted' && !sum.fragments.length) { done(); return; }
    const exp = Object.entries(sum.exp || {});
    const lv = h.result?.levels || {};
    const opName = id => G.D.battle.ops?.find(o => o.id === id)?.name || G.D.cal.ops.find(o => o.op === id)?.name || id;
    const word = sum.outcome === 'win' ? (h.kind === 'tartarus' ? 'Back safe' : 'Victory') : sum.outcome === 'interrupt' ? 'Interrupted' : sum.outcome === 'lose' ? 'Defeated' : 'Retreated';
    const o = overlay(`<div class="g-results">
      <p class="g-kicker">${esc(h.date?.md || '')} · ${h.kind === 'tartarus' ? `Back from ${DG.from}` : 'The Dark Hour'}${sum.simulated ? ' · simulated' : ''}</p>
      <h2 class="g-res-word">${esc(word)}<small>Results</small></h2>
      ${exp.length ? `<ul class="g-exp">${exp.map(([m, x]) => `<li><b>${esc(G.name(m))}${lv[m] ? `<small>Lv ${lv[m]}</small>` : ''}</b><span>+${x} EXP</span></li>`).join('')}</ul>` : ''}
      <ul class="g-gains">${sum.yen ? `<li class="yen">${sum.yen > 0 ? '+' : '−'}¥${Math.abs(sum.yen).toLocaleString()}</li>` : ''}${sum.items.map(([k, n]) => `<li>${esc(G.D.battle.items?.[k]?.name || k)} ${n > 0 ? `×${n}` : `used ×${-n}`}</li>`).join('')}${sum.bosses.length ? `<li class="boss">Cleared: ${sum.bosses.map(b => esc(opName(b))).join(', ')}</li>` : ''}${sum.fragments.map(f => `<li class="frag">Memory fragment: ${esc(G.fragmentInfo(f).title)}</li>`).join('')}${h.kind === 'tartarus' && S().tartarus.maxFloor ? `<li>Best floor: ${S().tartarus.maxFloor}F</li>` : ''}</ul>
      <div class="g-row"><button type="button" class="g-btn pink" data-close>Continue ▸</button></div></div>`, 'g-results-ov', done);
    return o;
  }
  // sum: the fight's results, when this comes straight after one (the epilogue reads how a half-present fight ended).
  function resumePending(sum) {
    const p = S().pending;
    if (!p) return run();
    // The epilogue's scenes live in its world (epilogue.js resume rebuilds them; batch 6).
    if (S().epi && window.FemcEpilogue) return window.FemcEpilogue.resume(p, sum || null);
    if (p.snap) { if (p.music) SC.Music.set(p.music); return playCtx(p.ctx, { onDone: () => afterCtx(p.ctx) }, p.snap); }
    S().pending = null;
    if (p.ctx.type === 'trial') { G.save(); run(); return window.FemcTrials?.reopen(); }
    if (p.ctx.type === 'tartarus') { S().spent[`${S().day}-evening`] = 'tartarus'; G.save(); return advance(); }
    run();
  }
  function afterCtx(ctx) {
    if (ctx.type === 'prologue') return endPrologue();
    if (ctx.type === 'door') { G.markDoor(ctx.key); return run(); }
    if (ctx.type === 'event') { G.markEvent(ctx.id); return afterEvent(ctx.id); }
    if (ctx.type === 'op') { const i = G.dayInfo(); i.ops.forEach(o => { S().flags[`op-${o.op}`] = true; }); S().spent[`${S().day}-evening`] = 'op'; G.save(); return advance(); }
    run();
  }
  function afterEvent(id) {
    const e = G.D.events.find(x => x.id === id);
    if (e && (G.hasBattle(e.scene) || e.slot === 'darkhour' || e.consumes)) { S().spent[`${S().day}-${S().slot}`] = `ev:${id}`; G.save(); return advance(); }
    run();
  }

  /* ── The loop ── */
  let cardDay = null;
  function advance() { const r = G.nextSlot(); if (r.end) return endScreen(); run(); }
  function run() {
    flushToasts();
    if (document.querySelector('.gs:not(.out)')) return;
    const s = S();
    if (s.phase === 'title' || !s.started) return titleScreen();
    if (dh) return;
    // The epilogue's world loads before a fight left mid-way is picked up, so the scene after it can be rebuilt (batch 6).
    if (s.epi && window.FemcEpilogue && !window.FemcEpilogue.ensure()) return window.FemcEpilogue.run();
    if (s.handoff) return resumeHandoff();
    if (s.phase === 'prologue') return startPrologue();
    // The epilogue (epilogue.js) runs its own days in its world; a save without S.epi never gets here.
    if (s.epi) return window.FemcEpilogue ? window.FemcEpilogue.run() : titleScreen();
    paintHud();
    if (s.pending) return resumePending();
    // The bad ending (route-bad) or a scene's { end } stops the calendar: on to the last night.
    if (G.endingDue()) { G.jumpToEnd(); cardDay = S().day; }
    const info = G.dayInfo();
    if (s.slot === 'early' && cardDay !== s.day) { cardDay = s.day; show('', 'is-card'); return dateCard(run); }
    const due = G.dueEvent();
    if (due) return playDue(due);
    // A trip with a day plan (data/yakushima.js): its own scenes and picks instead of school, Go Out and the dorm.
    if (info.type === 'trip') return tripSlot(info);
    // Holiday invitations (a link's `holidays`) wait for their slot: spend the day with someone, or make your own plans.
    const hol = G.holidayDue();
    if (hol) return holidayPicker(hol, info);
    // Plans made by text this morning (core.js answerDayInvite): the time together starts now, +1 ♪ for keeping them.
    const booked = G.bookedDue();
    if (booked) { G.clearBooked(); return playLink(booked, false, null, { bonus: 1 }); }
    const daily = G.dailyLife();
    if (daily) return playDailyLife(daily, info);
    // A crush moment (core.js crushes, data/crush*.js): plays the same way, in a slot no routine took.
    const crush = G.crushDue();
    if (crush) return playDailyLife(crush, info);
    switch (s.slot) {
      case 'early': return earlyMorning(info);
      case 'morning': return info.exam ? examSession(info) : classPeriod('morning', info);
      case 'lunch': return lunch(info);
      case 'afternoon': return info.exam ? segment({ slot: 'afternoon', bg: 'gekkoukan-classroom-day', text: 'The afternoon was a blur of answer keys being passed back and forth and people comparing what they wrote, which never helped anyone.' }) : classPeriod('afternoon', info);
      case 'after': return G.freeSlotSpent('after') ? advance() : goOut('after');
      case 'evening': return G.freeSlotSpent('evening') ? advance() : evening(info);
      case 'late': { const ln = G.lateNightDue(); return ln ? playLateNight(ln) : lateNight(info); }
      default: return advance();
    }
  }
  function playDailyLife(e, info) {
    const slot = S().slot;
    return SC.play({ ...e, scene: [{ bg: e.bg }, ...e.scene], label: e.label || 'Everyday life', onDone: () => {
      G.finishDailyLife(e.id);
      if (slot === 'evening') return evening(info);
      if (slot === 'after') return G.freeSlotSpent('after') ? advance() : goOut('after');
      const exam = slot === 'early' && G.D.cal.exams.find(x => x.results === info.md);
      if (exam) return resultsBoard(exam.id, advance);
      advance();
    } });
  }
  function playDue(due) {
    if (due.kind === 'event') { S().pending = null; return playCtx({ type: 'event', id: due.ev.id }, { onDone: () => { G.markEvent(due.ev.id); afterEvent(due.ev.id); } }); }
    if (due.kind === 'link') return playLink(due.link, true);
    if (due.kind === 'op') return playCtx({ type: 'op', md: G.dayInfo().md }, { onDone: () => afterCtx({ type: 'op' }) });
    if (due.kind === 'christmas') return christmasEve();
    if (due.kind === 'door') return playCtx({ type: 'door', key: due.key }, { onDone: () => { G.markDoor(due.key); run(); } });
    if (due.kind === 'farewell') return SC.play({ scene: G.farewellScene(due.link), place: G.linkPlace(due.link), time: 'Early Morning', label: due.link.short, link: due.link.id, onDone: () => run() });
  }

  /* ── Holidays: who texted an invitation this morning (core.js holidays). Pick one and the day is theirs (their holiday
     scene, the only chance at it this playthrough), or make your own plans and go out as usual. ── */
  function holidayPicker(hol, info) {
    const slot = S().slot, night = slot === 'evening';
    setBg(night ? 'iwatodaidorm-livingroom-night' : 'solar-dormroom-day', night ? 'night' : '');
    screenMusic(night ? 'dorm' : 'after');
    const label = info.holiday || info.label || 'A day off';
    show(`<section class="g-dorm g-holiday"><div class="g-map-head"><p class="g-kicker">${esc(info.md)} · ${esc(label)}</p><h1>${night ? 'Plans tonight?' : 'Holiday plans'}</h1>
      <p class="g-map-sub">Your phone went off ${night ? 'all afternoon' : 'before breakfast'}. A day like this only comes once.</p></div>
      <div class="g-nights">${hol.links.map(l => { const pic = G.portrait(l.id, 'happy'), h = l.holidays[hol.md]; return `<button type="button" class="g-night who" data-h="${l.id}">${pic ? `<i class="g-xmas-pic"><img src="${pic}" alt=""></i>` : ''}<b>${esc(l.short)}</b><small>“${esc(h.ask)}”</small></button>`; }).join('')}
        <button type="button" class="g-night" data-h="none"><b>Make your own plans</b><small>${night ? 'Stay in, or go out on your own.' : 'Go out on your own today.'}</small></button></div></section>`, 'is-dorm');
    main.querySelector('[data-h]')?.focus({ preventScroll: true });
    main.querySelectorAll('[data-h]').forEach(b => b.addEventListener('click', () => {
      G.sfx('femc-click');
      if (b.dataset.h === 'none') { G.declineHolidays(); return run(); }
      const id = b.dataset.h, e = G.acceptHoliday(id);
      SC.play({ scene: [...(e.bg ? [{ bg: e.bg }] : []), ...e.scene], place: e.place, time: e.time, music: e.music || null, title: e.title, label: `${e.link.short} · ${label}`, link: id,
        onDone: res => { G.finishHoliday(id, res.gained || 0); advance(); } });
    }));
  }

  /* ── Late nights (core.js lateNights): instead of the plain bedtime line, now and then, someone. ── */
  function playLateNight(ln) {
    const { link: l, e } = ln;
    SC.play({ scene: [...(e.bg ? [{ bg: e.bg }] : []), ...e.scene], place: e.place, time: e.time || 'Late Night', music: e.music || 'night', label: `${l.short} · Late night`, link: l.id,
      onDone: res => { G.finishLateNight(e.id, res.gained || 0); const r = G.sleep(); if (r.end) return endScreen(); run(); } });
  }

  /* ── A trip's day plan (data/yakushima.js): a scene for the slot, or a pick of who to spend it with. ── */
  function tripSlot(info) {
    const slot = S().slot, plan = G.tripPlan();
    if (!plan) {
      if (slot === 'early') return earlyMorning(info);
      if (slot === 'late') return lateNight(info);
      return advance();
    }
    screenMusic('after');
    const done = (pick, who, gained) => { G.finishTrip(plan.key, pick, who, gained); if (slot === 'late') { const r = G.sleep(); if (r.end) return endScreen(); return run(); } advance(); };
    const playIt = (e, pick, who) => SC.play({ scene: [...(e.bg ? [{ bg: e.bg }] : []), ...(e.scene || [])], place: e.place || plan.place || info.trip.place, time: e.time || plan.time || G.slotName(slot, info), music: e.music || plan.music || 'trip', title: e.title || null, label: info.trip.place, link: who || null,
      onDone: res => done(pick, who, res.gained || 0) });
    if (!plan.options) return playIt(plan, true, plan.who || null);
    setBg(plan.bg || 'yakushima-beach');
    show(`<section class="g-dorm g-trip"><div class="g-map-head"><p class="g-kicker">${esc(info.md)} · ${esc(info.trip.place)} · ${esc(G.slotName(slot, info))}</p><h1>${esc(plan.prompt || 'Who will you spend it with?')}</h1>
      <p class="g-map-sub">${esc(plan.sub || 'The island is big, and the day is short.')}</p></div>
      <div class="g-nights">${plan.options.map(o => { const pic = o.who ? G.portrait(o.who, 'happy') : null; return `<button type="button" class="g-night${o.who ? ' who' : ''}" data-o="${esc(o.id)}">${pic ? `<i class="g-xmas-pic"><img src="${pic}" alt=""></i>` : ''}<b>${esc(o.label)}</b><small>${esc(o.sub || '')}</small></button>`; }).join('')}</div></section>`, 'is-dorm');
    main.querySelector('[data-o]')?.focus({ preventScroll: true });
    main.querySelectorAll('[data-o]').forEach(b => b.addEventListener('click', () => { G.sfx('femc-click'); const o = plan.options.find(x => x.id === b.dataset.o); playIt(o, o.id, o.who || null); }));
  }

  /* ── Christmas Eve (P3P): who will you spend it with? ── */
  function christmasEve() {
    const opts = G.christmasOptions();
    const alone = () => SC.play({ scene: [{ n: 'Christmas Eve. The lounge had a paper tree, a cake that leaned, and a CD that skipped, and Solar spent the evening there with whoever wandered through, which was most of them, and that was its own kind of present.' }], place: 'Iwatodai Dorm · Lounge', time: 'Evening', music: 'tender', onDone: () => advance() });
    if (!opts.length) { G.pickChristmas(null); return alone(); }
    setBg('iwatodaidorm-livingroom-night');
    screenMusic('dorm');
    show(`<section class="g-dorm g-xmas"><div class="g-map-head"><p class="g-kicker">12/24 · Christmas Eve</p><h1>Who will you spend Christmas Eve with?</h1>
      <p class="g-map-sub">Snow on the windows. Your phone has been buzzing all afternoon.</p></div>
      <div class="g-nights">${opts.map(l => { const pic = G.portrait(l.id, 'happy'); return `<button type="button" class="g-night who" data-x="${l.id}">${pic ? `<i class="g-xmas-pic"><img src="${pic}" alt=""></i>` : ''}<b>${esc(l.short)}</b><small>${esc(l.arcana)}</small></button>`; }).join('')}
        <button type="button" class="g-night" data-x="alone"><b>Spend it alone</b><small>Stay in. The lounge is warm.</small></button></div></section>`, 'is-dorm');
    main.querySelector('[data-x]')?.focus({ preventScroll: true });
    main.querySelectorAll('[data-x]').forEach(b => b.addEventListener('click', () => {
      const l = G.pickChristmas(b.dataset.x === 'alone' ? null : b.dataset.x);
      G.sfx('femc-click');
      if (!l) return alone();
      const c = l.christmas;
      SC.play({ scene: c.scene || [], place: c.place || G.linkPlace(l), time: c.time || 'Evening', music: c.music || 'tender', title: 'Christmas Eve', label: l.short, link: l.id, onDone: () => advance() });
    }));
  }

  /* ── Title ── */
  /* The logo (assets/femc/title/solstice-logo.svg) is inlined so game.css can switch it to its dark variant (class sl-dark)
     and animate its parts: the wipe in, the sun-moon O's shimmer. Fetched once; until it arrives (or if it can't be, as on
     file://) the h1 shows a plain text title. */
  // The game's name for the credits (FEMC_GAME_CONFIG.title; Solstice when unset).
  const GAME_NAME = G.CFG.title?.name || 'Persona 3: Solstice', GAME_TAG = G.CFG.title?.tagline || 'Every Universe';
  let logoSvg = null;
  const logoLoad = fetch(`${G.base}assets/femc/title/solstice-logo.svg?v=1`).then(r => r.ok ? r.text() : '').catch(() => '').then(t => (logoSvg = t));
  function putLogo(h) {
    if (!h) return;
    const put = t => {
      if (!h.isConnected) return;
      if (!/^\s*<svg[\s>]/.test(t || '')) { h.classList.add('is-text'); return; }
      h.insertAdjacentHTML('afterbegin', t.replace('class="sl-logo"', 'class="sl-logo sl-dark" aria-hidden="true" focusable="false"').replace(/<title[^>]*>.*?<\/title>/, ''));
      h.classList.add('is-svg');
    };
    if (logoSvg !== null) put(logoSvg); else logoLoad.then(put);
  }
  const autoLine = () => { let x = null; try { x = G.slotInfo(JSON.parse(localStorage.getItem(G.KEY))); } catch (e) {} return x ? `${x.epi ? `Epilogue · ${x.epi} · ` : ''}${x.md} ${x.day} · ${x.slot}${x.lv ? ` · Lv ${x.lv}` : ''}${x.fight ? ' · in the Dark Hour' : ''}` : ''; };
  /* The title: Burn My Dread (places.js `opening`), the key art breathing (and leaning with the mouse), a moonlight sheen,
     glass shards and moon dust drifting, the menu sliding in. The first visit of a page load opens on a P3-style "Press any
     key / Tap to start" (browsers keep music locked until a key or a tap, so this is when the song starts). The menu is in
     the page under it all along, so its buttons work straight away too. Moving the cursor ticks, choosing clicks, and New
     Game / Continue wipe out to the game. Reduced motion: no drift, no lean, no wipe; the key art holds still. */
  let titleWoke = false;
  function titleFx(box) {
    if (!box || reduced.matches) return;
    const phone = innerWidth < 700, R = (a, b) => (a + Math.random() * (b - a)).toFixed(2);
    let h = '';
    for (let i = 0; i < (phone ? 8 : 13); i++) h += `<i class="sh" style="--x:${R(0, 100)}%;--s:${R(6, 14)}px;--d:${R(16, 28)}s;--l:-${R(0, 28)}s;--dx:${R(-110, 40)}px;--r:${R(-300, 300)}deg;--o:${R(0.35, 0.8)}"></i>`;
    for (let i = 0; i < (phone ? 10 : 16); i++) h += `<i class="du" style="--x:${R(0, 100)}%;--s:${R(1.5, 3.6)}px;--d:${R(11, 22)}s;--l:-${R(0, 22)}s;--dx:${R(-50, 50)}px;--o:${R(0.4, 0.9)}"></i>`;
    box.innerHTML = h;
  }
  function titleScreen() {
    // Another game on this engine may bring its own title (FEMC_GAME_CONFIG.titleScreen: Equinox goes back to its Equilux page).
    if (typeof G.CFG.titleScreen === 'function') { hud.hidden = true; return G.CFG.titleScreen(); }
    hud.hidden = true;
    setBg(null);
    screenMusic('opening');
    const has = G.hasSave();
    const splash = !titleWoke && !navigator.userActivation?.hasBeenActive;
    const tap = matchMedia('(hover: none)').matches;
    show(`<section class="g-title${splash ? ' is-splash' : ''}">
      <div class="g-title-stage"><img class="g-title-art" src="${G.base}assets/femc/title/cover.webp?v=2" alt=""></div>
      <div class="g-title-moon" aria-hidden="true"></div><div class="g-title-fx" aria-hidden="true"></div>
      <div class="g-title-copy"><h1 class="g-logo" aria-label="Persona 3: Solstice"><span class="g-logo-text" aria-hidden="true">Solstice<small>Persona 3 · Every Universe</small></span></h1>
      <button type="button" class="g-title-press">${tap ? 'Tap to start' : 'Press any key'}</button>
      <div class="g-title-menu" role="menu">${has ? '<button type="button" role="menuitem" data-t="continue"><span class="g-tm-t">Continue</span></button>' : ''}<button type="button" role="menuitem" data-t="new"><span class="g-tm-t">New Game</span></button><button type="button" role="menuitem" data-t="load"><span class="g-tm-t">Load</span></button><button type="button" role="menuitem" data-t="extras"><span class="g-tm-t">Extras</span></button><button type="button" role="menuitem" data-t="settings"><span class="g-tm-t">Settings</span></button></div>
      <p class="g-title-foot">${has ? `Autosave · ${esc(autoLine())}` : 'No save yet'}</p></div>
      <a class="g-title-practice" href="femc-battle.html?practice=1" title="Practice mode: the battle game on its own, with its own save">Practice</a></section>`, 'is-title');
    const sec = main.querySelector('.g-title'), items = [...sec.querySelectorAll('.g-title-menu button')];
    let leaving = false;
    putLogo(main.querySelector('.g-logo'));
    titleFx(sec.querySelector('.g-title-fx'));
    window.FemcEpiSim?.title(sec); // the Epilogues link beside Practice (episim.js; it also ends a sim that came back here)
    // The cursor: one lit item, by mouse or keys (the arrow keys already tick, in navKeys).
    const light = b => items.forEach(x => x.classList.toggle('is-on', x === b));
    items.forEach(b => {
      b.addEventListener('focus', () => light(b));
      b.addEventListener('pointerenter', e => { if (e.pointerType !== 'mouse' || leaving || b.classList.contains('is-on')) return; b.focus({ preventScroll: true }); G.sfx('femc-hover'); });
    });
    const firstItem = () => { if (sec.isConnected && !leaving) items[0]?.focus({ preventScroll: true }); };
    // Press start.
    const onKey = e => {
      if (!sec.isConnected || !sec.classList.contains('is-splash')) return document.removeEventListener('keydown', onKey, true);
      if (topLayer() || e.metaKey || e.ctrlKey || e.altKey || ['Shift', 'Control', 'Alt', 'Meta', 'Tab', 'CapsLock'].includes(e.key)) return;
      e.preventDefault(); e.stopPropagation(); wake();
    };
    function wake() {
      titleWoke = true;
      if (!sec.classList.contains('is-splash')) return;
      document.removeEventListener('keydown', onKey, true);
      sec.classList.remove('is-splash');
      G.sfx('femc-on');
      screenMusic('opening');
      setTimeout(firstItem, 0);
    }
    if (splash) {
      document.addEventListener('keydown', onKey, true);
      sec.querySelector('.g-title-press').focus({ preventScroll: true });
      sec.addEventListener('click', e => { if (sec.classList.contains('is-splash') && !e.target.closest('[data-t], a')) { e.preventDefault(); wake(); } });
    } else firstItem();
    // The key art leans a little with the mouse (desktop only).
    if (!reduced.matches && matchMedia('(hover: hover) and (pointer: fine)').matches) {
      let raf = 0, px = 0, py = 0;
      sec.addEventListener('pointermove', e => {
        px = e.clientX / innerWidth - 0.5; py = e.clientY / innerHeight - 0.5;
        if (!raf) raf = requestAnimationFrame(() => { raf = 0; sec.style.setProperty('--px', px.toFixed(3)); sec.style.setProperty('--py', py.toFixed(3)); });
      });
    }
    // New Game / Continue wipe out to the game.
    const leave = (b, go) => {
      if (leaving) return;
      titleWoke = true;
      if (reduced.matches) return go();
      leaving = true;
      b?.classList.add('is-go');
      sec.classList.add('is-leaving');
      setTimeout(() => { if (sec.isConnected) go(); }, 560);
    };
    items.forEach(b => b.addEventListener('click', () => {
      const t = b.dataset.t;
      if (leaving) return;
      titleWoke = true; sec.classList.remove('is-splash');
      G.sfx('femc-click');
      if (t === 'continue') leave(b, () => { if (S().phase === 'title') S().phase = 'play'; G.save(); cardDay = null; run(); });
      if (t === 'new') {
        if (has) {
          const o = overlay(`<h2>New game?</h2><p>This replaces the autosave. Your three save slots stay.</p><div class="g-row"><button type="button" class="g-btn pink" data-y>Start over</button><button type="button" class="g-btn" data-close>Cancel</button></div>`);
          o.el.querySelector('[data-y]').addEventListener('click', () => { o.close(); leave(b, () => { G.newGame(); run(); }); });
        } else leave(b, () => { G.newGame(); run(); });
      }
      if (t === 'load') openSaves(true);
      // Extras: the Memories album and the Theater for the autosave's playthrough (menu.js; read only, nothing is saved).
      if (t === 'extras') window.FemcMenu?.extras(() => b.isConnected && b.focus({ preventScroll: true }));
      if (t === 'settings') openSettings();
    }));
  }

  /* ── Prologue ── */
  function startPrologue() {
    hud.hidden = true;
    show('', 'is-scene');
    const p = S().pending;
    if (p && p.ctx?.type === 'prologue' && p.snap) return resumePending();
    playCtx({ type: 'prologue' }, { onDone: r => { if (r.finished) endPrologue(); } });
  }
  function endPrologue() {
    const s = S();
    s.phase = 'play'; s.day = G.dayOf(G.D.cal.firstFree); s.slot = G.CFG.prologueSlot || 'lunch'; s.pending = null; G.knownTick(); // Equinox: 'early' (its 4/8 starts in the morning)
    cardDay = s.day;
    G.save();
    run();
  }

  /* ── Generic segment (a time of day with a line or two) ── */
  function segment({ slot, bg, place, text, sub, extra = '', next = advance, button = 'Continue', music, mood }) { // mood: '' for art that is already night (epilogue.js homeView)
    setBg(bg, mood ?? (/evening|late/.test(slot) ? 'night' : ''));
    if (music) screenMusic(music);
    show(`<section class="g-seg">
      <p class="g-kicker">${esc(G.slotName(slot))}${place ? ` · ${esc(place)}` : ''}</p>
      <div class="g-seg-box">${text ? `<p class="g-seg-text">${esc(text)}</p>` : ''}${sub ? `<p class="g-seg-sub">${sub}</p>` : ''}${extra}</div>
      <div class="g-row g-seg-next"><button type="button" class="g-btn pink" data-next>${esc(button)} ▸</button></div></section>`, 'is-seg');
    const b = main.querySelector('[data-next]');
    b?.focus({ preventScroll: true });
    b?.addEventListener('click', () => { if (b.disabled) return; b.disabled = true; next(); });
    return main;
  }
  const cap = t => String(t || '').replace(/^./, c => c.toUpperCase());
  const pick = (arr, seed) => arr[Math.floor(Math.abs(Math.sin(seed * 9.13)) * arr.length) % arr.length];
  function ambient(kind) {
    // The world reacts (core.js crushLine): some days, what she overhears is about her and him.
    const cl = G.crushLine(`chatter.${kind}`);
    if (cl) return cl.trim().replace(/^["“]+|["”]+$/g, '');
    const m = G.dayInfo().date.getMonth() + 1, d = S().day;
    // Equinox (n28, Nov 28 2026): a line may also carry from / to ('M/D'), flag / noFlag (id or ids) and events (ids played).
    // Solstice's lines carry only months, so for Solstice this filter is unchanged.
    const ids = x => [].concat(x || []);
    const pool = (G.D.q.ambient?.[kind] || []).filter(a => (!a.months || a.months.includes(m))
      && (!a.from || d >= G.dayOf(a.from)) && (!a.to || d <= G.dayOf(a.to))
      && ids(a.flag).every(G.flag) && !ids(a.noFlag).some(G.flag) && ids(a.events).every(id => S().events.includes(id)));
    // The screen adds its own quotation marks, so strip any the line already carries.
    return pool.length ? pick(pool, S().day + kind.length).t.trim().replace(/^["“]+|["”]+$/g, '') : '';
  }
  /* The world reacts to the weather: a spot's weather pool (living-weather.js `weather.<spot>.<rain|storm|snow>`: late, home,
     lunch) takes over on most wet, snowy or stormy days (a storm falls back to the rain pool). A crush's line for the spot's
     usual path still comes first (core.js crushLine; some of those need the weather too). `usual`: that path. */
  function wxLine(spot, usual, info = G.dayInfo()) {
    const w = info.weather;
    if (!['rain', 'storm', 'snow'].includes(w)) return '';
    const cl = usual && G.crushLine(usual);
    if (cl) return cl;
    const V = G.D.variants.weather?.[spot] || {};
    const pool = (w === 'storm' ? ['storm', 'rain'] : [w]).find(k => V[k]?.length);
    if (!pool || Math.abs(Math.sin((S().day + 3) * 12.9898 + spot.length)) > 0.7) return '';
    return G.vary(`weather.${spot}.${pool}`, []);
  }
  function earlyMorning(info) {
    screenMusic('school');
    if (info.type === 'trip') return segment({ slot: 'early', bg: 'yakushima-beach', place: info.trip.place, text: info.trip.note, button: 'The day goes by', next: () => { if (info.trip.slots) return advance(); S().slot = 'late'; G.save(); run(); } });
    if (info.type === 'off') {
      // Variants (data/living-variants.js offDay); {holiday} and {break} are the day's names.
      const off = info.holiday ? G.vary('offDay.holiday', ['{holiday}. No school. The dorm was quiet in the way it only was on days off, everybody sleeping in except Akihiko, who never slept in, and Mitsuru, who might not sleep at all.'])
        : info.brk ? G.vary('offDay.break', ['{break}. The day was hers.']) : G.vary('offDay.sunday', ['Sunday. No school, no alarm, and a whole day that belonged to nobody but her.']);
      return segment({ slot: 'early', bg: 'solar-dormroom-day', place: 'Iwatodai Dorm', text: off.replace(/\{holiday\}/g, info.holiday || '').replace(/\{break\}/g, info.brk?.name || '') });
    }
    const exam = G.D.cal.exams.find(e => e.results === info.md);
    // The commute by weather (living-variants.js monorail.*; a storm has its own pool, living-weather.js).
    const mk = ['rain', 'snow', 'cloudy', 'storm'].includes(info.weather) ? info.weather : 'clear';
    const walk = G.vary(`monorail.${mk}`, mk === 'storm' ? 'The monorail crossed the bay in a gray roar of rain, the cars swaying on the gusts, and everyone pretended not to notice.' : G.wxIn(['rain'], info.weather) ? 'Rain on the monorail windows, umbrellas everywhere.' : info.weather === 'snow' ? 'Snow on the rails. The monorail crept across the bay like it was being careful.' : 'The monorail across the bay, the city falling away behind it.');
    const chatter = ambient('morning');
    window.FemcRequests?.rode(info.weather); // Elizabeth's monorail request counts school mornings (once a day)
    const cm = !exam && G.commuteDue();
    if (cm) return commute(info, walk, chatter, cm);
    return segment({ slot: 'early', bg: 'train-car-inside', place: 'Monorail', text: walk, sub: chatter ? `<i>“${esc(chatter)}”</i>` : '', next: exam ? () => resultsBoard(exam.id, advance) : advance });
  }
  /* The morning commute (core.js commuteDue / pickCommute, 2026-11-01): on about two school mornings a week the monorail is
     a small choice. The weather line stays on top; the choice's own line answers the weather too. */
  const COMMUTE = {
    study: { label: 'Study', sub: 'Knowledge, a little.', lines: { clear: 'She did the reading for second period with the sun on the page, and for once it went in.', rain: 'Rain on the glass, a highlighter, the reading for second period. It went in better than it had any right to.', snow: 'She read with her gloves on, turning pages with her teeth twice, and got through all of it.' } },
    music: { label: 'Listen to music', sub: 'Maybe Charm. Maybe just a good song.', lines: { clear: 'One earbud, the bay going by, a song she played twice. Port Island looked like a music video for about forty seconds.', rain: 'Rain on the window and a slow song in her ears, and for one stop the whole car felt like the end of a film.', snow: 'Snow over the water and the right song for it, which almost never happens. She didn’t tell anyone.' } },
    nap: { label: 'Nap', sub: 'Rest a bit before class.', lines: { clear: 'She slept against the window the whole way and woke up one stop early, which was perfect, which never happens.', rain: 'The rain did the work. She was asleep before the doors closed and woke up with the strap’s pattern on her cheek.', snow: 'The heaters under the seats were going full blast. She was gone in a minute.' } },
    sit: { label: 'Sit with someone', sub: '', lines: { clear: '{who} saved her the seat by the door without being asked, and they talked about nothing all the way across the bay.', rain: '{who} shook out an umbrella onto both of them, apologised, and then they were laughing too hard to sit down properly.', snow: '{who} drew a face in the fogged window. Solar added hair. They argued about the hair until the station.' } }
  };
  function commute(info, walk, chatter, cm) {
    const wk = info.weather === 'snow' ? 'snow' : ['rain', 'storm'].includes(info.weather) ? 'rain' : 'clear';
    const who = cm.who;
    const opts = ['study', 'music', 'nap', ...(who ? ['sit'] : [])];
    const btn = k => { const c = COMMUTE[k]; return `<button type="button" class="g-btn g-cm-opt" data-cm="${k}"><b>${esc(k === 'sit' ? `Sit with ${who.short}` : c.label)}</b><small>${esc(k === 'sit' ? `${who.short} is on this train.` : c.sub)}</small></button>`; };
    const box = segment({ slot: 'early', bg: 'train-car-inside', place: 'Monorail', text: walk, sub: chatter ? `<i>“${esc(chatter)}”</i>` : '',
      extra: `<div class="g-commute"><p class="g-kicker">The ride in</p><div class="g-cm-opts">${opts.map(btn).join('')}</div><p class="g-cm-r" hidden></p></div>` });
    const next = box.querySelector('[data-next]'); next.hidden = true;
    box.querySelector('[data-cm]')?.focus({ preventScroll: true });
    box.querySelectorAll('[data-cm]').forEach(b => b.addEventListener('click', () => {
      const k = b.dataset.cm, out = G.pickCommute(k, who?.id);
      box.querySelectorAll('[data-cm]').forEach(x => { x.disabled = true; x.classList.toggle('on', x === b); });
      const r = box.querySelector('.g-cm-r'); r.hidden = false;
      const extra = out.stat ? ` <b>+1 ${esc(G.D.stats.stats[out.stat]?.name || out.stat)}</b>` : k === 'nap' && out.from !== out.to ? ` <b>${esc(G.D.stats.conditions[out.to]?.name || out.to)}</b>` : k === 'sit' && out.bond ? ' <b>+1 ♪</b>' : '';
      r.innerHTML = esc(COMMUTE[k].lines[wk].replace(/\{who\}/g, who?.short || '')) + extra;
      G.sfx('femc-click'); paintHud();
      next.hidden = false; next.focus({ preventScroll: true });
    }));
  }
  function lunch(info) {
    const line = ambient('lunch');
    const rain = ['rain', 'snow', 'storm'].includes(info.weather);
    // Rain, snow and storms get their own lunch lines most of those days (living-weather.js weather.lunch).
    const own = wxLine('lunch', 'lunch.rain', info);
    if (own) return segment({ slot: 'lunch', bg: 'school-hallway', place: 'Gekkoukan High', text: own, sub: line ? `<i>“${esc(line)}”</i>` : '' });
    segment({ slot: 'lunch', bg: 'school-hallway', place: 'Gekkoukan High', text: G.vary(`lunch.${rain ? 'rain' : 'clear'}`, rain ? 'Lunch indoors, the hallway loud with everybody who’d meant to eat on the roof.' : 'Lunch. The roof was crowded and the cafeteria was worse.'), sub: line ? `<i>“${esc(line)}”</i>` : '' });
  }
  function classPeriod(slot, info) {
    screenMusic('class');
    const cond = Object.assign({}, G.D.stats.conditions[S().condition], { doze: G.dozeChance() }); // Cherry's Back Row halves dozing
    const seed = Math.abs(Math.sin((S().day + 1) * (slot === 'morning' ? 3.7 : 5.3)));
    const asks = seed < (slot === 'morning' ? 0.42 : 0.3);
    const q = asks ? G.classQuestion() : null;
    const T = G.D.q.teachers || {};
    if (q && seed * 1.7 % 1 > cond.doze) {
      const t = T[q.teacher] || { name: 'The teacher', subject: '' };
      // Haechan's Recruitment Pitch: once a day, one wrong answer is crossed out.
      const hint = G.classHint(q);
      // Knowledge 12 (stats.js rewards.exam, story year only): she just knows it. The right answer glows, tagged.
      const knows = !!(G.knowsAnswer && G.knowsAnswer());
      // The teacher's face once their portrait exists (portraits/<teacher key>/); the name alone until then.
      const face = G.portrait(q.teacher, 'neutral');
      const box = segment({ slot, bg: 'gekkoukan-classroom-day', place: t.subject || 'Class', text: `${cap(t.name)} turned from the board and looked straight at her.`, extra: `<div class="g-quiz${face ? ' has-face' : ''}">${face ? `<img class="g-quiz-face" src="${face}" alt="${esc(cap(t.name))}">` : ''}<p class="g-quiz-q"><b>${esc(t.name)}</b>${esc(q.q)}</p><div class="g-quiz-a">${q.a.map((a, i) => `<button type="button" class="g-btn${i === hint ? ' hinted' : ''}${knows && i === q.correct ? ' known' : ''}" data-a="${i}"${i === hint ? ' disabled' : ''}>${esc(a)}${knows && i === q.correct ? '<small class="g-known-tag">✦ you know this</small>' : ''}</button>`).join('')}</div>${hint != null ? '<p class="g-quiz-hint">Haechan, under his breath: “Not that one.”</p>' : ''}<p class="g-quiz-r" hidden></p></div>`, button: 'Continue' });
      const next = box.querySelector('[data-next]'); next.hidden = true;
      box.querySelectorAll('[data-a]').forEach(b => b.addEventListener('click', () => {
        const right = G.answerClass(q, +b.dataset.a);
        const r = box.querySelector('.g-quiz-r'); r.hidden = false;
        // Guidance (unassigned since 2026-10-21): once a week, a wrong answer can be taken back.
        if (!right && G.canRetryClass()) {
          G.useGuidance(); b.classList.add('wrong'); b.disabled = true;
          r.textContent = 'Guidance: something tells her to look again. Try once more.';
          G.sfx('femc-back'); return;
        }
        box.querySelectorAll('[data-a]').forEach(x => { x.disabled = true; if (+x.dataset.a === q.correct) x.classList.add('right'); });
        if (!right) b.classList.add('wrong');
        r.textContent = right ? (q.right || 'Correct.') : (q.wrong || 'Not quite.');
        G.sfx(right ? 'femc-rankup' : 'femc-back');
        next.hidden = false; next.focus({ preventScroll: true });
      }));
      return;
    }
    if (G.settings().quickClass && !(seed < cond.doze)) return advance();
    const dozed = Math.abs(Math.sin(S().day * 7.7 + slot.length)) < cond.doze;
    if (dozed) G.dozed(); // Cherry's Back Row: dozing still earns +1 Courage
    const tk = pick(Object.keys(T), S().day + slot.length), t = T[tk] || { name: 'The teacher', quirk: '' };
    const tface = tk && G.portrait(tk, 'neutral');
    const QUIET = ['Chalk dust, the clock above the door, and the specific drone of a lesson that had decided to take its time.', 'She took notes in neat small handwriting she didn’t remember learning, and the period went by.', 'Someone behind her was passing notes. The teacher pretended not to see. The period went by anyway.', 'Rain or sun outside, the classroom had its own weather, warm and stale and slow.'];
    const text = dozed ? 'The lecture went somewhere warm and far away, and so did she. When she lifted her head, the board was full and her notes were a single long line where the pen had slid.' : G.vary('classQuiet', QUIET, `classQuiet.${slot}`);
    const listened = !dozed && Math.abs(Math.sin(S().day * 2.1 + slot.length)) < 0.3;
    if (listened) G.addStat('knowledge', 1);
    segment({ slot, bg: 'gekkoukan-classroom-day', place: t.subject || 'Class', text, sub: dozed ? '' : `${tface ? `<img class="g-quiz-face small" src="${tface}" alt="">` : ''}<b>${esc(cap(t.name))}.</b> ${esc(t.quirk || '')}${listened ? ' <i>She caught something worth writing down.</i>' : ''}` });
  }
  function lateNight(info) {
    screenMusic('dorm');
    const t = S().tonight;
    const wl = t !== 'battled' && t !== 'rest' && !info.moon.full ? wxLine('late', 'late.plain', info) : '';
    const text = wl ? wl : t === 'battled' ? G.vary('late.battled', 'Back from the tower, she fell into bed with her boots half off. Her body felt every floor.') : t === 'rest' ? G.vary('late.rest', 'She was asleep before her head finished settling into the pillow.') : info.moon.full ? G.vary('late.fullMoon', 'The moon outside was enormous. She lay awake for a while and listened to the dorm be quiet.') : G.vary('late.plain', 'The dorm settled around her. Somewhere down the hall, a door, and then nothing.');
    segment({ slot: 'late', bg: 'solar-dormroom-night', place: "Solar's Room", text, button: 'Sleep', next: () => { const r = G.sleep(); if (r.end) return endScreen(); run(); } });
  }
  // The end of the year: the ending's name, credits, and New Game+ (social stats, half the yen, the Compendium and books carry
  // over; the battle game carries levels and the tree into the new playthrough).
  function endScreen() {
    hud.hidden = true;
    setBg('iwatodaidorm-roof-night', 'night');
    screenMusic('title');
    const name = G.endingName(), clears = G.recordClear(), seen = [...new Set(clears.map(c => (c.ending === 'the count' ? 'the unfated life' : c.ending)))]; // the Hoax ending's old name (before 2026-10-21)
    const met = S().met.length, frags = S().fragments.length, maxed = Object.values(G.LINKS).filter(l => G.isMaxed(l)).length;
    // A game may name its own kicker and mark a seen ending (data/flags.js endKicker(flags) / endingMark(name, seen) → HTML;
    // Equinox Act VI, Dec 16 2026). Unset (Solstice): as before.
    const FL = window.FEMC_GAME_FLAGS || {}, kick = (typeof FL.endKicker === 'function' && FL.endKicker(S().flags || {})) || 'the last minutes of the last Dark Hour';
    const mark = n => (typeof FL.endingMark === 'function' && FL.endingMark(n, seen)) || '';
    show(`<section class="g-seg g-end"><p class="g-kicker">${esc(G.dayInfo(G.END()).md)} · ${esc(kick)}</p>
      <div class="g-seg-box"><p class="g-end-name">ENDING · ${esc(name)}</p>
        <p class="g-seg-sub">${frags} memory fragment${frags === 1 ? '' : 's'} · ${maxed} bond${maxed === 1 ? '' : 's'} at MAX · ${met} people met${S().ngp ? ` · New Game+ ${S().ngp}` : ''}</p>
        <div class="g-credits"><p><b>${esc(GAME_NAME)}</b> ${esc(GAME_TAG)}</p><p>Created by Katarina Grande</p><p>Based on Persona 3 · ATLUS</p><p>Endings seen · ${seen.map(n => esc(n) + mark(n)).join(' · ')}</p></div></div>
      <div class="g-row"><button type="button" class="g-btn pink" data-t="ngp">New Game+</button><button type="button" class="g-btn" data-t="title">Back to title</button></div></section>`, 'is-seg');
    // The album and the Theater come along into New Game+ (menu.js albumCarry: everything seen so far, in one list).
    main.querySelector('[data-t=ngp]').addEventListener('click', () => { const keep = window.FemcMenu?.albumCarry?.(); G.newGamePlus(); if (keep) { S().album = keep; G.saveQuiet(); } cardDay = null; run(); });
    main.querySelector('[data-t=title]').addEventListener('click', () => { S().phase = 'title'; G.save(); run(); });
    window.FemcEpilogue?.endScreen?.(main); // the Epilogue button, on the routes that have one
    creditsRoll(main);
  }

  /* ── The credits roll (FEMC-ART-TODO 18, 2026-11-01). CREDITS_STILLS: quiet "after" pictures (assets/femc/cg/<id>.webp),
     in this order; one plays only if Solar has met everyone in its `who` (G.isMet); `always` ones always play (Solar's is
     last). `art: false` = not made yet (Ken's): drop it when the file arrives (a file that fails to load is skipped too). Over the end
     screen, before its buttons: the stills crossfade one by one (sharing the roll's length, a slow drift like the Showtime panels)
     behind the title card, the rolling CREDITS and the closing card, then the roll fades out. A tap, or Enter / Space / Esc,
     skips to the buttons. Reduced motion: plain crossfades, no drift, the credit sections one at a time, held still. Each still shown goes into the album (bridge.seeCg; menu.js's Credits row).
     Nothing here reads the ending: the same stills for every ending. ── */
  const CREDITS_STILLS = [
    { id: 'credits-sees', who: ['yukari', 'junpei', 'fuuka'] }, { id: 'credits-akihiko', who: ['akihiko'] },
    { id: 'credits-mitsuru', who: ['mitsuru'] }, { id: 'credits-aigis', who: ['aigis'] }, { id: 'credits-ken', who: ['ken'] },
    { id: 'credits-shinjiro', who: ['shinjiro'] }, { id: 'credits-haechan', who: ['haechan'] }, { id: 'credits-jungwon', who: ['jungwon'] },
    { id: 'credits-minji-jihoon', who: ['minji', 'jihoon'] }, { id: 'credits-hanni-hyein', who: ['hanni', 'hyein'] },
    { id: 'credits-kat-ethan', who: ['kat'] }, { id: 'credits-solar', always: true }];
  /* The credits themselves (2026-11-01, Kat: "fancier and more serious, like a real game's"): a title card, the roll, a closing
     card. The same for every ending (no route names, no people met). [role, names (· breaks the line), small print]. */
  const CREDITS = [
    ['Created by', 'Katarina Grande'],
    ['Story & Direction', 'Katarina Grande'],
    ['Writing', 'Katarina Grande'],
    ['Art Direction', 'Katarina Grande'],
    ['Characters & Worlds', 'Katarina Grande'],
    ['Music', 'Shoji Meguro · Atsushi Kitajoh · ATLUS Sound Team', 'From the Persona series by ATLUS'],
    ['Vocals', 'Yumi Kawamura · Lotus Juice · Azumi Takahashi · Shihoko Hirata · Lyn'],
    ['Songs', 'By their original artists', 'chosen by Katarina Grande'],
    // Dec 29 2026: Equinox only (its battles play the recorded sound set and the S.E.E.S. battle voices).
    ...(document.documentElement.dataset.game === 'equinox' ? [
      ['Battle Voices', 'The Persona 3 cast · ATLUS', 'From the Persona series by ATLUS'],
      ['Sound Effects', 'Little Robot Sound Factory · OpenGameArt contributors', 'CC-BY 3.0 and CC0 sound packs, layered for the game'],
    ] : []),
    ['Based on', 'Persona 3 · ATLUS', 'Persona is a trademark of ATLUS. A fan work, made with love; not affiliated with ATLUS or SEGA.'],
    ['Code & Assistance', 'Claude · Anthropic'],
    ['Special Thanks', 'The people who made Persona 3 · Everyone who walked through the Dark Hour with her'],
  ];
  const ROLL_OPEN = 6500, ROLL_CLOSE = 5200, STILL_MIN = 5000, STILL_MAX = 11000;
  function creditsRoll(main) {
    const want = CREDITS_STILLS.filter(c => c.art !== false && (c.always || c.who.every(id => G.isMet(id))));
    const src = c => `${G.base}assets/femc/cg/${c.id}.webp`;
    const calm = reduced.matches;
    const block = ([role, names, note], k) => `<section class="g-roll-sec${k === 0 ? ' lead' : ''}"><h3>${esc(role)}</h3>${names.split(' · ').map(n => `<p>${esc(n)}</p>`).join('')}${note ? `<small>${esc(note)}</small>` : ''}</section>`;
    const roll = document.createElement('div');
    roll.className = `g-roll${calm ? ' calm' : ''}`;
    roll.tabIndex = -1; roll.setAttribute('role', 'button'); roll.setAttribute('aria-label', 'Credits. Press to skip.');
    roll.innerHTML = `<div class="g-roll-stills"></div><div class="g-roll-vig"></div><div class="g-roll-scrim"></div>
      <div class="g-roll-card open"><h2 class="g-roll-logo" aria-label="${esc(GAME_NAME)}"><span class="g-roll-logo-text">Persona 3<b>${esc(GAME_NAME.replace(/^Persona 3:\s*/, ''))}</b><i>${esc(GAME_TAG)}</i></span></h2></div>
      <div class="g-roll-lines"><div class="g-roll-in">${CREDITS.map(block).join('')}</div></div>
      <div class="g-roll-card close"><p class="g-roll-tag">${esc(GAME_NAME)}</p><p class="g-roll-thanks">Thank you for playing</p></div>
      <span class="g-roll-skip">Skip ▸▸</span>`;
    // The title logo, inlined as on the title screen (plain text until it arrives).
    const logo = roll.querySelector('.g-roll-logo');
    const putRollLogo = t => { if (!/^\s*<svg[\s>]/.test(t || '')) return; logo.insertAdjacentHTML('afterbegin', t.replace('class="sl-logo"', 'class="sl-logo sl-dark" aria-hidden="true" focusable="false"').replace(/<title[^>]*>.*?<\/title>/, '')); logo.classList.add('is-svg'); };
    if (logoSvg !== null) putRollLogo(logoSvg); else logoLoad.then(putRollLogo);
    // On the page itself (over the HUD); it goes as soon as the end screen does (New Game+, the title).
    const sec = main.querySelector('.g-end');
    document.body.append(roll);
    const box = roll.querySelector('.g-roll-stills'), lines = roll.querySelector('.g-roll-lines'), inner = roll.querySelector('.g-roll-in');
    const timers = [], later = (fn, ms) => timers.push(setTimeout(fn, ms)), watch = setInterval(() => { if (!sec?.isConnected) end(); }, 300);
    let done = false;
    const end = () => {
      if (done) return; done = true; timers.forEach(clearTimeout); clearInterval(watch);
      roll.classList.add('out'); setTimeout(() => roll.remove(), sec?.isConnected ? 1200 : 0);
      setTimeout(() => main.querySelector('.g-end .g-btn')?.focus({ preventScroll: true }), 60);
    };
    roll.addEventListener('click', end);
    roll.addEventListener('keydown', e => { if (['Enter', ' ', 'Escape'].includes(e.key)) { e.preventDefault(); e.stopPropagation(); end(); } });
    setTimeout(() => roll.isConnected && roll.focus({ preventScroll: true }), 40);
    // Load each still first; the ones that don't load are left out.
    Promise.all(want.map(c => new Promise(res => { const im = new Image(); im.onload = () => res(c); im.onerror = () => res(null); im.src = src(c); }))).then(list => {
      list = list.filter(Boolean);
      if (done) return;
      // The roll: one screenful of the lines area about every 20 s (about a minute and a half on a laptop); reduced motion
      // shows the sections one at a time instead, each held still.
      const secs = [...inner.children], hold = 4600;
      const rollMs = calm ? secs.length * hold : Math.min(150000, Math.max(50000, (inner.scrollHeight + lines.clientHeight) / (lines.clientHeight / 20) * 1000));
      roll.style.setProperty('--roll', `${rollMs}ms`);
      roll.style.setProperty('--dist', `${-(inner.scrollHeight + lines.clientHeight)}px`);
      roll.classList.add('go', 'opening');
      later(() => { roll.classList.remove('opening'); roll.classList.add('rolling'); }, ROLL_OPEN);
      if (calm) secs.forEach((s, k) => { later(() => { secs.forEach(x => x.classList.toggle('on', x === s)); }, ROLL_OPEN + k * hold); });
      later(() => { roll.classList.remove('rolling'); roll.classList.add('closing'); secs.forEach(x => x.classList.remove('on')); }, ROLL_OPEN + rollMs);
      later(end, ROLL_OPEN + rollMs + ROLL_CLOSE);
      // The stills share the whole length; the last one (Solar's) stays up under the closing card.
      const each = Math.max(STILL_MIN, Math.min(STILL_MAX, (ROLL_OPEN + rollMs) / Math.max(1, list.length)));
      roll.style.setProperty('--still', `${each + 2000}ms`);
      list.forEach((c, k) => later(() => {
        const img = document.createElement('img'); img.src = src(c); img.alt = '';
        box.append(img); requestAnimationFrame(() => img.classList.add('on'));
        bridge.seeCg(c.id);
        [...box.children].slice(0, -2).forEach(x => x.remove());
      }, k * each));
    });
  }

  /* ── Exams ── */
  function examSession(info) {
    screenMusic('exam');
    const e = info.exam, qs = G.examQuestions(e);
    const name = G.D.q.exams[e.id]?.name || 'Exams';
    let k = 0;
    setBg('gekkoukan-classroom-day');
    const step = () => {
      const q = qs[k];
      if (!q) return segment({ slot: 'morning', bg: 'gekkoukan-classroom-day', place: name, text: e.index === e.count - 1 ? 'Pencils down. The last exam was over, and the whole room let out a breath it had been holding for four days.' : `Pencils down. Day ${e.index + 1} of ${e.count} done.`, next: () => { S().slot = 'afternoon'; G.save(); advance(); } });
      show(`<section class="g-exam">
        <p class="g-kicker">${esc(name)} · Day ${e.index + 1} of ${e.count}</p>
        <div class="g-exam-card"><p class="g-exam-n">${esc(q.subject || '')}<span>Q${k + 1} / ${qs.length}</span></p><p class="g-exam-q">${esc(q.q)}</p>
        <div class="g-exam-a">${q.a.map((a, i) => `<button type="button" class="g-btn" data-a="${i}"><i>${'ABCD'[i]}</i>${esc(a)}</button>`).join('')}</div></div></section>`, 'is-exam');
      main.querySelector('[data-a]')?.focus({ preventScroll: true });
      main.querySelectorAll('[data-a]').forEach(b => b.addEventListener('click', () => { G.answerExam(e, q, +b.dataset.a); G.sfx('femc-click'); k += 1; step(); }));
    };
    step();
  }
  function resultsBoard(id, done) {
    screenMusic('results');
    const r = G.postExam(id);
    const name = G.D.q.exams[id]?.name || 'Exams';
    const top = r.board.slice(0, 10);
    const mine = r.place > 10 ? `<li class="me gap"><b>${r.place}</b><span>Solar</span><i>${r.board[r.place - 1].score}</i></li>` : '';
    setBg('school-hallway');
    show(`<section class="g-board"><p class="g-kicker">${esc(name)} · results</p><h2>${esc(G.CFG.yearLabel || 'Second-year')} rankings</h2>
      <ol class="g-board-list">${top.map((b, i) => `<li class="${b.me ? 'me' : ''}"><b>${i + 1}</b><span>${esc(b.name)}</span><i>${b.score}</i></li>`).join('')}${mine}</ol>
      <p class="g-board-note">Solar answered ${r.right} of ${r.total} correctly. ${r.place <= 3 ? 'People she didn’t know said her name in the hallway all day.' : r.place <= 10 ? 'A few people looked at her differently.' : 'Nobody said anything, which was its own kind of review.'}</p>
      <div class="g-row"><button type="button" class="g-btn pink" data-next>Continue ▸</button></div></section>`, 'is-board');
    main.querySelector('[data-next]').addEventListener('click', done);
  }

  /* ── Go Out (After School / Daytime, or out at night): the city map (Kat, Oct 31: option C of mockups/solstice-ui/goout.html,
     pushed toward Persona 3 Reload's map; looks in solstice-goout.css). The map fills the screen: Kat's painted map
     (goout-map-day.webp / goout-map-evening.webp, see MAP_ART) or, until it lands, a drawn poster (cityPoster). Each open place
     is a pin (still a .g-px-card with data-area / data-px, one per area, in the data's order) with a slanted name label, the
     faces of who's there today (met people; '?' for strangers) and a pulse when it's chosen; places shut right now are faint
     markers. The ticket on the right (.g-px-info; a bottom sheet on phones) shows the place's photo, what it is, who's around
     and what to do there. Arrows / a pad's D-pad move to the nearest pin in that direction (cityNav), Enter / A / click / tap
     zooms in to the area (a plain cut with reduced motion), Esc / B goes back. Choosing an activity in the area still opens its
     review before any time or yen is spent (previewActivity). ── */
  const faceOf = (id, cls = '') => { const pic = G.portrait(id, 'neutral'); return `<i class="g-px-face${cls}">${pic ? `<img src="${pic}" alt="">` : '?'}</i>`; };
  /* THE PIN TABLE. Where each place sits on Kat's map art, in % of the picture (x from its left edge, y from its top), each on
     its landmark: the dorm top left, the shrine's torii on the hill, the station where the monorail starts, the shopping
     street, the hospital's red cross; across the bay Gekkoukan by the field, Port Island Station at the monorail's far end,
     the mall's fountain plaza, the seaside park's gazebo. New art → re-tune these numbers, nothing else (roads, the monorail
     and "you're here" follow the pins). l: 1 puts the name label on the pin's left. The art's right fifth is open sea: the
     ticket sits there on wide screens, so keep pins left of x 72. A place missing here (a new area) gets a spot along the
     bottom edge until it's added. */
  const MAP_PINS = {
    dorm: { x: 7.8, y: 7.5 },
    shrine: { x: 33.4, y: 20 },
    station: { x: 20, y: 31.5 },
    strip: { x: 13.5, y: 44 },
    hospital: { x: 11.5, y: 57.5 },
    portisland: { x: 56, y: 38.5 },
    gekkoukan: { x: 63, y: 15, l: 1 },
    mall: { x: 64, y: 50, l: 1 },
    port: { x: 70.5, y: 66, l: 1 },
  };
  Object.assign(MAP_PINS, G.CFG.mapPins || {}); // another game's extra places (Equinox: the Oka boarding house)
  const pinAt = (id, k) => MAP_PINS[id] || { x: 8 + (k % 7) * 8, y: 93 };
  // Kat's painted map (Oct 31, 1672×941 from New Adds; tools/femc-new-adds.json): the files that exist, by name (listed here so
  // a missing file never 404s). Replacing one: same name, bump MAP_ART_V. The evening map falls back to the day one, darkened;
  // with neither (or a world of its own) the drawn poster below stands in.
  const MAP_ART_V = 1, MAP_ART_FILES = { 'goout-map-day': 'assets/femc/game/art/goout-map-day.webp', 'goout-map-evening': 'assets/femc/game/art/goout-map-evening.webp' };
  const MAP_ART = k => (MAP_ART_FILES[k] ? `${G.base}${MAP_ART_FILES[k]}?v=${MAP_ART_V}` : null);
  // Where Solar is right now: at school after class on a school or exam day, otherwise at the dorm.
  const hereNow = (slot, info) => (slot === 'after' && (info.type === 'school' || info.type === 'exam') ? 'gekkoukan' : 'dorm');
  /* The drawn poster (no art yet): the mainland (Iwatodai) and Port Island across the bay, roads between the pins, the monorail
     from Iwatodai Station over the bay to Port Island Station, and windows that light up at night. viewBox = the 16:9 art. */
  function cityPoster() {
    const P = id => (MAP_PINS[id] ? [MAP_PINS[id].x * 16, MAP_PINS[id].y * 9] : null);
    const seg = (a, b) => { const p = P(a), q = P(b); return p && q ? `M${p[0]} ${p[1]}L${q[0]} ${q[1]}` : ''; };
    const roads = [['dorm', 'station'], ['station', 'strip'], ['strip', 'shrine'], ['dorm', 'shrine'], ['dorm', 'strip'], ['portisland', 'gekkoukan'], ['portisland', 'mall'], ['mall', 'hospital'], ['mall', 'port'], ['gekkoukan', 'hospital'], ['mall', 'gekkoukan']].map(r => seg(...r)).join('');
    const s = P('station'), t = P('portisland');
    const rail = s && t ? `M-10 ${s[1] - 26}L${s[0]} ${s[1]}C${s[0] + 140} ${s[1] + 24} ${t[0] - 140} ${t[1] + 24} ${t[0]} ${t[1]}L1060 ${t[1] - 46}` : '';
    // City blocks: a fixed scatter (the same every visit), kept off the bay.
    let seed = 7, blocks = '', lights = '';
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 120; i++) {
      const west = i < 70, x = west ? 30 + rnd() * 520 : 715 + rnd() * 270, y = 40 + rnd() * 820, w = 14 + rnd() * 34, h = 10 + rnd() * 24;
      blocks += `<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}"/>`;
      if (i % 3 === 0) lights += `<circle cx="${(x + w / 2).toFixed(0)}" cy="${(y + h / 2).toFixed(0)}" r="${(1.5 + rnd() * 2).toFixed(1)}"/>`;
    }
    return `<svg class="g-city-svg" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden="true">
      <path class="g-cs-land" d="M-10 -10H600L584 120L616 232L578 336L606 452L568 566L600 684L560 792L590 910H-10Z"/>
      <path class="g-cs-land" d="M712 150L948 128L1012 206L990 330L1030 462L994 600L1012 722L952 826L760 836L700 762L726 640L682 520L716 402L676 290L708 210Z"/>
      <path class="g-cs-river" d="M-10 300C90 286 170 352 250 340S400 380 590 352"/>
      <g class="g-cs-blocks">${blocks}</g>
      <path class="g-cs-road" d="${roads}"/>
      <path class="g-cs-rail-bed" d="${rail}"/><path class="g-cs-rail" d="${rail}"/>
      <g class="g-cs-lights">${lights}</g>
    </svg>
    <span class="g-cs-ml" style="left:3%;bottom:4%">Iwatodai</span><span class="g-cs-ml" style="left:43%;bottom:4%">Port Island</span>
    <span class="g-cs-ml sm" style="left:37.6%;top:62%">the bay</span><span class="g-cs-ml sm" style="left:36.5%;top:${s && t ? (s[1] + t[1]) / 18 + 2.5 : 46}%">monorail</span>
    <span class="g-cs-compass" style="left:34%;top:84%">N</span>`;
  }
  // A link's line on Go Out: rank progress if they're free, why not if they aren't.
  function personNote(l, slot) {
    const st = G.linkStatus(l, S().day, slot), met = G.isMet(l.id), p = G.progress(l.id);
    // Rank signposts (core.js rankHint, 2026-11-01): rank up ready, the meter filling, a date, or waiting on the story.
    const h = met ? G.rankHint(l) : null, hl = h && h.label && h.key !== 'max' ? h.label : '';
    const note = st.ok ? (met ? (st.after ? `${G.isMaxed(l) ? 'MAX' : `Rank ${p.rank}`} · ${hl || 'Spend time together'}` : `Rank ${p.rank}${hl ? ` · ${hl}` : ` ▸ ${p.rank + 1}`}`) : 'Someone you haven’t met') : st.reason === 'needs' ? `Needs ${st.needs}` : st.reason === 'later' ? (hl || 'Busy today') : 'Busy right now';
    return { st, met, note, hint: h, line: met ? `${l.arcana} · ${note}` : (st.ok && l.approach ? l.approach : note) };
  }
  function pxWire(onPaint) {
    // The side panel follows the pointer and the focus; leaving the cards keeps the last one shown.
    main.querySelectorAll('[data-px]').forEach(b => { const go = () => onPaint(b); b.addEventListener('mouseenter', go); b.addEventListener('focus', go); });
  }
  const pxGo = () => (matchMedia('(hover: none)').matches ? 'Tap' : 'Enter or click');
  // The ticket's photo strip (the place, or a person over their spot), its perforation, then the details.
  const ticket = (pic, body, fig = '') => `<div class="g-tk-pic" style="--pic:url('${pic}')">${fig}</div><i class="g-tk-perf" aria-hidden="true"></i><div class="g-tk-body">${body}</div>`;
  // Arrow keys on the map: the nearest pin in that direction (cone-weighted); none that way → the next / previous pin in order.
  function cityNav(sec, e) {
    const pins = [...sec.querySelectorAll('.g-pin')], cur = document.activeElement?.closest?.('.g-pin');
    if (!pins.length) return;
    e.preventDefault();
    let best = null;
    if (!cur) best = sec.querySelector('.g-pin.px-on') || pins[0];
    else {
      const r = cur.getBoundingClientRect(), k = e.key;
      let bs = Infinity;
      for (const p of pins) {
        if (p === cur) continue;
        const b = p.getBoundingClientRect(), dx = b.left - r.left, dy = b.top - r.top;
        const [along, side] = k === 'ArrowRight' ? [dx, dy] : k === 'ArrowLeft' ? [-dx, dy] : k === 'ArrowDown' ? [dy, dx] : [-dy, dx];
        if (along < 6 || Math.abs(side) > along * 2.4) continue;
        const sc = along + Math.abs(side) * 2.2;
        if (sc < bs) { bs = sc; best = p; }
      }
      if (!best) { const i = pins.indexOf(cur), d = k === 'ArrowUp' || k === 'ArrowLeft' ? -1 : 1; best = pins[(i + d + pins.length) % pins.length]; }
    }
    best.focus({ preventScroll: true });
    cityPan(sec, best);
    G.sfx('femc-hover');
  }
  // Phones: the map pans inside its own box; keep the chosen pin in the middle of it.
  function cityPan(sec, pin, now) {
    const pan = sec.querySelector('.g-city-view');
    if (!pan || getComputedStyle(pan).position === 'fixed' || (pan.scrollWidth <= pan.clientWidth + 1 && pan.scrollHeight <= pan.clientHeight + 1)) return;
    const r = pin.getBoundingClientRect(), v = pan.getBoundingClientRect();
    pan.scrollTo({ left: pan.scrollLeft + r.left - v.left - pan.clientWidth / 2, top: pan.scrollTop + r.top - v.top - pan.clientHeight / 2, behavior: now || reduced.matches ? 'auto' : 'smooth' });
  }
  function goOut(slot, areaId) {
    screenMusic(slot === 'evening' ? 'evening' : 'after');
    const info = G.dayInfo(), night = slot === 'evening', shown = info.shown ? { ...info, ...info.shown } : info;
    const areas = G.D.places.areas.filter(a => a.slots.includes(slot) && !(a.schoolOnly && info.type !== 'school'));
    if (areaId) return areaView(slot, G.areaById(areaId));
    setBg(night ? 'outside-night' : 'paulownia-mall', night ? 'night' : '');
    const here = a => {
      const people = G.linksAt(a.id, slot).filter(l => G.linkStatus(l, S().day, slot).ok), traces = G.tracesAt(a.id, slot);
      return { people, traces, met: people.filter(l => G.isMet(l.id)), unmet: people.filter(l => !G.isMet(l.id)).length, n: people.length + traces.length };
    };
    const hereId = hereNow(slot, info), open = new Set(areas.map(a => a.id)), when = G.slotName(slot, info);
    const art = (night && MAP_ART('goout-map-evening')) || MAP_ART('goout-map-day'), dim = night && art && !MAP_ART('goout-map-evening');
    const pin = (a, k) => {
      const h = here(a), p = pinAt(a.id, k), img = night && a.bgEvening ? a.bgEvening : a.bg;
      const faces = h.met.slice(0, 3).map(l => faceOf(l.id)).join('') + (h.met.length > 3 ? `<i class="g-px-face more">+${h.met.length - 3}</i>` : '') + (h.unmet ? '<i class="g-px-face q">?</i>' : '') + h.traces.map(t => faceOf(t.link.id, ' trace')).join('');
      return `<button type="button" class="g-px-card g-pin${h.n ? ' busy' : ''}${a.home ? ' home' : ''}${night ? ' late' : ''}${a.id === hereId ? ' here' : ''}${p.l ? ' lft' : ''}${p.y < 26 ? ' top' : ''}" data-area="${a.id}" data-px="${a.id}" style="--pic:url('${bgUrl(img)}');--x:${p.x};--y:${p.y};--k:${k}" aria-label="${esc(a.name)}${h.n ? ` · ${h.n} here today` : ''}">
        <i class="g-pin-ring" aria-hidden="true"></i><i class="g-pin-pt" aria-hidden="true"></i>${h.n ? `<i class="g-pin-ct" aria-hidden="true">${h.n}</i>` : ''}
        <span class="g-pin-lb"><b>${esc(p.n || a.name)}</b>${faces ? `<span class="g-px-faces" aria-label="Here today: ${esc(h.met.map(l => l.short).join(', ') || 'someone new')}">${faces}</span>` : ''}</span></button>`;
    };
    // Places shut right now (the school on a day off, the pier at night): faint, not choosable. Home is the "you are here" flag.
    const shut = G.D.places.areas.filter(a => !open.has(a.id) && MAP_PINS[a.id]).map(a => {
      const p = MAP_PINS[a.id], home = a.id === hereId, why = home ? 'Home' : a.schoolOnly && info.type !== 'school' ? 'No school today' : night ? 'Closed at night' : 'Not open now';
      return `<span class="g-pin-off${p.l ? ' lft' : ''}${home ? ' home' : ''}" style="--x:${p.x};--y:${p.y}" title="${esc(`${a.name} · ${why}`)}" aria-hidden="true"><i class="g-pin-pt"></i><span class="g-pin-lb"><b>${esc(p.n || a.name)}</b>${home ? `<small>${esc(why)}</small>` : ''}</span></span>`;
    }).join('');
    // "You're here": Solar's face and a tag on the side of her pin away from its label.
    // Nov 27 2026 (Kat: her icon looked off-centre, the tag was cut off at the map's edge): the face sits on the pin itself,
    // cropped round its place.js face centre (faceImg), with the tag centred under it.
    const hp = MAP_PINS[hereId], solar = faceImg('solar').replace(' 8%;', ' 15%;').replace(' 12%"', ' 23%"'); // lower than a phone avatar: whole face, chin in
    const you = hp ? `<span class="g-pin-you" style="--x:${hp.x};--y:${hp.y}" aria-hidden="true"><i>${solar || '◆'}</i><b>You’re here</b></span>` : '';
    show(`<section class="g-map g-px g-city${night ? ' late' : ''}${art ? ' has-art' : ''}${dim ? ' art-dim' : ''}" aria-label="Go out: the city map">
      <div class="g-city-view"><div class="g-city-pan"><div class="g-city-map"${art ? ` style="--art:url('${art}')"` : ''}>${art ? '' : cityPoster()}${shut}${you}${areas.map(pin).join('')}</div></div></div>
      <div class="g-map-head g-city-head" data-ghost="${esc(when)}"><p class="g-kicker">Iwatodai · ${esc(when)}</p><h1>${night ? 'Out tonight' : 'Go out'}</h1>
        <p class="g-city-badge"><span class="g-city-wx">${wxIcon(shown.wx)}<b>${esc(shown.wx.name)}</b></span><span class="g-city-when">${esc(when)}</span></p>
        <p class="g-map-sub">${night ? 'Where to tonight?' : 'Where do you want to spend this time?'} People keep their own schedules.</p>${night ? '<button type="button" class="g-btn small" data-back>‹ Back to the dorm</button>' : ''}</div>
      <aside class="g-px-info g-tk" aria-live="polite"></aside>
      <p class="g-city-keys" aria-hidden="true"><span><i>↔</i>Choose</span><span><i>Enter</i>Go</span>${night ? '<span><i>Esc</i>Back</span>' : ''}</p></section>`, 'is-map is-city');
    const sec = main.querySelector('.g-city'), panel = main.querySelector('.g-px-info');
    // The map covers the backdrop: the weather (weather.js) moves onto it, outdoors, over the art and under the pins and panels.
    window.FemcWeather?.field('city', sec.querySelector('.g-city-map'), { first: true });
    const paint = b => {
      const a = G.areaById(b.dataset.px), h = here(a);
      main.querySelectorAll('[data-px]').forEach(x => x.classList.toggle('px-on', x === b));
      const acts = G.activities().filter(x => x.area === a.id && x.slots.includes(slot));
      const jobs = G.D.jobs.filter(j => j.area === a.id && G.jobVisible(j) && j.slot === slot);
      panel.innerHTML = ticket(bgUrl(night && a.bgEvening ? a.bgEvening : a.bg), `<p class="g-kicker">${esc(when)}${a.id === hereId ? ' · you are here' : ''}</p><h2>${esc(a.name)}</h2><p class="g-px-about">${esc(a.about || a.blurb)}</p>
        ${a.home ? '<ul class="g-px-gets"><li><b>Go home</b><small>Uses this time slot.</small></li></ul>' : `
        <h3>Here today</h3>${h.met.length || h.traces.length ? `<ul class="g-px-who">${h.met.map(l => `<li>${faceOf(l.id)}<span><b>${esc(l.short)}</b><small>${esc(personNote(l, slot).line)}</small></span></li>`).join('')}${h.traces.map(t => `<li>${faceOf(t.link.id, ' trace')}<span><b>${esc(t.link.short)}</b><small>Something of theirs is still here.</small></span></li>`).join('')}</ul>` : ''}
        ${h.unmet ? `<p class="g-px-new">${faceOf('?', ' q')}${h.unmet === 1 ? 'Someone you haven’t met' : `${h.unmet} people you haven’t met`}</p>` : ''}
        ${!h.n ? '<p class="g-note small">Nobody you know is free here right now.</p>' : ''}
        ${acts.length || jobs.length ? `<h3>Things to do</h3><ul class="g-px-gets">${acts.map(x => { const pv = G.activityInfo(x); return `<li><b>${esc(x.name)}</b><small>${esc(x.gacha ? (x.gacha === 'velvet' ? 'Elizabeth’s cards' : 'Capsule machine') : x.shop ? 'Shop · browsing is free' : pv.benefit)}${!x.shop && pv.cost !== 'Free' ? ` · ${esc(pv.cost.replace(/^Costs /, ''))}` : ''}</small></li>`; }).join('')}${jobs.map(j => `<li><b>${esc(j.name)}</b><small>${G.jobState(j.id).hired ? `Work a shift · ¥${j.pay.toLocaleString()}` : 'Part-time work'}</small></li>`).join('')}</ul>` : ''}`}
        <p class="g-px-go"><i>${pxGo() === 'Tap' ? 'Tap' : 'Enter'}</i>${a.home ? 'go home' : `go to ${esc(a.name)}`}</p>`);
    };
    pxWire(paint);
    main.querySelector('[data-back]')?.addEventListener('click', () => evening(info));
    // Choosing a pin: a quick zoom toward it, then the area (or straight home). Reduced motion: a plain cut.
    let going = false;
    const enter = b => {
      if (going) return;
      const a = G.areaById(b.dataset.area);
      G.sfx('femc-click');
      const go = () => {
        if (a.home) { S().spent[`${S().day}-${slot}`] = 'home'; G.save(); return segment({ slot, bg: 'iwotodaidorm-outside', place: 'Iwatodai Dorm', text: wxLine('home', 'home') || G.vary('home', ['She went straight home and let the afternoon go by without asking anything of it.']), next: advance }); }
        areaView(slot, a);
      };
      if (reduced.matches) return go();
      going = true;
      paint(b);
      const view = sec.querySelector('.g-city-map'), r = b.getBoundingClientRect(), v = view.getBoundingClientRect();
      view.style.transformOrigin = `${r.left - v.left}px ${r.top - v.top}px`;
      sec.classList.add('zoom');
      setTimeout(() => { if (sec.isConnected) go(); }, 360);
    };
    main.querySelectorAll('[data-area]').forEach(b => b.addEventListener('click', () => enter(b)));
    sec.addEventListener('keydown', e => {
      if (e.metaKey || e.ctrlKey || e.altKey || going) return;
      if (e.key.startsWith('Arrow')) return cityNav(sec, e);
      if (e.key === 'Escape') { const back = sec.querySelector('[data-back]'); if (back) { e.preventDefault(); back.click(); } }
    });
    const first = main.querySelector('.g-pin.busy') || main.querySelector(`.g-pin[data-area="${hereId}"]`) || main.querySelector('.g-pin');
    if (first) { paint(first); first.focus({ preventScroll: true }); requestAnimationFrame(() => cityPan(sec, first, true)); }
  }
  /* The area: the place's photo on top (the stage behind, brighter) with the pink diagonal cut, the people as hexagon portraits
     on the cut ('?' for someone you haven't met), the activities and jobs as slanted rows with a thumbnail and a FREE / JOIN /
     price tag, and the ticket on the right. Phones: the rows describe themselves (the review opens on a tap); a narrow window
     with a mouse gets the ticket as a bottom sheet. */
  function cityCut() {
    const sec = main.querySelector('.g-city-area'); if (!sec) return;
    main.style.setProperty('--hud-h', `${hud.hidden ? 0 : hud.offsetHeight}px`);
    const head = sec.querySelector('.g-map-head'), hexes = sec.querySelector('.g-ca-people');
    head.style.marginBottom = '';
    const m = main.getBoundingClientRect(), phone = matchMedia('(max-width: 700px), (max-aspect-ratio: 13/10)').matches;
    if (hexes) {
      // The hexes sit across the cut, about half-way down the screen (a little higher on phones).
      const hx = hexes.querySelector('.g-pcard') || hexes, r = hx.getBoundingClientRect();
      const want = innerHeight * (phone ? .3 : .44) - r.height * .45, nowTop = r.top + main.scrollTop;
      if (want > nowTop) head.style.marginBottom = `${want - nowTop + (parseFloat(getComputedStyle(head).marginBottom) || 0)}px`;
      const r2 = hx.getBoundingClientRect();
      main.style.setProperty('--cut', `${r2.top - m.top + main.scrollTop + r2.height * .5}px`);
    } else {
      const r = head.getBoundingClientRect();
      main.style.setProperty('--cut', `${Math.max(r.bottom - m.top + main.scrollTop + 18, innerHeight * (phone ? .22 : .34))}px`);
    }
  }
  addEventListener('resize', () => cityCut());
  function areaView(slot, a) {
    const info = G.dayInfo(), night = slot === 'evening';
    setBg(night && a.bgEvening ? a.bgEvening : a.bg, night && !a.bgEvening ? 'night' : '');
    const people = G.linksAt(a.id, slot), traces = G.tracesAt(a.id, slot);
    const acts = G.activities().filter(x => x.area === a.id && x.slots.includes(slot));
    const jobs = G.D.jobs.filter(j => j.area === a.id && G.jobVisible(j) && j.slot === slot);
    const when = night ? 'Evening' : 'Afternoon';
    const art = place => G.background(place, when)?.url || bgUrl(night && a.bgEvening ? a.bgEvening : a.bg);
    const spotOf = l => G.homeOf(l).spot || '';
    const free = people.filter(l => G.linkStatus(l, S().day, slot).ok && G.isMet(l.id));
    let k = 0;
    const card = (attrs, cls, pic, body, tail = '') => `<button type="button" class="g-pcard ${cls}" ${attrs} style="--pic:url('${pic}');--k:${k++}"><span class="g-px-art" aria-hidden="true"></span>${body}${tail}</button>`;
    const personCard = l => {
      const x = personNote(l, slot), portrait = x.met ? G.portrait(l.id, 'neutral') : null;
      return card(`data-link="${l.id}" data-px="link:${l.id}"${x.st.ok ? '' : ' aria-disabled="true"'}`, `who${x.st.ok ? '' : ' off'}${x.met ? '' : ' unmet'}`, art(G.linkPlace(l)),
        `<i class="g-pc-pic">${portrait ? `<img src="${portrait}" alt="">` : '?'}</i><span class="g-pc-txt"><small class="g-pc-kick">${esc(spotOf(l) || a.name)}</small><b>${esc(G.linkName(l))}</b><small>${esc(x.line)}</small></span>`);
    };
    const traceCard = t => card(`data-trace="${t.link.id}" data-px="trace:${t.link.id}"${G.freeSlotSpent(slot) ? ' aria-disabled="true"' : ''}`, `who trace${G.freeSlotSpent(slot) ? ' off' : ''}`, art(t.entry.place || G.linkPlace(t.link)),
      `${faceOf(t.link.id, ' g-pc-pic')}<span class="g-pc-txt"><small class="g-pc-kick">A memory</small><b>${esc(t.entry.place ? t.entry.place.split(' · ').pop() : t.link.short)}</b><small>${esc(`Something of ${t.link.short}'s is still here.`)}</small></span>`);
    const tagKind = c => (c === 'Free' ? 'free' : c === 'Join' ? 'join' : c === 'Your club' ? 'club' : /^¥/.test(c) ? 'yen' : 'shop');
    const actCard = x => {
      const ok = G.activityOk(x, slot), pv = G.activityInfo(x), cost = x.club ? (G.clubState(x.id).joined ? 'Your club' : 'Join') : x.cost ? `¥${x.cost.toLocaleString()}` : x.gacha ? (x.gacha === 'velvet' ? 'Draw' : 'Gacha') : x.shop ? 'Shop' : 'Free';
      const who = free.filter(l => spotOf(l) === x.spot);
      return card(`data-act="${x.id}" data-px="act:${x.id}"${ok.ok ? '' : ' aria-disabled="true"'}`, `place${ok.ok ? '' : ' off'}`, art(x.place || `${a.name} · ${x.spot}`),
        `<span class="g-pc-txt"><small class="g-pc-kick">${esc(x.spot)}</small><b>${esc(x.name)}</b><small class="g-act-benefit">${esc(pv.benefit)} · ${esc(pv.time)}</small>${ok.ok ? '' : `<small class="g-pc-why">${esc(ok.why)}</small>`}<small class="g-px-more">${esc(x.about || '')}</small></span>`,
        `${who.length ? `<span class="g-px-faces">${who.map(l => faceOf(l.id)).join('')}</span>` : ''}<em class="t-${tagKind(cost)}">${esc(cost)}</em>`);
    };
    const jobCard = j => {
      const st = G.jobState(j.id), ok = G.jobOk(j, slot), off = st.hired && !ok.ok;
      return card(`data-job="${j.id}" data-px="job:${j.id}"${off ? ' aria-disabled="true"' : ''}`, `job${off ? ' off' : ''}`, art(j.place || a.name),
        `<span class="g-pc-txt"><small class="g-pc-kick">Part-time job</small><b>${esc(j.name)}</b><small>${esc(j.role)}${off ? ` · ${esc(ok.why)}` : ''}</small></span>`, `<em class="t-job">${esc(st.hired ? `Shift · ¥${G.jobPay(j).pay.toLocaleString()}` : 'Ask about work')}</em>`);
    };
    const spent = G.freeSlotSpent(slot);
    show(`<section class="g-areaview g-px g-city-area${night ? ' late' : ''}"><div class="g-map-head" data-ghost="${esc(G.slotName(slot, info))}"><button type="button" class="g-btn small" data-back>‹ Map</button><p class="g-kicker">${esc(G.slotName(slot, info))}</p><h1>${esc(a.name)}</h1>
      <p class="g-map-sub">${esc(a.about || a.blurb)}</p></div>
      <div class="g-px-wrap"><div class="g-px-places">
        ${people.length || traces.length ? `<div class="g-col g-ca-people"><h2>People</h2>${people.map(personCard).join('')}${traces.map(traceCard).join('')}</div>` : ''}
        ${spent ? '<p class="g-note g-ca-spent">You’ve already spent this time.</p>' : ''}
        ${acts.length ? `<div class="g-col g-ca-rows"><h2>Places</h2>${acts.map(actCard).join('')}</div>` : ''}
        ${jobs.length ? `<div class="g-col g-ca-rows"><h2>Work</h2>${jobs.map(jobCard).join('')}</div>` : ''}
        ${!people.length && !traces.length && !acts.length && !jobs.length ? '<p class="g-note">Nothing much going on here right now.</p>' : ''}
      </div><aside class="g-px-info g-tk" aria-live="polite"></aside></div></section>`, 'is-area is-city-area');
    const panel = main.querySelector('.g-px-info');
    const paint = b => {
      main.querySelectorAll('[data-px]').forEach(x => x.classList.toggle('px-on', x === b));
      const [kind, id] = b.dataset.px.split(':');
      const pic = b.style.getPropertyValue('--pic').replace(/^url\(['"]?|['"]?\)$/g, '');
      if (kind === 'act') {
        const x = G.activities().find(v => v.id === id), pv = G.activityInfo(x), ok = G.activityOk(x, slot), who = free.filter(l => spotOf(l) === x.spot);
        panel.innerHTML = ticket(pic, `<p class="g-kicker">${esc(a.name)} · ${esc(x.spot)}${x.club ? ` · ${G.clubState(x.id).joined ? 'your club' : 'club'}` : ''}</p><h2>${esc(x.name)}</h2>${x.about ? `<p class="g-px-about">${esc(x.about)}</p>` : ''}
          <h3>You’d get</h3><ul class="g-px-gets"><li><b>${esc(pv.benefit)}</b></li><li><small>${esc(pv.cost)}</small></li><li><small>${esc(pv.time)}</small></li></ul>
          ${ok.ok ? '' : `<p class="g-warn">${esc(ok.why)}</p>`}
          ${who.length ? `<h3>Who’s there</h3><ul class="g-px-who">${who.map(l => `<li>${faceOf(l.id)}<span><b>${esc(l.short)}</b><small>${esc(personNote(l, slot).line)}</small></span></li>`).join('')}</ul>` : ''}
          <p class="g-px-go"><i>${pxGo() === 'Tap' ? 'Tap' : 'Enter'}</i>review${x.shop ? ' and browse' : ' before spending time'}</p>`);
      } else if (kind === 'link') {
        const l = G.LINKS[id], x = personNote(l, slot), por = x.met ? G.portrait(l.id, 'neutral') : null;
        panel.innerHTML = ticket(pic, `<p class="g-kicker">${esc(G.linkPlace(l))}</p><h2>${esc(G.linkName(l))}</h2>
          ${x.met ? `<p class="g-tk-tags"><span>${esc(l.arcana)}</span></p>` : '<p class="g-tk-tags"><span class="new">Someone new</span></p>'}
          <p class="g-px-about">${esc(x.met ? `${l.arcana} · ${x.note}` : x.st.ok && l.approach ? l.approach : x.note)}</p>
          ${x.met && x.st.ok ? `<ul class="g-px-gets"><li><b>${esc(x.st.after ? 'Time together' : 'Deepen your bond')}</b><small>Uses this time slot.</small></li></ul>` : ''}
          ${x.met && x.st.ok && x.hint?.note && ['opens', 'story', 'quiet'].includes(x.hint.key) ? `<p class="g-px-bank">${esc(x.hint.note)}</p>` : ''}
          <p class="g-px-go">${x.st.ok ? `<i>${pxGo() === 'Tap' ? 'Tap' : 'Enter'}</i>spend time together` : 'Not today.'}</p>`, `<span class="g-px-person">${por ? `<img src="${por}" alt="">` : '<i>?</i>'}</span>`);
      } else if (kind === 'trace') {
        const l = G.LINKS[id], por = G.portrait(l.id, 'neutral');
        panel.innerHTML = ticket(pic, `<p class="g-kicker">${esc(a.name)}</p><h2>${esc(l.short)}</h2><p class="g-px-about">Something of ${esc(l.short)}'s is still here.</p><ul class="g-px-gets"><li><small>Uses this time slot.</small></li></ul>`, `<span class="g-px-person trace">${por ? `<img src="${por}" alt="">` : '<i>?</i>'}</span>`);
      } else if (kind === 'job') {
        const j = G.D.jobs.find(v => v.id === id), st = G.jobState(j.id), ok = G.jobOk(j, slot);
        panel.innerHTML = ticket(pic, `<p class="g-kicker">Part-time job</p><h2>${esc(j.name)}</h2><p class="g-px-about">${esc(st.hired ? j.role : j.blurb || j.role)}</p>
          <ul class="g-px-gets"><li><b>¥${G.jobPay(j).pay.toLocaleString()} a shift</b></li>${st.hired ? `<li><small>${esc(raiseWord(j))}</small></li>` : ''}<li><small>${esc(Object.keys(j.stats).map(k2 => G.D.stats.stats[k2]?.name).filter(Boolean).join(', '))}</small></li><li><small>${st.hired ? 'Uses this time slot.' : 'Asking about work uses no time.'}</small></li></ul>
          ${st.hired && !ok.ok ? `<p class="g-warn">${esc(ok.why)}</p>` : ''}<p class="g-px-go"><i>${pxGo() === 'Tap' ? 'Tap' : 'Enter'}</i>${st.hired ? 'review the shift' : 'ask about work'}</p>`);
      }
    };
    pxWire(paint);
    const sec = main.querySelector('.g-city-area');
    main.querySelector('[data-back]').addEventListener('click', () => goOut(slot));
    sec.addEventListener('keydown', e => { if (e.key === 'Escape' && !e.metaKey && !e.ctrlKey && !e.altKey) { e.preventDefault(); goOut(slot); } });
    const blocked = b => { if (b.getAttribute('aria-disabled') !== 'true') return false; G.sfx('femc-back'); return true; };
    main.querySelectorAll('[data-link]').forEach(b => b.addEventListener('click', () => { if (!blocked(b)) playLink(G.LINKS[b.dataset.link]); }));
    main.querySelectorAll('[data-trace]').forEach(b => b.addEventListener('click', () => { if (!blocked(b)) playLink(G.LINKS[b.dataset.trace], false, G.nextTrace(G.LINKS[b.dataset.trace])); }));
    // Activities you can't do right now still open their review, which says why (its confirm stays off).
    main.querySelectorAll('[data-act]').forEach(b => b.addEventListener('click', () => previewActivity(G.activities().find(x => x.id === b.dataset.act), slot, a)));
    main.querySelectorAll('[data-job]').forEach(b => b.addEventListener('click', () => { if (!blocked(b)) previewJob(G.D.jobs.find(x => x.id === b.dataset.job), slot, a); }));
    cityCut();
    const first = main.querySelector('.g-pcard:not([aria-disabled])') || main.querySelector('.g-pcard');
    if (first) { paint(first); first.focus({ preventScroll: true }); }
  }
  function previewActivity(x, slot, a) {
    if (x.club) return previewClub(x, slot, a);
    const preview = G.activityInfo(x), ok = G.activityOk(x, slot);
    const o = overlay(`<p class="g-kicker">${esc(a.name)} · ${esc(x.spot)}</p><h2>${esc(x.name)}</h2>
      ${x.about ? `<p class="g-note">${esc(x.about)}</p>` : ''}<p>${esc(preview.benefit)}</p><ul class="g-gains"><li>${esc(preview.cost)}</li><li>${esc(preview.time)}</li></ul>
      ${ok.ok ? '' : `<p class="g-warn">${esc(ok.why)}</p>`}
      <div class="g-row"><button type="button" class="g-btn pink" data-confirm${ok.ok ? '' : ' disabled'}>${x.booth ? 'Step inside' : x.gacha === 'velvet' ? 'Open the door' : x.gacha ? 'Walk over' : x.shop ? 'Browse shop' : 'Spend time here'}</button><button type="button" class="g-btn" data-close>Back</button></div>`, 'g-activity-preview');
    o.el.querySelector('[data-confirm]').addEventListener('click', () => {
      o.close();
      if (!G.activityOk(x, slot).ok) return areaView(slot, a);
      doActivity(x, slot, a);
    });
  }
  function doActivity(x, slot, a) {
    // The capsule machine and the Velvet Room (gacha.js): free to walk up to, no time spent.
    if (x.gacha && window.FemcGacha) return window.FemcGacha.open(x.gacha, () => areaView(slot, a));
    if (x.shop) return openShop(x.shop, () => areaView(slot, a));
    if (x.club) return playClub(x, slot, a);
    // The photo booth (booth.js): its own panel; Print pays and spends the slot, then its line plays here. Leaving costs nothing.
    if (x.booth && window.FemcBooth) {
      const bo = window.FemcBooth.open({ act: x, slot, onCancel: () => areaView(slot, a),
        onDone: r => SC.play({ scene: [{ n: r.text }], place: r.place, time: slot === 'evening' ? 'Evening' : G.slotName(slot), label: `${x.name} · ${r.rec.kind === 'solo' ? 'Solo shoot' : G.name(r.rec.who)}`, onDone: () => advance() }) });
      if (bo) return;
    }
    const r = G.doActivity(x);
    // Sometimes someone turns up (data/living-runins.js): their scene plays on the end of this one.
    const ri = G.runInDue({ act: x.id, area: a.id, slot });
    SC.play({ scene: [{ n: r.text }, ...(ri ? ri.scene : [])], place: r.place, time: slot === 'evening' ? 'Evening' : G.slotName(slot), label: ri ? `${x.name} · ${ri.label || G.name(ri.who)}` : undefined,
      onDone: () => { if (ri) G.finishRunIn(ri.id); advance(); } });
  }
  /* ── Clubs (places.js clubs, data/clubs.js): join on a club day (the first practice), then practice on its days. ── */
  function previewClub(x, slot, a) {
    const st = G.clubState(x.id), ok = G.activityOk(x, slot), pv = G.activityInfo(x);
    const days = (x.days || []).map(d => ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d]).join(', ');
    const lead = x.link && G.isMet(x.link) ? ` ${G.LINKS[x.link]?.short || ''} is in it.` : '';
    const o = overlay(`<p class="g-kicker">${esc(a.name)} · ${esc(x.spot)} · ${st.joined ? 'Your club' : 'Club'}</p><h2>${esc(x.name)}</h2>
      ${x.about ? `<p class="g-note">${esc(x.about)}${esc(lead)}</p>` : ''}<p>${esc(pv.benefit)} every practice</p>
      <ul class="g-gains"><li>Meets after school: ${esc(days)}</li><li>${st.joined ? `${st.sessions} practice${st.sessions === 1 ? '' : 's'} so far` : 'Joining is free; the first practice is today.'}</li><li>Uses this time slot.</li></ul>
      ${ok.ok ? '' : `<p class="g-warn">${esc(ok.why)}</p>`}
      <div class="g-row"><button type="button" class="g-btn pink" data-confirm${ok.ok ? '' : ' disabled'}>${st.joined ? 'Go to practice' : 'Join the club'}</button><button type="button" class="g-btn" data-close>Back</button></div>`, 'g-activity-preview g-club-preview');
    o.el.querySelector('[data-confirm]').addEventListener('click', () => { o.close(); if (!G.activityOk(x, slot).ok) return areaView(slot, a); playClub(x, slot, a); });
  }
  function playClub(x, slot, a) {
    const st = G.clubState(x.id);
    if (!st.joined) G.joinClub(x);
    const pk = G.clubScene(x), ri = G.runInDue({ club: x.id, area: a.id, slot });
    SC.play({ scene: [...pk.scene, ...(ri ? ri.scene : [])], place: x.place || `${a.name} · ${x.spot}`, time: G.slotName(slot), label: x.name, link: x.link && G.isMet(x.link) ? x.link : null,
      onDone: () => { G.finishClub(x, pk); if (ri) G.finishRunIn(ri.id); advance(); } });
  }
  // A job's raise in a few words (core.js raiseInfo): "Raise 1 of 3 · 4 shifts to the next" / "Top rate".
  function raiseWord(j, shifts = G.jobState(j.id).shifts) {
    const r = G.raiseInfo(j, shifts);
    if (!r.of) return '';
    if (r.top) return `Top rate (+${r.pct}%)`;
    return `${r.tier ? `Raise ${r.tier} of ${r.of} (+${r.pct}%) · ` : ''}${r.next.left} shift${r.next.left === 1 ? '' : 's'} to the ${r.tier ? 'next' : 'first'} raise`;
  }
  function previewJob(j, slot, a) {
    if (!G.jobState(j.id).hired) return jobFlow(j, slot, a);
    const preview = G.activityInfo(j);
    const o = overlay(`<p class="g-kicker">Part-time job</p><h2>${esc(j.name)}</h2><p>${esc(j.role)}</p>
      <ul class="g-gains"><li>Earn ¥${G.jobPay(j).pay.toLocaleString()}</li><li>${esc(preview.benefit)}</li><li>${esc(raiseWord(j))}</li><li>Uses this time slot.</li></ul>
      <div class="g-row"><button type="button" class="g-btn pink" data-confirm>Work a shift</button><button type="button" class="g-btn" data-close>Back</button></div>`, 'g-activity-preview');
    o.el.querySelector('[data-confirm]').addEventListener('click', () => { o.close(); if (G.jobOk(j, slot).ok) jobFlow(j, slot, a); else areaView(slot, a); });
  }
  function jobFlow(j, slot, a) {
    const st = G.jobState(j.id);
    if (!st.hired) {
      const why = G.lacking(j.needs);
      const o = overlay(`<p class="g-kicker">Part-time job</p><h2>${esc(j.name)}<small>${esc(j.role)}</small></h2><p>${esc(j.blurb)}</p>
        <ul class="g-gains"><li>¥${G.jobPay(j).pay.toLocaleString()} a shift (raises as you keep working)</li><li>${Object.keys(j.stats).map(k => G.D.stats.stats[k].name).join(', ')}</li><li>${j.slot === 'evening' ? 'Evenings' : 'Daytime'} · ${j.days.map(d => ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d]).join(', ')}</li></ul>
        ${why ? `<p class="g-warn">They want someone with ${esc(why)}.</p>` : ''}
        <div class="g-row">${why ? '' : '<button type="button" class="g-btn pink" data-y>Take the job</button>'}<button type="button" class="g-btn" data-close>${why ? 'Maybe later' : 'Not now'}</button></div>`);
      o.el.querySelector('[data-y]')?.addEventListener('click', () => { G.hire(j); o.close(); G.toast('job', `Hired at ${j.name}.`); G.save(); areaView(slot, a); });
      return;
    }
    const pk = G.shiftScene(j), ri = G.runInDue({ job: j.id, area: j.area, slot });
    SC.play({ scene: [...pk.scene, ...(ri ? ri.scene : [])], place: j.place, time: slot === 'evening' ? 'Evening' : G.slotName(slot), label: j.name,
      onDone: () => { G.finishShift(j, pk); if (ri) G.finishRunIn(ri.id); advance(); } });
  }

  /* ── Links ── */
  function playLink(l, forcedStory, trace, opts = {}) {
    const p = G.progress(l.id);
    const pick = G.linkScene(l, trace);
    const r = pick.r;
    const rank = l.ranks[r] || {};
    SC.play({
      scene: withGiftAsk(pick, l), place: pick.place, time: pick.time || rank.time || (S().slot === 'evening' ? 'Evening' : G.slotName(S().slot)),
      title: pick.kind === 'rank' || pick.kind === 'after' || pick.kind === 'trace' ? pick.title || null : null, label: pick.kind === 'rank' ? `${l.short} · Rank ${r + 1}` : pick.kind === 'after' ? `${l.short} · ${G.isMaxed(l) ? 'MAX' : `Rank ${r}`}` : l.short, link: l.id,
      music: pick.music || (/^Persona 5/.test(l.from || '') ? 'p5' : null), // the Persona 5 cast: Beneath the Mask
      onBattle: (b, snap, cont) => battleCard(b, null, cont),
      onDone: res => {
        const bonus = opts.bonus && ['rank', 'hangout'].includes(pick.kind) ? opts.bonus : 0;
        if (bonus) G.toast('perk', `Plans kept with ${l.short}: +${bonus} ♪`);
        const out = G.finishLink(l, pick.kind, r, (res.gained || 0) + bonus);
        const done = () => { G.save(); advance(); };
        if (out.reversed) return SC.rankUp(l, out.rank, done, true);
        if (out.repaired || out.after) return done();
        const after = () => (out.up ? SC.rankUp(l, out.rank, done) : done());
        if (out.req) SC.meter(l, r, out.from, out.to, out.req, out.up, after); else after();
        void p; void forcedStory;
      }
    });
  }

  /* Gifts (P5X-style, data/gifts.js): only an ordinary hangout opens with "Give a gift?" when Solar carries any, after the
     scene's opening place / backdrop / music lines (Kat, Nov 3: never in a rank scene, a story rank's hangout, time together at
     MAX, repairs or traces: only time together that isn't part of their story). */
  function withGiftAsk(pick, l) {
    const scene = pick.scene || [];
    if (pick.kind !== 'hangout' || pick.story || !G.canGift || !G.canGift(l)) return scene;
    let i = 0;
    while (i < scene.length && scene[i] && scene[i].n === undefined && scene[i].t === undefined && (scene[i].place !== undefined || ['bg', 'music', 'cg', 'dark', 'faces'].some(k => k in scene[i])) && !scene[i].choose) i += 1;
    return [...scene.slice(0, i), { giftAsk: l.id }, ...scene.slice(i)];
  }

  /* ── The dorm at night ── */
  function evening(info) {
    screenMusic('dorm');
    setBg('iwatodaidorm-livingroom-night');
    const s = S();
    const tt = G.tartarusOk();
    const homeLinks = Object.values(G.LINKS).filter(l => G.areaById(G.homeOf(l).area)?.id === 'dorm' || /^Iwatodai Dorm/.test(G.homeOf(l).area || '')).filter(l => G.linkStatus(l, s.day, 'evening').ok);
    const traces = G.tracesAt('dorm', 'evening');
    const book = s.books.owned.find(b => !s.books.done.includes(b));
    const jobs = G.D.jobs.filter(j => G.jobState(j.id).hired && j.slot === 'evening');
    const dorm = G.dormActs(), desk = dorm.filter(a => a.desk);
    const secrets = s.spent[`${s.day}-evening`] ? [] : G.secretsDue(); // a hidden link's quiet option (My Melody)
    const opt = (id, label, sub, ok = true, cls = '') => `<button type="button" class="g-night ${cls}" data-n="${id}"${ok ? '' : ' disabled'}><b>${label}</b><small>${esc(sub)}</small></button>`;
    // Solar at the right edge on wide screens (solstice-hud.css hides her on phones).
    const look = homeLook();
    const fig = `<div class="g-home-fig${look ? (look.hd ? ' hd' : ' look') : ''}" aria-hidden="true"${look ? ` data-look="${look.id}"` : ''}><i class="g-hf-slash"></i><img src="${look ? look.src(look.hd ? look.hd[0] : 5) : homePose('thinking')}" alt=""></div>`;
    show(`${fig}<section class="g-dorm"><div class="g-map-head" data-ghost="Evening"><p class="g-kicker">Evening · Iwatodai Dorm</p><h1>Tonight</h1>
      <p class="g-map-sub">${info.moon.days != null && info.moon.days <= 3 && !info.moon.full ? `The moon is almost full. ${info.moon.days} day${info.moon.days === 1 ? '' : 's'} to go.` : esc(G.crushLine('evening.sub') || 'The lounge smells like instant ramen. What now?')}</p></div>
      <div class="g-nights">
        ${G.dungeonOpen() ? opt('tartarus', DG.name, tt.ok ? `${DG.go} Solar will be tired tomorrow.${s.condition === 'tired' ? ' She’s already tired.' : ''}` : tt.why, tt.ok, 'tt') : ''}
        ${opt('study', 'Study', G.studyInfo(), true)}
        ${book ? opt('read', 'Read', G.bookById(book)?.name || 'A book') : ''}
        ${dorm.filter(a => !a.desk).map(a => { const ok = G.dormOk(a), pv = G.dormInfo(a); return opt(`dorm:${a.id}`, esc(a.name), ok.ok ? `${pv.benefit}${a.cost ? ` · ¥${a.cost.toLocaleString()}` : ''}` : ok.why, ok.ok, a.perk ? 'perk' : ''); }).join('')}
        ${desk.length ? opt('desk', 'Your desk', `${desk.map(a => a.name).join(' · ')}`, true) : ''}
        ${opt('rest', 'Rest', s.condition === 'good' || s.condition === 'great' ? 'Go to bed early.' : 'Shake off being ' + G.D.stats.conditions[s.condition].name.toLowerCase() + '.')}
        ${jobs.map(j => { const ok = G.jobOk(j, 'evening'); return opt(`job:${j.id}`, `Work · ${esc(j.name)}`, ok.ok ? `¥${G.jobPay(j).pay.toLocaleString()}` : ok.why, ok.ok); }).join('')}
        ${homeLinks.map(l => opt(`link:${l.id}`, `${esc(G.linkName(l))}`, `${l.arcana} · ${G.homeOf(l).spot ? G.homeOf(l).spot.toLowerCase() : 'in the lounge'}`, true, 'who')).join('')}
        ${traces.map(t => opt(`trace:${t.link.id}`, esc(t.entry.place ? t.entry.place.split(' · ').pop() : t.link.short), `Something of ${t.link.short}'s is still here.`, true, 'who trace')).join('')}
        ${secrets.map(l => opt(`secret:${l.id}`, esc(l.secret.label || 'Something’s different tonight'), l.secret.sub || '', true, 'secret')).join('')}
        ${opt('out', 'Go out', 'Iwatodai at night')}
      </div></section>`, 'is-dorm');
    main.querySelectorAll('[data-n]').forEach(b => b.addEventListener('click', () => nightChoice(b.dataset.n, info)));
    homeFig();
    outfitLine();
  }
  /* Outfit lines (Nov 4 2026; core.js outfitLineDue, data/outfit-lines.js): a friend's one-line reaction to what Solar wears,
     as a small bubble by her figure (bottom of the screen on phones). It waits a moment so a date card or scene can open
     first, and is only marked seen once it actually shows. Tap or Enter (when the focus isn't on a choice) moves to the next
     line or closes it; each line also moves on by itself. Leaving the screen removes it (show() replaces #g-main). */
  function outfitLine() {
    if (!G.outfitLineDue || !G.outfitLineDue()) return;
    setTimeout(() => {
      const e = G.outfitLineDue();
      if (!e || !main.querySelector('.g-dorm') || main.querySelector('.g-oline')
        || document.querySelector('.gs, .gs-rank, .g-datecard, .g-actcard, .g-overlay, .g-statcard')) return;
      G.seeOutfitLine(e);
      const who = G.LINKS[e.who], nm = (who && who.short) || G.name(e.who), face = G.portrait(e.who, e.f || 'happy');
      const el = document.createElement('button');
      el.type = 'button'; el.className = 'g-oline'; el.dataset.who = e.who; el.dataset.look = e.look;
      el.setAttribute('aria-live', 'polite');
      let k = 0, timer = 0;
      const paint = () => {
        el.innerHTML = `${face ? `<img src="${face}" alt="">` : ''}<span><b>${esc(nm)}</b><span class="g-oline-t">${esc(e.lines[k])}</span><i aria-hidden="true">${k < e.lines.length - 1 ? '▸' : '✕'}</i></span>`;
        clearTimeout(timer); timer = setTimeout(next, Math.max(4200, e.lines[k].length * 70));
      };
      const close = () => { clearTimeout(timer); removeEventListener('keydown', key, true); el.classList.add('out'); setTimeout(() => el.remove(), reduced.matches ? 0 : 260); };
      const next = () => { if (!el.isConnected) return close(); if (++k < e.lines.length) paint(); else close(); };
      const key = ev => {
        if (!el.isConnected) { removeEventListener('keydown', key, true); return; }
        if (ev.key !== 'Enter' && ev.key !== ' ') return;
        if (document.activeElement && document.activeElement !== el && document.activeElement.closest('.g-dorm, .g-hud, .g-overlay')) return;
        ev.preventDefault(); ev.stopPropagation(); next();
      };
      el.addEventListener('click', ev => { ev.stopPropagation(); next(); });
      addEventListener('keydown', key, true);
      paint(); main.appendChild(el);
      G.sfx && G.sfx('femc-text');
    }, 900);
  }
  /* Solar on the evening screen (Kat, Oct 31): pinned large at the right while the list scrolls, changing pose as you scroll
     (a pop and a pink slash; scrolling back runs the poses backwards), leaning with the scroll, and reacting to the card under
     the pointer or keyboard focus. Poses: assets/femc/profile/solar-poses/ (Nov 1: twelve more from Kat's solar-poses-2 / -3,
     cut on the same scale with her feet on the bottom edge; `jump` keeps the air under her). Reduced motion: plain swaps, no lean. */
  const HOME_POSES = ['thinking', 'wave', 'peace', 'study', 'cheer', 'hair', 'ramen', 'heart', 'arms-crossed', 'watering', 'tease', 'shy',
    'phone', 'jump', 'stretch', 'lookback', 'evoker', 'sewing'];
  const HOME_REACT = [[/^tartarus$/, 'evoker'], [/^rest$/, 'stretch'], [/^(study|read)$/, 'study'], [/^dorm:cook/, 'ramen'], [/^dorm:roofgarden$/, 'watering'],
    [/^dorm:walkkoro$/, 'cheer'], [/^(desk|dorm:sew)/, 'sewing'], [/^link:/, 'heart'], [/^(trace|secret):/, 'wave'],
    [/^out$/, 'phone'], [/^job:/, 'peace'], [/^dorm:/, 'hair']];
  /* Her look on the evening screen (2026-11-01): the outfit she wears in the Wardrobe (while "Outfits in scene portraits" is
     on), else the season's (Dec–Feb the Winter Coat, Jul–Aug Summer Session), else the usual poses. Outfit art is the
     battle pose sheet: 5 (standing) and 4 while the list scrolls, 0 (her stance) on Tartarus.
     HD sets (2026-11-03, tools/femc-hd-poses.py; ready.js skins[<look>].hd / hdv): a look with Kat's single-figure poses
     rotates through them like her own look (HOME_POSES order, only the poses the set has) and reacts with the set's matching
     pose (HOME_REACT); a reaction pose the set lacks keeps the scroll pose, so she never changes clothes mid-hover. Her own
     poses are HD too (profile/solar-poses/, ready.js own.hdv for ?v=). */
  const HOME_SEASON = { 12: 'sk-wintercoat', 1: 'sk-wintercoat', 2: 'sk-wintercoat', 7: 'sk-summersession', 8: 'sk-summersession' };
  // Another game's own everyday poses (FEMC_GAME_CONFIG.homePoses = { dir, v, poses }; Equinox, Nov 17): only the poses it lists
  // rotate, and a reaction pose it lacks keeps the scroll pose. Unset = Solstice's own set, exactly as before.
  const ALT_POSES = (window.FEMC_GAME_CONFIG || {}).homePoses;
  const homePose = p => ALT_POSES ? `${G.base}${ALT_POSES.dir}${p}.webp?v=${ALT_POSES.v || 1}` : `${G.base}assets/femc/profile/solar-poses/${p}.webp?v=${((window.FEMC_ART_READY || {}).own || {}).hdv || 1}`;
  function homeLook() {
    const C = window.FemcCosmetics;
    if (!C || (C.portraitsOn ? !C.portraitsOn('solar') : C.cs().portraits === false)) return null;
    // Seasonal outfits are Solstice looks: never in another game (Equinox, Kat, Dec 5 2026: no Solstice outfit anywhere there).
    const worn = C.onIn('skin:solar'), x = worn || (G.settings().seasonLook !== false && !ALT_POSES ? C.byId(HOME_SEASON[G.dayInfo().date.getMonth() + 1]) : null); // Settings → Story → Seasonal outfits (Kat, Nov 7)
    if (!x || !C.ready(x)) return null;
    const R = ((window.FEMC_ART_READY || {}).skins || {})[x.id] || {}, hd = R.hd && R.hd.length ? HOME_POSES.filter(p => R.hd.includes(p)) : null;
    if (hd && hd.length) return { id: x.id, hd, src: p => `${G.base}assets/femc/game/art/skins/${x.id}/hd/${p}.webp?v=${R.hdv || 1}` };
    return { id: x.id, src: k => `${G.base}assets/femc/game/art/skins/${x.id}/solar-pose-${k}.webp?v=2` };
  }
  function homeFig() {
    const fig = main.querySelector('.g-home-fig'), img = fig?.querySelector('img');
    if (!img) return;
    const lk = fig.dataset.look ? homeLook() : null;
    const ALT = !lk && ALT_POSES ? HOME_POSES.filter(p => ALT_POSES.poses.includes(p)) : null;
    const POSES = lk ? lk.hd || ['5', '4'] : ALT || HOME_POSES;
    const REACT = lk ? (lk.hd ? HOME_REACT.map(([re, p]) => [re, lk.hd.includes(p) ? p : null]) : [[/^tartarus$/, '0']]) : ALT ? HOME_REACT.map(([re, p]) => [re, ALT.includes(p) ? p : null]) : HOME_REACT;
    const src = p => (lk ? lk.src(p) : homePose(p));
    POSES.forEach(p => { const i = new Image(); i.src = src(p); });
    let pose = POSES[0], hover = null, lastY = main.scrollTop, lean = 0, raf = 0;
    const set = p => {
      if (!p || p === pose) return;
      pose = p; img.src = src(p);
      if (reduced.matches) return;
      fig.classList.remove('pop'); void fig.offsetWidth; fig.classList.add('pop');
    };
    const byScroll = () => {
      const max = Math.max(1, main.scrollHeight - main.clientHeight);
      const step = Math.min(POSES.length - 1, Math.floor((main.scrollTop / max) * POSES.length * .999));
      return main.scrollHeight - main.clientHeight < 40 ? POSES[0] : POSES[Math.max(0, step)];
    };
    const tick = () => { raf = 0; lean *= .82; fig.style.setProperty('--lean', lean.toFixed(2)); if (Math.abs(lean) > .05) raf = requestAnimationFrame(tick); };
    main.addEventListener('scroll', () => {
      if (!main.contains(fig)) return;
      const y = main.scrollTop, dy = y - lastY; lastY = y;
      if (!reduced.matches) { lean = Math.max(-6, Math.min(6, lean + dy * .08)); if (!raf) raf = requestAnimationFrame(tick); }
      if (!hover) set(byScroll());
    }, { passive: true });
    const react = b => { const m = REACT.find(([re]) => re.test(b.dataset.n)); hover = m ? m[1] : null; set(hover || byScroll()); };
    main.querySelectorAll('.g-dorm [data-n]').forEach(b => {
      b.addEventListener('pointerenter', () => react(b)); b.addEventListener('focus', () => react(b));
      const off = () => { hover = null; set(byScroll()); };
      b.addEventListener('pointerleave', off); b.addEventListener('blur', off);
    });
  }
  function nightChoice(n, info) {
    const s = S();
    const spend = tag => { s.spent[`${s.day}-evening`] = tag; G.save(); };
    if (n === 'study') {
      G.doStudy(); // rainy nights, Mitsuru's Study Hall, Jungwon's Tutor Session
      return SC.play({ scene: [{ n: G.vary('study', G.D.places.dorm.study.lines) }], place: "Iwatodai Dorm · Solar's Room", time: 'Evening', onDone: advance });
    }
    if (n === 'desk') return deskMenu(info);
    if (n.startsWith('dorm:')) return dormAct(G.dormActs().find(a => a.id === n.slice(5)));
    if (n === 'rest') { s.tonight = 'rest'; spend('rest'); return SC.play({ scene: [{ n: G.vary('rest', G.D.places.dorm.rest.lines) }], place: "Iwatodai Dorm · Solar's Room", time: 'Evening', onDone: advance }); }
    if (n === 'read') {
      const r = G.readTonight();
      const line = r.finished ? G.vary('read.finished', ['She read the last chapter of {book} and closed it, and sat with it in her lap for a while.']) : G.vary('read.chapter', ['She read a chapter of {book}, then another, until the words started sliding.']);
      return SC.play({ scene: [{ n: line.replace(/\{book\}/g, r.book.name) }], place: "Iwatodai Dorm · Solar's Room", time: 'Evening', onDone: advance });
    }
    if (n === 'out') return goOut('evening');
    if (n.startsWith('job:')) return jobFlow(G.D.jobs.find(j => j.id === n.slice(4)), 'evening', G.areaById(G.D.jobs.find(j => j.id === n.slice(4)).area));
    if (n.startsWith('link:')) return playLink(G.LINKS[n.slice(5)]);
    if (n.startsWith('trace:')) return playLink(G.LINKS[n.slice(6)], false, G.nextTrace(G.LINKS[n.slice(6)]));
    if (n.startsWith('secret:')) {
      const l = G.LINKS[n.slice(7)], x = l.secret;
      return SC.play({ scene: x.scene || [], place: x.place || "Iwatodai Dorm · Kitchen", time: x.time || 'Evening', music: x.music || null, label: x.label || '', link: l.id,
        onDone: res => { G.findSecret(l.id, res.gained || 0); advance(); } });
    }
    if (n === 'tartarus') return tartarusPrompt();
  }
  // An evening activity at home (places.js dorm.acts): the stats, then a line of narration in its place.
  function dormAct(a) {
    if (!a || !G.dormOk(a).ok) return evening(G.dayInfo());
    const r = G.doDorm(a);
    SC.play({ scene: [{ n: r.text }], place: r.place, time: 'Evening', onDone: advance });
  }
  // Solar's desk: the crafts and hobbies in her room (sewing, fixing things, retro games, the keyboard; sewing with Hyein).
  function deskMenu(info) {
    const acts = G.dormActs().filter(a => a.desk);
    const o = overlay(`<p class="g-kicker">Evening · Solar's room</p><h2>Your desk<small>One project tonight</small></h2>
      <div class="g-desk">${acts.map(a => { const ok = G.dormOk(a), pv = G.dormInfo(a); return `<button type="button" class="g-night${a.perk ? ' perk' : ''}" data-desk="${a.id}"${ok.ok ? '' : ' disabled'}><b>${esc(a.name)}</b><small>${esc(a.sub || '')}</small><small class="g-desk-gain">${esc(ok.ok ? `${pv.benefit}${a.cost ? ` · ¥${a.cost.toLocaleString()}` : ''}` : ok.why)}</small></button>`; }).join('')}</div>
      <div class="g-row"><button type="button" class="g-btn" data-close>Back</button></div>`, 'g-desk-ov');
    o.el.querySelectorAll('[data-desk]').forEach(b => b.addEventListener('click', () => { o.close(); dormAct(acts.find(a => a.id === b.dataset.desk)); }));
    void info;
  }
  function tartarusPrompt() {
    const s = S(), av = G.available().filter(x => x !== 'solar');
    // Only suggest companions before the first selection; an empty saved team is intentional.
    let party = Array.isArray(s.tartarus.lastParty) ? s.tartarus.lastParty.filter(x => av.includes(x)) : av.slice(0, 3);
    const nav = G.navigator();
    const o = overlay(`<div class="g-tt"><p class="g-kicker">The Dark Hour · ${esc(DG.name)}</p><h2>${esc(DG.ask)}<small>Floors open up to ${DG.floor(G.floorCap())} · best ${DG.floor(s.tartarus.maxFloor || 0)}</small></h2>
      <p>Pick up to three to go in with Solar.${nav ? ` ${esc(G.name(nav))} will navigate.` : ''}</p>
      <div class="g-party"><span class="g-chip on lock">Solar</span>${av.map(m => `<button type="button" class="g-chip${party.includes(m) ? ' on' : ''}" data-m="${m}" aria-pressed="${party.includes(m)}">${esc(G.name(m))}</button>`).join('')}</div>
      ${s.condition === 'tired' ? '<p class="g-warn">Solar is already Tired. Going again will make her Sick.</p>' : ''}
      <div class="g-row"><button type="button" class="g-btn pink" data-go>${esc(DG.enter)}</button><button type="button" class="g-btn" data-menu>Party &amp; equipment</button><button type="button" class="g-btn" data-close>Not tonight</button></div></div>`, 'g-tt-ov');
    // The field menu (party, tactics, equipment) on top; the chips here follow what it changed.
    o.el.querySelector('[data-menu]').addEventListener('click', () => {
      s.tartarus.lastParty = [...party];
      const b = G.ensureBattleSave(); if (b) { b.party = party.slice(); G.saveQuiet(); }
      window.FemcMenu?.open('party', { onClose: () => {
        party = (G.ensureBattleSave()?.party || party).filter(x => av.includes(x)).slice(0, 3);
        o.el.querySelectorAll('[data-m]').forEach(x => { const on = party.includes(x.dataset.m); x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
        o.el.querySelector('[data-menu]')?.focus();
      } });
    });
    o.el.querySelectorAll('[data-m]').forEach(b => b.addEventListener('click', () => {
      const m = b.dataset.m;
      if (party.includes(m)) party = party.filter(x => x !== m); else if (party.length < 3) party.push(m);
      o.el.querySelectorAll('[data-m]').forEach(x => { const on = party.includes(x.dataset.m); x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
    }));
    o.el.querySelector('[data-go]').addEventListener('click', () => {
      s.tartarus.lastParty = [...party];
      G.save();
      o.close();
      battleCard({ title: DG.name, desc: `Explore ${DG.from} with ${['Solar', ...party.map(G.name)].join(', ')}. ${DG.explore}`, party: ['solar', ...party], forced: false }, null, () => {
        s.spent[`${s.day}-evening`] = 'tartarus';
        G.save();
        advance();
      }, 'tartarus');
    });
  }

  /* ── The field menu (menu.js): party, Personas, skills, equipment, items, status, social links, journal, calendar ── */
  function openStatus(tab) {
    if (dh || !window.FemcMenu) return;
    window.FemcMenu.open(tab === 'stats' ? 'status' : tab);
  }

  /* ── Phone. The list: newest conversation on top (latest message's day, then its sequence), unread badges, a "Reply" tag
     where an answer is waiting, and Read all. A conversation: what was already read shows at once; new texts arrive one at
     a time (a typing bubble, then the message, a soft pop), and Solar's answer types out in the compose bar and sends with a
     whoosh. Pace: the Text speed setting (Instant shows everything at once) and Auto (Slow / Fast stretch or tighten the gap
     between bubbles); reduced motion shows everything at once. Skip, a tap on the conversation, or Enter / Space while it
     plays fast-forwards. Everything is already in the save before it animates, so closing mid-way loses nothing. ── */
  function phonePace() {
    const st = G.settings();
    const text = { slow: 1.45, normal: 1, fast: 0.5, instant: 0 }[st.text] ?? 1;
    const auto = { off: 1, slow: 1.4, normal: 1, fast: 0.65 }[st.auto] ?? 1;
    return { text, auto, instant: !text || reduced.matches };
  }
  // The phone's weather app, P5-style: today and the next four days (core.js forecast), and the spell it's part of.
  function forecastHtml() {
    const days = G.forecast(5); if (!days.length) return '';
    const spell = days[0].spell, wet = days.filter(d => d.wet).length;
    const note = days[0].kind === 'storm' ? 'Storm warning today. The pier and the beach are closed.' : days[0].wet && G.D.places.rainyDay?.note ? G.D.places.rainyDay.note : wet >= 3 ? 'A wet few days ahead. Take an umbrella.' : days[0].kind === 'snow' && G.D.places.snowDay?.note ? G.D.places.snowDay.note : days.some(d => d.kind === 'snow') ? 'Snow in the forecast.' : ''; // snowDay: an epilogue world's own (Runners)
    return `<section class="g-ph-wx" aria-label="Forecast"><p class="g-ph-wx-h">${esc(S().epi?.place && S().epi.place !== 'Every world' ? (window.FemcEpilogue?.placeName?.() || S().epi.place) : 'Iwatodai')} weather${spell ? `<small>${esc(spell)}</small>` : ''}</p><ol>${days.map((d, k) => `<li class="${k ? '' : 'today'}" data-wx="${esc(d.level)}"><b>${k ? esc(d.day) : 'Today'}</b>${wxIcon(d)}<small>${esc(d.name)}</small></li>`).join('')}</ol>${note ? `<p>${esc(note)}</p>` : ''}</section>`;
  }
  function openPhone(thread) {
    const s = S();
    let goLink = null; // an invitation said yes to: the hangout starts when the phone closes
    let goArea = null; // Who's Free: a row for right now jumps to Go Out with that area open when the phone closes
    const anim = { token: 0, skip: null, timer: null };
    const o = overlay(`<div class="g-phone"><div class="g-ph-top"><button type="button" class="g-ph-back" aria-label="Back">‹</button><b>Messages</b><button type="button" data-close aria-label="Close">✕</button></div>
      <div class="g-ph-bar"></div><div class="g-ph-body" aria-live="polite"></div>
      <div class="g-ph-compose" hidden aria-hidden="true"><p class="g-ph-draft"></p><span class="g-ph-send">↑</span></div><div class="g-ph-reply"></div></div>`, 'g-phone-ov', () => {
      stop();
      if (goLink) { const l = goLink; goLink = null; setTimeout(() => playLink(l), 0); }
      else if (goArea) {
        const g = goArea; goArea = null;
        // Jobs tab "Go now" (Kat, Nov 2): the shift starts straight away (hiring first if needed), from that area's page.
        const j = g.job && G.D.jobs.find(x => x.id === g.job), a = G.areaById(g.area);
        setTimeout(() => { if (g.area === 'dorm') return evening(G.dayInfo()); goOut(g.slot, g.area); if (j && a && G.jobOk(j, g.slot).ok) jobFlow(j, g.slot, a); }, 0);
      }
    });
    // A phone case from the capsule machine (gacha.js; game.css .g-phone-ov[data-case]).
    const pcase = window.FemcGacha?.phoneCase(); if (pcase) o.el.dataset.case = pcase;
    // The epilogue's phone (Nov 3 2026): the world's own look (epilogue.css [data-world]), Messages and Contacts only.
    const EPI = s.epi && window.FemcEpilogue ? window.FemcEpilogue : null;
    if (EPI) o.el.dataset.world = G.world() || s.epi.world;
    const $p = sel => o.el.querySelector(sel);
    const body = $p('.g-ph-body'), reply = $p('.g-ph-reply'), back = $p('.g-ph-back'), title = $p('.g-ph-top b'), bar = $p('.g-ph-bar');
    const compose = $p('.g-ph-compose'), draft = $p('.g-ph-draft');
    const stop = () => { anim.token += 1; clearTimeout(anim.timer); anim.skip = null; o.el.classList.remove('g-ph-playing'); };
    const focusIn = el => setTimeout(() => el?.isConnected && el.focus({ preventScroll: true }), 40);
    const pending = id => !!(s.phone.pending[id] && G.textById(s.phone.pending[id])) || s.phone.invite?.link === id || !!G.dayInvitePending(id);
    /* The phone's apps (2026-11-01): Messages, Who's Free (P5X-style: who's at their spot today and the next few days) and
       Contacts (a card per met link). The tab strip sits at the top of each list; a contact card's ‹ goes back to Contacts. */
    let tab = 'msgs';
    const tabsHtml = () => `<nav class="g-ph-tabs" aria-label="Phone apps">${(EPI ? [['msgs', 'Messages'], ...(window.FemcSugram?.has() ? [['gram', `${FemcSugram.name?.() || 'SUgram'}${FemcSugram.unread() ? ' •' : ''}`]] : []), ['people', 'Contacts']] : [['msgs', 'Messages'], ['free', 'Who’s free'], ['jobs', 'Jobs'], ['people', 'Contacts']]).map(([k, t]) => `<button type="button" data-tab="${k}"${tab === k ? ' class="on" aria-current="page"' : ''}>${t}</button>`).join('')}</nav>`;
    const wireTabs = () => body.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => { if (b.dataset.tab === tab) return; tab = b.dataset.tab; delete title.dataset.gram; G.sfx('femc-click'); home(); focusIn(body.querySelector(`[data-tab="${tab}"]`)); }));
    const home = () => (tab === 'gram' ? gramApp() : tab === 'free' ? freeApp() : tab === 'jobs' ? jobsApp() : tab === 'people' ? (EPI ? epiPeople() : peopleApp()) : list());
    const face = id => { const pic = G.portrait(id, 'neutral'); return `<i>${pic ? `<img src="${pic}" alt="">` : esc((G.LINKS[id]?.short || '?')[0])}</i>`; };
    const rkChip = l => { const p = G.progress(l.id); return `<em class="g-ph-rk">${G.isMaxed(l) ? 'MAX' : `R${p.rank}`}${p.route === 'romance' ? ' <span class="g-ph-heart" aria-label="romance">♥</span>' : ''}</em>`; };
    const hintChip = h => (h && h.label && h.key !== 'max' ? `<small class="g-ph-hint k-${h.key}">${esc(h.label)}</small>` : '');
    const atFree = () => /\bis-(map|city|area|dorm)\b/.test(main.className) && !document.querySelector('.gs:not(.out)');
    const slotWord = (slot, info) => (slot === 'evening' ? 'Evening' : info.type === 'school' || info.type === 'exam' ? 'After school' : 'Daytime');
    // SUgram (Nov 7 2026; sugram.js documents it): the Runners epilogue's third app. gram = a post key to open on top of the feed.
    // Per world since Nov 11 (HOAX's HOAXgram): the tab says FemcSugram.name(); face = the contact-picture crop for handles without their own.
    const gramApp = (gram) => {
      stop(); delete title.dataset.card;
      reply.replaceChildren(); compose.hidden = true; bar.innerHTML = ''; bar.hidden = true;
      window.FemcSugram.open({ body, title, back, tabsHtml, wireTabs, face: faceImg }, { post: gram });
    };
    const freeApp = () => {
      stop();
      title.textContent = 'Who’s free'; back.hidden = true; reply.replaceChildren(); compose.hidden = true; bar.innerHTML = ''; bar.hidden = true;
      const days = G.whoFree(4), gone = G.goneLinks();
      const dayHtml = (x, k) => {
        const date = `${x.info.day} ${x.info.md}`, label = k === 0 ? 'Today' : k === 1 ? 'Tomorrow' : date;
        const rows = x.rows.map(r => {
          const go = r.now && !r.spent && atFree();
          const state = r.spent ? 'Seen today' : r.past ? 'Earlier' : go ? 'Go now ▸' : '';
          return `<button type="button" class="g-ph-row g-ph-fr${r.spent || r.past ? ' done' : ''}${go ? ' now' : ''}" data-fr="${r.link.id}"${go ? ` data-go="${r.slot}|${r.area}"` : ''}>${face(r.link.id)}<span><b>${esc(r.link.short)} ${rkChip(r.link)}</b><small>${esc([r.spot, r.areaName].filter(Boolean).join(' · '))} · ${esc(slotWord(r.slot, x.info))}</small>${hintChip(r.hint)}</span>${state ? `<em class="${go ? '' : 'g-ph-due'}">${esc(state)}</em>` : ''}</button>`;
        }).join('');
        return `<section class="g-ph-day"><h3>${esc(label)}${k > 1 ? '' : ` <small>${esc(date)}</small>`}</h3>${x.away ? '<p class="g-ph-empty">Away on a trip.</p>' : rows || '<p class="g-ph-empty">Nobody you know is free.</p>'}</section>`;
      };
      body.innerHTML = tabsHtml() + `<p class="g-ph-lede">Where the people you know will be, and when.</p>` + days.map(dayHtml).join('') +
        (gone.length ? `<section class="g-ph-day gone"><h3>Not around anymore</h3>${gone.map(l => `<button type="button" class="g-ph-row g-ph-fr done" data-fr="${l.id}">${face(l.id)}<span><b>${esc(l.short)} ${rkChip(l)}</b><small>Gone</small></span></button>`).join('')}</section>` : '');
      wireTabs();
      body.querySelectorAll('[data-fr]').forEach(b => b.addEventListener('click', () => {
        G.sfx('femc-click');
        if (b.dataset.go) { const [slot, area] = b.dataset.go.split('|'); goArea = { slot, area }; o.close(); return; }
        card(b.dataset.fr, 'free');
      }));
    };
    /* Jobs (2026-11-01, Kat's ask): today and the next three days, each known job's shift (G.jobsAhead, a pure read): slot,
       pay with perks, stats, hired or where to apply, the next shift's cue, greyed rows with the reason when closed. A row
       for right now jumps to Go Out with the job's area open (like Who's free). */
    const jobsApp = () => {
      stop();
      title.textContent = 'Jobs'; back.hidden = true; reply.replaceChildren(); compose.hidden = true; bar.innerHTML = ''; bar.hidden = true;
      const days = G.jobsAhead(4), statName = k => G.D.stats.stats[k]?.name || k;
      const dayHtml = (x, k) => {
        const date = `${x.info.day} ${x.info.md}`, label = k === 0 ? 'Today' : k === 1 ? 'Tomorrow' : date, tag = x.info.label || '';
        const rows = x.rows.map(r => {
          const go = r.now && atFree();
          const rw = r.hired ? raiseWord(r.job, r.shifts) : '';
          const status = r.hired ? `<small class="g-ph-jst hired">Hired${r.shifts ? ` · ${r.shifts} shift${r.shifts === 1 ? '' : 's'}` : ''}</small>${rw ? `<small class="g-ph-jst${r.raise?.top ? ' top' : ''}">${esc(rw)}</small>` : ''}` : `<small class="g-ph-jst">Not hired yet: ${r.needs ? `needs ${esc(r.needs)}` : `apply at ${esc(r.place)}`}</small>`;
          const gets = `¥${r.pay.toLocaleString()}${r.pay !== r.basePay ? ` <s>¥${r.basePay.toLocaleString()}</s>` : ''} · ${esc(Object.entries(r.stats).map(([s2, v]) => `${statName(s2)} +${v}`).join(', '))}`;
          const perks = r.perks.length ? `<small class="g-ph-jperk">${r.perks.map(p2 => `${esc(p2.name)} (${esc(p2.who)})${p2.pct ? ` +${p2.pct}%` : ''}`).join(' · ')}</small>` : '';
          const cue = r.ok && r.cue ? `<small class="g-ph-hint k-${r.cue.key === 'story' ? 'ready' : 'quiet'}">${esc(r.cue.label)}</small>` : '';
          const state = !r.ok ? r.why : go ? 'Go now ▸' : '';
          return `<button type="button" class="g-ph-row g-ph-job${r.ok ? '' : ' off'}${go ? ' now' : ''}" data-job="${r.job.id}"${go ? ` data-go="${r.slot}|${r.area}"` : ''}${r.ok ? '' : ' aria-disabled="true"'}><i class="g-ph-jslot">${r.slot === 'evening' ? '☾' : '☀'}</i><span><b>${esc(r.job.name)}</b><small>${esc(slotWord(r.slot, x.info))} · ${esc(G.areaById(r.area)?.name || '')}</small>${r.ok ? `<small class="g-ph-jpay">${gets}</small>` : ''}${status}${r.ok ? perks : ''}${cue}</span>${state ? `<em class="${go ? '' : 'g-ph-due'}">${esc(state)}</em>` : ''}</button>`;
        }).join('');
        return `<section class="g-ph-day"><h3>${esc(label)}${k > 1 ? '' : ` <small>${esc(date)}</small>`}${tag ? ` <small class="g-ph-dtag">${esc(tag)}</small>` : ''}</h3>${x.away ? '<p class="g-ph-empty">Away on a trip.</p>' : rows || '<p class="g-ph-empty">No work around yet.</p>'}</section>`;
      };
      body.innerHTML = tabsHtml() + `<p class="g-ph-lede">Shifts you could work, and what they pay.</p>` + days.map(dayHtml).join('');
      wireTabs();
      body.querySelectorAll('[data-job]').forEach(b => b.addEventListener('click', () => {
        if (!b.dataset.go) { G.sfx(b.getAttribute('aria-disabled') === 'true' ? 'femc-back' : 'femc-click'); return; }
        G.sfx('femc-click'); const [slot, area] = b.dataset.go.split('|'); goArea = { slot, area, job: b.dataset.job }; o.close();
      }));
    };
    const peopleApp = () => {
      stop();
      title.textContent = 'Contacts'; back.hidden = true; reply.replaceChildren(); compose.hidden = true; bar.innerHTML = ''; bar.hidden = true;
      const met = Object.values(G.LINKS).filter(l => G.isMet(l.id) && !l.hidden && l.status !== 'stub' && !(l.secret && !G.flag(l.secret.flag)));
      body.innerHTML = tabsHtml() + (met.length ? met.map(l => `<button type="button" class="g-ph-row g-ph-ct" data-ct="${l.id}">${face(l.id)}<span><b>${esc(l.short)} ${rkChip(l)}</b><small>${esc(l.arcana)}</small>${hintChip(G.rankHint(l))}</span></button>`).join('') : '<p class="g-note">No contacts yet.</p>');
      wireTabs();
      body.querySelectorAll('[data-ct]').forEach(b => b.addEventListener('click', () => { G.sfx('femc-click'); card(b.dataset.ct, 'people'); }));
    };
    /* Call / Message (2026-11-02, core.js phoneReach; data/phone-calls.js): free, once a week each, from rank 3. A call closes the
       phone and plays its scene; a message opens their thread with three topics to pick from (replies → topicFor). */
    let topicFor = null;
    const inScene = () => !!document.querySelector('.gs:not(.out)');
    const reachHtml = l => {
      const btn = (kind, label, icon) => {
        let r = G.phoneReach(l, kind); if (!r) return '';
        if (r.ok && kind === 'call' && inScene()) r = { ok: false, why: 'Not now' };
        return `<button type="button" class="g-ph-reachbtn${r.ok ? '' : ' off'}" data-reach="${kind}"${r.ok ? '' : ' aria-disabled="true"'}><b><i aria-hidden="true">${icon}</i>${label}</b>${r.ok ? '' : `<small>${esc(r.why)}</small>`}</button>`;
      };
      const h = btn('call', 'Call', '☎') + btn('msg', 'Message', '✉');
      return h ? `<div class="g-ph-reach">${h}</div>` : '';
    };
    const wireReach = id => body.querySelectorAll('[data-reach]').forEach(b => b.addEventListener('click', () => {
      if (b.getAttribute('aria-disabled') === 'true') { G.sfx('femc-back'); return; }
      G.sfx('femc-click');
      if (b.dataset.reach === 'msg') { topicFor = id; tab = 'msgs'; open(id); return; }
      const c = G.phoneCall(id); if (!c) return card(id, cardFrom);
      o.close();
      setTimeout(() => SC.play({ scene: c.scene, place: c.place || "Iwatodai Dorm · Solar's Room", time: c.time || G.slotName(S().slot), music: c.music || (['evening', 'late'].includes(S().slot) ? 'night' : 'tender'), label: `${c.link.short} · Call`, link: c.link.id,
        onDone: () => { const n = G.finishPhoneCall(c.link.id); if (n) G.toast('perk', `${c.link.short}: +${n} ♪`); run(); } }), 0);
    }));
    let cardFrom = 'people';
    /* The epilogue's Contacts (epilogue.js "The phone"): the world's people, a card each (picture, who they are to her, Call /
       Message, the things she knows so far), its own calls and topics; nothing here spends time or changes the story. */
    const epiPeople = () => {
      stop();
      title.textContent = 'Contacts'; back.hidden = true; reply.replaceChildren(); compose.hidden = true; bar.innerHTML = ''; bar.hidden = true;
      const list2 = EPI.contacts();
      body.innerHTML = tabsHtml() + (list2.length ? list2.map(c => `<button type="button" class="g-ph-row g-ph-ct" data-ct="${esc(c.id)}"><i>${avatarHtml(c.id)}</i><span><b>${esc(c.name)}</b><small>${esc(c.rel)}</small></span></button>`).join('') : '<p class="g-note">No contacts yet.</p>');
      wireTabs();
      body.querySelectorAll('[data-ct]').forEach(b => b.addEventListener('click', () => { G.sfx('femc-click'); epiCard(b.dataset.ct); }));
    };
    const epiReachHtml = id => {
      const btn = (kind, label, icon) => {
        let r = EPI.reach(id, kind); if (!r) return '';
        if (r.ok && kind === 'call' && inScene()) r = { ok: false, why: 'Not now' };
        return `<button type="button" class="g-ph-reachbtn${r.ok ? '' : ' off'}" data-reach="${kind}"${r.ok ? '' : ' aria-disabled="true"'}><b><i aria-hidden="true">${icon}</i>${label}</b>${r.ok ? '' : `<small>${esc(r.why)}</small>`}</button>`;
      };
      const h = btn('call', 'Call', '☎') + btn('msg', 'Message', '✉');
      return h ? `<div class="g-ph-reach">${h}</div>` : '';
    };
    const epiCard = id => {
      stop();
      const c = EPI.contactCard(id); if (!c) return epiPeople();
      cardFrom = 'people';
      title.textContent = c.name; title.dataset.card = '1'; back.hidden = false; reply.replaceChildren(); compose.hidden = true; bar.innerHTML = ''; bar.hidden = true;
      body.innerHTML = `<article class="g-ph-card g-epi-card-ct"><header><i class="g-av-big">${avatarHtml(id)}</i><div><p class="an">${esc(s.epi.place)}</p><h3>${esc(c.name)}</h3>${c.rel ? `<p class="rk">${esc(c.rel)}</p>` : ''}</div></header>
        ${epiReachHtml(id)}
        <h4>Things Solar knows</h4>${c.known.length ? `<ul class="g-ph-learned">${c.known.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : '<p class="g-ph-empty">Nothing yet.</p>'}
        <button type="button" class="g-ph-msgbtn" data-msg="${esc(id)}"${(s.phone.threads[id] || []).length ? '' : ' hidden'}>Messages ▸</button></article>`;
      body.querySelector('[data-msg]')?.addEventListener('click', () => { G.sfx('femc-click'); tab = 'msgs'; open(id); });
      body.querySelectorAll('[data-reach]').forEach(b => b.addEventListener('click', () => {
        if (b.getAttribute('aria-disabled') === 'true') { G.sfx('femc-back'); return; }
        G.sfx('femc-click');
        if (b.dataset.reach === 'msg') { topicFor = id; tab = 'msgs'; open(id); return; }
        const x = EPI.call(id); if (!x) return epiCard(id);
        o.close();
        setTimeout(() => SC.play({ scene: x.scene, place: x.place, time: x.time, music: x.music || (['evening', 'late'].includes(S().slot) ? 'night' : 'tender'), label: `${x.name} · Call`,
          onDone: () => run() }), 0);
      }));
      body.scrollTop = 0;
      focusIn(back);
    };
    const card = (id, from) => {
      stop();
      const l = G.LINKS[id], c = G.contactCard(l); if (!c) return;
      cardFrom = from || 'people';
      title.textContent = l.short; title.dataset.card = '1'; back.hidden = false; reply.replaceChildren(); compose.hidden = true; bar.innerHTML = ''; bar.hidden = true;
      const pic = G.portrait(id, 'happy') || G.portrait(id, 'neutral');
      const gift = (k, label) => `<li><b>${label}</b><span>${c.gifts[k].length ? c.gifts[k].map(esc).join(', ') : '?'}</span></li>`;
      const facts = [c.birthday ? ['Birthday', c.birthday] : null, c.days ? ['Their days', c.days] : null, ['Find them', c.gone ? 'Not around anymore.' : c.where], c.food ? ['Food', c.food] : null, c.hobbies ? ['Likes doing', c.hobbies] : null].filter(Boolean);
      body.innerHTML = `<article class="g-ph-card"><header>${pic ? `<img src="${pic}" alt="">` : `<i>${esc(l.short[0])}</i>`}<div><p class="an">${esc(l.numeral ? `${l.numeral} · ` : '')}${esc(l.arcana)}</p><h3>${esc(l.name)}</h3>
          <p class="rk">${G.isMaxed(l) ? 'MAX' : `Rank ${c.rank} of ${c.max}`}${c.romance ? ' · <span class="g-ph-heart">♥</span> Romance' : ''}</p>${c.hint && c.hint.label && c.hint.key !== 'max' ? `<p class="g-ph-hint k-${c.hint.key}">${esc(c.hint.label)}</p>` : ''}</div></header>
        ${c.hint && c.hint.note ? `<p class="g-ph-note">${esc(c.hint.note)}</p>` : ''}
        ${reachHtml(l)}
        <dl>${facts.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
        <h4>Gifts</h4><ul class="g-ph-gifts">${gift('loved', 'Loved')}${gift('liked', 'Liked')}${gift('meh', 'Shrugged')}${gift('no', 'Not for them')}</ul>
        <h4>Things Solar has learned</h4>${c.known.length ? `<ul class="g-ph-learned">${c.known.map(x => `<li><small>Rank ${x.rank}</small>${esc(x.t)}</li>`).join('')}</ul>` : '<p class="g-ph-empty">Nothing yet. Spend time together.</p>'}
        ${c.locked ? `<p class="g-ph-empty">More to learn as you get closer.</p>` : ''}
        <button type="button" class="g-ph-msgbtn" data-msg="${id}"${(s.phone.threads[id] || []).length ? '' : ' hidden'}>Messages ▸</button></article>`;
      body.querySelector('[data-msg]')?.addEventListener('click', () => { G.sfx('femc-click'); tab = 'msgs'; open(id); });
      wireReach(id);
      body.scrollTop = 0;
      focusIn(back);
    };

    const list = () => {
      stop();
      title.textContent = 'Messages'; back.hidden = true; reply.replaceChildren(); compose.hidden = true;
      const latest = id => (s.phone.threads[id] || []).at(-1) || {};
      const ids = Object.keys(s.phone.threads).sort((a, b) => {
        const x = latest(a), y = latest(b);
        return (y.d ?? -1) - (x.d ?? -1) || (y.seq || 0) - (x.seq || 0) ||
          G.SLOT_ORDER.indexOf(y.slot) - G.SLOT_ORDER.indexOf(x.slot) ||
          (s.phone.unread[b] || 0) - (s.phone.unread[a] || 0);
      });
      const n = G.unread();
      bar.innerHTML = `<span>${n ? `${n} unread` : ids.length ? 'All caught up' : ''}</span><button type="button" class="g-ph-readall" data-readall${n ? '' : ' disabled'}>Read all</button>`;
      bar.hidden = !ids.length;
      body.innerHTML = tabsHtml() + forecastHtml() + (ids.length ? ids.map(id => {
        const th = s.phone.threads[id], last = th[th.length - 1], u = s.phone.unread[id];
        const m = last ? msgParts(id, last) : { text: '' };
        const lead = !last ? '' : m.me ? 'You: ' : m.group && !m.notice ? `${m.name}: ` : '';
        return `<button type="button" class="g-ph-row${u ? ' unread' : ''}" data-th="${id}"><i>${avatarHtml(id)}</i><span><b>${esc(threadName(id))}</b><small>${esc(lead + m.text)}</small></span>${u ? `<em>${u}</em>` : pending(id) ? '<em class="g-ph-due">Reply</em>' : ''}</button>`;
      }).join('') : '<p class="g-note">No messages.</p>');
      body.querySelectorAll('[data-th]').forEach(b => b.addEventListener('click', () => open(b.dataset.th)));
      wireTabs();
      bar.querySelector('[data-readall]').addEventListener('click', () => {
        if (!G.markAllRead()) return;
        G.sfx('femc-click'); paintHud(); list();
        focusIn(body.querySelector('.g-ph-row'));
      });
    };

    // One bubble (or a group chat's notice). Consecutive texts from one sender in a group show the name once.
    let lastFrom = null;
    const bubble = (id, m, animate) => {
      const x = msgParts(id, m), p = document.createElement('p');
      if (x.notice) { p.className = 'g-ph-notice'; p.textContent = x.text; lastFrom = null; }
      else {
        p.className = `g-ph-msg ${x.me ? 'me' : 'them'}${x.group && !x.me ? ' group' : ''}`;
        if (x.group && !x.me && lastFrom !== m.from) { const b = document.createElement('b'); b.textContent = x.name; if (x.handle) { const h = document.createElement('small'); h.textContent = x.handle; b.append(' ', h); } p.append(b); }
        if (x.sticker) { p.classList.add('stk'); const im = document.createElement('img'); im.className = 'g-sticker'; im.src = x.sticker; im.alt = x.alt; p.append(im); }
        else if (x.photo != null) { p.classList.add('g-ph-tp'); p.append(window.FemcTextPhotos.node(G.base, m, x.photo, () => { body.scrollTop = body.scrollHeight; })); } // a text photo
        else p.append(x.text);
        lastFrom = m.from;
      }
      if (animate) p.classList.add('in');
      body.appendChild(p);
      body.scrollTop = body.scrollHeight;
      return p;
    };
    // Play messages [from, end) of a conversation, then call done. Instant when the pace says so.
    const play = (id, from, done) => {
      stop();
      const tok = anim.token, th = s.phone.threads[id] || [], queue = th.slice(from), pace = phonePace();
      const alive = () => tok === anim.token && o.el.isConnected && !o.el.classList.contains('out');
      let i = 0, dots = null;
      const finish = () => {
        if (!alive()) return;
        clearTimeout(anim.timer); dots?.remove(); dots = null; compose.hidden = true; draft.textContent = '';
        while (i < queue.length) bubble(id, queue[i++], false);
        anim.skip = null; o.el.classList.remove('g-ph-playing');
        done?.();
      };
      if (!queue.length) return finish();
      if (pace.instant) { if (queue.some(m => m.from !== 'solar')) phoneSfx('pop'); return finish(); }
      anim.skip = finish;
      o.el.classList.add('g-ph-playing');
      bar.innerHTML = '<span>…</span><button type="button" class="g-ph-skip" data-skip>Skip ▸▸</button>';
      bar.hidden = false;
      bar.querySelector('[data-skip]').addEventListener('click', e => { e.stopPropagation(); anim.skip?.(); focusIn(reply.querySelector('button') || back); });
      focusIn(bar.querySelector('[data-skip]'));
      const gap = () => Math.round(420 * pace.auto);
      const step = () => {
        if (!alive()) return;
        if (i >= queue.length) return finish();
        const m = queue[i], text = stickerSrc(m.sticker) ? '' : window.FemcTextPhotos?.ready(m) ? window.FemcTextPhotos.caption(G.sub(m.t)) : G.sub(m.t); // a sticker sends at once; a photo types only its caption
        if (m.from === 'solar') {
          // Solar's answer types out in the compose bar, then sends.
          compose.hidden = false; draft.textContent = '';
          const per = Math.max(8, G.textDelay()), chunk = Math.max(1, Math.ceil(text.length / 70));
          let k = 0;
          const type = () => {
            if (!alive()) return;
            k = Math.min(text.length, k + chunk); draft.textContent = text.slice(0, k);
            if (k % 3 === 1) G.sfx('femc-text');
            if (k < text.length) { anim.timer = setTimeout(type, per); return; }
            anim.timer = setTimeout(() => {
              if (!alive()) return;
              compose.classList.add('sent'); phoneSfx('whoosh');
              anim.timer = setTimeout(() => { if (!alive()) return; compose.classList.remove('sent'); compose.hidden = true; draft.textContent = ''; bubble(id, m, true).classList.add('sent'); i += 1; anim.timer = setTimeout(step, gap()); }, 160);
            }, Math.round(260 * pace.text));
          };
          anim.timer = setTimeout(type, 120);
          return;
        }
        // Someone else: the typing bubble, then the message.
        dots = document.createElement('p');
        dots.className = 'g-ph-typing'; dots.setAttribute('aria-label', `${G.name(m.from)} is typing`);
        dots.innerHTML = '<i></i><i></i><i></i>';
        body.appendChild(dots); body.scrollTop = body.scrollHeight;
        const wait = Math.round(Math.max(550, Math.min(1700, 420 + text.length * 22)) * pace.text);
        anim.timer = setTimeout(() => { if (!alive()) return; dots.remove(); dots = null; bubble(id, m, true); phoneSfx('pop'); i += 1; anim.timer = setTimeout(step, gap()); }, wait);
      };
      step();
    };
    // Answers waiting in a conversation: a text's reply options, or an invitation.
    const replies = id => {
      reply.replaceChildren();
      bar.innerHTML = ''; bar.hidden = true;
      const t = s.phone.pending[id] && G.textById(s.phone.pending[id]);
      if (t) t.reply.forEach((r, i) => {
        const b = document.createElement('button'); b.type = 'button';
        const stk = stickerSrc(r.sticker);
        const tpb = !stk && window.FemcTextPhotos?.thumb(G.base, r); // a reply that sends a text photo: its thumbnail and caption
        if (stk) { b.className = 'g-ph-stk'; b.setAttribute('aria-label', `Send a sticker: ${G.sub(r.t) || 'sticker'}`); b.innerHTML = `<img src="${stk}" alt="">`; }
        else if (tpb) {
          const cap = window.FemcTextPhotos.caption(G.sub(r.t));
          b.className = 'g-ph-tpbtn'; b.setAttribute('aria-label', `Send a photo${cap ? `: ${cap}` : ''}`);
          b.innerHTML = `<img src="${tpb}" alt="">${cap ? `<span>${esc(cap)}</span>` : ''}`;
        } else b.textContent = G.sub(r.t);
        b.addEventListener('click', () => { const from = (s.phone.threads[id] || []).length; G.replyText(id, i); reply.replaceChildren(); G.sfx('femc-click'); play(id, from, () => replies(id)); });
        reply.append(b);
      });
      const inv = s.phone.invite;
      if (inv && inv.link === id) {
        [['Sure, I’m free', true], ['Can’t right now', false]].forEach(([label, yes]) => {
          const b = document.createElement('button'); b.type = 'button'; b.textContent = label;
          b.addEventListener('click', () => {
            const from = (s.phone.threads[id] || []).length;
            const l = G.answerInvite(yes); reply.replaceChildren(); G.sfx('femc-click');
            if (l) goLink = l;
            play(id, from, () => { if (goLink) setTimeout(() => o.close(), 500); else replies(id); });
          });
          reply.append(b);
        });
      }
      // An ordinary-day invite (core.js lifeMorning): yes books their slot today.
      const dv = G.dayInvitePending(id);
      if (dv) {
        const l = G.LINKS[id], h = G.rankHint(l);
        if (h && h.label && h.key !== 'max') { const n = document.createElement('p'); n.className = `g-ph-hint k-${h.key}`; n.textContent = `${h.label}${h.note ? ` · ${h.note}` : ''}`; reply.append(n); }
        [[`Yes, ${dv.slot === 'evening' ? 'tonight' : G.dayInfo().type === 'school' ? 'after school' : 'later'}`, true], ['Can’t today', false]].forEach(([label, yes]) => {
          const b = document.createElement('button'); b.type = 'button'; b.textContent = label; b.dataset.dayinv = yes ? 'yes' : 'no';
          b.addEventListener('click', () => { const from = (s.phone.threads[id] || []).length; G.answerDayInvite(yes); reply.replaceChildren(); G.sfx('femc-click'); play(id, from, () => replies(id)); });
          reply.append(b);
        });
      }
      // Message from a contact card: three topics (core.js phoneTopics); the exchange types out, then their answers wait here.
      if (EPI && topicFor === id && !reply.firstChild && EPI.reach(id, 'msg')?.ok) {
        const n = document.createElement('p'); n.className = 'g-ph-hint k-ready'; n.textContent = 'Text them about…'; reply.append(n);
        EPI.topics(id).forEach(t => {
          const b = document.createElement('button'); b.type = 'button'; b.textContent = t.label; b.dataset.topic = t.id;
          b.addEventListener('click', () => {
            topicFor = null; reply.replaceChildren(); G.sfx('femc-click');
            const r = EPI.message(id, t.id); if (!r) return replies(id);
            play(id, r.from, () => { paintHud(); replies(id); });
          });
          reply.append(b);
        });
      }
      if (!EPI && topicFor === id && !reply.firstChild && G.phoneReach(G.LINKS[id], 'msg')?.ok) {
        const n = document.createElement('p'); n.className = 'g-ph-hint k-ready'; n.textContent = 'Text them about…'; reply.append(n);
        G.phoneTopics(id).forEach(t => {
          const b = document.createElement('button'); b.type = 'button'; b.textContent = t.label; b.dataset.topic = t.id;
          b.addEventListener('click', () => {
            topicFor = null; reply.replaceChildren(); G.sfx('femc-click');
            const r = G.phoneMessage(id, t.id); if (!r) return replies(id);
            play(id, r.from, () => { if (r.bonus) G.toast('perk', `${G.LINKS[id].short}: +${r.bonus} ♪`); paintHud(); replies(id); });
          });
          reply.append(b);
        });
      }
      if (reply.firstChild) focusIn(reply.querySelector('button') || reply.firstChild);
    };
    const open = id => {
      title.textContent = threadName(id); back.hidden = false; delete title.dataset.card;
      const th = s.phone.threads[id] || [], fresh = Math.min(th.length, s.phone.unread[id] || 0);
      delete s.phone.unread[id]; G.save(); paintHud();
      body.replaceChildren(); reply.replaceChildren(); lastFrom = null;
      th.slice(0, th.length - fresh).forEach(m => bubble(id, m, false));
      body.scrollTop = body.scrollHeight;
      bar.innerHTML = ''; bar.hidden = true;
      play(id, th.length - fresh, () => replies(id));
      if (!o.el.classList.contains('g-ph-playing') && !reply.firstChild) focusIn(back);
    };
    back.addEventListener('click', () => { topicFor = null; if (tab === 'gram' && title.dataset.gram && window.FemcSugram?.back()) return; delete title.dataset.gram; if (title.dataset.card) { delete title.dataset.card; tab = cardFrom; } else tab = 'msgs'; home(); focusIn(body.querySelector('.g-ph-row') || body.querySelector('[data-tab]')); });
    // A tap on the conversation, or Enter / Space on it, fast-forwards what's still arriving.
    body.addEventListener('click', () => anim.skip?.());
    o.el.addEventListener('keydown', e => { if (anim.skip && (e.key === 'Enter' || e.key === ' ') && !e.target.closest?.('button:not([data-skip])')) { e.preventDefault(); anim.skip(); } });
    if (thread && typeof thread === 'object' && thread.gram && window.FemcSugram?.has()) { tab = 'gram'; gramApp(thread.gram === true ? null : thread.gram); focusIn(body.querySelector('[data-tab="gram"]')); }
    else if (thread && typeof thread === 'string') open(thread); else { list(); focusIn(body.querySelector('.g-ph-row') || $p('[data-close]')); }
  }

  /* ── Shops ── */
  // A gift's row: its tag, the met people it pleases (faces; a heart on the ones who'd love it; unmet people never), the price.
  function giftRow(x, i) {
    const fans = (x.fans || []).map(f => { const pic = G.portrait(f.id, 'neutral'); return `<i class="g-gf-fan${f.loved ? ' loved' : ''}" title="${esc(f.name)}${f.loved ? ' would love this' : ' would like this'}" data-fan="${f.id}">${pic ? `<img src="${pic}" alt="">` : `<b>${esc(f.name[0])}</b>`}${f.loved ? '<s aria-hidden="true">♥</s>' : ''}</i>`; }).join('');
    const own = (G.giftBag().find(g => g.id === x.id) || {}).n;
    return `<button type="button" class="g-act g-gf-row" data-i="${i}" data-gift="${esc(x.id)}"${S().yen < x.price ? ' disabled' : ''}><span><b><em class="g-gf-tag">${esc(x.tag || 'Gift')}</em>${esc(x.name)}</b><small>${esc(x.desc || '')}</small>${fans ? `<span class="g-gf-fans" aria-label="${esc((x.fans || []).map(f => `${f.name}${f.loved ? ' (loves)' : ''}`).join(', '))}">${fans}</span>` : ''}</span><em>¥${x.price.toLocaleString()}${own ? ` · own ${own}` : ''}</em></button>`;
  }
  function openShop(id, done) {
    const books = id === 'books';
    const gshop = !books && G.D.places.shops[id]?.gifts ? G.giftShop(id) : null; // a gift-only shop (data/gifts.js)
    const shopData = books ? { name: 'Bookworms', sub: 'Used books', lines: { hi: ['Take your time, dear. The good ones are on the bottom shelf.'] } }
      : gshop ? { name: gshop.name, sub: gshop.sub, lines: { hi: gshop.hi, buy: gshop.buy } } : G.D.battle.shops?.[G.D.places.shops[id].battleShop];
    if (!shopData) { G.toast('note', 'Closed today.'); return done(); }
    // Mayoido buys materials (they live in the battle save): a Sell tab. Curios aren't sold; they're traded (below).
    const buys = !books && !!shopData.buys;
    // Mayoido's Trade tab (2026-11-14, build.js MAYOIDO / mayoTrades): Moonlit Feathers, Arcana Fragments and curios for Velvet
    // Plumes, at most MAYOIDO.week plumes a game week (weeks start on Sunday, core.js weekOf). State: S.gacha.mayo { week, n, total }.
    const BLD = window.FemcBuild, GA = window.FemcGacha;
    const trades = buys && id === 'mayoido' && !!(BLD && BLD.mayoTrades && GA && GA.gs);
    const mayo = () => { const g = GA.gs(), wk = Math.floor((S().day + 1) / 7); if (!g.mayo || typeof g.mayo !== 'object') g.mayo = { week: wk, n: 0, total: 0 }; if (g.mayo.week !== wk) { g.mayo.week = wk; g.mayo.n = 0; } return g.mayo; };
    const mayoLeft = () => Math.max(0, BLD.MAYOIDO.week - mayo().n);
    const tradeHtml = () => {
      const b = G.ensureBattleSave(), list = b ? BLD.mayoTrades(b) : [], left = mayoLeft(), M = G.D.battle.materials;
      const art = k => (M[k].art ? `<img class="g-shop-art icon" src="${G.base}${M[k].art}" alt="">` : window.FemcIcons ? `<i class="g-shop-ico">${window.FemcIcons.of(k)}</i>` : '');
      return `<p class="g-note small">Plumes from materials this week: <b>${BLD.MAYOIDO.week - left} / ${BLD.MAYOIDO.week}</b> · you have ${GA.gs().plumes}. ${left ? 'The dealer trades a few each week; Sunday starts a new week. Curios trade any time.' : 'That’s all the material trades for this week (curios still trade). Come back after Sunday.'}</p>`
        + list.map(t => `<button type="button" class="g-act${M[t.id].art || window.FemcIcons ? ' has-art' : ''}" data-trade="${esc(t.id)}"${t.can && (t.curio || t.plumes <= left) ? '' : ' disabled'}>${art(t.id)}<span><b>${esc(M[t.id].name)} ×${t.per}${t.curio ? ' <small>(curio)</small>' : ''}</b><small>${esc(M[t.id].desc || '')} · you have ${t.have}</small></span><em>Velvet Plume${t.plumes > 1 ? `s ×${t.plumes}` : ' ×1'}</em></button>`).join('')
        + (list.some(t => t.curio) ? '' : '<p class="g-note small">Curios (an old music box, a stopped pocket watch…) turn up now and then in Tartarus chests, vaults and hidden rooms. The dealer trades them for plumes.</p>');
    };
    let tab = 'buy';
    const render = () => {
      const mats = buys ? Object.entries((G.ensureBattleSave()?.mats) || {}).filter(([k, n]) => n > 0 && G.D.battle.materials?.[k] && !G.D.battle.materials[k].curio) : [];
      const stock = books ? G.D.places.books.filter(b => !S().books.owned.includes(b.id)).map(b => ({ id: b.id, kind: 'book', name: b.name, price: b.price, art: G.bookArt(b), book: true, desc: `${b.nights} nights · ${Object.keys(b.stats).map(k => G.D.stats.stats[k].name).join(', ')}` })) : G.shopStock(id);
      const tabs = o.el.querySelector('.g-shop-tabs');
      if (tabs) tabs.innerHTML = buys ? `<button type="button" class="g-chip${tab === 'buy' ? ' on' : ''}" data-tab="buy">Buy</button><button type="button" class="g-chip${tab === 'sell' ? ' on' : ''}" data-tab="sell">Sell materials</button>${trades ? `<button type="button" class="g-chip${tab === 'trade' ? ' on' : ''}" data-tab="trade">Trade for plumes</button>` : ''}` : '';
      o.el.querySelector('.g-shop-list').innerHTML = tab === 'trade' && trades ? tradeHtml() : tab === 'sell'
        ? (mats.length ? mats.map(([k, n]) => `<button type="button" class="g-act${G.D.battle.materials[k].art ? ' has-art' : ''}" data-sell="${esc(k)}">${G.D.battle.materials[k].art ? `<img class="g-shop-art icon" src="${G.base}${G.D.battle.materials[k].art}" alt="">` : ''}<span><b>${esc(G.D.battle.materials[k].name)} ×${n}</b><small>${esc(G.D.battle.materials[k].desc || '')}</small></span><em>¥${G.matSellPrice(k).toLocaleString()} each</em></button>`).join('') : '<p class="g-note">Nothing to sell. Shadows drop materials in Tartarus.</p>')
        : stock.length ? stock.map((x, i) => x.kind === 'gift' ? `${!gshop && x === stock.find(y => y.kind === 'gift') ? '<h4 class="g-shop-sub">Gifts</h4>' : ''}${giftRow(x, i)}` : `<button type="button" class="g-act${x.art ? ' has-art' : ''}" data-i="${i}"${S().yen < x.price ? ' disabled' : ''}>${x.art ? `<img class="g-shop-art${x.wide ? ' wide' : ''}${x.icon ? ' icon' : ''}${x.book ? ' book' : ''}" src="${G.base}${x.art}" alt="">` : ''}<span><b>${esc(x.name)}</b><small>${esc(x.desc || '')}${x.who ? ` · for ${esc(x.who)}` : ''}</small></span><em>¥${x.price.toLocaleString()}${!books && x.kind === 'item' && S().inventory[x.id] ? ` · own ${S().inventory[x.id]}` : ''}${!books && !['item', 'cardpack'].includes(x.kind) && S().gear.includes(x.id) ? ' · owned' : ''}</em></button>`).join('') : '<p class="g-note">Nothing for sale right now.</p>';
      o.el.querySelector('.g-shop-yen').textContent = `¥${S().yen.toLocaleString()}`;
      o.el.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => { tab = b.dataset.tab; G.sfx('femc-hover'); render(); }));
      o.el.querySelectorAll('[data-sell]').forEach(b => b.addEventListener('click', () => { if (G.sellMat(b.dataset.sell, 1)) { o.el.querySelector('.g-shop-say').textContent = shopData.lines?.sold || 'A pleasure.'; G.sfx('femc-click'); } render(); }));
      o.el.querySelectorAll('[data-trade]').forEach(b => b.addEventListener('click', () => {
        const bs = G.ensureBattleSave(), r = bs ? BLD.mayoTrade(bs, b.dataset.trade, mayoLeft()) : { ok: false, why: 'Nothing to trade.' };
        if (!r.ok) { G.toast('note', r.why); G.sfx('femc-hover'); render(); return; }
        const m = mayo(); if (!r.curio) m.n += r.plumes; m.total = (m.total || 0) + r.plumes; GA.gs().plumes += r.plumes;
        G.toast('perk', `Velvet Plume${r.plumes > 1 ? 's' : ''} +${r.plumes} (Mayoido Antiques)`);
        o.el.querySelector('.g-shop-say').textContent = shopData.lines?.trade || 'Hmhm. I know someone who collects these.';
        G.sfx('femc-click'); G.save(); render();
      }));
      o.el.querySelectorAll('[data-i]').forEach(b => b.addEventListener('click', () => {
        const x = stock[+b.dataset.i];
        if (books) { if (S().yen >= x.price) { G.addYen(-x.price); S().books.owned.push(x.id); G.save(); } }
        else G.buy(x);
        o.el.querySelector('.g-shop-say').textContent = pick(shopData.lines?.buy || ['Thank you!'], Date.now());
        G.sfx('femc-click');
        render();
      }));
    };
    const pic = shopData.portrait ? G.portrait(shopData.portrait, 'neutral') : null;
    const o = overlay(`<div class="g-shop"${shopData.bg ? ` style="--pic:url('${G.base}${shopData.bg}')"` : ''}><div class="g-st-head"><h2>${esc(shopData.name)}<small>${esc(shopData.sub || '')}</small></h2><button type="button" class="g-btn small" data-close>Leave</button></div>
      <div class="g-shop-top">${pic ? `<img src="${pic}" alt="">` : ''}<p class="g-shop-say">${esc(pick(shopData.lines?.hi || ['Welcome.'], S().day))}</p><b class="g-shop-yen"></b></div>
      <p class="g-note small">${books ? 'Read them at the dorm in the evening.' : gshop ? 'Gifts wait in your bag. Give one at the start of a hangout.' : 'Whatever you buy goes with you into Tartarus.'}${!books && G.D.places.rainyDay?.sale?.[id] && G.wet() ? ` <b>Rainy-day sale: ${G.D.places.rainyDay.sale[id].pct}% off today.</b>` : ''}</p><div class="g-shop-tabs g-row"></div><div class="g-shop-list"></div></div>`, 'g-shop-ov', done);
    render();
  }

  /* ── Saves: the autosave and ten slots (G.SLOTS), each the whole game (life sim + battle progress), and a backup code ── */
  function openSaves(fromTitle) {
    const canSave = !fromTitle && S().phase === 'play' && !S().handoff;
    let armed = null;
    const card = (n, x, info) => {
      const head = n ? `<b class="g-slot-n">${String(n).padStart(2, '0')}</b>` : '<b class="g-slot-n auto">A</b>';
      if (!info) return `<div class="g-slot empty${n ? '' : ' auto'}">${head}<div class="g-slot-main"><span class="g-slot-when">${n ? 'Empty' : 'Autosave · empty'}</span><small>${n ? 'No data' : 'Saves after everything you do.'}</small></div>
        <div class="g-slot-acts">${n && canSave ? `<button type="button" class="g-btn small pink" data-save="${n}">Save</button>` : ''}</div></div>`;
      return `<div class="g-slot${n ? '' : ' auto'}">${head}<div class="g-slot-month"><span>${esc(info.month.slice(0, 3).toUpperCase())}</span></div>
        <div class="g-slot-main"><span class="g-slot-when"><b>${esc(info.md)}</b> ${esc(info.day)} · ${esc(info.slot)}</span>
          <small>${info.epi ? `Epilogue · ${esc(info.epi)} · ` : ''}${info.prologue ? 'Prologue' : info.lv ? `Solar Lv ${info.lv}` : 'Solar'}${info.fight ? ' · in the Dark Hour' : ''}${info.ngp ? ` · New Game+ ${info.ngp}` : ''} · Play ${esc(info.play)}${n && x ? ` · saved ${esc(new Date(x.at).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }))}` : ''}</small></div>
        <div class="g-slot-acts">${n && canSave ? `<button type="button" class="g-btn small${armed === `s${n}` ? ' pink' : ''}" data-save="${n}">${armed === `s${n}` ? 'Overwrite?' : 'Save'}</button>` : ''}<button type="button" class="g-btn small${armed === `l${n}` ? ' pink' : ''}" data-load="${n}">${armed === `l${n}` ? 'Load it?' : 'Load'}</button></div></div>`;
    };
    const render = () => {
      let auto = null; try { auto = JSON.parse(localStorage.getItem(G.KEY)); } catch (e) {}
      const autoInfo = G.slotInfo(auto);
      o.el.querySelector('.g-slots').innerHTML = card(0, null, autoInfo).replace(/<button[^>]*data-load="0"[^>]*>[^<]*<\/button>/, '') + G.SLOTS.map(n => { const x = G.readSlot(n); return card(n, x, x ? G.slotInfo(x.state) : null); }).join('');
      o.el.querySelectorAll('[data-save]').forEach(b => b.addEventListener('click', () => {
        const n = +b.dataset.save;
        if (G.readSlot(n) && armed !== `s${n}`) { armed = `s${n}`; render(); o.el.querySelector(`[data-save="${n}"]`)?.focus(); return; }
        armed = null; G.saveSlot(n); G.sfx('femc-rankup'); render(); o.el.querySelector(`[data-save="${n}"]`)?.focus();
      }));
      o.el.querySelectorAll('[data-load]').forEach(b => b.addEventListener('click', () => {
        const n = +b.dataset.load;
        if (!fromTitle && armed !== `l${n}`) { armed = `l${n}`; render(); o.el.querySelector(`[data-load="${n}"]`)?.focus(); return; }
        if (G.loadSlot(n)) { o.close(); document.querySelectorAll('.gs').forEach(x => x.remove()); document.documentElement.classList.remove('g-in-scene'); cardDay = S().day; if (S().phase === 'title') S().phase = 'play'; run(); }
      }));
    };
    const o = overlay(`<div class="g-saves"><div class="g-st-head"><h2>${canSave ? 'Save' : 'Load'}<small>Each slot holds the whole game: the year and the Dark Hour</small></h2><button type="button" class="g-btn small" data-close>Close</button></div>
      <div class="g-slots"></div>
      <details class="g-io"><summary>Backup code</summary>
        <p class="g-note small">Your whole game as text. Copy it somewhere safe, or paste one in to load it. Codes from before the merge still work.</p>
        <textarea rows="4" spellcheck="false" aria-label="Backup code"></textarea>
        <div class="g-row"><button type="button" class="g-btn small" data-x="export">Show my code</button><button type="button" class="g-btn small" data-x="file">Download file</button><button type="button" class="g-btn small" data-x="import">Load this code</button></div><p class="g-io-msg" aria-live="polite"></p></details></div>`, 'g-saves-ov');
    const ta = o.el.querySelector('textarea'), msg = o.el.querySelector('.g-io-msg');
    o.el.querySelectorAll('[data-x]').forEach(b => b.addEventListener('click', () => {
      if (b.dataset.x === 'export') { ta.value = G.exportCode(); ta.select(); msg.textContent = 'Copied into the box.'; try { navigator.clipboard?.writeText(ta.value); } catch (e) {} }
      if (b.dataset.x === 'file') { const blob = new Blob([JSON.stringify({ game: G.KEY, state: S() }, null, 1)], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `femc-revamp-${G.dayInfo().md.replace('/', '-')}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); }
      if (b.dataset.x === 'import') {
        const r = G.importCode(ta.value);
        if (r === 'battle') { msg.textContent = 'Battle progress loaded into this game.'; return; }
        if (r) { msg.textContent = 'Loaded.'; o.close(); document.querySelectorAll('.gs').forEach(x => x.remove()); document.documentElement.classList.remove('g-in-scene'); cardDay = S().day; if (S().phase === 'title') S().phase = 'play'; run(); } else msg.textContent = 'That code didn’t work.';
      }
    }));
    render();
  }

  /* ── Settings: one panel for the story and the battles (core.js DEFAULTS; battle.js reads the same store) ── */
  let settingsPanel = null;
  const ONOFF = [[true, 'On'], [false, 'Off']], OFFON = [[false, 'Off'], [true, 'On']];
  const settingRows = () => {
    const DF = G.D.battle.difficulty || {};
    return [
      { h: 'Story' },
      { k: 'text', label: 'Text speed', opts: [['slow', 'Slow'], ['normal', 'Normal'], ['fast', 'Fast'], ['instant', 'Instant']], desc: () => 'How fast lines type out, in scenes and in battle.' },
      { k: 'auto', label: 'Auto-advance', opts: [['off', 'Off'], ['slow', 'Slow'], ['normal', 'Normal'], ['fast', 'Fast']], desc: () => 'Scenes move on by themselves after each line. The Auto button in a scene cycles it too.' },
      { k: 'dateCard', label: 'Date card', opts: ONOFF, desc: () => 'The calendar flip each morning.' },
      ...(ALT_POSES ? [] : [{ k: 'seasonLook', label: 'Seasonal outfits', opts: ONOFF, desc: () => 'With no Wardrobe outfit on, Solar dresses for the season on the evening screen: the Summer Session look in July and August, the Winter Coat from December to February. Off: her own look all year.' }]), // not in another game: its seasonal looks are Solstice's (Equinox, Dec 5 2026)
      { k: 'quickClass', label: 'Quiet class periods', opts: [[false, 'Show'], [true, 'Skip']], desc: () => 'Skip class periods where nothing happens.' },
      { k: 'wxFx', label: 'Weather effects', opts: ONOFF, desc: () => 'Rain, snow, fog and lightning over the scenes and the map. Lightning follows Reduce flashes; reduced motion shows it still.' },
      { k: 'glitchFx', label: 'Glitch effects', opts: [['full', 'Full'], ['gentle', 'Gentle'], ['off', 'Off']], desc: v => ({ full: 'In the epilogue: the strange moments, as they are. Reduce flashes softens them; reduced motion shows them still.', gentle: 'In the epilogue: shorter, softer and rarer strange moments.', off: 'In the epilogue: no glitch effects.' }[v] || '') },
      // Tips (tips.js, Nov 3 2026): kept in the save, not the shared settings (a new game starts with them on, an older save past the prologue off).
      ...(window.FemcTips && S().started && S().phase !== 'title' ? [{ k: 'gameTips', label: 'Tips', opts: ONOFF, get: () => window.FemcTips.on(), put: v => window.FemcTips.set(v), desc: () => 'A short tip the first time each part of the game comes up (this save). Reread them in Menu → Records → Tips.' }] : []),
      { h: 'Battle' },
      { k: 'difficulty', label: 'Difficulty', opts: Object.keys(DF).map(id => [id, DF[id].name]), desc: v => DF[v]?.desc || '' },
      { k: 'battleSpeed', label: 'Battle speed', opts: [[1, '1x'], [2, '2x'], [3, '3x']], desc: () => 'How fast battle animations play. Rush doubles it on the Fast Rush pace.' },
      { k: 'cutins', label: 'Persona cut-ins', opts: [['always', 'Always'], ['first', '1st per battle'], ['off', 'Off']], desc: () => 'The Evoker summon before a Persona skill and the full Theurgy cut-in: every time, the first time per member each battle, or never (Theurgy then plays a short version, as it does in Rush).' },
      { k: 'showtimes', label: 'Bond Showtimes', opts: [['on', 'On'], ['still', 'Still only']], desc: () => 'A bond with a Showtime plays its little scene before the strike (tap or Enter skips to the strike). Still only shows the bond’s single picture instead.' },
      { k: 'skinFaces', label: 'Outfit faces in battle', opts: ONOFF, desc: () => 'A fighter wearing a Wardrobe outfit with its own portraits shows them on the party cards and turn order.' },
      { k: 'skinFx', label: 'Outfit effects', opts: ONOFF, desc: () => 'Extra effects for Wardrobe outfits: the glow at the hand as a spell leaves it, an outfit theme’s frame on the party card and its burst in the All-Out cloud, and a couple set’s Showtime. Off keeps the normal effects only.' },
      { k: 'entrance', label: 'Entrance cards', opts: ONOFF, desc: () => 'The leader’s quick slanted card as a fight opens (not in Rush or a fight straight after another).' },
      // Equinox only (Dec 13 2026): First sighting (equinox/battle/firstsight.js reads `eqxSight` from this store; unset = full).
      ...((window.FEMC_GAME_CONFIG || {}).id === 'equinox' ? [{ k: 'eqxSight', label: 'First sighting', opts: [['full', 'Full'], ['short', 'Short'], ['off', 'Off']], get: () => G.settings().eqxSight || 'full',
        desc: v => ({ full: 'The first time you meet a kind of Shadow in the Well, someone has to find it in the dark before the fight. Shadows you’ve met before get a half-second glimpse.', short: 'A new kind of Shadow gets a quick glimpse and its name; ones you’ve met before, nothing.', off: 'Fights in the Well open straight away.' }[v] || '') }] : []),
      { k: 'rushWhere', label: 'Rush allowed in', opts: [['normal', 'Normal rooms'], ['strong', '+ Strong rooms'], ['all', 'Every fight']], desc: () => 'Where Rush (auto-battle) may run.' },
      { k: 'rushStop', label: 'Rush stops below', opts: [[30, '30% HP'], [50, '50% HP']], desc: v => `Rush hands control back when anyone drops below ${v}% HP, or Solar below 50%.` },
      { k: 'rushPace', label: 'Rush pace', opts: [['fast', 'Fast'], ['normal', 'Normal (Auto)']], desc: v => (v === 'normal' ? 'Rush plays at your battle speed and the tag reads AUTO. Smoother if Rush lags.' : 'Rush doubles your battle speed while it runs.') },
      { k: 'easySkip', label: 'Skip easy fights', opts: [['off', 'Off'], ['on', 'On']], desc: () => 'Skip a Tartarus fight your party far outlevels (average 8+ levels over its strongest Shadow; 15+ for a Strong room): you go straight to the results with the usual rewards. Rare Shadows, guardians, superbosses, full moons, the Reaper and story fights are always fought.' },
      { k: 'remember', label: 'Remember cursor', opts: ONOFF, desc: () => 'Each member’s battle menu reopens on their last command, skill, item and target.' },
      { k: 'numbers', label: 'Damage numbers', opts: ONOFF, desc: () => 'Damage and healing numbers. WEAK, CRITICAL and the rest still show.' },
      { k: 'tips', label: 'Navigator tips', opts: ONOFF, desc: () => 'A small tip the first time each battle mechanic shows up.' },
      { k: 'shake', label: 'Screen shake', opts: ONOFF, desc: () => 'The screen shakes on criticals, weaknesses and All-Out Attacks.' },
      { k: 'calm', label: 'Reduce flashes', opts: OFFON, desc: () => 'Softens white flashes and bursts (Evoker, Theurgy, lightning, criticals).' },
      { k: 'perf', label: 'Performance mode', opts: OFFON, desc: () => 'Lighter graphics everywhere: no blur behind menus, no glass shatter or ash, half the weather, fewer particles, a lighter video and the decorative loops (title shimmer, spinning rays, booth lights) stopped. Try it if anything feels slow.' },
      { k: 'pad', label: 'Controller buttons', opts: [['auto', 'Auto'], ['xbox', 'Xbox'], ['ps', 'PlayStation']], desc: () => 'Which button prompts show while you play with a controller.' },
      { h: 'Screen' },
      { k: 'uiScale', label: 'Screen size', opts: [['auto', 'Auto'], ['0.7', '70%'], ['0.8', '80%'], ['0.9', '90%'], ['1', '100%'], ['1.1', '110%']], desc: v => (v === 'auto' ? 'Fits the game to your window: smaller on short or narrow screens, never bigger than 100%.' : v === '1' ? 'The game at its normal size. Pick a smaller size if menus feel cramped or cut off on your screen.' : `Everything drawn at ${Math.round(parseFloat(v) * 100)}%: more fits on screen at smaller sizes.`) },
      { h: 'Sound' },
      { k: 'music', label: 'Music volume', range: true, desc: v => (v ? 'Music, everywhere.' : 'Music is off.') },
      { k: 'sfx', label: 'Sound effects', opts: ONOFF, desc: () => 'Menu sounds, text blips and battle sounds.' },
      { k: 'sfxVol', label: 'SFX volume', range: true, desc: () => 'Battle sound effect volume. Below 100% the menu sounds in battle use softer built-in versions.' },
      // Equinox only (Dec 29 2026): the party's battle voices (equinox/battle/voice.js reads `voice` / `voiceVol` through battle.js). Off by default.
      ...((window.FEMC_GAME_CONFIG || {}).id === 'equinox' ? [{ k: 'voice', label: 'Voices', opts: OFFON, desc: () => 'Party members speak in battle (S.E.E.S. voice lines). Off by default.' },
        { k: 'voiceVol', label: 'Voice volume', range: true, get: () => { const v = G.settings().voiceVol; return typeof v === 'number' ? v : 70; }, desc: v => (G.settings().voice ? (v ? 'Battle voice volume.' : 'Voices are silent at 0%.') : 'Battle voice volume (voices are switched off).') }] : []),
      { k: 'wxSound', label: 'Weather sound', range: true, desc: v => (v ? 'Rain, storms and wind under the music, softer indoors. Sound effects and SFX volume apply too.' : 'Weather is silent.') }
    ];
  };
  // opts: { inBattle, onClose, startKey }
  function openSettings(opts = {}) {
    if (settingsPanel) return;
    const rows = settingRows(), items = rows.filter(r => r.k);
    let i = Math.max(0, items.findIndex(r => r.k === opts.startKey));
    const val = r => (r.get ? r.get() : G.settings()[r.k]);
    const valText = r => { const v = val(r); if (r.range) return v ? `${v}%` : 'Off'; const o = r.opts.find(x => String(x[0]) === String(v)); return o ? o[1] : String(v); };
    const canTitle = !opts.inBattle && S().phase !== 'title' && !dh;
    const o = overlay(`<div class="g-settings"><div class="g-st-head"><h2>Settings<small>${opts.inBattle ? 'Paused · the battle waits' : 'The whole game: story and battles'}</small></h2><button type="button" class="g-btn small" data-close>Done</button></div>
      <div class="g-set-list">${rows.map(r => r.h ? `<h3 class="g-set-h">${esc(r.h)}</h3>` : `<div class="g-set" data-k="${r.k}" role="group" aria-label="${esc(r.label)}"><span class="g-set-k">${esc(r.label)}</span><span class="g-set-v">${r.range
        ? `<button type="button" class="g-ar" data-d="-1" aria-label="Lower">‹</button><input type="range" min="0" max="100" step="5" value="${val(r)}" aria-label="${esc(r.label)}"><b>${esc(valText(r))}</b><button type="button" class="g-ar" data-d="1" aria-label="Higher">›</button>`
        : `<button type="button" class="g-ar" data-d="-1" aria-label="Previous">‹</button><b>${esc(valText(r))}</b><button type="button" class="g-ar" data-d="1" aria-label="Next">›</button>`}</span></div>`).join('')}</div>
      <p class="g-set-desc" aria-live="polite"></p>
      <div class="g-row g-set-foot">${canTitle ? '<button type="button" class="g-btn small" data-title>Return to title</button>' : ''}<span class="g-hint">↑↓ choose · ←→ change · Esc close</span></div></div>`, `g-settings-ov${opts.inBattle ? ' g-over-battle' : ''}`, () => {
      settingsPanel = null;
      if (opts.inBattle) setTimeout(() => { try { dh?.frame?.contentWindow?.focus(); } catch (e) {} }, 30);
      opts.onClose?.();
    });
    settingsPanel = o;
    const list = o.el.querySelector('.g-set-list'), desc = o.el.querySelector('.g-set-desc');
    const rowEl = r => list.querySelector(`[data-k="${r.k}"]`);
    function set(r, v) {
      if (r.put) r.put(v); else G.setSetting(r.k, v);
      window.FemcWeather?.refresh();
      if (r.k === 'sfx') G.sfx('femc-click');
      paint(true);
    }
    function change(j, d) {
      const r = items[j];
      if (r.range) set(r, Math.max(0, Math.min(100, (+val(r) || 0) + d * 10)));
      else { const k = r.opts.findIndex(x => String(x[0]) === String(val(r))); set(r, r.opts[(k + d + r.opts.length) % r.opts.length][0]); }
      G.sfx('femc-hover');
    }
    function paint(vals) {
      items.forEach((r, j) => {
        const el = rowEl(r); el.classList.toggle('sel', j === i);
        if (vals) { el.querySelector('b').textContent = valText(r); const rg = el.querySelector('input'); if (rg) rg.value = val(r); }
      });
      const r = items[i];
      desc.innerHTML = `<b>${esc(r.label)}</b> ${esc(r.desc ? r.desc(val(r)) : '')}`;
      rowEl(r).scrollIntoView?.({ block: 'nearest' });
    }
    items.forEach((r, j) => {
      const el = rowEl(r);
      el.addEventListener('click', ev => { if (ev.target.closest('input')) return; const d = ev.target.closest('[data-d]'); i = j; if (d) change(j, +d.dataset.d); else paint(); });
      const rg = el.querySelector('input');
      if (rg) rg.addEventListener('input', () => { i = j; set(r, +rg.value); });
      el.addEventListener('focusin', () => { if (i !== j) { i = j; paint(); } });
    });
    o.el.addEventListener('keydown', e => {
      if (e.target.closest?.('input[type="range"]') && !e.fromPad && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) return;
      if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); e.stopPropagation(); i = (i + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length; G.sfx('femc-hover'); paint(); rowEl(items[i]).querySelector('[data-d="1"]')?.focus({ preventScroll: true }); }
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); e.stopPropagation(); change(i, e.key === 'ArrowLeft' ? -1 : 1); }
      else if ((e.key === 'Enter' || e.key === ' ') && e.target.closest?.('.g-set') && !e.target.closest('[data-d]')) { e.preventDefault(); change(i, 1); }
      else if ((e.key === 'p' || e.key === 'P') && e.fromPad) { e.preventDefault(); o.close(); }
    });
    o.el.querySelector('[data-title]')?.addEventListener('click', () => { o.close(); document.querySelectorAll('.gs').forEach(x => x.remove()); document.documentElement.classList.remove('g-in-scene'); S().phase = S().phase === 'prologue' ? 'prologue' : 'play'; G.save(); titleScreen(); });
    paint();
    setTimeout(() => rowEl(items[i]).querySelector('[data-d="1"]')?.focus({ preventScroll: true }), 40);
  }

  /* ── Keys and controllers on the life-sim screens: arrows move between buttons (P3-style), and a controller's A / B / Start
     (pad.js sends them as Enter / Escape / p) press, go back and open Settings. Scenes and panels keep their own keys. ── */
  /* Controllers (Nov 15 2026, Kat: the whole game on a DualSense): arrows pick the nearest button that way (spatial, so grids,
     map pins and side panels all reach; nothing that way → the old next / previous with wrap), a widget that keeps the arrows
     (the Skills sun, a booth stamp) lets go at its edge or on LT / L2 (Tab) / an unhandled L1 / R1, focus lost to a re-render
     comes back to the same button (or the nearest one), ✕ presses checkboxes, ←→ / ✕ change a select, ○ in the phone steps
     back before it closes, △ opens the menu and □ the phone in the field. */
  const FOCUSABLE = 'button:not(:disabled), [tabindex="0"], summary, a[href], input[type="range"], input[type="checkbox"]:not(:disabled), select';
  function topLayer() {
    const ovs = [...document.querySelectorAll('.g-overlay:not(.out)')];
    if (ovs.length) return ovs[ovs.length - 1];
    return document.querySelector('.g-datecard, .g-actcard, .gs-rank') || null;
  }
  const PAD_OWN = '.g-sunvp, .g-lib'; // widgets that move their own selection: leaving one skips its other buttons
  let lastFocus = null; // { el, key, r } the last focused control, to come back to after a re-render
  const focusKey = el => { for (const a of el.attributes || []) if (a.name.startsWith('data-') && a.name !== 'data-i') return `[${a.name}="${CSS.escape(a.value)}"]`; return el.id ? `#${CSS.escape(el.id)}` : null; };
  document.addEventListener('focusin', e => { const el = e.target; if (el && el.matches?.(FOCUSABLE)) lastFocus = { el, key: focusKey(el), r: el.getBoundingClientRect() }; });
  const centre = r => [r.left + r.width / 2, r.top + r.height / 2];
  function nearest(list, r, dir) {
    const [cx, cy] = centre(r), [dx, dy] = dir || [0, 0];
    let best = null, bs = Infinity;
    list.forEach(b => {
      const q = b.getBoundingClientRect(), [x, y] = centre(q), ax = x - cx, ay = y - cy;
      let sc;
      if (dir) {
        const along = ax * dx + ay * dy; if (along <= 4) return;
        // across = the gap between the two boxes on the other axis (0 when they overlap): rows and columns win over diagonals
        const gap = dx ? Math.max(0, Math.max(q.top, r.top) - Math.min(q.bottom, r.bottom)) : Math.max(0, Math.max(q.left, r.left) - Math.min(q.right, r.right));
        sc = along + gap * 3 + Math.abs(dx ? ay : ax) * 0.3;
      } else sc = Math.hypot(ax, ay);
      if (sc < bs) { bs = sc; best = b; }
    });
    return best;
  }
  function padStep(host, d) {
    const all = [...host.querySelectorAll(FOCUSABLE)].filter(x => x.offsetParent !== null && !x.closest('[hidden], .g-toasts'));
    if (!all.length) return false;
    const i = all.indexOf(document.activeElement);
    all[i < 0 ? (d > 0 ? 0 : all.length - 1) : (i + d + all.length) % all.length].focus({ preventScroll: false });
    G.sfx('femc-hover');
    return true;
  }
  // ○ in the phone: the ‹ first (a thread or a contact card back to its list), then the overlay's own Esc closes it.
  addEventListener('keydown', e => {
    if (!e.fromPad || e.key !== 'Escape' || e.defaultPrevented) return;
    const layer = topLayer(), back = layer?.querySelector?.('.g-ph-back'), ae = document.activeElement;
    if (ae && ae !== document.body && !layer?.contains(ae)) return; // a viewer over the phone (text photos) closes first
    if (back && !back.hidden && back.offsetParent !== null) { e.preventDefault(); e.stopPropagation(); back.click(); }
  }, true);
  function navKeys(e) {
    if (dh && !document.querySelector('.g-overlay.g-over-battle:not(.out)')) return;
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
    const t = e.target, k = e.key;
    const typing = t && (t.tagName === 'TEXTAREA' || (t.tagName === 'INPUT' && !['range', 'checkbox'].includes(t.type)));
    // A pad can't type: its arrows leave a text box (Up / Down; the Index's search box handles its own).
    if (typing && !(e.fromPad && (k === 'ArrowUp' || k === 'ArrowDown' || k === 'Tab'))) return;
    const layer = topLayer(), scene = document.querySelector('.gs:not(.out)');
    if ((k === 'm' || k === 'M') && !e.fromPad && !layer && !scene && S().phase === 'play' && !hud.hidden) { e.preventDefault(); return openStatus(); }
    if (e.fromPad && (k === 'p' || k === 'P') && !layer && S().phase !== 'title') { e.preventDefault(); return openSettings(); }
    // △ menu, □ phone: the HUD's own buttons, so they only work where the HUD offers them.
    if (e.fromPad && (k === 'y' || k === 'l') && !layer && !scene && !hud.hidden) {
      const b = hud.querySelector(k === 'y' ? '[data-ui="menu"]' : '[data-ui="phone"]');
      if (b && b.offsetParent !== null && !b.disabled) { e.preventDefault(); b.click(); }
      return;
    }
    if (e.fromPad && t && t.tagName === 'SELECT' && (k === 'Enter' || k === 'ArrowLeft' || k === 'ArrowRight')) {
      const n = t.options.length; if (!n) return;
      e.preventDefault(); t.selectedIndex = (t.selectedIndex + (k === 'ArrowLeft' ? -1 : 1) + n) % n;
      t.dispatchEvent(new Event('input', { bubbles: true })); t.dispatchEvent(new Event('change', { bubbles: true })); G.sfx('femc-hover');
      return;
    }
    if (e.fromPad && k === 'Enter' && t && t.matches?.('button, summary, a[href], [role="button"], input[type="checkbox"]') && (layer || !scene || t.closest('.gs-choices, .gs-tools'))) { e.preventDefault(); t.click(); return; }
    if (e.fromPad && k === 'Escape' && !layer && !scene) { const back = main.querySelector('[data-back]'); if (back) { e.preventDefault(); back.click(); } return; }
    if (scene && !layer) return; // the scene player moves through choices itself
    // LT / L2 (Tab) and an L1 / R1 nobody used: the next / previous control in page order (out of any widget).
    if (e.fromPad && (k === 'Tab' || k === '[' || k === ']')) { if (padStep(layer || document, k === '[' || e.shiftKey ? -1 : 1)) e.preventDefault(); return; }
    if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(k)) return;
    if (t && t.matches?.('input[type="range"], select') && !e.fromPad) return;
    const host = layer || document;
    const all = [...host.querySelectorAll(FOCUSABLE)].filter(x => x.offsetParent !== null && !x.closest('[hidden], .g-toasts'));
    if (!all.length) return;
    e.preventDefault();
    let cur = document.activeElement, i = all.indexOf(cur);
    // Focus lost (the panel re-rendered under it): carry on from the same control, else the one nearest where it was.
    if (i < 0 && lastFocus && (!cur || cur === document.body || !cur.isConnected || !host.contains(cur))) {
      const same = lastFocus.el.isConnected ? lastFocus.el : lastFocus.key && all.find(x => x.matches(lastFocus.key));
      const back = same && all.includes(same) ? same : (host.contains(lastFocus.el) || !lastFocus.el.isConnected) ? nearest(all, lastFocus.r) : null;
      if (back) { cur = back; i = all.indexOf(back); }
    }
    const d = k === 'ArrowDown' || k === 'ArrowRight' ? 1 : -1;
    let n = null;
    if (i >= 0) {
      const own = cur.closest(PAD_OWN), pool = all.filter(x => x !== cur && !(own && own.contains(x)));
      n = nearest(pool, cur.getBoundingClientRect(), { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[k]);
    }
    if (!n) n = all[i < 0 ? (d > 0 ? 0 : all.length - 1) : (i + d + all.length) % all.length];
    n.focus({ preventScroll: false });
    G.sfx('femc-hover');
  }
  document.addEventListener('keydown', navKeys);
  // Play time, for the save slots.
  setInterval(() => { if (document.visibilityState === 'visible' && S().started && S().phase !== 'title') S().playMinutes = (S().playMinutes || 0) + 1; }, 60000);

  /* ── Start ── */
  window.FemcGameUI = { run, openStatus, openPhone, openSaves, sfxLog: () => sfxLog.slice(), SUN, openSettings, playLink, goOut, evening: () => evening(G.dayInfo()), dateCard, advance, overlay, esc, inBattle: () => !!dh,
    segment, setBg, show, paintHud, endScreen, phoneSfx, battleCard, CREDITS_STILLS, newsAlert,
    settingRows }; // settingRows: read only, for a game's own Settings look (Equinox's equinox/settings.js, Dec 18 2026)
  // An old battle tab coming back (?from=battle): its result was taken into the save on load (core.js); carry on.
  const fromBattle = /[?&]from=battle\b/.test(location.search);
  if (fromBattle) history.replaceState(null, '', location.pathname);
  if (fromBattle && S().started && S().phase !== 'title' && S().handoff) { run(); return; }
  titleScreen();
})();
