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
    yukari: { 1: 'Yuka · 3-F again', 4: 'Archery, Mon Wed Fri', 8: 'Photo-booth partner', max: 'Best friend, armed' }, // Dec 13 2026 (Kat's answers) (rank 1 reads like what Solar would save someone she already knows)
    aigis: { 1: 'Aigis · 3-F again', 4: 'Reports the sunset', 8: 'Roof-rail buddy', max: 'Favorite census-taker' }, // Dec 13 2026 (Kat's answers) (rank 1 reads like what Solar would save someone she already knows)
    junpei: { 1: 'Classmate · Dorm couch', 4: 'Runs the betting book', 8: 'Stupid funny, on call', max: 'Bro for life' },
    'ken-koromaru': { 1: 'Ken & his very good boy', 4: 'Featherman fan club', 8: 'Tennis ball, blue lead', max: 'My little brothers' }, // Dec 29 2026 (Kat): bring nana (rank 8 is December: Ken has both dogs)
    'fuuka-chenle': { 1: 'Fuuka & Chenle · Command room', 4: 'Machines & maps', 8: 'Tech support, 24/7', max: 'My navigators' }, // Dec 13 2026 (Kat's answers) (rank 1 reads like what Solar would save someone she already knows)

    // ── The searchers ──
    haechan: { 1: 'Hyuck · 3-F (ugh)', 4: 'Dryer-top DJ', 8: 'Keeps all my receipts', 12: 'Best friend, very loud', max: 'Ride or die', // Dec 13 2026 (Kat's answers) (rank 1 reads like what Solar would save someone she already knows)
      romance: { 1: 'Boyfriend?? Boyfriend.', 12: 'My sun, my headache', max: 'Love of my universe' } },
    minji: { 1: 'Minji · Camera on', 4: 'Films the sea wall', 8: 'Never deletes anything', 12: 'In half her videos', max: 'Best friend, on camera', // Dec 13 2026 (Kat's answers) (rank 1 reads like what Solar would save someone she already knows)
      romance: { 1: 'Girlfriend, camera up', 12: 'Her favorite subject', max: 'Every frame, her' } },
    jungwon: { 1: 'Jungwon · Council, always', 4: 'Takes minutes. Of everything.', 8: 'Baduk at midnight', 12: 'Council of two', max: 'Best friend, on record', // Dec 13 2026 (Kat's answers) (rank 1 reads like what Solar would save someone she already knows)
      romance: { 1: 'Boyfriend (minuted)', 12: 'Signed, sealed, mine', max: 'Motion carried: forever' } },
    jihoon: { 1: 'Park Jihoon, unfortunately', 4: 'Losing to the crane', 8: 'Photo-booth lighting expert', 12: 'Crane-game co-pilot', max: 'Best friend, ten prizes deep', // Dec 13 2026 (Kat's answers) (rank 1 reads like what Solar would save someone she already knows)
      romance: { 1: 'Boyfriend (crane champion)', 12: 'Won me, not the plushie', max: 'Jackpot' } },
    hanni: { 1: 'Hanni!!! · 3-F', 4: 'House rota boss', 8: 'Stamp-card partner', max: 'Window-seat soulmate' }, // Dec 13 2026 (Kat's answers) (rank 1 reads like what Solar would save someone she already knows)
    hyein: { 1: 'Hyein (the baby) · 3-F', 4: 'Mannequin critic', 8: 'Fashion consultant (free)', max: 'My stylist for life' }, // Dec 13 2026 (Kat's answers) (rank 1 reads like what Solar would save someone she already knows)
    jaehyun: { 1: 'Brother · Shrine steps', 4: 'Counts the shrine steps', 8: 'Step-running buddy', max: 'Big brother, on the record' }, // Dec 12 2026 (review) (he is her brother in the Syracuse life, not an exchange student with 'big brother energy')
    mark: { 1: 'Mark · Station piano', 4: 'Takes requests', 8: 'Plays my song first', max: 'My piano man' }, // Dec 13 2026 (Kat's answers) (rank 1 reads like what Solar would save someone she already knows)
    danielle: { 1: 'Danielle · Overpass, watching', 4: 'Keeps lists. Of people.', 8: 'Horrible. Not to me.', max: 'Still horrible. Mine.' }, // Dec 13 2026 (Kat's answers) (rank 1 reads like what Solar would save someone she already knows) · (Danielle's later lines drier, more her)
    'jaemin-sunoo': { 1: 'Jaemin & Sunoo · The big booth', 4: 'Karaoke duo', 8: 'Group-photo masters', max: 'My two favorite menaces' }, // Dec 13 2026 (Kat's answers) (rank 1 reads like what Solar would save someone she already knows)
    yunjin: { 1: 'wifey', 4: 'wifey (sings to the gulls)', 8: 'wifey (tide-table gossip)', max: 'wifey. forever.' }, // Dec 13 2026 (Kat's answers) (rank 1 reads like what Solar would save someone she already knows) · (Yunjin is saved as wifey)
    trio: { 1: "Jungwon's boys · Hagakure", 4: 'Jay, Niki & Sunghoon', 8: 'My dinner table', max: 'The brothers I picked' }, // Dec 13 2026 (Kat's answers) (rank 1 reads like what Solar would save someone she already knows)
    cherry: { 1: "Cherry · Don't tell her anything", 4: 'Practice-cake supplier', 8: 'Official taster: me', max: 'Sweetest friend' }, // Dec 13 2026 (Kat's answers) (rank 1 reads like what Solar would save someone she already knows)
    'rio-saori': { 1: 'Tennis courts & library', 4: 'Serve & study', 8: 'Courtside company', max: 'My quiet corner' },
    hateclub: { 1: 'bestay central', 4: 'Loud at Game Panic', 8: 'Four to a strip', max: 'Honorary member' }, // Dec 16 2026 (Kat): play notes (the group chat's name)

    // ── The parents ──
    'parents-runners': { 1: 'Mom & Dad', 4: 'Fountain walkers', 8: 'Dad plans, Mom laughs', max: 'Home, wherever' },
    'parents-strangers': { 1: 'Appa & Eomma', 4: 'Bathhouse nights', 8: 'Appa found a baduk rival', max: 'Home, every time' },
    'parents-hoax': { 1: 'Mom & Dad', 4: 'Shrine on Wednesdays', 8: 'Dad’s camcorder era', max: 'Home, always' },

    // ── New faces ──
    chaewon: { 1: 'Chaewon · Songdo studio', 4: 'Clicker in her pocket', 8: 'On her list: me', max: 'Counted on, always' }, // Dec 13 2026 (Kat's answers) (rank 1 reads like what Solar would save someone she already knows)
    sakura: { 1: 'Sakura · On the headset', 4: 'Game Panic commentator', 8: 'Calls my matches', max: 'My hype caster' }, // Dec 13 2026 (Kat's answers) (rank 1 reads like what Solar would save someone she already knows)
    kazuha: { 1: 'Kazuha · At the barre', 4: 'Shrine-stone stretches', 8: 'Teaching me balance', max: 'Graceful best friend' }, // Dec 13 2026 (Kat's answers) (rank 1 reads like what Solar would save someone she already knows)
    eunchae: { 1: 'Eunchae (the baby) · 2nd year', 4: 'The youngest, loudest', 8: 'Camera-roll sibling', max: 'Little sister, chosen' }, // Dec 13 2026 (Kat's answers) (rank 1 reads like what Solar would save someone she already knows)
    mrsoka: { 1: 'The boarding house', 4: 'Kettle always on', 8: 'Persimmon season', max: 'Grandma Oka (honorary)' },
    unknown: { 1: 'Hanne · From last year', 4: 'Writes back', 8: 'The pencil letters', max: 'Every page kept' } // Dec 13 2026 (Kat's answers) (rank 1 reads like what Solar would save someone she already knows)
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
