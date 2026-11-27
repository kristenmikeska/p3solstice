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
  "build": {
   "n": 6,
   "v": "8c3192af",
   "wh": [
    [
     66,
     515
    ],
    [
     515,
     564
    ],
    [
     442,
     443
    ],
    [
     483,
     82
    ],
    [
     176,
     153
    ],
    [
     292,
     157
    ]
   ]
  },
  "ev": {
   "n": 6,
   "v": "db9d251a",
   "wh": [
    [
     392,
     74
    ],
    [
     391,
     80
    ],
    [
     283,
     433
    ],
    [
     336,
     437
    ],
    [
     309,
     436
    ],
    [
     322,
     178
    ]
   ]
  },
  "far": {
   "h": 822,
   "v": "ddad07d4",
   "w": 1908
  },
  "floor": {
   "h": 441,
   "top": 0,
   "v": "1eaaeee7",
   "w": 1536
  },
  "mid": {
   "h": 821,
   "v": "c7ab5f40",
   "w": 1916
  },
  "near": {
   "h": 821,
   "v": "f16cd04a",
   "w": 1915
  },
  "open": {
   "h": 486,
   "n": 6,
   "v": "1a7c4e82",
   "w": 404
  },
  "prop": {
   "h": 486,
   "n": 6,
   "v": "6ac917a7",
   "w": 404
  },
  "title": {
   "h": 941,
   "v": "87e374b0",
   "w": 1672
  }
 },
 "3": {
  "build": {
   "n": 6,
   "v": "38f0b8c4",
   "wh": [
    [
     73,
     505
    ],
    [
     335,
     378
    ],
    [
     475,
     289
    ],
    [
     475,
     483
    ],
    [
     113,
     410
    ],
    [
     499,
     184
    ]
   ]
  },
  "ev": {
   "n": 6,
   "v": "3fb2abbf",
   "wh": [
    [
     198,
     466
    ],
    [
     199,
     466
    ],
    [
     478,
     381
    ],
    [
     168,
     407
    ],
    [
     447,
     114
    ],
    [
     377,
     491
    ]
   ]
  },
  "far": {
   "h": 822,
   "v": "15239b41",
   "w": 1914
  },
  "floor": {
   "h": 512,
   "top": 0,
   "v": "2d2adf38",
   "w": 1536
  },
  "mid": {
   "h": 822,
   "v": "a3f27914",
   "w": 1914
  },
  "near": {
   "h": 822,
   "v": "aab6118e",
   "w": 1914
  },
  "open": {
   "h": 514,
   "n": 6,
   "v": "247be382",
   "w": 474
  },
  "prop": {
   "h": 514,
   "n": 6,
   "v": "45eb681b",
   "w": 474
  },
  "title": {
   "h": 941,
   "v": "88fd5962",
   "w": 1672
  }
 },
 "4": {
  "build": {
   "n": 6,
   "v": "49be7683",
   "wh": [
    [
     95,
     510
    ],
    [
     321,
     351
    ],
    [
     459,
     397
    ],
    [
     473,
     469
    ],
    [
     62,
     460
    ],
    [
     530,
     187
    ]
   ]
  },
  "ev": {
   "n": 6,
   "v": "17b834b7",
   "wh": [
    [
     100,
     128
    ],
    [
     112,
     137
    ],
    [
     435,
     146
    ],
    [
     437,
     141
    ],
    [
     222,
     408
    ],
    [
     222,
     407
    ]
   ]
  },
  "far": {
   "h": 822,
   "v": "7a50c06f",
   "w": 1682
  },
  "floor": {
   "h": 513,
   "top": 0,
   "v": "def915e0",
   "w": 1536
  },
  "mid": {
   "h": 822,
   "v": "ad473b53",
   "w": 1913
  },
  "near": {
   "h": 822,
   "v": "ddd227c0",
   "w": 1913
  },
  "open": {
   "h": 428,
   "n": 6,
   "v": "bc8b0c45",
   "w": 417
  },
  "prop": {
   "h": 428,
   "n": 6,
   "v": "9bc03299",
   "w": 417
  },
  "title": {
   "h": 941,
   "v": "69a94948",
   "w": 1672
  }
 },
 "5": {
  "far": {
   "h": 822,
   "v": "767ec8f8",
   "w": 1811
  },
  "floor": {
   "h": 447,
   "top": 0,
   "v": "9d1019c9",
   "w": 1536
  }
 }
};
