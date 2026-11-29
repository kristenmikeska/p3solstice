/* Persona 3: Equinox · the safe room (Nov 28 2026; Kat's pick of mockups/equinox-ideas/well-saferoom.html, idea 21: "lantern,
   then backs to the wall deeper"; art batch 204, EQUINOX-ART-WIRING 45).
   Loaded only inside Equinox's fights (femc-battle.html writes it in after well-map.js when its parent page is Equinox) and a no-op
   unless FEMC_GAME_CONFIG.id is 'equinox', so Solstice and practice never see it. No engine change: it wraps tartarus.js's
   `rooms.rest` in place (FemcTartarus.rooms), the way well.js rewords the rest of tartarus.js.
   - When: a rest spot (the walk's lamp, the map's rest room) on a Well floor becomes the safe room once per block per night
     (c.run.eqSafe[bi]); any other rest spot that night is tartarus.js's quiet corner as before. Solar alone (nobody else in the
     party) also keeps the quiet corner. The heal is the quiet corner's (35% HP and SP) and well.js's onRest still applies (sitting
     still is loud: the Mother 2 steps sooner, said on the screen).
   - Look: blocks 1-4 (bi 0-3) view A, around the lantern (equinox/art/saferoom/eq-saferoom-upper); blocks 5-8 view B, backs to the
     wall (eq-saferoom-deep), the lantern by the wall at the right and, now and then, eyes in the dark in front (eq-saferoom-eyes;
     they only watch; never within a quarter of the screen of Koromaru). The lip (eq-saferoom-lip) lies in front of everyone.
   - People: the party sits (Solar and up to three), each on their sitting picture (saferoom/sit/<id>-lantern, or -wall in view B
     when that exists, else -lantern). Anyone with no sitting picture yet keeps watch at the edge of the room, standing, on the
     standing picture tools/equinox-saferoom.py picked (their Well walk idle frame, Ken his battle pose). The index
     (art/saferoom/index.js, written by that tool) decides, so a new sitting picture needs only the tool re-run. Anyone with a
     dead.<id> flag in the game save is left out (they're never in the party anyway). Pictures face right; seats right of the
     lantern (view A) are mirrored to face it; in view B everyone faces the lantern on the right, except wall pictures right of
     Solar, which turn toward her.
   - Seating: pick a face in the row (or a sitter), then a seat: the two swap. Neighbours have a talk (the bubble between them;
     bone bubbles are Solar's). Solar's talks are by her Social Link rank with that person (TALK below: low 0-4, mid 5-9, high
     10-15; read from the parent game's save like battle-threads.js, else the battle save's bonds); other pairs have their own
     (PAIR) or a quiet moment (QUIET). A watcher has a talk with Solar across the room (bubble above them). Each talk heard for
     the first time this sitting refills the lantern a step and sends the Mother a step further off (at most MAX_STEPS a
     sitting; never once she's come or gone, nor on Story difficulty, where she doesn't come). Heard talks are marked for the
     rest of the night (c.run.eqSafeHeard). Get up ends it. Nothing is saved to the game, no flag is set.
   - Keys / pad: ← → move between the faces, bubbles and Get up; Enter picks (a face, then a seat or bubble); Esc cancels a pick,
     else gets up. In a talk, Enter / click goes on. Reduced motion / Performance (.bt-perf): no bob, no flicker, the eyes shown
     still and faint.
   - Hooks (tests): window.__eqxSafeRoomView = 'A' | 'B' forces the view; window.__eqxSafeRoom = false keeps every rest spot a quiet corner; __eqxSafeRoomAny = true makes every
     unused rest spot the safe room (not once a block); __eqxSafeRoomOpen({ view: 'A' | 'B', ranks: { id: n } }) opens it now
     on the current floor (FemcBattle.tt), heal and all; FemcSafeRoom.state(). */
