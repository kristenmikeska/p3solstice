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
   Example: window.EQX_BODY_PLACE = { ken: { scale: 1.02, y: 1 }, koromaru: { hand: [0.14, 0.5] } }; */
window.EQX_BODY_PLACE = {};
