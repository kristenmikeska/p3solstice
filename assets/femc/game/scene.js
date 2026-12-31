/* FEMC revamp: the scene player (P3R-style visual novel), adapted from v1's femc-social.js (which stays untouched).
   Scenes are arrays of lines (data files never contain logic):
     { n }                       narration; *word* is italic
     { s, f, t }                 a spoken line: speaker id, portrait face, text ('solar' stands on the right)
     { choose: [{ t, notes, then, say, flag, tally, stat, needs, hide, reverse, route, ifFlag, when }] }
                                 (when: a condition object; the option shows only while it holds)
                                 a choice; "(...)" options aren't spoken; needs: { stat: rank } locks an option
                                 hide: true (with needs; 2026-11-14, the rank-10 stat choices): not shown at all until
                                 the rank is reached, then shown with a small stat tag ("Courage", pink on black), like
                                 P5's stat-tagged options: { t: '…', needs: { courage: 10 }, hide: true, then: [...] }.
                                 A replay shows it (untagged lock rules as usual).
                                 confirm: '<question>' | true asks first ([Skip it] [Go back]; see confirmChoice)
       { mingle: { pick, min }, choose: [options] }   a party loop: asks the options not yet taken, again and again (at most
                                 pick; an option with leave: true ends it once min are taken); see mingle() below
     { christmasOptions: true }  an entry in a choice list (the 12/24 story picker) that expands into one "(Text <name>.)"
                                 option per G.christmasChoices(): links whose own `christmas` scene is open (core.js) and
                                 that no shown option already offers (an option setting the flag xmas-<id> offers <id>).
                                 Picking one records the pick (G.pickChristmas) and plays G.christmasLines(id).
     { asLink: 'id' | null }     the lines after it read that link's route/bond (ifRoute, choice reverse/route), until the
                                 next asLink (null = back to the scene's own link)
     { place, time, bg, music, date, soft }   a scene break (soft: no fade to black)
     { away: true | false }      Solar's portrait off / back on (she isn't in this part: a third-person cutaway)
     { dateGlitch: true | false } the date box glitches between wrong dates (nobody knows what day it is) / shows the date again
     { bg } { music } { cg } { cg: null } { dark: true|false }   backdrop changes
     { phone: [{ from, t }], contact }        a text conversation
     { giftAsk: 'linkId' }                    "Give a gift?" when Solar carries one (ui.js playLink adds it; see giftAsk below)
     post pictures: a text ({ from, t, img, handle, cap }) or a narration line ({ n, img, handle, cap }) may name a picture
       'post-r-<n>-<slug>' (art/posts/index.js FEMC_POSTS lists the ones that exist, tools/femc-posts.py writes it). Ready: the
       text becomes an image bubble (handle, picture, caption: cap, else the text without its leading [description]); the
       narration gets a small phone-screen card over the scene. Not ready: the line exactly as written. Either way a live
       scene reports the id through G.seePost(id) (S.album.posts, the album's Runners posts).
     text photos (Nov 11 2026): a text may instead name 'tp-<world>-<slug>' (img) or several (imgs), Kat's real photos
       (textphotos.js documents them; never posts, never the album). Ready: a photo bubble, `t` its caption without the
       leading [bracket], a group's sender name kept. Not ready: the line exactly as written.
     { stat } { yen } { flag } { tally } { fragment } { register } { join } { unlock } { setDate }   effects (via the game)
     { ifRank } { ifStat } { ifFlag } { ifMet } { ifRoute } { ifRomance } -> then / else
     { ifCrush: { id: [phases] } } { ifCrushed: { id: 'phase' } } -> then / else; { crush: { id: 'in' | 'out' | n } } an effect (core.js crushes)
     { ifTaken: id | [ids] } -> then / else; { glow: 'id' | 'id:kind' } an effect and { ifGlow } its next-day condition (core.js glowIs)
     { ifEvent: 'event-id' }     -> then / else, only if that story event is recorded in the save
     { ifCount: { of: [flags], min, max } } -> then / else, by how many of those flags are set (core.js countOk)
     { ifChoice: { name: 'value' } } / { ifTally: { name: min | { min, max } } } -> then / else, by a recorded answer / counter
     { ifAfter: 'M/D', then, else }   today is on or after M/D (same rule as a rank's `after`)
     { ifBefore: 'M/D', then, else }  today is strictly before M/D (so ifBefore X is exactly ifAfter X's else)
     { flag: { id: true } }           sets flags; { flag: 'id' } and { flag: ['a', 'b'] } set them to true. Works in story
                                      events, link scenes and choices alike.
     { battle: { id, op, kind, script, segment, title, desc, notes, forced } }   hand off to the battle game, then carry on
                                      kind: 'operation' (op = a full-moon id), 'scripted' (script + segment), 'tartarus'.
                                      A scripted segment can end early on purpose (outcome 'interrupt'); the scene picks up
                                      on the next line either way.
     { summon: 'haenim', glitch }   the Evoker and the Persona card. Forms: 'haenim-sunna' (Sunna), 'haenim-harbor' (Mazu),
                                    'haenim-nike' (Nike), 'haenim-unveiled'; name / sub override the card's two lines
     { end: 'id' }                  stops the calendar: the game goes to the last night (calendar `end`, 3/7), where the endings play
     { ifJob: { jobId: n } }        -> then / else, when Solar has worked n or more shifts there
     { ifReversed: 'linkId' }       -> then / else, when that link is reversed (the flag reversed-<id> mirrors it)
     choices may carry link: 'id' (whose bond reverse / route apply to); in story events a reverse that reaches 2 turns it now
     { act: { numeral, title } }    an act title card
     { match: { home, away, stage, map, score, feed, gg } | null }   the esports broadcast HUD over the scene (match.js documents it)
     { glitch: kind | id | { kind, ... } | { stage | strain | near } }   the epilogue's glitches (glitch.js documents them);
                                    nothing at all outside the epilogue or in a replay. { ifGlitch: n } is a condition (G.branch)
   G (the game) supplies portraits, names, backgrounds, settings and effects.
   Replay (the Theater, menu.js; opts.replay): the same player, read-only. Effects ({ stat } { yen } { flag } { fragment } …),
   choices' effects, dates and ♪ never reach the game; a { battle } is a one-line card; a CG shown is not recorded. Flags set
   by the scene's own lines and choices go to a local overlay, so later { ifFlag } lines inside the replay still follow them.
   opts.replayFlags (optional): the flags the replay reads instead of the save's (an ending from an earlier playthrough).
   opts.date: { md, day } for the date plate. opts.branch(line, link, flagOn): a read-only stand-in for G.branch (returns
   null for a line that isn't a condition). Leave (and Esc) ends it. A live scene reports CGs through G.seeCg(id). */
