/* Persona 3: Equinox · trips and special events (EQUINOX-ART-TODO 56; art batch 210, Nov 29 2026): what is cut. Written
   by tools/equinox-trip.py, never by hand. Files: assets/femc/equinox/art/trips/<trip>/*.webp (backgrounds and CGs go to
   the usual bg/ and cg/ folders and are not listed here).
   window.EQX_TRIPS = {
     fig, solarHt        walk px: Solar's Well walk fig (493, counts her naginata tip) and her head-to-heel (~470). People
                         are cut in walk px, so draw them at k = (Solar's height on stage) / fig, like walk.js
     <trip>: {
       layers: { <place>: { far: { w, h, v }   opaque, tiles left-right (Well: x.25 parallax; a corridor
                            wall right behind her: x1, as the school demo)
                            floor: { w, h, top, v } }   the strip, cropped to its topmost drawing; row `top` = the walking
                            surface (on the ground line)
       people: { <who>: { <slug>: { n, w, h, gy, ax, f, v } } }   <who>-<slug>-0..n-1, one canvas per sheet: the lowest
                         row (feet, or knees / seat when kneeling or sitting) on gy, the body centre on ax; f = the scale
                         used. Facing right: mirror for left.
     }
   }   v = the source's hash (cache version). */
window.EQX_TRIPS = {
 "fig": 493,
 "school": {
  "layers": {
   "corridor": {
    "far": {
     "h": 822,
     "v": "f5a21c21",
     "w": 1913
    },
    "floor": {
     "h": 104,
     "top": 9,
     "v": "bba290f4",
     "w": 1536
    }
   }
  },
  "people": {
   "haechan": {
    "night": {
     "ax": 150,
     "f": 0.983,
     "gy": 486,
     "h": 492,
     "n": 6,
     "v": "f3a2020e",
     "w": 287
    },
    "pillow": {
     "ax": 156,
     "f": 1.002,
     "gy": 478,
     "h": 485,
     "n": 6,
     "v": "4eee7bd1",
     "w": 519
    },
    "sneak": {
     "ax": 144,
     "f": 1.016,
     "gy": 479,
     "h": 485,
     "n": 6,
     "v": "587c490f",
     "w": 349
    },
    "walk": {
     "ax": 146,
     "f": 0.983,
     "gy": 478,
     "h": 485,
     "n": 6,
     "v": "f2060990",
     "w": 306
    }
   },
   "hanni": {
    "night": {
     "ax": 105,
     "f": 0.968,
     "gy": 441,
     "h": 448,
     "n": 6,
     "v": "ee7299a3",
     "w": 267
    },
    "pillow": {
     "ax": 134,
     "f": 0.961,
     "gy": 437,
     "h": 444,
     "n": 6,
     "v": "45c69ea8",
     "w": 439
    },
    "sneak": {
     "ax": 113,
     "f": 1.011,
     "gy": 439,
     "h": 445,
     "n": 6,
     "v": "3ac4abb3",
     "w": 259
    },
    "walk": {
     "ax": 128,
     "f": 0.921,
     "gy": 437,
     "h": 443,
     "n": 6,
     "v": "4e4d85a0",
     "w": 291
    }
   },
   "hyein": {
    "night": {
     "ax": 124,
     "f": 0.881,
     "gy": 435,
     "h": 443,
     "n": 6,
     "v": "b4d36382",
     "w": 262
    },
    "pillow": {
     "ax": 145,
     "f": 0.881,
     "gy": 426,
     "h": 435,
     "n": 6,
     "v": "e45b766f",
     "w": 455
    },
    "sneak": {
     "ax": 95,
     "f": 0.936,
     "gy": 429,
     "h": 436,
     "n": 6,
     "v": "e9323762",
     "w": 244
    },
    "walk": {
     "ax": 133,
     "f": 0.937,
     "gy": 423,
     "h": 430,
     "n": 6,
     "v": "c4ed7559",
     "w": 314
    }
   },
   "jihoon": {
    "night": {
     "ax": 136,
     "f": 1.145,
     "gy": 489,
     "h": 496,
     "n": 6,
     "v": "90ded62e",
     "w": 280
    },
    "pillow": {
     "ax": 171,
     "f": 1.135,
     "gy": 493,
     "h": 499,
     "n": 6,
     "v": "2c8472e5",
     "w": 547
    },
    "sneak": {
     "ax": 105,
     "f": 1.033,
     "gy": 475,
     "h": 482,
     "n": 6,
     "v": "d17f612f",
     "w": 274
    },
    "walk": {
     "ax": 149,
     "f": 0.998,
     "gy": 468,
     "h": 474,
     "n": 6,
     "v": "eb830dd5",
     "w": 325
    }
   },
   "jungwon": {
    "night": {
     "ax": 96,
     "f": 1.025,
     "gy": 510,
     "h": 517,
     "n": 6,
     "v": "07818870",
     "w": 257
    },
    "walk": {
     "ax": 159,
     "f": 1.142,
     "gy": 506,
     "h": 513,
     "n": 6,
     "v": "5eaf693a",
     "w": 350
    }
   },
   "minji": {
    "night": {
     "ax": 122,
     "f": 0.954,
     "gy": 450,
     "h": 456,
     "n": 6,
     "v": "8ef08f1f",
     "w": 254
    },
    "pillow": {
     "ax": 123,
     "f": 0.945,
     "gy": 441,
     "h": 447,
     "n": 6,
     "v": "70cd5778",
     "w": 424
    },
    "sneak": {
     "ax": 96,
     "f": 0.947,
     "gy": 450,
     "h": 457,
     "n": 6,
     "v": "5f4754b5",
     "w": 259
    },
    "walk": {
     "ax": 140,
     "f": 0.896,
     "gy": 440,
     "h": 446,
     "n": 6,
     "v": "cc2ed571",
     "w": 303
    }
   },
   "solar": {
    "night": {
     "ax": 118,
     "f": 0.982,
     "gy": 488,
     "h": 494,
     "n": 6,
     "v": "0962ac37",
     "w": 258
    },
    "pillow": {
     "ax": 144,
     "f": 1.064,
     "gy": 492,
     "h": 499,
     "n": 6,
     "v": "e8d065f0",
     "w": 516
    },
    "sneak": {
     "ax": 106,
     "f": 1.09,
     "gy": 491,
     "h": 498,
     "n": 6,
     "v": "ea3fba16",
     "w": 279
    },
    "walk": {
     "ax": 145,
     "f": 0.996,
     "gy": 490,
     "h": 496,
     "n": 6,
     "v": "1e1e16ea",
     "w": 341
    }
   }
  }
 },
 "solarHt": 470
};
