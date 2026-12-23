/* Persona 3: Equinox · section 71's battle art (art batch 246, Dec 13 2026; EQUINOX-ART-TODO 71, EQUINOX-TECH.md "Section 71's
   battle art"). femc-battle.html writes this file in only inside an Equinox game, right after battle/art/revamp/index.js
   (window.EQX_REVAMP, cut by tools/equinox-battle-ui.py skill strike cards theurgy finish); a no-op unless FEMC_GAME_CONFIG.id is
   'equinox' and that index is there, so Solstice and practice never change. It registers Kat's Equinox pieces where battle.js
   already looks for a fighter's art (every one of them is an equinox/ path, so battle.js solArt never hides it):
   - "1 MORE!" eye strips and entrance cards: D.fighterArt.onemore / .entrance { who: path } (battle.js eqxLooks puts them into
     LOOKS for a fighter in their own clothes; a worn look's own art still wins).
   - Theurgy: each returning fighter's theurgy gets layers { bg (the shared sky), persona (where drawn: not Akihiko, Shinjiro or
     Ken), char } on the 16:9 cut-in canvas, focus = the face on it, and sheet = their Equinox strike sheet (three panels, played
     like Hanni's). Persona forms (Solar's) get the sky and Solar only (the Persona layer is her base Persona) and the same sheet.
     The Solstice still / clip are already dropped by battle.js scrubTh. Hanni, Yunjin and Hyein keep their own (drawn for
     Equinox, wired Nov 19).
   - Skill effects: every Equinox sheet (index.skill: elements, -heavy, -<who> signatures, heals, buffs, Hama / Mudo, ailments)
     replaces fx.js's sheet of the same name through window.FEMC_FX_ART (entries with src, blend source-over: solid art on
     transparent, not light on black; spark = the impact sparks' colour). fx/index.js assigns FEMC_FX_ART after this file runs,
     so a setter merges them in whenever it is assigned. Solstice's <element>-crit sheets are dropped for every element that has
     an Equinox base sheet (a crit would otherwise pick the glowing Solstice one first). Solstice sheets with no Equinox one stay
     (base light, shatter, theurgy-burst, crit / weak, the All-Out cloud, outfit themes).
   - The finish (demo 166 take F, Kat's pick Dec 19 2026; replaced the 71A calling-card finish): window.FemcEqxFinish
     { has(mid), srcs(mid), play(o) }, called by battle.js allOutSequence after its cloud (Equinox shows no finish card of its
     own). A black-and-red wipe, then the card in layers: the dark pinstriped plate with the clock ring (Kat's hands snap to
     midnight and toll), her red slash, cracked glass and the red thread; the fighter's cut-out (finish/<id>.webp) slams in
     (fighters listed in ANIM animate: finish/anim/<id>-1..5.webp, wind-up, swing, landing, then a breathing crossfade, and the
     card holds ~3.7 s); ink, blood, shards, the thrown calling card and the thread whip; the fighter's finish line word by
     word in cut-out letters in the left third; then a bone slash and the card splits in two into the hits. ~2.4-4.2 s at 1x.
     Rush or cut-ins Off: the same card, shorter, still frame. Reduced motion: frame 3 only, the card fades in and out.
     Performance: no shake, drop shadows or ink. Reduce flashes: no flash. Battle speed divides every beat (CSS and JS).
   Debug: window.__eqxBattleArt.state(), .finish(mid) (plays the finish over the page). */