window.FemcScene = (() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let G = null;
  const init = game => { G = game; };
  const isTp = id => typeof id === 'string' && id.startsWith('tp-'); // a text photo, not a post (textphotos.js)
  const postReady = id => typeof id === 'string' && (window.FEMC_POSTS || []).includes(id);
  const postHtml = (cls, id, handle, cap) => `<div class="${cls}-head"><i aria-hidden="true"></i><b>${esc(handle || '')}</b></div>`
    + `<img alt="" src="${G.base || ''}assets/femc/game/art/posts/${id}.webp?v=${window.FEMC_POSTS_V || 1}">${cap ? `<p>${esc(cap)}</p>` : ''}`;

  // *italic* → segments, for the typewriter.
  function segments(text) {
    const out = [];
    String(text).split(/(\*[^*]+\*)/).forEach(p => { if (!p) return; if (/^\*[^*]+\*$/.test(p)) out.push({ t: p.slice(1, -1), em: true }); else out.push({ t: p, em: false }); });
    return out;
  }
  function paintText(el, segs, n) {
    el.replaceChildren();
    let left = n;
    for (const s of segs) {
      if (left <= 0) break;
      const piece = s.t.slice(0, left); left -= piece.length;
      if (s.em) { const e = document.createElement('em'); e.textContent = piece; el.append(e); } else el.append(piece);
    }
  }
  // Text effects (Kat, Nov 30, demo 124 "A · Subtle"): marks a writer can put in a line, used sparingly. {~shake~}, {.whisper.},
  // {!red!}, {_slow_}, {%glitch%}, {^LOUD^}, and {|} = a held pause. A line with none of them types exactly as before (the
  // old path below); a marked line builds every letter once (hidden) and reveals them one by one (sayFx), so the moves never
  // restart. The looks live in CSS (.gs-fx-*; Equinox's in equinox/textfx.css; a page without it shows plain words).
  // Reduced motion / skip / text speed 0: all at once, colour and size only.
  const FX_RE = /\{([~.!_%^])([^{}]*?)\1\}|\{\|\}/g;
  const FX_K = { '~': 'shake', '.': 'whisper', '!': 'red', '_': 'slow', '%': 'glitch', '^': 'loud' };
  const hasFx = text => /\{([~.!_%^])[^{}]*?\1\}|\{\|\}/.test(String(text));
  const stripFx = text => String(text).replace(FX_RE, (m, k, t) => k ? t : '');
  const plain = text => stripFx(String(text)).replace(/\*([^*]+)\*/g, '$1');

  /* ── Music for scenes and screens ──
     set(mood): the P3 track for a mood (places.js `music`). A mood is a file (it loops) or a pool: a pool rotates (the
     rotation is remembered in localStorage, kg-femc-music), never starts the file that just played, and plays each track
     through once before crossfading into the next. Asking for the mood that's already playing (or a mood whose pool holds
     the current file) keeps the track going.
     World moods ('world-runners' etc.): Solar's world songs. They fade in softly over the scene while the P3 track waits,
     paused where it was, and fade back out to it when the song ends, the scene asks for another mood, or the scene ends.
     (A change of place without a music key only changes the P3 track waiting underneath.)
     duck(true): a battle has the floor (its own music plays in the battle frame); the tracks keep running silently so they
     can come back where they were, and so FEMC mode's background music stays paused. mood(): the last P3 mood asked for.
     Volume is the shared Music setting (0 = silent; the track still runs). */
  const Music = (() => {
    const SOFT = 0.6, ROT = 'kg-femc-music';
    let cur = null, file = null, mood0 = null, lastMood = null, ducked = false, world = null;
    let rot = {};
    try { rot = JSON.parse(localStorage.getItem(ROT) || '{}').rot || {}; } catch (e) { rot = {}; }
    const keepRot = () => { try { localStorage.setItem(ROT, JSON.stringify({ rot })); } catch (e) {} };
    const vol = () => (ducked ? 0 : Math.max(0, Math.min(100, G?.settings().music ?? 60)) / 100 * 0.5);
    const wvol = () => vol() * SOFT;
    // The active world's map (an epilogue's world.js merges its own moods over the main ones), else Iwatodai's. Reading only
    // FEMC_GAME_PLACES left every epi-* mood to fall back to `joy` (Kat heard Persona music all through the epilogues).
    const MAP = () => G?.D?.places?.music || window.FEMC_GAME_PLACES.music;
    const isWorld = m => /^world-/.test(m || '');
    const pool = m => [].concat(MAP()[m] ?? MAP().joy);
    const src = f => `${G.base}${f.includes('/') ? f : `assets/femc/music/${f}.mp3`}`;
    // The next file in a mood's rotation, skipping `avoid` (the file that just played).
    function pick(m, avoid) {
      const list = pool(m);
      let i = (rot[m] || 0) % list.length;
      if (list.length > 1 && list[i] === avoid) i = (i + 1) % list.length;
      rot[m] = (i + 1) % list.length; keepRot();
      return list[i];
    }
    function fade(a, to, ms, done) {
      clearInterval(a._fade);
      const step = (to - a.volume) / Math.max(1, ms / 50);
      if (!step) { a.volume = Math.max(0, Math.min(1, to)); done && done(); return; }
      a._fade = setInterval(() => {
        const v = a.volume + step;
        if ((step > 0 && v >= to) || (step < 0 && v <= to)) { a.volume = Math.max(0, Math.min(1, to)); clearInterval(a._fade); done && done(); }
        else a.volume = Math.max(0, Math.min(1, v));
      }, 50);
    }
    // Start (or resume) an element and fade it up to to(); if autoplay is blocked, try again on the first click or key.
    function begin(a, to, ms) {
      clearInterval(a._fade);
      const go = () => a.play().then(() => { if (a !== cur && a !== world?.a) { a.pause(); release(a); return; } if (a === cur && world) { a.pause(); return; } fade(a, to(), ms); }); // replaced while it was starting: stop it (two songs at once otherwise) // a world song took over meanwhile
      go().catch(() => {
        const retry = () => { removeEventListener('pointerdown', retry, true); removeEventListener('keydown', retry, true); if (a === cur || a === world?.a) go().catch(() => {}); };
        addEventListener('pointerdown', retry, true); addEventListener('keydown', retry, true);
      });
    }
    // Fade out and pause; an element that is no longer the current track or the world song is released, so a long session
    // never piles up media players (Chrome stops creating them past a limit).
    const release = a => { if (a === cur || a === world?.a) return; a.removeAttribute('src'); try { a.load(); } catch (e) {} };
    const out = (a, ms) => fade(a, 0, ms, () => { a.pause(); release(a); });
    // A pooled track crossfades into the next one just before it ends; a single-file mood just loops. (Every P3 track has
    // loop on, so a missed cue only means one more time round.)
    function watch(a) {
      const next = () => { if (a !== cur || a._next || world || pool(mood0).length < 2) return; a._next = true; playP3(mood0, pick(mood0, file)); };
      a.addEventListener('timeupdate', () => { const d = a.duration; if (d && isFinite(d) && d - a.currentTime < 2.2) next(); });
    }
    function playP3(m, f) {
      const old = cur;
      file = f; mood0 = m;
      const a = cur = new Audio(src(f));
      a.preload = 'auto'; a.volume = 0; a.loop = true;
      watch(a);
      if (world) return; // waits under the world song; it starts when that fades out
      begin(a, vol, 900);
      if (old) out(old, 900);
    }
    function resumeP3(ms) {
      if (!cur) { if (lastMood) playP3(lastMood, pick(lastMood, file)); return; }
      if (cur.paused) begin(cur, vol, ms); else fade(cur, vol(), ms);
    }
    function startWorld(m) {
      if (world && world.mood === m) return;
      const prev = world;
      const f = pick(m, prev && prev.file);
      if (prev) out(prev.a, 1200);
      const a = new Audio(src(f));
      a.preload = 'auto'; a.volume = 0; a.loop = false;
      const w = world = { a, mood: m, file: f };
      a.addEventListener('ended', () => { if (world === w) { world = null; resumeP3(2200); } release(a); });
      if (cur && !cur.paused) { const p = cur; fade(p, 0, 1200, () => { if (world) p.pause(); }); }
      begin(a, () => (ducked ? 0 : wvol()), 2500);
    }
    function endWorld(ms = 2200) {
      if (!world) return;
      const w = world; world = null;
      out(w.a, ms);
      resumeP3(ms);
    }
    return {
      // opts.under: a mood the scene only implies (a change of place): a world song keeps playing over it.
      set(mood, opts = {}) {
        if (!mood) return;
        if (isWorld(mood)) return startWorld(mood);
        lastMood = mood;
        const keep = cur && (mood === mood0 || pool(mood).includes(file));
        if (world && opts.under) { if (keep) mood0 = mood; else playP3(mood, pick(mood, file)); return; }
        if (world) { const w = world; world = null; out(w.a, 1600); if (keep) { mood0 = mood; return resumeP3(1600); } }
        if (keep) { mood0 = mood; if (cur.paused) resumeP3(600); return; }
        playP3(mood, pick(mood, file));
      },
      // A memory fragment in a scene: its world's song, unless a world song is already playing.
      fragment(id) { const m = (window.FEMC_GAME_PLACES.worldMusic || {})[G.worldOf?.(id)]; if (m && !world) startWorld(m); },
      sceneEnd() { endWorld(); },
      volume() { if (cur && !world) { clearInterval(cur._fade); cur.volume = vol(); } if (world) { clearInterval(world.a._fade); world.a.volume = ducked ? 0 : wvol(); } },
      stop() { if (world) { out(world.a, 400); world = null; } if (cur) out(cur, 400); cur = null; file = null; mood0 = null; },
      duck(on) { ducked = !!on; if (world) fade(world.a, ducked ? 0 : wvol(), 400); else if (cur && !cur.paused) fade(cur, vol(), 400); },
      key: () => file, mood: () => lastMood, world: () => (world ? world.mood : null),
      // For tests: what's playing.
      state: () => ({ file, mood: mood0, lastMood, ducked, curPaused: cur ? cur.paused : null, curVol: cur ? cur.volume : null, curLoop: cur ? cur.loop : null, curSrc: cur ? cur.src : null,
        world: world ? world.mood : null, worldFile: world ? world.file : null, worldVol: world ? world.a.volume : null, worldPaused: world ? world.a.paused : null, target: vol(), soft: SOFT })
    };
  })();

  /* ── The player ── */
  // opts: { scene: lines | queue, place, time, title, label, theme, music, link, faces (an epilogue event-outfit key), resume: { queue, vis, gained },
  //         onBattle(battle, snapshot, resume), onDone({ finished, gained, choices }) }
  function play(opts) {
    const replay = !!opts.replay;
    const vis = Object.assign({ place: opts.place || '', time: opts.time || '', bg: null, cg: null, dark: false, theme: opts.theme || '', date: replay ? opts.date || null : null, faces: opts.faces || null }, opts.resume?.vis || {});
    // An epilogue event's outfits (core.js eventFaces): this scene's key while it plays (a fight's resume keeps the one it had),
    // the previous key back when it ends.
    const facesBefore = G.eventFaces ? G.eventFaces() : null;
    G.eventFaces?.(vis.faces);
    const placeBefore = G.facePlace ? G.facePlace() : '';
    G.facePlace?.(vis.place);
    if (!replay) window.FemcIndex?.went(vis.place); // the Index's seen log (index.js): places and speakers met in live scenes
    // Seasonal S.E.E.S. faces (core.js seasonFace): the backdrop and, in a replay, its day; paintVis keeps it current.
    const seasonBefore = G.faceScene ? G.faceScene() : null;
    let gained = opts.resume?.gained || 0;
    // Replay: the flags this scene's own lines set, over the save's (or over opts.replayFlags, which then stand alone).
    const over = {}, baseFlags = opts.replayFlags || null;
    const flagOn = id => (id in over ? !!over[id] : baseFlags ? !!baseFlags[id] : G.flag(id));
    const overFlags = v => { if (typeof v === 'string') over[v] = true; else if (Array.isArray(v)) v.forEach(k => { over[k] = true; }); else if (v && typeof v === 'object') Object.assign(over, v); };
    const EFFECTS = ['stat', 'yen', 'flag', 'tally', 'fragment', 'item', 'gift', 'bond', 'later', 'register', 'join', 'end', 'unlock', 'crush', 'glow'];
    const mdLabel = md => { const i = G.dayInfo(G.dayOf(md)); return { md: i.md, day: i.day }; };
    if (replay) opts.canLeave = true;
    const el = document.createElement('div');
    el.className = `gs${replay ? ' gs-replay' : ''}`;
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', opts.label || opts.title || 'Scene');
    el.innerHTML = `<div class="gs-bg"></div><img class="gs-cg" alt="" hidden><div class="gs-tint"></div>
      <div class="gs-place"><b></b><span></span></div>${replay ? '<p class="gs-replay-tag">Theater · replay</p>' : ''}
      <img class="gs-portrait" alt="" hidden><div class="gs-silhouette" hidden></div>
      <img class="gs-solar" alt="" hidden>
      <div class="gs-tools"><button type="button" data-t="log">Log</button><button type="button" data-t="auto" aria-pressed="false">Auto</button><button type="button" data-t="skip">Skip</button>${opts.canLeave ? '<button type="button" data-t="leave">Leave</button>' : ''}</div>
      <div class="gs-log" hidden><div class="gs-log-inner"></div><button type="button" data-t="log-close">Close log</button></div>
      <div class="gs-choices"></div>
      <div class="gs-box" aria-live="polite"><span class="gs-name"></span><p class="gs-text"></p></div>`;
    document.body.appendChild(el);
    // The launcher must stop receiving Enter/Space once its scene is open.
    el.tabIndex = -1;
    el.focus({ preventScroll: true });
    document.documentElement.classList.add('g-in-scene');
    const $ = s => el.querySelector(s);
    const img = $('.gs-portrait'), sil = $('.gs-silhouette'), meEl = $('.gs-solar'), nameEl = $('.gs-name'), textEl = $('.gs-text'), choices = $('.gs-choices'), boxEl = $('.gs-box'), cgEl = $('.gs-cg');
    // A { cg } whose picture isn't made yet (Nov 11 2026: the endings' aftermath CGs are wired before their art): the file 404s,
    // so the scene carries on as if there were no CG (portraits back, no broken image). Remembered for the page's life.
    const CG_GONE = (window.__femcCgGone ||= new Set());
    cgEl.addEventListener('error', () => { const s = cgEl.getAttribute('src'); if (!s || !vis.cg) return; CG_GONE.add(s); vis.cg = null; paintVis(); });
    const fit = () => el.style.setProperty('--boxh', `${boxEl.offsetHeight}px`);
    if (window.ResizeObserver) new ResizeObserver(fit).observe(boxEl); else fit();
    const queue = opts.resume?.queue ? [...opts.resume.queue] : [...opts.scene];
    let typing = null, waiting = null, skipping = false, currentFace = null, closed = false;
    let titleGo = null, titleTimer = null;
    // The link whose route/bond the lines read (asLink switches it, e.g. a link's Christmas scene inside the story event).
    let curLink = opts.resume?.vis?.link || opts.link;
    /* The scene log (the Log button, □ on a pad). Each entry keeps `name` and `text` (the plain list draws only those) plus
       what an add-on's look needs (Nov 30 2026, Equinox's log.js): `kind` 'line' | 'narration' | 'choice' | 'break' | 'text',
       `s` / `f` the speaker id and face, `p` their portrait then (G.portrait), `me` Solar's; a choice has `picked`, `others`
       (the shown options she passed over), `notes` (the option's ♪) and `replay`; Solar's spoken line right after it, when it
       says the picked words, has `echo: true`. Choice entries are never drawn by the plain list. window.FemcSceneLog =
       { render(entries, el, info) } draws the log instead (default off; Solstice never sets it). */
    const log = [];
    let chose = null;
    const logPush = e => { if (chose && e.kind === 'line' && e.s === 'solar') e.echo = true; chose = null; log.push(e); };

    // The glitching date (vis.dateGlitch): the box flickers between dates from other lives and nothing at all, never the real one.
    // Reduced motion: a still ??/??.
    const GLITCH_MD = ['??/??', '12/31', '3/16', '1/9', '3/7', '4/6', '00/00', '3/10', '?/?', '12/24', '13/32'];
    const GLITCH_DAY = ['???', 'Tue', '—', 'Sun', 'Wed', '???', 'Day'];
    let glitchT = null;
    function stopDateGlitch() { if (glitchT) { clearInterval(glitchT); glitchT = null; } }
    function dateGlitch(box) {
      const put = () => {
        if (!box.isConnected) return stopDateGlitch();
        const r = Math.random(), md = r < 0.35 ? '??/??' : GLITCH_MD[Math.floor(Math.random() * GLITCH_MD.length)];
        box.innerHTML = `<span class="gs-dg" data-t="${esc(md)}">${esc(md)}</span><small>${esc(GLITCH_DAY[Math.floor(Math.random() * GLITCH_DAY.length)])}</small>`;
        box.classList.toggle('gs-dg-tear', Math.random() < 0.3);
      };
      stopDateGlitch(); put();
      if (!reduced.matches) glitchT = setInterval(put, 260 + Math.floor(Math.random() * 400));
    }
    // Dec 13 2026 (Kat's answers) (see paintVis). Dec 19 2026: a game may also give timeLabel(t) → its word for today (Equinox Act VI's
    // The Moon's Hour); it wins when it returns something, then timeWords, then the label itself.
    const timeWord = t => { const C = window.FEMC_GAME_CONFIG || {}; let w = null; try { w = C.timeLabel ? C.timeLabel(t) : null; } catch (e) {} return w || (C.timeWords || {})[t] || t; };
    function paintVis() {
      el.classList.toggle('gs-velvet', vis.theme === 'velvet' || /^The Velvet Room/.test(vis.place));
      el.classList.toggle('gs-darkhour', /Dark Hour/.test(`${vis.place} ${vis.time}`)); // a hook only Equinox styles (equinox/game.css)
      el.classList.toggle('gs-dark', !!vis.dark);
      const b = G.background(vis.place, vis.time, vis.bg);
      const bg = $('.gs-bg');
      G.faceScene?.({ bg: (/\/bg\/([^/?#]+)\.webp/.exec(b?.url || '') || [])[1] || '', md: replay ? vis.date?.md || null : null });
      bg.className = `gs-bg${b ? ' on' : ''}${b?.mood ? ` ${b.mood}` : ''}`;
      bg.style.backgroundImage = b ? `url("${b.url}")` : '';
      if (vis.cg && CG_GONE.has(`${G.base}assets/femc/cg/${vis.cg}.webp`)) vis.cg = null;
      if (vis.cg) { const src = `${G.base}assets/femc/cg/${vis.cg}.webp`; if (cgEl.getAttribute('src') !== src) cgEl.src = src; cgEl.style.setProperty('--focus', (window.FEMC_GAME_PLACES.cgFocus || {})[vis.cg] || 'center'); cgEl.hidden = false; el.classList.add('gs-cg-on'); }
      else { cgEl.hidden = true; el.classList.remove('gs-cg-on'); }
      const d = vis.date || G.dateLabel();
      if (vis.dateGlitch) dateGlitch($('.gs-place b'));
      else { stopDateGlitch(); $('.gs-place b').innerHTML = d ? `${esc(d.md)}<small>${esc(d.day)}</small>` : ''; }
      $('.gs-place b').hidden = !d && !vis.dateGlitch;
      // Dec 13 2026 (Kat's answers) (another game's own word for a time label: FEMC_GAME_CONFIG.timeWords = { label: shown word };
      // Equinox shows 'The Red Hour'. The data keeps 'The Dark Hour', which the night art / music / weather rules read. Unset (Solstice): the label itself)
      $('.gs-place span').textContent = [timeWord(vis.time), vis.place].filter(Boolean).join(' · ');
      // Weather over the backdrop (weather.js): not over a CG, in the Dark Hour, the Velvet Room or a replay.
      window.FemcWeather?.scene(el, { url: b?.url, place: vis.place, time: vis.time, dark: vis.dark, cg: vis.cg, replay, velvet: el.classList.contains('gs-velvet') });
    }
    paintVis();
    if (opts.music) Music.set(opts.music);
    // Once a scene has chosen a song (opts.music or a { music } line), a change of place keeps it; only a scene that never
    // picked one follows its places (Kat: Not Enough gave way to the evening rotation when the studio's background came up).
    let picked = !!opts.music;

    /* Where a portrait stands (portraits/place.js, Kat's placement review): its face centre, her nudge, size and mirroring,
       keyed by the picture's folder so a world's or outfit's version keeps its own. --ar is the picture's own shape, once loaded. */
    const place = (pic, src) => {
      const id = (/portraits\/([^/]+)\//.exec(src || '') || [])[1], [cx, x, y, s, m] = (window.FEMC_PORTRAIT_PLACE || {})[id] || [.5, 0, 0, 1, 0];
      for (const [k, v] of [['--cx', m ? 1 - cx : cx], ['--nx', x], ['--ny', y], ['--s', s], ['--flip', m ? -1 : 1]]) pic.style.setProperty(k, v);
    };
    for (const pic of [img, meEl]) pic.addEventListener('load', () => { if (pic.naturalHeight) pic.style.setProperty('--ar', pic.naturalWidth / pic.naturalHeight); });
    // Solar on the right. Talking: her face for the line, full light. Anyone else talking (or narration, a choice): she stays,
    // dimmed, keeping the face she last made (Kat, Nov 1: she shouldn't vanish between her lines); before her first line she
    // stands there neutral. `me-on` keeps her shown (wide screens; phones still show her only while she talks, solstice-scene.css).
    const putMe = src => { meEl.style.setProperty('--ps', G.scale('solar')); place(meEl, src); if (meEl.getAttribute('src') !== src) meEl.src = src; meEl.hidden = false; };
    const showMe = face => {
      if (vis.away) { meEl.hidden = true; el.classList.remove('me-on', 'me-talking'); return; }
      const src = face !== null && G.portrait('solar', face || 'neutral');
      if (src) putMe(src);
      else if (meEl.hidden) { const n = G.portrait('solar', 'neutral'); if (n) putMe(n); }
      el.classList.toggle('me-talking', !!src);
      el.classList.toggle('me-on', !meEl.hidden);
      meEl.classList.toggle('dim', !src);
    };
    function showPortrait(who, face) {
      if (G.silhouette(who)) {
        const src = G.portrait(G.silhouette(who), 'neutral');
        img.hidden = true; currentFace = `sil/${who}`;
        if (src) { sil.style.backgroundImage = `url("${src}")`; sil.style.setProperty('--ps', G.scale(G.silhouette(who))); sil.classList.add('art'); }
        sil.hidden = false; return;
      }
      sil.hidden = true;
      const src = G.portrait(who, face || 'neutral');
      const key = `${who}/${src}`;
      if (key === currentFace) { img.classList.remove('dim'); return; }
      const swap = currentFace && currentFace.split('/')[0] !== who;
      currentFace = key;
      const apply = () => { img.style.setProperty('--ps', G.scale(who)); img.style.setProperty('--pd', (window.FEMC_PORTRAIT_DROP || {})[String(who).toLowerCase()] || 0); place(img, src); if (src) { img.src = src; img.hidden = false; } else img.hidden = true; img.alt = G.name(who); img.classList.remove('swap', 'dim'); };
      if (swap && !reduced.matches) { img.classList.add('swap'); setTimeout(apply, 180); } else apply();
    }
    // A marked line (hasFx): every letter is a span made once; typing adds .in. Pauses hold; slow letters take 5x, whispers 1.6x.
    function sayFx(text, done) {
      el.classList.remove('ready');
      textEl.replaceChildren();
      const q = [];
      let last = 0;
      const put = (str, fx, host) => segments(str).forEach(sg => {
        let h = host;
        if (sg.em) { const e = document.createElement('em'); h.append(e); h = e; }
        let word = null; // inside a mark, each word is one unbreakable box (its letters are inline-blocks that move)
        for (const c of sg.t) {
          const sp = document.createElement('span'); sp.className = 'gs-ch'; sp.textContent = c; sp.style.opacity = '0';
          if (fx === 'glitch') sp.style.setProperty('--gk', (q.length * 37) % 100 / 100);
          if (fx && c !== ' ') { if (!word) { word = document.createElement('span'); word.className = 'gs-w'; h.append(word); } word.append(sp); }
          else { word = null; h.append(sp); }
          q.push({ el: sp, c, fx });
        }
      });
      const src = G.sub(text);
      src.replace(FX_RE, (m, k, t, at) => {
        if (at > last) put(src.slice(last, at), '', textEl);
        if (k) { const w = document.createElement('span'); w.className = `gs-fx gs-fx-${FX_K[k]}`; textEl.append(w); put(t, FX_K[k], w); }
        else q.push({ pause: true });
        last = at + m.length; return m;
      });
      if (last < src.length) put(src.slice(last), '', textEl);
      const show = sp => { sp.style.opacity = ''; sp.classList.add('in'); };
      const finish = () => { clearTimeout(typing); typing = null; q.forEach(x => x.el && show(x.el)); el.classList.add('ready'); waiting = done; };
      const speed = G.textDelay();
      if (reduced.matches || skipping || speed <= 0) return finish();
      let i = 0, n = 0;
      const step = () => {
        const x = q[i++];
        if (!x) return finish();
        if (x.pause) { typing = setTimeout(step, Math.max(420, speed * 18)); return; }
        show(x.el);
        if (++n % 3 === 1 && x.c !== ' ') G.sfx('femc-text');
        const k = x.fx === 'slow' ? 5 : x.fx === 'whisper' ? 1.6 : 1;
        typing = setTimeout(step, ('.!?'.includes(x.c) ? speed * 6 : speed) * k);
      };
      typing = setTimeout(step, 30);
      waiting = () => finish();
    }
    function say(text, done) {
      if (hasFx(text)) return sayFx(text, done);
      const segs = segments(G.sub(text)); const full = segs.reduce((n, s) => n + s.t.length, 0); let i = 0;
      el.classList.remove('ready');
      const finish = () => { clearTimeout(typing); typing = null; paintText(textEl, segs, full); el.classList.add('ready'); waiting = done; };
      const speed = G.textDelay();
      if (reduced.matches || skipping || speed <= 0) return finish();
      const flat = segs.map(s => s.t).join('');
      const step = () => {
        i += 1; paintText(textEl, segs, i);
        if (i % 3 === 1 && flat[i - 1] !== ' ') G.sfx('femc-text');
        if (i < full) typing = setTimeout(step, '.!?'.includes(flat[i - 1]) ? speed * 6 : speed); else finish();
      };
      textEl.replaceChildren();
      typing = setTimeout(step, 30);
      waiting = () => finish();
    }
    function notes(n) {
      gained += n;
      if (!n) return;
      G.sfx('femc-note');
      const box = document.createElement('div');
      box.className = 'gs-notes';
      // For add-ons (Equinox's notes.js): how many, whose link, the scene's ♪ so far. Nothing reads them in Solstice.
      box.dataset.n = n; box.dataset.link = curLink || ''; box.dataset.total = gained;
      box.innerHTML = Array.from({ length: n }, (_, i) => `<i style="--d:${i * 0.12}s">♪</i>`).join('');
      el.appendChild(box);
      setTimeout(() => box.remove(), 1700);
    }
    function ask(options) {
      skipping = false;
      showMe(null);
      el.classList.remove('ready');
      waiting = null;
      // An option's `when` (any condition line's test, e.g. { ifRouteOpen: 'haechan' } or { ifBond: { minji: 4 } }) shows it only
      // while that holds; a replay shows every option.
      const whenOk = c => { if (replay) return true; const r = G.branch({ ...c, then: [1], else: [] }); return r === null || r.length > 0; };
      // Equinox's other answers (Nov 29 2026, demo 37; default-off: FEMC_GAME_CONFIG.answers, which Solstice never sets): an
      // option's `lived: '<place>'` shows only while that place is one of the worlds Solar has lived (config.js answers.lived());
      // its `why` (or the lived place) draws a "because…" tag under the words, coloured by `whyKind` (imp | ch | rank | stat).
      const ANS = (window.FEMC_GAME_CONFIG || {}).answers || null, livedIn = ANS && !replay ? ANS.lived() : [];
      const shown = options.filter(o => (!o.ifFlag || flagOn(o.ifFlag)) && (!o.when || whenOk(o.when)) && (!o.lived || replay || livedIn.includes(o.lived)) && !(o.hide && o.needs && !replay && G.lacking(o.needs)));
      const offered = shown.flatMap(o => (o.flag && typeof o.flag === 'object' && !Array.isArray(o.flag) ? Object.keys(o.flag) : []).map(k => /^xmas-(.+)$/.exec(k)?.[1]).filter(Boolean));
      const list = shown.flatMap(o => (o.christmasOptions ? (replay ? [] : G.christmasChoices(offered)) : [o]));
      if (replay && !list.length) list.push({ t: '(Carry on.)' });
      choices.replaceChildren(...list.map((o, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.style.animationDelay = `${i * 0.06}s`;
        const lock = o.needs && G.lacking(o.needs);
        // A stat option (hide + needs) that's open: its stat names as a tag before the words.
        const tag = o.hide && o.needs && !lock ? Object.keys(o.needs).map(k => G.D?.stats?.stats?.[G.statId ? G.statId(k) : k]?.name).filter(Boolean).join(' · ') : '';
        let why = ANS && ANS.tags ? o.why || (o.lived ? `because you lived in ${(ANS.places || {})[o.lived] || o.lived}` : '') : '';
        // Equinox New Game+ (Dec 23 2026, "second answers"): a faint mark on the answer she gave the same ask last year (config.js
        // answers.prevMark; only her own answer, never what came of it).
        let prevMk = ''; if (ANS && typeof ANS.prevMark === 'function' && !replay) { try { prevMk = ANS.prevMark(o) || ''; } catch (e) { prevMk = ''; } }
        if (prevMk && !why) why = prevMk;
        b.innerHTML = `${tag ? `<b class="gs-stat-tag">${esc(tag)}</b>` : ''}<span></span>${lock ? `<small>${esc(lock)}</small>` : ''}${why ? `<small class="gs-why gs-why-${esc(prevMk && why === prevMk ? 'prev' : o.whyKind || (o.lived ? 'imp' : 'ch'))}">${esc(G.sub(why))}</small>` : ''}`;
        b.querySelector('span').textContent = G.sub(o.t);
        if (lock) { b.disabled = true; b.classList.add('locked'); }
        // Nov 14 2026 (Kat: Solar said some choices twice): when the option's own `then` opens with Solar saying the same
        // words (or a longer / shorter take on them), that line is the spoken one; the option isn't spoken again.
        const echoed = opt => {
          const norm = x => String(x || '').toLowerCase().replace(/[\u201c\u201d"'\u2018\u2019*\u2026.,!?\u2014\u2013\-\s]+/g, ' ').trim();
          const first = (opt.then || []).find(l => l && typeof l === 'object' && (l.s || l.n || l.t || l.choose));
          if (!first || first.s !== 'solar' || !first.t) return false;
          const a = norm(opt.say || opt.t), b = norm(first.t);
          return !!a && !!b && (a === b || b.startsWith(a) || a.startsWith(b) || (a.length > 12 && b.includes(a)));
        };
        const take = () => {
          choices.replaceChildren();
          G.sfx('femc-click');
          if (replay) { if (o.flag) overFlags(o.flag); } // for show: nothing reaches the save
          else { G.applyChoice(o, curLink, opts.event); notes(o.notes || 0); }
          const ech = echoed(o), spoken = ech ? null : o.say || (o.t.trim().startsWith('(') ? null : o.t);
          const picked = plain(G.sub(o.t));
          logPush({ name: 'Solar', text: picked, kind: 'choice', s: 'solar', me: true, picked, notes: o.notes || 0, replay,
            others: list.filter(x => x !== o && x.t).map(x => plain(G.sub(x.t))) });
          chose = spoken || ech ? log[log.length - 1] : null;
          queue.unshift(...(spoken ? [{ s: 'solar', t: spoken }] : []), ...(o.christmas ? G.christmasLines(o.christmas) : []), ...(o.then || []));
          next();
        };
        b.addEventListener('click', e => {
          e.stopPropagation();
          if (lock) return;
          if (o.confirm && !replay) return confirmChoice(o.confirm, take, () => ask(options));
          take();
        });
        return b;
      }));
      // The epilogue: a choice she didn't write (glitch.js hands; nothing outside the epilogue).
      window.FemcGlitch?.hands(choices, replay, lines => { choices.replaceChildren(); G.sfx('femc-click'); queue.unshift(...(lines || [])); next(); });
      choices.querySelector('button:not(:disabled)')?.focus({ preventScroll: true });
      G.sfx('femc-hover');
    }
    /* { choose: [{ t, confirm: '<question>' | true, ... }] } (Nov 11 2026, Kat: minigames "skippable ... but have a confirm
       message so it can't accidentally be pressed"): picking an option with `confirm` first asks, in the choice box, the
       question (true = CONFIRM_Q) with [Skip it] [Go back]. Skip it takes the option as usual; Go back (or Esc) shows the
       choice again. Focus starts on Go back, arrows / Tab move, Enter / click / tap pick. Never in a replay. Every minigame
       choice in the epilogues marks its skip option with confirm: true; the play option itself never asks. */
    const CONFIRM_Q = "Skip the game? You can't come back to it this time.";
    function confirmChoice(q, yes, back) {
      G.sfx('femc-hover');
      let done = false;
      const close = fn => { if (done) return; done = true; removeEventListener('keydown', onEsc, true); choices.classList.remove('gs-confirm'); choices.replaceChildren(); fn(); };
      const onEsc = e => {
        if (e.key !== 'Escape' || !choices.classList.contains('gs-confirm')) return;
        e.preventDefault(); e.stopPropagation(); G.sfx('femc-click'); close(back);
      };
      const line = document.createElement('p');
      line.className = 'gs-confirm-q'; line.setAttribute('role', 'alert');
      line.innerHTML = '<span></span>'; line.firstChild.textContent = typeof q === 'string' ? q : CONFIRM_Q;
      const btn = (label, fn, cls) => {
        const b = document.createElement('button'); b.type = 'button'; b.className = cls;
        b.innerHTML = '<span></span>'; b.querySelector('span').textContent = label;
        b.addEventListener('click', e => { e.stopPropagation(); close(fn); });
        return b;
      };
      const goBack = btn('Go back', () => { G.sfx('femc-click'); back(); }, 'gs-confirm-back');
      choices.classList.add('gs-confirm');
      choices.replaceChildren(line, btn('Skip it', yes, 'gs-confirm-yes'), goBack);
      addEventListener('keydown', onEsc, true);
      goBack.focus({ preventScroll: true });
    }
    /* A party's mingle loop (the Runners Manhattan pass, Nov 5 2026): { mingle: { pick, min }, choose: [options] } asks the
       options not yet taken (ordinary choice options, so every scene walker follows them), plays the one picked, then asks
       again, until `pick` have been taken or none is left. An option with `leave: true` ends the loop; it shows once `min`
       others are taken (default 1). What's been taken rides in the queue (`mingle._taken`), so a scene rebuilt after a
       reload keeps it. In a replay every option shows, once. */
    function mingle(line) {
      const m = line.mingle, taken = m._taken || [], whenOk = c => { if (replay) return true; const r = G.branch({ ...c, then: [1], else: [] }); return r === null || r.length > 0; };
      const open = (line.choose || []).map((o, i) => ({ o, i })).filter(({ o, i }) => !o.leave && !taken.includes(i) && (!o.ifFlag || flagOn(o.ifFlag)) && (!o.when || whenOk(o.when)));
      const leave = (line.choose || []).filter(o => o.leave);
      if (taken.length >= (m.pick || Infinity) || !open.length) return next();
      const list = open.map(({ o, i }) => ({ ...o, when: undefined, ifFlag: undefined, then: [...(o.then || []), { ...line, mingle: { ...m, _taken: [...taken, i] } }] }));
      if (taken.length >= (m.min ?? 1)) list.push(...leave);
      return ask(list);
    }
    /* Gifts (core.js giveGift, data/gifts.js): { giftAsk: link } asks "Give a gift?" when Solar carries any (skipping is
       fine), { giftPick: link } lists the bag in the choice box (arrows / Enter / click; "(Never mind.)" goes back to the
       question). The reaction's lines play next and its ♪ join the scene's. Nothing in a replay. */
    /* { minigame: 'regionals', flags: 'epi-r-mg' } (Nov 10 2026): an epilogue minigame (assets/femc/game/minigames/<id>.js + .css,
       loaded on first use; window.Femc<Id>.play). The scene waits; the result becomes flags <flags>-played, -won / -lost,
       -grade-<S|A|B|C>, -good (S or A), -potg-<kind>, and S.epi.mg[id] keeps the whole result. Replays and missing scripts skip it.
       Sounds follow the SFX setting. `opts` passes extra options to play() (the booth: { song, level }). Games with no `won`
       (dumplings, listen, studio, support, the booth) count as won unless they failed or were quit (Nov 11: every minigame is
       in the Runners story: support 12/6, the booth 12/9 and the mix 12/10 on the Haechan route, listen 12/29, dumplings 12/31).
       hwatu (Nov 11): strangers people.js epi-s-eomma-4, Thursdays, flags epi-s-mg-hwatu; the id maps to FemcHwatu like the rest. */
    let mgUp = false;
    function minigame(line) {
      const id = line.minigame, glob = MG_GLOB[id] || 'Femc' + id[0].toUpperCase() + id.slice(1), pre = line.flags || `mg-${id}`;
      if (replay) return next();
      const load = () => new Promise(ok => {
        if (window[glob]) return ok();
        const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = `${G.base}assets/femc/game/minigames/${id}.css?v=${MINIGAME_V}`; document.head.appendChild(css);
        const js = document.createElement('script'); js.src = `${G.base}assets/femc/game/minigames/${id}.js?v=${MINIGAME_V}`; js.onload = ok; js.onerror = ok; document.head.appendChild(js);
      });
      waiting = null;
      load().then(() => {
        const M = window[glob];
        if (!M || !M.play) return next();
        const set = G.settings ? G.settings() : {};
        Music.duck(true); // the game has the floor (the booth plays its own song)
        mgUp = true; // the scene's pad keys (□ log, △ Auto, R2 Skip) stay out of the game's way
        M.play({ mute: set.sfx === false, difficulty: line.difficulty || 'normal', ...(line.opts || {}) }).then(r => {
          Music.duck(false); mgUp = false;
          r = r || {}; const won = r.won ?? !(r.failed || r.quit || r.error);
          const f = { [`${pre}-played`]: true, [`${pre}-${won ? 'won' : 'lost'}`]: true, [`${pre}-grade-${r.grade || 'C'}`]: true };
          if (r.grade === 'S' || r.grade === 'A') f[`${pre}-good`] = true;
          if (r.potg && r.potg.kind) f[`${pre}-potg-${r.potg.kind}`] = true;
          G.effect({ flag: f });
          const S = G.S; if (S && S.epi) { (S.epi.mg ||= {})[id] = r; G.save?.(); }
          next();
        });
      });
    }
    const MINIGAME_V = 15; // 15: Dec 20 Kat's ANTIFRAGILE chart (CHART_V); 14: Dec 19 sing.js skips a song with no chart yet (ANTIFRAGILE); 13: Nov 15 controller (DualSense) support in every minigame (pad.js remap / keyup / focus); 12: Nov 14 art batch 158
    const MG_GLOB = { holdon: 'FemcHoldOn' }; // ids whose global isn't Femc + Capitalised id
    function giftAsk(line) {
      const who = line.giftAsk;
      if (replay || !G.giftBag || !G.giftBag().length) return next();
      nameEl.textContent = ''; textEl.classList.add('narration'); img.classList.add('dim');
      const q = `Solar has a gift with her. Give one to ${G.name(who)}?`;
      paintText(textEl, segments(q), q.length);
      ask([{ t: '(Give a gift.)', then: [{ giftPick: who }] }, { t: '(Not today.)' }]);
    }
    function giftPick(line) {
      const who = line.giftPick, bag = G.giftBag();
      if (!bag.length) return next();
      skipping = false; showMe(null); el.classList.remove('ready'); waiting = null;
      const btn = (html, fn, cls) => { const b = document.createElement('button'); b.type = 'button'; if (cls) b.className = cls; b.innerHTML = html; b.addEventListener('click', e => { e.stopPropagation(); choices.replaceChildren(); choices.classList.remove('gs-giftlist'); G.sfx('femc-click'); fn(); }); return b; };
      choices.classList.add('gs-giftlist');
      choices.replaceChildren(...bag.map((g, i) => {
        // How they'd take it (Kat, Nov 3): a heart pair for loved, one heart for liked, a dash for so-so, a cross for not for them.
        const tier = G.giftTier ? G.giftTier(who, g.id) : 'meh', TIER = { loved: ['♥♥', 'Loves it'], liked: ['♥', 'Likes it'], meh: ['–', 'So-so'], no: ['✕', 'Not for them'] }[tier] || ['–', ''];
        const b = btn(`<i class="gs-gtier ${tier}" title="${TIER[1]}" aria-label="${TIER[1]}">${TIER[0]}</i><span>${esc(g.name)}</span><small>${esc(TIER[1])} · ${esc(g.kind || 'Gift')}${g.n > 1 ? ` · ×${g.n}` : ''}</small>`, () => {
          const r = G.giveGift(who, g.id);
          if (!r) return next();
          queue.unshift(...r.lines);
          notes(r.notes || 0);
          next();
        }, 'gs-gift');
        b.dataset.gift = g.id; b.style.animationDelay = `${Math.min(i, 8) * 0.04}s`;
        return b;
      }), btn('<span>(Never mind.)</span>', () => { queue.unshift({ giftAsk: who }); next(); }, 'gs-gift-back'));
      choices.querySelector('button')?.focus({ preventScroll: true });
      G.sfx('femc-hover');
    }
    function sceneBreak(line) {
      currentFace = null; img.hidden = true; sil.hidden = true;
      if (line.music) { Music.set(line.music); picked = true; } else if (!picked && line.place) Music.set(G.moodFor(line.place, line.time), { under: true });
      const apply = () => {
        vis.place = line.place; vis.time = line.time || ''; vis.bg = line.bg || null; vis.cg = null; G.facePlace?.(vis.place);
        if (!replay) window.FemcIndex?.went(vis.place);
        if (line.date) { if (replay) vis.date = mdLabel(line.date); else { G.setDate(line.date); vis.date = null; } }
        paintVis();
      };
      logPush({ name: '', text: '—', kind: 'break', place: line.place || '', time: line.time || '' });
      if (line.soft || reduced.matches || skipping) { apply(); return next(); }
      el.classList.add('gs-break');
      setTimeout(apply, 260);
      setTimeout(() => el.classList.remove('gs-break'), 700);
      setTimeout(next, 480);
    }
    function phone(line) {
      const box = document.createElement('div');
      box.className = 'gs-phone';
      box.innerHTML = `<div class="gs-phone-head"></div><div class="gs-phone-thread"></div><p class="gs-phone-hint">tap to continue</p>`;
      box.querySelector('.gs-phone-head').textContent = line.contact || '';
      el.appendChild(box);
      const thread = box.querySelector('.gs-phone-thread');
      let i = 0;
      // A group chat (Nov 3 2026, Kat: "some group chat scenes don't have names"): the line's `group: true`, or two or more
      // people besides Solar. Each sender's first bubble in a run gets their name and in-world handle (a leading "handle: "
      // or "@handle: " in the text, else the world's texts.handles), like the phone's group chats; "x posted / added …"
      // lines are notices. A post line ({ img }) keeps its own handle and text. A one-to-one conversation is unchanged.
      const group = !!line.group || new Set(line.phone.filter(m => m.from !== 'solar').map(m => m.from)).size > 1;
      let lastFrom = null;
      const groupParts = (m, text) => {
        const h = /^@?([a-z0-9_.]{2,24}):\s+/i.exec(text), name = m.from === 'solar' ? 'Solar' : G.name(m.from);
        const body = h ? text.slice(h[0].length) : text, handle = h ? h[1] : ((G.D.texts || {}).handles || {})[m.from] || null;
        return { body, name, handle: handle && handle.toLowerCase() !== name.toLowerCase() ? handle : null,
          notice: m.from !== 'solar' && !h && /^@?[a-z0-9_.]+ (posted|commented|added|named|removed|left|renamed|changed|created|started) /i.test(text) };
      };
      // Each incoming text gets a moment of "typing…" first (a tap shows it at once); Solar's own send with a whoosh.
      // Skip, Instant text speed and reduced motion show them straight away.
      const reveal = () => {
        const m = line.phone[i++];
        if (!m) { box.remove(); el.classList.remove('phoning'); waiting = null; return next(); }
        const me = m.from === 'solar', tpLine = isTp(m.img) || (!m.img && !!m.imgs), gp = group && (!m.img || tpLine) ? groupParts(m, G.sub(m.t)) : null, text = gp ? gp.body : G.sub(m.t);
        let dots = null;
        const show = () => {
          clearTimeout(typing); typing = null; dots?.remove();
          if (!el.isConnected) return;
          const post = postReady(m.img);
          const photo = !post && tpLine ? window.FemcTextPhotos?.node(G.base || '', m, text, () => { thread.scrollTop = thread.scrollHeight; }) : null;
          const p = document.createElement(post || photo ? 'div' : 'p');
          if (m.img && !tpLine && !replay) G.seePost?.(m.img);
          p.className = `gs-msg ${me ? 'me' : 'them'}${post ? ' gs-post' : ''}${photo ? ' gs-tp' : ''}${reduced.matches ? '' : ' in'}`;
          if (photo) {
            // A text photo (textphotos.js): the sender's name in a group, then the picture(s) and the caption.
            if (gp && !me && lastFrom !== m.from) {
              const b = document.createElement('b'); b.className = 'gs-from'; b.textContent = gp.name;
              if (gp.handle) { const s = document.createElement('small'); s.textContent = gp.handle.replace(/^@/, ''); b.append(' ', s); }
              p.append(b);
            }
            p.append(photo);
          } else if (post) {
            p.innerHTML = postHtml('gs-post', m.img, m.handle || G.name(m.from), m.cap ?? text.replace(/^\s*\[[^\]]*\]\s*/, ''));
            p.querySelector('img').addEventListener('load', () => { thread.scrollTop = thread.scrollHeight; });
          } else if (gp && gp.notice) { p.className = `gs-msg gs-notice${reduced.matches ? '' : ' in'}`; p.textContent = text; }
          else {
            if (gp && !me && lastFrom !== m.from) {
              const b = document.createElement('b'); b.className = 'gs-from'; b.textContent = gp.name;
              if (gp.handle) { const s = document.createElement('small'); s.textContent = gp.handle.replace(/^@/, ''); b.append(' ', s); }
              p.append(b);
            }
            p.append(text);
          }
          lastFrom = gp && gp.notice ? null : m.from;
          thread.appendChild(p);
          thread.scrollTop = thread.scrollHeight;
          logPush({ name: me ? 'Solar' : G.name(m.from), text: `[text] ${text}`, kind: 'text', s: m.from, me, body: text });
          if (G.phoneSfx) G.phoneSfx(me ? 'whoosh' : 'pop'); else G.sfx('femc-text');
          waiting = reveal;
          if (skipping) setTimeout(() => { if (waiting === reveal) advanceClick(); }, 40);
        };
        const speed = G.textDelay();
        if (me || skipping || reduced.matches || speed <= 0) return show();
        dots = document.createElement('p');
        dots.className = 'gs-msg them gs-typing';
        dots.innerHTML = '<i></i><i></i><i></i>';
        thread.appendChild(dots);
        thread.scrollTop = thread.scrollHeight;
        typing = setTimeout(show, Math.round(Math.max(420, Math.min(1300, 300 + text.length * speed * 0.8))));
        waiting = show;
      };
      el.classList.add('ready', 'phoning');
      reveal();
    }
    // The Evoker: a white flash, glass breaking outward, and the Persona card whose name won't hold.
    // Another game's own art for a path under assets/femc/ (FEMC_GAME_CONFIG.art; Equinox: Haenim's look). Unset: the path itself.
    const artPath = p => ((window.FEMC_GAME_CONFIG || {}).art || {})[p] || p;
    function summon(line) {
      waiting = null; sil.hidden = true; img.hidden = true; currentFace = null;
      const fx = document.createElement('div');
      fx.className = `gs-summon${line.glitch ? ' glitch' : ''}`;
      const shards = Array.from({ length: 14 }, (_, k) => { const a = (k / 14) * Math.PI * 2 + (k % 3) * 0.2; return `<i style="--x:${Math.cos(a).toFixed(2)};--y:${Math.sin(a).toFixed(2)};--r:${(k * 47) % 360}deg;--d:${(k % 4) * 0.03}s"></i>`; }).join('');
      // { summon: 'haenim' | 'haenim-sunna' | 'haenim-harbor' (Mazu) | 'haenim-nike' | 'haenim-unveiled', name?, sub? }
      const FORMS = { haenim: ['HAENIM', 'Lady Sun'], 'haenim-sunna': ['SUNNA', 'The runner under stage lights'], 'haenim-harbor': ['MAZU', 'She who keeps the docks'], 'haenim-mazu': ['MAZU', 'She who keeps the docks'], 'haenim-nike': ['NIKE', 'Winged Victory'], 'haenim-unveiled': ['HAENIM', 'Unveiled'] };
      const form = FORMS[line.summon] || FORMS.haenim, title = line.name || form[0], sub = line.sub || form[1];
      const names = line.glitch ? ['해—', 'HAE—', 'LADY S—', 'H̷A̵E̶N̸I̷M̵', title] : [title];
      fx.innerHTML = `<div class="gs-summon-flash"></div><div class="gs-shards">${shards}</div>
        <img class="gs-summon-art" alt="" src="${G.base}assets/femc/${artPath(`battle/art/personas/${line.summon === 'haenim-mazu' ? 'haenim-harbor' : (line.summon && line.summon !== true ? line.summon : 'haenim')}.webp`)}">
        <div class="gs-summon-card"><small>Persona</small><b>${esc(names[0])}</b><span>${esc(sub)}</span></div><p class="gs-summon-hint">tap to continue</p>`;
      el.appendChild(fx);
      G.sfx('femc-rankup');
      const nameB = fx.querySelector('.gs-summon-card b');
      let k = 0;
      const cycle = setInterval(() => { k += 1; if (k >= names.length) { clearInterval(cycle); fx.classList.add('settled'); return; } nameB.textContent = names[k]; nameB.dataset.text = names[k]; }, reduced.matches ? 60 : 520);
      let ready = false;
      setTimeout(() => { ready = true; fx.classList.add('ready'); }, reduced.matches ? 0 : 2900);
      const done = e => { e?.stopPropagation?.(); if (!ready) return; clearInterval(cycle); fx.removeEventListener('click', done); document.removeEventListener('keydown', onKey, true); fx.classList.add('out'); setTimeout(() => fx.remove(), 350); next(); };
      const onKey = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); done(); } };
      fx.addEventListener('click', done);
      document.addEventListener('keydown', onKey, true);
      if (skipping) { ready = true; setTimeout(done, 50); }
    }
    function actCard(line) {
      waiting = null; skipping = false;
      G.actCard(line.act, () => next());
    }
    function battle(line) {
      if (replay) {
        // The Theater doesn't refight: a line where the fight was.
        const t = `— ${line.battle.title || 'A fight in the Dark Hour'} —`;
        nameEl.textContent = ''; textEl.classList.add('narration'); img.classList.add('dim'); showMe(null);
        logPush({ name: '', text: t, kind: 'narration' });
        return say(t, next);
      }
      waiting = null; skipping = false;
      textEl.replaceChildren(); nameEl.textContent = '';
      const snapshot = { queue: [...queue], vis: { ...vis, link: curLink }, gained };
      // The fight's caller may reshape what's left of the scene before it goes on (r.reshape(queue): the epilogue's
      // half-present fights, when she fades home instead of finishing one).
      opts.onBattle ? opts.onBattle(line.battle, snapshot, r => { if (r && typeof r.reshape === 'function') r.reshape(queue); next(); }) : next();
    }
    let postCard = null;
    function next() {
      if (closed || !el.isConnected) return;
      if (postCard) { postCard.remove(); postCard = null; }
      const line = queue.shift();
      if (!line) return end(true);
      // { match }: the esports broadcast overlay (match.js); a line that is only that goes straight on.
      if (line.match !== undefined) { window.FemcMatch?.apply(el, line.match); if (Object.keys(line).length === 1) return next(); }
      if (line.place !== undefined && line.n === undefined && line.t === undefined) return sceneBreak(line);
      // A music line can carry the backdrop too ({ bg, music }: Equinox's scene openers); without this the bg was dropped.
      if (line.music) { Music.set(line.music); picked = true; if (line.bg !== undefined) { vis.bg = line.bg; paintVis(); } return next(); }
      if (line.bg !== undefined && Object.keys(line).length === 1) { vis.bg = line.bg; paintVis(); return next(); }
      if ('cg' in line) {
        vis.cg = line.cg;
        if (line.cg) { img.hidden = true; sil.hidden = true; currentFace = null; showMe(null); if (!replay) G.seeCg?.(line.cg); }
        paintVis(); return next();
      }
      if ('dark' in line) { vis.dark = !!line.dark; paintVis(); return next(); }
      // { away: true } Solar isn't in this part (third-person cutaways while she's gone): her portrait stays off until { away: false }.
      // { dateGlitch: true } the scene's date box can't settle (nobody knows what day it is: Equinox's first night); false = the real date again.
      if ('dateGlitch' in line) { vis.dateGlitch = !!line.dateGlitch; paintVis(); return next(); }
      if ('away' in line) { vis.away = !!line.away; showMe(null); return next(); }
      if ('faces' in line && Object.keys(line).length === 1) { vis.faces = line.faces || null; G.eventFaces?.(vis.faces); currentFace = null; return next(); }
      if (line.setDate) { if (replay) vis.date = mdLabel(line.setDate); else G.setDate(line.setDate); paintVis(); return next(); }
      if ('asLink' in line) { curLink = line.asLink || opts.link; return next(); }
      if (line.phone) return phone(line);
      if (line.summon) return summon(line);
      if (line.glitch !== undefined) { waiting = null; return replay || !window.FemcGlitch ? next() : window.FemcGlitch.line(line, el, next, skipping); }
      if (line.act) return actCard(line);
      if (line.battle) return battle(line);
      if (line.minigame) return minigame(line);
      if (line.giftAsk) return giftAsk(line);
      if (line.giftPick) return giftPick(line);
      if (line.mingle) return mingle(line);
      if (line.choose) return ask(line.choose);
      if (line.route) return ask(line.route);
      // In a replay, opts.branch(line, link, flagOn) answers conditions without touching the save (menu.js peek); without
      // it, { ifFlag } reads the replay's flags and the rest goes to G.branch (which checks ifRank and ifStat first).
      const branch = replay && opts.branch ? opts.branch(line, curLink, flagOn)
        : replay && line.ifFlag && !line.ifRank && !line.ifStat ? ([].concat(line.ifFlag).every(flagOn) ? line.then : line.else) || [] : G.branch(line, curLink);
      if (branch !== null) { queue.unshift(...(branch || [])); return next(); }
      if (line.fragment) Music.fragment(line.fragment);
      // (Same rule as G.effect: a line that carries an effect is only that effect.)
      if (replay) { if (EFFECTS.some(k => line[k])) { if (line.flag) overFlags(line.flag); return next(); } }
      else if (G.effect(line)) return next();
      if (line.n !== undefined) {
        nameEl.textContent = ''; textEl.classList.add('narration'); img.classList.add('dim'); sil.hidden = true; if (currentFace?.startsWith('sil/')) currentFace = null;
        logPush({ name: '', text: plain(G.sub(line.n)), kind: 'narration' });
        showMe(null);
        if (postReady(line.img)) {
          postCard = document.createElement('div');
          postCard.className = 'gs-postcard';
        if (line.img && !replay) G.seePost?.(line.img);
          postCard.innerHTML = postHtml('gs-postcard', line.img, line.handle, line.cap);
          el.appendChild(postCard);
        }
        return say(line.n, next);
      }
      if (line.t !== undefined) {
        textEl.classList.remove('narration');
        if (line.s === 'solar') { nameEl.textContent = 'Solar'; img.classList.add('dim'); if (!vis.cg) showMe(line.f); }
        else {
          nameEl.textContent = G.name(line.s);
          if (!replay) { window.FemcGlitch?.heard(line.s); window.FemcIndex?.heard(line.s); }
          if (!vis.cg) showPortrait(line.s, line.f);
          showMe(null);
        }
        logPush({ name: nameEl.textContent, text: plain(G.sub(line.t)), kind: 'line', s: line.s, f: line.f || '', me: line.s === 'solar',
          p: G.silhouette(line.s) ? null : G.portrait(line.s, line.f || 'neutral') || null, sil: !!G.silhouette(line.s) });
        return say(line.t, next);
      }
      next();
    }
    function advanceClick() {
      if (choices.children.length) return;
      const w = waiting; waiting = null;
      if (!w) return;
      if (!typing && !skipping) G.sfx('femc-advance');
      w();
    }
    el.addEventListener('click', e => { if (e.target.closest('.gs-tools, .gs-choices, .gs-log, .gs-summon, .g-card')) return; advanceClick(); });
    const keys = e => {
      if (closed || !el.isConnected) return document.removeEventListener('keydown', keys, true);
      if (document.querySelector('.g-overlay, .g-dh')) return;
      if (e.key === ' ' || e.key === 'Enter') {
        if (e.repeat) { e.preventDefault(); e.stopPropagation(); return; }
        if (titleGo) { e.preventDefault(); e.stopPropagation(); titleGo(); return; }
        const sceneButton = el.contains(e.target) && e.target.closest?.('button');
        if (!sceneButton) {
          e.preventDefault(); e.stopPropagation();
          if (!choices.children.length) advanceClick();
        }
      }
      if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && choices.children.length) {
        e.preventDefault();
        const all = [...choices.querySelectorAll('button:not(:disabled)')];
        const i = all.indexOf(document.activeElement);
        all[(i + (e.key === 'ArrowDown' ? 1 : all.length - 1) + all.length) % all.length]?.focus({ preventScroll: true });
        G.sfx('femc-hover');
      }
      if ((e.key === 'a' || e.key === 'A') && !e.metaKey && !e.ctrlKey) { e.preventDefault(); autoBtn.click(); }
      // A controller (Nov 15 2026): □ the log (open / close), △ Auto, R2 Skip; with the log open ↑↓ scroll it and ○ closes it.
      const logOpen = !$('.gs-log').hidden;
      if (mgUp && e.fromPad) return;
      if (e.fromPad && e.key === 'l') { e.preventDefault(); e.stopPropagation(); if (logOpen) $('.gs-log').hidden = true; else $('[data-t="log"]').click(); return; }
      if (e.fromPad && e.key === 'y' && !logOpen) { e.preventDefault(); e.stopPropagation(); autoBtn.click(); return; }
      if (e.fromPad && e.key === 'r' && !logOpen && !choices.children.length) { e.preventDefault(); e.stopPropagation(); $('[data-t="skip"]').click(); return; }
      if (logOpen && !replay && e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); $('.gs-log').hidden = true; return; }
      if (logOpen && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) { e.preventDefault(); e.stopPropagation(); $('.gs-log-inner').scrollTop += e.key === 'ArrowDown' ? 60 : -60; return; }
      // A replay can be left any time (a controller's B is Escape too). The log closes first if it's open.
      if (replay && e.key === 'Escape' && !document.querySelector('.g-actcard')) { e.preventDefault(); e.stopPropagation(); if (!$('.gs-log').hidden) $('.gs-log').hidden = true; else end(false); }
    };
    document.addEventListener('keydown', keys, true);
    $('[data-t="skip"]').addEventListener('click', e => { e.stopPropagation(); skipping = true; advanceClick(); const run = () => { if (skipping && waiting && !choices.children.length) { advanceClick(); setTimeout(run, 50); } }; setTimeout(run, 50); });
    $('[data-t="leave"]')?.addEventListener('click', e => { e.stopPropagation(); end(false); });
    const autoBtn = $('[data-t="auto"]');
    const AUTO = { off: 'Auto', normal: 'Auto ▸', fast: 'Auto ▸▸', slow: 'Auto ·' }, PACE = { off: 0, normal: 1, fast: 0.55, slow: 1.7 }, ORDER = ['off', 'normal', 'fast', 'slow'];
    let mode = G.settings().auto || 'off', readyAt = 0;
    const setAuto = (m, persist = true) => { mode = m; readyAt = 0; autoBtn.textContent = AUTO[m]; autoBtn.setAttribute('aria-pressed', String(m !== 'off')); if (persist) G.setSetting('auto', m); };
    setAuto(AUTO[mode] ? mode : 'off');
    autoBtn.addEventListener('click', e => { e.stopPropagation(); setAuto(ORDER[(ORDER.indexOf(mode) + 1) % ORDER.length]); });
    const autoTick = setInterval(() => {
      if (!el.isConnected) return clearInterval(autoTick);
      // The shared Settings panel can change Auto while this scene waits underneath it.
      const pref = G.settings().auto;
      const selected = AUTO[pref] ? pref : 'off';
      if (selected !== mode) setAuto(selected, false);
      const can = mode !== 'off' && !skipping && waiting && !typing && !choices.children.length && $('.gs-log').hidden && !el.querySelector('.gs-summon') && !document.querySelector('.g-overlay, .g-card, .g-dh, .g-statup');
      if (!can) { readyAt = 0; return; }
      if (!readyAt) readyAt = Date.now();
      const wait = PACE[mode] * (el.classList.contains('phoning') ? 1400 : Math.min(7000, 1100 + textEl.textContent.length * 38));
      if (Date.now() - readyAt >= wait) { readyAt = 0; advanceClick(); }
    }, 200);
    const logBox = $('.gs-log');
    $('[data-t="log"]').addEventListener('click', e => {
      e.stopPropagation();
      const inner = logBox.querySelector('.gs-log-inner'), R = window.FemcSceneLog;
      let drawn = false;
      if (R && typeof R.render === 'function') { try { R.render(log.slice(), inner, { place: vis.place, time: timeWord(vis.time), replay, logBox }); drawn = true; } catch (err) { console.warn('scene log', err); } }
      if (!drawn) inner.replaceChildren(...log.filter(l => l.kind !== 'choice').map(l => { const p = document.createElement('p'); if (l.name) { const b = document.createElement('b'); b.textContent = l.name; p.append(b); } else p.className = 'n'; p.append(l.text); return p; }));
      logBox.hidden = false;
      inner.scrollTop = inner.scrollHeight;
    });
    $('[data-t="log-close"]').addEventListener('click', e => { e.stopPropagation(); logBox.hidden = true; });

    function close() {
      closed = true;
      G.eventFaces?.(facesBefore);
      G.facePlace?.(placeBefore);
      G.faceScene?.(seasonBefore);
      window.FemcWeather?.sceneEnd(el);
      window.FemcMatch?.end(el);
      clearTimeout(titleTimer); titleGo = null;
      document.removeEventListener('keydown', keys, true);
      el.classList.add('out');
      setTimeout(() => { el.remove(); if (!document.querySelector('.gs')) document.documentElement.classList.remove('g-in-scene'); }, 320);
    }
    function end(finished) {
      if (closed) return;
      clearTimeout(typing);
      Music.sceneEnd();
      close();
      opts.onDone?.({ finished, gained });
    }
    // A title card ("1: rookie") opens a link rank.
    if (opts.title && !opts.resume && !reduced.matches) {
      const card = document.createElement('div');
      card.className = 'gs-title';
      card.innerHTML = `<p><small></small><span></span></p>`;
      card.querySelector('small').textContent = opts.label || '';
      card.querySelector('span').textContent = opts.title;
      el.appendChild(card);
      let gone = false;
      const go = e => { e?.stopPropagation?.(); if (gone || closed) return; gone = true; titleGo = null; clearTimeout(titleTimer); card.classList.add('out'); setTimeout(() => card.remove(), 450); next(); };
      titleGo = go;
      card.addEventListener('click', go);
      titleTimer = setTimeout(go, 2400);
    } else next();
    return { el, close: () => end(false) };
  }

  /* ── The bond meter and rank-up (P3R) ── */
  // A link's top rank (its maxRank, 15 for the rank-15 links since 2026-10-21; 10 otherwise): "MAX" means that one.
  const topRank = link => Math.max(10, +(link && link.maxRank) || 10);
  function cardFace(link) { const art = G.tarot(link); return art ? ` art" style="background-image:url('${art}')` : ''; }
  function meter(link, r, from, to, req, up, done) {
    const gained = to - from;
    const box = document.createElement('div');
    box.className = 'gs-rank gs-meter g-card';
    box.innerHTML = `<div class="gs-meter-inner"><div class="gs-card gs-card-sm${cardFace(link)}" aria-label="${esc(link.arcana)}"><span>${esc(link.numeral || '✦')}</span><small>${esc(link.arcana)}</small></div>
      <div class="gs-meter-info"><p class="gs-meter-name">${esc(link.short)}<small>Rank ${r} ▸ ${r + 1 >= topRank(link) ? 'MAX' : r + 1}</small></p>
      <div class="gs-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${req}" aria-valuenow="${to}"><i></i></div>
      <p class="gs-meter-notes"><b>+${gained} ♪</b> <span>${from}</span> / ${req}</p><p class="gs-meter-msg"></p></div></div>`;
    document.body.appendChild(box);
    const fill = box.querySelector('.gs-bar i'), count = box.querySelector('.gs-meter-notes span'), msg = box.querySelector('.gs-meter-msg');
    const pct = v => `${Math.min(100, (v / req) * 100)}%`;
    fill.style.width = pct(from);
    const gap = reduced.matches ? 0 : 150;
    for (let k = 1; k <= gained; k++) setTimeout(() => { fill.style.width = pct(from + k); count.textContent = from + k; G.sfx('femc-note'); }, 400 + k * gap);
    let ready = false, finished = false;
    setTimeout(() => { ready = true; msg.textContent = up ? 'The meter is full. Something is about to change...' : `Your bond with ${link.short} grew. Spend more time together to reach the next rank.`; if (up) box.classList.add('full'); }, 500 + gained * gap);
    const finish = () => { if (!ready || finished) return; finished = true; document.removeEventListener('keydown', onKey, true); box.remove(); done(); };
    const onKey = e => { if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') { e.preventDefault(); finish(); } };
    box.addEventListener('click', finish);
    document.addEventListener('keydown', onKey, true);
  }
  function rankUp(link, n, done, reversed) {
    const max = n >= topRank(link);
    const box = document.createElement('div');
    box.className = `gs-rank g-card${reversed ? ' reversed' : ''}`;
    box.innerHTML = `<div class="gs-rank-inner"><div class="gs-card${cardFace(link)}" aria-label="${esc(link.arcana)}"><span>${esc(link.numeral || '✦')}</span><small>${esc(link.arcana)}</small></div><p class="gs-thou"></p><p class="gs-ranknum">${reversed ? 'REVERSED' : max ? 'RANK MAX' : `RANK ${n}`}<small>${esc(link.short || link.name)}</small></p></div>`;
    document.body.appendChild(box);
    G.sfx(reversed ? 'femc-back' : 'femc-rankup');
    const lines = reversed ? ['The bond has turned...', `Something between you and ${link.short} has gone wrong.`] : n === 1 ? ['Thou art I... and I am thou...', 'Thou hast established a new bond.'] : max ? ['Thou art I... and I am thou...', `The bond with ${link.short} has reached its fullest.`] : ['Thou art I... and I am thou...', `Thy bond with ${link.short} grows stronger.`];
    const thou = box.querySelector('.gs-thou');
    let i = 0;
    const tick = () => { if (i < lines.length) { thou.innerHTML += (i ? '<br>' : '') + esc(lines[i++]); setTimeout(tick, reduced.matches ? 0 : 850); } };
    setTimeout(tick, reduced.matches ? 0 : 450);
    let ready = false, finished = false;
    setTimeout(() => { ready = true; }, reduced.matches ? 0 : 1700);
    const finish = () => { if (!ready || finished) return; finished = true; document.removeEventListener('keydown', onKey, true); box.classList.add('out'); setTimeout(() => box.remove(), 300); done(); };
    const onKey = e => { if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') { e.preventDefault(); finish(); } };
    box.addEventListener('click', finish);
    document.addEventListener('keydown', onKey, true);
  }
  return { init, play, meter, rankUp, Music, segments, plain };
})();
