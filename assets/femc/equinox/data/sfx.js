/* Persona 3: Equinox · Scene sound key (Dec 28 2026; Kat: "more sound effects during scenes like footsteps, running, some
   motion, etc."). Read by equinox/scenesfx.js; checked by tools/equinox-check-scenes.py (every `sfx` name in the data must
   be a key of `sounds`, and every file must exist as .ogg and .m4a in assets/femc/sfx/).
   A scene line `{ n, sfx: 'door-open' }` plays that sound as the line appears; `sfx: ['door-close', 'latch']` plays them one
   after another.
   files   file stem (assets/femc/sfx/<stem>.ogg / .m4a) → gain that evens out the packs' levels (worked out from each file's
           peak and loudness when they were copied in; the player multiplies it by the sound's vol, the 0.42 base and the
           game's SFX volume).
   sounds  name → { files: [stems] (one picked at random, never the same twice in a row), vol (default 1),
           seq: n (play n hits, alternating files), gap: seconds between hits, jitter: ± random seconds on each gap }.
   Steps / running: `steps-<surface>` and `run-<surface>` for wood (dorm, houses, school halls), concrete (streets, station,
   piers, stone steps), grass (shrine grounds, parks, beach), snow, carpet (socks, hotels, karaoke). Running is faster and a
   little louder.
   Sounds: Kenney's RPG Audio and Impact Sounds (CC0), assets/femc/sfx/LICENSE-kenney.txt. */
