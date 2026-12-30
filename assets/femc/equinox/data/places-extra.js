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
  // // Dec 13 2026 (Kat's answers) (after 12/21 the house stands empty: the map's blurb and about change once the 12/21 event is in the save. Getters on
  // this Equinox-only area, read when the map draws; no engine change)
  const emptied = () => { const G = window.FemcGame; return !!(G && G.S && (G.S.events || []).includes('eqx-1221')); };
  const BLURB = area.blurb, ABOUT = area.about;
  Object.defineProperty(area, 'blurb', { enumerable: true, configurable: true, get: () => emptied() ? 'The gate is latched. Nobody answers.' : BLURB });
  Object.defineProperty(area, 'about', { enumerable: true, configurable: true, get: () => emptied() ? 'An old wooden house by the river, with a persimmon tree and a capped well in the garden. The windows are dark, and nobody keeps the kettle on now.' : ABOUT });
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
  M['sky-fall'] = 'eqx-sky-fall'; // Act VI's final-fight song (Dec 18, "MAKE THE SKY FALL"); battles: well.js 'eqx-sky' (the 4/9 op only)
  M['core'] = 'eqx-core'; // Act VI's everyday battle theme (Dec 18, "core to myself"), first heard in story-act6-a's 3/14 scene; battles: well.js 'eqx-core'
  // Kat's Dec 18 songs in cutscenes (Claude's placement): they take turns with the tracks already in these moods.
  pool('mystery', 'eqx-echo-interim'); pool('badfeeling', 'eqx-rooftop-dash'); pool('tension', 'eqx-rival');
  M['rival'] = 'eqx-rival'; // RIVAL on its own, for a scene that wants it every time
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
  /* Art batch 201 (Nov 28, 40.32-40.59): 28 more, the same way. Many are themselves season / weather variants (the shrine in
     summer and snow, the lounge's spring / summer / autumn nights, the dorm front in winter, the Strip in the rain), so every
     variant picture in Equinox's season / today tables now goes through config.js bgs (this page only; any later eqx- picture
     of a variant is picked up the same way). The lounge's autumn: Solstice shows the plain night picture in Oct-Nov (its
     autumn file was a mix-up); Equinox has a real autumn lounge, so it takes that. The bridge in the Dark Hour is 'eqx-darkhour-'
     (no weather) and painted red. */
  const OWN201 = ['akihiko-bedroom', 'clothing-store', 'clubescapade-outside', 'darkhour-moonlight-bridge', 'gekkoukan-archery-range',
    'harbor', 'hospital-room', 'iwatodai-bathhouse', 'iwatodai-riverside-night', 'iwatodai-strip-rain', 'iwatodaidorm-diningroom',
    'iwatodaidorm-diningroom-night', 'iwatodaidorm-front-winter', 'iwatodaidorm-kitchen', 'iwatodaidorm-livingroom',
    'iwatodaidorm-livingroom-night-autumn', 'iwatodaidorm-livingroom-night-spring', 'iwatodaidorm-livingroom-night-summer',
    'kirijo-guesthouse-day', 'kirijo-guesthouse-roof-night', 'naganaki-shrine-summer', 'naganaki-shrine-winter', 'outside-night',
    'paulownia-photo-booth', 'port-island-seaside-park-sunset', 'station-concourse-busy', 'station-platform-night', 'wilduckburger'];
  OWN201.forEach(k => {
    if (SEA[k] && !SEA['eqx-' + k]) SEA['eqx-' + k] = SEA[k].slice();
    if (TOD[k] && !TOD['eqx-' + k]) TOD['eqx-' + k] = TOD[k].slice();
  });
  /* Art batch 202 (Nov 28, 40.60-40.71): the rest of Part 2, the same way (copied before the mapping below, so the mall
     atrium's December tree at evening is Equinox's eqx-paulownia-atrium-christmas, and the roof's snow nights are
     eqx-iwatodaidorm-roof-night-snow). The shrine's season table keeps batch 200's red-maple autumn; the shrine-in-autumn
     scenes that name naganaki-shrine-autumn show Equinox's own picture through config.js bgs. The lounge in the Dark Hour is
     'eqx-darkhour-' (no weather) and painted red. */
  const OWN202 = ['darkhour-dorm-lounge', 'hagakure-kitchen', 'iwatodaidorm-roof-night-snow', 'iwatodaidorm-roof-planters',
    'naganaki-amulet-stall', 'naganaki-shrine-autumn', 'outside-daytime-neighborhood', 'paulownia-atrium-christmas',
    'paulownia-atrium-evening', 'paulownia-canal', 'port-island-pier-night', 'school-library'];
  OWN202.forEach(k => {
    if (SEA[k] && !SEA['eqx-' + k]) SEA['eqx-' + k] = SEA[k].slice();
    if (TOD[k] && !TOD['eqx-' + k]) TOD['eqx-' + k] = TOD[k].slice();
  });
  /* Art batch 205 (Nov 29, 40.72-40.123 but 40.120): Part 3, the same way. The front gate takes its whole year (spring,
     summer, autumn and snow are all Equinox's now), the shrine its spring, the hallway its festival days, the lounge its rainy
     nights and Christmas week, the riverside its snow, the rooftop its winter; the park path keeps Solstice's autumn / winter
     pictures until Equinox has its own. The street, the station platform and the second bridge in the Dark Hour are painted
     red ('eqx-darkhour-' has no weather; so has the red bridge, below). */
  const OWN205 = ['aohigepharmacy-outside', 'darkhour-iwatodai-street', 'darkhour-station-platform', 'gekkoukan-classroom-day',
    'gekkoukan-classroom-evening', 'gekkoukan-culture-festival', 'gekkoukan-gym', 'gekkoukan-nurse-office',
    'gekkoukan-rooftop-night', 'gekkoukanhigh', 'gekkoukanhigh-autumn', 'gekkoukanhigh-summer', 'gekkoukanhigh-winter',
    'green-bedroom', 'haechan-bedroom', 'hospital-hallway-day', 'hospital-outside', 'hospital-rooftop',
    'hospital-treatment-room', 'hospital-ward-night', 'inside-mall', 'iwatodai-riverside-night-snow', 'iwatodai-supermarket',
    'iwatodaidorm-kitchen-night-cake', 'iwatodaidorm-laundryroom', 'iwatodaidorm-livingroom-christmas',
    'iwatodaidorm-livingroom-night-rain', 'kirijo-flat', 'location-1', 'moonlightbridge', 'moonlightbridge-night',
    'naganaki-shrine-festival', 'naganaki-shrine-newyear', 'naganaki-shrine-spring', 'park', 'park-2', 'paulownia-atrium',
    'paulownia-velvet-door', 'portisland-back-streets', 'portisland-christmas', 'rooftop-day-winter', 'rooftop-evening',
    'school-entryhallway', 'school-hallway', 'seaside-park-rink-day', 'seaside-park-rink-night', 'shopping-street',
    'station-platform-day', 'train-car-inside', 'velvetroom-elevator', 'yakushima-ferry', 'port-island-konbini-night'];  // + konbini, art batch 234
  OWN205.forEach(k => {
    if (SEA[k] && !SEA['eqx-' + k]) SEA['eqx-' + k] = SEA[k].slice();
    if (TOD[k] && !TOD['eqx-' + k]) TOD['eqx-' + k] = TOD[k].slice();
  });
  const BGS = (window.FEMC_GAME_CONFIG || {}).bgs || {};
  const own = img => BGS[img] || img;
  Object.keys(SEA).forEach(k => { SEA[k] = SEA[k].map(([m, img]) => [m, own(img)]); });
  Object.keys(TOD).forEach(k => { TOD[k] = TOD[k].map(e => (BGS[e.img] ? Object.assign({}, e, { img: BGS[e.img] }) : e)); });
  const LNG = SEA['eqx-iwatodaidorm-livingroom-night'];
  if (LNG) SEA['eqx-iwatodaidorm-livingroom-night'] = LNG.map(([m, img]) => [m, m === 10 && img === 'eqx-iwatodaidorm-livingroom-night' ? 'eqx-iwatodaidorm-livingroom-night-autumn' : img]);
  OWN201.forEach(k => { const w = kindOf(k); if (w && !kindOf('eqx-' + k)) add(w, 'eqx-' + k + '$'); });
  OWN202.forEach(k => { const w = kindOf(k); if (w && !kindOf('eqx-' + k)) add(w, 'eqx-' + k + '$'); });
  OWN205.forEach(k => { const w = kindOf(k); if (w && !kindOf('eqx-' + k)) add(w, 'eqx-' + k + '$'); });
  // section 42 (Solar's birthday, birthday.js): the back step in the rain is outdoors; the dressed lounge is a room with windows
  add('outdoor', 'eqx-dorm-back-step-rain');
  /* Art batch 203 (Nov 28, EQUINOX-ART-WIRING 42-44): the school gate, the fire stairs and the small house's step are outdoors
     (the bathroom, the empty classroom and the lounge at dawn are rooms with windows); the dorm kitchen in the Red Hour has no
     town weather. The new school / lounge / house backgrounds are everyday light without an eqx- name, so game.css's Dark Hour
     drain already reads them red; eqx-dorm-kitchen-redhour is painted red. The CGs that sit off-centre on narrow screens: */
  add('outdoor', 'gekkoukan-front-gate-morning', 'gekkoukan-fire-stairs', 'arai-house-step');  // fire-stairs also matches -winter (46F)
  add('none', 'eqx-dorm-kitchen-redhour');
  Object.assign(P.cgFocus, { 'eqx-bday-oka-box': '38% 50%', 'eqx-bday-surprise': '58% 45%', 'eqx-bday-jungwon': '45% 45%',
    'eqx-hs-blazer': '32% 45%', 'eqx-hs-one-umbrella': '72% 50%', 'eqx-aki-envelope': '40% 45%' });
  /* Art batch 205 (Nov 29, section 41): the scenes between the beats. The station on the local line, the bridge at dawn, the
     river steps and the roof with the coats are outdoors (the station steps in the rain already are: 'eqx-station-steps-');
     the boarded-up front hall has no window left to see weather through; the chapel, the two kitchens, the study room, the
     occult room and the long table are rooms with windows (default). The CGs that sit off-centre on narrow screens: */
  add('outdoor', 'eqx-shiohama-station', 'eqx-moonlight-bridge-dawn', 'eqx-oka-river-steps-night', 'eqx-dorm-roof-coats');
  add('sealed', 'eqx-oka-front-hall-boarded');
  // Kat's red second view of the bridge (40.78) is the Dark Hour: no town weather
  add('none', 'eqx-moonlightbridge$');
  Object.assign(P.cgFocus, { 'eqx-two-on-the-step': '66% 55%', 'eqx-room-seven': '58% 45%', 'eqx-plumb-frost': '42% 45%',
    'eqx-one-more-lamp': '40% 45%', 'eqx-one-for-the-room': '45% 45%' });
  /* Art batch 206 (Nov 29, section 44): the river street and the drained school pool are outdoors; the arcade on its
     tournament night is as windowless as on any other ('clubescapade' already covers the cloakroom); the guesthouse kitchen,
     the station concourse, the lounge with the kotatsu and the inside of the pharmacy are rooms with windows (default); the
     three rooms inside the Well are already 'eqx-well-' (none). The CGs that sit off-centre on narrow screens: */
  add('outdoor', 'eqx-river-street-dusk', 'gekkoukan-pool-drained');
  add('sealed', 'gamepanic-tournament');
  Object.assign(P.cgFocus, { 'eqx-footsteps': '45% 45%', 'eqx-one-over': '38% 40%', 'eqx-kimjang': '45% 50%',
    'eqx-not-on-the-record': '35% 45%', 'eqx-the-corner': '66% 45%', 'eqx-the-long-pin': '60% 45%', 'eqx-red-beans': '62% 45%',
    'eqx-danielle-best-seat': '38% 55%', 'eqx-hs-scarf': '62% 40%', 'eqx-custom-bell': '30% 45%', 'eqx-hc-rows': '42% 40%' });
  /* Art batch 213 (Nov 30, sections 44 and 48): the CGs that sit off-centre on narrow screens (the karaoke booth is centred).
     The seen.js run-ins hold on the one walking in. */
  Object.assign(P.cgFocus, { 'eqx-hc-palm': '45% 45%', 'eqx-hs-last-corner': '62% 50%',
    'eqx-seen-caught-haechan': '30% 40%', 'eqx-seen-caught-akihiko': '52% 40%', 'eqx-seen-caught-shinjiro': '72% 45%',
    'eqx-seen-caught-jungwon': '44% 45%', 'eqx-seen-caught-jihoon': '50% 40%', 'eqx-seen-caught-minji': '70% 45%' });
  /* Art batch 214 (Nov 30, section 55): Bookworms' back room (jobs-eerie-a.js jb-bw-2, and its red twin in jb-bw-4) has no
     window: no weather in it. */
  add('sealed', 'eqx-bookworms-backroom');
  /* Art batch 224 (Dec 4): Minji's darkroom (minji.js rank 13) has its one window taped over with bin bags: no weather in it.
     Ken's room in the red hour (story-between-4.js eqx-bt4-window) is the Dark Hour, painted red: no town weather. The CGs
     that sit off-centre on narrow screens: */
  add('sealed', 'eqx-guesthouse-darkroom');
  add('none', 'eqx-dorm-ken-room-redhour');
  Object.assign(P.cgFocus, { 'eqx-hand-on-seam': '70% 45%', 'eqx-in-between': '68% 45%', 'eqx-bday-jihoon': '40% 45%',
    'eqx-three-mirrors': '42% 45%' });
  // Dec 13 2026: gore CGs (art section 75); the stand, the chair and the coat sit left of centre.
  Object.assign(P.cgFocus, { 'eqx-gore-concourse': '35% 50%', 'eqx-gore-bowls': '38% 50%', 'eqx-gore-rows': '35% 55%' });
  // Dec 13 2026: Haechan heat CGs (art section 74); the pair sits off centre in three of them.
  Object.assign(P.cgFocus, { 'eqx-hc-heat-lock': '70% 45%', 'eqx-hc-heat-dark': '42% 45%', 'eqx-hc-heat-hoodie': '35% 40%', 'eqx-hc-heat-door': '62% 45%' });
  // Dec 18 (84A-D): the 7/27 horror CGs
  Object.assign(P.cgFocus, { 'eqx-last-grain-plate': '50% 50%', 'eqx-last-grain-tea': '50% 45%', 'eqx-hunted-v2': '50% 55%', 'eqx-hunted-red': '55% 50%' });
  // Dec 13 2026 (wiring): art batch 247, the jobs after dark (section 55C-F): the shrine's torii at dawn (jobs-eerie-b.js jb-am-4)
  // and Pier Zero by night and at first light (jb-fm-1, jb-fm-4) are outdoors; the receipt CG (jobs-eerie-a.js jb-ch-5) sits
  // just left of centre.
  add('outdoor', 'eqx-shrine-torii-dawn', 'eqx-pier-zero-');
  P.cgFocus['eqx-chagall-receipt'] = '46% 55%';
  // Dec 18 2026 (wiring): Act VI art (S6A, S6B): the courtyard (rope, stage) and the gym door by day are outdoors; the Sky's own
  // places and the three held rooms take no weather (eqx-station-steps-day and eqx-temple-cemetery-spring already match above).
  add('outdoor', 'eqx-s6-courtyard-', 'eqx-gym-door-day');
  add('none', 'eqx-sky-', 'eqx-s6-stage', 'eqx-s6-still-water', 'eqx-s6-garden-bed', 'eqx-s6-hall-court', 'eqx-s6-summit', 'eqx-s6-held-', 'eqx-s6-rows-spring');
  // Dec 29 2026 (wiring): bring nana. The door (story-between-5.js eqx-nana-door) and the two Ken & Koromaru CGs
  // (links/ken-koromaru.js): both dogs held in frame; the frost one keeps Nana (left) and the bench (right).
  Object.assign(P.cgFocus, { 'eqx-nana-door': '50% 60%', 'eqx-two-leads': '48% 55%', 'eqx-trio-frost': '50% 55%' });
})();
