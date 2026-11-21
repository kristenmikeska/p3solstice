/* Persona 3: Equinox · hidden bookkeeping (the same shape as assets/femc/game/data/flags.js; core.js reads it the same way).
   Saved with the game, never shown. What they mean is in the private plan, not here.
   - counters: numbers scene choices add to with { tally: { name: n } }.
   - choices: one-off answers recorded with { tally: { name: 'value' } }.
   - hooks / cosmetic: flags reserved for later scenes (set with { flag: 'id' }). Act I (data/story-act1.js), Act II (story-act2.js), Act III
     (story-act3.js), Act IV (story-act4.js) and Act V (story-act5.js, endings.js) set the ones listed; nothing reads them yet (Act III reads a few of its own and the romance ranks' kiss flags).
   endingName(flags): the name written into Equinox's clears list ('kg-femc-equinox-clears') at the end; core.js calls it in
   place of Solstice's route-* names. */
window.FEMC_GAME_FLAGS = {
  worlds: {
    R: { prefix: 'runners-', charm: 'bell' },
    S: { prefix: 'strangers-', charm: 'jade' },
    H: { prefix: 'hoax-', charm: 'star' }
  },
  fragmentsPerWorld: 10,
  doors: [],
  doorScenes: {},
  counters: ['cakes', 'choose', 'asked', 'doors.R', 'doors.S', 'doors.H'],
  choices: ['asks.solar.supper', 'asks.solar.smile', 'asks.solar.tide', 'asks.solar.vp',
    // Romance rank 3s (data/links/<id>.js): each link's own ask, 'yes' / 'no' / 'choose'.
    'asks.akihiko', 'asks.shinjiro', 'asks.jungwon', 'asks.jihoon', 'asks.minji',
    // Act III (data/story-act3.js): Solar's own asks on the trip and for the moon.
    'asks.solar.ferry', 'asks.solar.moon',
    // Non-romance rank 3s (links/junpei, ken-koromaru, yunjin, jaehyun, cherry, rio-saori): each link's own ask.
    'asks.junpei', 'asks.ken-koromaru', 'asks.yunjin', 'asks.jaehyun', 'asks.cherry', 'asks.rio-saori',
    // Rank 3s (links/mrsoka, hanni, hyein, elizabeth, mitsuru, yukari, aigis): Mrs. Oka's is Solar's own ask (asks.solar.*).
    'asks.solar.night', 'asks.hanni', 'asks.hyein', 'asks.elizabeth', 'asks.mitsuru', 'asks.yukari', 'asks.aigis',
    // Act IV (data/story-act4.js): Solar's own asks (the fathers, 10/22; Christmas, 12/18) and the 12/21 answer ('R' / 'S' / 'H' / 'stay' / 'equinox' / 'bad').
    'asks.solar.fathers', 'asks.solar.christmas', 'red',
    // Ranks 4-6: Haechan's ask (rank 4); Mrs. Oka's asks of Solar (ranks 4, 5, 6).
    'asks.haechan', 'asks.solar.plums', 'asks.solar.persimmons', 'asks.solar.spring',
    // Round 2 (Nov 16): the summer arrivals' rank 3 asks and the parents' rank 1 asks.
    'asks.chaewon', 'asks.danielle', 'asks.eunchae', 'asks.fuuka-chenle', 'asks.hateclub', 'asks.jaemin-sunoo', 'asks.kazuha',
    'asks.mark', 'asks.parents-hoax', 'asks.parents-runners', 'asks.sakura', 'asks.trio',
    // Ranks 7-8 (Nov 17): Mrs. Oka's asks of Solar.
    'asks.solar.name', 'asks.solar.room',
    // Act V (data/story-act5.js): Solar's last ask (3/3) and Christmas Eve's pick (core.js reads `xmas` for the clears list).
    'asks.solar.late', 'xmas',
    // Round 5 (Nov 20): late ranks' asks and stay-or-go choices.
    'asks.solar.gloves', 'asks.solar.mirror', 'stay.fuuka-chenle', 'stay.hateclub', 'stay.jaemin-sunoo'],
  // Round 5 (Nov 20): flags set by the late ranks, the reunions and Act V (cosmetic or read only inside their own files).
  round5: ['eqx-aigis-census-back', 'eqx-aigis-knees', 'eqx-aigis-number-beside', 'eqx-aigis-number-given', 'eqx-aigis-number-kept', 'eqx-asked-fuuka-chenle', 'eqx-asked-jaemin-sunoo', 'eqx-chaewon-bus', 'eqx-chaewon-bus-beside', 'eqx-chaewon-bus-count', 'eqx-chaewon-bus-counter', 'eqx-chaewon-come', 'eqx-chaewon-come-always', 'eqx-chaewon-come-quiet', 'eqx-chaewon-last-rule', 'eqx-chaewon-number-five', 'eqx-chaewon-number-hers', 'eqx-chaewon-number-home', 'eqx-chaewon-rule-read', 'eqx-chaewon-rule-signed', 'eqx-chaewon-spare', 'eqx-cherry-best', 'eqx-cherry-find-first', 'eqx-cherry-nearly', 'eqx-cherry-open-first', 'eqx-choose-fuuka-chenle', 'eqx-danielle-book-closed', 'eqx-danielle-book-crossed', 'eqx-danielle-book-mark', 'eqx-danielle-book-torn', 'eqx-danielle-held-mark', 'eqx-danielle-home', 'eqx-danielle-mark-bench', 'eqx-danielle-paid-coins', 'eqx-danielle-paid-open', 'eqx-danielle-paid-typed', 'eqx-danielle-photo-hers', 'eqx-danielle-photo-signed', 'eqx-danielle-seat-blocked', 'eqx-danielle-seat-phone', 'eqx-danielle-seat-ugly', 'eqx-danielle-stays', 'eqx-danielle-tab-note', 'eqx-eliz-held-book', 'eqx-eliz-kept-writing', 'eqx-eliz-said-aloud', 'eqx-eliz-two-places', 'eqx-eunchae-541-cropped', 'eqx-eunchae-541-deleted', 'eqx-eunchae-541-hers', 'eqx-eunchae-album', 'eqx-eunchae-both-still', 'eqx-eunchae-find-me', 'eqx-eunchae-going-held', 'eqx-eunchae-going-hers', 'eqx-eunchae-last-candid', 'eqx-eunchae-last-long', 'eqx-eunchae-last-under', 'eqx-eunchae-song-kept', 'eqx-eunchae-song-over', 'eqx-eunchae-song-told', 'eqx-eunchae-stood-still', 'eqx-eunchae-went-round', 'eqx-fc-clock', 'eqx-fc-count-names', 'eqx-fc-count-stopped', 'eqx-fc-speech-do', 'eqx-fc-speech-hers', 'eqx-fc-staying', 'eqx-fc-told-go', 'eqx-fc-visited', 'eqx-fc-yes-list', 'eqx-hanne-bars', 'eqx-hanne-confessed', 'eqx-hanne-door-told', 'eqx-hanne-found', 'eqx-hanne-held', 'eqx-hanne-hummed', 'eqx-hanne-knock-heard', 'eqx-hanne-name-said', 'eqx-hanne-taped', 'eqx-hanne-tea', 'eqx-hanne-ten', 'eqx-hanne-tied', 'eqx-hanne-tied-self', 'eqx-hanni-futon-away', 'eqx-hanni-said-no', 'eqx-hanni-third-asked', 'eqx-hanni-two-strands', 'eqx-hc-abstain', 'eqx-hc-another-hour', 'eqx-hc-bar-open', 'eqx-hc-floor-emptied', 'eqx-hc-her-bar', 'eqx-hc-line-twenty', 'eqx-hc-not-theirs', 'eqx-hc-receipts-hers', 'eqx-hc-receipts-his', 'eqx-hc-receipts-one', 'eqx-hc-six', 'eqx-hc-six-his', 'eqx-hc-told-count', 'eqx-hc-vote-go', 'eqx-hc-vote-stay', 'eqx-hyein-mom-blouse', 'eqx-jaesang-plan-left', 'eqx-jaesang-red-pending', 'eqx-jaesang-told-red', 'eqx-jihoon-floor-cleared', 'eqx-js-floor-cleared', 'eqx-js-floor-in', 'eqx-js-floor-pulled', 'eqx-js-floor-theirs', 'eqx-js-not-asked', 'eqx-js-photo', 'eqx-js-title-five', 'eqx-js-title-hours', 'eqx-js-title-suns', 'eqx-js-want', 'eqx-junpei-ball-his', 'eqx-junpei-blue', 'eqx-junpei-catch', 'eqx-junpei-fetch', 'eqx-jw-diary-read', 'eqx-jw-her-name', 'eqx-kazuha-floor-barre', 'eqx-kazuha-floor-clap', 'eqx-kazuha-floor-count', 'eqx-kazuha-floor-walked', 'eqx-kazuha-pos-hands', 'eqx-kazuha-pos-here', 'eqx-kazuha-pos-stamp', 'eqx-ken-did-ken', 'eqx-ken-did-solar', 'eqx-ken-fourth-his', 'eqx-ken-next-fourth', 'eqx-kim-dad-drank', 'eqx-kim-down-alone', 'eqx-kim-planner-last', 'eqx-kim-turned-back', 'eqx-kimmom-may-ask', 'eqx-kimmom-sleeve-held', 'eqx-kimmom-untied', 'eqx-kimmom-voice-none', 'eqx-kimmom-voice-solar', 'eqx-kimmom-voice-together', 'eqx-lsf-max-chaewon', 'eqx-lsf-max-eunchae', 'eqx-lsf-max-kazuha', 'eqx-lsf-max-sakura', 'eqx-lsf-together', 'eqx-mark-lid-closed', 'eqx-mark-page-his', 'eqx-mark-page-taken', 'eqx-mark-sat', 'eqx-mark-ten', 'eqx-mark-thursday', 'eqx-mark-unbuttoned', 'eqx-minji-cam-hers', 'eqx-minji-cam-solar', 'eqx-minji-last-count', 'eqx-minji-reel-clean', 'eqx-minji-reel-edges', 'eqx-mitsuru-page-nine', 'eqx-mitsuru-plan-burned', 'eqx-mitsuru-ride', 'eqx-mitsuru-term-blank', 'eqx-mitsuru-term-pending', 'eqx-mitsuru-term-year', 'eqx-oka-gloves-mine', 'eqx-oka-gloves-yes', 'eqx-oka-mirror-mine', 'eqx-oka-mirror-yes', 'eqx-oka-ricecake', 'eqx-oka-tale-end', 'eqx-ps-gone-goto', 'eqx-ps-hair-down', 'eqx-ps-held-hand', 'eqx-ps-his-corner', 'eqx-ps-left-goto', 'eqx-ps-middle-changed', 'eqx-ps-middle-hers', 'eqx-ps-middle-true', 'eqx-ps-own-corner', 'eqx-ps-street-side', 'eqx-ps-told-goto', 'eqx-rs-card-kept', 'eqx-rs-card-shelf', 'eqx-rs-list-last', 'eqx-rs-list-saori', 'eqx-rs-photo', 'eqx-sakura-booth-asked', 'eqx-sakura-booth-between', 'eqx-sakura-booth-held', 'eqx-sakura-date-asked', 'eqx-sakura-date-fixed', 'eqx-sakura-last-closed', 'eqx-sakura-last-hers', 'eqx-sakura-last-took', 'eqx-sakura-list-one', 'eqx-sakura-list-self', 'eqx-sakura-listen-hands', 'eqx-sakura-listen-nothing', 'eqx-sakura-listen-ready', 'eqx-sakura-tape-kept', 'eqx-sakura-tape-played', 'eqx-sakura-told-called', 'eqx-sakura-told-plain', 'eqx-sakura-told-read', 'eqx-shinji-seed-hers', 'eqx-shinji-seed-his', 'eqx-shinji-sheet-his', 'eqx-shinji-snow-up', 'eqx-solji-avenues', 'eqx-solji-light-held', 'eqx-solji-tale-plain', 'eqx-solji-tale-tiger', 'eqx-solji-way-his', 'eqx-solji-way-new', 'eqx-solji-way-old', 'eqx-trio-letters-back', 'eqx-trio-letters-both', 'eqx-trio-letters-picked', 'eqx-trio-max', 'eqx-trio-max-door', 'eqx-trio-max-spin', 'eqx-trio-max-stool', 'eqx-trio-own-doors', 'eqx-trio-shop-his', 'eqx-trio-shop-take', 'eqx-trio-shop-two', 'eqx-trio-told-go', 'eqx-yukari-last-arrow', 'eqx-yukari-roof-arrow', 'eqx-yukari-roof-frame', 'eqx-yukari-shot-gold', 'eqx-yukari-shot-sand', 'eqx-yunjin-bridge-whole', 'eqx-yunjin-counted', 'eqx-yunjin-spring', 'eqx-yunjin-wrist', 'eqx-yunjin-wrist-hers'],
  hooks: ['eqx-supper-stayed', 'eqx-supper-mine', 'eqx-asked-hyein', 'eqx-choose-hyein', 'eqx-hill1-smiled', 'eqx-hill1-mine',
    'eqx-door-R1', 'eqx-home-R1', 'eqx-away-R1', 'eqx-watch-R1',
    // Act II (data/story-act2.js): the owed Act I doors (S1, H1), Act II's doors (S2, R2, H2), the hills' asks, the ghost
    // story heard from three people, the household ask, arrivals.
    'eqx-door-S1', 'eqx-home-S1', 'eqx-away-S1', 'eqx-watch-S1', 'eqx-door-H1', 'eqx-home-H1', 'eqx-away-H1', 'eqx-watch-H1',
    'eqx-door-S2', 'eqx-home-S2', 'eqx-away-S2', 'eqx-watch-S2', 'eqx-door-R2', 'eqx-home-R2', 'eqx-away-R2', 'eqx-watch-R2',
    'eqx-door-H2', 'eqx-home-H2', 'eqx-away-H2', 'eqx-watch-H2',
    'eqx-hill2-sat', 'eqx-hill2-mine', 'eqx-hill3-signed', 'eqx-hill3-mine', 'eqx-asked-house', 'eqx-choose-house',
    'eqx-ghost-junpei', 'eqx-ghost-minji', 'eqx-ghost-ken', 'eqx-bridge-name', 'eqx-shinjiro-back', 'eqx-lsrfm-here',
    // Romance rank 3s.
    'eqx-asked-akihiko', 'eqx-hc-stayed-night',
    // Act III (data/story-act3.js).
    'eqx-aigis-exception', 'eqx-jaehyun-told', 'eqx-asked-jaehyun', 'eqx-choose-jaehyun', 'eqx-ferry-stayed', 'eqx-ferry-mine',
    'eqx-hanne-told', 'eqx-parents-here', 'eqx-moon-stayed', 'eqx-moon-mine', 'eqx-aigis-forty', 'eqx-mothers-taken', 'eqx-saw-face',
    'eqx-face-told', 'eqx-face-kept', 'eqx-hanne-hand',
    // Rank 3s (Mrs. Oka, Hanni).
    'eqx-oka-night-stayed', 'eqx-oka-night-mine', 'eqx-asked-hanni',
    // Act IV (data/story-act4.js): route deaths (dead.<id>) and the closed true route; the doors R3 / S3 / H3; the 12/21 answer and
    // the eligibility it computes; Solar's own asks; story beats later scenes may read.
    'dead.shinjiro', 'dead.aigis', 'eqx-true-closed', 'eqx-shinji-falls', 'eqx-shinji-lived', 'eqx-water-door', 'eqx-aigis-lived', 'eqx-aigis-hand',
    'eqx-door-R3', 'eqx-home-R3', 'eqx-away-R3', 'eqx-watch-R3', 'eqx-door-S3', 'eqx-home-S3', 'eqx-away-S3', 'eqx-watch-S3',
    'eqx-door-H3', 'eqx-home-H3', 'eqx-away-H3', 'eqx-watch-H3',
    'eqx-asked-fathers', 'eqx-choose-fathers', 'eqx-xmas-oka', 'eqx-xmas-mine',
    'eqx-red-anchor-R', 'eqx-red-anchor-S', 'eqx-red-anchor-H', 'eqx-red-sees', 'eqx-red-open-R', 'eqx-red-open-S', 'eqx-red-open-H', 'eqx-red-open-E',
    'eqx-red-R', 'eqx-red-S', 'eqx-red-H', 'eqx-red-stay', 'eqx-red-equinox', 'eqx-red-bad', 'eqx-red-answered',
    'eqx-hanne-fingers', 'eqx-hanne-promised', 'eqx-hanne-reported', 'eqx-aki-word', 'eqx-lease-hand', 'eqx-fathers-down', 'eqx-fathers-moved',
    'eqx-mothers-back', 'eqx-eliz-invited', 'eqx-eliz-confessed', 'eqx-edogawa-warned', 'eqx-edogawa-dead', 'eqx-girls-left',
    'eqx-oka-revealed', 'eqx-koromaru-stood', 'eqx-theodore-dead',
    // Link ranks 1-6 (data/links/*.js; registered Nov 16 with ranks 4-6): every flag a link sets that wasn't listed. The ask
    // floors are eqx-floor-<link id> (rank 6).
    'eqx-aigis-arai', 'eqx-aigis-float', 'eqx-aigis-hyein', 'eqx-aigis-log', 'eqx-aigis-own-door', 'eqx-aigis-space',
    'eqx-aigis-useless', 'eqx-aigis-wrist', 'eqx-aki-door-come', 'eqx-aki-door-hand', 'eqx-aki-door-his', 'eqx-aki-lamp-kiss',
    'eqx-aki-letter-alone', 'eqx-aki-letter-hand', 'eqx-aki-letter-kept', 'eqx-aki-roof-dawn', 'eqx-aki-room-kiss',
    'eqx-aki-shallows-kiss', 'eqx-aki-strip', 'eqx-aki-woke', 'eqx-asked-aigis',
    'eqx-chaewon-count', 'eqx-cherry-flour-tasted', 'eqx-cherry-headcount', 'eqx-cherry-key', 'eqx-cherry-mirror',
    'eqx-danielle-list', 'eqx-eliz-cup-up', 'eqx-eliz-door-shown', 'eqx-eliz-fault-holder', 'eqx-eliz-fault-next',
    'eqx-eliz-fault-thing', 'eqx-eliz-form', 'eqx-eliz-lantern', 'eqx-eliz-pages-open', 'eqx-eliz-sundays-warned',
    'eqx-eunchae-sang', 'eqx-fc-map', 'eqx-floor-aigis', 'eqx-floor-akihiko', 'eqx-floor-cherry', 'eqx-floor-haechan',
    'eqx-floor-hanni', 'eqx-floor-hyein', 'eqx-floor-jaehyun', 'eqx-floor-jihoon', 'eqx-floor-jungwon', 'eqx-floor-junpei',
    'eqx-floor-ken-koromaru', 'eqx-floor-minji', 'eqx-floor-mitsuru', 'eqx-floor-rio-saori', 'eqx-floor-shinjiro',
    'eqx-floor-yukari', 'eqx-floor-yunjin', 'eqx-hanni-cocoa', 'eqx-hanni-count-me', 'eqx-hanni-floor', 'eqx-hanni-girls-rota',
    'eqx-hanni-looked', 'eqx-hanni-more-nights', 'eqx-hanni-page-blank', 'eqx-hanni-page-laugh', 'eqx-hanni-page-looked',
    'eqx-hanni-said-name', 'eqx-hanni-slot', 'eqx-hanni-split', 'eqx-hanni-strip-date', 'eqx-hanni-strip-mine',
    'eqx-hanni-strip-more', 'eqx-hanni-two-bells', 'eqx-hc-gap-sang', 'eqx-hc-learn-voice', 'eqx-hc-never-say', 'eqx-hc-plush',
    'eqx-hc-roof-kiss', 'eqx-hc-take-erased', 'eqx-hc-take-kept', 'eqx-hc-true-tape',
    'eqx-hyein-dress-keep', 'eqx-hyein-dress-make', 'eqx-hyein-hanni-cardigan', 'eqx-hyein-hum-asked', 'eqx-hyein-let-ring',
    'eqx-hyein-matching', 'eqx-hyein-phone-kept', 'eqx-hyein-picked-up', 'eqx-hyein-slept-over', 'eqx-hyein-two-person',
    'eqx-hyein-voicemail', 'eqx-hyein-yukata-hers', 'eqx-hyein-yukata-navy', 'eqx-hyein-yukata-red', 'eqx-jaehyun-answered',
    'eqx-jaehyun-dad-walked', 'eqx-jaehyun-knock', 'eqx-jaehyun-left-them', 'eqx-jaehyun-notebook', 'eqx-jaehyun-thread-kept',
    'eqx-jaehyun-time-solar', 'eqx-jihoon-booth-kiss', 'eqx-jihoon-dark-kiss', 'eqx-jihoon-fold-opened', 'eqx-jihoon-plush',
    'eqx-jihoon-room', 'eqx-jihoon-vest', 'eqx-jihoon-watched', 'eqx-js-house', 'eqx-junpei-dad', 'eqx-junpei-dad-dorm',
    'eqx-junpei-dad-his', 'eqx-junpei-dad-oka', 'eqx-junpei-latch', 'eqx-junpei-told-garden', 'eqx-junpei-window-mark',
    'eqx-jw-both-names', 'eqx-jw-cake-taken', 'eqx-jw-council-kiss', 'eqx-jw-floor-behind', 'eqx-jw-floor-together',
    'eqx-jw-floor-written', 'eqx-jw-form-blank', 'eqx-jw-form-both', 'eqx-jw-form-kept', 'eqx-jw-room-four', 'eqx-jw-sorry',
    'eqx-jw-summer-kiss', 'eqx-jw-summer-open', 'eqx-jw-summer-walk', 'eqx-jw-tested', 'eqx-jw-third-list', 'eqx-kazuha-rice',
    'eqx-ken-asks-shinji', 'eqx-ken-come', 'eqx-ken-for-now', 'eqx-ken-hospital', 'eqx-mark-coat', 'eqx-minji-breakfast',
    'eqx-minji-camera-back', 'eqx-minji-filmed', 'eqx-minji-held-it', 'eqx-minji-honest', 'eqx-minji-kiss',
    'eqx-minji-knob-seen', 'eqx-minji-nap', 'eqx-minji-rolling', 'eqx-minji-slipped', 'eqx-minji-stayed', 'eqx-minji-street',
    'eqx-minji-unsaid', 'eqx-minji-walked', 'eqx-mitsuru-bag', 'eqx-mitsuru-key', 'eqx-mitsuru-pending', 'eqx-mitsuru-watch',
    'eqx-oka-persimmon-mine', 'eqx-oka-persimmon-yes', 'eqx-oka-plums-mine',
    'eqx-oka-plums-yes', 'eqx-oka-spring-mine', 'eqx-oka-spring-yes', 'eqx-oka-told-shinji', 'eqx-rs-book',
    'eqx-rs-card-surnames', 'eqx-rs-rally', 'eqx-rs-snow', 'eqx-sakura-sentence', 'eqx-shinji-awning-kiss', 'eqx-shinji-egg',
    'eqx-shinji-iron-pan', 'eqx-shinji-kuroda-warned', 'eqx-shinji-roof-dawn', 'eqx-shinji-stayed-night', 'eqx-trio-phone',
    'eqx-yukari-arrow', 'eqx-yukari-frame', 'eqx-yukari-mom-home', 'eqx-yukari-mom-yes', 'eqx-yukari-turned',
    'eqx-yunjin-gate', 'eqx-yunjin-left', 'eqx-yunjin-light', 'eqx-yunjin-pulled', 'eqx-yunjin-swim', 'eqx-yunjin-table-held',
    'eqx-yunjin-table-kept', 'eqx-yunjin-table-mine', 'eqx-yunjin-ticket-held', 'eqx-yunjin-ticket-kept',
    'eqx-yunjin-ticket-torn',
    // Round 2 (Nov 16): summer arrivals' ranks 2-3 and the parents' ranks 1-3.
    'eqx-asked-chaewon', 'eqx-asked-danielle', 'eqx-asked-hateclub', 'eqx-asked-mark', 'eqx-asked-parents-hoax',
    'eqx-asked-parents-runners', 'eqx-asked-sakura', 'eqx-asked-trio', 'eqx-chaewon-rule-counted', 'eqx-chaewon-rule-twos',
    'eqx-chaewon-rule-wait', 'eqx-choose-parents-hoax', 'eqx-choose-parents-runners', 'eqx-danielle-deleted',
    'eqx-danielle-saucer', 'eqx-danielle-sent', 'eqx-danielle-video', 'eqx-eunchae-541', 'eqx-eunchae-duet',
    'eqx-eunchae-recording', 'eqx-eunchae-sent-mothers', 'eqx-eunchae-tiger-renamed', 'eqx-fc-grey', 'eqx-fc-headset',
    'eqx-hc-cousin', 'eqx-hc-strip', 'eqx-heard-solji-phone', 'eqx-jaesang-tale-skipped', 'eqx-jaesang-tale-whole',
    'eqx-js-five', 'eqx-js-plain', 'eqx-kazuha-barre', 'eqx-kazuha-salt', 'eqx-kim-ema-kept', 'eqx-kim-ema-shown',
    'eqx-kim-ema-turned', 'eqx-kim-photo', 'eqx-kimmom-told', 'eqx-mark-keys-wiped', 'eqx-mark-pick', 'eqx-mark-told',
    'eqx-ps-ate-cake', 'eqx-ps-hair-asked', 'eqx-ps-lied-deep', 'eqx-ps-pinned', 'eqx-ps-river-cakes', 'eqx-ps-scrubbed',
    'eqx-ps-seam', 'eqx-ps-told-deep', 'eqx-ps-told-h', 'eqx-ps-told-r', 'eqx-ps-told-same', 'eqx-sakura-tells-kept',
    'eqx-sakura-tells-mitsuru', 'eqx-sakura-tells-stop', 'eqx-solji-cakes-taken', 'eqx-solji-dress-green',
    'eqx-solji-dress-late', 'eqx-solji-dress-own', 'eqx-trio-flour',
    // Ranks 7-8 (Nov 17).
    'eqx-aigis-asked-first', 'eqx-aigis-counted', 'eqx-aigis-let-her', 'eqx-aigis-mend', 'eqx-aigis-wear', 'eqx-aigis-with-me',
    'eqx-aki-let-fly', 'eqx-asked-haechan', 'eqx-asked-jihoon', 'eqx-asked-rio-saori', 'eqx-cherry-counted',
    'eqx-cherry-first-bun', 'eqx-cherry-shift', 'eqx-choose-haechan', 'eqx-choose-jihoon', 'eqx-eliz-after-angry',
    'eqx-eliz-after-arm', 'eqx-eliz-after-carry', 'eqx-eliz-gift-box', 'eqx-eliz-gift-given', 'eqx-eliz-gift-globe',
    'eqx-eliz-gift-kept', 'eqx-eliz-gift-scarf', 'eqx-eliz-let-go', 'eqx-floor-ken-koromaru-seen', 'eqx-floor-mitsuru-seen',
    'eqx-floor-yukari-seen', 'eqx-hanni-board-here', 'eqx-hanni-board-hers', 'eqx-hanni-board-wiped', 'eqx-hanni-door-half',
    'eqx-hanni-door-hers', 'eqx-hanni-door-kept', 'eqx-hanni-door-promise', 'eqx-hanni-door-told', 'eqx-hanni-floor-cleared',
    'eqx-hanni-margin', 'eqx-hanni-shift', 'eqx-hanni-told-dream', 'eqx-hanni-woke', 'eqx-hc-floor-held', 'eqx-hc-floor-okay',
    'eqx-hc-his-rule', 'eqx-hc-reply-deleted', 'eqx-hc-reply-held', 'eqx-hyein-aigis-stitch', 'eqx-hyein-asked-aigis',
    'eqx-hyein-coat-home', 'eqx-hyein-cut-right', 'eqx-hyein-door-aigis', 'eqx-hyein-door-kept', 'eqx-hyein-door-told',
    'eqx-hyein-held-tape', 'eqx-hyein-other-song', 'eqx-hyein-own-voice', 'eqx-hyein-phone-solar', 'eqx-hyein-told-solji',
    'eqx-iori-sunday', 'eqx-iori-supper', 'eqx-jaehyun-floor-sat', 'eqx-jaehyun-floor-up', 'eqx-jaehyun-notebook-mom',
    'eqx-jaehyun-one-ahead', 'eqx-jaehyun-watch-dad', 'eqx-jaehyun-watch-unlinked', 'eqx-jihoon-shelf', 'eqx-junpei-bet-all',
    'eqx-junpei-bet-him', 'eqx-junpei-her-call', 'eqx-junpei-promise', 'eqx-junpei-promise-mine', 'eqx-junpei-room-go',
    'eqx-junpei-room-his', 'eqx-jw-chosen', 'eqx-jw-friend', 'eqx-jw-key-again', 'eqx-jw-key-his', 'eqx-jw-last-train',
    'eqx-jw-own-yes', 'eqx-jw-page-held', 'eqx-jw-page-three', 'eqx-jw-page-torn', 'eqx-jw-stairs', 'eqx-jw-ueda-called',
    'eqx-ken-come-used', 'eqx-ken-list-ken', 'eqx-ken-list-solar', 'eqx-ken-real-count', 'eqx-ken-stopped-count',
    'eqx-minji-floor-cleared', 'eqx-minji-floor-her', 'eqx-minji-floor-mark', 'eqx-minji-floor-off', 'eqx-minji-friend-frame',
    'eqx-minji-in-frame', 'eqx-minji-steady', 'eqx-minji-tape-jaesang', 'eqx-minji-tape-kept', 'eqx-minji-tape-mitsuru',
    'eqx-mitsuru-drawer-key', 'eqx-mitsuru-floor-hers', 'eqx-mitsuru-floor-pending', 'eqx-mitsuru-floor-signed',
    'eqx-mitsuru-noodles', 'eqx-mitsuru-stayed-up', 'eqx-oka-edogawa-asked', 'eqx-oka-name-mine', 'eqx-oka-name-yes',
    'eqx-oka-parcel', 'eqx-oka-room-mine', 'eqx-oka-room-yes', 'eqx-oka-tale-told', 'eqx-rs-names', 'eqx-rs-secret',
    'eqx-rs-theirs', 'eqx-rs-told-go', 'eqx-shinji-first-snow', 'eqx-shinji-lent-his', 'eqx-shinji-lent-no',
    'eqx-shinji-seed-kiss', 'eqx-shinji-slow-hand', 'eqx-yukari-door-held', 'eqx-yukari-door-hers', 'eqx-yukari-mom-hers',
    'eqx-yukari-mom-newyear', 'eqx-yukari-mom-spring', 'eqx-yunjin-bridge', 'eqx-yunjin-tell-held', 'eqx-yunjin-tell-mine',
    'eqx-yunjin-tell-them', 'eqx-yunjin-ticket-back', 'eqx-yunjin-wifey',
    // Round 4 (Nov 17): summer arrivals' and parents' ranks 4-6.
    'eqx-chaewon-coat-left', 'eqx-chaewon-coat-pockets', 'eqx-chaewon-coat-why', 'eqx-chaewon-over-down',
    'eqx-chaewon-over-not-ours', 'eqx-chaewon-over-noted', 'eqx-chaewon-roll', 'eqx-chaewon-self-counted',
    'eqx-chaewon-self-held', 'eqx-chaewon-self-pressed', 'eqx-chaewon-ticket', 'eqx-chaewon-ticket-hers',
    'eqx-chaewon-ticket-number', 'eqx-choose-hateclub', 'eqx-choose-trio', 'eqx-danielle-arrow-deleted',
    'eqx-danielle-arrow-hers', 'eqx-danielle-grandma-asked', 'eqx-danielle-grandma-coffee', 'eqx-danielle-grandma-listed',
    'eqx-danielle-grandma-redcap', 'eqx-danielle-held', 'eqx-danielle-list-deleted', 'eqx-danielle-list-kept',
    'eqx-danielle-list-taken', 'eqx-danielle-photo', 'eqx-danielle-photo-both', 'eqx-danielle-photo-glasses',
    'eqx-danielle-print-kept', 'eqx-danielle-print-mitsuru', 'eqx-danielle-print-torn', 'eqx-eunchae-541-covered',
    'eqx-eunchae-541-told', 'eqx-eunchae-cardigan-sent', 'eqx-eunchae-deleted', 'eqx-eunchae-floor-kept',
    'eqx-eunchae-floor-told', 'eqx-eunchae-in-picture', 'eqx-eunchae-kitchen-door', 'eqx-eunchae-oka-covered',
    'eqx-eunchae-oka-deleted', 'eqx-eunchae-oka-sent', 'eqx-eunchae-solo', 'eqx-fc-hand', 'eqx-fc-house-off',
    'eqx-fc-house-two', 'eqx-fc-only-you', 'eqx-fc-own-call', 'eqx-fc-pulled', 'eqx-fc-sorry', 'eqx-floor-chaewon',
    'eqx-floor-danielle', 'eqx-floor-eunchae', 'eqx-floor-fuuka-chenle', 'eqx-floor-hateclub', 'eqx-floor-jaemin-sunoo',
    'eqx-floor-kazuha', 'eqx-floor-mark', 'eqx-floor-sakura', 'eqx-floor-trio', 'eqx-hc-asahi-offered', 'eqx-hc-floor-left',
    'eqx-hc-floor-sat', 'eqx-hc-junkyu-line', 'eqx-hc-replied', 'eqx-jaesang-his-call', 'eqx-jaesang-take-her',
    'eqx-js-let-in', 'eqx-js-no-room', 'eqx-js-party', 'eqx-js-sang-over', 'eqx-js-sit', 'eqx-js-solar-no', 'eqx-js-sunoo-no',
    'eqx-js-unplugged', 'eqx-kazuha-arai-dark', 'eqx-kazuha-arai-hers', 'eqx-kazuha-arai-home', 'eqx-kazuha-floor-half',
    'eqx-kazuha-floor-kept', 'eqx-kazuha-floor-told', 'eqx-kazuha-nine', 'eqx-kazuha-sixth', 'eqx-kazuha-stay-up',
    'eqx-kazuha-tree-side', 'eqx-kim-letter-his', 'eqx-kim-letter-kept', 'eqx-kim-letter-where', 'eqx-kim-q-name',
    'eqx-kim-q-nana', 'eqx-kim-q-none', 'eqx-kimmom-door-promise', 'eqx-kimmom-where-soft', 'eqx-kimmom-where-told',
    'eqx-kimmom-where-written', 'eqx-mark-asked-mother', 'eqx-mark-fifth-again', 'eqx-mark-floor-his', 'eqx-mark-floor-stairs',
    'eqx-mark-floor-together', 'eqx-mark-held', 'eqx-mark-hyuck-photo', 'eqx-mark-hyuck-quiet', 'eqx-mark-hyuck-start',
    'eqx-mark-notes-kept', 'eqx-mark-pick-back', 'eqx-mark-pick-lent', 'eqx-mark-piece-koto', 'eqx-mark-piece-open',
    'eqx-mark-piece-wednesday', 'eqx-mark-sang', 'eqx-mark-told-grandma', 'eqx-mark-woke-fifth', 'eqx-mark-woke-pinch',
    'eqx-mark-woke-shake', 'eqx-ps-bare-hands', 'eqx-ps-dated-lid', 'eqx-ps-daylight', 'eqx-ps-fed', 'eqx-ps-fed-her',
    'eqx-ps-knew-voice', 'eqx-ps-leaf-ward', 'eqx-ps-let-him', 'eqx-ps-painted-door', 'eqx-ps-promised-ripe',
    'eqx-ps-taught-pins', 'eqx-ps-took-pin', 'eqx-sakura-aprons-kept', 'eqx-sakura-aprons-stairs', 'eqx-sakura-aprons-told',
    'eqx-sakura-aprons-watched', 'eqx-sakura-box-asked', 'eqx-sakura-box-bins', 'eqx-sakura-box-left',
    'eqx-sakura-called-level', 'eqx-sakura-called-loud', 'eqx-sakura-called-true', 'eqx-sakura-fill-crowd',
    'eqx-sakura-fill-look', 'eqx-sakura-fill-sheet', 'eqx-sakura-knock-answered', 'eqx-sakura-knock-erased',
    'eqx-sakura-knock-kept', 'eqx-sakura-mother-call', 'eqx-sakura-mother-guess', 'eqx-sakura-mother-sat',
    'eqx-sakura-tape-broadcast', 'eqx-sakura-tape-called', 'eqx-sakura-tape-here', 'eqx-solji-answer-mine',
    'eqx-solji-back-hand', 'eqx-solji-back-held', 'eqx-solji-back-later', 'eqx-solji-not-same', 'eqx-solji-same',
    'eqx-solji-vm-deleted', 'eqx-solji-vm-heard', 'eqx-solji-vm-hid', 'eqx-solji-vm-kept', 'eqx-solji-vm-told',
    'eqx-trio-both-names', 'eqx-trio-counted', 'eqx-trio-floor-left', 'eqx-trio-floor-taken', 'eqx-trio-solar-keeps',
    'eqx-trio-wednesdays',
    // Act V (data/story-act5.js, data/endings.js): route deaths (dead.<id>), who's kept and reached on 1/20, the Thread's strands,
    // the rope on 2/18, Christmas Eve's partner check (eqx-xc-*) and pick (xmas-<id>), the ending (eqx-end-*).
    'dead.cherry', 'dead.chaewon', 'dead.sakura', 'dead.kazuha', 'dead.eunchae', 'dead.mark', 'dead.junpei', 'eqx-iori-dead',
    'eqx-kept-cherry', 'eqx-kept-chaewon', 'eqx-kept-sakura', 'eqx-kept-kazuha', 'eqx-kept-eunchae', 'eqx-kept-mark', 'eqx-kept-yunjin',
    'eqx-kept-hyein', 'eqx-kept-jihoon', 'eqx-kept-hanni', 'eqx-kept-minji', 'eqx-kept-iori', 'eqx-kept-bunkichi',
    'eqx-reached-cherry', 'eqx-reached-chaewon', 'eqx-reached-sakura', 'eqx-reached-kazuha', 'eqx-reached-eunchae', 'eqx-reached-mark',
    'eqx-reached-yunjin', 'eqx-reached-hyein', 'eqx-reached-jihoon', 'eqx-reached-hanni', 'eqx-reached-minji', 'eqx-reached-iori',
    'eqx-reached-bunkichi', 'eqx-reach-1', 'eqx-reach-2', 'eqx-reach-3', 'eqx-reach-4', 'eqx-kept-done',
    'eqx-strand-akihiko', 'eqx-strand-shinjiro', 'eqx-strand-mitsuru', 'eqx-strand-yukari', 'eqx-strand-aigis', 'eqx-strand-junpei',
    'eqx-strand-ken-koromaru', 'eqx-strand-fuuka-chenle', 'eqx-strand-elizabeth', 'eqx-strand-rio-saori', 'eqx-strand-haechan',
    'eqx-strand-minji', 'eqx-strand-hanni', 'eqx-strand-hyein', 'eqx-strand-jaehyun', 'eqx-strand-mark', 'eqx-strand-danielle',
    'eqx-strand-jaemin-sunoo', 'eqx-strand-parents-runners', 'eqx-strand-yunjin', 'eqx-strand-jungwon', 'eqx-strand-trio',
    'eqx-strand-parents-strangers', 'eqx-strand-jihoon', 'eqx-strand-cherry', 'eqx-strand-hateclub', 'eqx-strand-parents-hoax',
    'eqx-strand-chaewon', 'eqx-strand-sakura', 'eqx-strand-kazuha', 'eqx-strand-eunchae', 'eqx-strand-unknown',
    'eqx-aki-holds', 'eqx-junpei-short', 'eqx-her-call', 'eqx-aki-let-go', 'eqx-rope-done',
    'eqx-xc-haechan', 'eqx-xc-minji', 'eqx-xc-jungwon', 'eqx-xc-jihoon', 'eqx-xc-akihiko', 'eqx-xc-shinjiro', 'eqx-xc-grave',
    'xmas-haechan', 'xmas-minji', 'xmas-jungwon', 'xmas-jihoon', 'xmas-akihiko', 'xmas-shinjiro', 'xmas-household', 'eqx-xmas-grave', 'eqx-xmas-door',
    'eqx-asked-late', 'eqx-choose-late', 'eqx-late-go', 'eqx-yunjin-staying', 'eqx-final-bet-won', 'eqx-hanne-fell', 'eqx-equinox-climbed', 'eqx-tiger-fell',
    'eqx-end-R', 'eqx-end-S', 'eqx-end-H', 'eqx-end-stay', 'eqx-end-equinox', 'eqx-end-bad',
    'eqx-tin-opened', 'eqx-names-done', 'eqx-new-year-done', 'eqx-ward-done', 'eqx-setsubun-done', 'eqx-of-his-done', 'eqx-valentine-done',
    'eqx-one-line-done', 'eqx-packing-done', 'eqx-three-phones-done', 'eqx-last-supper-done', 'eqx-steady-done', 'eqx-graduated'],
  cosmetic: ['eqx-flour-wiped', 'eqx-flour-shown', 'eqx-gw-ate', 'eqx-gw-left', 'eqx-gw-dog', 'eqx-tale-tiger',
    'eqx-shin-tin', 'eqx-mark-fifth', 'eqx-wish-home', 'eqx-wish-here', 'eqx-wish-blank', 'eqx-jihoon-roof',
    // Romance rank 3s.
    'eqx-hc-note-kept', 'eqx-aki-gate-kiss', 'eqx-shinji-pan', 'eqx-shinji-sink-kiss', 'eqx-jw-locked-door', 'eqx-jihoon-canal-kiss',
    'eqx-minji-on-tape', 'eqx-minji-turned',
    // Act III.
    'eqx-danced-left', 'eqx-wake-box', 'eqx-wheel-jungwon', 'eqx-fireworks-haechan', 'eqx-fireworks-jungwon', 'eqx-fireworks-jihoon',
    'eqx-fireworks-akihiko', 'eqx-fireworks-minji', 'eqx-fireworks-shinjiro', 'eqx-fireworks-girls', 'eqx-tin-parents', 'eqx-box-empty',
    'eqx-songpyeon-ate',
    // Non-romance rank 3s.
    'eqx-yunjin-dark',
    // Rank 3s (Mrs. Oka, Hanni).
    'eqx-oka-ate-own', 'eqx-hanni-slept',
    // Act IV.
    'eqx-looked-kitchen', 'eqx-culture-stage', 'eqx-hc-what-us', 'eqx-hc-what-lean', 'eqx-hc-what-receipts',
    // Act V.
    'eqx-wake-sat', 'eqx-wake-said', 'eqx-wake-tea', 'eqx-ny-told-tiger', 'eqx-ny-skipped-tiger', 'eqx-eliz-not-there', 'eqx-eliz-promised',
    'eqx-eliz-given', 'eqx-hanne-listened', 'eqx-hanne-invited', 'eqx-grad-lee', 'eqx-grad-kim', 'eqx-grad-all', 'eqx-grad-blank'],
  // The ending's name (Act V: data/endings.js; the flag the 3/5 finale or 12/24 set).
  endingName: f => f['eqx-end-bad'] ? 'it’s only me' : f['eqx-end-equinox'] ? 'sun and moon' : f['eqx-end-R'] ? 'the long way round'
    : f['eqx-end-S'] ? 'before the tide' : f['eqx-end-H'] ? 'a life nobody arranged' : 'here, again'
};
