/* Persona 3: Equinox · battle body placements (Nov 24 2026). Kat's size / position / hand fixes for the fighters' battle bodies,
   made on mockups/equinox-ideas/battle-sizes.html ("Copy for Claude") and pasted here. Equinox only: loaded right before
   equinox/battle/fighters.js (femc-equinox-game.html, and femc-battle.html's Equinox line), which merges each entry over its
   BODIES / D.fighterArt rows at load. Empty = no change. EQUINOX-TECH.md "Battle body sizes".

   Format, one entry per fighter id (solar, haechan, jungwon, jihoon, minji, akihiko, mitsuru, yukari, junpei, aigis, ken,
   koromaru, shinjiro, hanni, yunjin, hyein); every key optional, a missing key keeps the game's value:
     scale: 1.21          the figure's size on the field (battle.js FIGHTER_POSES, the --pz scale from the feet); replaces BODIES' scale
     x: -3                left / right shift, % of the picture box's width (+ = right; FIGHTER_SHIFT, --pdx)
     y: 2                 up / down shift, % of the picture box's height (+ = down; --pdy, a rule fighters.js adds only when set)
     hand: [0.07, 0.17]   the cast hand on sheet 1 (pose-3), [x, y] shares of the frame's canvas: where the spell charge plays
     hand2: [0.18, 0.26]  the open hand on sheet 2 (pose2-0, the support cast)
   Sheet 2 is cut onto sheet 1's canvas, so scale / x / y serve both sheets; only the hand differs per sheet.
   Example: window.EQX_BODY_PLACE = { ken: { scale: 1.02, y: 1 }, koromaru: { hand: [0.14, 0.5] } }.
   Claude's first sizing pass (Nov 24 2026; Kat fixes only what needs it). Target standing heights, Solar = 1.00 (~163 cm):
   Haechan 1.06, Jungwon 1.08, Jihoon 1.10, Akihiko 1.10, Shinjiro 1.14, Junpei 1.07, Mitsuru 1.04, Yukari 0.98, Minji 1.00,
   Hanni 0.97, Hyein 0.99, Yunjin 1.01, Aigis 1.00, Ken 0.88; Koromaru keeps his Solstice size (shoulder ~0.38 of Solar; asked ~0.42).
   Measured on pose 0 at the 1440 x 900 box (308 x 460), crown of the head (by eye: Solar's ponytail, Akihiko's spikes, Hanni's bun
   and Junpei's / Shinjiro's caps left out) to the lowest painted row, times the scale. Jungwon's and Jihoon's tall canvases fill the
   box by height, so on the 390-wide phone screen they read ~4% shorter (1.04 / 1.06). The poses' stances differ (Shinjiro crouches
   lowest), so the same height can look bigger or smaller by eye. */
window.EQX_BODY_PLACE = {
  haechan: { scale: 0.97 }, jungwon: { scale: 0.93 }, jihoon: { scale: 0.87 }, minji: { scale: 1.01 }, akihiko: { scale: 1.21 },
  mitsuru: { scale: 1.52 }, yukari: { scale: 1.18 }, junpei: { scale: 1.55 }, aigis: { scale: 1.15 }, ken: { scale: 1.19 },
  shinjiro: { scale: 1.84 }, hanni: { scale: 0.99 }, yunjin: { scale: 1.21 }, hyein: { scale: 1.37 }
};
