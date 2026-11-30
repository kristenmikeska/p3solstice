/* Equinox Late Night cut-aways (art batch 212, tools/equinox-ideas.py; EQUINOX-ART-WIRING 45 idea 19). Per building: the dark
   picture and its lit twin (same framing to the pixel), size, and boxes [x, y, w, h] in % of the picture: roof, then floors top
   to bottom, three rooms each, left to right (the order of the demo's B.<building>.floors). Light a room by showing the lit
   picture clipped to its box (clip-path: inset()). */
window.EQX_LATENIGHT = {
 "dorm": {
  "dark": "eq-latenight-dorm.webp",
  "lit": "eq-latenight-dorm-lit.webp",
  "w": 1672,
  "h": 941,
  "roof": [
   22.73,
   0.0,
   55.02,
   17.0
  ],
  "floors": [
   [
    [
     10.94,
     19.45,
     25.42,
     23.17
    ],
    [
     37.62,
     19.45,
     24.76,
     23.17
    ],
    [
     63.58,
     19.45,
     25.48,
     23.17
    ]
   ],
   [
    [
     10.94,
     44.63,
     25.42,
     22.53
    ],
    [
     37.62,
     44.63,
     24.76,
     22.53
    ],
    [
     63.58,
     44.63,
     25.48,
     22.53
    ]
   ],
   [
    [
     10.94,
     69.29,
     25.42,
     26.46
    ],
    [
     37.62,
     69.29,
     24.76,
     26.46
    ],
    [
     63.58,
     69.29,
     25.48,
     26.46
    ]
   ]
  ]
 },
 "guesthouse": {
  "dark": "eq-latenight-guesthouse.webp",
  "lit": "eq-latenight-guesthouse-lit.webp",
  "w": 1672,
  "h": 941,
  "roof": [
   7.18,
   0.0,
   85.83,
   11.16
  ],
  "floors": [
   [
    [
     5.98,
     17.85,
     28.47,
     23.38
    ],
    [
     35.53,
     17.85,
     28.23,
     23.38
    ],
    [
     64.71,
     17.85,
     29.31,
     23.38
    ]
   ],
   [
    [
     5.98,
     42.93,
     28.47,
     22.74
    ],
    [
     35.53,
     42.93,
     28.23,
     22.74
    ],
    [
     64.71,
     42.93,
     29.31,
     22.74
    ]
   ],
   [
    [
     5.98,
     67.59,
     28.47,
     28.27
    ],
    [
     35.53,
     67.59,
     28.23,
     28.27
    ],
    [
     64.71,
     67.59,
     29.31,
     28.27
    ]
   ]
  ]
 }
};
