/* Persona 3: Equinox · At the counter (Nov 30 2026; Kat's pick B "Blood list" of demo 134, mockups/equinox-ideas/shop.html:
   "at the counter version b would also be a great addition").
   An Equinox skin over the life-sim shop panel (ui.js openShop: the battle shops, Bookworms and the gift shops; overlay
   `.g-shop-ov`). The Velvet Room, the capsule machines and the battle page's shops are other panels and stay as they are.
   - The goods: the Equilux list from the menus. Slanted near-black rows with an oxblood edge; hover / focus / the pad's pick
     turns a row into the bone selection bar. Every engine class and data hook stays (.g-shop-list .g-act[data-i],
     [data-sell], [data-trade], [data-tab], .g-shop-say, .g-shop-yen …); nodes are only restyled or moved inside the overlay.
   - The counter: a dark wooden strip drawn in code along the bottom. The engine's line (.g-shop-say) moves onto it with a
     small name tag. Each shop with a person behind it has three lines here (LINES: a greeting, a thank-you after a buy, a
     goodbye); the engine's sale and trade lines still play. The charm stall has nobody at it: no tag, its own sign.
   - The clerk: only a face that exists. Officer Kurosawa keeps the engine's portrait; the others show nothing until their art
     is listed in equinox/art/clerks/index.js (EQX_CLERKS, empty now; EQUINOX-ART-TODO section 63).
   - The receipt: a paper strip prints down out of a till slot, a line per buy this visit (the yen actually spent, so a
     rainy-day sale shows), with the total. Leaving stamps it and tears it off; the clerk's goodbye stays a moment.
   - The wallet: counts down to the new amount on each buy (up on a sale).
   Same buy rules, prices, stock and saves: nothing is saved here and no engine file is touched. Reduced motion or
   html.eqx-still: no count, no print, no tear (it simply appears / goes). Phones: one column, the receipt a short strip by
   the wallet. Loads on femc-equinox-game.html after game/ui.js; returns at once unless FEMC_GAME_CONFIG.id === 'equinox'.
   `?noshop=1` turns it off. Debug: window.__eqxShop.lines / .state() / .scan(). */