(function () {
  'use strict';
  const W = window;
  let cfg = W.FEMC_GAME_CONFIG;
  try { if (!cfg && W.parent !== W) cfg = W.parent.FEMC_GAME_CONFIG; } catch (e) {}
  const D = W.FEMC_BATTLE_DATA, TT = W.FemcTartarus;
  if (!D || !cfg || cfg.id !== 'equinox' || !TT || !TT.rooms || !TT.rooms.rest || W.FemcSafeRoom) return;

  const ART = 'assets/femc/equinox/art/saferoom/';
  const IX = () => W.EQX_SAFEROOM_INDEX || { room: {}, sit: {}, watch: {} };
  const root = document.documentElement;
  const RMQ = W.matchMedia ? W.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  const still = () => RMQ.matches || root.classList.contains('bt-perf');
  const MAX_STEPS = 4;
  const LINK = { ken: 'ken-koromaru', koromaru: 'ken-koromaru' };

  /* ── Talks. A line: [speaker, text, face]; speaker '*' = what happens (no name). Choices here are none: talks just play. ── */
  // Solar's talks with whoever sits beside her (or keeps watch), by rank tier: [low (0-4), mid (5-9), high (10-15)].
  const TALK = {
    haechan: [
      [['haechan', 'Sit closer to the light. I’m not saying it for you.'], ['solar', 'Who’s it for, then?'], ['haechan', 'The light. It looks lonely.', 'smirk']],
      [['haechan', 'Count the drips with me. If we lose count, we leave.'], ['solar', 'That’s not a rule.'], ['haechan', 'It is now.', 'smirk'], ['haechan', '…Fourteen.']],
      [['*', 'He shrugs off his jacket and puts it round her shoulders without looking at her.'], ['haechan', 'Don’t make it a thing.'], ['solar', 'It’s a thing.', 'happy'], ['haechan', '…Yeah. It’s a thing.', 'blushing']]
    ],
    minji: [
      [['minji', 'Do you think it can hear us if we whisper?', 'serious'], ['solar', 'Then don’t whisper.'], ['minji', 'Okay. HELLO.', 'happy'], ['minji', '…That was worse.', 'flustered']],
      [['minji', 'I brought snacks. Half of them got wet.'], ['minji', 'The other half are for you.', 'happy'], ['solar', 'Which half is which?'], ['minji', 'Don’t ask questions down here.', 'serious']],
      [['minji', 'When we get up there: breakfast. Somewhere with windows.', 'happy'], ['solar', 'Deal.'], ['minji', 'Big windows. I’m serious. I want to see the sky the whole time.', 'sad']]
    ],
    jungwon: [
      [['jungwon', 'You don’t have to keep checking on me, Sunbae.'], ['solar', 'I’m not.'], ['jungwon', 'You’ve looked over four times.', 'serious']],
      [['jungwon', 'I mapped the last floor in my head. Ask me anything.'], ['solar', 'Where’s the way out?'], ['jungwon', '…Ask me something else.', 'flustered']],
      [['*', 'He leans his head back against the stone. After a while it ends up on her shoulder instead.'], ['jungwon', 'Five minutes. Then I’m useful again.'], ['solar', 'You’re useful now.', 'happy'], ['jungwon', 'Shh.', 'happy']]
    ],
    akihiko: [
      [['akihiko', 'Stretch. Your legs lock up if you sit too long down here.', 'serious'], ['solar', 'Yes, coach.'], ['akihiko', 'I’m serious.', 'serious']],
      [['akihiko', 'You’ve gotten faster. I noticed on the stairs.', 'happy'], ['solar', 'You were behind me?'], ['akihiko', 'On purpose. Someone has to watch your back.']],
      [['akihiko', 'Tell me one thing that isn’t about tonight.'], ['solar', 'Like what?'], ['akihiko', 'Anything. I want to hear you talk without being careful.', 'blushing']]
    ],
    yukari: [
      [['yukari', 'Okay, new rule: nobody says “did you hear that.” Ever.', 'serious'], ['solar', 'Did you—'], ['yukari', 'Solar.', 'flustered']],
      [['yukari', 'Hold still. You’ve got dirt on your face.'], ['*', 'She wipes it off with her sleeve, harder than she needs to.'], ['yukari', 'There. Now you look like a leader.', 'happy']],
      [['yukari', 'If I fall asleep, wake me up before you go anywhere.', 'sad'], ['yukari', 'Don’t be nice about it. Just wake me.'], ['solar', 'I promise.']]
    ],
    mitsuru: [
      [['mitsuru', 'Sit with your back to something solid. It’s a habit. Humour me.'], ['solar', 'Is that an order?'], ['mitsuru', 'It’s a habit. I said so.', 'happy']],
      [['*', 'Mitsuru takes out a small notebook, writes one line, and puts it away again.'], ['solar', 'What did you write?'], ['mitsuru', 'The time. And that everyone was sitting down.'], ['mitsuru', 'Some nights that’s the only good line in the report.', 'sad']],
      [['mitsuru', 'Your hands are shaking.', 'serious'], ['solar', 'They’re cold.'], ['*', 'Mitsuru pulls off one glove and holds it out, the fingers still warm from her hand.'], ['mitsuru', 'Then take this. Only the one. I’d like it back.', 'happy']]
    ],
    junpei: [
      [['junpei', 'Okay, real question. Do Shadows sleep? Like, is this their night off too?'], ['solar', 'Go ask one.'], ['junpei', 'Wow. Okay. Wow. That’s my leader, everybody.', 'happy']],
      [['junpei', 'You ever notice nobody says how long we’ve been down here? Like, out loud?', 'serious'], ['solar', 'Because nobody wants to know.'], ['junpei', '…Yeah. Yeah, okay. Don’t tell me either.']],
      [['*', 'Junpei turns his cap round backwards, then forwards again, then gives up and holds it in his lap.'], ['junpei', 'When this is done I’m buying you a hot dog. The good stand. Not the station one.'], ['solar', 'That’s the nicest thing anyone’s said all night.', 'happy'], ['junpei', 'Bar’s real low down here, Sol.', 'happy']]
    ],
    jihoon: [
      [['jihoon', 'For the record, I’m only sitting because everyone else is. Solidarity.'], ['solar', 'Your knee’s bouncing.'], ['jihoon', 'Solidarity bounces, Sol. Look it up.', 'happy']],
      [['jihoon', 'Rate this room. Out of ten. Be honest.'], ['solar', 'Four.'], ['jihoon', 'Four? There’s a lantern. There’s a mat. There’s me.', 'surprised'], ['jihoon', '…Fine. Five, with me.', 'happy']],
      [['jihoon', 'You’re allowed to be scared too, you know. You don’t have to do the leader face the whole time.', 'serious'], ['solar', 'What leader face?'], ['jihoon', 'That one. Right there. The almighty Hoon sees all.', 'happy']]
    ],
    yunjin: [
      [['yunjin', 'The drip’s in four-four. Listen. Drip, two, three, four.'], ['solar', 'Please don’t make it a song.'], ['yunjin', 'Too late, Sol. It’s already a song. It’s a bad one.', 'happy']],
      [['yunjin', 'Breathe out longer than you breathe in. It tricks your heart into slowing down.'], ['*', 'Solar tries it. It works, a little, which is annoying.'], ['yunjin', 'See? Trust the singer.', 'happy']],
      [['yunjin', 'Can I sing? Quietly. Just under it.', 'sad'], ['solar', 'Under what?'], ['yunjin', 'The quiet. It’s too loud on its own.'], ['*', 'She hums something Solar doesn’t know, low, and the lantern seems to lean toward it.']]
    ],
    hyein: [
      [['hyein', 'Sol, is my face doing the thing? The scared thing?'], ['solar', 'A little.'], ['hyein', 'Okay. Okay. I’m fixing it. …Is it fixed?', 'flustered']],
      [['hyein', 'Can I hold your sleeve? Not your hand, that’s too much. Just the sleeve.'], ['solar', 'Take the whole arm.'], ['hyein', '…Okay. Only because you offered.', 'happy']],
      [['*', 'Hyein leans her head on Solar’s shoulder and stays very still, like it might get taken back.'], ['hyein', 'This is the first time all night I can’t hear my own heart.', 'sad'], ['solar', 'Good.'], ['hyein', 'Don’t move. You’re load-bearing.', 'happy']]
    ],
    hanni: [
      [['hanni', 'Water. Now. I counted, you’ve had none.', 'serious'], ['solar', 'You counted?'], ['hanni', 'I count everything, Sol. It’s my whole personality.', 'happy']],
      [['hanni', 'Hold still.'], ['*', 'Hanni reties Solar’s ponytail without asking, tighter, the way it stays put when she runs.'], ['hanni', 'There. Now if we have to run, your hair won’t slow you down.', 'happy']],
      [['hanni', 'I’m taking first watch when we get up. Don’t argue.'], ['solar', 'I wasn’t going to.'], ['hanni', 'You were. You had your arguing face on. …Close your eyes for two minutes. I’ve got you, girlie.', 'happy']]
    ],
    // Kept watch (no sitting picture yet), so these are across the room.
    aigis: [
      [['aigis', 'I will stand. Sitting lowers my reaction time by four tenths of a second.'], ['solar', 'Nothing’s getting in here.'], ['aigis', 'It is not me I am standing for.']],
      [['aigis', 'Solar. Your breathing has slowed to a resting rate. I am reporting it because it is good news.', 'happy'], ['solar', 'Thanks, Aigis.'], ['aigis', 'I will tell you if it changes. I hope I do not have to.']],
      [['aigis', 'I have been listening to all of you talk.'], ['solar', 'And?'], ['aigis', 'I would like to remember this room. I have saved it in three places.', 'happy']]
    ],
    shinjiro: [
      [['shinjiro', 'Sit. I’ve got the door.'], ['solar', 'You could sit too.'], ['shinjiro', 'Then who’s got the door.']],
      [['*', 'Shinjiro tosses something across the room. Solar catches it: a rice ball in a twist of plastic, still faintly warm.'], ['shinjiro', 'Eat. Don’t make it weird.'], ['solar', 'When did you even—'], ['shinjiro', 'Don’t make it weird.']],
      [['shinjiro', 'You’re good at this.'], ['solar', 'At what?'], ['shinjiro', 'Getting them to sit down. Getting them to stop. …Forget I said it.']]
    ],
    ken: [
      [['ken', 'I’m fine standing. Really. I’m not tired, Solar-san.'], ['solar', 'Your spear’s holding you up.'], ['ken', '…It’s a good spear.', 'flustered']],
      [['ken', 'Solar-san, how do you stay so calm? Is it practice?'], ['solar', 'It’s mostly pretending.'], ['ken', 'Oh. …Okay. I can do that. I’m good at that.', 'happy']],
      [['ken', 'I counted the stairs on the way down again. One hundred and four.'], ['solar', 'And on the way up?'], ['ken', 'I’ll tell you when we get there. All of us. That’s the deal.', 'happy']]
    ],
    koromaru: [
      [['*', 'Koromaru stands at the edge of the light, ears up, looking out at the dark. When Solar says his name, his tail moves once.'], ['koromaru', 'Wuff.']],
      [['*', 'Koromaru pads over, turns round twice, and lies down across Solar’s feet like a warm sandbag.'], ['solar', 'You’re supposed to be on watch.'], ['*', 'He thumps his tail on the stone. He is very obviously still on watch.']],
      [['*', 'Koromaru pushes his head under Solar’s hand and leaves it there until she starts scratching behind his ears.'], ['koromaru', 'Wuff!', 'happy'], ['*', 'For a minute the Well is only a room with a dog in it.']]
    ]
  };
  // Two neighbours who aren't Solar (key: the two ids sorted, joined by |).
  const PAIR = {
    'haechan|jungwon': [['haechan', 'You’re in my light.'], ['jungwon', 'It’s a lantern. It’s everyone’s light.'], ['haechan', 'Then scoot over in everyone’s light.', 'smirk']],
    'haechan|minji': [['minji', 'Your hands are freezing.', 'surprised'], ['haechan', 'Don’t tell anyone.'], ['minji', 'Everyone is right here.', 'happy']],
    'akihiko|haechan': [['akihiko', 'You don’t eat enough before these.', 'serious'], ['haechan', 'You sound like— never mind. Pass the protein bar.']],
    'haechan|yukari': [['yukari', 'Do you ever stop humming?'], ['haechan', 'Not down here. If I stop, I start listening.', 'serious']],
    'jungwon|minji': [['minji', 'You’re quiet.'], ['jungwon', 'I’m counting.'], ['minji', 'Counting what?'], ['jungwon', 'Doors. There’s one more than when we came in.', 'serious']],
    'akihiko|minji': [['akihiko', 'Good form on that last fight.', 'happy'], ['minji', 'I almost dropped my— thank you!', 'flustered']],
    'minji|yukari': [['yukari', 'Lend me a hair tie.'], ['minji', 'That’s my last one.', 'sad'], ['yukari', 'That’s why I’m asking nicely.', 'happy']],
    'akihiko|jungwon': [['akihiko', 'You keep watch like you’ve done it before.'], ['jungwon', 'I have.'], ['akihiko', '…Good.']],
    'jungwon|yukari': [['yukari', 'Your coat’s soaked.'], ['jungwon', 'It dries.'], ['yukari', 'Down here? Nothing dries down here.', 'serious']],
    'akihiko|yukari': [['yukari', 'Senpai, sit DOWN.', 'flustered'], ['akihiko', 'I’m stretching.'], ['yukari', 'You’re pacing.']],
    'haechan|jihoon': [['jihoon', 'Rock paper scissors for the good mat.'], ['haechan', 'You lost the last four.'], ['jihoon', 'Which means I’m due.', 'happy'], ['haechan', 'That’s not how anything works.', 'smirk']],
    'haechan|hyein': [['hyein', 'Oppa, sing something?'], ['haechan', 'Down here? No.'], ['*', 'Half a minute later he’s humming anyway, under his breath, and Hyein pretends not to notice.']],
    'hanni|hyein': [['hanni', 'Hyein-ah, eat.'], ['hyein', 'I’m not hungry.'], ['hanni', 'I didn’t ask if you were hungry.', 'serious'], ['*', 'Hyein eats.']],
    'hanni|yunjin': [['yunjin', 'Hanni, your snack bag is bigger than your weapon.'], ['hanni', 'Priorities, Yunjin.', 'happy']],
    'hyein|yunjin': [['yunjin', 'Breathe with me. In for four.'], ['hyein', 'I lose count when I’m scared.'], ['yunjin', 'Then I’ll count. You just breathe.', 'happy']],
    'hanni|minji': [['minji', 'Hanni, do the count again?'], ['hanni', 'One, two, three, four. Everyone’s here.'], ['minji', 'Do it again in a minute.', 'sad'], ['hanni', 'I will.']],
    'akihiko|mitsuru': [['mitsuru', 'Sit down, Akihiko.'], ['akihiko', 'I am sitting.'], ['mitsuru', 'You’re crouching. It isn’t the same.', 'happy']],
    'mitsuru|yukari': [['yukari', 'Mitsuru-senpai, you can lean on me if you want. I won’t tell.'], ['mitsuru', 'Tell whom?'], ['yukari', 'Exactly.', 'happy']],
    'haechan|mitsuru': [['mitsuru', 'You keep looking at the door.'], ['haechan', 'Somebody should.'], ['mitsuru', 'Agreed. I’ll take the next turn.']],
    'junpei|yukari': [['junpei', 'Yuka-tan, you got any gum?'], ['yukari', 'If I did, would I give it to you?'], ['junpei', '…That’s fair. That’s super fair.']],
    'akihiko|junpei': [['junpei', 'Senpai, you’re doing push-ups. In the rest room.'], ['akihiko', 'It’s a rest room. I’m resting my legs.', 'happy']],
    'jihoon|minji': [['minji', 'Hoon, smile for the camera.'], ['jihoon', 'Down here? Are you insane?'], ['*', 'He smiles anyway. It’s a good one. Whether she keeps it is her business.']],
    'jihoon|jungwon': [['jihoon', 'Yang, your posture is stressing me out. Lean on something.'], ['jungwon', 'I’m fine.'], ['jihoon', 'You’re a coat hanger. Lean.', 'serious'], ['*', 'Jungwon leans. A little.']],
    'haechan|yunjin': [['yunjin', 'Your harmony on that hum was flat.'], ['haechan', 'It was a choice.'], ['yunjin', 'It was flat, Haechan.', 'happy']]
  };
  // Any other two neighbours: a quiet moment, picked by the pair ({a} and {b} are their names).
  const QUIET = [
    '{a} passes {b} the water bottle. Neither of them says anything. It’s the nicest thing that’s happened all night.',
    '{a} and {b} sit shoulder to shoulder and argue, very quietly, about what the dripping sounds like. Nobody wins.',
    '{b} nods off for a second. {a} lets it happen, and doesn’t mention it when {b} jerks awake.',
    '{a} shows {b} an old photo on their phone. No signal down here, so the old ones are all there is. They look at it a long time.'
  ];

  /* ── Helpers ── */
  const esc = s => String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', '\'': '&#39;' }[ch]));
  function game() { try { return W.parent !== W ? W.parent.FemcGame : W.FemcGame; } catch (e) { return null; } }
  function flags() { try { const G = game(); return (G && G.S && G.S.flags) || {}; } catch (e) { return {}; } }
  let rankOver = null; // __eqxSafeRoomOpen({ ranks })
  function rankOf(mid) {
    if (rankOver && rankOver[mid] != null) return +rankOver[mid] || 0;
    const id = LINK[mid] || mid;
    let r = 0;
    try { const G = game(), l = G && G.S && G.S.links && G.S.links[id]; if (l) r = +l.rank || 0; } catch (e) {}
    if (!r) { const s = W.FemcBattle && W.FemcBattle.save; if (s) r = Math.max(+((s.bonds || {})[id]) || 0, +((s.ranks || {})[mid]) || 0); }
    return Math.max(0, Math.min(15, Math.floor(r)));
  }
  const tier = r => (r >= 10 ? 2 : r >= 5 ? 1 : 0);
  const key = (a, b) => [a, b].sort().join('|');
  const hash = s => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h); };
  const blockView = f => (W.__eqxSafeRoomView || ((f && f.bi) >= 4 ? 'B' : 'A'));
  const sitArt = (id, view) => { const s = IX().sit[id]; if (!s) return null; const k = view === 'B' && s.wall ? 'wall' : s.lantern ? 'lantern' : s.wall ? 'wall' : null; return k ? Object.assign({ kind: k, src: `${ART}sit/${id}-${k}.webp?v=${s[k].v}` }, s[k]) : null; };
  const watchArt = id => { const w = IX().watch[id]; return w ? Object.assign({ src: `${w.src}?v=1` }, w) : null; };
  // The Mother as the walk's dread meter reads her (0-100).
  function dread(c) {
    const map = c.run && c.run.map; if (!map) return 0;
    if (map.reaper) return 100;
    if (map.reaperGone) return 0;
    const v = map.steps / Math.max(1, (c.D.map && c.D.map.reaperSteps) || 30) * 100;
    return Math.round(c.calm && c.calm() ? Math.min(60, v) : Math.min(100, v));
  }
  function stepOff(c) {
    const map = c.run && c.run.map;
    if (!map || map.reaper || map.reaperGone || (c.calm && c.calm())) return false;
    if (map.steps <= 0) return false;
    map.steps = Math.max(0, map.steps - 1); return true;
  }

  /* ── Layout: seat x (% of the scene) and ground line (% of its height) ── */
  const SEATS = {
    A: { 1: [36], 2: [32, 68], 3: [22, 39, 70], 4: [16, 35, 65, 84] },
    B: { 1: [40], 2: [32, 52], 3: [20, 39, 58], 4: [12, 30, 48, 66] }
  };
  const GROUND = { A: (i, n) => (n >= 4 ? (i === 0 || i === 3 ? 84 : 80) : 82), B: () => 74 };
  const WATCH_X = { A: [5, 95, 10], B: [3, 80, 8] };
  const WATCH_GY = { A: 77, B: 73 };
  const LAMP = { A: [50, 79], B: [90, 74] };
  const SIT_H = 40;   // a sitting picture's canvas height, % of the scene (they share one canvas size and scale)
  const STAND_H = 42; // Solar's standing head-to-heel in the scene, for the ones keeping watch (× their own size below)
  const STAND_S = { aigis: 0.93, ken: 0.86, koromaru: 0.4, shinjiro: 1.06 };

  let state = null;

  async function open(c, floor, o = {}) {
    const fl = flags();
    const team = c.roster().map(m => m.id).filter(id => !fl['dead.' + id]);
    const view = o.view || blockView(floor);
    const sitters = team.filter(id => sitArt(id, view)), watchers = team.filter(id => !sitArt(id, view) && watchArt(id));
    if (sitters.indexOf('solar') < 0) sitters.unshift('solar');
    // Solar in the middle to start: her two neighbours are her talks; the rest sit beside them.
    const rest = sitters.filter(id => id !== 'solar'), seats = rest.slice(0, 1).concat(['solar'], rest.slice(1));
    const heard = (c.run && (c.run.eqSafeHeard || (c.run.eqSafeHeard = {}))) || {};
    const S = state = { c, floor, view, seats, watchers, heard, sel: null, talk: null, oil: 0.3, steps: 0, focus: 0, eyes: null, done: false,
      note: o.note || '', fresh: {} };
    c.mark('eqx-saferoom-' + view);
    return new Promise(res => { S.res = res; paint(); keys(); eyesLoop(); });
  }

  function talkFor(a, b) {
    const S = state;
    if (a === 'solar' || b === 'solar') {
      const o = a === 'solar' ? b : a, T = TALK[o]; if (!T) return null;
      const t = tier(rankOf(o));
      return { id: `solar|${o}|${t}`, solar: true, who: [o], lines: T[t] };
    }
    const k = key(a, b);
    if (PAIR[k]) return { id: k, who: [a, b], lines: PAIR[k] };
    const nm = id => (S.c.member(id) || {}).name || id;
    const q = QUIET[hash(k) % QUIET.length].replace(/\{a\}/g, nm(a)).replace(/\{b\}/g, nm(b));
    return { id: k, who: [a, b], lines: [['*', q]] };
  }

  /* ── Drawing ── */
  function figHtml(id, i, x, gy, mirror, art, standing, talking) {
    const S = state, c = S.c, m = c.member(id) || { name: id };
    let h, l, t, w;
    if (standing) { // scale by head-to-heel, feet on the ground line, torso centre on x
      const fig = Math.max(1, art.gy - art.top), H = STAND_H * (STAND_S[id] || 1), k = H / fig;
      h = art.h * k; w = art.w * k; t = gy - art.gy * k; l = x - (mirror ? art.w - art.ax : art.ax) * k * 9 / 16;
    } else {
      const k = SIT_H / art.h; h = SIT_H; w = art.w * k; t = gy - art.gy * k; l = x - (mirror ? art.w - art.ax : art.ax) * k * 9 / 16;
    }
    const say = talking && talking.cur && talking.cur[0] === id, inTalk = talking && talking.who.includes(id);
    const cls = ['eqsr-fig', standing ? 'watch' : 'sit', say ? 'say' : '', inTalk ? 'in' : '', S.sel === id ? 'sel' : '', S.sel && !standing && S.sel !== id && !talking ? 'target' : ''].filter(Boolean).join(' ');
    return `<button type="button" class="${cls}" data-sr-p="${esc(id)}"${standing ? '' : ` data-sr-seat="${i}"`} aria-label="${esc(m.name)}${standing ? ', keeping watch' : ''}"
      style="left:${l.toFixed(2)}cqw;top:${t.toFixed(2)}cqh;height:${h.toFixed(2)}cqh;width:${(w * 9 / 16).toFixed(2)}cqw;--m:${mirror ? -1 : 1}"><img alt="" src="${art.src}" draggable="false"><span class="nm">${esc(m.name)}</span></button>`;
  }

  function scene() {
    const S = state, v = S.view, n = S.seats.length, xs = SEATS[v][Math.min(4, n)] || SEATS[v][4];
    const lamp = LAMP[v], solarAt = S.seats.indexOf('solar');
    let h = '', bub = '';
    S.seats.forEach((id, i) => {
      const art = sitArt(id, v); if (!art) return;
      const x = xs[i], gy = GROUND[v](i, n);
      const mirror = v === 'A' ? x > lamp[0] : art.kind === 'wall' && i > solarAt;
      h += figHtml(id, i, x, gy, mirror, art, false, S.talk);
      if (i < n - 1) {
        const t = talkFor(id, S.seats[i + 1]); if (!t) return;
        const bx = (x + xs[i + 1]) / 2, by = Math.min(gy, GROUND[v](i + 1, n)) - SIT_H * 0.95;
        bub += `<button type="button" class="eqsr-bub${t.solar ? ' solar' : ''}${S.heard[t.id] ? ' heard' : ''}" data-sr-talk="${i}" style="left:${bx}cqw;top:${by}cqh"
          aria-label="Talk: ${esc(nameOf(id))} and ${esc(nameOf(S.seats[i + 1]))}${S.heard[t.id] ? ' (heard)' : ''}">${S.heard[t.id] ? '✓' : '…'}</button>`;
      }
    });
    S.watchX = {};
    S.watchers.forEach((id, j) => {
      const art = watchArt(id); if (!art) return;
      const x = WATCH_X[v][j % 3], gy = WATCH_GY[v];
      S.watchX[id] = x;
      h += figHtml(id, -1, x, gy, x > 50, art, true, S.talk);
      const t = TALK[id] ? { id: `solar|${id}|${tier(rankOf(id))}` } : null;
      if (t) bub += `<button type="button" class="eqsr-bub solar${S.heard[t.id] ? ' heard' : ''}" data-sr-watch="${esc(id)}" style="left:${Math.min(94, Math.max(6, x))}cqw;top:${gy - STAND_H * (STAND_S[id] || 1) - 7}cqh"
        aria-label="Talk: Solar and ${esc(nameOf(id))}${S.heard[t.id] ? ' (heard)' : ''}">${S.heard[t.id] ? '✓' : '…'}</button>`;
    });
    const L = IX().lantern, fr = S.out ? 5 : Math.min(4, Math.floor(S.oil * 5));
    const lampH = 15, lampHtml = L ? `<img class="eqsr-lamp" alt="" src="${ART}eq-saferoom-lantern-${fr}.webp?v=${L.v}" style="left:${lamp[0]}cqw;top:${lamp[1] - lampH * (L.gy || L.h) / L.h}cqh;height:${lampH}cqh">`
      : `<i class="eqsr-lamp drawn" style="left:${lamp[0]}cqw;top:${lamp[1] - 7}cqh"></i>`;
    return { figs: h, bub: S.talk ? '' : bub, lamp: lampHtml };
  }
  const nameOf = id => (state.c.member(id) || {}).name || id;

  function paint() {
    const S = state, c = S.c, v = S.view, room = IX().room || {};
    const bg = v === 'B' ? (room.deep ? `${ART}eq-saferoom-deep.webp?v=${room.deep}` : '') : (room.upper ? `${ART}eq-saferoom-upper.webp?v=${room.upper}` : '');
    const sc = scene(), d = dread(c);
    const kick = `${S.floor.label || ''} · a quiet room`;
    const box = S.talk && S.talk.cur ? talkBox() : '';
    const face = id => { try { return c.fimg(id, 'neutral'); } catch (e) { return ''; } };
    const ros = S.seats.concat(S.watchers).map(id => `<button type="button" class="eqsr-ros${S.sel === id ? ' sel' : ''}${S.watchers.includes(id) ? ' watch' : ''}" data-sr-pick="${esc(id)}"
      aria-label="${esc(nameOf(id))}${S.watchers.includes(id) ? ', keeping watch' : ''}"${S.watchers.includes(id) ? ' disabled' : ''}><span class="pic fcb">${face(id)}</span></button>`).join('');
    const hint = S.sel ? `Now pick a seat for ${esc(nameOf(S.sel))}.` : 'Pick a face, then a seat. The bubbles between neighbours are their talks; the pale ones are Solar’s.';
    const el = c.show(`<div class="eqsr${v === 'B' ? ' vB' : ''}${S.talk ? ' talking' : ''}${still() ? ' still' : ''}" style="--oil:${(0.35 + 0.65 * S.oil).toFixed(2)}">
      <div class="eqsr-scene">
        ${bg ? `<i class="eqsr-room" style="background-image:url('${bg}')"></i>` : '<i class="eqsr-room none"></i>'}
        <i class="eqsr-warm" style="left:${LAMP[v][0]}cqw;top:${LAMP[v][1] - 6}cqh"></i>
        ${sc.figs}${sc.lamp}
        <i class="eqsr-eyes" hidden></i>
        ${room.lip ? `<img class="eqsr-lip" alt="" src="${ART}eq-saferoom-lip.webp?v=${room.lip}">` : ''}
        ${sc.bub}
      </div>
      <div class="eqsr-top"><span class="k">${esc(kick)}</span><h1>Sit down</h1>
        <div class="eqsr-rosrow">${ros}</div><p class="eqsr-hint">${hint}</p></div>
      <div class="eqsr-meters">
        <div class="eqsr-meter"><b>Lantern <span>${Math.round(S.oil * 100)}%</span></b><div class="bar"><i style="width:${Math.round(S.oil * 100)}%"></i></div></div>
        <div class="eqsr-meter dread"><b>Dread <span>${d}</span></b><div class="bar"><i style="width:${d}%"></i></div></div>
        <p class="eqsr-note" aria-live="polite">${esc(S.note)}</p>
      </div>
      ${box}
      <button type="button" class="eqsr-up" data-sr-up${S.talk ? ' hidden' : ''}>Get up</button>
    </div>`, 'eqx-sr');
    wire(el);
    focusPaint();
    if (S.eyesKeep) S.eyesKeep(); // paint() rebuilds the screen, so a still pair of eyes is put back each time
  }

  function talkBox() {
    const S = state, L = S.talk.cur, c = S.c, act = L[0] === '*';
    let pic = '';
    if (!act) { try { pic = `<span class="pic fcb">${c.fimg(L[0], L[2] || 'neutral')}</span>`; } catch (e) {} }
    return `<div class="eqsr-box${act ? ' act' : ''}" role="button" tabindex="0" data-sr-next aria-live="polite">${pic}<div class="tx">${act ? '' : `<span class="who">${esc(nameOf(L[0]))}</span>`}<p>${esc(L[1])}</p></div><span class="more">Click · Enter</span></div>`;
  }

  function wire(el) {
    el.querySelectorAll('[data-sr-pick]').forEach(b => b.addEventListener('click', () => pick(b.dataset.srPick)));
    el.querySelectorAll('.eqsr-fig.sit').forEach(b => b.addEventListener('click', () => seat(+b.dataset.srSeat, b.dataset.srP)));
    el.querySelectorAll('[data-sr-talk]').forEach(b => b.addEventListener('click', () => startTalk(+b.dataset.srTalk)));
    el.querySelectorAll('[data-sr-watch]').forEach(b => b.addEventListener('click', () => startWatch(b.dataset.srWatch)));
    el.querySelectorAll('.eqsr-fig.watch').forEach(b => b.addEventListener('click', () => startWatch(b.dataset.srP)));
    const nx = el.querySelector('[data-sr-next]'); if (nx) nx.addEventListener('click', next);
    const up = el.querySelector('[data-sr-up]'); if (up) up.addEventListener('click', getUp);
  }

  /* ── Acting ── */
  function pick(id) {
    const S = state; if (S.talk || S.done || S.watchers.includes(id)) return;
    S.sel = S.sel === id ? null : id; S.c.sfx('move'); paint();
  }
  function seat(i, id) {
    const S = state; if (S.talk || S.done) return;
    if (!S.sel) { pick(id); return; }
    const from = S.seats.indexOf(S.sel);
    if (from >= 0 && from !== i) { const was = S.seats[i]; S.seats[i] = S.sel; S.seats[from] = was; S.c.sfx('ok'); S.c.mark('eqx-saferoom-swap'); }
    S.sel = null; paint();
  }
  function begin(t) {
    const S = state; if (!t || !t.lines || !t.lines.length) return;
    S.sel = null; S.talk = Object.assign({ i: 0 }, t); S.talk.cur = t.lines[0]; S.c.sfx('ok'); paint();
    const bx = document.querySelector('.eqsr-box'); if (bx) bx.focus({ preventScroll: true });
  }
  function startTalk(i) { const S = state; if (S.talk || S.done) return; begin(talkFor(S.seats[i], S.seats[i + 1])); }
  function startWatch(id) {
    const S = state; if (S.talk || S.done || !TALK[id]) return;
    const t = tier(rankOf(id)); begin({ id: `solar|${id}|${t}`, solar: true, who: [id], lines: TALK[id][t] });
  }
  function next() {
    const S = state, T = S.talk; if (!T) return;
    T.i++;
    if (T.i < T.lines.length) { T.cur = T.lines[T.i]; S.c.sfx('move'); paint(); return; }
    // the end of a talk: the first hearing this sitting steadies the lantern and pushes the Mother back
    if (!S.fresh[T.id]) {
      S.fresh[T.id] = 1;
      S.oil = Math.min(1, S.oil + 0.2);
      if (S.steps < MAX_STEPS && stepOff(S.c)) { S.steps++; S.note = 'The lantern steadies. The Mother is a step further off.'; }
      else S.note = 'The lantern steadies.';
      S.c.mark('eqx-saferoom-talk');
    }
    S.heard[T.id] = 1; S.talk = null; S.c.persist && S.c.persist(); paint();
  }
  async function getUp() {
    const S = state; if (S.done) return;
    S.done = true; S.talk = null; S.sel = null; S.out = true; S.c.sfx('back'); S.c.mark('eqx-saferoom-up');
    paint(); S.c.setCtl(null);
    await S.c.sleep(still() ? 150 : 650);
    clearTimeout(S.eyesT); state = null; S.res();
  }

  /* ── Keys and pad (battle.js drives ctl: move / pick / back) ── */
  function items() { return [...document.querySelectorAll('.eqx-sr [data-sr-pick]:not([disabled]), .eqx-sr .eqsr-fig.sit, .eqx-sr .eqsr-bub, .eqx-sr [data-sr-up]:not([hidden])')]; }
  function focusPaint() {
    const S = state; if (!S || S.talk) return;
    const it = items(); S.focus = Math.max(0, Math.min(S.focus, it.length - 1));
    it.forEach((b, i) => b.classList.toggle('on', i === S.focus));
  }
  function keys() {
    const S = state;
    S.c.setCtl({ kind: 'buttons',
      move(d) { const s = state; if (!s || s.talk) return; const n = items().length; if (!n) return; s.focus = (s.focus + (d > 0 ? 1 : -1) + n) % n; s.c.sfx('move'); focusPaint(); },
      pick() { const s = state; if (!s) return; if (s.talk) { next(); return; } const b = items()[s.focus]; if (b) b.click(); },
      back() { const s = state; if (!s) return; if (s.talk) { next(); return; } if (s.sel) { s.sel = null; paint(); return; } getUp(); } });
  }

  /* ── The eyes (view B): now and then, somewhere in the dark in front, never near Koromaru. They only look. ── */
  function eyesLoop() {
    const S = state; if (!S || S.view !== 'B' || !IX().eyes) return;
    const E = IX().eyes, koro = S.watchX && S.watchX.koromaru != null ? S.watchX.koromaru
      : S.seats.indexOf('koromaru') >= 0 ? (SEATS.B[Math.min(4, S.seats.length)] || [])[S.seats.indexOf('koromaru')] : null;
    const spots = [14, 26, 38, 50, 62, 74].filter(x => koro == null || Math.abs(x - koro) > 25);
    const show = (fr, x, y, op) => {
      const el = document.querySelector('.eqx-sr .eqsr-eyes'); if (!el || !state) return;
      el.hidden = false; el.style.left = x + 'cqw'; el.style.top = y + 'cqh'; el.style.opacity = op;
      el.style.backgroundImage = `url('${ART}eq-saferoom-eyes-${fr}.webp?v=${E.v}')`;
    };
    const hide = () => { const el = document.querySelector('.eqx-sr .eqsr-eyes'); if (el) el.hidden = true; };
    if (!spots.length) return;
    if (still()) { const keep = () => show(0, spots[0], 84, 0.45); keep(); S.eyesKeep = keep; return; }
    const r = Math.random, seq = () => {
      const s = state; if (!s || s !== S || s.done) return;
      const x = spots[Math.floor(r() * spots.length)], y = 80 + r() * 8, kind = r();
      const frames = kind < 0.6 ? [0, 0, 1, 2, 0, 0] : kind < 0.8 ? [3, 3, 3] : kind < 0.93 ? [4, 4, 1] : [5, 5, 5];
      let k = 0;
      const step = () => { const s2 = state; if (!s2 || s2 !== S || s2.done) return; if (k >= frames.length) { hide(); S.eyesT = setTimeout(seq, 6000 + r() * 7000); return; }
        show(frames[k++], x, y, 0.85); S.eyesT = setTimeout(step, 420); };
      step();
    };
    S.eyesT = setTimeout(seq, 4000 + Math.random() * 4000);
  }

  /* ── The rest spot, wrapped ── */
  const rest0 = TT.rooms.rest;
  TT.rooms.rest = async function (c, floor, n) {
    const team = c.roster ? c.roster().map(m => m.id) : [];
    const bi = floor && typeof floor.bi === 'number' ? floor.bi : -1;
    const run = c.run || {}, done = run.eqSafe || (run.eqSafe = {});
    const ok = W.__eqxSafeRoom !== false && !n.used && bi >= 0 && team.length > 1 && (W.__eqxSafeRoomAny || !done[bi]);
    if (!ok) return rest0.apply(this, arguments);
    done[bi] = 1;
    return sitDown(c, floor, n);
  };
  async function sitDown(c, floor, n, o = {}) {
    if (n) n.used = true;
    c.carryEach(u => { u.hp = Math.min(u.maxHp, Math.round(u.hp + u.maxHp * 0.35)); u.sp = Math.min(u.maxSp, Math.round(u.sp + u.maxSp * 0.35)); });
    c.sfx('heal'); c.mark('rest');
    const after = D.dungeon && D.dungeon.onRest ? D.dungeon.onRest(c, floor) || '' : '';
    await open(c, floor, Object.assign({ note: `Everyone recovers 35% of their HP and SP.${after ? ' ' + after : ''}` }, o));
    return null;
  }

  W.FemcSafeRoom = { TALK, PAIR, QUIET, state: () => state && { view: state.view, seats: state.seats.slice(), watchers: state.watchers.slice(), oil: state.oil, steps: state.steps,
    talk: state.talk && { id: state.talk.id, i: state.talk.i }, heard: Object.keys(state.heard), sel: state.sel } };
  W.__eqxSafeRoomOpen = (o = {}) => {
    const B = W.FemcBattle; if (!B || !B.run) return false;
    rankOver = o.ranks || null;
    const f = D.floors[B.run.fi] || D.floors[0];
    return sitDown(B.tt(f), f, null, { view: o.view }).then(() => { rankOver = null; });
  };
})();
