/* Persona 3: Equinox · where each side-on Well sprite stands (Nov 24 2026). Read by the walk (and by
   mockups/equinox-ideas/well-walk.html); tuned by Kat on mockups/equinox-ideas/walk-sizes.html, whose "Copy for Claude"
   gives a whole new object for this file (paste it over the {} below, bump this file's ?v= where it's loaded).

   The walk stage: 16:9, ground line at 82% of its height, Solar head-to-heel = 38% of its height (EQUINOX-ART-WIRING 38).
   A sheet's own size comes from the cutter's index (assets/femc/equinox/art/walk/index.js: canvas, ground line, head-to-heel
   per sheet, `s` per character); this file only holds Kat's corrections on top of it.

   window.EQX_WALK_PLACE = {
     "<id>": {                         character: solar, haechan, … (the fighter ids), dread (the follower), wander-<slug>
                                       (the Worn on the floors), wander-stalker
       "*":      { s, x, y, m, fps },  the whole character (every sheet)
       "<kind>": { s, x, y, m, fps }   one sheet only: walk, idle, jump, run, climb (the eq-ladder sheet), stairs, drop, sneak,
                                       hurt, scared, act, light, signal; the follower: walk, close, reach, vanish, appear, peek;
                                       Shadows: wander
     } }
     s    size, a multiplier (default 1); "*" and the sheet's multiply
     x, y nudge in % of the stage height (x = the way they face, so it flips when walking left; y down; Solar is 38 tall);
          "*" and the sheet's add up. A view that draws Solar at
          another height scales them by (Solar's height / 38).
     m    1 = the picture faces LEFT, so draw it mirrored (facing right is the rule); "*" and the sheet's flip each other
     fps  frames a second for that sheet's loop (the sheet's wins over "*"; default per kind in walk-sizes.html KIND)
   Anything left out is the default.
   First pass (Claude, Nov 24, art batch 187): the measured s put the men at Solar's height (her hair and bow add to her
   head-to-heel) and Mitsuru below Yukari, so those seven are raised by eye; Kat's sizes replace all of this. */
window.EQX_WALK_PLACE = {
  "akihiko": { "*": { "s": 1.07 } },
  "haechan": { "*": { "s": 1.07 } },
  "jihoon": { "*": { "s": 1.1 } },
  "jungwon": { "*": { "s": 1.05 } },
  "junpei": { "*": { "s": 1.06 } },
  "mitsuru": { "*": { "s": 1.13 } },
  "shinjiro": { "*": { "s": 1.08 } }
};