(function () {
  'use strict';
  if (/[?&]noshop=1/.test((window.location && window.location.search) || '')) return;
  const CFG = window.FEMC_GAME_CONFIG;
  if (!CFG || CFG.id !== 'equinox') return;
  const W = window, G = () => W.FemcGame;
  const root = document.documentElement;
  const still = () => (W.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || root.classList.contains('eqx-still');
  const yenNow = () => { const g = G(); return g && g.S ? +g.S.yen || 0 : 0; };
  const fmt = n => '¥' + Math.round(n).toLocaleString();
  const esc = t => String(t == null ? '' : t).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));

  /* The people behind the counters: who (the name tag), hi, thanks, bye. Plain and spoiler-free; no seasons. */
  const LINES = {
    police: { who: 'Officer Kurosawa', hi: 'Evening. Keep it quick, and keep it quiet.', thanks: 'Look after it. And yourself.', bye: 'Straight home. I mean it.' },
    aohige: { who: 'The pharmacist', hi: 'Welcome in. Run down again? You look it.', thanks: 'There you go. Take it with water.', bye: 'Get some sleep tonight, all right?' },
    bebluev: { who: 'The clerk', hi: 'Hi! Everything here is a little bit lucky.', thanks: 'Oh, that suits you. Really.', bye: 'Come back and show me how you wear it!' },
    mayoido: { who: 'The dealer', hi: 'Ah. A customer. Look with your eyes first.', thanks: 'A fine eye. Mind the corners.', bye: 'Until next time, then.' },
    books: { who: 'Bookworms', hi: 'Hello, dear. Take your time. The good ones hide.', thanks: 'Lovely choice. I’ll put a bookmark in.', bye: 'Come and tell me how it ends.' },
    'g-shelf': { who: 'Bookworms', hi: 'A present, dear? How lovely. Have a look.', thanks: 'There. Wrapped with a bow, no charge.', bye: 'Tell me if they liked it.' },
    'g-flowers': { who: 'The florist', hi: 'Hello! The fresh ones came in this morning.', thanks: 'Wrapped. Keep them out of the sun.', bye: 'I hope they smile when they see them.' },
    'g-records': { who: 'The clerk', hi: 'Hey. The booth’s free if you want a listen.', thanks: 'Good pick. Play it loud once.', bye: 'Later. Tell me what you think of it.' },
    'g-prizes': { who: 'Prize counter', hi: 'Welcome to the prize counter! No crane required.', thanks: 'Bagged! Nobody has to know you didn’t win it.', bye: 'Good luck out there!' },
    'g-chagall': { who: 'The barista', hi: 'Hi there. Beans, tea, or something sweet?', thanks: 'Keep it somewhere dark and dry.', bye: 'See you next time.' },
    'g-konbini': { who: 'The cashier', hi: 'Irasshaimase.', thanks: 'Thank you. It’s all in the bag.', bye: 'Have a good one.' },
    'g-sports': { who: 'The staff', hi: 'Hey! Buying for a team, or for one person?', thanks: 'Good gear. Tell them to break it in slow.', bye: 'Go win something!' },
    'g-kiosk': { who: 'The vendor', hi: 'Hello! Last-minute present? Take your time.', thanks: 'Boxed and bagged.', bye: 'Have a safe trip home.' },
    'g-store': { who: 'The store lady', hi: 'You’re in luck. There’s still some bread.', thanks: 'There you go. Study hard.', bye: 'Don’t stay out too late.' },
    'g-hospital': { who: 'The volunteer', hi: 'Hello. Visiting someone today?', thanks: 'I hope it brightens their day.', bye: 'Take care of yourself, too.' },
    'g-pier': { who: 'The taiyaki man', hi: 'Red bean or custard? Red bean.', thanks: 'Careful, the middle’s hot.', bye: 'Come back when you’re hungry.' }
  };
  const ART = { 'g-shelf': 'books' }; // shops that share a clerk's faces

  const css = document.createElement('style');
  css.id = 'eqx-shop-css';
  css.textContent = `
.g-shop-ov.eqs { --sk: #0a0304; --sd: #120406; --sb: #2a0509; --sc: #8f0b1f; --sr: #d7102c; --sr2: #ff5a5f; --so: #f6efe9; --sa: #9a7f7c;
  --sl: "Avenir Next Condensed", "Barlow Condensed", "Arial Narrow", sans-serif; --sf: "Avenir Next", "Barlow Semi Condensed", "Helvetica Neue", sans-serif; }
.g-shop-ov.eqs .g-panel { width: min(980px, 100%); height: min(640px, calc(100dvh - 32px)); max-height: none; padding: 0; overflow: hidden; border: 0; border-radius: 0;
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 18px), calc(100% - 18px) 100%, 0 100%);
  background: linear-gradient(90deg, rgba(10, 3, 4, .97), rgba(10, 3, 4, .9) 58%, rgba(10, 3, 4, .74)), var(--pic, none) center / cover no-repeat, var(--sk); box-shadow: none; }
.eqs .g-shop { display: grid; height: 100%; grid-template-columns: minmax(0, 1fr) 228px; grid-template-rows: auto auto auto minmax(0, 1fr) auto; column-gap: 24px; padding: 20px 26px 0; color: var(--so); }
.eqs .g-st-head { grid-column: 1 / -1; grid-row: 1; align-items: flex-end; margin: 0 0 10px; padding-bottom: 8px; border-bottom: 2px solid var(--sc); }
.eqs .g-st-head h2 { display: flex; flex-direction: column-reverse; margin: 0; font: italic 900 clamp(28px, 5.4vh, 46px)/.92 var(--sl); text-transform: uppercase; letter-spacing: .01em; color: var(--so); text-shadow: 3px 3px 0 var(--sc); }
.eqs .g-st-head h2 small { display: block; margin: 0 0 6px; font: italic 800 12px/1 var(--sl); letter-spacing: .3em; color: var(--sr2); text-shadow: none; }
.eqs .g-st-head [data-close] { flex: none; padding: 7px 18px; border: 0; border-radius: 0; background: var(--so); color: var(--sk); font: italic 900 14px/1 var(--sl); letter-spacing: .14em; text-transform: uppercase; transform: skewX(-12deg); box-shadow: 3px 3px 0 var(--sc); }
.eqs .g-st-head [data-close]:is(:hover, :focus-visible) { background: var(--sr); color: var(--so); outline: none; box-shadow: 3px 3px 0 var(--sk); }
.eqs .g-shop > .g-note { grid-column: 1; grid-row: 2; margin: 0 0 8px; color: var(--sa); font: 500 12.5px/1.35 var(--sf); }
.eqs .g-shop > .g-note b { color: var(--sr2); }
.eqs .g-shop-tabs { grid-column: 1; grid-row: 3; }
.eqs .g-shop-tabs .g-chip { margin: 0 4px 6px 0; border: 1.5px solid var(--sc); border-radius: 0; background: rgba(10, 3, 4, .8); color: var(--so); font: italic 800 13px/1.1 var(--sl); letter-spacing: .08em; text-transform: uppercase; transform: skewX(-12deg); }
.eqs .g-shop-tabs .g-chip.on { background: var(--sr); border-color: var(--sr); }
.eqs .g-shop-tabs .g-chip:is(:hover, :focus-visible) { border-color: var(--so); outline: none; }
.eqs .g-shop-list { grid-column: 1; grid-row: 4; min-height: 0; overflow: auto; padding: 2px 14px 16px 0; scrollbar-width: thin; scrollbar-color: var(--sc) transparent; }
.eqs .g-shop-list .g-note { color: var(--sa); }
.eqs .g-shop-sub { color: var(--sr2); }
.eqs .g-shop-list .g-act { margin: 0 0 6px; padding: 9px 30px 9px 14px; border: 0; border-left: 4px solid var(--sc); border-radius: 0; background: rgba(10, 3, 4, .86); color: var(--so); transform: none; box-shadow: none;
  clip-path: polygon(0 0, 100% 0, calc(100% - 14px) 100%, 0 100%); transition: transform .16s cubic-bezier(.3, 1.9, .45, 1), background .1s; }
.eqs .g-shop-list .g-act > * { transform: none; }
.eqs .g-shop-list .g-act b { font: italic 800 17px/1.08 var(--sl); letter-spacing: .03em; color: inherit; }
.eqs .g-shop-list .g-act small { color: var(--sa); }
.eqs .g-shop-list .g-act em { color: var(--sr2); font: italic 900 16px/1.1 var(--sl); }
.eqs .g-shop-list .g-act:is(:hover, :focus-visible, .pad-on, .sel):not(:disabled) { background: var(--so); color: var(--sk); transform: translateX(8px); box-shadow: none; outline: none; border-left-color: var(--sr); }
.eqs .g-shop-list .g-act:is(:hover, :focus-visible, .pad-on, .sel):not(:disabled) :is(small, em) { color: var(--sc); }
.eqs .g-shop-list .g-act:disabled { opacity: .38; }
.eqs .g-shop-list .g-gf-row .g-gf-tag { background: var(--so); color: var(--sk); }
.eqs .g-shop-list .g-gf-row:is(:hover, :focus-visible):not(:disabled) .g-gf-tag { background: var(--sk); color: var(--so); }
.eqs .g-shop-art { border-color: var(--sc); }
/* The side: the till slot, the receipt, the wallet */
.eqs-side { grid-column: 2; grid-row: 2 / 5; display: flex; flex-direction: column; justify-content: space-between; min-height: 0; }
.eqs-slot { flex: none; height: 9px; margin: 0 4px; background: #000; border: 2px solid #2b130c; box-shadow: inset 0 3px 3px rgba(0, 0, 0, .9); position: relative; z-index: 2; }
.eqs-rw { flex: 0 1 auto; min-height: 0; overflow: hidden; margin: -4px 10px 0; padding: 0 6px 14px; }
.eqs-rcpt { background: #f1e8de; color: #2a1412; padding: 12px 12px 20px; font: 600 12.5px/1.5 "Courier New", Courier, monospace;
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 8px), 92% 100%, 84% calc(100% - 8px), 76% 100%, 68% calc(100% - 8px), 60% 100%, 52% calc(100% - 8px), 44% 100%, 36% calc(100% - 8px), 28% 100%, 20% calc(100% - 8px), 12% 100%, 4% calc(100% - 8px), 0 100%);
  transform: translateY(-105%); transition: transform .5s cubic-bezier(.6, 0, .2, 1); filter: drop-shadow(0 6px 8px rgba(0, 0, 0, .5)); }
.eqs-rw.on .eqs-rcpt { transform: none; }
.eqs-rcpt h3 { margin: 0 0 8px; font: 800 12.5px/1.2 "Courier New", Courier, monospace; letter-spacing: .14em; text-align: center; text-transform: uppercase; color: inherit; }
.eqs-lns { display: flex; flex-direction: column; justify-content: flex-end; max-height: 30vh; overflow: hidden; }
.eqs-ln { display: flex; gap: 8px; justify-content: space-between; }
.eqs-ln > span:first-child { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.eqs-ln.new { animation: eqsPrint .32s steps(4) both; }
@keyframes eqsPrint { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0); } }
.eqs-tot { display: flex; justify-content: space-between; margin-top: 8px; padding-top: 5px; border-top: 2px dashed #8a6a64; font-weight: 800; }
.eqs-st { margin: 12px auto 0; width: max-content; padding: 2px 10px; border: 2px solid var(--sc, #8f0b1f); color: #8f0b1f; font: 800 13px/1.3 "Courier New", Courier, monospace; letter-spacing: .2em; transform: rotate(-7deg); }
.eqs-wal { flex: none; padding: 10px 0 14px; text-align: right; font: italic 900 34px/1 var(--sl); color: var(--so); text-shadow: 3px 3px 0 var(--sc); }
.eqs-wal small { display: block; margin-bottom: 5px; font: 600 11px/1 var(--sf); letter-spacing: .24em; text-transform: uppercase; color: var(--sa); text-shadow: none; }
.eqs-wal.hit b { display: inline-block; animation: eqsHit .38s; }
@keyframes eqsHit { 30% { transform: translateY(-6px); color: var(--sr2); } }
.eqs .g-shop-yen { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
/* The counter */
.eqs-counter { grid-column: 1 / -1; grid-row: 5; position: relative; display: flex; align-items: center; min-height: 88px; margin: 0 -26px; padding: 10px 26px;
  border-top: 5px solid #4a2414; box-shadow: 0 -2px 0 var(--sc), 0 -10px 18px rgba(0, 0, 0, .55);
  background: linear-gradient(180deg, rgba(255, 210, 190, .07), rgba(0, 0, 0, 0) 14%, rgba(0, 0, 0, .5)),
    repeating-linear-gradient(90deg, #2a120b 0 3px, #22100a 3px 7px, #2e150d 7px 12px, #1b0b07 12px 13px, #26110a 13px 21px, #1d0c07 21px 22px), #24100a; }
.eqs-counter::after { content: ""; position: absolute; left: 0; right: 0; top: 0; height: 2px; background: rgba(255, 220, 200, .12); }
.eqs-counter .g-shop-top { flex: 1; min-width: 0; display: flex; align-items: center; gap: 14px; margin: 0; }
.eqs-counter .g-shop-top > img { flex: none; width: 64px; height: 64px; border: 2px solid var(--so); border-radius: 0; object-fit: cover; object-position: 50% 8%; background: var(--sb);
  clip-path: polygon(6px 0, 100% 0, calc(100% - 6px) 100%, 0 100%); }
.eqs-counter .g-shop-top > img.eqs-hide { display: none; }
.eqs-clerk { flex: none; align-self: flex-end; height: 122px; width: auto; margin: -44px 0 -10px; object-fit: contain; filter: drop-shadow(0 6px 8px rgba(0, 0, 0, .7)); }
.eqs-who { display: flex; flex-direction: column; align-items: flex-start; gap: 6px; min-width: 0; flex: 1; }
.eqs-tag { padding: 4px 10px 3px; background: var(--so); color: var(--sk); font: italic 900 12px/1 var(--sl); letter-spacing: .16em; text-transform: uppercase; transform: skewX(-12deg) rotate(-2deg); box-shadow: 2px 2px 0 var(--sc); }
.eqs-counter .g-shop-say { flex: 1; margin: 0; color: var(--so); font: 500 15.5px/1.32 var(--sf); font-style: normal; text-shadow: 0 1px 2px #000; }
.eqs-counter .g-shop-say.pop { animation: eqsPop .3s cubic-bezier(.3, 1.9, .45, 1); }
@keyframes eqsPop { from { opacity: .2; transform: translateX(-6px); } }
/* After leaving: the torn receipt and the goodbye, over whatever comes next */
.eqs-tear { position: fixed; z-index: 2400; pointer-events: none; margin: 0; animation: eqsTear 1.3s cubic-bezier(.6, 0, .2, 1) forwards; }
.eqs-tear .eqs-st { animation: eqsStamp .2s .1s cubic-bezier(.3, 1.9, .45, 1) both; }
@keyframes eqsStamp { from { opacity: 0; transform: rotate(-7deg) scale(1.8); } }
@keyframes eqsTear { 0%, 45% { transform: none; opacity: 1; } 55% { transform: rotate(-3deg) translateY(4px); } 100% { transform: translate(50px, 160px) rotate(16deg); opacity: 0; } }
.eqs-bye { position: fixed; z-index: 2400; pointer-events: none; display: flex; flex-direction: column; align-items: flex-start; gap: 6px; padding: 10px 16px; max-width: min(520px, calc(100vw - 32px));
  background: rgba(10, 3, 4, .92); border-left: 4px solid #8f0b1f; color: #f6efe9; font: 500 15px/1.3 "Avenir Next", "Barlow Semi Condensed", "Helvetica Neue", sans-serif; animation: eqsBye 1.9s ease forwards; }
.eqs-bye .eqs-tag { --so: #f6efe9; --sk: #0a0304; --sc: #8f0b1f; --sl: "Avenir Next Condensed", "Barlow Condensed", "Arial Narrow", sans-serif; }
@keyframes eqsBye { 0% { opacity: 0; transform: translateY(6px); } 12%, 75% { opacity: 1; transform: none; } 100% { opacity: 0; } }
:root.eqx-still .eqs-rcpt, :root.eqx-still .eqs .g-shop-list .g-act { transition: none; }
:root.eqx-still :is(.eqs-ln.new, .eqs-wal.hit b, .eqs-counter .g-shop-say.pop, .eqs-tear .eqs-st) { animation: none; }
:root.eqx-still .eqs-tear { animation: eqsGone .5s .5s forwards; }
:root.eqx-still .eqs-bye { animation: eqsGone .4s 1.4s forwards; }
@keyframes eqsGone { to { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .eqs-rcpt, .eqs .g-shop-list .g-act { transition: none; }
  .eqs-ln.new, .eqs-wal.hit b, .eqs-counter .g-shop-say.pop, .eqs-tear .eqs-st { animation: none; }
  .eqs-tear { animation: eqsGone .5s .5s forwards; } .eqs-bye { animation: eqsGone .4s 1.4s forwards; }
}
@media (max-width: 640px) {
  .g-overlay.g-shop-ov.eqs { padding: 8px; }
  .g-shop-ov.eqs .g-panel { width: 100%; height: calc(100dvh - 16px); }
  .eqs .g-shop { grid-template-columns: minmax(0, 1fr); grid-template-rows: auto auto auto auto minmax(0, 1fr) auto; padding: 14px 14px 0; }
  .eqs .g-st-head h2 { font-size: 27px; }
  .eqs-side { grid-column: 1; grid-row: 2; flex-direction: row; align-items: flex-start; gap: 10px; margin-bottom: 8px; }
  .eqs .g-shop > .g-note { grid-row: 3; } .eqs .g-shop-tabs { grid-row: 4; } .eqs .g-shop-list { grid-row: 5; padding-right: 6px; } .eqs-counter { grid-row: 6; }
  .eqs-till { flex: 1; min-width: 0; display: flex; flex-direction: column; }
  .eqs-rw { max-height: 0; margin: -4px 8px 0; padding: 0 4px 6px; }
  .eqs-rw.on { max-height: 132px; }
  .eqs-rcpt { padding: 8px 10px 14px; font-size: 11px; }
  .eqs-rcpt h3 { margin-bottom: 4px; font-size: 11px; }
  .eqs-lns { max-height: 50px; }
  .eqs-wal { padding: 0; font-size: 25px; }
  .eqs-counter { min-height: 72px; margin: 0 -14px; padding: 8px 14px; }
  .eqs-counter .g-shop-say { font-size: 13.5px; }
  .eqs-counter .g-shop-top > img { width: 50px; height: 50px; }
  .eqs-clerk { height: 92px; margin-top: -30px; }
}`;
  document.head.appendChild(css);

  /* Which shop is open: by the panel's title (ui.js openShop writes shopData.name into the h2). */
  function shopId(ov) {
    const h = ov.querySelector('.g-st-head h2'); if (!h) return null;
    const name = [...h.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join('').trim();
    if (name === 'Bookworms') return 'books';
    const g = G(), bs = (g && g.D && g.D.battle && g.D.battle.shops) || {};
    for (const k in bs) if (bs[k] && bs[k].name === name) return k;
    const gs = (W.FEMC_GAME_GIFTS && W.FEMC_GAME_GIFTS.shops) || {};
    for (const k in gs) if (gs[k] && gs[k].name === name) return k;
    return null;
  }
  function clerkPic(id, face) {
    const key = ART[id] || id, set = W.EQX_CLERKS && W.EQX_CLERKS[key];
    const list = Array.isArray(set) ? set : set && Array.isArray(set.faces) ? set.faces : null;
    if (!list || !list.length) return null;
    const f = list.includes(face) ? face : list.includes('neutral') ? 'neutral' : list[0];
    if (set && set.dir) return ((G() && G().base) || '') + `${set.dir}${f}.webp`; // a clerk who already has portraits (Bookworms: Mitsuko)
    return ((G() && G().base) || '') + `assets/femc/equinox/art/clerks/${key}-${f}.webp`;
  }
  const rowName = b => {
    const t = b && b.querySelector('b'); if (!t) return '';
    const own = [...t.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join('').trim();
    return own || t.textContent.trim();
  };

  let cur = null;
  function decorate(ov) {
    if (ov.dataset.eqs) return;
    const shop = ov.querySelector('.g-shop'), top = shop && shop.querySelector('.g-shop-top');
    const say = top && top.querySelector('.g-shop-say'), yenEl = top && top.querySelector('.g-shop-yen');
    if (!say || !yenEl) return;
    ov.dataset.eqs = '1'; ov.classList.add('eqs');
    const id = shopId(ov), L = LINES[id] || null;
    const title = ((ov.querySelector('.g-st-head h2') || {}).childNodes || [])[0];
    const st = { id, L, ov, say, yen: yenNow(), shown: yenNow(), lines: [], pending: [], title: title && title.nodeType === 3 ? title.textContent.trim() : 'Receipt' };
    cur = st;

    // The counter: the engine's top row (portrait, line, yen) moves onto it.
    const counter = document.createElement('div'); counter.className = 'eqs-counter';
    shop.appendChild(counter); counter.appendChild(top);
    const who = document.createElement('div'); who.className = 'eqs-who';
    top.insertBefore(who, say); who.appendChild(say);
    if (L) { const tag = document.createElement('b'); tag.className = 'eqs-tag'; tag.textContent = L.who; who.insertBefore(tag, say); st.saying = true; say.textContent = L.hi; st.saying = false; }
    const pic = clerkPic(id, 'neutral');
    if (pic) {
      const old = top.querySelector(':scope > img'); if (old) old.classList.add('eqs-hide');
      const im = document.createElement('img'); im.className = 'eqs-clerk'; im.alt = ''; im.src = pic;
      im.addEventListener('error', () => im.remove());
      top.insertBefore(im, who); st.face = im;
    }

    // The side: till slot, receipt, wallet.
    const side = document.createElement('div'); side.className = 'eqs-side';
    side.innerHTML = `<div class="eqs-till"><i class="eqs-slot" aria-hidden="true"></i><div class="eqs-rw" aria-hidden="true"><div class="eqs-rcpt"><h3>${esc(st.title)}</h3><div class="eqs-lns"></div><div class="eqs-tot"><span>TOTAL</span><span>¥0</span></div></div></div></div><div class="eqs-wal" aria-hidden="true"><small>Wallet</small><b>${fmt(st.shown)}</b></div>`;
    shop.appendChild(side);
    st.rw = side.querySelector('.eqs-rw'); st.lns = side.querySelector('.eqs-lns'); st.tot = side.querySelector('.eqs-tot span:last-child');
    st.wal = side.querySelector('.eqs-wal'); st.walN = st.wal.querySelector('b');

    // What was clicked (read before ui.js handles it), so the receipt can name it.
    shop.addEventListener('click', e => { const b = e.target.closest && e.target.closest('.g-shop-list [data-i]'); if (b && !b.disabled) { const em = b.querySelector('em'), m = em && em.textContent.replace(/,/g, '').match(/¥(\d+)/); st.pending.push({ name: rowName(b), price: m ? +m[1] : 0 }); } }, true);
    new MutationObserver(() => onYen(st)).observe(yenEl, { childList: true, characterData: true, subtree: true });
    new MutationObserver(() => { if (!st.saying) { say.classList.remove('pop'); void say.offsetWidth; say.classList.add('pop'); } }).observe(say, { childList: true, characterData: true, subtree: true });
    const mo = new MutationObserver(() => { if (ov.classList.contains('out')) { mo.disconnect(); leave(st); } });
    mo.observe(ov, { attributes: true, attributeFilter: ['class'] });
  }

  function setFace(st, face) { if (st.face) { const p = clerkPic(st.id, face); if (p) st.face.src = p; } }
  function onYen(st) {
    const y = yenNow();
    if (y === st.yen) return;
    if (y < st.yen) {
      // One line per click since the last change (two quick clicks can land in one observer call); the yen actually spent is
      // shared out by the rows' prices, so a sale shows.
      const drop = st.yen - y, q = st.pending.length ? st.pending : [{ name: 'Item', price: 0 }], sum = q.reduce((a, p) => a + p.price, 0);
      let left = drop;
      q.forEach((p, i) => { const amt = i === q.length - 1 ? left : sum ? Math.round(drop * p.price / sum) : Math.round(drop / q.length); left -= amt; st.lines.push({ name: p.name || 'Item', amt }); });
      receipt(st);
      if (st.L) { st.saying = true; st.say.textContent = st.L.thanks; st.saying = false; st.say.classList.remove('pop'); void st.say.offsetWidth; st.say.classList.add('pop'); }
      setFace(st, 'thanks');
    } else setFace(st, 'happy');
    st.yen = y; st.pending = [];
    countTo(st, y);
  }
  function receipt(st) {
    const tot = st.lines.reduce((a, l) => a + l.amt, 0);
    st.lns.innerHTML = st.lines.map((l, i) => `<div class="eqs-ln${i === st.lines.length - 1 ? ' new' : ''}"><span>${esc(l.name)}</span><span>${fmt(l.amt)}</span></div>`).join('');
    st.tot.textContent = fmt(tot);
    st.rw.classList.add('on');
  }
  function countTo(st, y) {
    const from = st.shown; st.shown = y;
    st.wal.classList.remove('hit'); void st.wal.offsetWidth; st.wal.classList.add('hit');
    if (still() || from === y) { st.walN.textContent = fmt(y); return; }
    const t0 = performance.now(), dur = 520, tok = (st.tok = (st.tok || 0) + 1);
    const step = t => {
      if (tok !== st.tok || !st.walN.isConnected) return;
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      st.walN.textContent = fmt(from + (y - from) * e);
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    setTimeout(() => { if (tok === st.tok) { st.tok++; st.walN.textContent = fmt(y); } }, dur + 120); // a throttled tab still lands
  }
  function leave(st) {
    if (cur === st) cur = null;
    const counter = st.ov.querySelector('.eqs-counter');
    if (st.lines.length && st.rw.offsetParent) {
      const r = st.rw.querySelector('.eqs-rcpt').getBoundingClientRect();
      if (r.width && r.bottom > 0) {
        const c = st.rw.querySelector('.eqs-rcpt').cloneNode(true);
        c.querySelectorAll('.new').forEach(n => n.classList.remove('new'));
        c.insertAdjacentHTML('beforeend', '<div class="eqs-st">PAID</div>');
        c.classList.add('eqs-tear'); c.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;transform:none`;
        document.body.appendChild(c); setTimeout(() => c.remove(), 1500);
      }
    }
    if (st.L && counter) {
      const r = counter.getBoundingClientRect();
      const b = document.createElement('div'); b.className = 'eqs-bye'; b.setAttribute('aria-hidden', 'true');
      b.innerHTML = `<b class="eqs-tag">${esc(st.L.who)}</b><span>${esc(st.L.bye)}</span>`;
      b.style.left = Math.max(16, r.left + 20) + 'px'; b.style.bottom = Math.max(16, innerHeight - r.bottom + 14) + 'px';
      document.body.appendChild(b); setTimeout(() => b.remove(), 2000);
    }
  }

  const scan = () => document.querySelectorAll('.g-overlay.g-shop-ov:not(.out)').forEach(decorate);
  new MutationObserver(muts => { for (const m of muts) for (const n of m.addedNodes) if (n.nodeType === 1 && n.classList.contains('g-shop-ov')) decorate(n); })
    .observe(document.body, { childList: true });
  scan();
  W.__eqxShop = { lines: LINES, scan, state: () => cur && { id: cur.id, yen: cur.yen, shown: cur.shown, receipt: cur.lines.slice() } };
})();
