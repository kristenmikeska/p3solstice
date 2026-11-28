/* Persona 3: Equinox · places that exist only in Equinox, added to the shared town (assets/femc/game/data/places.js, which
   stays Solstice's). Loads right after places.js. Map pins: FEMC_GAME_CONFIG.mapPins (config.js).
   - okahouse: the Oka boarding house by the river. bg / bgEvening: Kat's eqx-oka-gate (8E, late-afternoon light, so it
     serves the evening too); when 8W (garden) exists it could take bgEvening.
   cgFocus: where each Equinox CG is cropped on narrow screens (scene.js reads FEMC_GAME_PLACES.cgFocus; unset = centre). */
(function () {
  const P = window.FEMC_GAME_PLACES; if (!P || !Array.isArray(P.areas)) return;
  const area = { id: 'okahouse', name: 'The Oka Boarding House', bg: 'eqx-oka-gate', bgEvening: 'eqx-oka-gate',
    slots: ['after', 'evening'], blurb: 'Tea, the garden, and always room for one more.',
    about: 'An old wooden house by the river, with a persimmon tree and a capped well in the garden. Mrs. Oka keeps the kettle on.' };
  const at = P.areas.findIndex(a => a.id === 'dorm');
  if (!P.areas.some(a => a.id === area.id)) P.areas.splice(at < 0 ? P.areas.length : at, 0, area);
  /* Equinox's soundtrack (Kat, Nov 18 2026: her `equinox soundtrack` folder, mixed in with Solstice's songs, which Equinox
     still uses). Only the moods listed change; every pool keeps its Solstice tracks. This file loads only on the Equinox page. */
  const M = P.music || (P.music = {});
  const pool = (mood, ...add) => { const cur = M[mood] == null ? [] : [].concat(M[mood]); M[mood] = [...cur, ...add.filter(t => !cur.includes(t))]; };
  pool('tender', 'unbreakable-tie', 'a-corner-of-memories', 'yukino-theme');
  pool('mystery', 'dream-of-butterfly');
  pool('school', 'school-days'); pool('class', 'school-days');
  pool('joy', 'backside-of-the-tv-remix', 'mayas-theme'); pool('city', 'backside-of-the-tv-remix', 'mayas-theme');
  pool('date', 'like-a-dream-come-true-reincarnation', 'signs-of-love-reincarnation', 'your-affection');
  pool('romance', 'signs-of-love-reincarnation', 'mayas-theme-rearrange');
  pool('battle', 'p2-battle', 'ill-face-myself-battle');
  pool('fullmoon', 'p2-boss-battle');
  pool('trip', 'time-to-make-history-special');
  pool('hopeful', 'fate-is-in-our-hands'); pool('awakening', 'fate-is-in-our-hands');
  pool('late', 'snowflakes');
  pool('ending', 'never-more', 'light-in-starless-sky');
  P.cgFocus = Object.assign(P.cgFocus || {}, {
    'eqx-ribbon-glove': '40% 55%', 'eqx-well-waking': '56% 30%', 'eqx-holders-wake': '48% 35%', 'eqx-minji-frame': '45% 50%',
    'eqx-there-you-are': '50% 35%',
    // art batch 13 (Nov 23): only the ones whose people sit off-centre
    'eqx-step-below': '42% 50%', 'eqx-whenever': '68% 50%', 'eqx-old-man-runs': '58% 50%', 'eqx-did-you-see-it': '35% 45%',
    // art batch 14 (Nov 23)
    'eqx-two-seats': '60% 50%', 'eqx-jw-two-names': '35% 45%', 'eqx-jw-third-book': '62% 50%', 'eqx-allowed-both': '62% 45%',
    'eqx-mark-floured-upright': '22% 45%', 'eqx-coming-of-age-piano': '68% 40%', 'eqx-mark-coat-off': '68% 40%',
    'eqx-kagami': '40% 50%', 'eqx-white-gloves': '38% 55%', 'eqx-hollow-fruit': '55% 45%',
    // art batch 15 (Nov 23)
    'eqx-own-hand': '42% 50%', 'eqx-tale-book-solji': '45% 45%', 'eqx-the-plan': '42% 55%', 'eqx-what-you-hold': '38% 50%',
    'eqx-hair-down': '42% 45%',
    // art batch 16 (Nov 23)
    'eqx-handle-first': '32% 45%', 'eqx-seventh-stair-three': '66% 45%',
    // art batch 17 (Nov 23)
    'eqx-from-behind': '56% 50%', 'eqx-whole-song': '42% 45%'
  });
  // Weather on Kat's Nov 21 backgrounds (weather.js placeKind): the cemetery, shrine and station steps are outdoors; Hagakure
  // and the graduation gym have no windows; the Well's floors are another world (no town weather).
  const W = P.weatherFx || (P.weatherFx = {});
  const add = (k, ...v) => { W[k] = [...(W[k] || []), ...v.filter(x => !(W[k] || []).includes(x))]; };
  add('outdoor', 'eqx-temple-cemetery-', 'eqx-shrine-plum', 'eqx-station-steps-night');
  add('sealed', 'eqx-hagakure-ramen', 'eqx-gym-graduation');
  add('none', 'eqx-well-');
  // art batch 13 (Nov 23): the station steps' overhang / winter pictures and the mall roof are outdoors
  add('outdoor', 'eqx-station-steps-', 'eqx-mall-roof-');
  // art batch 14 (Nov 23): the mochi garden is outdoors ('eqx-oka-garden$' is exact)
  add('outdoor', 'eqx-oka-garden-mochi');
  // Nov 22: every older Equinox background sorted by eye (unlisted = indoors with a window, as before).
  add('outdoor', 'eqx-archery-range-', 'eqx-cafe-terrace-', 'eqx-courtyard-well-', 'eqx-dorm-street-night', 'eqx-ema-rack-night',
    'eqx-fishing-pier', 'eqx-guesthouse-roof-', 'eqx-guesthouse-dawn', 'eqx-harbor-', 'eqx-hydrofoil', 'eqx-incheon-empty-lot',
    'eqx-iwatodai-corner-lot', 'eqx-iwatodai-dorm-street-dusk', 'eqx-iwatodai-overpass-east-dusk', 'eqx-iwatodai-konbini-day', 'eqx-kirijo-lot-evening', 'eqx-mall-alley-dusk',
    'eqx-municipal-courts', 'eqx-naganaki-flat-stones', 'eqx-noodle-stall-rain', 'eqx-oka-back-yard', 'eqx-oka-garden-dawn',
    'eqx-oka-garden-rain', 'eqx-oka-garden-shoji', 'eqx-oka-garden$', 'eqx-oka-gate', 'eqx-oka-veranda-', 'eqx-port-island-beach',
    'eqx-port-island-bridge-night', 'eqx-riverside-', 'eqx-seaside-', 'eqx-shrine-offering-shelf', 'eqx-shrine-playground',
    'eqx-shrine-steps-', 'eqx-station-postbox', 'eqx-tennis-courts-rain', 'eqx-tsukimi');
  add('sealed', 'eqx-arcade-closed', 'eqx-haunted-house', 'eqx-laundry-booth', 'eqx-boutique-fitting-room', 'eqx-wilduck-restroom');
  // the Red Hour and the Velvet Room have no town weather
  add('none', 'eqx-oka-dining-room-redhour', 'eqx-oka-hall-redhour', 'eqx-oka-garden-red$', 'eqx-paulownia-atrium-redhour',
    'eqx-port-island-harbor-red-hour', 'eqx-club-red', 'eqx-darkhour-', 'eqx-velvetroom');
  /* Art batch 200 (Nov 28, EQUINOX-ART-WIRING 39 / 40). 39: the gym door under the monorail is outdoors (the harbor by day is
     'eqx-harbor-'; the company car is a room with windows). The third face sits right of centre on narrow screens. */
  add('outdoor', 'eqx-gym-door-night');
  P.cgFocus['eqx-jihoon-third-face'] = '58% 50%';
  /* 40: Equinox's own pictures of Solstice places (config.js bgs). core.js maps the slug before it reads places.js seasons /
     today, so the variants are carried over under the eqx- names here (Solstice's tables untouched), each picture keeps its
     Solstice place's weather (exact names), and where Equinox has its own variant it takes that one. The shrine's plain
     day art never shows in Solstice (every month has a season picture); Equinox's red-maple shrine is its autumn. */
  const OWN40 = ['bathhouse-night', 'chagall-cafe-inside', 'clubescapade', 'gamepanic-inside', 'gekkoukan-student-council',
    'gekkoukan-tennis-courts', 'iwatodai-station-overpass', 'iwatodai-station', 'iwatodai-strip-night', 'iwatodaidorm-commandroom',
    'iwatodaidorm-front-night', 'iwatodaidorm-hallway', 'iwatodaidorm-kitchen-night', 'iwatodaidorm-laundryroom-night',
    'iwatodaidorm-livingroom-night-winter', 'iwatodaidorm-livingroom-night', 'iwatodaidorm-roof-evening', 'iwatodaidorm-roof-night',
    'iwatodaidorm-stairs-night', 'iwotodaidorm-outside', 'kirijo-guesthouse-lobby', 'kirijo-guesthouse-night', 'naganaki-shrine-night',
    'outside-shrine-day', 'paulownia-karaoke', 'paulownia-mall-night', 'paulownia-mall', 'port-island-pier', 'port-island-seaside-park',
    'portisland-station-night', 'station-concourse-evening'];
  const eq40 = img => (OWN40.includes(img) ? 'eqx-' + img : img);
  const SEA = P.seasons || (P.seasons = {}), TOD = P.today || (P.today = {});
  ['outside-shrine-day', 'iwotodaidorm-outside', 'iwatodaidorm-livingroom-night'].forEach(k => {
    if (SEA[k] && !SEA['eqx-' + k]) SEA['eqx-' + k] = SEA[k].map(([m, img]) => [m, eq40(img)]);
  });
  if (SEA['eqx-outside-shrine-day']) SEA['eqx-outside-shrine-day'] = SEA['eqx-outside-shrine-day'].map(([m, img]) => [m, img === 'naganaki-shrine-autumn' ? 'eqx-outside-shrine-day' : img]);
  ['iwatodai-strip-night', 'iwatodaidorm-livingroom-night', 'iwatodaidorm-roof-night', 'port-island-seaside-park'].forEach(k => {
    if (TOD[k] && !TOD['eqx-' + k]) TOD['eqx-' + k] = TOD[k];
  });
  const kindOf = slug => {
    const has = l => (l || []).some(p => (p.endsWith('$') ? slug === p.slice(0, -1) : slug === p || slug.startsWith(p)));
    return has(W.none) ? 'none' : has(W.outdoor) ? 'outdoor' : has(W.sealed) ? 'sealed' : null;
  };
  OWN40.forEach(k => { const w = kindOf(k); if (w && !kindOf('eqx-' + k)) add(w, 'eqx-' + k + '$'); });
})();
