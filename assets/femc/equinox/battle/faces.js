/* Persona 3: Equinox · Equinox faces in fights (Nov 22 2026, Kat: the fights still showed Solstice faces).
   Loaded only inside Equinox, after well.js and fighters.js (femc-battle.html writes it in when its parent page is Equinox), and a
   no-op otherwise, so Solstice and practice never change.
   - Every portrait battle.js draws (party cards, turn order, Fuuka's lines, results, cut-ins, the map marker) is a plain
     assets/femc/portraits/<id>/<face>.webp. For each speaker the parent's FEMC_GAME_CONFIG.faces maps to an Equinox folder
     (solar → solar-equinox …), this swaps the picture to that folder the moment battle.js puts it in the page (img src, SVG
     image href). A face that folder lacks falls back to its base mood (sad-2 → sad), then serious, neutral, the first one there
     (the parent's FEMC_PORTRAITS lists them). Outfit faces (Wardrobe looks) are left alone.
   - D.faceFocus (the crop: face centre x, eye line y, eyes-to-chin s, all % of the picture; ar = height / width) for those ids
     is replaced by the Equinox folder's, measured with Vision (tools/.femc-facebox: centre + 2.5%, top + 0.29 h, 0.67 h; the
     calibration from Solar's and Aigis's Solstice entries), checked by eye; Koromaru by hand. Re-measure when Kat remakes a
     folder's faces on a new canvas.
   - The map's room icons (battle/art/icons/room-*.webp) swap to their blood-red copies in equinox/art/icons/ (tools/equinox-icons.py). */
