/* Per-character portrait size, so faces come out the same size in scenes even though the source art is framed
   differently. 1 = default; below 1 shows the character smaller, above 1 bigger. Calibrated by eye from each
   neutral portrait's eye-to-chin height in a real scene. Adjust a number if someone still looks too big or small. */
window.FEMC_PORTRAIT_SCALE = {
  cosmo: 1.08,
  'nana-hoax': 1.12, // Nana, 60 lb Samoyed (art batch 145); a touch bigger than the huskies
  'nana-equinox': 1.02, // Nana's Equinox faces (Dec 29 2026): same-scale sheet cut; eye spacing / eye-to-nose matched to nana-hoax's head (1.12)
  ikutsuki: 0.82,
  ada: 1.1,
  aerith: 0.97,
  aigis: 1.0,
  akihiko: 1.05,
  ana: 0.97,
  ann: 0.97,
  asahi: 1.0,
  ashley: 0.91,
  astarion: 0.97,
  ayane: 0.91,
  cazador: 0.85,
  chenle: 1.2,
  cherry: 0.9,
  cloud: 1.17,
  danielle: 0.95,
  elizabeth: 0.98,
  ethan: 0.92,
  evelyn: 1.2,
  futaba: 1.12,
  fuuka: 1.08,
  haechan: 0.95,
  hanni: 0.9,
  haru: 1.1,
  heeseung: 1.0,
  hina: 0.97,
  hyein: 0.95,
  hyunsuk: 1.1,
  ignis: 1.03,
  jaehyuk: 1.0,
  jaehyun: 1.0,
  jaemin: 1.1,
  jake: 1.0,
  jay: 0.95,
  jihoon: 1.05,
  jungwon: 0.98, // batch 51: Kat's revised set is a closer bust; eyes level with Haechan's, face a touch bigger than the old set
  junkyu: 1.0,
  junpei: 0.97,
  karlach: 1.03,
  kasumi: 0.88,
  kat: 0.9,
  koromaru: 1.1,
  kuromi: 0.91,
  leon: 0.87,
  makoto: 0.91,
  mark: 0.95,
  maruki: 0.9,
  merchant: 1.19,
  minji: 0.9,
  mitsuru: 0.96,
  mymelody: 1.1,
  niki: 1.08,
  noctis: 0.91,
  prompto: 1.09,
  rio: 0.97,
  ryuji: 1.19,
  saori: 1.1,
  shadowheart: 0.97,
  shiho: 1.07,
  shinjiro: 1.1,
  solar: 0.97,
  'solar-runners': 0.86, // batch 95: Kat's realistic Runners set
  'sakura-runners': 0.74, // batch 96: Kat's realistic remake
  'eunchae-runners': 0.74, // batch 96: Kat's realistic remake
  'kazuha-runners': 0.86, // batch 95: Kat's realistic Runners set
  'chaewon-runners': 0.78, // batch 96: Kat's realistic remake
  doyoung: 1.05, // his sheet was drawn to the chest; cut to head and shoulders
  haerin: 0.93, // batch 89: her casual sheet (the default); eyes level with her Regionals face
  jeno: 0.97,
  olivia: 0.85, // batch 89: her casual sheet (the default); eyes level with her Regionals face
  'chaewon-hoax': 0.78, // batch 100: Kat's realistic HOAX remake
  'eunchae-hoax': 0.84, // batch 100: Kat's realistic HOAX remake
  'kazuha-hoax': 0.84, // batch 100: Kat's realistic HOAX remake
  'lee-appa': 0.9,
  'lee-eomma': 0.9,
  'haechan-runners': 0.8, // batch 98: Kat's realistic remake, eyes-to-chin matched to the cast
  'jaesang-runners': 0.8, // batch 98: Solar's Runners dad (the Runners faces map: dad)
  'solji-runners': 0.78, // batch 98: Solar's Runners mom (the Runners faces map: mom)
  'jisung-runners': 0.8, // batch 99: Kat's realistic Runners set
  'renjun-runners': 0.8, // batch 99: Kat's realistic Runners set
  'yerim-runners': 0.8, // batch 99: Kat's realistic Runners set
  'mark-runners': 0.892, // batch 96: Kat's realistic remake; Nov 3: canvas carried 44 px lower from her expanded sheet (0.82 x 546/502, same head size)
  'minji-runners': 0.86, // batch 95: Kat's realistic Runners set, eyes-to-chin matched to Haechan's
  'hanni-runners': 0.83, // batch 95: Kat's realistic Runners set, eyes-to-chin matched to Haechan's
  'hyein-runners': 0.8, // batch 95: Kat's realistic Runners set, eyes-to-chin matched to Haechan's
  'danielle-runners': 0.76, // batch 97: Kat's remake, eyes-to-chin matched to Haechan's
  'jaemin-runners': 0.82, // batch 95: Kat's realistic Runners set, eyes-to-chin matched to Haechan's
  'doyoung-runners': 0.76, // batch 97: Kat's remake, eyes-to-chin matched to Haechan's
  'olivia-runners': 0.83, // batch 95: Kat's realistic Runners set, eyes-to-chin matched to Haechan's
  'haerin-runners': 0.8, // batch 95: Kat's realistic Runners set, eyes-to-chin matched to Haechan's
  'chenle-runners': 0.851, // batch 96: Kat's realistic set, eyes-to-chin matched to Haechan's; Nov 3: canvas carried 33 px lower from her expanded sheet (0.8 x 546/513, same head size)
  'jaehyun-runners': 0.76, // batch 97: Kat's remake, eyes-to-chin matched to Haechan's
  'jeno-runners': 0.8, // batch 97: Kat's remake, eyes-to-chin matched to Haechan's
  // batch 87: Runners event outfits (world.js eventFaces); eyes level with each one's usual face in Runners (Vision eye
  // landmarks, neutral / happy / serious averaged)
  'solar-runners-holiday': 0.88, // batch 102: Kat's realistic Runners outfit
  'haechan-runners-holiday': 0.86, // batch 102: Kat's realistic Runners outfit
  'hanni-runners-holiday': 0.84, // batch 102: Kat's realistic Runners outfit
  'hyein-runners-holiday': 0.84, // batch 102: Kat's realistic Runners outfit
  'minji-runners-holiday': 0.84, // batch 102: Kat's realistic Runners outfit
  'mark-runners-holiday': 0.86, // batch 102: Kat's realistic Runners outfit
  'jaehyun-runners-holiday': 0.9, // batch 102: Kat's realistic Runners outfit
  'solar-runners-regionals': 0.88, // batch 102: Kat's realistic Runners outfit
  'minji-runners-regionals': 0.77, // batch 102: Kat's realistic Runners outfit
  // batch 100: Kat's realistic HOAX set (casual + Hanlim uniform via world.js placeFaces), eyes-to-chin matched to haechan-runners
  'solar-hoax': 0.78,
  'solar-hoax-school': 0.78,
  'jungwon-hoax': 0.8,
  'jungwon-hoax-school': 0.86,
  'jihoon-hoax': 0.83,
  'jihoon-hoax-school': 0.83,
  'cherry-hoax': 0.85,
  'cherry-hoax-school': 0.85,
  'asahi-hoax': 0.9,
  'asahi-hoax-school': 0.93,
  'hyunsuk-hoax': 0.86,
  'hyunsuk-hoax-school': 0.86,
  'jaehyuk-hoax': 0.93,
  'jaehyuk-hoax-school': 0.95,
  'junkyu-hoax': 0.86,
  'junkyu-hoax-school': 0.86,
  'heeseung-hoax': 0.9,
  'jay-hoax': 0.83,
  'niki-hoax': 0.8,
  'sunghoon-hoax': 0.83,
  'jake-hoax': 0.86,
  'sunoo-hoax': 0.83,
  'sakura-hoax': 0.81,
  'kim-mom': 0.81,
  'kim-dad': 0.86,
  // batch 101: Kat's realistic Strangers set + the household, Halmeoni and Hayoon; eyes-to-chin matched to haechan-runners
  'solar-strangers': 0.84,
  'haechan-strangers': 0.77,
  'jungwon-strangers': 0.83,
  'chaewon-strangers': 0.8,
  'eunchae-strangers': 0.8,
  'kazuha-strangers': 0.8,
  'sakura-strangers': 0.8,
  'jay-strangers': 0.8,
  'niki-strangers': 0.77,
  'sunghoon-strangers': 0.77,
  'taesang-strangers': 0.8,
  'miyeon-strangers': 0.77,
  'yunjin-strangers': 0.88,
  'mrsbang-strangers': 0.77,
  'mroh-strangers': 0.9,
  'auntsong-strangers': 0.84,
  'pyo-strangers': 0.9,
  'seo-strangers': 0.84,
  'minseok-strangers': 0.8,
  'hyesun-strangers': 0.8,
  'halmeoni-hoax': 0.8,
  'hayoon-hoax': 0.8,
  'jisung-runners-holiday': 0.93, // batch 102: Kat's realistic Runners outfit
  'chaewon-strangers-daeboreum': 0.77, // batch 103: Kat's realistic Daeboreum outfit
  'kazuha-strangers-daeboreum': 0.8, // batch 103: Kat's realistic Daeboreum outfit
  // batch 89: Olivia's and Haerin's old faces are their Regionals jerseys (Kat); their casual sheets are the default now
  'olivia-runners-regionals': 0.8, // batch 102: Kat's realistic Runners outfit
  'haerin-runners-regionals': 0.8, // batch 102: Kat's realistic Runners outfit
  // batch 90: the late event-outfit sheets (eyes level with each one's usual face in that world; Chenle and Jaemin with their drop;
  // Akihiko by eye since Vision finds no face on his art)
  'chenle-runners-holiday': 0.9, // batch 102: Kat's realistic Runners outfit
  'chenle-runners-regionals': 0.9, // batch 102: Kat's realistic Runners outfit
  'danielle-runners-holiday': 0.77, // batch 102: Kat's realistic Runners outfit
  'jaemin-runners-holiday': 0.83, // batch 102: Kat's realistic Runners outfit
  'solar-strangers-daeboreum': 0.8, // batch 103: Kat's realistic Daeboreum outfit
  'haechan-strangers-daeboreum': 0.77, // batch 103: Kat's realistic Daeboreum outfit
  'jungwon-strangers-daeboreum': 0.83, // batch 103: Kat's realistic Daeboreum outfit
  'yunjin-strangers-daeboreum': 0.8, // batch 103: Kat's realistic Daeboreum outfit
  'solar-stay-hanami': 0.98,
  'akihiko-stay-hanami': 1.13,
  // Oct 31 2026: Kat's hanami sheets, sized like each one's year face (fine-tune in the placement review)
  'yukari-stay-hanami': 1.04,
  'junpei-stay-hanami': 0.97,
  'mitsuru-stay-hanami': 0.96,
  'fuuka-stay-hanami': 1.08,
  // Nov 1 2026 (art batch 129): seasonal S.E.E.S. faces, each matched to its year face's head (core.js seasonFace)
  'haechan-equinox': 1.115, // Equinox: Kat's eight Equinox faces (Nov 15), face matched to his base portrait's size and height
  'solar-equinox': 1.131, // Equinox art batch 1: her Equinox look, cut onto Solar's own canvas (femc-skin-portraits.py)
  mrsoka: 1.089, // Equinox art batch 2: Mrs. Oka (speaker id mrsoka; Solstice's 'oka' is someone else), face height matched to the anime cast (Solar, Aigis, Oka)
  // Equinox art batch 3 (Nov 15): Personaverse faces from Kat's sheets; scale x Vision face height (x Kat's size where one is
  // inherited) ~0.40 for the women (Solar) and ~0.43 for the men (between Solar and Haechan)
  chaewon: 1.101, sakura: 1.086, kazuha: 1.03, eunchae: 1.134, theodore: 1.495, 'elizabeth-equinox': 1.099,
  'jaesang-equinox': 0.981, 'solji-equinox': 0.97, 'taejoon-equinox': 0.974, 'miseon-equinox': 0.942, 'kimdad-equinox': 1.015, 'kimmom-equinox': 0.938,
  // Equinox art batch 4 (Nov 16): Kat's Personaverse faces, each on its Solstice canvas at its Solstice size (Fuuka's canvas widened to 800)
  'aigis-equinox': 0.984, 'akihiko-equinox': 1.091, 'hanni-equinox': 1.124, 'hyein-equinox': 1.136, 'jungwon-equinox': 1.014, 'ken-equinox': 0.984, 'koromaru-equinox': 0.999, 'minji-equinox': 0.997, 'shinjiro-equinox': 1.084, 'yunjin-equinox': 1.029, 'fuuka-equinox': 1.18, 'jihoon-equinox': 0.972, 'mitsuru-equinox': 1.113, 'yukari-equinox': 1.121, 'junpei-equinox': 0.978,
  'cherry-equinox': 1.02, 'jaemin-equinox': 0.992, 'asahi-equinox': 1.165, 'jaehyuk-equinox': 1.013, 'danielle-equinox': 1.087, 'sunoo-equinox': 0.91, 'rio-equinox': 1.112, 'saori-equinox': 1.105, 'junkyu-equinox': 1.071, 'hyunsuk-equinox': 1.196, // Dec 18: from eq-junkyu / eq-hyunsuk-portraits // Nov 20: Equinox remakes, sized like their Solstice faces
  // Equinox art batch 16 (Nov 23): Kat's sheets on their Solstice canvases grown to hold each whole picture (scale x new / old height)
  'jay-equinox': 1.086, 'sunghoon-equinox': 1.069, 'niki-equinox': 1.116,
  // Equinox art 98-99 (Dec 28, the Dec 23 audit): side characters' faces (sheet-alpha + femc-portraits.py --same-scale; singles
  // through femc-portraits.py), scale x Vision face height / canvas height ~0.43 men, 0.40 women, smaller for the child. Ids that
  // Solstice also speaks with get -equinox folders + config.js faces, so Solstice is unchanged.
  mriori: 1.181, goto: 1.308, arai: 1.017, 'fisherman-equinox': 1.395, 'hayashi-equinox': 0.989, kuroda: 1.216, nozomi: 0.982,
  therapist: 1.092, 'nurse-equinox': 1.098, stallkeeper: 1.025, ichijo: 1.135, 'ishida-equinox': 0.949,
  'hirata-equinox': 1.054, 'hana-equinox': 1.4, 'sakamoto-equinox': 1.229, jbgray: 1.164, jbtomoe: 1.247, 'doi-equinox': 1.127,
  jbarima: 1.068, 'saeki-equinox': 1.232, jbkaito: 1.299, 'fujii-equinox': 1.193, jbryo: 1.098, jbsayo: 1.217,
  // 98M-P: Equinox remakes on their Solstice canvases grown to hold each whole picture (scale x new / old height)
  'edogawa-equinox': 0.882, 'mitsuko-equinox': 0.834, 'bunkichi-equinox': 0.822, 'tanabe-equinox': 0.705,
  'jaehyun-equinox': 0.989, 'mark-equinox': 1.095, 'chenle-equinox': 1.047, // Chenle's canvas cut at his bust (837 -> 712 tall), scale lowered to keep his face size
  'solar-summer': 0.96,
  'solar-winter': 0.99,
  'akihiko-summer': 1.05,
  'akihiko-winter': 0.98,
  'yukari-summer': 1.15,
  'yukari-winter': 1.02,
  'junpei-summer': 0.87,
  'junpei-winter': 0.81,
  'mitsuru-summer': 0.91,
  'mitsuru-winter': 0.95,
  'fuuka-summer': 0.88,
  'fuuka-winter': 0.94,
  'ken-summer': 0.93,
  'ken-winter': 0.97,
  sunghoon: 0.95,
  sunoo: 1.0,
  tifa: 1.03,
  wanda: 0.92,
  wren: 0.95,
  yukari: 1.04,
  yunjin: 1.0,
  // the regulars (batch 37; their art is framed closer than the cast's)
  bunkichi: 0.82,
  chhinata: 0.8,
  chkagami: 0.84,
  chokuda: 0.84,
  chyuu: 0.8,
  hgdaisuke: 0.85,
  hggotou: 0.78,
  hgmaster: 0.75,
  kenta: 0.95,
  mitsuko: 0.8,
  okada: 0.95,
  // batch 40: the rest of the regulars and the three teachers (sized by eye-to-chin against Fuuka, Junpei and batch 37)
  aoi: 0.86,
  caretaker: 0.8,
  chiba: 0.82,
  classmate: 0.82,
  clerk: 0.77,
  cook: 0.74,
  daichi: 0.82,
  edogawa: 0.82,
  ekoda: 0.76,
  gen: 0.79,
  hayato: 0.85,
  hoshino: 0.8,
  kbhattori: 0.74,
  kbono: 0.78,
  kenji: 0.78,
  kousuke: 0.76,
  kubo: 0.82,
  kuga: 0.82,
  maeda: 0.82,
  maki: 0.82,
  manager: 0.74,
  mika: 0.8,
  mori: 0.8,
  natsuki: 0.82,
  nephew: 0.71,
  nishi: 0.83,
  oka: 0.78,
  ono: 0.88,
  ota: 0.82,
  regular: 0.76,
  ryoko: 0.79,
  salaryman: 0.77,
  shiori: 0.82,
  shota: 0.8,
  sonoda: 0.82,
  tanabe: 0.81,
  tsuji: 0.82,
  ueda: 0.82,
  yuzu: 0.81,
  // Oct 31 2026: Kat's realistic HOAX holiday sheets, sized like each one's everyday HOAX face (same framing)
  'solar-hoax-christmas': 0.78,
  'jungwon-hoax-christmas': 0.8,
  'jihoon-hoax-christmas': 0.83,
  'cherry-hoax-christmas': 0.85,
  'kazuha-hoax-christmas': 0.84,
  'solar-hoax-party': 0.78,
  'jungwon-hoax-party': 0.8,
  'jihoon-hoax-party': 0.83,
  'cherry-hoax-party': 0.85,
  'solar-hoax-newyear': 0.78,
  'jungwon-hoax-newyear': 0.8,
  'jihoon-hoax-newyear': 0.83,
  'cherry-hoax-newyear': 0.85,
  'halmeoni-hoax-newyear': 0.8,
  'heeseung-hoax-newyear': 0.9,
  'jake-hoax-newyear': 0.86,
  'jay-hoax-newyear': 0.83,
  'niki-hoax-newyear': 0.8,
  'sunghoon-hoax-newyear': 0.83,
  'sunoo-hoax-newyear': 0.83,
  'solar-runners-xmas': 0.94, // Nov 8: Kat's realistic sheet, sized by face height to the cast
  'solar-runners-reception': 0.82, // Nov 8: Kat's realistic sheet, sized by face height to the cast
  'marco-runners': 1.03, // Nov 8: Kat's realistic sheet, sized by face height to the cast
  'mrskwon-runners': 0.94, // Nov 8: Kat's realistic sheet, sized by face height to the cast
  'mrkwon-runners': 0.97, // Nov 8: Kat's realistic sheet, sized by face height to the cast
  'han-runners': 0.99, // Nov 8: Kat's realistic sheet, sized by face height to the cast
  'mrsoh-runners': 1.02, // Nov 8: Kat's realistic sheet, sized by face height to the cast
  'chungha-runners': 1.01, // Nov 8: Kat's realistic sheet, sized by face height to the cast
  'grace-runners': 1.05, // Nov 8: Kat's realistic sheet, sized by face height to the cast
  'sophie-runners': 1.02, // Nov 8: Kat's realistic sheet, sized by face height to the cast
  'bree-runners': 1.08, // Nov 8: Kat's realistic sheet, sized by face height to the cast
  'kai-runners': 1.15, // Nov 8: Kat's realistic sheet, sized by face height to the cast
  'dohyun-hoax': 1.05, // Nov 8: Kat's realistic sheet, sized by face height to the cast
  'yuna-hoax': 0.99, // Nov 8: Kat's realistic sheet, sized by face height to the cast
  'seoyeon-hoax': 1.1, // Nov 8: Kat's realistic sheet, sized by face height to the cast
  'minho-hoax': 1.16, // Nov 8: Kat's realistic sheet, sized by face height to the cast
  'jwmom-hoax': 1.02, // Nov 8: Kat's realistic sheet, sized by face height to the cast
  'dokyun-strangers': 1.09, // Nov 12: Kat's realistic sheet, head matched to Appa's (taesang-strangers)
  'madamkang-strangers': 1.03, // Nov 12: Kat's realistic sheet, head matched to Eomma's (miyeon-strangers)
};