(function () {
  const files = {
    'step-wood-1': 10.64, 'step-wood-2': 8.21, 'step-wood-3': 7.37, 'step-wood-4': 11.59,
    'step-concrete-1': 5.35, 'step-concrete-2': 7.0, 'step-concrete-3': 9.75, 'step-concrete-4': 3.63,
    'step-grass-1': 5.2, 'step-grass-2': 4.64, 'step-grass-3': 7.09, 'step-grass-4': 12,
    'step-snow-1': 0.94, 'step-snow-2': 0.93, 'step-snow-3': 0.93, 'step-snow-4': 1.48,
    'step-carpet-1': 4.47, 'step-carpet-2': 1.92, 'step-carpet-3': 1.92, 'step-carpet-4': 3.1,
    'door-open-1': 0.85, 'door-open-2': 0.85, 'door-close-1': 0.8, 'door-close-2': 0.67,
    'creak-1': 1.84, 'creak-2': 1.91, 'knock-1': 3.97, 'knock-2': 4.38, 'knock-3': 3.81,
    'cloth-1': 1.44, 'cloth-2': 2.12, 'cloth-3': 2.72,
    'book-open': 3.21, 'book-close': 0.78, 'page-1': 0.85, 'page-2': 1.44, 'set-down': 0.69,
    'latch': 0.85, 'click': 1.89, 'coins': 0.85, 'bag': 3.24, 'bag-drop': 0.86,
    'glass-1': 3.28, 'glass-2': 2.12, 'metal': 1.73, 'metal-light-1': 1.75, 'metal-light-2': 1.15, 'metal-light-3': 2.07,
    'plate': 1.17, 'thud': 2.9, 'soft': 1.41, 'fall': 1.18, 'hit': 0.72, 'can': 4.0, 'tap': 5.9, 'chop': 0.83, 'pot': 0.47,
    // Dec 31 2026 (Kat: more sounds): from the same Kenney packs + Kenney Interface Sounds (CC0)
    'bell-1': 1.59, 'bell-2': 1.55, 'bell-3': 1.57, 'punch-1': 0.79, 'punch-2': 0.75, 'punch-3': 0.7, 'glass-break-1': 3.18, 'glass-break-2': 2.44, 'glass-break-3': 3.84, 'glass-clink-1': 4.27, 'glass-clink-2': 4.2, 'knife-draw-1': 12, 'knife-draw-2': 10.34, 'knife-slice-1': 0.99, 'knife-slice-2': 0.82, 'wood-slam-1': 1.9, 'wood-slam-2': 1.98, 'plank-1': 0.98, 'plank-2': 0.96, 'metal-heavy-1': 5.05, 'metal-heavy-2': 4.76, 'plate-heavy': 1.02, 'crack-1': 0.96, 'crack-2': 0.95, 'buckle': 1.42, 'handle': 1.24, 'glitch-1': 0.56, 'glitch-2': 1.1, 'glitch-3': 0.68, 'glitch-4': 0.69, 'tick-1': 12, 'tick-2': 1.57, 'chime-1': 1.74, 'chime-2': 1.79, 'chime-3': 0.84, 'switch-1': 0.95, 'switch-2': 1.09, 'bong': 1.39, 'scratch-1': 0.41, 'scratch-2': 0.39, 'drop-1': 11.37, 'drop-2': 2.26, 'pluck': 2.42, 'beep-1': 12, 'beep-2': 0.38, 'error': 0.78
  };
  const one = (f, vol) => ({ files: [].concat(f), vol: vol || 1 });
  const sounds = {
    'door-open': one(['door-open-1', 'door-open-2'], 0.9),
    'door-close': one(['door-close-1', 'door-close-2'], 0.9),
    'creak': one(['creak-1', 'creak-2'], 0.8),
    'knock': { files: ['knock-1', 'knock-2', 'knock-3'], seq: 3, gap: 0.21, jitter: 0.02, vol: 1.1 },
    'knock-2': { files: ['knock-1', 'knock-2', 'knock-3'], seq: 2, gap: 0.24, jitter: 0.02, vol: 1.1 },
    'cloth': one(['cloth-1', 'cloth-2', 'cloth-3'], 0.8),
    'book-open': one('book-open', 0.8),
    'book-close': one('book-close', 0.8),
    'page': one(['page-1', 'page-2'], 0.8),
    'set-down': one('set-down', 0.75),
    'latch': one('latch', 0.8),
    'click': one('click', 0.8),
    'coins': one('coins', 0.7),
    'bag': one('bag', 0.8),
    'bag-drop': one('bag-drop', 0.8),
    'glass': one(['glass-1', 'glass-2'], 0.7),
    'metal': one('metal', 0.8),
    'rattle': { files: ['metal-light-1', 'metal-light-2', 'metal-light-3'], seq: 7, gap: 0.07, jitter: 0.015, vol: 0.55 },
    'plate': one('plate', 0.7),
    'thud': one('thud', 0.85),
    'soft': one('soft', 0.8),
    'fall': one('fall', 0.85),
    'hit': one('hit', 0.75),
    'can': one('can', 0.75),
    'tap': one('tap', 0.7),
    'chop': { files: ['chop'], seq: 4, gap: 0.3, jitter: 0.04, vol: 0.6 },
    'pot': one('pot', 0.6),
    // Dec 31 2026 (Kat: "add lots of new sounds")
    'bell': one(['bell-1', 'bell-2', 'bell-3'], 0.7),           // shrine / temple / school bell
    'punch': one(['punch-1', 'punch-2', 'punch-3'], 0.85),      // a blow landing, a fist on a table
    'glass-break': one(['glass-break-1', 'glass-break-2', 'glass-break-3'], 0.8),
    'clink': one(['glass-clink-1', 'glass-clink-2'], 0.6),      // glasses touching, a toast, a cup on a saucer
    'knife': one(['knife-draw-1', 'knife-draw-2'], 0.7),        // a blade drawn
    'slice': one(['knife-slice-1', 'knife-slice-2'], 0.7),      // cutting, a blade through something
    'slam': one(['wood-slam-1', 'wood-slam-2'], 0.9),           // a door or lid slammed, a hand slammed down
    'plank': one(['plank-1', 'plank-2'], 0.8),                  // a board knocked, a floorboard struck
    'clang': one(['metal-heavy-1', 'metal-heavy-2'], 0.75),     // a heavy metal hit, a gate, a pipe
    'smash': one('plate-heavy', 0.8),                           // a dish or plate breaking
    'crack': one(['crack-1', 'crack-2'], 0.75),                 // stone or wood cracking
    'buckle': one('buckle', 0.7), 'handle': one('handle', 0.7),
    'glitch': one(['glitch-1', 'glitch-2', 'glitch-3', 'glitch-4'], 0.6), // something wrong, a signal breaking up
    'tick': { files: ['tick-1', 'tick-2'], seq: 4, gap: 0.5, jitter: 0.01, vol: 0.5 }, // a clock ticking
    'chime': one(['chime-1', 'chime-2', 'chime-3'], 0.6),       // a small bell, a shop door chime, a realisation
    'switch': one(['switch-1', 'switch-2'], 0.7),               // a light switch, a lamp
    'bong': one('bong', 0.6),                                   // a low clock strike
    'scratch': one(['scratch-1', 'scratch-2'], 0.6),            // pen scratching, nails on wood
    'drip': one(['drop-1', 'drop-2'], 0.55),                    // a drop of water
    'pluck': one('pluck', 0.6),                                 // a string plucked
    'beep': one(['beep-1', 'beep-2'], 0.5),                     // a phone / machine beep
    'error': one('error', 0.5)                                  // a machine refusing
  };
  ['wood', 'concrete', 'grass', 'snow', 'carpet'].forEach(s => {
    const f = [1, 2, 3, 4].map(n => `step-${s}-${n}`);
    sounds[`steps-${s}`] = { files: f, seq: 4, gap: 0.5, jitter: 0.04, vol: 0.7 };
    sounds[`run-${s}`] = { files: f, seq: 7, gap: 0.27, jitter: 0.025, vol: 0.85 };
  });
  window.FEMC_SCENE_SFX = { dir: 'assets/femc/sfx/', files, sounds };
})();
