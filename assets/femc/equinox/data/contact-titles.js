/* Persona 3: Equinox · the little line under a name in the phone's People list and on a contact card (Dec 1 2026, Kat's
   note on demo 155 "Fewer apps"): how Solar has them saved, and it warms up as she ranks up with them. Romance lines show
   only while that link is romanced (core.js progress(id).route === 'romance'); otherwise the friend line for the same rank.
   Written for feel only: no plot, no events, nothing a rank scene hasn't already made plain.
   Format: lines[link id] = { <lowest rank>: line, …, max: line at MAX, romance: { <lowest rank>: line, …, max } }.
   The line shown is the one with the highest rank key at or under the link's rank; MAX uses `max`. While romanced, the
   romance set is used instead (its lowest line if the route began below its first key). A reversed (lost) link shows no
   line here (the phone keeps its arcana).
   Read by equinox/phone.js (People list, contact card) and the demo mockups/equinox-ideas/phone-merge.html.
   Every Equinox link with a contact is here except Elizabeth (hidden; never in Contacts). */
(function () {
  'use strict';
  var L = {
    // ── S.E.E.S. ──
    akihiko: { 1: 'Senpai · Dorm', 4: 'Pier runner, always timed', 8: 'Will race you for lunch', 12: 'Best training partner', max: 'My favorite senpai',
      romance: { 1: 'Boyfriend (protein-powered)', 12: 'Slows down for me', max: 'Gold medal, my heart' } },
    shinjiro: { 1: 'Dorm · Kitchen', 4: 'Feeds people, denies it', 8: 'Saves me a plate', 12: 'Roof garden co-owner', max: 'Home, basically',
      romance: { 1: 'Grumpy. Mine.', 12: 'Cooks for two now', max: 'My whole kitchen heart' } },
    mitsuru: { 1: 'Kirijo Group · Do not be late', 4: 'Senpai (very punctual)', 8: 'Lends me her lists', max: 'Queen of everything' },
    yukari: { 1: 'Classmate · 3-F', 4: 'Archery, Mon Wed Fri', 8: 'Photo-booth partner', max: 'Best friend, armed' },
    aigis: { 1: 'Classmate · 3-F', 4: 'Reports the sunset', 8: 'Roof-rail buddy', max: 'Favorite census-taker' },
    junpei: { 1: 'Classmate · Dorm couch', 4: 'Runs the betting book', 8: 'Stupid funny, on call', max: 'Bro for life' },
    'ken-koromaru': { 1: 'Ken & his very good boy', 4: 'Featherman fan club', 8: 'Tennis-ball duty', max: 'My little brothers' },
    'fuuka-chenle': { 1: 'The command room', 4: 'Machines & maps', 8: 'Tech support, 24/7', max: 'My navigators' },

    // ── The searchers ──
    haechan: { 1: 'Classmate · 3-F', 4: 'Dryer-top DJ', 8: 'Keeps all my receipts', 12: 'Best friend, very loud', max: 'Ride or die',
      romance: { 1: 'Boyfriend?? Boyfriend.', 12: 'My sun, my headache', max: 'Love of my universe' } },
    minji: { 1: 'Classmate · 3-F', 4: 'Films the sea wall', 8: 'Never deletes anything', 12: 'In half her videos', max: 'Best friend, on camera',
      romance: { 1: 'Girlfriend, camera up', 12: 'Her favorite subject', max: 'Every frame, her' } },
    jungwon: { 1: 'Student council', 4: 'Takes minutes. Of everything.', 8: 'Baduk at midnight', 12: 'Council of two', max: 'Best friend, on record',
      romance: { 1: 'Boyfriend (minuted)', 12: 'Signed, sealed, mine', max: 'Motion carried: forever' } },
    jihoon: { 1: 'Exchange student · Game Panic', 4: 'Losing to the crane', 8: 'Photo-booth lighting expert', 12: 'Crane-game co-pilot', max: 'Best friend, ten prizes deep',
      romance: { 1: 'Boyfriend (crane champion)', 12: 'Won me, not the plushie', max: 'Jackpot' } },
    hanni: { 1: 'Classmate · 3-F', 4: 'House rota boss', 8: 'Stamp-card partner', max: 'Window-seat soulmate' },
    hyein: { 1: 'Classmate · 3-F', 4: 'Mannequin critic', 8: 'Fashion consultant (free)', max: 'My stylist for life' },
    jaehyun: { 1: 'Brother · Shrine steps', 4: 'Counts the shrine steps', 8: 'Step-running buddy', max: 'Big brother, on the record' }, // Dec 12 2026 (review) (he is her brother in the Syracuse life, not an exchange student with 'big brother energy')
    mark: { 1: 'Exchange student · Station piano', 4: 'Takes requests', 8: 'Plays my song first', max: 'My piano man' },
    danielle: { 1: 'Exchange student · Overpass', 4: 'Keeps lists, kindly', 8: 'Sunshine with a camera', max: 'My sunshine friend' },
    'jaemin-sunoo': { 1: 'Exchange students · The big booth', 4: 'Karaoke duo', 8: 'Group-photo masters', max: 'My two favorite menaces' },
    yunjin: { 1: 'Exchange student', 4: 'Sings to the gulls', 8: 'Tide-table gossip', max: 'Duet partner, forever' },
    trio: { 1: 'Exchange students · Hagakure', 4: 'Jay, Niki & Sunghoon', 8: 'My dinner table', max: 'The brothers I picked' },
    cherry: { 1: 'Exchange student', 4: 'Practice-cake supplier', 8: 'Official taster: me', max: 'Sweetest friend' },
    'rio-saori': { 1: 'Tennis courts & library', 4: 'Serve & study', 8: 'Courtside company', max: 'My quiet corner' },
    hateclub: { 1: 'The Hate Club (their name)', 4: 'Loud at Game Panic', 8: 'Four to a strip', max: 'Honorary member' },

    // ── The parents ──
    'parents-runners': { 1: 'Mom & Dad', 4: 'Fountain walkers', 8: 'Dad plans, Mom laughs', max: 'Home, wherever' },
    'parents-strangers': { 1: 'Appa & Eomma', 4: 'Bathhouse nights', 8: 'Appa found a baduk rival', max: 'Home, every time' },
    'parents-hoax': { 1: 'Mom & Dad', 4: 'Shrine on Wednesdays', 8: 'Dad’s camcorder era', max: 'Home, always' },

    // ── New faces ──
    chaewon: { 1: 'Exchange student', 4: 'Clicker in her pocket', 8: 'On her list: me', max: 'Counted on, always' },
    sakura: { 1: 'Exchange student', 4: 'Game Panic commentator', 8: 'Calls my matches', max: 'My hype caster' },
    kazuha: { 1: 'Exchange student', 4: 'Shrine-stone stretches', 8: 'Teaching me balance', max: 'Graceful best friend' },
    eunchae: { 1: 'Exchange student · 2nd year', 4: 'The youngest, loudest', 8: 'Camera-roll sibling', max: 'Little sister, chosen' },
    mrsoka: { 1: 'The boarding house', 4: 'Kettle always on', 8: 'Persimmon season', max: 'Grandma Oka (honorary)' },
    unknown: { 1: 'New in town', 4: 'Writes back', 8: 'The pencil letters', max: 'Every page kept' }
  };

  // The line for a link at a rank. o = { romance: bool, max: bool }. Null when the link has no lines.
  function lineFor(id, rank, o) {
    var e = L[id]; if (!e) return null;
    o = o || {};
    var r = e.romance && o.romance ? e.romance : null;
    if (o.max) return (r && r.max) || e.max || null;
    var pick = function (set) {
      var best = null, at = -1;
      Object.keys(set).forEach(function (k) { var n = +k; if (k !== 'max' && n === n && n <= (rank || 0) && n > at) { at = n; best = set[k]; } });
      return { t: best, at: at };
    };
    if (r) {
      // romanced: the romance line for this rank (its lowest one if the route began earlier than its first key)
      var ro = pick(r).t;
      if (!ro) { var low = Object.keys(r).filter(function (k) { return k !== 'max'; }).sort(function (a, b) { return a - b; })[0]; ro = low != null ? r[low] : null; }
      if (ro) return ro;
    }
    return pick(e).t || e[1] || null;
  }

  window.FEMC_EQX_CONTACT_TITLES = { lines: L, lineFor: lineFor };
})();
