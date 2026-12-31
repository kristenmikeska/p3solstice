/* Persona 3: Equinox · the in-game year (femc-equinox.html): 4/6/2010 to the first week of March 2011.
   The same shape as Solstice's assets/femc/game/data/calendar.js (core.js reads it the same way; see EQUINOX-TECH.md).
   Dates are 'M/D' (April to December are 2010; January to March are 2011). Calendar only: no story events; operations as the story
   batches write them (`ops`); no trips; the Well's floor caps since battle side 1.
   - The year mirrors Solstice's: day 0 is 4/6 (a Tuesday in 2010), the opening ceremony on 4/8, school Monday to Saturday,
     Sundays, `holidays` and `breaks` off, four exam weeks on the same weeks of the term, summer break 7/21-8/31, winter
     break 12/24-1/7, graduation in the first days of March.
   - `holidays`: Japan's national holidays as they fell in 2010-11 (Happy Monday dates included: Marine Day 7/19,
     Respect for the Aged Day 9/20, Sports Day 10/11, Coming of Age Day 1/10). No substitute holidays were needed:
     none of them fell on a Sunday in this range. The vernal equinox (3/21) is past the end.
   - `fullMoons`: the real full moons of 2010-11 by Japan time (JST date of the exact full moon; Solstice used the same rule:
     6/8/2009, 9/5/2009 and 11/3/2009 are JST dates). 9/23 is the full moon on Autumnal Equinox Day itself, and 12/21 is the
     total lunar eclipse on the winter solstice. The last real full moon in range is 2/18; any finale moon in March is a
     plot decision (Solstice's 3/6 was invented), so none is listed.
   - `end`: 3/6/2011, the year's last night. Kat's ruling (Dec 14 2026): real dates, and no date gets special handling; the
     calendar may run past it (`extension` below).
   - `extension` (Dec 16 2026; EQUINOX-TECH.md "Act VI groundwork"): more days after `end`, inert unless the save has the
     extension's `flag`. core.js reads it through extCal() / calOf() / END(): its `end` replaces `end`, its lists and tables
     join the calendar's. Every date in it carries its year ('M/D/YYYY'; core.js dayOf), so none of them can be mistaken for
     the same day of April 2010. On every other save the year ends on `end`, exactly as before.
   - `ops`: the full-moon operations written so far (Act I: 4/28, 5/28; Act II: 6/26, 7/26; Act III: 8/25, 9/23, both in town; Act IV: 10/23, 11/22, 12/21, the Well's reserved ids; Act V: 1/20, 2/18, 3/5). `trips`, `ngpFloorCaps`: empty until the story
     batches. `floorCaps`: the Well's (battle side 1). */
