/* Persona 3: Equinox · the Well's block layers that are cut (written by tools/equinox-walk.py, never by hand).
   Files: assets/femc/equinox/art/well-layers/eq-well-<n>-<part>.webp (EQUINOX-ART-WIRING 38 "Block layers").
   window.EQX_WELL_LAYERS = { "<block n>": {
     far / mid / near / title: { w, h, v }      native size (far tiles left-right, parallax x.25; mid x.7; near x1.3)
     floor: { w, h, top, v }                    the strip, cropped: its top surface is row `top` (on the 82% line)
     prop / open: { n, w, h, v }                prop-0..5 / open-0..5 share ONE canvas w x h, base on its bottom edge
     build / ev: { n, wh: [[w, h], ...], v }    each cell trimmed to itself
   } }   v = the source's hash (cache version). */
window.EQX_WELL_LAYERS = {
 "1": {
  "build": {
   "n": 6,
   "v": "757526bb",
   "wh": [
    [
     148,
     435
    ],
    [
     356,
     254
    ],
    [
     521,
     316
    ],
    [
     492,
     294
    ],
    [
     452,
     385
    ],
    [
     545,
     229
    ]
   ]
  },
  "far": {
   "h": 822,
   "v": "0c38534f",
   "w": 1913
  },
  "floor": {
   "h": 446,
   "top": 0,
   "v": "64f58441",
   "w": 1536
  },
  "mid": {
   "h": 866,
   "v": "73a39dda",
   "w": 1817
  },
  "near": {
   "h": 822,
   "v": "96d7c12a",
   "w": 1914
  },
  "open": {
   "h": 516,
   "n": 6,
   "v": "af9e1fba",
   "w": 460
  },
  "prop": {
   "h": 516,
   "n": 6,
   "v": "bbd56314",
   "w": 460
  },
  "title": {
   "h": 941,
   "v": "78aa2712",
   "w": 1672
  }
 },
 "2": {
  "far": {
   "h": 822,
   "v": "ddad07d4",
   "w": 1908
  }
 }
};