(function () {
  'use strict';
  const W = window;
  let cfg = W.FEMC_GAME_CONFIG;
  try { if (!cfg && W.parent !== W) cfg = W.parent.FEMC_GAME_CONFIG; } catch (e) {}
  const D = W.FEMC_BATTLE_DATA, R = W.EQX_REVAMP;
  if (!D || !R || !cfg || cfg.id !== 'equinox' || W.FemcEqxFinish) return;
  const BASE = 'assets/femc/equinox/battle/art/revamp/', V = '?v=' + (R.v || 1);
  const src = p => BASE + p + V;
  const FA = D.fighterArt = D.fighterArt || {};

  /* ── 1 MORE strips and entrance cards ── */
  // Equinox Act VI (fighters-act6.js EQX_ART_ALIAS, read once: the battle frame loads fresh for every fight): on an Act VI save
  // Solar's and Yunjin's awakened art stands in for theirs (strips, cards, Theurgy, strike sheets, finish); else the id itself.
  // Dec 22 (equinox/looks.js): EQX_LOOK_ALIAS = that plus Solar's worn Equinox look (solar-<look>, -red in the Red Hour dress);
  // R.lookBase maps a -red key to its look for pieces with no red copy (the entrance card), R.lookOwner a look to its fighter.
  const ALIAS = W.EQX_LOOK_ALIAS || W.EQX_ART_ALIAS || {}, AL = w => (ALIAS[w] && (R.fighters || {})[ALIAS[w]] ? ALIAS[w] : w);
  const LB = R.lookBase || {}, LO = R.lookOwner || {};
  const A6 = W.FemcEqxAct6;
  FA.onemore = {}; FA.entrance = {};
  Object.keys(R.onemore || {}).forEach(w => { FA.onemore[w] = src('onemore/' + w + '.webp'); });
  Object.keys(R.entrance || {}).forEach(w => { FA.entrance[w] = src('entrance/' + w + '.webp'); });
  Object.keys(ALIAS).forEach(w => { const a = ALIAS[w], b = LB[a]; if ((R.onemore || {})[a]) FA.onemore[w] = FA.onemore[a]; if ((R.entrance || {})[a]) FA.entrance[w] = FA.entrance[a]; else if (b && (R.entrance || {})[b]) FA.entrance[w] = FA.entrance[b]; });

  /* ── Theurgy layers and strike sheets ── */
  const T = R.theurgy || {}, thDone = [];
  if (T.bg) D.party.forEach(m => {
    const cid = T.char && T.char[AL(m.id)] ? AL(m.id) : m.id, th = m.theurgy, face = T.char && T.char[cid];
    if (!th || !face) return;
    const sky = { bg: src('theurgy/bg.webp'), char: src('theurgy/' + cid + '-char.webp') };
    // Act VI's girls: the evolved Persona layer once evolved (fighters-act6.js evolved(), rank 13), where Kat's art has one.
    const evo = A6 && A6.girls.includes(m.id) && A6.evolved(m.id) && (T.persona_evolved || []).includes(cid);
    // a worn look (looks.js) keeps its fighter's Persona layer
    const pid = (T.persona || []).includes(cid) ? cid : LO[cid] && (T.persona || []).includes(m.id) ? m.id : null;
    const layers = pid ? { bg: sky.bg, persona: src('theurgy/' + pid + (evo ? '-persona-evolved' : '-persona') + '.webp'), char: sky.char } : sky;
    // a look with no strike sheet of its own keeps the fighter's (Dec 18: Haechan's moon look uses his own strike sheet)
    const sid = R.strike && (R.strike[cid] ? cid : R.strike[m.id] ? m.id : null);
    const sheet = sid ? { frames: [0, 1, 2].map(i => src('strike/' + sid + '-' + i + '.webp')) } : null;
    th.layers = layers; th.focus = face.slice(0, 2);
    if (sheet) th.sheet = sheet;
    Object.values(th.forms || {}).forEach(f => { f.layers = Object.assign({}, sky); f.focus = face.slice(0, 2); if (sheet) f.sheet = sheet; });
    thDone.push(m.id);
  });

  /* ── Skill-effect sheets ── */
  const SK = R.skill || {}, eqFx = {};
  Object.keys(SK).forEach(n => { eqFx[n] = Object.assign({}, SK[n], { src: BASE + 'skill/' + n + '.webp?v=' + (SK[n].v || 1) }); });
  const bases = new Set(Object.keys(eqFx).filter(n => !n.includes('-'))); // elements with an Equinox base sheet
  const mergeFx = o => {
    if (!o || typeof o !== 'object') return o;
    Object.keys(o).forEach(n => { const m = /^([a-z]+)-crit$/.exec(n); if (m && bases.has(m[1]) && !eqFx[n]) delete o[n]; });
    return Object.assign(o, eqFx);
  };
  let fxArt = mergeFx(W.FEMC_FX_ART);
  if (Object.keys(eqFx).length) {
    try { Object.defineProperty(W, 'FEMC_FX_ART', { configurable: true, enumerable: true, get: () => fxArt, set: v => { fxArt = mergeFx(v); } }); } catch (e) {}
  }

  /* ── The finish (demo 166 take F, Kat's pick Dec 18-19 2026: E's motion landing on D's card) ── */
  const F = R.finish || {}, CUT = F.cut || {};
  const piece = n => src('finish/' + n + '.webp');
  // Fighters whose finish animates (finish/anim/<id>-1..5.webp: 1 wind-up, 2 the swing, 3 the landing = the cut-out,
  // 4 / 5 breathing in / out, crossfaded in a loop while the card holds). Keyed by the art id (after the Act VI alias).
  // A new fighter's frames need only an entry here.
  const ANIM = { solar: 1, haechan: 1, 'haechan-awakened': 1, jungwon: 1, minji: 1, yunjin: 1, 'yunjin-awakened': 1, hanni: 1, hyein: 1, jihoon: 1, 'solar-awakened': 1, chaewon: 1, sakura: 1, kazuha: 1, eunchae: 1, yukari: 1, junpei: 1, akihiko: 1, mitsuru: 1, aigis: 1, koromaru: 1, shinjiro: 1, ken: 1 };
  Object.assign(ANIM, R.anim || {}); // Solar's Equinox looks (looks.js)
  const animSrc = (cid, n) => BASE + 'finish/anim/' + cid + '-' + n + '.webp' + V;
  const SLASH = R.allout && R.allout.slash ? src('allout/slash.webp') : null;
  const INK = R.fx && R.fx.ink ? Array.from({ length: R.fx.ink.n || 0 }, (_, i) => src('fx/ink-' + i + '.webp')) : [];
  const THREAD = F.thread ? Array.from({ length: F.thread.n || 6 }, (_, i) => piece('thread-' + i)) : [];
  const ready = () => Object.keys(CUT).length > 0;
  const figSrcs = mid => { const c = AL(mid); return ANIM[c] ? [1, 2, 3, 4, 5].map(n => animSrc(c, n)) : CUT[c] ? [piece(c)] : []; };
  const srcs = mid => figSrcs(mid).concat(['hand-hour', 'hand-minute', 'card-back'].filter(n => F[n]).map(piece), THREAD, SLASH ? [SLASH] : [], INK);
  // Preload the shared pieces when the page is idle (the fighter's frames come with battle.js's stills() before the cloud).
  const kept = [];
  const preload = () => srcs('').forEach(s => { const im = new Image(); im.decoding = 'async'; im.src = s; kept.push(im); });
  if (ready()) (W.requestIdleCallback || (f => setTimeout(f, 1500)))(preload);

  /* The card, in layers that each move on their own (the demo's cardE with D's card): (1) the plate: blood radial with
     pinstripes, the clock ring faint behind with Kat's two hands snapping to midnight and tolling, Kat's red slash, glass
     cracked from the impact, the red thread; speed lines from the fighter's chest; (2) the fighter's cut-out slamming in
     (animated fighters wind up, swing, land, then breathe); (3) ink, blood drops, glass shards, the thrown calling card and
     the thread whipping to its snap; (4) the line word by word in cut-out letters in the left third, with little jolts while
     it holds; (5) a bone slash along a seam and the card splits in two into the hits. A black-and-red wipe crosses as it
     opens. The card is built twice (.e5h h1 / h2, clipped either side of the seam) so it can split. Every time below (CSS
     and JS) is divided by battle speed. */
  const CSS0 = `
.eqf{--ink:#0a0304;--bone:#f6efe9;--red:#d7102c;--crim:#8f0b1f;--blood:#2a0509;--clot:#4a0a12;--loud:"Avenir Next Condensed","Barlow Condensed","Arial Narrow",sans-serif;--u:min(1cqh,.5625cqw);--spd:1;
  position:absolute;inset:0;z-index:4;overflow:hidden;pointer-events:none;container-type:size}
.eqf img{position:absolute;display:block;max-width:none;user-select:none;-webkit-user-drag:none}
.eqf .e5{position:absolute;inset:0;overflow:hidden;background:var(--ink)}
.eqf .e5h{position:absolute;inset:0;overflow:hidden}
.eqf .e5h.h1{clip-path:polygon(0 0,58.1% 0,44.1% 100%,0 100%)}
.eqf .e5h.h2{clip-path:polygon(57.9% 0,100% 0,100% 100%,43.9% 100%)}
.eqf .e5c{position:absolute;inset:0;transform-origin:60% 45%;animation:e5cam 2.5s cubic-bezier(.2,.8,.3,1) both}
@keyframes e5cam{0%{transform:scale(1.22) rotate(-2deg)}15%{transform:scale(1)}17%{transform:scale(1.055) rotate(.4deg)}22%{transform:scale(1.03)}100%{transform:scale(1.07) translateX(-.8cqw)}}
.eqf .e5L{position:absolute;inset:0;pointer-events:none}
.eqf .e5d{position:absolute;inset:0;animation:var(--dr) 2.2s .38s cubic-bezier(.25,.6,.35,1) both}
.eqf .e5bg .e5d{--dr:e5d0}.eqf .e5fig .e5d{--dr:e5d1}.eqf .e5fx .e5d{--dr:e5d2}.eqf .e5txt .e5d{--dr:e5d3}
@keyframes e5d0{from{transform:translate(1cqw,0) scale(1)}to{transform:translate(-1.2cqw,.5cqh) scale(1.03)}}
@keyframes e5d1{from{transform:none}to{transform:translate(-2.6cqw,-.6cqh)}}
@keyframes e5d2{from{transform:translate(1.5cqw,0)}to{transform:translate(-5.5cqw,-1.2cqh)}}
@keyframes e5d3{from{transform:none}to{transform:translate(.8cqw,-.3cqh)}}
.eqf .e5z{position:absolute;inset:0;animation:e5z .38s cubic-bezier(.15,.9,.3,1) both}
@keyframes e5z{from{transform:scale(1.4) rotate(-4deg);opacity:0}30%{opacity:1}}
.eqf .e5base{position:absolute;inset:0;background:radial-gradient(ellipse at 66% 40%,var(--blood),var(--ink) 70%)}
.eqf .e5base::after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(-58deg,rgba(246,239,233,.05) 0 2px,transparent 2px 24px)}
.eqf .e5clk{position:absolute;left:62cqw;top:44cqh;width:0;height:0;opacity:.34;animation:e5clk .34s .08s cubic-bezier(.2,1.3,.3,1) both}
@keyframes e5clk{from{transform:scale(1.7);opacity:0}}
.eqf .e5clk svg{position:absolute;left:-48cqh;top:-48cqh;width:96cqh;height:96cqh;overflow:visible;animation:e5rot 9s linear infinite}
@keyframes e5rot{to{transform:rotate(-30deg)}}
.eqf .e5clk .rg{fill:none;stroke:var(--bone);stroke-width:.5;opacity:.4}
.eqf .e5clk .rr{fill:none;stroke:var(--red);stroke-width:2.4;stroke-dasharray:9 3;opacity:.7}
.eqf .e5clk .tk{stroke:var(--bone);stroke-width:.5;opacity:.5}.eqf .e5clk .tk.m{stroke-width:1.4;opacity:.8}
.eqf .e5clk text{fill:var(--bone);font:italic 900 7px/1 var(--loud);opacity:.75}
.eqf .e5clk .toll{position:absolute;left:-46cqh;top:-46cqh;width:92cqh;height:92cqh;border-radius:50%;border:.8cqh solid var(--red);opacity:0;animation:e5toll .6s .38s ease-out both}
@keyframes e5toll{0%{transform:scale(.7);opacity:.95}100%{transform:scale(1.35);opacity:0}}
.eqf .e5hand{opacity:.9;transform:rotate(var(--a0));animation:e5snap .26s .3s cubic-bezier(.3,1.9,.45,1) forwards;filter:drop-shadow(0 0 1cqh rgba(215,16,44,.6))}
@keyframes e5snap{to{transform:rotate(0deg)}}
.eqf .rs{inset:0;width:100%;height:100%;object-fit:cover;clip-path:inset(0 100% 0 0);animation:rsin .3s .12s ease-out forwards}
@keyframes rsin{to{clip-path:inset(0 0 0 0)}}
.eqf .e5crk{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.eqf .e5crk path{fill:none;stroke:var(--bone);stroke-width:1.3px;vector-effect:non-scaling-stroke;stroke-dasharray:300;stroke-dashoffset:300;opacity:.55;animation:e5crk .2s .38s ease-out forwards}
.eqf .e5crk polygon{fill:rgba(246,239,233,.05);opacity:0;animation:e5fade .2s .4s forwards}
@keyframes e5crk{to{stroke-dashoffset:0}}@keyframes e5fade{to{opacity:1}}
.eqf .e5thr{left:-12cqw;top:14cqh;width:124cqw;height:auto;opacity:.5;transform:rotate(9deg);filter:brightness(.8);animation:e5sway 2.4s ease-in-out infinite alternate}
@keyframes e5sway{to{transform:rotate(7deg) translateY(1.4cqh)}}
.eqf .e5sl{opacity:0;animation:e5sl 2.2s .36s both}
.eqf .e5sl i{position:absolute;inset:-40%;transform-origin:59% 45%;background:repeating-conic-gradient(from 0deg at 59% 45%,transparent 0 2.2deg,rgba(246,239,233,.22) 2.2deg 2.7deg,transparent 2.7deg 6.5deg,rgba(215,16,44,.3) 6.5deg 7.4deg,transparent 7.4deg 11deg);
  -webkit-mask-image:radial-gradient(circle at 59% 45%,transparent 14%,#000 30%);mask-image:radial-gradient(circle at 59% 45%,transparent 14%,#000 30%);animation:e5flk .24s steps(3) infinite}
@keyframes e5sl{0%{opacity:0}4%{opacity:1}30%{opacity:.65}100%{opacity:.3}}
@keyframes e5flk{to{transform:rotate(9deg)}}
.eqf .e5in{position:absolute;inset:0;animation:e5slam .32s .22s cubic-bezier(.25,.9,.3,1) both}
@keyframes e5slam{0%{transform:translate(36cqw,5cqh) scale(1.55) skewX(-12deg);opacity:0;filter:blur(6px) brightness(3)}45%{transform:translate(-2.2cqw,0) scale(.95) skewX(2deg);opacity:1;filter:blur(0) brightness(1.4)}72%{transform:translate(.6cqw,0) scale(1.02);filter:none}100%{transform:none}}
.eqf .e5cut{left:62cqw;bottom:-12cqh;height:104cqh;width:auto;transform:translateX(-50%) rotate(-2deg);
  filter:drop-shadow(.5cqh 0 0 var(--bone)) drop-shadow(-.5cqh 0 0 var(--bone)) drop-shadow(0 -.5cqh 0 var(--bone)) drop-shadow(1.2cqh 1cqh 0 var(--red)) drop-shadow(2.2cqh 1.8cqh 0 rgba(10,3,4,.85))}
.eqf .e5anim .e5cut{opacity:0}
.eqf .e5anim .f1{animation:e5fa .36s linear forwards}
.eqf .e5anim .f2{animation:e5fb .5s linear forwards}
.eqf .e5anim .f3{animation:e5fc .5s linear forwards}
.eqf .e5anim .f4{animation:e5br 2.8s .75s ease-in-out infinite both}
.eqf .e5anim .f5{animation:e5br 2.8s 2.15s ease-in-out infinite both}
@keyframes e5fa{0%,99%{opacity:1}100%{opacity:0}}
@keyframes e5fb{0%,71%{opacity:0}72%,99%{opacity:1}100%{opacity:0}}
@keyframes e5fc{0%,99%{opacity:0}100%{opacity:1}}
@keyframes e5br{0%,100%{opacity:0}38%,52%{opacity:1}}
.eqf .e5ink{transform:translate(-50%,-50%) rotate(var(--r)) scale(0);animation:e5ink .2s var(--dl) cubic-bezier(.2,1.6,.4,1) forwards}
@keyframes e5ink{to{transform:translate(-50%,-50%) rotate(var(--r)) scale(1)}}
.eqf .e5dr{position:absolute;width:calc(var(--s)*1cqh);height:calc(var(--s)*1cqh);border-radius:50%;background:var(--crim);box-shadow:inset -.2cqh -.2cqh 0 rgba(10,3,4,.5);transform:translate(-50%,-50%) scale(0);animation:e5ink .16s var(--dl) cubic-bezier(.2,1.6,.4,1) forwards}
.eqf .e5sh{position:absolute;left:var(--x);top:var(--y);width:calc(var(--sz)*1cqh);height:calc(var(--sz)*1cqh);clip-path:polygon(var(--p1),var(--p2),var(--p3));background:linear-gradient(135deg,rgba(246,239,233,.95),rgba(246,239,233,.2) 55%,rgba(215,16,44,.75));opacity:0;animation:e5sh .5s .38s cubic-bezier(.1,.8,.3,1) forwards}
@keyframes e5sh{from{transform:translate(var(--ox),var(--oy)) scale(.3) rotate(0);opacity:1}to{transform:rotate(var(--rot));opacity:.9}}
.eqf .e5cc{left:40cqw;top:82cqh;height:21cqh;width:auto;transform:translate(-50%,-50%) rotate(-24deg);animation:e5cc .34s .3s cubic-bezier(.15,.8,.3,1.15) both;filter:drop-shadow(.8cqh .8cqh 0 rgba(10,3,4,.85))}
@keyframes e5cc{from{transform:translate(60cqw,-70cqh) rotate(-620deg) scale(.6);opacity:0}30%{opacity:1}}
.eqf .e5whip{left:-16cqw;top:40cqh;width:132cqw;height:auto;transform:rotate(-11deg) scale(.1,.42);transform-origin:0 50%;animation:e5whip .2s .3s cubic-bezier(.3,1.4,.4,1) forwards;filter:drop-shadow(0 .5cqh 0 rgba(10,3,4,.8))}
@keyframes e5whip{to{transform:rotate(-11deg) scale(1,.42)}}
.eqf .e5ln{position:absolute;left:9cqw;top:50cqh;width:30cqw;font:italic 900 calc(var(--fs,8.4)*var(--u))/1.2 var(--loud);text-transform:uppercase;transform:rotate(-6deg);transform-origin:0 0}
.eqf .rn .rw{display:inline-block;white-space:nowrap;margin-right:.26em;margin-bottom:.1em;opacity:0}
.eqf .rn i{display:inline-block;font-style:normal;padding:.04em .09em .02em;margin:0 .015em;transform:rotate(var(--r));font-size:calc(var(--s)*1em);line-height:1;box-shadow:.06em .06em 0 rgba(10,3,4,.75);opacity:0}
.eqf .rn i.b{background:var(--bone);color:var(--ink)}.eqf .rn i.i{background:var(--ink);color:var(--bone)}.eqf .rn i.r{background:var(--red);color:var(--ink)}
.eqf .rn i.g{font-family:"Iowan Old Style",Georgia,"Times New Roman",serif;font-weight:700;font-style:italic}
.eqf .rn .rw.on{opacity:1;animation:e5wp .22s cubic-bezier(.2,1.5,.35,1) both}
@keyframes e5wp{from{transform:translate(-3cqw,-2.5cqh) rotate(-14deg) scale(1.7)}}
.eqf .rn .rw.on i{animation:e5lp .18s calc(var(--li)*16ms) cubic-bezier(.3,1.9,.45,1) both}
@keyframes e5lp{from{opacity:0;transform:rotate(calc(var(--r) + 28deg)) scale(2.1)}to{opacity:1;transform:rotate(var(--r))}}
.eqf .e5shk{animation:e5shk .36s linear}
@keyframes e5shk{10%{transform:translate(-1.6cqw,.9cqh) rotate(-.7deg)}25%{transform:translate(1.4cqw,-1cqh) rotate(.6deg)}40%{transform:translate(-1cqw,.6cqh)}55%{transform:translate(.8cqw,-.4cqh) rotate(.3deg)}75%{transform:translate(-.3cqw,.2cqh)}}
.eqf .e5seam{position:absolute;inset:0;width:100%;height:100%;z-index:5;pointer-events:none;overflow:visible}
.eqf .e5seam path{fill:none;stroke:var(--bone);stroke-width:7px;vector-effect:non-scaling-stroke;stroke-dasharray:2000;stroke-dashoffset:2000;filter:drop-shadow(0 0 6px var(--red))}
.eqf .e5.cut .e5seam path{transition:stroke-dashoffset .12s cubic-bezier(.7,0,.3,1);stroke-dashoffset:0}
.eqf .e5.split{background:transparent}
.eqf .e5.split .e5seam{opacity:0;transition:opacity .2s .05s}
.eqf .e5.split .e5h.h1{animation:e5o1 .42s cubic-bezier(.5,0,.8,.5) forwards}
.eqf .e5.split .e5h.h2{animation:e5o2 .42s cubic-bezier(.5,0,.8,.5) forwards}
@keyframes e5o1{0%{filter:brightness(2.2)}100%{transform:translate(-14cqw,-6cqh) rotate(-6deg);opacity:0;filter:brightness(1)}}
@keyframes e5o2{0%{filter:brightness(2.2)}100%{transform:translate(14cqw,8cqh) rotate(5deg);opacity:0;filter:brightness(1)}}
.eqf .e5w{position:absolute;inset:0;z-index:20;pointer-events:none;overflow:hidden}
.eqf .e5w .mv{position:absolute;top:-30%;bottom:-30%;left:-25cqw;width:150cqw;transform:skewX(-22deg) translateX(-190cqw);animation:e5w .46s cubic-bezier(.75,0,.25,1) forwards}
.eqf .e5w i{position:absolute;top:0;bottom:0}
.eqf .e5w .k{left:0;right:0;background:var(--ink)}
.eqf .e5w .r1{right:-9cqw;width:10cqw;background:var(--red)}
.eqf .e5w .r2{right:-11.5cqw;width:1cqw;background:var(--bone)}
.eqf .e5w .r3{left:-6cqw;width:7cqw;background:var(--red)}
.eqf .e5w .r4{left:-8cqw;width:1.4cqw;background:var(--crim)}
@keyframes e5w{0%{transform:skewX(-22deg) translateX(-190cqw)}38%,50%{transform:skewX(-22deg) translateX(0)}100%{transform:skewX(-22deg) translateX(190cqw)}}
.eqf.tall .e5cut{left:60cqw;bottom:-6cqh;height:78cqh}
.eqf.tall .e5clk{left:58cqw;top:56cqh}.eqf.tall .e5clk svg{left:-40cqw;top:-40cqw;width:80cqw;height:80cqw}.eqf.tall .e5clk .toll{left:-38cqw;top:-38cqw;width:76cqw;height:76cqw}
.eqf.tall .e5ln{left:5cqw;top:8cqh;width:84cqw;transform:rotate(-4deg)}
.eqf.tall .e5cc{left:22cqw;top:82cqh;height:18cqh}
.eqf.tall .e5sl i{transform-origin:59% 56%}
.eqf.perf .e5cut,.eqf.perf .e5hand,.eqf.perf .e5cc,.eqf.perf .e5whip,.eqf.perf .e5thr{filter:none}
.eqf.rm .e5,.eqf.rm .e5 *{animation:none!important}
.eqf.rm .e5{opacity:0;transition:opacity .3s}.eqf.rm .e5.on{opacity:1}.eqf.rm .e5.split{opacity:0;transition:opacity .35s}
.eqf.rm .e5hand{transform:none}
.eqf.rm .rn .rw,.eqf.rm .rn i,.eqf.rm .e5crk polygon,.eqf.rm .e5sh{opacity:1}.eqf.rm .e5sl{opacity:.3}.eqf.rm .e5seam{display:none}
.eqf.rm .e5crk path{stroke-dashoffset:0}.eqf.rm .e5ink,.eqf.rm .e5dr{transform:translate(-50%,-50%) rotate(var(--r,0deg))}
.eqf.rm .e5anim .e5cut{opacity:0}.eqf.rm .e5anim .f3{opacity:1}
.eqf.rm .e5whip{transform:rotate(-11deg) scale(1,.42)}.eqf.rm .e5cc{transform:translate(-50%,-50%) rotate(-24deg)}.eqf.rm .e5clk .toll{display:none}
`;
  // every CSS time is divided by battle speed (--spd on .eqf)
  const CSS = CSS0.replace(/(\d*\.?\d+)s\b/g, 'calc($1s / var(--spd))');
  function style(doc) {
    if (doc.getElementById('eqf-css')) return;
    const st = doc.createElement('style'); st.id = 'eqf-css'; st.textContent = CSS; doc.head.appendChild(st);
  }
  const esc = c => String(c).replace(/[<&"]/g, m => (m === '<' ? '&lt;' : m === '&' ? '&amp;' : '&quot;'));
  // a line in cut-out letters: one .rw per word, each letter a scrap (bone, ink or red; every third one in a serif)
  function rn(t) {
    const P = ['b', 'i', 'r', 'b', 'i', 'b', 'r', 'i'], RT = [-6, 4, -3, 7, -2, 5, -5, 3], SZ = [1, .86, 1.08, .92, 1.12, .95, .88, 1.04];
    return '<span class="rn">' + t.split(' ').filter(Boolean).map((w, wi) => '<span class="rw">' + w.split('').map((c, i) => {
      const k = (i * 3 + wi * 5 + c.charCodeAt(0)) % 8;
      return '<i class="' + P[k] + ((i + wi) % 3 === 1 ? ' g' : '') + '" style="--r:' + RT[(k + i) % 8] + 'deg;--s:' + SZ[(i + wi) % 8] + ';--li:' + i + '">' + esc(c) + '</i>';
    }).join('') + '</span>').join('') + '</span>';
  }

  function play(o) {
    const host = o.host, doc = host.ownerDocument, spd = Math.max(.25, o.speed || 1);
    style(doc);
    const mark = k => { try { o.mark && o.mark(k); } catch (e) {} };
    const sfx = k => { try { o.sfx && o.sfx(k); } catch (e) {} };
    const mode = o.reduced ? 'still' : o.rush ? 'rush' : 'full';
    const cid = AL(o.mid), anim = !!ANIM[cid], rm = mode === 'still';
    const hw = host.clientWidth || doc.documentElement.clientWidth || 1600, hh = host.clientHeight || doc.documentElement.clientHeight || 900;
    const tall = hh > hw, line = String(o.line || '').trim();
    const rnd = (a, b) => a + Math.random() * (b - a);
    let i, k, h = '';
    // (1) the plate
    let ticks = ''; for (i = 0; i < 60; i++) { const a = i * 6 * Math.PI / 180, m = i % 5 === 0, r1 = m ? 39 : 41.5; ticks += '<line class="tk' + (m ? ' m' : '') + '" x1="' + (Math.sin(a) * r1).toFixed(2) + '" y1="' + (-Math.cos(a) * r1).toFixed(2) + '" x2="' + (Math.sin(a) * 43).toFixed(2) + '" y2="' + (-Math.cos(a) * 43).toFixed(2) + '"/>'; }
    const hand = (n, len, a0) => { const d = F['hand-' + n]; if (!d) return ''; const ww = len * d.size[0] / d.size[1];
      return '<img class="e5hand" alt="" src="' + piece('hand-' + n) + '" style="width:' + ww.toFixed(2) + 'cqh;height:' + len + 'cqh;left:' + (-d.pivot[0] * ww).toFixed(2) + 'cqh;top:' + (-d.pivot[1] * len).toFixed(2) + 'cqh;transform-origin:' + d.pivot[0] * 100 + '% ' + d.pivot[1] * 100 + '%;--a0:' + a0 + 'deg">'; };
    const ix = tall ? 92 : 98, iy = tall ? 50 : 40;
    let crk = '';
    for (i = 0; i < 11; i++) { let an = i / 11 * Math.PI * 2 + rnd(-.2, .2), x = ix, y = iy, d = 'M' + x + ' ' + y; for (k = 0; k < 5; k++) { an += rnd(-.3, .3); const Ln = rnd(7, 16); x += Math.cos(an) * Ln; y += Math.sin(an) * Ln * .8; d += 'L' + x.toFixed(1) + ' ' + y.toFixed(1); } crk += '<path d="' + d + '"/>'; }
    for (i = 0; i < 4; i++) { const a1 = rnd(0, 6.28), a2 = a1 + rnd(.4, .9); crk += '<polygon points="' + ix + ',' + iy + ' ' + (ix + Math.cos(a1) * 30).toFixed(1) + ',' + (iy + Math.sin(a1) * 24).toFixed(1) + ' ' + (ix + Math.cos(a2) * 30).toFixed(1) + ',' + (iy + Math.sin(a2) * 24).toFixed(1) + '"/>'; }
    h += '<div class="e5L e5bg"><div class="e5d"><div class="e5z"><i class="e5base"></i>'
      + (THREAD.length ? '<img class="e5thr" alt="" src="' + THREAD[0] + '">' : '')
      + '<div class="e5clk"><svg viewBox="-48 -48 96 96" aria-hidden="true"><circle class="rg" r="47"/><circle class="rr" r="44.5"/><circle class="rg" r="37"/>' + ticks
      + '<text x="0" y="-29" text-anchor="middle">XII</text><text x="29" y="2.5" text-anchor="middle">III</text><text x="0" y="34" text-anchor="middle">VI</text><text x="-29" y="2.5" text-anchor="middle">IX</text></svg><i class="toll"></i>'
      + hand('minute', 40, 220) + hand('hour', 27, 150) + '</div>'
      + (SLASH ? '<img class="rs" alt="" src="' + SLASH + '">' : '')
      + '<svg class="e5crk" viewBox="0 0 160 90" preserveAspectRatio="none" aria-hidden="true">' + crk + '</svg></div></div></div>';
    h += '<div class="e5L e5sl"><i></i></div>';
    // (2) the fighter: animated (frames 1-5) in the full card; frame 3 (the landing) alone in Rush and reduced motion
    const alt = esc((o.name || o.mid) + ': All-Out Attack finish');
    const fig = anim && mode === 'full'
      ? '<span class="e5anim">' + [1, 2, 3, 4, 5].map(n => '<img class="e5cut f' + n + '" alt="' + (n === 3 ? alt : '') + '" src="' + animSrc(cid, n) + '">').join('') + '</span>'
      : '<img class="e5cut" alt="' + alt + '" src="' + (anim ? animSrc(cid, 3) : piece(cid)) + '">';
    h += '<div class="e5L e5fig"><div class="e5in"><div class="e5d">' + fig + '</div></div></div>';
    // (3) foreground: ink and blood, glass shards, the thrown calling card, the thread whip
    let fx = '';
    if (INK.length && !o.perf) [[36, 30, 15, .4], [86, 22, 12, .42], [80, 80, 19, .46], [30, 88, 11, .5], [96, 58, 9, .44]].forEach((p, j) => {
      fx += '<img class="e5ink" alt="" src="' + INK[(j * 2 + cid.length) % INK.length] + '" style="left:' + p[0] + '%;top:' + p[1] + '%;height:' + p[2] + 'cqh;--r:' + (j * 71 % 360) + 'deg;--dl:' + (p[3] / spd).toFixed(3) + 's">'; });
    for (i = 0; i < 9; i++) fx += '<i class="e5dr" style="left:' + (i % 2 ? rnd(30, 46) : rnd(82, 98)).toFixed(1) + '%;top:' + rnd(52, 94).toFixed(1) + '%;--s:' + rnd(.6, 2.2).toFixed(2) + ';--dl:' + (rnd(.38, .55) / spd).toFixed(3) + 's"></i>';
    const pt = () => Math.round(rnd(0, 100)) + '% ' + Math.round(rnd(0, 100)) + '%';
    for (i = 0; i < (o.perf ? 6 : 14); i++) { const sa = rnd(0, 6.28), sd = rnd(18, 52), sx = (tall ? 58 : 60) + Math.cos(sa) * sd * (tall ? .9 : .8), sy = 44 + Math.sin(sa) * sd * .7;
      fx += '<i class="e5sh" style="--x:' + sx.toFixed(1) + 'cqw;--y:' + sy.toFixed(1) + 'cqh;--sz:' + rnd(2.5, 8).toFixed(1) + ';--ox:' + (-Math.cos(sa) * sd * .8).toFixed(1) + 'cqw;--oy:' + (-Math.sin(sa) * sd * .7).toFixed(1) + 'cqh;--rot:' + Math.round(rnd(-200, 200)) + 'deg;--p1:' + pt() + ';--p2:' + pt() + ';--p3:' + pt() + '"></i>'; }
    if (F['card-back']) fx += '<img class="e5cc" alt="" src="' + piece('card-back') + '">';
    if (THREAD.length) fx += '<img class="e5whip" alt="" src="' + THREAD[0] + '">';
    h += '<div class="e5L e5fx"><div class="e5d">' + fx + '</div></div>';
    // (4) the fighter's finish line, left third (the longest word fits it)
    if (line) {
      let fs = line.length > 24 ? 7.6 : line.length > 14 ? 9 : 10.4;
      if (tall) fs *= 1.55; else fs = Math.min(fs, 60 / (.8 * Math.max(1, ...line.split(' ').map(w => w.length))));
      h += '<div class="e5L e5txt"><div class="e5d"><div class="e5ln" aria-label="' + esc(line) + '" style="--fs:' + fs.toFixed(2) + '">' + rn(line) + '</div></div></div>';
    }
    const card = '<div class="e5c">' + h + '</div>';
    const el = doc.createElement('div');
    el.className = 'eqf ' + mode + (rm ? ' rm' : '') + (tall ? ' tall' : '') + (o.perf ? ' perf' : '');
    el.style.setProperty('--spd', spd);
    el.dataset.mid = o.mid; el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<div class="e5"><div class="e5h h1">' + card + '</div><div class="e5h h2">' + card + '</div>'
      + '<svg class="e5seam" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M60 -6L42 106"/></svg></div>'
      + (rm ? '' : '<div class="e5w"><div class="mv"><i class="k"></i><i class="r1"></i><i class="r2"></i><i class="r3"></i><i class="r4"></i></div></div>');
    host.appendChild(el);
    const E = el.querySelector('.e5'), halves = [...el.querySelectorAll('.e5h')];
    const words = halves.map(hv => hv.querySelectorAll('.e5ln .rw')), nW = words[0].length;
    const each = (sel, fn) => halves.forEach(hv => hv.querySelectorAll(sel).forEach(fn));
    const timers = [];
    const later = (ms, fn) => { timers.push(setTimeout(() => { try { fn(); } catch (e) {} }, ms / spd)); };
    const shk = () => { if (o.perf) return; E.classList.remove('e5shk'); void E.offsetWidth; E.classList.add('e5shk'); };
    const big = () => { if (!o.calm && o.flash) o.flash(); if (!o.perf && o.shake) o.shake(); };
    return new Promise(res => {
      const done = () => { el.remove(); res(); };
      if (rm) {
        mark('eqf-still');
        words.forEach(ws => ws.forEach(w => w.classList.add('on')));
        void E.offsetWidth; E.classList.add('on');
        later(2000, () => E.classList.add('split')); later(2400, done); return;
      }
      mark(mode === 'rush' ? 'eqf-rush' : 'eqf-full'); sfx('move');
      // the slam lands at ~380 ms: flash, shake, the thread whips through its frames and snaps
      const SL = 380;
      later(SL, () => { big(); shk(); sfx('crit'); mark('eqf-burst'); });
      later(300, () => sfx('ok'));                                               // the hands snap to midnight
      for (i = 1; i < THREAD.length; i++) { const n = i; later(SL - 40 + n * (n < 3 ? 55 : 80), () => each('.e5whip', im => { im.src = THREAD[n]; })); }
      const W0 = SL + 40, GAP = nW > 4 ? 80 : 105;
      for (i = 0; i < nW; i++) { const n = i; later(W0 + n * GAP, () => { words.forEach(ws => ws[n].classList.add('on')); if (n === 0) mark('eqf-line'); }); }
      const wordsEnd = W0 + nW * GAP + 200;
      let EXIT = mode === 'rush' ? Math.max(1100, wordsEnd + 300) : Math.min(2350, Math.max(1950, wordsEnd + 800));
      if (mode === 'full' && anim) EXIT = 3700;                                 // an animated fighter holds longer so the swing and breathing read
      // little jolts while it's held: one word at a time knocks loose and settles
      if (nW) for (let tj = wordsEnd, n = 0; tj < EXIT - 120; tj += 290, n++) { const j = (n * 3 + cid.length) % nW, nn = n;
        later(tj, () => words.forEach(ws => { if (ws[j].animate) ws[j].animate([{ transform: 'none' }, { transform: 'translate(.35cqw, -.5cqh) rotate(' + (nn % 2 ? 4 : -4) + 'deg) scale(1.08)' }, { transform: 'none' }], { duration: 170 / spd, easing: 'cubic-bezier(.3,1.6,.4,1)' }); })); }
      // (5) the cut: a bone slash along the seam, then the halves fly apart into the hits
      later(EXIT, () => E.classList.add('cut'));
      later(EXIT + 130, () => { E.classList.add('split'); big(); sfx('crit'); });
      later(EXIT + 520, done);
    });
  }

  W.FemcEqxFinish = { has: mid => ready() && !!CUT[AL(mid)], srcs, play };
  W.__eqxBattleArt = {
    state: () => ({ onemore: Object.keys(FA.onemore), entrance: Object.keys(FA.entrance), theurgy: thDone, skill: Object.keys(eqFx), finish: Object.keys(CUT), anim: Object.keys(ANIM), ready: ready() }),
    // plays the finish over the page (in the battle's cut layer when there is one, else in a fixed full-screen box)
    finish: (mid, opt) => {
      let host = document.querySelector('.bt-cut'), box = null;
      if (!host) { box = host = document.createElement('div'); box.style.cssText = 'position:fixed;inset:0;z-index:99999;pointer-events:none'; document.body.appendChild(box); }
      const m = mid || 'solar';
      return play(Object.assign({ host, mid: m, name: ((D.party.find(x => x.id === m) || {}).name) || m, line: ((D.party.find(x => x.id === m) || {}).lines || {}).finish || '' }, opt || {}))
        .then(() => { if (box) box.remove(); });
    }
  };
})();
