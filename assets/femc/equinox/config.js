/* Persona 3: Equinox · the engine's settings for femc-equinox-game.html (EQUINOX-TECH.md "Hooks"). Loads before core.js.
   The Solstice engine (assets/femc/game/core.js, ui.js, menu.js, cosmetics.js) reads window.FEMC_GAME_CONFIG; with it unset
   (femc-game.html) everything is exactly Solstice's.
     key / clearsKey / titleKey   Equinox's own save, clears list and title-colour copy (Solstice's are never written).
     title                        the name on the credits, Extras and the menu screen's ghost word.
     prologueSlot                 the slot the year starts in after the prologue (Solstice: lunch; Equinox's 4/8 starts early).
     yearLabel                    Solar's school year on the exam results board (Solstice: Second-year; Equinox: Third-year).
     titleScreen()                ui.js calls this instead of drawing Solstice's title. The title is its own page
                                  (femc-equinox.html, the Equilux clock), so this:
                                    ?go=new       starts the year from the starting point the title page left in
                                                  'kg-femc-equinox-start' (newGame, FemcEquinoxImport.apply, the eqx-from-*
                                                  flags below), deletes that key and plays the prologue;
                                    ?go=continue  picks the autosave up where it was;
                                    ?go=load&slot=N  loads that slot (the title's Load);
                                    anything else (no save, "Title" from the in-game menu) goes back to femc-equinox.html.
   The eqx-from-* flags (read by the opening's { ifFlag } lines, data/prologue.js): eqx-from-none on a fresh start, or for the
   most recently finished Solstice epilogue in the import: eqx-from-<world> and eqx-from-<world>-<route> (runners: haechan /
   minji / cover; strangers: haechan / jungwon / family; hoax: jungwon / jihoon / council; stay: akihiko / shinjiro / sees;
   true: coda). Most are read in the opening; since Nov 27 2026 (Kat: the imported ending should keep surfacing all year)
   data/import-echoes.js reads them all year (texts and memories), and haechan-presence.js, a few link ranks (aigis, yukari,
   shinjiro, minji, hyein, jungwon, jihoon, parents-strangers) and story-act3 have their own lines. A fresh start reads none. */
