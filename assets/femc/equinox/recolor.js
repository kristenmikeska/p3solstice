/* Persona 3: Equinox · pink → blood red at runtime (Kat, Nov 20 2026: "there's still a lot of pink in the Equinox UI and menus").
   The stylesheets are already red copies (tools/equinox-css.py), but about twenty shared scripts write Solstice's pinks
   straight into the page: inline styles (menu.js, ui.js, cosmetics.js menu-colour themes on :root, booth.js, gacha.js…),
   injected <style> blocks (sun.js, tips…) and SVG fill / stroke attributes (icons.js, looks-art.js…). This file applies the
   same colour mapping as tools/equinox-css.py (Equilux exact matches, else hue 285–345° → 354° at slightly lower lightness)
   to all of them, once on load and then to anything added or changed (MutationObserver). Loaded only by Equinox's pages
   (femc-equinox-game.html, and femc-battle.html inside an Equinox game). Canvas drawing and pictures are not touched. */
(function () {
  if (window.FemcRecolor) return;
  const EXACT = { 'ff4f9e': 'd7102c', 'ff8cc0': 'ff5a5f', 'ffd6e8': 'f6d0d2', 'fff4f9': 'f6efe9', '14070f': '0a0304', '0c0309': '070203',
    '2a0f22': '2a0509', '4a1838': '4a0a12', 'a8326f': '8f0b1f', '7a0b3e': '6e0817', 'd9a9c0': 'c9a2a5', 'ffb3d4': 'ff9a9e',
    'b0185e': 'a00d24', '3a1028': '3a0710', '1b0b15': '1b0507', 'ffb3d6': 'ff9a9e' };
  const RED = 354 / 360, H0 = 285 / 360, H1 = 345 / 360;
  function hls(r, g, b) {
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2; let h = 0, s = 0;
    if (mx !== mn) {
      const d = mx - mn; s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn);
      h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h /= 6;
    }
    return [h, l, s];
  }
  function rgb(h, l, s) {
    if (!s) return [l, l, l];
    const q = l < .5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
    const f = t => { t = (t + 1) % 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < .5 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; };
    return [f(h + 1 / 3), f(h), f(h - 1 / 3)];
  }
  const memo = new Map();
  function shift(r, g, b) {
    const k = ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);
    if (memo.has(k)) return memo.get(k);
    let out = null;
    if (EXACT[k]) out = [0, 2, 4].map(i => parseInt(EXACT[k].slice(i, i + 2), 16));
    else {
      let [h, l, s] = hls(r / 255, g / 255, b / 255);
      if (s >= .08 && h >= H0 && h <= H1) {
        s = Math.min(1, s * 1.1); if (l > .35 && l < .85) l *= .84;
        out = rgb(RED, l, s).map(v => Math.round(v * 255));
      }
    }
    memo.set(k, out); return out;
  }
  const hex2 = n => n.toString(16).padStart(2, '0');
  function colours(str) {
    if (!str || (str.indexOf('#') < 0 && str.indexOf('rgb') < 0)) return str;
    return str.replace(/#([0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})\b/g, (m, t) => {
      const full = t.length <= 4 ? t.split('').map(c => c + c).join('') : t;
      const x = shift(parseInt(full.slice(0, 2), 16), parseInt(full.slice(2, 4), 16), parseInt(full.slice(4, 6), 16));
      return x ? '#' + x.map(hex2).join('') + (full.length === 8 ? full.slice(6) : '') : m;
    }).replace(/(rgba?)\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(\s*[,)/])/g, (m, fn, a, b, c, rest) => {
      const x = shift(+a, +b, +c); return x ? `${fn}(${x[0]}, ${x[1]}, ${x[2]}${rest}` : m;
    });
  }
  const ATTRS = ['style', 'fill', 'stroke', 'stop-color', 'color', 'flood-color'];
  function fixEl(el) {
    if (el.nodeType !== 1) return;
    if (el.tagName === 'STYLE') { const t = el.textContent, n = colours(t); if (n !== t) el.textContent = n; return; }
    for (const a of ATTRS) {
      const v = el.getAttribute(a); if (!v) continue;
      const n = colours(v); if (n !== v) el.setAttribute(a, n);
    }
  }
  function fixTree(root) {
    if (!root || root.nodeType !== 1) return;
    fixEl(root);
    root.querySelectorAll('style,[style],[fill],[stroke],[stop-color],[color],[flood-color]').forEach(fixEl);
  }
  const obs = new MutationObserver(list => {
    for (const m of list) {
      if (m.type === 'attributes') fixEl(m.target);
      else if (m.type === 'characterData') { const p = m.target.parentNode; if (p && p.tagName === 'STYLE') fixEl(p); }
      else { m.addedNodes.forEach(n => n.nodeType === 1 ? fixTree(n) : (n.parentNode && n.parentNode.tagName === 'STYLE' && fixEl(n.parentNode))); }
    }
  });
  function start() {
    fixTree(document.documentElement);
    obs.observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }
  window.FemcRecolor = { colours, fixTree };
  if (document.documentElement) start(); else document.addEventListener('DOMContentLoaded', start);
})();
