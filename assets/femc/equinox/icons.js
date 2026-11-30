/* Persona 3: Equinox · one icon set, cut paper (Nov 30 2026; Kat's pick A "Cut paper" of demo 114,
   mockups/equinox-ideas/icon-set.html: "It gives Equinox more identity").
   Every icon is drawn here in code on a 24×24 grid (the demo's shapes, plus a few more in the same hand for entries the demo
   didn't draw): bone shapes with an ink rim and a hard ink drop, on a torn red scrap, a little crooked. Glyph parts:
   .s shape (bone fill, ink rim), .l bone line, .k ink cut-out, .r ink shape, .rl ink line. Look: equinox/icons.css.
   Where they go (the engine draws its own icons; this file swaps or adds ours after it paints, MutationObserver on <body>):
   - Menu: the page tabs' sticker <img class="g-tab-ico"> (menu.js tabIco, Kat's Solstice art/icons) become ours, the tabs
     without one get one (Wardrobe, Index, Tips), and the menu screen's list (.g-fmh-it[data-home]) gets one before each word.
   - Phone: the engine's four tabs (ui.js openPhone, [data-tab] msgs / free / jobs / people) get one on a small tile;
     phone.js's Photos / Voicemail / Calls keep Kat's painted tiles, ours only replaces the drawn stand-in under them.
   - Social stats: the Status cards (.g-ss-stat[data-stat] .g-ss-name), the rank-up card (.g-statup .g-su-name) and the
     stat toasts (.g-toast.s-<stat>).
   - Weather: the HUD button (.g-wx), the date card (.g-dc-wx), the Go Out map's badge (.g-city-wx) and the phone's forecast
     (.g-ph-wx li): ui.js ICON's drawing is recognised by its shapes (wxKey) and swapped. The moon phases stay ui.js's.
   - Gifts: the Items page's gift bag and keepsakes, the gift shops' rows and a scene's "Give a gift?" list, by the gift's
     kind (data/gifts.js). Battle items keep Kat's painted stickers (build.js ITEM_ART); nothing there is changed.
   - Places: the Go Out map's pins (.g-pin[data-area], and the shut ones by name) and arrival.js's plate (FemcEqxIcons.area).
   - Arcana chips: icons.css only (the Links list's numeral, notes.js's plate numeral) plus rankup.js's arcana tag.
   Motion: only a small lift and tilt on hover / focus / the selected entry; none under reduced motion or html.eqx-still.
   Nothing is saved; no engine file is touched. Loads on femc-equinox-game.html after game/ui.js (anywhere after config.js
   works); returns at once unless FEMC_GAME_CONFIG.id === 'equinox'. `?noicons=1` turns it off.
   Debug: window.__eqxIcons.sheet() shows every icon in a box (again closes it); .scan() redecorates now. */