/* Per-character drop: moves a portrait down by this share of its height, cropping the bottom (Kat, 2026-10-25). */
window.FEMC_PORTRAIT_DROP = { fuuka: 0.08, jaemin: 0.08, chenle: 0.14 }; // jungwon's 0.1 was for the old set (batch 51)

/* Bump when portrait images change, so browsers fetch the new faces. */
window.FEMC_PORTRAIT_V = 64; // 64: Jihoon's and Yunjin's Equinox twelve faces from the new remake sheets on fresh canvases; scale, face centre and y nudge set so the head keeps its size and spot (Dec 31). 63: Solar's Equinox second six re-cut from the new SOLAR-R2 sheet (softer tender), same 899 x 992 canvas (Dec 31). 62: Ken's Equinox second six (angry, crying, laughing, smirk, scared, tender, EQUINOX-ART-TODO 104C, Dec 30). 61: Minji's Equinox first six extended the same way (Dec 30). 60: extended busts, more drawn body below (Hyein and Jungwon second six, Haechan, Hanni v3 six, Yunjin first six; same canvases, Dec 30). 59: Nana's Equinox faces (portraits/nana-equinox, Dec 29). 58: Jihoon's Equinox second six (angry, crying, laughing, smirk, scared, tender) from Kat's remake sheet, on his first six's canvas (Dec 29). 57: Solar's Equinox second six (angry, crying, laughing, smirk, scared, tender) from Kat's remake sheet, on her first six's canvas (Dec 29). 56: Hanni's Equinox second six (angry, crying, laughing, smirk, scared, tender) from Kat's remake sheet, lined up with her v3 six (Dec 29). 55: Equinox mains' busts: smeared bottom rows replaced (Dec 28; Mitsuru/Shinjiro/Yunjin extras take the neutral's body, the rest fade out at the real end). 54: Hanni's Equinox faces remade again (Dec 28, Kat's remake-v3 sheet, same canvas). 53: Equinox art 98-101 (Dec 28): side characters' faces, job faces, the mains' six extra faces. 52: Hanni's and Hyein's Equinox faces remade (Nov 27, Kat's remake-v2 sheets, same canvases). 51: Yunjin's Equinox faces remade (Nov 27, same canvas). 50: Jungwon's and Solar's Equinox faces remade (Nov 26, Kat's v2 / revised sheets, same canvases). 49: Haechan's Equinox faces remade again (Nov 23, same canvas). 48: Jaehyuk (Equinox). 47: Akihiko's remake, Jaemin and Asahi (Equinox). 46: every Equinox face re-cut whole (tools/femc-uncrop.py). 45: Nov 20 faces re-cut whole (no cropping; Kat trims on the placement page). 44: Danielle, Rio, Saori (Equinox) heads no longer cut off. 43: Haechan's remake sheet. 42: 42: Nov 20 remakes (Solar, Haechan, Yukari, Theodore, Minji; new Danielle, Sunoo, Rio, Saori Equinox faces). // 41: Elizabeth (Equinox) shoulders back. // 39-40: Equinox heads no longer cut off (Solar, Haechan, Hanni, Hyein, Yunjin, then Minji, Jungwon, Yukari, Akihiko, Fuuka; taller canvases, scale bumped to match). 38: Equinox art batch 7 (Yunjin's remade Equinox faces). 37: Equinox art batch 4 (Solar's remade faces, Theodore's and Elizabeth's recuts; same file names). 36: Haechan's restyled Equinox faces
