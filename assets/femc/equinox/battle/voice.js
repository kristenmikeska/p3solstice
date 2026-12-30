/* Persona 3: Equinox · battle voices (Dec 29 2026). Kat's S.E.E.S. voice clips (equinox/voice/<who>/<who>-<key>-<n>.m4a, counted
   in equinox/voice/index.js window.FEMC_VOICE) spoken at battle moments. Loaded only on femc-battle.html's Equinox line (after
   voice/index.js) and a no-op unless FEMC_GAME_CONFIG.id is 'equinox'; Solstice and practice outside Equinox never load it, and
   battle.js's VO() hooks do nothing without window.FemcVoice.

   SAFETY: voices are OFF by default (setting `voice`, default false; `voiceVol` 0-100, default 70). Nothing plays on load or at
   random: only say(), which battle.js calls from battle events. FEMC's global sound switch (localStorage kg-femc-sound = 'off')
   silences it too. Until battle.js bind()s its settings getter, say() is silent.

   API: window.FemcVoice = {
     enabled: true                 the flag battle.js / ui.js read to show the Voices rows (battle.js practice settings).
     bind(fn)                      fn() → { on, vol }: the battle's live settings (ST().voice, ST().voiceVol).
     say(who, key, opts) → bool    who: a unit mid ('yukari') or a list of mids (the first that has the line speaks; opts.any
                                   shuffles the list first). opts: force (skip the chance gate), chance (0-1, overrides the
                                   table), queue (if a line is playing, wait for it to end, up to 3 s; one waiting line at most).
     has(who, key) → bool          a clip (or a fallback) exists for this who / key.
     stop()                        silence now (also on a hidden tab).
   }
   - A clip is picked at random, never the same one twice in a row for that who + key. One Audio per play, made when it plays.
   - Throttle: one voice at a time. A new line interrupts only a lower-priority one; otherwise it is dropped (or queued).
     Priorities: 3 = theurgy, allout, allout-ready, summon, onemore; 2 = crit, weak, victory, down, revived; 1 = the rest.
   - Chance gate (frequent moments): attack 35%, skill / heal / buff / debuff 50%, hurt 50%, turn 20%, item 50%, enemy-down 35%,
     thanks 40%, ally-down 50%, ailment 60%, enemies-left 35%. Every other key always plays.
   - Missing key → a fallback: crit→finisher, weak→onemore, heal→skill, buff→skill, debuff→skill, allout-ready→allout,
     enemy-down→enemies-left, tagin→baton... else silence. Who has no folder (Solar, Haechan, the non-S.E.E.S. fighters): silence.
     A folder named by its base id also covers a variant mid ('junpei-x' → junpei). FEMC_VOICE.off lists folders never used in
     battle (elizabeth: Velvet Room lines).

   Keys (folders may hold any of these; new ones need only index.js counts):
     start, advantage, ambushed (battle start) · turn (a member's turn) · attack · skill, heal, buff, debuff (a Persona skill
     without the full cut-in) · summon (the full Evoker cut-in) · weak · crit · miss (missed / resisted / null / repel) · onemore ·
     allout-ready (All Down) · allout · baton (passer) / tagin (receiver) · theurgy · hurt · lowhp (under 30%, once a fight
     each) · down · ally-down (another member falls) · revived · thanks (healed by another) · dodge · guard · item · ailment ·
     escape · victory · enemy-down · last-enemy (once a fight).
   Hooks: battle.js VO() / VOany() calls; search "VO(" there. Debug: window.FemcVoice.log (the last 40 say() calls). */