(function () {
  'use strict';
  if (window.FemcEqxIcons) return;
  if (/[?&]noicons=1/.test((window.location && window.location.search) || '')) return;
  const CFG = window.FEMC_GAME_CONFIG;
  if (!CFG || CFG.id !== 'equinox') return;
  const W = window;

  /* ── The shapes ── */
  const C = (x, y, r, c) => `<circle class="${c || 's'}" cx="${x}" cy="${y}" r="${r}"/>`;
  const P = (d, c) => `<path class="${c || 's'}" d="${d}"/>`;
  const CLOUD = dy => P(`M7 ${18 - dy}h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.3 1.5A3.3 3.3 0 0 0 7 ${18 - dy}z`);
  const G = {
    // Menu (demo 114)
    party: C(8, 7.5, 3) + C(16, 7.5, 3) + P('M2 20c0-4.5 2.7-7.5 6-7.5s6 3 6 7.5z') + P('M10 20c0-4.5 2.7-7.5 6-7.5s6 3 6 7.5z') + P('M10.5 20l1.5-3 1.5 3', 'rl'),
    personas: P('M3.5 5.5c3.5-2.5 13.5-2.5 17 0 0 8.5-4 14-8.5 14S3.5 14 3.5 5.5z') + P('M7 10l3.5 1-3 1.6z', 'k') + P('M17 10l-3.5 1 3 1.6z', 'k') + P('M12 13v4', 'rl'),
    skills: P('M13.5 2L5 14h6l-2 8 10-13h-6l2-7z') + P('M18 3l2-1M20 6h2', 'rl'),
    equip: P('M19.5 2.5h2v2L10 16l-2-2z') + P('M5.5 13.5l5 5', 'l') + P('M7 17l-4 4', 'rl'),
    items: P('M10 2.5h4v4.2c3 1.2 5 3.8 5 7a7 7 0 0 1-14 0c0-3.2 2-5.8 5-7z') + P('M5.4 14.2h13.2a6.6 6.6 0 0 1-13.2 0z', 'r'),
    wardrobe: P('M12 8a2.3 2.3 0 1 1 2.3-2.3', 'l') + P('M12 8v1.5L2.5 16.5h19L12 9.5', 'l') + P('M7 16.5v4h10v-4', 'rl'),
    links: P('M5 12a5 5 0 0 1 9-3', 'l') + P('M14 9a5 5 0 1 1 0 6', 'rl') + P('M10 15a5 5 0 1 1 0-6', 'l') + P('M19 12a5 5 0 0 1-9 3', 'rl'),
    status: P('M12 2.5l9.5 7-3.6 11H6.1l-3.6-11z') + P('M12 7l5 3.8-1.9 5.8H8.9L7 10.8z', 'r'),
    records: P('M5 3h11l3 3v15H5z') + P('M8 9h8M8 13h8M8 17h5', 'rl'),
    calendar: P('M3.5 5.5h17v15h-17z') + P('M3.5 5.5h17v4h-17z', 'r') + P('M8 3v4M16 3v4', 'l') + P('M14.5 17a3 3 0 1 1 0-5 3.6 3.6 0 0 0 0 5z', 'k'),
    // Menu: the rest of the tabs, drawn in the same hand
    cards: P('M3.5 6l8.6-2.3 3.9 14.6-8.6 2.3z') + P('M10.5 3.5h9.5v16h-9.5z') + P('M15.25 8.5l2.2 3-2.2 3-2.2-3z', 'r'),
    collection: C(12, 12, 8.5) + P('M3.5 12a8.5 8.5 0 0 1 17 0z', 'r') + P('M3.5 12h17', 'rl') + C(12, 12, 2.2) + P('M12 3.5V1.5', 'l'),
    bonds: P('M12 10.5c-2.6-4.8-8.5-4.8-8.5-.3s5.9 5.1 8.5.3z') + P('M12 10.5c2.6-4.8 8.5-4.8 8.5-.3s-5.9 5.1-8.5.3z') + P('M10.8 12l-2.8 9M13.2 12l2.8 9', 'l') + C(12, 10.5, 2.1, 'r'),
    album: P('M4 2.5h16v19H4z') + P('M6.5 5h11v10.5h-11z', 'k') + P('M7.5 15.5l3.4-4.4 2.6 2.8 1.8-1.8 2.2 3.4z') + P('M8 18.8h6', 'rl'),
    theater: P('M2.5 3h19v2.8h-19z') + P('M3.5 5.8c0 6 1.8 10.4 5.2 15H3.5z') + P('M20.5 5.8c0 6-1.8 10.4-5.2 15h5.2z') + P('M10 20.8h4M12 9v6', 'rl'),
    index: C(10.5, 10.5, 6.8) + C(10.5, 10.5, 3.8, 'k') + P('M15.6 15.6l5.4 5.4', 'l') + P('M9 9.2a2 2 0 0 1 2-1.4', 'l'),
    tips: P('M12 2.5a6.5 6.5 0 0 1 4 11.6V17H8v-2.9A6.5 6.5 0 0 1 12 2.5z') + P('M9 19.6h6M10.2 22h3.6', 'l') + P('M12 7.5v5M10 9.5l2 2 2-2', 'rl'),
    compendium: P('M4 3h13.5l2.5 2.5V21H6.5L4 18.5z') + P('M8 8.5c2.2-1.5 5.8-1.5 8 0 0 4.6-1.8 7.2-4 7.2S8 13.1 8 8.5z', 'k') + P('M4 18.5h15', 'rl'),
    // Phone apps (demo 114)
    messages: P('M3 4.5h18v11.5H10l-5 4.5V16H3z') + P('M7 9h10M7 12.5h6', 'rl'),
    free: C(9, 7.5, 3.4) + P('M2.5 20.5c0-5 2.9-8 6.5-8s6.5 3 6.5 8z') + P('M15.5 13l2.5 2.5 4-5', 'rl'),
    jobs: P('M3 8.5h18v12H3z') + P('M9 8.5V5.5h6v3', 'l') + P('M3 13h18', 'rl'),
    contacts: P('M4 3h16v18H4z') + C(12, 9.5, 2.8, 'k') + P('M7.5 17.5c.6-2.8 2.4-4.3 4.5-4.3s3.9 1.5 4.5 4.3z', 'k') + P('M2 7h3M2 12h3M2 17h3', 'rl'),
    photos: P('M4 2.5h16v19H4z') + P('M6.5 5h11v10.5h-11z', 'k') + P('M14 13.5a3.5 3.5 0 1 1 0-7 4.4 4.4 0 0 0 0 7z'),
    voicemail: C(6.8, 12.5, 3.6, 'l') + C(17.2, 12.5, 3.6, 'l') + P('M6.8 16.1h10.4', 'l'),
    calls: P('M6.3 2.8l3.9 1 1 4-2.2 2c1.1 2.2 2.9 4 5.1 5.1l2-2.2 4 1 1 3.9c-1 2.1-3 3.2-5.2 3.2C9 20.8 3.2 15 3.2 8c0-2.2 1.1-4.2 3.1-5.2z') + P('M15 3a6 6 0 0 1 6 6', 'rl'),
    // Social stats (demo 114)
    knowledge: P('M2.5 5.5c3.3-1.2 6.5-1 9.5 1.2 3-2.2 6.2-2.4 9.5-1.2v13.5c-3.3-1.2-6.5-1-9.5 1.2-3-2.2-6.2-2.4-9.5-1.2z') + P('M12 6.7v13.5', 'rl'),
    courage: P('M12 1.8c1.2 4 6.5 6.4 6.5 12.4a6.5 6.5 0 0 1-13 0c0-3 1.6-5.3 3.4-6.6.2 2 1 3.2 2.2 3.6-.4-4 0-6.8.9-9.4z') + P('M12 21a3 3 0 0 1-3-3c0-2 1.5-3.2 3-5 1.5 1.8 3 3 3 5a3 3 0 0 1-3 3z', 'r'),
    proficiency: P('M2.5 4.5h11.5v6H2.5z') + P('M10.5 10.5l9 10', 'l') + P('M14 7.5h4l2-2', 'rl'),
    charm: P('M12 1.5c1 6.3 4.2 9.5 10.5 10.5-6.3 1-9.5 4.2-10.5 10.5C11 16.2 7.8 13 1.5 12 7.8 11 11 7.8 12 1.5z') + C(12, 12, 1.8, 'r'),
    kindness: P('M12 20.5S2.5 14.5 2.5 8.6A4.7 4.7 0 0 1 12 6.4a4.7 4.7 0 0 1 9.5 2.2c0 5.9-9.5 11.9-9.5 11.9z') + P('M7 9.5a2.4 2.4 0 0 1 2.2-1.6', 'rl'),
    // Weather (demo 114; heavy = heavy snow, ui.js's sixth level)
    clear: C(12, 12, 4.6) + P('M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9L7 7M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1', 'rl'),
    cloudy: CLOUD(0) + P('M15 6.5a4 4 0 0 1 6 3.5', 'l'),
    drizzle: CLOUD(4) + P('M9.5 17.5l-.6 2M14.5 17.5l-.6 2', 'rl'),
    rain: CLOUD(4) + P('M8 17l-1.2 3.5M12 17l-1.2 3.5M16 17l-1.2 3.5', 'rl'),
    storm: CLOUD(4) + P('M12.5 13.5l-3 5h3l-1 4.5 4.2-6.5h-3l1-3z', 'r'),
    snow: CLOUD(4) + C(8, 18.5, 1.3, 'r') + C(12, 20.5, 1.3, 'r') + C(16, 18.5, 1.3, 'r'),
    heavy: CLOUD(5) + C(7, 16.5, 1.3, 'r') + C(12, 16.5, 1.3, 'r') + C(17, 16.5, 1.3, 'r') + C(9.5, 20.5, 1.3, 'r') + C(14.5, 20.5, 1.3, 'r') + C(4.8, 20.3, 1, 'r'),
    fog: CLOUD(6) + P('M3.5 15.5h17M5.5 19h13M8 22.2h8', 'rl'),
    darkhour: P('M15 2.5a9.5 9.5 0 1 0 6.5 14A7.5 7.5 0 0 1 15 2.5z') + P('M7 20v2M10.5 21v1.5M4.5 17.5v2', 'l'),
    // Items and gifts (demo 114; music, game, sports added for the gift kinds)
    medicine: P('M4.8 15.2l6.4-6.4a3.8 3.8 0 0 1 5.4 5.4l-6.4 6.4a3.8 3.8 0 0 1-5.4-5.4z') + P('M8 12l3.2-3.2a3.8 3.8 0 0 1 5.4 5.4L13.4 17.4z', 'r'),
    drink: P('M7 4.5h10l-.8 16H7.8z') + P('M7.3 9.5h9.4v5H7.3z', 'r') + P('M10 4.5V2.5h4', 'l'),
    flower: C(12, 6.5, 3.2) + C(17.2, 10.3, 3.2) + C(15.2, 16.3, 3.2) + C(8.8, 16.3, 3.2) + C(6.8, 10.3, 3.2) + C(12, 11.8, 2.4, 'r'),
    plush: C(6.5, 6, 2.6) + C(17.5, 6, 2.6) + C(12, 11, 6.5) + P('M8 18h8v3.5H8z') + C(9.6, 10.2, .9, 'k') + C(14.4, 10.2, .9, 'k') + P('M11 13.2c.6.6 1.4.6 2 0', 'rl'),
    cake: P('M2.5 17.5L20 9.5v9.5H2.5z') + P('M2.5 17.5L20 9.5v3L2.5 20z', 'r') + P('M17 9.5V5.5', 'l') + P('M17 5.5c-1-1 0-2.5 0-3 .6.8 1 2 0 3z', 'r'),
    book: P('M5 2.5h13v19H5z') + P('M13 2.5v7.5l-2-1.8-2 1.8V2.5', 'k') + P('M8 14h7M8 17h5', 'rl'),
    ring: C(12, 14.5, 6.2, 'l') + P('M12 2l3.2 3.8L12 9.2 8.8 5.8z'),
    letter: P('M2.5 5.5h19v13h-19z') + P('M2.5 5.5l9.5 7.5 9.5-7.5', 'rl') + C(12, 13.6, 1.8, 'r'),
    keepsake: P('M7 3h10v18l-5-3.5L7 21z') + P('M12 7.5l1.2 2.4 2.6.4-1.9 1.8.5 2.6-2.4-1.3-2.4 1.3.5-2.6-1.9-1.8 2.6-.4z', 'r'),
    music: C(6.5, 18.5, 2.8) + C(17.5, 16.5, 2.8) + P('M9.3 18.5V5.5L20.3 3v13.5', 'l') + P('M9.3 9l11-2.5', 'rl'),
    game: P('M3.5 7.5h17A2 2 0 0 1 22.5 9.5v5a3.5 3.5 0 0 1-3.5 3.5H5a3.5 3.5 0 0 1-3.5-3.5v-5a2 2 0 0 1 2-2z') + P('M5.5 12.8h4.4M7.7 10.6V15', 'rl') + C(15.8, 11.4, 1.2, 'k') + C(18.2, 13.9, 1.2, 'k'),
    sports: C(12, 12, 8.8) + P('M5.2 6.6c3 2 4.2 6.6 2.4 11.8M18.8 6.6c-3 2-4.2 6.6-2.4 11.8', 'rl'),
    // Places (demo 114; hospital and house added for the map's other pins)
    school: P('M2.5 21V10.5l9.5-6 9.5 6V21z') + C(12, 10.5, 2.2, 'k') + P('M10 21v-5h4v5', 'k') + P('M12 4.5V1.5', 'rl'),
    dorm: P('M3.5 21V11l8.5-6.5L20.5 11v10z') + P('M7 13h3v3H7zM14 13h3v3h-3z', 'k'),
    station: P('M6 2.5h12a2 2 0 0 1 2 2v11a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-11a2 2 0 0 1 2-2z') + P('M6.5 5.5h11v5h-11z', 'k') + C(8, 14.5, 1.1, 'r') + C(16, 14.5, 1.1, 'r') + P('M7 18.5L4.5 22M17 18.5l2.5 3.5', 'l'),
    shrine: P('M1.5 4.5h21l-1 2.5h-19z') + P('M4 9.5h16v2H4z') + P('M6.5 7v14.5M17.5 7v14.5', 'rl'),
    street: P('M2.5 4h19l1 5h-21z') + P('M3.5 9h17v12h-17z') + P('M9.5 21v-7h5v7', 'k') + P('M2.5 9l2.5-5M8 9l1.5-5M14.5 4L16 9M19 4l2.5 5', 'rl'),
    beach: P('M6.5 12.5a5.5 5.5 0 0 1 11 0z') + P('M12 12.5V7', 'rl') + P('M2 15.5c2.5-1.5 4.5 1.5 7 0s4.5 1.5 7 0 4.5 1.5 6 0M2 19.5c2.5-1.5 4.5 1.5 7 0s4.5 1.5 7 0 4.5 1.5 6 0', 'l'),
    arcade: P('M4 15h16v6H4z') + P('M12 15V8.5', 'l') + C(12, 6, 3.2) + C(17, 18, 1, 'k'),
    cafe: P('M3.5 9h12.5v4.5a6.25 6.25 0 0 1-12.5 0z') + P('M16 10.5h1.8a2.6 2.6 0 0 1 0 5.2H16', 'l') + P('M7.5 6c-1-1 1-2 0-3.5M11.5 6c-1-1 1-2 0-3.5', 'l'),
    well: P('M3 11.5v9h18v-9') + '<ellipse class="s" cx="12" cy="11.5" rx="9" ry="3.2"/><ellipse class="r" cx="12" cy="11.5" rx="6.4" ry="1.9"/>' + P('M4 11V3.5h16V11M2.5 3.5h19', 'l'),
    hospital: P('M3.5 21V6.5h17V21z') + P('M10 8.5h4v3h3v4h-3v3h-4v-3H7v-4h3z', 'k') + P('M2 6.5h20', 'rl'),
    house: P('M1.5 10.5L12 4l10.5 6.5-1.5 1H3z') + P('M5 11.5h14V21H5z') + P('M10 21v-5h4v5', 'k') + P('M7 14h2M15 14h2', 'rl')
  };
  const NAMES = Object.keys(G);

  // Where each family's keys come from.
  const TAB = { party: 'party', personas: 'personas', skills: 'skills', equip: 'equip', cards: 'cards', items: 'items', collection: 'collection',
    wardrobe: 'wardrobe', links: 'links', bonds: 'bonds', status: 'status', calendar: 'calendar', journal: 'records', album: 'album',
    theater: 'theater', index: 'index', tips: 'tips', compendium: 'compendium' };
  const PHONE = { msgs: 'messages', free: 'free', jobs: 'jobs', people: 'contacts', photos: 'photos', voice: 'voicemail', calls: 'calls' };
  const AREA = { gekkoukan: 'school', strip: 'street', mall: 'arcade', station: 'station', portisland: 'station', port: 'beach', shrine: 'shrine',
    hospital: 'hospital', dorm: 'dorm', okahouse: 'house' };
  const KIND = { flowers: 'flower', plant: 'flower', plushie: 'plush', figure: 'plush', pet: 'plush', sweets: 'cake', snack: 'cake', bread: 'cake',
    fruit: 'cake', coffee: 'drink', tea: 'drink', drink: 'drink', book: 'book', stationery: 'letter', accessory: 'ring', cosmetics: 'ring',
    skincare: 'ring', bath: 'ring', care: 'ring', music: 'music', record: 'music', game: 'game', sports: 'sports' };
  // ui.js ICON's weather drawings, told apart by a shape only that one has (its fills may have been recoloured).
  const WX = [['M12 14l-3 5', 'storm'], ['r="1"', 'heavy'], ['cy="20" r="1.3"', 'snow'], ['M9.5 17.5', 'drizzle'], ['M8 17l-1 3', 'rain'],
    ['M4 15.5h16', 'fog'], ['M7 18h10', 'cloudy'], ['r="5"', 'clear']];
  const wxKey = svg => { const t = svg.innerHTML; const hit = WX.find(([sig]) => t.indexOf(sig) >= 0); return hit ? hit[1] : null; };

  // A scrap shape and tilt per icon, fixed by its name, so the set looks hand-cut but never changes between screens.
  const variant = k => { let h = 0; for (let i = 0; i < k.length; i++) h = (h * 31 + k.charCodeAt(i)) >>> 0; return h % 3; };
  const html = (k, cls) => (G[k] ? `<i class="eqi v${variant(k)}${cls ? ` ${cls}` : ''}" data-eqi="${k}" aria-hidden="true"><svg class="eqi-g" viewBox="0 0 24 24" focusable="false">${G[k]}</svg></i>` : '');
  const tpl = document.createElement('template');
  const make = (k, cls) => { tpl.innerHTML = html(k, cls); return tpl.content.firstChild; };
  const has = el => !!(el && el.querySelector(':scope > .eqi'));

  /* ── Lookups the engine owns ── */
  const Game = () => W.FemcGame;
  const statByName = name => { try { const st = Game().D.stats.stats; return Object.keys(st).find(k => st[k].name === name) || null; } catch (e) { return null; } };
  const giftKind = id => {
    let kind = '';
    try { kind = ((W.FEMC_GAME_GIFTS || {}).items || {})[id]?.kind || Game().giftItem?.(id)?.kind || ''; } catch (e) {}
    return KIND[String(kind).toLowerCase()] || 'keepsake';
  };
  const areaByName = name => { try { const a = Game().D.places.areas.find(x => x.name === name); return a ? a.id : null; } catch (e) { return null; } };
  const area = id => AREA[id] || null;

  /* ── Decorating ── */
  function scan() {
    const d = document;
    // Menu: the tab strips (Kat's Solstice stickers out, ours in; tabs that had none get one).
    d.querySelectorAll('.g-fm-ov img.g-tab-ico').forEach(img => { const k = TAB[tabKey(img.parentElement)]; if (k) img.replaceWith(make(k, 'g-tab-ico')); });
    d.querySelectorAll('.g-fm-ov .g-tabs > :is([data-tab], [data-xt], a[href*="compendium"])').forEach(b => {
      if (has(b)) return; const k = TAB[tabKey(b)]; if (k && !b.querySelector('img.g-tab-ico')) b.prepend(make(k, 'g-tab-ico'));
    });
    // Menu screen's list
    d.querySelectorAll('.g-fmh-it[data-home]').forEach(b => { if (has(b)) return; const k = TAB[b.dataset.home]; if (k) b.insertBefore(make(k, 'eqi-home'), b.querySelector(':scope > span')); });
    // Phone: the engine's tabs, and the drawn stand-ins under Kat's three tiles
    d.querySelectorAll('.g-ph-tabs > [data-tab]').forEach(b => { if (has(b)) return; const k = PHONE[b.dataset.tab]; if (k) { b.classList.add('eqi-tab'); b.prepend(make(k, 'tile')); } });
    d.querySelectorAll('.g-ph-tabs .eqx-ic > svg').forEach(s => { const k = PHONE[s.closest('[data-eqx-app]')?.dataset.eqxApp]; if (k) s.replaceWith(make(k, 'tile')); });
    // Social stats
    d.querySelectorAll('.g-ss-stat[data-stat] > .g-ss-name').forEach(n => { if (!has(n) && G[n.parentElement.dataset.stat]) n.prepend(make(n.parentElement.dataset.stat, 'eqi-stat')); });
    d.querySelectorAll('.g-statup .g-su-name').forEach(n => { if (has(n)) return; const k = statByName(n.textContent.trim()); if (k && G[k]) n.prepend(make(k, 'eqi-stat')); });
    d.querySelectorAll('.g-toasts > .g-toast[class*=" s-"]').forEach(t => { if (has(t)) return; const m = /\bs-([a-z]+)/.exec(t.className); if (m && G[m[1]]) t.prepend(make(m[1], 'eqi-toast')); });
    // Weather
    d.querySelectorAll(':is(.g-wx, .g-dc-wx, .g-city-wx, .g-ph-wx li) > svg').forEach(s => { const k = wxKey(s); if (k) s.replaceWith(make(k, 'eqi-wx')); });
    // Gifts and keepsakes
    d.querySelectorAll('.g-gf-bag > li[data-gift]').forEach(li => { if (!has(li)) li.prepend(make(giftKind(li.dataset.gift), 'g-li-ico')); });
    d.querySelectorAll('.g-gf-keeps > li').forEach(li => { if (!has(li)) li.prepend(make('keepsake', 'g-li-ico')); });
    d.querySelectorAll('.g-gf-row[data-gift] > span > b').forEach(b => { if (!has(b)) b.prepend(make(giftKind(b.closest('[data-gift]').dataset.gift), 'eqi-gift')); });
    d.querySelectorAll('.gs-gift[data-gift]').forEach(b => { if (!has(b)) b.insertBefore(make(giftKind(b.dataset.gift), 'eqi-gift'), b.querySelector(':scope > span')); });
    // Places on the Go Out map
    d.querySelectorAll('.g-pin[data-area] > .g-pin-lb > b').forEach(b => { if (!has(b)) { const k = area(b.closest('[data-area]').dataset.area); if (k) b.prepend(make(k, 'eqi-pin')); } });
    d.querySelectorAll('.g-pin-off[title] > .g-pin-lb > b').forEach(b => { if (!has(b)) { const k = area(areaByName(b.closest('[title]').title.split(' · ')[0])); if (k) b.prepend(make(k, 'eqi-pin')); } });
  }
  function tabKey(el) {
    if (!el) return null;
    if (el.dataset.tab) return el.dataset.tab;
    if (el.dataset.xt) return el.dataset.xt;
    return /compendium/.test(el.getAttribute('href') || '') ? 'compendium' : null;
  }

  // Run on anything new (elements only: a scene typing its text adds text nodes, which can't hold an icon).
  let busy = false;
  const mo = new MutationObserver(list => {
    if (busy) return;
    if (!list.some(m => [...m.addedNodes].some(n => n.nodeType === 1))) return;
    busy = true;
    try { scan(); } catch (e) {}
    mo.takeRecords(); busy = false;
  });
  function start() { scan(); mo.observe(document.body, { childList: true, subtree: true }); }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);

  /* ── The sheet (debug): every icon, named ── */
  function sheet() {
    const old = document.getElementById('eqi-sheet');
    if (old) { old.remove(); return; }
    const box = document.createElement('div');
    box.id = 'eqi-sheet';
    box.innerHTML = NAMES.map(k => `<span>${html(k)}<small>${k}</small></span>`).join('') + `<span>${html('photos', 'tile')}<small>tile</small></span>`;
    box.addEventListener('click', () => box.remove());
    document.body.appendChild(box);
  }

  W.FemcEqxIcons = { html, names: NAMES, area: id => (area(id) ? html(area(id), 'eqi-place') : ''), gift: id => html(giftKind(id)), scan };
  W.__eqxIcons = { sheet, scan, names: NAMES };
})();
