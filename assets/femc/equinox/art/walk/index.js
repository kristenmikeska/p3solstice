/* Persona 3: Equinox · the side-on walk sprites that are cut (Nov 24 2026). Written by the future walk cutter (EQUINOX-ART-WIRING
   38 "Cutting"; not written yet), never by hand. Empty until Kat's first sheets are cut.

   Files: assets/femc/equinox/art/walk/<id>-<kind>-<n>.webp (n = 0..5, WebP q90 with alpha), every frame of a character on ONE
   canvas size (the walk sheet's), ground line and torso centre aligned across frames.

   window.EQX_WALK_INDEX = {
     "<id>": { s,                                 head-to-heel vs Solar's, measured (Ken a little under 1, Koromaru ~.37)
       "<kind>": { n, w, h, gy, ax, fig, v } } }  n frames; w × h canvas px; gy ground line y px; ax torso centre x px;
                                                  fig head-to-heel px of frame 0 (the sheet's own, or the walk sheet's);
                                                  v cache version (the source's hash)
   Placement on top of this: assets/femc/equinox/data/walk-place.js (Kat's corrections from walk-sizes.html). */
window.EQX_WALK_INDEX = {};