window.FEMC_GAME_CALENDAR = {
  // `year` + `start` are day 0 for core.js's date maths; a month before April is in the next year (2011).
  year: 2010, start: '4/6', firstFree: '4/8', end: '3/6',
  // Mirrors Solstice's last stretch (graduation, the last day before the end, the end). May move with the plot.
  finalStretch: { from: '2/1', graduation: '3/4', finale: '3/5', end: '3/6' },
  // Memory cards can't turn up before this date (mirrors Solstice; the new card set may change it).
  fragmentsFrom: '5/16',
  slots: [
    { id: 'early', name: 'Early Morning' },
    { id: 'morning', name: 'Morning' },
    { id: 'lunch', name: 'Lunchtime' },
    { id: 'afternoon', name: 'Afternoon' },
    { id: 'after', name: 'After School', offName: 'Daytime' },
    { id: 'evening', name: 'Evening' },
    { id: 'late', name: 'Late Night' },
    { id: 'darkhour', name: 'Dark Hour' }
  ],
  holidays: {
    '4/29': 'Showa Day', '5/3': 'Constitution Day', '5/4': 'Greenery Day', '5/5': "Children's Day",
    '7/19': 'Marine Day', '9/20': 'Respect for the Aged Day', '9/23': 'Autumnal Equinox Day',
    '10/11': 'Sports Day', '11/3': 'Culture Day', '11/23': 'Labor Thanksgiving Day', '12/23': "The Emperor's Birthday",
    '1/1': "New Year's Day", '1/10': 'Coming of Age Day', '2/11': 'National Foundation Day',
    // Not a national holiday: Gekkoukan is a test venue, so school is shut on Sat 1/15 for the entrance tests (Dec 23 2026; the
    // ski weekend's hook, data/trips/ski.js). Listed here so the day is off (no school slots) even when the trip is turned down.
    '1/15': 'Entrance Tests'
  },
  breaks: [
    { id: 'summer', from: '7/21', to: '8/31', name: 'Summer Break' },
    { id: 'winter', from: '12/24', to: '1/7', name: 'Winter Break' }
  ],
  // Named school days and seasons (shown under the date). School-calendar labels only, no story.
  events: {
    '4/8': 'Opening Ceremony', '4/29': 'Golden Week', '5/1': 'Golden Week', '5/2': 'Golden Week', '5/3': 'Golden Week', '5/4': 'Golden Week', '5/5': 'Golden Week',
    '7/20': 'Closing Ceremony', '9/1': 'Second Term', '10/29': 'Culture Festival', '10/30': 'Culture Festival',
    '12/22': 'Closing Ceremony', '12/24': 'Christmas Eve', '12/25': 'Christmas', '12/31': "New Year's Eve", '1/8': 'Third Term',
    '2/3': 'Setsubun', '2/14': "Valentine's Day", '3/4': 'Graduation',
    // The old customs (data/customs.js, side life Nov 22): folk rites on the phone's calendar. A day that's already a holiday or
    // has a label above keeps it (12/31 New Year's Eve).
    '5/10': 'Kōshin Night', '6/16': 'Dano', '6/30': 'Nagoshi no Harae', '8/13': 'Obon · Welcome Fire', '9/9': 'Chrysanthemum Day',
    '10/20': 'The Thirteenth Night', '11/9': 'Boar Day', '1/7': 'Nanakusa', '2/8': 'First Horse Day', '2/17': 'Daeboreum',
    // Sweep 2 (Nov 28, life sim): the school's uniform changes (summer 6/1-9/30, as core.js SEASON_FACES), and the days the
    // story and the side life already keep (Tanabata 7/7, the shrine festival 8/14, Chuseok 9/22, Hinamatsuri 3/3, the
    // national entrance tests 1/15 that school-days.js eqx-sd-cram names). Display only (ui.js reads only 'Culture Festival').
    '6/1': 'Uniform Change', '10/1': 'Uniform Change', '7/7': 'Tanabata', '8/14': 'Summer Festival', '9/22': 'Chuseok',
    '1/15': 'Entrance Tests', '3/3': 'Hinamatsuri'
  },
  // Trips (Dec 2 2026): equinox/trips.js turns this into a getter that adds one entry per data/trips/<trip>.js (school 11/4-11/6,
  // beach 7/22, the inn 1/4-1/6, the ski weekend 1/15-1/16), minus a trip Solar turned down. Only femc-equinox-game.html loads it; this list stays empty.
  trips: [],
  // Mon-Thu of the same term weeks as Solstice's (one day earlier in 2010); results the following Monday or Saturday.
  exams: [
    { id: 'midterm1', days: ['5/17', '5/18', '5/19', '5/20'], results: '5/24' },
    { id: 'final1', days: ['7/12', '7/13', '7/14', '7/15'], results: '7/17' },
    { id: 'midterm2', days: ['10/18', '10/19', '10/20', '10/21'], results: '10/25' },
    { id: 'final2', days: ['12/13', '12/14', '12/15', '12/16'], results: '12/18' }
  ],
  // Real full moons, JST: 4/28 21:19, 5/28 08:07, 6/26 20:31, 7/26 10:37, 8/25 02:04, 9/23 18:17, 10/23 10:37,
  // 11/22 02:28, 12/21 17:14 (eclipse), 1/20 06:22, 2/18 17:36. None falls on an exam day.
  fullMoons: ['4/28', '5/28', '6/26', '7/26', '8/25', '9/23', '10/23', '11/22', '12/21', '1/20', '2/18'],
  // Full-moon operations (Solstice's shape): each date's story event carries the { battle: { kind: 'operation', op } } line, so
  // core.js plays the op from that event (no fallback scene); battle.js SCRIPTS holds the fights. Act I: data/story-act1.js.
  ops: [
    { date: '4/28', op: 'eqx-knock', name: 'The Knock', kind: 'operation', scripted: true },
    { date: '5/28', op: 'eqx-first-hill', name: 'The First Hill', kind: 'operation', scripted: true },
    // Act II: data/story-act2.js.
    { date: '6/26', op: 'eqx-second-hill', name: 'The Second Hill', kind: 'operation', scripted: true },
    { date: '7/26', op: 'eqx-third-hill', name: 'The Third Hill', kind: 'operation', scripted: true },
    // Act III: data/story-act3.js. Town operations (no Well block opens with them).
    { date: '8/25', op: 'eqx-table-op', name: 'The Long Table', kind: 'operation', scripted: true },
    { date: '9/23', op: 'eqx-equinox', name: 'The Equinox', kind: 'operation', scripted: true },
    // Act IV: data/story-act4.js. The Well (blocks 5-7; well.js opens the next block when each is beaten).
    { date: '10/23', op: 'eqx-1023', name: 'The Fathers’ Hill', kind: 'operation', scripted: true },
    { date: '11/22', op: 'eqx-1122', name: 'The Tree by the Well', kind: 'operation', scripted: true },
    { date: '12/21', op: 'eqx-1221', name: 'Red Moon', kind: 'operation', scripted: true },
    // Act V: data/story-act5.js (fights: well.js D.ops). 3/5 isn't a full moon; it's listed so nothing else plays that night.
    { date: '1/20', op: 'eqx-0120', name: 'The Kept', kind: 'operation', scripted: true },
    { date: '2/18', op: 'eqx-0218', name: 'The Rotten Rope', kind: 'operation', scripted: true },
    { date: '3/5', op: 'eqx-0305', name: 'The Golden Rope', kind: 'operation', scripted: true }
  ],
  // The Well (battle side 1; assets/femc/equinox/battle/well.js): the deepest floor open from each date (a block opens when the
  // cap reaches its last floor; going below a block also needs its full moon). The first date opens the Well at night at all.
  floorCaps: [['5/29', 60], ['6/27', 95], ['7/27', 130], ['10/24', 165], ['11/23', 200], ['12/22', 232]],
  ngpFloorCaps: [], // stays empty: New Game+'s descent (battle descent.js) opens by date itself, so the Sky's caps never leak
  // New Game+'s deeper descent (Dec 23 2026; EQUINOX-NGPLUS-PLAN.md §9): when each part opens, New Game+ only (descent.js reads
  // its own copy; this one is for the life sim's lines). Checked against the story days, full moons, trips and the act-six window.
  ngpDescent: [{ id: 'drowned', from: '12/25' }, { id: 'wronghouse', from: '1/22' }, { id: 'clockworks', from: '2/7' }, { id: 'nadir', from: '2/23' }],
  // Fixed weather: only the first days for now (the story batches add the days their scenes describe).
  weather: { '4/6': 'clear', '4/7': 'clear', '4/8': 'clear',
    // Act II (story-act2.js): the days its scenes describe.
    '5/3': 'rain', '5/4': 'clear', /* Dec 19: the Golden Week outing (data/trips/garden.js) */ '5/5': 'clear', '5/11': 'clear', '5/16': 'clear', '5/20': 'clear', '5/23': 'clear', /* May (continuity read) */ '6/9': 'rain', '6/14': 'rain', '6/24': 'rain', /* birthday.js: the eleventh day of rain */ '6/20': 'rain', '6/28': 'rain', '7/2': 'rain', '7/3': 'cloudy', '7/21': 'clear', /* the beach trip */ '7/22': 'clear', '7/24': 'clear', '7/25': 'clear', /* story-between-4.js */ '6/19': 'rain', '6/26': 'clear', '7/7': 'cloudy', '7/18': 'clear', '7/26': 'clear', '7/27': 'clear',
    /* story sweep 1 (Nov 27): June as the scenes tell it (6/3 close and not yet raining; 6/8 the first real rain; 6/14-6/24 one unbroken rain) */
    '6/3': 'cloudy', '6/8': 'rain', '6/15': 'rain', '6/16': 'rain', '6/17': 'rain', '6/18': 'rain', '6/21': 'rain', '6/22': 'rain', '6/23': 'rain',
    // Act III (story-act3.js).
    '8/4': 'clear', '8/5': 'clear', '8/17': 'clear', '8/21': 'clear', '9/5': 'clear', '9/8': 'clear', '9/10': 'clear', /* story-between-5.js */ '7/28': 'clear', '7/31': 'cloudy', '8/6': 'clear', '8/9': 'clear', '8/10': 'clear', '8/11': 'clear', '8/12': 'clear', '8/14': 'clear',
    '8/16': 'clear', '8/25': 'clear', '8/26': 'clear', '8/28': 'clear', '9/1': 'clear', '9/11': 'clear', '9/20': 'clear', '9/22': 'clear',
    '9/23': 'clear', '9/24': 'cloudy',
    // Act IV (story-act4.js).
    '9/25': 'clear', '9/27': 'rain', '10/2': 'clear', '10/22': 'clear', '10/23': 'clear', '10/26': 'cloudy', '10/30': 'clear',
    '11/6': 'clear', '11/22': 'clear', '11/23': 'clear', '12/4': 'cloudy', '12/9': 'clear', '12/18': 'cloudy', '12/19': 'snow', '12/20': 'clear', '12/21': 'clear',
    // Act V (story-act5.js).
    '12/22': 'cloudy', '12/23': 'cloudy', '12/24': 'snow', '1/1': 'clear', '1/20': 'clear', '1/21': 'cloudy', '2/3': 'cloudy', '12/7': 'clear', '12/8': 'clear', '12/11': 'cloudy', '12/30': 'clear', '1/3': 'cloudy', '1/24': 'clear', '1/30': 'clear', '2/20': 'snow', /* continuity read */ '8/20': 'clear', '9/13': 'clear', '9/15': 'clear', '9/19': 'clear', '10/12': 'clear', '10/14': 'clear', '10/16': 'clear', '11/17': 'clear', '11/21': 'clear', /* Aug-Nov (continuity read) */ '12/16': 'clear', '12/28': 'clear', /* story-between-6.js: a clear finals afternoon; the coats beaten in the sun */ '2/10': 'snow', '2/11': 'clear', /* story-between-3.js: snow overnight, the snowman the morning after */ '2/14': 'clear',
    /* sweep 2 (Nov 28): days the scenes describe (eqx-rm-wraps 6/25 still raining; eqx-bt3-third 1/8 wet umbrellas; 1/11 the
       first heavy snow, texts.js eqa-dorm-winter and eq-0111-home-h; eqx-hs-rehearsal 2/9 clear and bitter) */
    '6/25': 'rain', '1/8': 'rain', '1/11': 'snow', '2/9': 'clear',
    /* Dec 23 2026: the ski weekend's Sunday home (data/trips/ski.js 1/15-1/16); dry for the 1/16 Sunday supper's walk on the street */ '1/16': 'cloudy',
    '2/18': 'clear', '3/1': 'cloudy', '3/3': 'clear', '3/4': 'clear', '3/5': 'clear', '3/6': 'clear' },
  weatherLevels: {},
  // The extension (see the header). Read only while S.flags[flag] is set; dates carry their year. ranks: link tops while it's
  // on (core.js maxOf; a link's own extMax wins if higher); rankUntil: ranks past a link's old top close after this day.
  // Ops are `story: true`: each plays from its dated story event; core.js never stands in its own full-moon scene for one.
  // The Sky's floor caps (battle well.js: internal floors 233-313). Weather: the sky holds still, so every day is fixed clear.
  extension: {
    flag: 'eqx-s6-begun',
    end: '4/11/2011',
    breaks: [{ id: 'spring', from: '3/7/2011', to: '4/11/2011', name: 'Spring Break' }],
    holidays: { '3/21/2011': 'Vernal Equinox Day' },
    events: { '3/14/2011': 'White Day' },
    // Real, JST (3/20/2011 ~03:10). The next one (4/18) is after the last day.
    fullMoons: ['3/20/2011'],
    ops: [
      { date: '3/14/2011', op: 'eqx-s6-0314', name: 'The Encore', kind: 'operation', scripted: true, story: true },
      { date: '3/20/2011', op: 'eqx-s6-0320', name: 'The Moon That Doesn’t Set', kind: 'operation', scripted: true, story: true },
      { date: '3/26/2011', op: 'eqx-s6-0326', name: 'The Gardener', kind: 'operation', scripted: true, story: true },
      { date: '4/2/2011', op: 'eqx-s6-0402', name: 'The Clerk of Answers', kind: 'operation', scripted: true, story: true },
      { date: '4/9/2011', op: 'eqx-s6-0409', name: 'The Answer', kind: 'operation', scripted: true, story: true }
    ],
    floorCaps: [['3/10/2011', 252], ['3/15/2011', 272], ['3/22/2011', 292], ['3/28/2011', 312], ['4/9/2011', 313]],
    weather: Object.fromEntries(Array.from({ length: 36 }, (_, i) => { const t = new Date(2011, 2, 7 + i); return [`${t.getMonth() + 1}/${t.getDate()}/2011`, 'clear']; })),
    ranks: { chaewon: 13, sakura: 13, kazuha: 13, eunchae: 13, yunjin: 13, unknown: 12, elizabeth: 11, haechan: 18,
      'parents-runners': 11, 'parents-strangers': 11, 'parents-hoax': 11, akihiko: 16, shinjiro: 16, jungwon: 16, jihoon: 16, minji: 16 },
    rankUntil: '4/8/2011'
  },
  // Chance of each weather by month (the rest is clear), as Solstice's.
  climate: {
    4: { cloudy: 0.25, rain: 0.18 }, 5: { cloudy: 0.25, rain: 0.2 }, 6: { cloudy: 0.25, rain: 0.3 }, 7: { cloudy: 0.2, rain: 0.2 },
    8: { cloudy: 0.15, rain: 0.12, storm: 0.03 }, 9: { cloudy: 0.25, rain: 0.22, storm: 0.05 }, 10: { cloudy: 0.25, rain: 0.18, storm: 0.02 }, 11: { cloudy: 0.3, rain: 0.15 },
    12: { cloudy: 0.3, rain: 0.1, snow: 0.08 }, 1: { cloudy: 0.3, rain: 0.06, snow: 0.14 }, 2: { cloudy: 0.3, rain: 0.08, snow: 0.14 },
    3: { cloudy: 0.3, rain: 0.18, snow: 0.03 }
  },
  // The 2010 rainy season in Kanto ran from about 6/13 to 7/17 (approximate); typhoon season as Solstice's.
  spells: [
    { from: '6/13', to: '7/17', name: 'Rainy season', cloudy: 0.3, rain: 0.5, storm: 0.02, drizzle: 0.55 },
    { from: '8/25', to: '10/10', name: 'Typhoon season', cloudy: 0.25, rain: 0.2, storm: 0.07 }
  ],
  persist: 0.4,
  drizzle: 0.4, heavySnow: 0.35, fog: 0.2, fogMonths: [11, 12, 1, 2, 3],
  weatherNames: { clear: 'Clear', cloudy: 'Cloudy', rain: 'Rain', snow: 'Snow', storm: 'Storm' },
  levelNames: { clear: 'Clear', overcast: 'Cloudy', fog: 'Fog', drizzle: 'Drizzle', rain: 'Rain', storm: 'Storm', light: 'Light snow', heavy: 'Heavy snow' }
};