(function () {
  'use strict';
  const W = window;
  let cfg = null;
  try { cfg = W.parent !== W ? W.parent.FEMC_GAME_CONFIG : W.FEMC_GAME_CONFIG; } catch (e) {}
  if (!cfg) cfg = W.FEMC_GAME_CONFIG;
  if (!cfg || cfg.id !== 'equinox' || W.FemcVoice) return;

  const BASE = 'assets/femc/equinox/voice/';
  const PRI = { theurgy: 3, allout: 3, 'allout-ready': 3, summon: 3, onemore: 3, crit: 2, weak: 2, victory: 2, down: 2, revived: 2 };
  const CHANCE = { attack: 0.35, skill: 0.5, heal: 0.5, buff: 0.5, debuff: 0.5, hurt: 0.5, turn: 0.2, item: 0.5, 'enemy-down': 0.35,
    thanks: 0.4, 'ally-down': 0.5, ailment: 0.6, 'enemies-left': 0.35 };
  const FALL = { crit: ['finisher'], weak: ['onemore'], heal: ['skill'], buff: ['skill'], debuff: ['skill'], 'allout-ready': ['allout'],
    'enemy-down': ['enemies-left'], tagin: ['baton'], ambushed: ['start'], advantage: ['start'] };
  const sets = () => ((W.FEMC_VOICE || {}).sets || {});
  const off = () => new Set((W.FEMC_VOICE || {}).off || []);
  let getter = null, cur = null, pending = null;
  const last = new Map(), log = [];

  function folder(mid) {
    if (!mid) return null;
    const S = sets(), o = off(), m = String(mid);
    if (S[m] && !o.has(m)) return m;
    const b = m.split(/[-_]/)[0];
    return S[b] && !o.has(b) ? b : null;
  }
  // the key this folder can actually speak (the key itself, else its fallback), or null
  function keyFor(f, key) {
    const s = f && sets()[f];
    if (!s) return null;
    if (s[key] > 0) return key;
    return (FALL[key] || []).find(k => s[k] > 0) || null;
  }
  function settings() {
    let st = null;
    try { st = getter ? getter() : null; } catch (e) { st = null; }
    if (!st || st.on !== true) return null;
    try { if (localStorage.getItem('kg-femc-sound') === 'off') return null; } catch (e) {}
    const vol = Math.max(0, Math.min(100, +st.vol || 0));
    return vol > 0 ? vol : null;
  }
  function stop() {
    pending = null;
    if (cur) { try { cur.a.pause(); } catch (e) {} cur = null; }
  }
  function next() {
    const p = pending; pending = null;
    if (p && performance.now() - p.at < 3000) play(p.f, p.k, p.pri);
  }
  function play(f, k, pri) {
    const vol = settings();
    if (vol == null) return false;
    const n = sets()[f][k], lk = f + ':' + k;
    let i = 1 + Math.floor(Math.random() * n);
    if (n > 1 && i === last.get(lk)) i = (i % n) + 1;
    last.set(lk, i);
    if (cur) { try { cur.a.pause(); } catch (e) {} }
    const a = new Audio(`${BASE}${f}/${f}-${k}-${i}.m4a?v=${(W.FEMC_VOICE || {}).v || 1}`);
    a.volume = vol / 100;
    const me = { a, pri, until: performance.now() + 7000 };
    cur = me;
    const done = () => { if (cur === me) { cur = null; next(); } };
    a.addEventListener('ended', done);
    a.addEventListener('error', done);
    try { const pr = a.play(); if (pr && pr.catch) pr.catch(done); } catch (e) { done(); }
    log.push({ f, k, i, t: Date.now() }); if (log.length > 40) log.shift();
    return true;
  }
  function busy() {
    if (!cur) return false;
    if (cur.a.ended || performance.now() > cur.until) { cur = null; return false; }
    return true;
  }
  function say(who, key, opts = {}) {
    if (settings() == null) return false;
    let list = Array.isArray(who) ? who.slice() : [who];
    if (opts.any) list.sort(() => Math.random() - 0.5);
    let f = null, k = null;
    for (const w of list) { const ff = folder(w), kk = keyFor(ff, key); if (kk) { f = ff; k = kk; break; } }
    if (!k) return false;
    const ch = opts.chance != null ? opts.chance : CHANCE[key];
    if (!opts.force && ch != null && Math.random() >= ch) return false;
    const pri = PRI[key] || 1;
    if (busy()) {
      if (pri > cur.pri) return play(f, k, pri);
      if (opts.queue && (!pending || pri >= pending.pri)) { pending = { f, k, pri, at: performance.now() }; return true; }
      return false;
    }
    return play(f, k, pri);
  }
  const has = (who, key) => (Array.isArray(who) ? who : [who]).some(w => !!keyFor(folder(w), key));
  try { document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); }); } catch (e) {}
  W.FemcVoice = { enabled: true, bind: fn => { getter = typeof fn === 'function' ? fn : null; }, say, has, stop, log };
})();