window.FEMC_GAME_CONFIG = {
  id: 'equinox',
  key: 'kg-femc-equinox',
  clearsKey: 'kg-femc-equinox-clears',
  titleKey: 'kg-femc-equinox-title-theme',
  title: { name: 'Persona 3: Equinox', tagline: 'Day Equals Night', ghost: 'Equinox' },
  prologueSlot: 'early',
  yearLabel: 'Third-year',
  /* Her other answers (Nov 29 2026; Kat's yes to demo 37, mockups/equinox-ideas/bond-answers.html; EQUINOX-TECH.md "Her other
     answers"). scene.js ask() reads it; Solstice never sets it, so there nothing changes.
       lived()  the places of every world Solar has lived: each finished Solstice epilogue the import recorded
                (state.solstice.epilogues: import.js keeps all of them, not only the last) plus any eqx-from-<world> flag.
                Runners → syracuse, strangers → incheon, HOAX → seoul, the true route → all three (one day each); Stay (this
                dorm) adds no place. A fresh start lives none. A choice option with `lived: '<place>'` shows only while it holds.
       tags     every option with a `why` (or a `lived`) draws its "because…" tag under it, always (Kat, Nov 29); an option
                Solar hasn't earned is hidden, never greyed. */
  answers: {
    tags: true,
    places: { syracuse: 'Syracuse', incheon: 'Incheon', seoul: 'Seoul' },
    lived() {
      const S = (window.FemcGame && window.FemcGame.S) || {}, f = S.flags || {};
      const MAP = { runners: ['syracuse'], strangers: ['incheon'], hoax: ['seoul'], true: ['syracuse', 'incheon', 'seoul'] };
      const worlds = ((S.solstice && S.solstice.epilogues) || []).map(e => e && e.world);
      Object.keys(MAP).forEach(w => { if (f[`eqx-from-${w}`]) worlds.push(w); });
      return [...new Set(worlds.flatMap(w => MAP[w] || []))];
    },
    // New Game+ (Dec 23 2026): an option that records the same answer to an ask as last year (S.eqxPrev.asks) says so, faintly.
    prevMark(o) {
      const S = (window.FemcGame && window.FemcGame.S) || {}, p = S.eqxPrev;
      if (!p || !p.asks || !o || !o.tally || typeof o.tally !== 'object') return '';
      return Object.keys(o.tally).some(k => /^asks\./.test(k) && p.asks[k] != null && p.asks[k] === o.tally[k]) ? 'what you said last year' : '';
    }
  },
  // Velvet Trials (game/trials.js; Dec 23 2026, EQUINOX-NGPLUS-PLAN.md §5 extra 7): New Game+ only. The Well's full moons and
  // guardians and the descent's bosses, in rising rows; Solstice's leftover ops (kept in D.ops for old ids) never count.
  trials: {
    open: S => ((S && S.ngp) || 0) > 0,
    ops: o => /^eqx-/.test(o.id),
    list: [
      { id: 'eqx-hills', no: 'I', name: 'The Knock and the Hills', lvl: 30, rec: 34, kit: { medicine: 4, snuff_soul: 3, revival_bead: 1, bead: 1 }, bosses: ['eqx-knock', 'eqx-first-hill', 'eqx-second-hill', 'eqx-third-hill'] },
      { id: 'eqx-wardens1', no: 'II', name: 'The Shallow Wardens', lvl: 45, rec: 46, kit: { medicine: 4, snuff_soul: 3, revival_bead: 1, bead: 1 }, bosses: ['wg_latch', 'wg_front_row', 'wg_slack_water', 'wg_roll_call'] },
      { id: 'eqx-moons1', no: 'III', name: 'The Autumn Moons', lvl: 55, rec: 56, kit: { bead: 2, chewing_soul: 2, revival_bead: 2, patra_gem: 1 }, bosses: ['eqx-1023', 'eqx-1122', 'eqx-1221'] },
      { id: 'eqx-wardens2', no: 'IV', name: 'The Deep Wardens', lvl: 62, rec: 62, kit: { bead: 2, chewing_soul: 2, revival_bead: 2, patra_gem: 1 }, bosses: ['wg_last_step', 'wg_old_root', 'wg_scarecrow'] },
      { id: 'eqx-moons2', no: 'V', name: 'The Last Moons', lvl: 68, rec: 68, kit: { bead: 2, chewing_soul: 2, revival_bead: 2, patra_gem: 1 }, bosses: ['eqx-0120', 'eqx-0218', 'eqx-0305'] },
      { id: 'eqx-below', no: 'VI', name: 'Below the Well', lvl: 90, rec: 95, kit: { bead: 2, chewing_soul: 2, revival_bead: 2, patra_gem: 1 }, bosses: ['dsc_g_highwater', 'dsc_g_host', 'dsc_g_hour'] },
      { id: 'eqx-bottom', no: 'VII', name: 'The Bottom', lvl: 105, rec: 99, kit: { bead: 2, chewing_soul: 2, revival_bead: 2, patra_gem: 1 }, bosses: ['dsc_super'] }
    ],
    ids: { 'tr-tt-challenger': 'eqx-tr-tt-challenger', 'tr-wp-checker': 'eqx-tr-wp-checker', 'tr-bui-rose': 'eqx-tr-bui-oxblood', 'tr-tt-champion': 'eqx-tr-tt-champion' },
    // Kat's picks from demo 177 (Dec 28 2026): the four rewards redesigned for Equinox. Ids unchanged, so owned copies keep working.
    // eqxtrial = Candle Wax, the one battle theme Equinox's battles wear (`eqx: true`, cosmetics.js battle()).
    pal: { eqxtrial: ['#c2410c', '#f0a050', '#efe4c8', '#140b06'] },
    looks: [
      // Titles: title.js / title.css draw each one's own clock on the Equinox title page; [accent, night depth].
      ['eqx-tr-tt-challenger', 'title', 'The Thirteenth Hour', 'SR', 'A red 13 where the twelve should be, and the hand stopped on it. For a first Velvet Trial cleared.', { title: ['#ff2a3f', '#0a0304'] }],
      // The checker sinking toward a drain in the bottom-right corner; the top and left (where menus write) stay plain black.
      ['eqx-tr-wp-checker', 'wallpaper', 'The Floor Goes Down', 'SR', 'The checker floor sinking toward a drain in the corner, rings closing over it like water. For rank A on three Velvet Trials.',
        { css: 'linear-gradient(118deg, #0a0304 0 34%, rgba(10, 3, 4, .82) 50%, rgba(10, 3, 4, .3) 72%, transparent 88%), radial-gradient(circle at 86% 90%, #0a0304 0 4%, rgba(10, 3, 4, .9) 8%, transparent 30%), repeating-radial-gradient(circle at 86% 90%, transparent 0 22px, rgba(10, 3, 4, .55) 22px 26px), repeating-conic-gradient(from 0deg at 86% 90%, #4a0a12 0 7.5deg, #0a0304 7.5deg 15deg), #0a0304' }],
      ['eqx-tr-bui-oxblood', 'battleui', 'Candle Wax Battle', 'UR', 'Ember orange and tallow cream on soot: every bar lit by a candle burning down. For rank S on a Featured Trial.', { pal: 'eqxtrial', eqx: true }],
      ['eqx-tr-tt-champion', 'title', 'Every Card Face Up', 'UR', 'The clock renumbered with all twenty-two Major Arcana, in gilt and bone. For rank S on every Velvet Trial.', { title: ['#c9a56a', '#0a0304'] }]
    ]
  },
  // Link ids Solstice's shared files name that are one link here (Dec 23 2026; core.js `linkOf`): Solstice's Rio and Saori are
  // Equinox's duo link 'rio-saori', so clubs.js's tennis (ifRank rio) and library (ifRank saori) lines read the duo's rank.
  linkAlias: { rio: 'rio-saori', saori: 'rio-saori' },
  // Everyone who woke on 4/6 already knows Solar: met from the first school day (core.js knownTick), not "???" before rank 1.
  // Later arrivals are met in their own first scenes.
  knownFrom: { akihiko: '4/8', mitsuru: '4/8', yukari: '4/8', junpei: '4/8', aigis: '4/8', 'ken-koromaru': '4/8', shinjiro: '4/8',
    haechan: '4/8', hanni: '4/8', hyein: '4/8', yunjin: '4/8', jungwon: '4/8', jihoon: '4/8', cherry: '4/8', minji: '4/8', jaehyun: '4/8',
    elizabeth: '4/8', mrsoka: '4/10' },
  /* Art batch 1 (Nov 15 2026, Kat's first Equinox pictures; EQUINOX-TECH.md "Art batch 1"):
     faces     speaker → portrait folder: Solar's Equinox look (core.js gameFace; a worn Wardrobe outfit still wins).
     homeFig   the menu screen's figure (menu.js homeFig; a worn outfit's HD pose still wins). [ar, ht, hf, hx] as HOME_FIG.
     linkFig   the Social Link screen's full bodies (menu.js cfgFigure): [file under assets/femc/, width/height, head top,
               head-to-chin, head centre x]; a couple link lists two (both stand, heads the same size; game.css .pair).
     loading   the fight loading still (ui.js openBattle): the Well for a night in the Well and the Well's story fights,
               "in between" for everything else. */
  /* faces (art batch 3, Nov 15): Elizabeth's Equinox look, and the parents. Equinox's parent speaker ids are the couple links'
     member ids (data/links.js; the epilogues' generic dad / mom / appa / eomma would be ambiguous with all three couples here):
     jaesang-runners, solji-runners, taesang-strangers (Taejoon), miyeon-strangers (Miseon), kim-dad, kim-mom. LE SSERAFIM and
     Theodore need no entry: their plain ids (chaewon, sakura, kazuha, eunchae, theodore) are their Equinox folders. */
  /* faces (art batch 4, Nov 16): every S.E.E.S. member and searcher in the Personaverse look (portraits/<id>-equinox). */
  faces: { solar: 'solar-equinox', haechan: 'haechan-equinox', elizabeth: 'elizabeth-equinox',
    aigis: 'aigis-equinox', akihiko: 'akihiko-equinox', fuuka: 'fuuka-equinox', hanni: 'hanni-equinox', hyein: 'hyein-equinox',
    jihoon: 'jihoon-equinox', jungwon: 'jungwon-equinox', junpei: 'junpei-equinox', ken: 'ken-equinox', koromaru: 'koromaru-equinox',
    minji: 'minji-equinox', mitsuru: 'mitsuru-equinox', shinjiro: 'shinjiro-equinox', yukari: 'yukari-equinox', yunjin: 'yunjin-equinox',
    cherry: 'cherry-equinox', jaehyun: 'jaehyun-equinox', mark: 'mark-equinox', chenle: 'chenle-equinox',
    'jaesang-runners': 'jaesang-equinox', 'solji-runners': 'solji-equinox', 'taesang-strangers': 'taejoon-equinox',
    'miyeon-strangers': 'miseon-equinox', 'kim-dad': 'kimdad-equinox', 'kim-mom': 'kimmom-equinox',
    /* Nov 20: Kat's Equinox remakes of four Solstice faces */
    jaemin: 'jaemin-equinox', jaehyuk: 'jaehyuk-equinox', junkyu: 'junkyu-equinox', hyunsuk: 'hyunsuk-equinox', asahi: 'asahi-equinox', danielle: 'danielle-equinox', sunoo: 'sunoo-equinox', rio: 'rio-equinox', saori: 'saori-equinox',
    /* art batch 16 (Nov 23): Jay, Sunghoon and Niki's Equinox faces */
    jay: 'jay-equinox', sunghoon: 'sunghoon-equinox', niki: 'niki-equinox',
    nana: 'nana-equinox', // Dec 29 2026 (Kat): bring nana (his Equinox faces, portraits/nana-equinox; nana-hoax stood in before)
    /* Equinox art 98-99 (Dec 28): side characters Solstice also speaks with get their own folders (the rest use their plain ids),
       and Kat's Equinox remakes of four one-face Solstice people (98M-P) */
    fisherman: 'fisherman-equinox', hayashi: 'hayashi-equinox', nurse: 'nurse-equinox', ishida: 'ishida-equinox',
    hirata: 'hirata-equinox', hana: 'hana-equinox', sakamoto: 'sakamoto-equinox', doi: 'doi-equinox', saeki: 'saeki-equinox', fujii: 'fujii-equinox',
    edogawa: 'edogawa-equinox', mitsuko: 'mitsuko-equinox', bunkichi: 'bunkichi-equinox', tanabe: 'tanabe-equinox' },
  /* art (art batch 3): Equinox's own picture for a Solstice one, keyed by the path under assets/femc/. Read by battle/data.js
     (the Personas' art: the menu's Personas tab and Forms, the battle frame's cards) and scene.js { summon } lines. */
  art: { 'battle/art/personas/haenim.webp': 'equinox/art/personas/haenim.webp?v=1', 'battle/art/personas/dalnim.webp': 'equinox/art/personas/dalnim.webp?v=1',
    'battle/art/personas/haenim-unveiled.webp': 'equinox/art/personas/haenim-equinox.webp?v=1', // art batch 18 (Nov 23): Haenim's Equinox form
    // art batch 238 (Dec 11, EQUINOX-ART-TODO 72H / 72I1): the Equinox versions of six more Personas, used everywhere the old picture was
    'battle/art/personas/theia.webp': 'equinox/art/personas/theia-equinox.webp?v=1',
    'battle/art/personas/hyeonmu.webp': 'equinox/art/personas/hyeonmu-equinox.webp?v=1',
    'battle/art/personas/dokkaebi.webp': 'equinox/art/personas/dokkaebi-equinox.webp?v=1',
    'battle/art/personas/castor.webp': 'equinox/art/personas/castor-equinox.webp?v=1',
    'battle/art/personas/cerberus.webp': 'equinox/art/personas/cerberus-equinox.webp?v=1',
    'battle/art/personas/caesar.webp': 'equinox/art/personas/caesar-equinox.webp?v=1',
    // Act VI (Dec 16 2026, art batch 248): the 3/14 awakenings' { summon } cards (scene.js artPath), the concept pictures.
    // Dec 18 2026 (Act VI art HM31): 'battle/art/personas/dalnim.webp' becomes Dalnim, Umbra once eqx-s6-moon is set (a live
    // getter below this object), for { summon: 'dalnim' } and the battle's Persona art; before that, Dalnim's own picture.
    'battle/art/personas/samseung-halmang.webp': 'equinox/art/personas/samseung-concept.webp?v=1',
    'battle/art/personas/ame-no-uzume.webp': 'equinox/art/personas/uzume-concept.webp?v=1',
    'battle/art/personas/benzaiten.webp': 'equinox/art/personas/benzaiten-concept.webp?v=1',
    'battle/art/personas/gameunjang-agi.webp': 'equinox/art/personas/gameunjang-concept.webp?v=1',
    'battle/art/personas/bari-returned.webp': 'equinox/art/personas/bari-returned.webp?v=1',
    'battle/art/personas/haenim-ascendant.webp': 'equinox/art/personas/haenim-ascendant.webp?v=1',
    // Act VI (Dec 17 2026): the story's one { summon: 'six-strands' } card is the Six Strands team picture (art batch 248). The
    // 'Eclipse' card is { summon: 'haenim-ascendant', name: 'Eclipse' } and shows Haenim, Ascendant until the duo card's art exists.
    'battle/art/personas/six-strands.webp': 'equinox/battle/art/revamp/six/team.webp?v=1',
    // art batch 239 (Dec 11): the four S.E.E.S. evolved Personas (Yukari, Junpei, Mitsuru, Aigis)
    'battle/art/personas/isis.webp': 'equinox/art/personas/isis-equinox.webp?v=1',
    'battle/art/personas/trismegistus.webp': 'equinox/art/personas/trismegistus-equinox.webp?v=1',
    'battle/art/personas/artemisia.webp': 'equinox/art/personas/artemisia-equinox.webp?v=1',
    'battle/art/personas/athena.webp': 'equinox/art/personas/athena-equinox.webp?v=1',
    // Dec 20 2026: the four rank-13 evolved Persona cards in links-act6-c.js use the evolved art already made
    'battle/art/personas/chaewon-evolved.webp': 'equinox/art/personas/samseung-evolved.webp?v=1',
    'battle/art/personas/sakura-evolved.webp': 'equinox/art/personas/uzume-evolved.webp?v=1',
    'battle/art/personas/kazuha-evolved.webp': 'equinox/art/personas/benzaiten-evolved.webp?v=1',
    'battle/art/personas/eunchae-evolved.webp': 'equinox/art/personas/gameunjang-evolved.webp?v=1' },
  // Dec 13 2026 (Kat's answers) (the scene time label is "The Red Hour" everywhere in Equinox. scene.js shows this word for a
  // line's `time`; the data keeps 'The Dark Hour' where the engine's night art / red wash / music / no-weather rules key on it)
  timeWords: { 'The Dark Hour': 'The Red Hour', 'Dark Hour': 'The Red Hour' },
  /* heldLight (Dec 19 2026; Act VI, core.js background()): from 3/7 through 4/9 of the extension, and 4/10 before evening, every
     background shows its day picture in the bone-white 'held' grade (equinox/game.css .held); scenes timed The Moon's Hour keep
     their night art. Only with the extension's flag, so no other save ever sees it. */
  /* timeLabel (Dec 19 2026; Act VI, scene.js timeWord): from 3/20 of the extension a late-night label reads The Moon's Hour. */
  timeLabel: t => {
    const G = window.FemcGame, S = G && G.S; if (!S || !S.flags || !S.flags['eqx-s6-begun'] || !/^(Late Night|Night|Midnight)$/.test(t || '')) return null;
    return S.day >= G.dayOf('3/20/2011') ? 'The Moon’s Hour' : null;
  },
  heldLight: (S, time) => {
    const G = window.FemcGame; if (!G || !S.flags || !S.flags['eqx-s6-begun'] || /Moon/.test(time || '')) return false;
    if (window.FEMC_GAME_CONFIG.timeLabel(time)) return false; // The Moon's Hour keeps its night art
    const d = S.day, a = G.dayOf('3/7/2011'), b = G.dayOf('4/10/2011');
    return d >= a && (d < b || (d === b && !/evening|late/.test(S.slot || '') && !/Evening|Night/.test(time || '')));
  },
  /* tarots (Dec 30 2026; EQUINOX-ART-TODO 129, Kat's Equinox deck): every link its own stained-glass card, 2:3, its numeral
     arch and name band drawn in (core.js tarot() reads it before the shared arcana cards; Solstice never sets it). Cut by
     tools/equinox-tarot.py to assets/femc/equinox/art/tarot/eq-tarot-<link id>.webp. A link not listed keeps its arcana's
     card. The CSS tells these cards apart by their path (/equinox/art/tarot/): 2:3 boxes, no tint (rankup.css, game.css). */
  tarots: { dir: 'assets/femc/equinox/art/tarot/', v: 1, ids: ['haechan', 'aigis', 'akihiko', 'chaewon', 'cherry', 'danielle',
    'elizabeth', 'eunchae', 'fuuka-chenle', 'hanni', 'hateclub', 'hyein', 'jaehyun', 'jaemin-sunoo', 'jihoon', 'jungwon', 'junpei',
    'kazuha', 'ken-koromaru', 'mark', 'minji', 'mitsuru', 'mrsoka', 'parents-hoax', 'parents-runners', 'parents-strangers',
    'rio-saori', 'sakura', 'shinjiro', 'trio', 'unknown', 'yukari', 'yunjin'] },
  /* bgs (art batch 5, Nov 16): Equinox's own picture for a shared background slug (core.js gameBg, read by background()):
     every scene, place rule or { bg } line naming the Solstice slug shows Kat's Equinox one instead. */
  bgs: { 'velvetroom-1': 'eqx-velvetroom', 'darkhour-gekkoukan-gate': 'eqx-darkhour-gekkoukan-gate',
    // Kat's Equinox remakes (Nov 21): Hagakure, Solar's room by day and night
    'hagakure-ramen': 'eqx-hagakure-ramen', 'hagakureramen': 'eqx-hagakure-ramen',
    'solar-dormroom-day': 'eqx-solar-dormroom-day', 'solar-dormroom-night': 'eqx-solar-dormroom-night',
    // art batch 200 (Nov 28, EQUINOX-ART-WIRING 40): Kat's Equinox versions of the borrowed Solstice places (season / weather
    // variants carried over in places-extra.js)
    'bathhouse-night': 'eqx-bathhouse-night', 'chagall-cafe-inside': 'eqx-chagall-cafe-inside', 'clubescapade': 'eqx-clubescapade',
    'gamepanic-inside': 'eqx-gamepanic-inside', 'gekkoukan-student-council': 'eqx-gekkoukan-student-council',
    'gekkoukan-tennis-courts': 'eqx-gekkoukan-tennis-courts', 'iwatodai-station-overpass': 'eqx-iwatodai-station-overpass',
    'iwatodai-station': 'eqx-iwatodai-station', 'iwatodai-strip-night': 'eqx-iwatodai-strip-night',
    'iwatodaidorm-commandroom': 'eqx-iwatodaidorm-commandroom', 'iwatodaidorm-front-night': 'eqx-iwatodaidorm-front-night',
    'iwatodaidorm-hallway': 'eqx-iwatodaidorm-hallway', 'iwatodaidorm-kitchen-night': 'eqx-iwatodaidorm-kitchen-night',
    'iwatodaidorm-laundryroom-night': 'eqx-iwatodaidorm-laundryroom-night',
    'iwatodaidorm-livingroom-night-winter': 'eqx-iwatodaidorm-livingroom-night-winter',
    'iwatodaidorm-livingroom-night': 'eqx-iwatodaidorm-livingroom-night', 'iwatodaidorm-roof-evening': 'eqx-iwatodaidorm-roof-evening',
    'iwatodaidorm-roof-night': 'eqx-iwatodaidorm-roof-night', 'iwatodaidorm-stairs-night': 'eqx-iwatodaidorm-stairs-night',
    'iwotodaidorm-outside': 'eqx-iwotodaidorm-outside', 'kirijo-guesthouse-lobby': 'eqx-kirijo-guesthouse-lobby',
    'kirijo-guesthouse-night': 'eqx-kirijo-guesthouse-night', 'naganaki-shrine-night': 'eqx-naganaki-shrine-night',
    'outside-shrine-day': 'eqx-outside-shrine-day', 'paulownia-karaoke': 'eqx-paulownia-karaoke',
    'paulownia-mall-night': 'eqx-paulownia-mall-night', 'paulownia-mall': 'eqx-paulownia-mall', 'port-island-pier': 'eqx-port-island-pier',
    'port-island-seaside-park': 'eqx-port-island-seaside-park', 'portisland-station-night': 'eqx-portisland-station-night',
    'station-concourse-evening': 'eqx-station-concourse-evening',
    // art batch 234 (Dec 9, EQUINOX-ART-WIRING 40): the last one, 40.120 the konbini at night (Chaewon's link)
    'port-island-konbini-night': 'eqx-port-island-konbini-night',
    // art batch 201 (Nov 28, EQUINOX-ART-WIRING 40): Part 2's first 28 (40.32-40.59); variants in places-extra.js, the bridge
    // in the Dark Hour is painted red already (game.css leaves eqx- art alone)
    'akihiko-bedroom': 'eqx-akihiko-bedroom', 'clothing-store': 'eqx-clothing-store',
    'clubescapade-outside': 'eqx-clubescapade-outside', 'darkhour-moonlight-bridge': 'eqx-darkhour-moonlight-bridge',
    'gekkoukan-archery-range': 'eqx-gekkoukan-archery-range', 'harbor': 'eqx-harbor', 'hospital-room': 'eqx-hospital-room',
    'iwatodai-bathhouse': 'eqx-iwatodai-bathhouse', 'iwatodai-riverside-night': 'eqx-iwatodai-riverside-night',
    'iwatodai-strip-rain': 'eqx-iwatodai-strip-rain', 'iwatodaidorm-diningroom': 'eqx-iwatodaidorm-diningroom',
    'iwatodaidorm-diningroom-night': 'eqx-iwatodaidorm-diningroom-night',
    'iwatodaidorm-front-winter': 'eqx-iwatodaidorm-front-winter', 'iwatodaidorm-kitchen': 'eqx-iwatodaidorm-kitchen',
    'iwatodaidorm-livingroom': 'eqx-iwatodaidorm-livingroom',
    'iwatodaidorm-livingroom-night-autumn': 'eqx-iwatodaidorm-livingroom-night-autumn',
    'iwatodaidorm-livingroom-night-spring': 'eqx-iwatodaidorm-livingroom-night-spring',
    'iwatodaidorm-livingroom-night-summer': 'eqx-iwatodaidorm-livingroom-night-summer',
    'kirijo-guesthouse-day': 'eqx-kirijo-guesthouse-day', 'kirijo-guesthouse-roof-night': 'eqx-kirijo-guesthouse-roof-night',
    'naganaki-shrine-summer': 'eqx-naganaki-shrine-summer', 'naganaki-shrine-winter': 'eqx-naganaki-shrine-winter',
    'outside-night': 'eqx-outside-night', 'paulownia-photo-booth': 'eqx-paulownia-photo-booth',
    'port-island-seaside-park-sunset': 'eqx-port-island-seaside-park-sunset',
    'station-concourse-busy': 'eqx-station-concourse-busy', 'station-platform-night': 'eqx-station-platform-night',
    'wilduckburger': 'eqx-wilduckburger',
    // art batch 202 (Nov 28, EQUINOX-ART-WIRING 40): the rest of Part 2 (40.60-40.71); variants in places-extra.js, the lounge
    // in the Dark Hour is painted red already (game.css leaves eqx- art alone)
    'darkhour-dorm-lounge': 'eqx-darkhour-dorm-lounge', 'hagakure-kitchen': 'eqx-hagakure-kitchen',
    'iwatodaidorm-roof-night-snow': 'eqx-iwatodaidorm-roof-night-snow', 'iwatodaidorm-roof-planters': 'eqx-iwatodaidorm-roof-planters',
    'naganaki-amulet-stall': 'eqx-naganaki-amulet-stall', 'naganaki-shrine-autumn': 'eqx-naganaki-shrine-autumn',
    'outside-daytime-neighborhood': 'eqx-outside-daytime-neighborhood', 'paulownia-atrium-christmas': 'eqx-paulownia-atrium-christmas',
    'paulownia-atrium-evening': 'eqx-paulownia-atrium-evening', 'paulownia-canal': 'eqx-paulownia-canal',
    'port-island-pier-night': 'eqx-port-island-pier-night', 'school-library': 'eqx-school-library',
    // art batch 205 (Nov 29, EQUINOX-ART-WIRING 40): Part 3 (40.72-40.123 but the konbini, 40.120); variants in places-extra.js
    // (OWN205). The street, the station platform and the second bridge in the Dark Hour are painted red already (game.css
    // leaves eqx- art alone); the supermarket is Kat's aisle picture (the one that matches Solstice's view). 'moonlightbridge' is
    // the bridge by day and at dawn (map, links, story), so it takes 41E's bridge at first light; Kat's red second view of the
    // bridge (40.78, eqx-moonlightbridge) is named directly in the red-hour scene that wants it (story-act3.js)
    'aohigepharmacy-outside': 'eqx-aohigepharmacy-outside', 'darkhour-iwatodai-street': 'eqx-darkhour-iwatodai-street',
    'darkhour-station-platform': 'eqx-darkhour-station-platform', 'gekkoukan-classroom-day': 'eqx-gekkoukan-classroom-day',
    'gekkoukan-classroom-evening': 'eqx-gekkoukan-classroom-evening',
    'gekkoukan-culture-festival': 'eqx-gekkoukan-culture-festival', 'gekkoukan-gym': 'eqx-gekkoukan-gym',
    'gekkoukan-nurse-office': 'eqx-gekkoukan-nurse-office', 'gekkoukan-rooftop-night': 'eqx-gekkoukan-rooftop-night',
    'gekkoukanhigh': 'eqx-gekkoukanhigh', 'gekkoukanhigh-autumn': 'eqx-gekkoukanhigh-autumn',
    'gekkoukanhigh-summer': 'eqx-gekkoukanhigh-summer', 'gekkoukanhigh-winter': 'eqx-gekkoukanhigh-winter',
    'green-bedroom': 'eqx-green-bedroom', 'haechan-bedroom': 'eqx-haechan-bedroom',
    'hospital-hallway-day': 'eqx-hospital-hallway-day', 'hospital-outside': 'eqx-hospital-outside',
    'hospital-rooftop': 'eqx-hospital-rooftop', 'hospital-treatment-room': 'eqx-hospital-treatment-room',
    'hospital-ward-night': 'eqx-hospital-ward-night', 'inside-mall': 'eqx-inside-mall',
    'iwatodai-riverside-night-snow': 'eqx-iwatodai-riverside-night-snow', 'iwatodai-supermarket': 'eqx-iwatodai-supermarket',
    'iwatodaidorm-kitchen-night-cake': 'eqx-iwatodaidorm-kitchen-night-cake',
    'iwatodaidorm-laundryroom': 'eqx-iwatodaidorm-laundryroom',
    'iwatodaidorm-livingroom-christmas': 'eqx-iwatodaidorm-livingroom-christmas',
    'iwatodaidorm-livingroom-night-rain': 'eqx-iwatodaidorm-livingroom-night-rain', 'kirijo-flat': 'eqx-kirijo-flat',
    'location-1': 'eqx-location-1', 'moonlightbridge': 'eqx-moonlight-bridge-dawn',
    'moonlightbridge-night': 'eqx-moonlightbridge-night', 'naganaki-shrine-festival': 'eqx-naganaki-shrine-festival',
    'naganaki-shrine-newyear': 'eqx-naganaki-shrine-newyear', 'naganaki-shrine-spring': 'eqx-naganaki-shrine-spring',
    'park': 'eqx-park', 'park-2': 'eqx-park-2', 'paulownia-atrium': 'eqx-paulownia-atrium',
    'paulownia-velvet-door': 'eqx-paulownia-velvet-door', 'portisland-back-streets': 'eqx-portisland-back-streets',
    'portisland-christmas': 'eqx-portisland-christmas', 'rooftop-day-winter': 'eqx-rooftop-day-winter',
    'rooftop-evening': 'eqx-rooftop-evening', 'school-entryhallway': 'eqx-school-entryhallway',
    'school-hallway': 'eqx-school-hallway', 'seaside-park-rink-day': 'eqx-seaside-park-rink-day',
    'seaside-park-rink-night': 'eqx-seaside-park-rink-night', 'shopping-street': 'eqx-shopping-street',
    'station-platform-day': 'eqx-station-platform-day', 'train-car-inside': 'eqx-train-car-inside',
    'velvetroom-elevator': 'eqx-velvetroom-elevator', 'yakushima-ferry': 'eqx-yakushima-ferry' },
  // The evening screen's poses (ui.js homeFig): Kat's Equinox set, cut by tools/femc-hd-poses.py rules (Nov 17). No evoker yet.
  homePoses: { dir: 'assets/femc/equinox/art/solar/', v: 'd1ced3bd', poses: ['thinking', 'wave', 'peace', 'study', 'cheer', 'hair', 'ramen', 'heart',
    'arms-crossed', 'watering', 'tease', 'shy', 'phone', 'jump', 'stretch', 'lookback', 'sewing'] },
  homeFig: { src: 'assets/femc/equinox/art/solar/arms-crossed.webp?v=1', ar: .424, ht: .02, hf: .14, hx: .47 },
  // No Solstice Wardrobe or Boutique in Equinox (Kat, Dec 5 2026). Solstice looks in the save are ignored here (cosmetics.js
  // offHere). Since Dec 22 the Wardrobe tab is back as Equinox's own (equinox/wardrobe.js + looks.js: Solar's Equinox looks
  // and the Wish); menu.js draws that page instead of cosmetics.js's. hideTabs (menu.js) still hides any tab listed here.
  hideTabs: [],
  linkFig: {
    chaewon: ['equinox/art/bodies/chaewon.webp?v=2', .291, .012, .107, .42],
    sakura: ['equinox/art/bodies/sakura.webp?v=2', .275, .013, .125, .437],
    // art batch 16 (Nov 23): Kazuha's and Eunchae's remade bodies and Yunjin's Equinox body, whole 1024 × 1536 canvas (not cropped)
    kazuha: ['equinox/art/bodies/kazuha.webp?v=2', .667, .003, .128, .508],
    eunchae: ['equinox/art/bodies/eunchae.webp?v=2', .667, .008, .145, .454],
    yunjin: ['equinox/art/bodies/yunjin.webp?v=1', .667, .008, .148, .493],
    'parents-runners': [['equinox/art/bodies/jaesang.webp?v=1', .4, .01, .105, .37], ['equinox/art/bodies/solji.webp?v=1', .4, .01, .12, .46]],
    'parents-strangers': [['equinox/art/bodies/taejoon.webp?v=1', .4, .013, .122, .46], ['equinox/art/bodies/miseon.webp?v=1', .4, .013, .122, .46]],
    'parents-hoax': [['equinox/art/bodies/hoax-dad.webp?v=1', .4, .007, .138, .41], ['equinox/art/bodies/hoax-mom.webp?v=1', .4, .003, .132, .42]],
    // Equinox art 100 (Dec 28, the Dec 23 audit): everyone else's Equinox body, whole 1024 x 1536 canvas; head top / head-to-chin /
    // head centre from Vision's face box (Hanne's link is 'unknown': her figure faces away, so hers are by eye)
    akihiko: ['equinox/art/bodies/akihiko.webp?v=1', .667, .006, .151, .464], shinjiro: ['equinox/art/bodies/shinjiro.webp?v=1', .667, .003, .159, .521],
    mitsuru: ['equinox/art/bodies/mitsuru.webp?v=1', .667, .008, .148, .508], yukari: ['equinox/art/bodies/yukari.webp?v=1', .667, .018, .155, .501],
    aigis: ['equinox/art/bodies/aigis.webp?v=1', .667, .01, .164, .501], junpei: ['equinox/art/bodies/junpei.webp?v=1', .667, .006, .133, .506],
    haechan: ['equinox/art/bodies/haechan.webp?v=1', .667, .007, .147, .487], jungwon: ['equinox/art/bodies/jungwon.webp?v=1', .667, .007, .151, .493],
    jihoon: ['equinox/art/bodies/jihoon.webp?v=1', .667, .008, .136, .489], minji: ['equinox/art/bodies/minji.webp?v=1', .667, .014, .151, .488],
    hanni: ['equinox/art/bodies/hanni.webp?v=1', .667, .006, .167, .488], hyein: ['equinox/art/bodies/hyein.webp?v=1', .667, .016, .164, .502],
    jaehyun: ['equinox/art/bodies/jaehyun.webp?v=1', .667, .007, .148, .486], mark: ['equinox/art/bodies/mark.webp?v=1', .667, .007, .137, .52],
    danielle: ['equinox/art/bodies/danielle.webp?v=1', .667, .003, .174, .489], cherry: ['equinox/art/bodies/cherry.webp?v=1', .667, .014, .161, .47],
    elizabeth: ['equinox/art/bodies/elizabeth.webp?v=1', .667, .01, .165, .539], mrsoka: ['equinox/art/bodies/mrsoka.webp?v=1', .667, .023, .173, .537],
    unknown: ['equinox/art/bodies/hanne.webp?v=1', .667, .02, .14, .47],
    // the six group links: their rank-up group picture (art 86), centred, sized by one member's head
    // Dec 29 2026 (Kat): bring nana. From 8/28 (window.EqxNanaHere, links/ken-koromaru.js) the trio's picture with Nana
    get 'ken-koromaru'() { return window.EqxNanaHere && window.EqxNanaHere() ? ['equinox/art/bond/group/eq-group-ken-koromaru-nana.webp?v=1', 1.5, .1, .404, .5] : ['equinox/art/bodies/ken-koromaru.webp?v=1', .667, .012, .165, .368]; }, // Dec 30 2026: Ken & Koromaru's own figure (art 104D) before Nana comes
    'fuuka-chenle': ['equinox/art/bond/group/eq-group-fuuka-chenle.webp?v=1', 1.5, .08, .468, .5],
    'rio-saori': ['equinox/art/bond/group/eq-group-rio-saori.webp?v=1', 1.5, .057, .432, .5], 'jaemin-sunoo': ['equinox/art/bond/group/eq-group-jaemin-sunoo.webp?v=1', 1.5, .015, .502, .5],
    trio: ['equinox/art/bond/group/eq-group-trio.webp?v=1', 1.5, .056, .372, .5], hateclub: ['equinox/art/bond/group/eq-group-hateclub.webp?v=1', 1.5, .107, .338, .5]
  },
  loading(kind, req) {
    const id = (req && (req.script || (req.op && (req.op.id || req.op)))) || '';
    const well = kind === 'tartarus' || /^eqx-(well|first-hill|second-hill|third-hill|1023|1122|1221|0120|0218|0305|s6-0314|s6-0320|s6-0326|s6-0402|s6-0409)/.test(String(id)); // the Well's own fights (the Hills' full moons: 5/28, 6/26, 7/26; Act IV's 10/23, 11/22, 12/21; Act V's 1/20, 2/18, 3/5)
    return `assets/femc/equinox/art/loading-${well ? 'well' : 'between'}.webp?v=1`;
  },
  /* Battle side 1 (Nov 15; EQUINOX-TECH.md "Battle side 1: party and the Well"):
     party / navigators  who can fight, and from when (core.js available / navigator; stats.js's shape). Everyone S.E.E.S. had on
                         4/8 plus the four who came back with Personas; Shinjiro once his { join } line plays (story-act2.js, 5/29).
     dungeon             the Well's words in the life sim (ui.js DG, core.js unlock toast) and its opening: the evening option
                         shows once calendar.js floorCaps opens a floor (core.js dungeonOpen). The battle frame's blocks are
                         assets/femc/equinox/battle/well.js. */
  party: [
    { id: 'solar', name: 'Solar', joins: '4/6', leader: true },
    { id: 'haechan', name: 'Haechan', joins: '4/8', away: { from: '3/7/2011', to: '3/19/2011', unless: 'eqx-s6-moon' } }, // away: Act VI (core.js available)
    { id: 'akihiko', name: 'Akihiko', joins: '4/8' },
    { id: 'mitsuru', name: 'Mitsuru', joins: '4/8' },
    { id: 'yukari', name: 'Yukari', joins: '4/8' },
    { id: 'junpei', name: 'Junpei', joins: '4/8' },
    { id: 'aigis', name: 'Aigis', joins: '4/8' },
    { id: 'ken', name: 'Ken', joins: '4/8' },
    { id: 'koromaru', name: 'Koromaru', joins: '4/8', away: { from: '3/7/2011', to: '3/19/2011' } },
    { id: 'jungwon', name: 'Jungwon', joins: '4/8' },
    { id: 'jihoon', name: 'Jihoon', joins: '4/8' },
    { id: 'minji', name: 'Minji', joins: '4/8' },
    { id: 'shinjiro', name: 'Shinjiro', joins: '5/29', flag: 'joined-shinjiro' },
    // Act IV (data/story-act4.js): each joins on her own night, with her { join } line. The battle side has no fighter data for them yet.
    { id: 'yunjin', name: 'Yunjin', joins: '11/6', flag: 'joined-yunjin' },
    { id: 'hyein', name: 'Hyein', joins: '11/22', flag: 'joined-hyein' },
    { id: 'hanni', name: 'Hanni', joins: '11/22', flag: 'joined-hanni' },
    // Act VI (data/story-act6-a.js, 3/14/2011, the calendar's extension): each joins with her { join } line (battle fighters-act6.js).
    { id: 'chaewon', name: 'Chaewon', joins: '3/14/2011', flag: 'joined-chaewon' },
    { id: 'sakura', name: 'Sakura', joins: '3/14/2011', flag: 'joined-sakura' },
    { id: 'kazuha', name: 'Kazuha', joins: '3/14/2011', flag: 'joined-kazuha' },
    { id: 'eunchae', name: 'Eunchae', joins: '3/14/2011', flag: 'joined-eunchae' }
  ],
  navigators: [{ id: 'fuuka', from: '4/6' }],
  // Act VI (Dec 16 2026): while the calendar's extension is on (core.js extCal) the words climb into the Sky; its floors (internal
  // 233+) read ↑1F… (battle well.js floorLabel). Every other save: the Well's words, unchanged.
  dungeon: { name: 'The Well',
    get from() { return window.FEMC_GAME_CONFIG.skyOn() ? 'the Sky' : 'the Well'; },
    get go() { return window.FEMC_GAME_CONFIG.skyOn() ? 'Go up tonight.' : 'Go down tonight.'; },
    get ask() { return window.FEMC_GAME_CONFIG.skyOn() ? 'Go up tonight?' : 'Go down tonight?'; },
    get enter() { return window.FEMC_GAME_CONFIG.skyOn() ? 'Climb into the Sky' : 'Go down the Well'; },
    get explore() { return window.FEMC_GAME_CONFIG.skyOn() ? 'Climb, fight, find what\'s in the chests, come back down before the hour ends.' : 'Go down, fight, find what\'s in the chests, come back up before the hour ends.'; },
    // New Game+'s descent (Dec 23 2026, battle descent.js): internal 314+ go on down from B233F.
    floor: n => (n ? (n > 313 ? `B${n - 81}F` : n > 232 ? `\u2191${n - 232}F` : `B${n}F`) : 'none yet') },
  skyOn() { try { return !!(window.FemcGame && window.FemcGame.extCal && window.FemcGame.extCal()); } catch (e) { return false; } },
  // Go Out map pins for Equinox's own areas (data/places-extra.js), in % of the map art.
  mapPins: { okahouse: { x: 24, y: 24, l: 1, n: 'Oka House' } }, // n: the map's short label (Nov 27, Kat: the long name ran off the map)
  titlePage: '../p3equinox/femc-equinox.html', // its own site (Nov 17): the page's <base> points at /p3solstice
  startKey: 'kg-femc-equinox-start',
  titleScreen() {
    const C = window.FEMC_GAME_CONFIG, G = window.FemcGame, UI = window.FemcGameUI;
    const go = new URLSearchParams(location.search).get('go');
    const clean = () => history.replaceState(null, '', location.pathname);
    let start = null; try { start = JSON.parse(localStorage.getItem(C.startKey) || 'null'); } catch (e) {}
    if (go === 'new' && start && G && UI) {
      clean();
      C.begin(start);
      try { localStorage.removeItem(C.startKey); } catch (e) {}
      return UI.run();
    }
    if (go === 'continue' && G && UI && G.S.started) {
      clean();
      if (G.S.phase === 'title') G.S.phase = 'play';
      G.save();
      return UI.run();
    }
    // Load on the title page (Dec 31 2026): the picked slot becomes the autosave, as the sign-out book's own load does.
    if (go === 'load' && G && UI && G.loadSlot(+new URLSearchParams(location.search).get('slot'))) {
      clean();
      if (G.S.phase === 'title') { G.S.phase = 'play'; G.save(); }
      return UI.run();
    }
    location.replace(C.titlePage);
  },
  // A new year from the title page's starting point: { fresh: true } or { import: FemcEquinoxImport.read() result }.
  begin(start) {
    const G = window.FemcGame;
    G.newGame();
    const S = G.S, IM = window.FemcEquinoxImport;
    if (start && start.import && IM) IM.apply(S, start.import);
    const eps = (S.solstice && S.solstice.epilogues) || [];
    const last = eps[eps.length - 1]; // read in the order the save recorded them: the last is the most recent
    S.flags = S.flags || {};
    if (last && last.world) {
      S.flags[`eqx-from-${last.world}`] = true;
      if (last.route) S.flags[`eqx-from-${last.world}-${last.route}`] = true;
    } else S.flags['eqx-from-none'] = true;
    G.save();
  },
  // New Game+ (core.js newGamePlus, Dec 23 2026): the new year starts from fresh(), so keep what came over from Solstice (the
  // epilogues it finished, for the opening's lines) and the eqx-from-* flags every import echo reads; otherwise they'd go quiet.
  ngCarry(old, S) {
    if (old.solstice) S.solstice = JSON.parse(JSON.stringify(old.solstice));
    S.flags = S.flags || {};
    Object.keys(old.flags || {}).forEach(k => { if (/^eqx-from-/.test(k) && old.flags[k]) S.flags[k] = true; });
    // New Game+'s deeper descent (Dec 23 2026; EQUINOX-NGPLUS-PLAN.md §9, Kat: "trusts the picks"): last year's record, read by
    // the descent, the life sim's New Game+ moments (data/ngplus-days.js, eqx-prev-* flags) and the sign-out book. The extra act
    // itself starts over like the rest of the year; only that it was cleared is remembered.
    const C = window.FEMC_GAME_CONFIG, prev = C.prevOf(old);
    S.eqxPrev = prev;
    S.flags[`eqx-prev-end-${prev.end}`] = true;
    if (prev.extra) S.flags['eqx-prev-extra'] = true;
    prev.max.forEach(id => { S.flags[`eqx-prev-max-${id}`] = true; });
    prev.romance.forEach(id => { S.flags[`eqx-prev-rom-${id}`] = true; });
    S.eqxDepths = (old.eqxDepths || []).concat(prev.deepest > 0 ? [{ run: old.runId, n: old.ngp || 0, deepest: prev.deepest }] : []);
    if (old.eqxDsc && old.eqxDsc.bottom) S.eqxDscEver = true; else if (old.eqxDscEver) S.eqxDscEver = true;
    // The wardrobe's Velvet Plumes, its wish's Red Thread and pity carry over too (Kat's pick; core.js keeps only the looks).
    if (old.gacha && S.gacha) {
      if (old.gacha.plumes != null) S.gacha.plumes = old.gacha.plumes;
      if (old.gacha.cos && old.gacha.cos.eqxw) { S.gacha.cos = S.gacha.cos || { own: [], on: {}, portraits: true, pOff: [] }; S.gacha.cos.eqxw = JSON.parse(JSON.stringify(old.gacha.cos.eqxw)); }
    }
  },
  // Last year in a few words: the ending's key, maxed links (rank 10+, highest first), romances, the extra act, asks, strands.
  prevOf(old) {
    const f = old.flags || {}, links = old.links || {};
    const end = f['eqx-end-held'] ? 'held' : f['eqx-end-turning'] || f['eqx-s6-begun'] ? 'turning' : f['eqx-end-bad'] ? 'bad' : f['eqx-end-equinox'] ? 'equinox'
      : f['eqx-end-R'] ? 'R' : f['eqx-end-S'] ? 'S' : f['eqx-end-H'] ? 'H' : 'none';
    const ids = Object.keys(links).filter(k => links[k] && !links[k].reversed);
    const max = ids.filter(k => (links[k].rank || 0) >= 10).sort((a, b) => (links[b].rank || 0) - (links[a].rank || 0));
    const romance = ids.filter(k => links[k].route === 'romance');
    const asks = {}; Object.keys((old.route && old.route.choices) || {}).forEach(k => { if (/^asks\./.test(k)) asks[k] = old.route.choices[k]; });
    let ending = null; try { const FL = window.FEMC_GAME_FLAGS; ending = FL && FL.endingName ? FL.endingName(f) : null; } catch (e) {}
    return { run: old.runId || null, n: old.ngp || 0, end, ending, max, romance, extra: !!(f['eqx-end-held'] || f['eqx-end-turning']), asks,
      strands: ids.filter(k => (links[k].rank || 0) >= 7), deepest: +((old.tartarus && old.tartarus.maxFloor) || 0) };
  },
  // core.js recordClear: the clears entry carries the same record (New Game+ and the sign-out book read it).
  clearExtra(S) { const p = window.FEMC_GAME_CONFIG.prevOf(S); return { end: p.end, max: p.max, romance: p.romance, extra: p.extra, deepest: p.deepest }; },
  // core.js yearRequest: New Game+'s descent reads last year's record, this year's romances and the burdens (ngplus.js).
  request(r, kind, req, S) {
    if (!(S.ngp > 0)) return;
    const links = S.links || {}, B = S.eqxBurdens || {};
    r.eqx = { ngp: S.ngp, prev: S.eqxPrev || null, rom: Object.keys(links).filter(k => links[k] && links[k].route === 'romance'), burdens: B.picked ? { items: !!B.items, stalker: !!B.stalker, hour: !!B.hour, hard: !!B.hard } : null };
    if (kind === 'tartarus' && B.items) { r.items = {}; r.kits = null; }
  }
};
// Act VI (Dec 18 2026, art HM31): Dalnim's art follows Haechan's moon look (story flag eqx-s6-moon, set 3/20), read live from the
// life sim (this page's FemcGame, or the battle frame's parent's), so every other save keeps Dalnim's own picture.
(function () {
  const A = window.FEMC_GAME_CONFIG.art, K = 'battle/art/personas/dalnim.webp', OWN = A[K];
  const moon = () => { try { const G = window.FemcGame || (window.parent !== window ? window.parent.FemcGame : null); return !!(G && G.S && G.S.flags && G.S.flags['eqx-s6-moon']); } catch (e) { return false; } };
  try { Object.defineProperty(A, K, { configurable: true, enumerable: true, get: () => (moon() ? 'equinox/art/personas/dalnim-umbra.webp?v=1' : OWN) }); } catch (e) {}
})();