(function () {
  const W = window;
  let cfg = null, P = null;
  try { cfg = W.parent !== W ? W.parent.FEMC_GAME_CONFIG : W.FEMC_GAME_CONFIG; P = W.parent !== W ? W.parent.FEMC_PORTRAITS : W.FEMC_PORTRAITS; } catch (e) {}
  const D = W.FEMC_BATTLE_DATA;
  if (!D || !cfg || cfg.id !== 'equinox' || !cfg.faces) return;
  const FOCUS = {
    'aigis-equinox': { x: 48.0, y: 41.6, s: 21.2, ar: 0.996 },
    'akihiko-equinox': { x: 40.6, y: 45.3, s: 24.7, ar: 1.064 },
    'asahi-equinox': { x: 53.2, y: 40.3, s: 24.3, ar: 0.987 },
    'chenle-equinox': { x: 53.0, y: 43.3, s: 23.7, ar: 0.977 },
    'cherry-equinox': { x: 45.0, y: 43.9, s: 23.8, ar: 0.988 },
    'danielle-equinox': { x: 51.0, y: 41.4, s: 23.4, ar: 0.982 },
    'elizabeth-equinox': { x: 64.1, y: 54.3, s: 22.3, ar: 0.986 },
    'fuuka-equinox': { x: 39.3, y: 44.1, s: 22.1, ar: 1.175 },
    'haechan-equinox': { x: 54.4, y: 38.4, s: 25.1, ar: 0.967 },
    'hanni-equinox': { x: 50.5, y: 39.7, s: 21.9, ar: 1.011 },
    'hyein-equinox': { x: 45.6, y: 41.0, s: 23.2, ar: 1.005 },
    'jaehyuk-equinox': { x: 54.1, y: 42.9, s: 26.7, ar: 1.017 },
    'jaehyun-equinox': { x: 53.9, y: 39.8, s: 25.2, ar: 0.988 },
    'jaemin-equinox': { x: 52.3, y: 41.6, s: 26.6, ar: 0.988 },
    'jaesang-equinox': { x: 50.6, y: 44.0, s: 29.5, ar: 1.025 },
    'jihoon-equinox': { x: 47.2, y: 33.3, s: 20.2, ar: 0.988 },
    'jungwon-equinox': { x: 53.0, y: 41.2, s: 24.0, ar: 0.975 },
    'junpei-equinox': { x: 71.4, y: 39.9, s: 23.4, ar: 1.049 },
    'ken-equinox': { x: 48.6, y: 41.8, s: 23.0, ar: 0.991 },
    'kimdad-equinox': { x: 47.5, y: 45.1, s: 25.7, ar: 0.982 },
    'kimmom-equinox': { x: 47.7, y: 44.7, s: 27.7, ar: 0.98 },
    'koromaru-equinox': { x: 34, y: 36, s: 27, ar: 1.039 },
    'mark-equinox': { x: 59.1, y: 38.5, s: 22.8, ar: 0.996 },
    'minji-equinox': { x: 52.6, y: 39.4, s: 23.6, ar: 0.958 },
    'miseon-equinox': { x: 47.4, y: 43.0, s: 27.1, ar: 0.998 },
    'mitsuru-equinox': { x: 51.2, y: 39.7, s: 21.0, ar: 0.99 },
    'rio-equinox': { x: 52.7, y: 44.4, s: 21.9, ar: 1.109 },
    'saori-equinox': { x: 51.8, y: 37.1, s: 28.0, ar: 1.278 },
    'shinjiro-equinox': { x: 61.7, y: 47.8, s: 24.0, ar: 0.988 },
    'solar-equinox': { x: 55.5, y: 46.0, s: 23.4, ar: 1.103 },
    'solji-equinox': { x: 64.6, y: 42.3, s: 29.1, ar: 1.04 },
    'sunoo-equinox': { x: 54.1, y: 39.6, s: 25.4, ar: 0.984 },
    'taejoon-equinox': { x: 49.7, y: 45.8, s: 27.8, ar: 0.993 },
    'yukari-equinox': { x: 51.7, y: 34.9, s: 26.1, ar: 1.322 },
    'yunjin-equinox': { x: 45.4, y: 35.7, s: 20.2, ar: 1.039 }
  };
  const MAP = {};
  // Dec 22 (equinox/looks.js): Solar's Equinox looks' faces sit on her solar-equinox canvas, so they share its crop.
  Object.entries(cfg.faces).forEach(([id, dir]) => { if (!FOCUS[dir] && /^solar-eqx-/.test(dir)) FOCUS[dir] = FOCUS['solar-equinox']; if (FOCUS[dir]) MAP[id] = dir; });
  Object.entries(MAP).forEach(([id, dir]) => { D.faceFocus[id] = Object.assign({}, FOCUS[dir]); });
  const have = dir => (P && P[dir]) || null;
  const pick = (dir, face) => {
    const h = have(dir); if (!h) return face;
    return [face, String(face).replace(/-\d+$/, ''), 'serious', 'neutral', h[0]].find(k => k && h.includes(k));
  };
  const RX = /assets\/femc\/portraits\/([a-z0-9-]+)\/([a-z0-9-]+)\.webp/;
  const ICON = /assets\/femc\/battle\/art\/icons\/(room-[a-z]+\.webp)/;
  const swap = (el, attr) => {
    const v = el.getAttribute(attr); if (!v) return;
    if (ICON.test(v)) { el.setAttribute(attr, v.replace(ICON, 'assets/femc/equinox/art/icons/$1')); return; }
    const m = RX.exec(v); if (!m || !MAP[m[1]]) return;
    const dir = MAP[m[1]], nv = v.replace(RX, `assets/femc/portraits/${dir}/${pick(dir, m[2])}.webp`);
    if (nv !== v) el.setAttribute(attr, nv);
  };
  const fix = el => {
    if (el.nodeType !== 1) return;
    if (el.tagName === 'IMG') swap(el, 'src'); else if (el.tagName === 'image') swap(el, 'href');
    el.querySelectorAll?.('img[src*="portraits/"], image[href*="portraits/"], image[href*="icons/room-"]').forEach(x => swap(x, x.tagName === 'IMG' ? 'src' : 'href'));
  };
  const mo = new MutationObserver(recs => recs.forEach(r => r.type === 'attributes' ? fix(r.target) : r.addedNodes.forEach(fix)));
  const go = () => { fix(document.body); mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['src', 'href'] }); };
  if (document.body) go(); else document.addEventListener('DOMContentLoaded', go);
  W.FemcEquinoxFaces = { MAP, FOCUS };
})();
